import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {Button} from '../../../../Component';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PersonIcon from '../../../../Assets/icn/person.svg';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

interface FollowUpCardProps {
  service: string;
  time: string;
  assignedTo: string;
  status: string;
  image?: string;
}

const FollowUpCard: React.FC<FollowUpCardProps> = ({
  service,
  time,
  assignedTo,
  status,
  image,
}) => {
  const fallbackImage = require('../../../../Assets/Images/photo1.png');

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9}>
      <View style={styles.topRow}>
        <Image
          source={image ? {uri: image} : fallbackImage}
          style={styles.image}
        />
      </View>

      <View style={styles.followUpWrapper}>
        <Button
          title={status}
          buttonExtStyle={styles.followUpBtn}
          titleExtStyle={styles.followUpText}
          onPress={() => console.log(`${status} pressed`)}
        />
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.title} numberOfLines={1}>
          {service}
        </Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="time-outline"
            color="#A3A3A3"
            size={hp('1.8%')}
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>{time}</Text>
          <Text style={styles.infoDot}> • </Text>
          <PersonIcon color="#A3A3A3" height={14} width={14} />
          <Text style={styles.infoText}> {assignedTo}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default FollowUpCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#141414',
    borderRadius: wp('3%'),
    padding: wp('3.5%'),
    marginBottom: hp('2%'),
    flexDirection: 'column',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  image: {
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: wp('3%'),
    borderWidth: 1,
    borderColor: '#3D3D3D',
  },
  followUpWrapper: {
    position: 'absolute',
    top: hp('1%'),
    right: wp('4.5%'),
  },
  followUpBtn: {
    backgroundColor: '#C4F933',
    borderRadius: wp('2.5%'),
    paddingVertical: hp('0.4%'),
    paddingHorizontal: wp('1.5%'),
    width: wp('21%'),
    height: hp('3.2%'),
    justifyContent: 'center',
  },
  followUpText: {
    color: '#282828',
    fontFamily: 'Manrope',
    fontWeight: '600',
    fontSize: hp('1.5%'),
    letterSpacing: 0,
  },
  bottomRow: {
    marginTop: hp('1.5%'),
  },
  title: {
    color: '#FFFFFF',
    fontSize: hp('2%'),
    fontWeight: '600',
    fontFamily: 'Manrope',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('0.5%'),
  },
  infoText: {
    color: '#A3A3A3',
    fontSize: hp('1.6%'),
    paddingLeft: wp('1%'),
  },
  infoDot: {
    color: '#A3A3A3',
    fontSize: hp('1.6%'),
    paddingRight: wp('1%'),
  },
  infoIcon: {
    marginRight: wp('1%'),
    width: hp('1.6%'),
    height: hp('1.7%'),
  },
});
