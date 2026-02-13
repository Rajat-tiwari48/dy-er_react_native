import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import colors from '../../../Theme/Colors';
import { fontSize, fontType } from '../../../Theme/Fonts';
import { matrics, Icons, Images } from '../../../Theme/Constants';
import Colors from "../../../Theme/Colors";
import { fontSize, fontType } from "../../../Theme/Fonts";

// --- Types ---
interface Participant {
    id: string;
    image: any; // Using local images/icons
}

interface Task {
    id: string;
    startTime: string;
    endTime?: string;
    title: string;
    participants: Participant[];
    color: string; // Background color of the card
    hasCallIcon?: boolean;
}

// --- Dynamic Data ---
const participantsData: Participant[] = [
    { id: '1', image: Images.photo1 },
    { id: '2', image: Images.photo2 },
    { id: '3', image: Images.photo3 },
    { id: '4', image: Icons.avatar },
];

const tasksData: Task[] = [
    {
        id: '1',
        startTime: '09:30 AM',
        endTime: '10:00 AM',
        title: 'Website design\nwith responsive',
        participants: participantsData,
        color: Colors.hex_E9F0E6, // Light Greenish
        hasCallIcon: true,
    },
    {
        id: '2',
        startTime: '11:00 AM',
        endTime: '11:30 AM', // implied
        title: 'Mobile wireframing',
        participants: [participantsData[0], participantsData[1], participantsData[2]],
        color: Colors.hex_E4F6ED, // Another light green
        hasCallIcon: true,
    },
    {
        id: '3',
        startTime: '12:00 PM',
        endTime: '12:30 PM',
        title: 'Meeting\nwith client',
        participants: [participantsData[0], participantsData[2]],
        color: Colors.hex_F0EBF9, // Light Purple
        hasCallIcon: true,
    },
    {
        id: '4',
        startTime: '01:30 PM',
        endTime: '02:00 PM',
        title: 'Finance Dashboard',
        participants: participantsData,
        color: Colors.hex_E0F2F4, // Light Cyan
        hasCallIcon: true,
    },
];

const calendarDays = [
    { day: '16', weekDay: 'Mon', fullDate: '2023-08-16' },
    { day: '17', weekDay: 'Tue', fullDate: '2023-08-17' },
    { day: '18', weekDay: 'Wed', fullDate: '2023-08-18' },
    { day: '19', weekDay: 'Thu', fullDate: '2023-08-19', isSelected: true },
    { day: '20', weekDay: 'Fri', fullDate: '2023-08-20' },
    { day: '21', weekDay: 'Sat', fullDate: '2023-08-21' },
    { day: '22', weekDay: 'Sun', fullDate: '2023-08-22' },
];

const NewHypes = () => {
    const navigation = useNavigation();
    const [selectedDate, setSelectedDate] = useState('19');

    const renderCalendarStrip = () => {
        return (
            <View style={styles.calendarContainer}>
                {calendarDays.map((item, index) => {
                    const isSelected = item.day === selectedDate;
                    return (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.dayContainer,
                                isSelected && styles.selectedDayContainer,
                            ]}
                            onPress={() => setSelectedDate(item.day)}
                        >
                            <Text style={[styles.dayText, isSelected && styles.selectedText]}>
                                {item.day}
                            </Text>
                            <Text style={[styles.weekDayText, isSelected && styles.selectedText]}>
                                {item.weekDay}
                            </Text>
                            {isSelected && <View style={styles.dot} />}
                        </TouchableOpacity>
                    );
                })}
            </View>
        );
    };

    const renderTaskCard = (task: Task) => {
        return (
            <View style={[styles.cardContainer, { backgroundColor: task.color }]}>
                <View style={styles.cardHeader}>
                    <View style={styles.participantsContainer}>
                        {/* Only 1 profile pic */}
                        {task.participants.length > 0 && (
                            <Image
                                source={task.participants[0].image}
                                style={styles.participantAvatar}
                            />
                        )}
                    </View>
                    <View style={styles.actionIconsContainer}>
                        <View style={styles.iconContainer}>
                            {/* Message Icon */}
                            <Image
                                source={Icons.message}
                                style={styles.actionIcon}
                                resizeMode="contain"
                            />
                        </View>
                        {task.hasCallIcon && (
                            <View style={[styles.iconContainer, { marginLeft: 10 }]}>
                                {/* Caller Icon */}
                                <Image
                                    source={require('../../../Assets/icn/caller.png')}
                                    style={styles.actionIcon}
                                    resizeMode="contain"
                                />
                            </View>
                        )}
                    </View>
                </View>
                <Text style={styles.cardTitle}>{task.title}</Text>
            </View>
        );
    };

    const renderTimeline = () => {
        return (
            <ScrollView contentContainerStyle={styles.timelineContainer} showsVerticalScrollIndicator={false}>
                {tasksData.map((task, index) => {
                    return (
                        <View key={index} style={styles.timeSlotRow}>
                            <View style={styles.timeLabelContainer}>
                                <Text style={styles.timeLabel}>{task.startTime}</Text>
                            </View>
                            <View style={styles.taskArea}>
                                {renderTaskCard(task)}
                            </View>
                        </View>
                    );
                })}
            </ScrollView>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.hex_fff} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Image source={Icons.backArrow} style={styles.backIcon} resizeMode="contain" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Today's tasks</Text>
                <View style={styles.headerRight}>
                    <Image source={Images.photo2} style={styles.headerAvatar} />
                </View>
            </View>

            {/* Date Header */}
            <View style={styles.dateHeader}>
                <View>
                    <Text style={styles.dateTitle}>August 19</Text>
                    <Text style={styles.subSubtitle}>10 task today</Text>
                </View>
                <View style={styles.calendarIconContainer}>
                    {/* Changed calendar icon */}
                    <Image source={Icons.clock} style={styles.calendarIcon} resizeMode="contain" />
                </View>
            </View>

            {/* Calendar Strip */}
            {renderCalendarStrip()}

            {/* Timeline & Tasks */}
            <View style={styles.contentContainer}>
                {renderTimeline()}
            </View>

        </SafeAreaView>
    );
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
        fontSize: fontSize.font24, // Bigger font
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    dayContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 60, // approximate
    },
    selectedDayContainer: {
        backgroundColor: colors.baseBlack,
        borderRadius: 25,
        height: 70, // Slightly taller
    },
    dayText: {
        fontSize: fontSize.font16,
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
        marginTop: 5
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal: 20,
    },
    timelineContainer: {
        paddingBottom: 20,
    },
    timeSlotRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    timeLabelContainer: {
        width: 70,
        alignItems: 'flex-start',
        paddingTop: 10,
    },
    timeLabel: {
        fontSize: fontSize.font12,
        color: colors.dimBlack,
        fontFamily: fontType.NunitoRegular,
    },
    taskArea: {
        flex: 1,
    },
    cardContainer: {
        borderRadius: 20,
        padding: 15,
        minHeight: 100,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    participantsContainer: {
        flexDirection: 'row',
    },
    participantAvatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 1.5,
        borderColor: Colors.hex_fff,
    },
    actionIconsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: Colors.rgba_0_0_0_01,
        justifyContent: 'center',
        alignItems: 'center'
    },
    actionIcon: {
        width: 14,
        height: 14,
        tintColor: colors.dimBlack
    },
    cardTitle: {
        fontSize: fontSize.font16,
        fontFamily: fontType.NunitoBold,
        color: colors.baseBlack,
        lineHeight: 22,
    },
});

export default NewHypes;
