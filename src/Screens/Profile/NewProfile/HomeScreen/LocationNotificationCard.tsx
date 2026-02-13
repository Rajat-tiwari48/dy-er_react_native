import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../../Theme';
import { Button } from '../../../../Component';

// Assuming you have these icons or similar. 
import LocationIcon from '../../../../Assets/icn/Location.svg';
import Colors from "../../../../Theme/Colors";
import { fontType } from "../../../../Theme/Fonts";

interface LocationNotificationCardProps {
    currentCity?: string;
    onIgnore?: () => void;
    onNotify?: () => void;
    image?: string;
}

const LocationNotificationCard: React.FC<LocationNotificationCardProps> = ({
    currentCity = "Hapur city",
    onIgnore,
    onNotify,
    image
}) => {
    const fallbackImage = require('../../../../Assets/Images/photo1.png');

    return (
        <View style={styles.card}>
            <View style={styles.mainRow}>
                {/* Location Icon Container */}
                <View style={styles.iconContainer}>
                    <LocationIcon width={wp('6%')} height={wp('6%')} color={Colors.hex_00A3FF} />
                </View>

                {/* Text Content */}
                <View style={styles.contentContainer}>
                    <Text style={styles.text}>
                        You are in <Text style={styles.boldText}>{currentCity}</Text> now.
                    </Text>
                    <Text style={styles.text}>
                        Want to notify your friends?
                    </Text>
                </View>

                {/* Profile Image (Top Right) - Optional, typically in top right absolute or flex-end */}
                {image && (
                    <View style={{ position: 'absolute', top: 0, right: 0 }}>
                        <Image
                            source={{ uri: image }}
                            style={styles.profileImage}
                        />
                    </View>
                )}
            </View>

            {/* Buttons Row */}
            <View style={styles.buttonRow}>
                {/* Ignore Button */}
                <TouchableOpacity style={styles.ignoreButton} onPress={onIgnore} activeOpacity={0.7}>
                    {/* <Ionicons name="close-circle-outline" size={wp('4.5%')} color={Colors.hex_fff} style={{ marginRight: 6 }} /> */}
                    <Text style={styles.ignoreText}>Ignore</Text>
                </TouchableOpacity>

                {/* Notify Button */}
                <TouchableOpacity style={styles.notifyButton} onPress={onNotify} activeOpacity={0.7}>
                    {/* <Ionicons name="notifications-outline" size={wp('4.5%')} color={Colors.hex_000} style={{ marginRight: 6 }} /> */}
                    <Text style={styles.notifyText}>Notify</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default LocationNotificationCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.hex_141414,
        borderRadius: wp('3%'),
        padding: wp('3.5%'),
        marginBottom: hp('1%'),
        width: wp('85%'),
        height: hp('17%'),
        justifyContent: 'space-between',
        alignSelf: 'center',
        // borderWidth: 1, // Removed border
        // borderColor: Colors.hex_1A1A1A,
        minHeight: hp('13%'), // Approximate height of FollowUpCard or let content drive it
    },
    mainRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: hp('1.5%'),
        paddingRight: wp('8%'), // Space for the absolute positioned profile image if needed
    },
    iconContainer: {
        width: wp('12%'),
        height: wp('12%'),
        borderRadius: wp('3%'),
        backgroundColor: Colors.rgba_0_163_255_01,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: Colors.hex_00A3FF,
        borderWidth: 1,
        marginRight: wp('3%'),
    },
    profileImage: {
        width: wp('8%'), // Smaller profile image
        height: wp('8%'),
        borderRadius: wp('4%'),
        borderWidth: 1,
        borderColor: Colors.hex_3D3D3D,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    text: {
        color: Colors.hex_B0B0B0,
        fontSize: hp('1.7%'),
        fontFamily: fontType.manrope_regular,
        lineHeight: hp('2.5%'),
    },
    boldText: {
        fontFamily: fontType.manrope_bold,
        fontWeight: '700',
        color: Colors.white,
        fontSize: hp('1.8%'),
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: wp('3%'),
    },
    ignoreButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp('1%'),
        borderRadius: wp('2.5%'),
        borderWidth: 1,
        borderColor: Colors.hex_555,
        backgroundColor: 'transparent',
    },
    ignoreText: {
        color: Colors.white,
        fontFamily: fontType.manrope_medium,
        fontSize: hp('1.6%'),
    },
    notifyButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp('1%'),
        borderRadius: wp('2.5%'),
        backgroundColor: Colors.white,
    },
    notifyText: {
        color: Colors.pureBlack,
        fontFamily: fontType.manrope_bold,
        fontSize: hp('1.6%'),
    },
});
