
import React, { useCallback, useEffect, useState, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Image,
    RefreshControl,
    Animated,
    NativeModules,
    Platform,
    SafeAreaView,
    LayoutAnimation,
    UIManager,
} from 'react-native';
import FocusAwareStatusBar from '../../../../Component/FocusAwareStatusBar';
import Icon from 'react-native-vector-icons/Feather';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import moment from 'moment';
import {
    Menu,
    MenuOptions,
    MenuOption,
    MenuTrigger,
    MenuProvider,
} from 'react-native-popup-menu';
import DatePicker from 'react-native-date-picker';

// Assets and Components
import HeaderBack from '../components/HeaderBack';
import NoteIcon from '../../../../Assets/icn/noteIcon.svg';
import CallIcon from '../../../../Assets/icn/caller.svg';
import MessageIcon from '../../../../Assets/icn/MessageIcon.svg';
import CustomImage from '../../../../Component/CustomImage';

// Utils and Redux
import {
    colors,
    fontSize,
    Icons,
    Images,
    matrics,
    fontType,
    url,
} from '../../../../Theme';
import {
    convertToTimestamp,
    showMessage,
    normalizePhoneNumber,
    getSIMInfo,
} from '../../../../Utils';
import socket from '../../../../Utils/socket';
import { getGlobalTimeline } from '../../../../Redux/Actions/UserAction';
import {
    checkContactInLocalDBNum,
    getContactInLocalDBWithNumber,
} from '../../../../LocalDB/ContactDB';
import ReminderEditModal from '../../../../Component/ReminderEditModal';
import DeleteReminder from '../../../../Component/PopUp/DeleteReminder';
import SimPopUp from '../../../../Component/PopUp/SimPopUp';
import Colors from "../../../../Theme/Colors";

// --- Helper Functions (Extracted from ReminderComponent) ---
const getNameforContact = (item: any) => {
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;
    let numbr = checkAllNumbersInDB(phoneNumber);
    let data = getContactInLocalDBWithNumber(numbr);

    if (data != undefined) {
        if (data.firstName && data.firstName.length > 0) {
            if (data.lastName) {
                return data.firstName + ' ' + data.lastName;
            } else {
                return data.firstName;
            }
        } else {
            return data.phoneNumber;
        }
    } else {
        return phoneNumber;
    }
};

const checkAllNumbersInDB = (data: any) => {
    if (!data) return false;
    const normalizedNumber = normalizePhoneNumber(data);
    if (checkContactInLocalDBNum(normalizedNumber)) {
        return normalizedNumber;
    }
    if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
        return `+91${normalizedNumber}`;
    }
    if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
        return `0${normalizedNumber}`;
    }
    return false;
};

const NewFollowUpScreen = () => {
    // Card Colors (Status Based)
    const getStatusColor = (item: any) => {
        const eventMoment = moment(item.eventData.time);
        const isPassed = eventMoment.isBefore(moment());
        const status = item.eventData?.status || 'active'; // fallback to active if no status

        if (status === 'paused') return Colors.hex_F0FFF4; // Mint
        if (status === 'cancelled') return Colors.hex_FFEBEE; // Light Red
        if (isPassed) return Colors.hex_E3F2FD; // Light Blue (Passed)

        return Colors.hex_E8F5E9; // Light Green (Active)
    };
    // State
    const [searchText, setSearchText] = useState('');
    const [selectedDate, setSelectedDate] = useState(moment()); // Default to today
    const [filteredData, setFilteredData] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [isDelete, setDelete] = useState(false);
    const [remindPop, setRemindPop] = useState(false);
    const [itemToEdit, setItemToEdit] = useState({});
    const [callingSim, setCallingSim] = useState(true);
    const [isPopupVisible, setIsPopupVisible] = useState(false);
    const [datePickerOpen, setDatePickerOpen] = useState(false);

    const flatListRef = useRef<FlatList>(null);

    // Redux & Hooks
    const dispatch = useDispatch();
    const navigation: any = useNavigation();
    const reminderTimeline = useSelector(
        (state: any) => state.user.reminderTimeline,
    );
    const userData = useSelector((state: any) => state.user.userData);
    const { AlarmModule } = NativeModules;

    // --- Date Strip Logic ---
    const dates = React.useMemo(() => {
        const startOfMonth = moment(selectedDate).startOf('month');
        const endOfMonth = moment(selectedDate).endOf('month');
        const days = [];
        let day = startOfMonth;

        while (day <= endOfMonth) {
            days.push(moment(day));
            day = day.clone().add(1, 'd');
        }
        return days;
    }, [selectedDate.format('MM-YYYY')]); // Only regenerate if month/year changes

    // --- Effects ---
    useFocusEffect(
        useCallback(() => {
            dispatch(getGlobalTimeline({ page: 1, type: 'reminder' }));
        }, []),
    );

    useEffect(() => {
        filterData();
    }, [searchText, selectedDate, reminderTimeline]);

    // Auto-scroll to selected date
    const scrollToSelectedDate = useCallback((animated = true) => {
        const index = dates.findIndex(d => d.isSame(selectedDate, 'day'));
        if (index >= 0 && flatListRef.current) {
            setTimeout(() => {
                flatListRef.current?.scrollToIndex({ 
                    index, 
                    animated, 
                    viewPosition: 0.5 
                });
            }, 300); // Increased delay for better reliability on mount
        }
    }, [selectedDate, dates]);

    useFocusEffect(
        useCallback(() => {
            scrollToSelectedDate(false); // Immediate scroll when screen is focused
        }, [scrollToSelectedDate])
    );

    useEffect(() => {
        scrollToSelectedDate(true); // Animated scroll when date or dates array changes
    }, [selectedDate, dates, scrollToSelectedDate]);

    const filterData = () => {
        if (!reminderTimeline) return;

        let data = reminderTimeline.map((item: any) => ({
            ...item,
            user_name: getNameforContact(item),
        }));

        // Filter by Date
        data = data.filter((item: any) => {
            const itemDate = moment(item.eventData.time);
            return itemDate.isSame(selectedDate, 'day');
        });

        // Filter by Search Text
        if (searchText) {
            const lowerSearch = searchText.toLowerCase();
            data = data.filter((item: any) => {
                const name = item.user_name ? item.user_name.toLowerCase() : '';
                const phone = item.phoneNumber ? item.phoneNumber.toLowerCase() : '';
                const note = item.eventData?.callnote ? item.eventData.callnote.toLowerCase() : '';
                return (
                    name.includes(lowerSearch) ||
                    phone.includes(lowerSearch) ||
                    note.includes(lowerSearch)
                );
            });
        }

        setFilteredData(data);
    };

    // --- Handlers ---
    const onRefresh = () => {
        setRefreshing(true);
        dispatch(getGlobalTimeline({ page: 1, type: 'reminder' }));
        setTimeout(() => setRefreshing(false), 1000);
    };

    // Action Handlers
    const handleCall = (item: any) => {
        try {
            const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;
            if (Platform.OS === 'android') {
                // Defaulting to Sim 1 for now or use logic from ReminderComponent if needed
                NativeModules.DemoClass.MakeACall(phoneNumber, callingSim ? '0' : '1');
            }
        } catch (err) {
            console.warn("Call failed", err)
        }
    };
     const handleProfile = (item: any) => {
        // Logic for messaging - navigating to CompleteProfile or BusinessProfile often handles this
        // Reusing logic from ReminderComponent viewDetailsMessage mostly
        const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;
        let numbr = checkAllNumbersInDB(phoneNumber);
        let data = getContactInLocalDBWithNumber(numbr);

        if (data != undefined) {
            if (data.profileType == 2) {
                navigation.navigate('BusinessProfile', {
                    data: data,
                    comingFrom: 'savedContact',
                    keyboard: '',
                    timeline: false,
                });
            } else {
                navigation.navigate('CompleteProfile', {
                    data: data,
                    comingFrom: 'savedContact',
                    timeline: false,
                });
            }
        } else {
            // Create temp object if not in DB
            let ob = {
                alternateNumber: phoneNumber || '',
                firstName: item.name?.trim() ? item.name : item.phoneNumber || '',
                phoneNumber: phoneNumber || '',
                // ... other defaults
            };
            navigation.navigate('CompleteProfile', {
                data: ob,
                comingFrom: 'recentscreen',
                timeline: false,
            });
        }
    };


    const handleMessage = (item: any) => {
        // Logic for messaging - navigating to CompleteProfile or BusinessProfile often handles this
        // Reusing logic from ReminderComponent viewDetailsMessage mostly
        const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;
        let numbr = checkAllNumbersInDB(phoneNumber);
        let data = getContactInLocalDBWithNumber(numbr);

        if (data != undefined) {
            if (data.profileType == 2) {
                navigation.navigate('BusinessProfile', {
                    data: data,
                    comingFrom: 'savedContact',
                    keyboard: '',
                    timeline: true,
                });
            } else {
                navigation.navigate('CompleteProfile', {
                    data: data,
                    comingFrom: 'savedContact',
                    timeline: true,
                });
            }
        } else {
            // Create temp object if not in DB
            let ob = {
                alternateNumber: phoneNumber || '',
                firstName: item.name?.trim() ? item.name : item.phoneNumber || '',
                phoneNumber: phoneNumber || '',
                // ... other defaults
            };
            navigation.navigate('CompleteProfile', {
                data: ob,
                comingFrom: 'recentscreen',
                timeline: false,
            });
        }
    };

    const requestDelete = (item: any) => {
        setItemToEdit(item);
        setDelete(true);
    };

    const confirmDelete = () => {
        if (!itemToEdit) return;
        setDelete(false);
        const item = itemToEdit;

        const body = {
            timelineId: item._id,
            token: userData.token,
        };

        const name = item?.user_name || '';
        const triggerAtMillis = convertToTimestamp(item.eventData.time);

        AlarmModule.cancelReminder(
            name,
            JSON.stringify(item),
            triggerAtMillis,
            item.eventData.phoneNumber
        );

        socket.emit('cancelReminder', body, (response: any) => {
            if (response.status) {
                showMessage(response.message);
                dispatch(getGlobalTimeline({ page: 1, type: 'reminder' }));
            } else {
                showMessage('Oops!, ' + response.message);
            }
        });
        setItemToEdit({});
    };

    const requestCancel = (item: any) => {
        // Logic to cancel (soft delete/status change)
        // Assuming we update status to 'cancelled' via edit logic for now
        // If specific API exists, use that. trying editReminder with status update.
        const newItem = { ...item };
        if (newItem.eventData) {
            newItem.eventData.status = 'cancelled';
        }
        // Trigger update
        // NOTE: This uses the edit flow logic but purely for status. 
        // Real implementation might need specific backend support.
        onEditSubmit(newItem.eventData.callnote, newItem.eventData.time, 'cancelled');
    };

    const requestEdit = (item: any) => {
        setItemToEdit(item);
        setRemindPop(true);
    };

    const onEditSubmit = (note: any, time: any, status: string = 'active') => {
        // reuse sendReminder logic
        if (!socket.connected) {
            showMessage('Oops, Socket not connected');
            return;
        }
        const item = itemToEdit;

        const nameParts = item.user_name ? item.user_name.split(' ') : [];
        const firstName = nameParts[0] || '';
        const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

        const body = {
            type: 'reminder',
            recievers: item.reciever ? [item.reciever] : [],
            timelineId: item._id,
            eventData: {
                callnote: note,
                time: time,
                phoneNumber: item.eventData.phoneNumber,
                firstName: firstName,
                lastName: lastName,
                status: status, // Include status
            },
            token: userData.token,
        };

        socket.emit('editReminder', body, (response: any) => {
            setRemindPop(false);
            const name = item?.user_name || '';
            const oldTriggerAtMillis = convertToTimestamp(item.eventData.time);
            const newTriggerAtMillis = convertToTimestamp(time);

            if (response.status) {
                showMessage(response.message);
                // If cancelled, remove alarm
                if (status === 'cancelled') {
                    AlarmModule.cancelReminder(
                        name,
                        JSON.stringify(item),
                        oldTriggerAtMillis,
                        item.eventData.phoneNumber
                    );
                } else {
                    AlarmModule.updateReminder(
                        name,
                        JSON.stringify(item),
                        oldTriggerAtMillis,
                        newTriggerAtMillis,
                        item.eventData.phoneNumber,
                    );
                }
                dispatch(getGlobalTimeline({ page: 1, type: 'reminder' }));
            } else {
                showMessage('Oops!, ' + response.message);
            }
        });

    };

    // --- Pastel Colors ---
    const PASTEL_COLORS = [
        Colors.hex_E9F0E6, // Light Greenish
        Colors.hex_E4F6ED, // Another light green
        Colors.hex_F0EBF9, // Light Purple
        Colors.hex_E0F2F4, // Light Cyan
        Colors.hex_FEF3E7, // Light Orange
    ];

    const getPastelColor = (index: number) => {
        return PASTEL_COLORS[index % PASTEL_COLORS.length];
    };

    // --- Render Items ---
    const renderDateItem = ({ item }: { item: moment.Moment }) => {
        const isSelected = item.isSame(selectedDate, 'day');
        return (
            <TouchableOpacity
                style={[
                    styles.dayContainer,
                    isSelected && styles.selectedDayContainer,
                ]}
                onPress={() => setSelectedDate(item)}
            >
                <Text style={[styles.dayText, isSelected && styles.selectedText]}>
                    {item.format('DD')}
                </Text>
                <Text style={[styles.weekDayText, isSelected && styles.selectedText]}>
                    {item.format('ddd')}
                </Text>
                {isSelected && <View style={styles.dot} />}
            </TouchableOpacity>
        );
    };

    const [showInfoId, setShowInfoId] = useState<string | null>(null);

    const toggleInfo = (id: string) => {
        setShowInfoId(prev => prev === id ? null : id);
    };

    const renderHypeItem = ({ item, index }: any) => {
        const eventMoment = moment(item.eventData.time);
        const timeStr = eventMoment.format('hh:mm A');
        const dateStr = eventMoment.format('DD MMM, YYYY');
        const isPassed = eventMoment.isBefore(moment());
        const bgColor = getPastelColor(index);
        const noteText = item.eventData.callnote || 'No description provided';
        const showDetails = showInfoId === item._id;

        return (
            <View style={styles.timeSlotRow}>
                {/* Left: Time */}
                <View style={styles.timeLabelContainer}>
                    <Text style={styles.timeLabel}>{timeStr}</Text>
                </View>

                {/* Right: Card */}
                <View style={styles.taskArea}>
                    <View style={[styles.cardContainer, { backgroundColor: bgColor }]}>
                        {/* Header Row: Avatar, Name & Info Icon */}
                        <View style={styles.cardHeader}>
                            {/* Avatar & Name (Clickable) */}
                            <TouchableOpacity
                                style={styles.participantsContainer}
                                onPress={() => handleProfile(item)} // Reusing handleMessage to nav to profile
                            >
                                <Image
                                    source={
                                        item.profile
                                            ? { uri: `${url.ImageURL}${item.profile}` }
                                            : Images.dummy1
                                    }
                                    style={styles.participantAvatar}
                                />
                                <Text style={styles.participantName} numberOfLines={1}>
                                    {item.user_name || item.eventData?.phoneNumber}
                                </Text>
                            </TouchableOpacity>

                            {/* Info Icon */}
                            {/* <TouchableOpacity onPress={() => toggleInfo(item._id)} style={styles.infoIconHitBox}>
                                <Icon name="info" size={20} color={colors.dimBlack} />
                            </TouchableOpacity> */}
                        </View>

                        {/* Main Content: Note Text */}
                        <Text style={styles.cardTitle} numberOfLines={showDetails ? undefined : 3}>
                            {noteText}
                        </Text>

                        {/* Conditional Date/Time Display */}
                        {showDetails && (
                            <View style={styles.detailsContainer}>
                                <Text style={styles.detailText}>
                                    {dateStr} at {timeStr}
                                </Text>
                            </View>
                        )}

                        {/* Footer: Actions (Bottom Right) */}
                        <View style={styles.footerContainer}>
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => handleCall(item)}
                            >
                                <CallIcon width={20} height={20} color={colors.pureBlack} />
                                {/* <Text style={styles.btnText}>Call</Text> */}
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => handleMessage(item)}
                            >
                                <MessageIcon width={20} height={20} />
                                {/* <Text style={styles.btnText}>Message</Text> */}
                            </TouchableOpacity>

                            {/* 3-Dots Menu Trigger - Correctly nested inside the same View */}
                            <Menu>
                                <MenuTrigger customStyles={{ triggerWrapper: styles.menuTriggerCircle }}>
                                    <Image
                                        source={Icons.menuVertical}
                                        style={styles.menuIconDots}
                                        resizeMode="contain"
                                        tintColor={colors.pureBlack}
                                    />
                                </MenuTrigger>
                                <MenuOptions customStyles={optionsStyles}>
                                    <MenuOption onSelect={() => requestEdit(item)} disabled={isPassed}>
                                        <Text style={[styles.menuText, isPassed && { color: 'lightgray' }]}>Edit</Text>
                                    </MenuOption>
                                    <MenuOption onSelect={() => requestDelete(item)} disabled={isPassed}>
                                        <Text style={[styles.menuText, { color: Colors.hex_FF7043 }]}>Cancel</Text>
                                    </MenuOption>
                                    <MenuOption onSelect={() => requestDelete(item)}>
                                        <Text style={[styles.menuText, { color: 'red' }]}>Delete</Text>
                                    </MenuOption>
                                </MenuOptions>
                            </Menu>
                        </View>
                    </View>
                </View>
            </View>
        );
    };

    const taskCount = filteredData.length;

    return (
        <MenuProvider>
            <SafeAreaView style={styles.container}>
                <FocusAwareStatusBar barStyle="dark-content" backgroundColor={Colors.hex_fff} />

                {/* Custom Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        {/* <Image source={Icons.backArrow} style={styles.backIcon} resizeMode="contain" /> */}
                    </TouchableOpacity>
                    {/* <Text style={styles.headerTitle}>Follow UP</Text> */}
                    <View style={styles.headerRight}>
                    </View>
                </View>

                {/* Date & Count Header & Calendar Icon */}
                <View style={styles.dateHeader}>
                    <View>
                        <Text style={styles.dateTitle}>{selectedDate.format('MMM DD')}</Text>
                        <Text style={styles.subSubtitle}>{taskCount} Follow-up{taskCount !== 1 ? "'s" : ''} today</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.calendarIconContainer}
                        onPress={() => setDatePickerOpen(true)}
                    >
                        <Image source={Icons.calende} style={styles.calendarIcon} resizeMode="contain" />
                    </TouchableOpacity>
                </View>

                {/* Date Strip */}
                <View style={styles.calendarContainer}>
                    <FlatList
                        ref={flatListRef}
                        data={dates}
                        renderItem={renderDateItem}
                        keyExtractor={(item) => item.format('YYYY-MM-DD')}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 10 }} // Padding for the list
                        onScrollToIndexFailed={(info) => {
                            const wait = new Promise(resolve => setTimeout(resolve, 500));
                            wait.then(() => {
                                flatListRef.current?.scrollToIndex({ index: info.index, animated: true, viewPosition: 0.5 });
                            });
                        }}
                        getItemLayout={(data, index) => (
                            { length: 50, offset: 50 * index, index }
                        )}
                    />
                </View>

                {/* Date Picker Modal */}
                <DatePicker
                    modal
                    open={datePickerOpen}
                    date={selectedDate.toDate()}
                    mode="date"
                    theme="auto"
                    maximumDate={new Date('2030-12-31')}
                    onConfirm={(date) => {
                        setDatePickerOpen(false);
                        setSelectedDate(moment(date));
                    }}
                    onCancel={() => {
                        setDatePickerOpen(false);
                    }}
                />

                <View style={styles.contentContainer}>
                    <FlatList
                        data={filteredData}
                        renderItem={renderHypeItem}
                        keyExtractor={(item: any) => item._id.toString()}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                        }
                        contentContainerStyle={{ paddingBottom: 80 }}
                        ListEmptyComponent={() => (
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyText}>No Follow ups found for {selectedDate.format('DD MMM')}</Text>
                            </View>
                        )}
                    />
                </View>

                {/* Popups */}
                <DeleteReminder
                    visible={isDelete}
                    onClosed={() => setDelete(false)}
                    onPress={confirmDelete}
                />
                {remindPop && (
                    <ReminderEditModal
                        isOpen={remindPop}
                        data={itemToEdit}
                        onClosed={() => setRemindPop(false)}
                        onPress={(note: any, time: any) => onEditSubmit(note, time)}
                    />
                )}
                <SimPopUp
                    visible={isPopupVisible}
                    onClosed={() => setIsPopupVisible(false)}
                    onSim1Press={() => { setIsPopupVisible(false); }}
                    onSim2Press={() => { setIsPopupVisible(false); }}
                />

            </SafeAreaView>
        </MenuProvider>
    );
};

export default NewFollowUpScreen;

const optionsStyles = {
    optionsContainer: {
        backgroundColor: Colors.hex_fff,
        padding: 5,
        borderRadius: 12,
        width: 150,
        elevation: 5,
        shadowColor: Colors.hex_000,
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    optionWrapper: {
        padding: 12,
        borderBottomWidth: 0.5,
        borderBottomColor: Colors.hex_f0f0f0,
    },
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.hex_fff,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        marginBottom: 15,
    },
    backButton: {
        padding: 5,
    },
    backIcon: {
        width: 24,
        height: 24,
        tintColor: colors.baseBlack
    },
    headerTitle: {
        fontSize: fontSize.font18,
        fontFamily: fontType.NunitoBold,
        color: colors.baseBlack,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    headerAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    dateHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    dateTitle: {
        fontSize: fontSize.font22, // Bigger font
        fontFamily: fontType.NunitoBold,
        color: colors.baseBlack,
    },
    subSubtitle: {
        fontSize: fontSize.font14,
        color: colors.dimBlack,
        marginTop: 5,
        fontFamily: fontType.NunitoRegular,
    },
    calendarIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.hex_FEF3E7, // Light orange
        justifyContent: 'center',
        alignItems: 'center'
    },
    calendarIcon: {
        width: 20,
        height: 20,
        tintColor: Colors.hex_FBA641 // Orange
    },
    calendarContainer: {
        height: 80, // Restrain height for horizontal list
    },
    dayContainer: {
        alignItems: 'center',
        // marginBottom: 20,
        justifyContent: 'center',
        width: 40,
        height: 60,
        marginHorizontal: 5, // Spacing between items
    },
    selectedDayContainer: {
        backgroundColor: colors.baseBlack,
        borderRadius: 25,
        height: 70,
        // marginBottom: 20,

    },
    dayText: {
        fontSize: fontSize.font15,
        fontFamily: fontType.NunitoBold,
        color: colors.baseBlack,
        marginBottom: 4,
    },
    weekDayText: {
        fontSize: fontSize.font12,
        fontFamily: fontType.NunitoRegular,
        color: colors.dimBlack,
    },
    selectedText: {
        color: colors.white,
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.white,
        marginTop: 5,
        // marginBottom: 5
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal: 20,
        // marginBottom: 20,
    },
    timelineContainer: {
        paddingBottom: 20,
        // marginBottom: 20,
    },
    timeSlotRow: {
        flexDirection: 'row',
        // marginBottom: 20,
        marginTop: 20,
    },
    timeLabelContainer: {
        width: 70,
        alignItems: 'flex-start',
        paddingTop: 10,
        // marginBottom: 20,
    },
    timeLabel: {
        fontSize: fontSize.font12,
        color: colors.dimBlack,
        fontFamily: fontType.NunitoRegular,
        // marginBottom: 20,
    },
    taskArea: {
        flex: 1,
    },
    cardContainer: {
        borderRadius: 20,
        padding: 15,
        minHeight: 120,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    participantsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.05)',
        borderRadius: 20,
        paddingRight: 12,
        paddingLeft: 2,
        paddingVertical: 2,
        borderWidth: 1,
        borderColor: Colors.hex_f0f0f0,
    },
    participantName: {
        fontSize: fontSize.font12,
        fontFamily: fontType.NunitoSemiBold,
        color: colors.baseBlack,
        marginLeft: 8,
        maxWidth: 160,
    },
    participantAvatar: {
        width: 25,
        height: 25,
        borderRadius: 12.5,
        borderWidth: 1,
        borderColor: Colors.hex_f0f0f0,
    },
    infoIconHitBox: {
        padding: 5,
    },
    detailsContainer: {
        marginTop: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.rgba_255_255_255_06,
        padding: 5,
        borderRadius: 8,
    },
    detailText: {
        fontSize: fontSize.font12,
        fontFamily: fontType.NunitoSemiBold,
        color: colors.dimBlack,
    },
    footerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        gap: 8,
        justifyContent: 'flex-end',
    },
    actionButton: {
        width: 40,
        height: 40,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.hex_fff,
        borderRadius: 16,
        // borderWidth: 1,
        // borderColor: '#3D3D3D',
        gap: 8,
    },
    btnText: {
        fontSize: fontSize.font14,
        color: colors.pureBlack,
        fontFamily: fontType.NunitoSemiBold,
        fontWeight: '500',
    },
    menuTriggerCircle: {
        width: 40,
        height: 40,
        borderRadius: 16,
        // borderWidth: 1,
        // borderColor: '#3D3D3D',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.hex_fff,
    },
    menuIconDots: {
        width: 20,
        height: 20,
    },
    menuTriggerWrapper: {
        padding: 5,
    },

    cardTitle: {
        fontSize: fontSize.font16,
        fontFamily: fontType.NunitoSemiBold,
        color: colors.baseBlack,
        lineHeight: 22,
    },
    emptyContainer: {
        marginTop: 50,
        alignItems: 'center',
    },
    emptyText: {
        color: Colors.hex_999,
        fontFamily: fontType.NunitoRegular,
        fontSize: fontSize.font14,
    },
    menuText: {
        fontSize: fontSize.font14,
        fontFamily: fontType.NunitoRegular,
        color: colors.baseBlack,
    },
    iconStyle: {
        width: 20,
        height: 20,
        tintColor: colors.dimBlack,
    },
    menuTriggerPosition: {
        padding: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
