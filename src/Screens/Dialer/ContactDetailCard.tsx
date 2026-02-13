import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Modal, Share} from 'react-native';
import {Button, ProfileImage} from '../../Component';
import {
  colors,
  fontSize,
  fontType,
  Icons,
  Images,
  matrics,
  url,
} from '../../Theme';
import Image from '../../Component/Image';
import {processAlternateNumber} from '../../Utils';
import Colors from "../../Theme/Colors";

const ContactDetailCard = ({
  visible,
  onClose,
  item,
  setCallingNumber,
  cardCalling,
  callingNumber,
  setitem,
}: any) => {
  // console.log("item dd",JSON.stringify(item));

  const alternateNumbers = processAlternateNumber(item.alternateNumber);
  // console.log("cardCalling",cardCalling);

  useEffect(() => {
    setCallingNumber(item.defaultNumber);
    setitem(item);
  }, [item]);
  const shouldShowInviteButton = !item.userId && item.isAlreadyRegistered === 0;

  const onShare = async () => {
    try {
      const result = await Share.share({
        title: 'Checkout Dylr : ',
        message:
          'I’m using Dylr for smart dialing, finding nearby services, call follow-ups, easy location sharing, and more. You’ll love it too! Try it here: https://play.google.com/store/apps/details?id=com.telephone&hl=en_IN',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Shared with activity type:', result.activityType);
        } else {
          console.log('Shared successfully');
        }
      } else if (result.action === Share.dismissedAction) {
        console.log('Share dismissed');
      }
    } catch (error: any) {
      console.error('Error sharing content:', error.message);
    }
  };

  return (
    <View style={styles.cardContainer}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Image
          source={Icons.cancel}
          type="1"
          style={styles.nextBtnImage2}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <View style={styles.header}>
        <ProfileImage
          source={
            item.profile ? {uri: url.ImageURL + item.profile} : Images.dummy1
          }
          profileViewExt={{marginHorizontal: 0}}
        />
        <View style={styles.profilePicContainer}>
        <Text style={styles.nameText}>
  {item.firstName.trim() === '' && item.lastName.trim() === ''
    ? item.phoneNumber
    : `${item.firstName} ${item.lastName}`}
</Text>
          {item.designation.length > 0 ? (
            <Text style={styles.detailText}>
              {item.designation} at {item.company}
            </Text>
          ) : (
            <Text style={styles.detailText}>{''}</Text>
          )}
        </View>
      </View>
      <View>
      {shouldShowInviteButton && (
      <Button
            title={'Invite Now'}
            buttonExtStyle={styles.saveButton}
            titleExtStyle={styles.saveTitle}
            onPress={() => onShare()}
          />
      )}   
        {item.currentCity && 
        <View style={styles.locationDetail}>
          <Text style={styles.labelText}>
            {item.currentCity && 'Lives In'}{' '}
          </Text>
          <Text style={styles.valueText}>{item.currentCity.cityName}</Text>
        </View>
        }
        {item.homeCity && 
        <View style={styles.locationDetail}>
          <Text style={styles.labelText}>
            {item.homeCity && 'Home City'}
          </Text>
          <Text style={styles.valueText}>{item.homeCity.cityName}</Text>
        </View>
        }

        <TouchableOpacity
          onPress={() => setCallingNumber(item.defaultNumber)}
          style={[
            styles.numberView,
            {marginTop: '10%', backgroundColor:cardCalling === item.defaultNumber? colors.color5:"white"},
          ]}>
          <View style={styles.radioButtonContainer}>
            <View style={[styles.radioButtonSelected, 
             { backgroundColor:cardCalling === item.defaultNumber? colors.baseBlack:"white"}]} />
          </View>
          <Text style={styles.phoneText}>{item.defaultNumber}</Text>
        </TouchableOpacity>

        {alternateNumbers.length > 1 ? (
          <TouchableOpacity
            onPress={() => setCallingNumber(alternateNumbers[1])}
            style={[styles.numberView, {marginBottom: '3%',backgroundColor:cardCalling === alternateNumbers[1] ? colors.color5:"white"}]}>
            <View style={styles.radioButtonContainer}>
              <View style={[styles.radioButtonSelected,
                { backgroundColor:cardCalling === alternateNumbers[1]? colors.baseBlack:"white"}]} />
            </View>
            <Text style={styles.phoneText}>{alternateNumbers[1]}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.numberView, {marginBottom: '3%'}]}>
            <View style={styles.radioButtonContainernon}>
              <View style={styles.radioButtonSelectednon} />
            </View>
            <Text style={styles.phoneText}>{''}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 30,
    padding: matrics.screenWidth*8/100,
    shadowColor: Colors.hex_000,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    width: matrics.screenWidth*69/100,
    marginRight: '6%',
    marginLeft: '6%',
    marginBottom: 10,
  },
  saveButton: {
    width: matrics.screenAverage*13/100,
    minHeight: matrics.screenAverage*4/100,
    marginRight:'5%',
    alignSelf:'center'
  },

  saveTitle: {
    fontSize: fontSize.font14,
      color: colors.white,
      fontFamily: fontType.NunitoSemiBold,
  },

  header: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 10, // Makes it easier to press
  },
  profilePicContainer: {
    marginBottom: 10,
    marginLeft: '4%',
  },
  nameText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    fontWeight: 'bold',
    flexShrink: 1,
    marginRight: (matrics.screenWidth * 16) / 100,
    flexWrap: 'wrap',
  },
  detailText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    marginRight: (matrics.screenWidth * 16) / 100,
    color: 'gray',
  },
  nextBtnImage2: {
    width: (matrics.screenWidth * 5) / 100,
    height: (matrics.screenWidth * 5) / 100,
    resizeMode: 'contain',
  },
  numberView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: '2%',
    width: '70%',
    marginLeft: '10%',
    padding: '2%',
    paddingLeft: '7%',
    borderRadius: 20,
  },
  phoneText: {
    fontSize: fontSize.font16,
    color: colors.pureBlack,
    marginLeft: '3%',
    fontFamily: fontType.NunitoSemiBold,
  },
  locationDetail: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'baseline',
    padding: 1.5,
  },
  labelText: {
    fontSize: fontSize.font14,
    fontWeight: 'normal', // Or use '400' for regular weight
    marginRight: 5,
  },
  radioButtonContainer: {
    height: (matrics.screenWidth * 4) / 100,
    width: (matrics.screenWidth * 4) / 100,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.baseBlack,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    height: 10,
    width: 10,
    borderRadius: 10,

  },
  radioButtonContainernon: {
    height: (matrics.screenWidth * 4) / 100,
    width: (matrics.screenWidth * 4) / 100,
    borderRadius: 10,
    borderWidth: 0,
    borderColor: colors.baseBlack,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelectednon: {
    height: 10,
    width: 10,
    borderRadius: 5,
  },
  valueText: {
    fontSize: fontSize.font16,
    fontWeight: 'bold',
  },
});

export default ContactDetailCard;
