import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Keyboard,
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet, // Added StyleSheet
} from 'react-native';
import styles from './Styles'; // Keeping original styles for fallback
import ProfileImage from './ProfileImage';
import {Icons, Images, colors, fontSize, matrics, url} from '../Theme';
import CustomImage from './CustomImage';
import CustomButton from './CustomButton';
import {useNavigation} from '@react-navigation/native';
import {FlashList} from '@shopify/flash-list';
import socket from '../Utils/socket';
import {isEmpty, showMessage} from '../Utils';
import {useDispatch, useSelector} from 'react-redux';
import {
  addContactToDB,
  checkContactInLocalDBOldFriend,
} from '../LocalDB/ContactDB';
import moment from 'moment';
import Colors from "../Theme/Colors";
import { fontType } from "../Theme/Fonts";
import { getServiceImage } from '../Utils/ServiceImageMapping';

const SearchResultList = (props: any) => {
  const {
    data,
    selectedContact,
    keyword,
    type,
    suggestionArray,
    filter,
    onSelectContact,
    onDataChange,
  } = props;

  const navigation: any = useNavigation();
  const [list, setList] = useState(data);
  const userData = useSelector((state: any) => state.user.userData);
  const [isAsked, setIsasked] = useState(false);
  const dispatch = useDispatch();

  const isContactSelected = (item: any) => {
    const i = selectedContact.findIndex((v: {phoneNumber: any}, i: any) => {
      return v.phoneNumber === item.phoneNumber;
    });
    return i !== -1;
  };

  const AddInsights = (item: any) => {
    if (!socket.connected) return;

    const body = {
      type: 'click',
      receiverId: item.businessUser._id,
      token: userData.token,
    };
    socket.emit('updateInsights', body, confirmInsights);
    suggestionArray(item, filter);
    navigation.navigate('BusinessProfile', {
      data: item,
      keyboard: keyword,
      comingFrom: 'services',
    });
  };

  const confirmInsights = (response: any) => {
    console.log('res click', JSON.stringify(response));
  };

  const onPressItem = (item: any, index: any) => {
    if (type === 'option') {
      onSelectContact(item, index);
    } else {
      if (filter === 10) {
        AddInsights(item);
      } else if (filter === 12) {
        suggestionArray(item, filter);
        if (item.profileType == 2) {
          navigation.navigate('BusinessProfile', {
            data: item,
            comingFrom: 'oldfriend',
            keyboard: keyword,
            timeline: false,
          });
        } else {
          navigation.navigate('CompleteProfile', {
            data: item,
            comingFrom: 'oldfriend',
            timeline: false,
          });
        }
      } else {
        suggestionArray(item, filter);
        if (item.profileType == 2) {
          navigation.navigate('BusinessProfile', {
            data: item,
            comingFrom: 'savedContact',
            keyboard: keyword,
            timeline: false,
          });
        } else {
          navigation.navigate('CompleteProfile', {
            data: item,
            comingFrom: 'savedContact',
            timeline: false,
          });
        }
      }
    }
  };

  useEffect(() => {
    if (!socket.connected) socket.connect();
  }, []);

  const isFilter4or2 = () => {
    if (filter === 12 || filter === 10) return true;
    else false;
  };

  const openProfileImage = (item: any) => {
    if (item.profile) {
      let uri = url.ImageURL + item.profile;
      navigation.navigate('ImageViewer', {data: uri});
    }
  };

  const getStatus = (item: any) => {
    if (
      item.fromBusinessUser &&
      item.businessUser &&
      item.businessUser.profile
    ) {
      return item.businessUser.category;
    } else {
      if (!isEmpty(item.availabilityStatus)) {
        if (item.availabilityStatus.reason) {
          let date = item.availabilityStatus.time;
          const currentDateTime = moment.tz('Asia/Kolkata');
          const inputDateTime = moment.tz(
            date,
            'YYYY-MM-DD HH:mm:ss',
            'Asia/Kolkata',
          );
          const localTime = moment
            .utc(date)
            .tz('Asia/Kolkata')
            .format('hh:mm A');

          if (inputDateTime.isAfter(currentDateTime)) {
            return item.availabilityStatus.reason + ' till ' + localTime;
          } else {
            return item.userStatus;
          }
        } else {
          return item.userStatus;
        }
      } else {
        return item.userStatus;
      }
    }
  };

  const profilePic = (item: any) => {
    // If it's a service, try to get local image first or as override
    if (filter === 10 && item.businessUser?.category) {
      const localImg = getServiceImage(item.businessUser.category);
      if (localImg) return localImg;
    }

    if (item.profile && item.profile.length > 0) {
      if (item.businessUser && item.businessUser.profile) {
        return {uri: url.ImageURL + item.businessUser.profile};
      } else {
        return {uri: url.ImageURL + item.profile};
      }
    } else {
      return Images.dummy1;
    }
  };

  const getPhoneNumber = (item: any) => {
    if (
      item.isBusinessUser &&
      item.businessUser &&
      item.businessUser.officeContactNumber
    ) {
      return item.businessUser.officeContactNumber;
    } else {
      return item.phoneNumber;
    }
  };

  const getAddress = (item: any) => {
    if (
      item.isBusinessUser &&
      item.businessUser &&
      item.businessUser.officeAddress
    ) {
      return item.businessUser.officeAddress;
    } else if (item.currentCity && item.currentCity.cityName) {
      return `Living in ${item.currentCity.cityName}`;
    } else {
      return null;
    }
  };

  // --- RENDER ITEM ---
  const renderItem = ({item, index}: any) => {
    
    // Check if this is a "Service" item (Filter 10)
    const isService = filter === 10; 

    return (
      <CustomButton
        style={[styles.resultCard, isService && localStyles.serviceCard]} // Apply specific card style for services
        onPress={() => {
          onPressItem(item, index);
        }}>
        
        {/* Profile Image */}
        <Pressable onPress={() => openProfileImage(item)}>
          <ProfileImage
            source={profilePic(item)}
            // Force rounded square for services
            style={isService ? localStyles.serviceImage : undefined} 
            imageStyle={isService ? localStyles.serviceImage : undefined}
          />
        </Pressable>

        {/* Center Content */}
        <View style={styles.resultCenterView}>
          
          {/* Header Row: Name & Rating (For Services) */}
          <View style={isService ? localStyles.headerRow : null}>
            
            {/* NAME */}
            <Text 
              style={[styles.resultUsername, isService && { flex: 1, marginRight: 5 }]} 
              numberOfLines={1}
            >
              {filter === 10
                ? item.businessUser.buisnessname
                : item.firstName + ' ' + item.lastName}
            </Text>

            {/* RATING PILL (Only for Services) */}
            {isService && item.averageRating !== undefined && (
               <View style={localStyles.ratingContainerTopRight}>
                  <View style={localStyles.ratingPill}>
                      <Text style={localStyles.ratingText}>
                        {Number(item.averageRating).toFixed(1)} ★
                      </Text>
                  </View>
                  <Text style={localStyles.ratingCountText}>
                      ({item.ratingsCount})
                  </Text>
               </View>
            )}
          </View>

          {/* Subtitle / Phone */}
          {!isFilter4or2() && (
            <Text style={styles.resultUserCompany}>{getPhoneNumber(item)}</Text>
          )}

          {/* Content Specific to Services (Filter 10) */}
          {filter === 10 ? (
            <>
              {/* Category • Distance */}
              <Text style={localStyles.categoryText}>
                {item.businessUser.category} • {((item.businessUser.distance / 1000).toFixed(2))}{' km away'}
              </Text>

              {/* Description */}
              <Text
                style={localStyles.descriptionText}
                numberOfLines={2}>
                {item.businessUser.description || "All services available"}
              </Text>
              
              {/* REMOVED: Old Rating Container from bottom */}
            </>
          ) : (
            // Logic for Non-Service items (Old Friend, etc.)
            <>
              {getAddress(item) && (
                <Text style={styles.resultCity}>{getAddress(item)}</Text>
              )}
              {getStatus(item).length > 0 && (
                <Text style={styles.resultCity}>{getStatus(item)}</Text>
              )}
            </>
          )}

          {/* Logic for "Old Friend" (Filter 12) Buttons */}
          {!checkContactInLocalDBOldFriend(item) && (
            <>
              {filter === 12 && (
                <View
                  style={{
                    padding: '3%',
                    paddingLeft: 0,
                  }}>
                  {item.connection !== 'start' ? (
                    <CustomButton style={{flexDirection: 'row'}}>
                      <CustomImage
                        source={Icons.check}
                        tintColor={colors.pureBlack}
                        style={styles.resendIcon}
                      />
                      <Text style={styles.addtocontact}>
                        {'Connection Request Sent'}
                      </Text>
                    </CustomButton>
                  ) : (
                    <CustomButton
                      style={{flexDirection: 'row'}}
                      onPress={() => AskToContact(item, index)}>
                      <CustomImage
                        source={Icons.attach}
                        style={styles.resendIcon}
                      />
                      <Text style={styles.addtocontact}>
                        {'Ask To Connect'}
                      </Text>
                    </CustomButton>
                  )}
                </View>
              )}
            </>
          )}
        </View>

        {/* Right Arrow / Radio Icon */}
        {/* HIDE arrow for Services to match screenshot */}
        {!isService && (
            <CustomImage
            source={
                type === 'option'
                ? isContactSelected(item)
                    ? Icons.selectedRadio
                    : Icons.emptyRadio
                : Icons.rightArrowGray
            }
            style={styles.resultNextIcon}
            tintColor={colors.color6}
            />
        )}
      </CustomButton>
    );
  };

  const AskToContact = (item: any, index: any) => {
    Keyboard.dismiss();
    if (!socket.connected) {
      showMessage('Oops!, Socket not connected');
      return;
    }
    setIsasked(true);
    const body = {
      type: 'friendRequest',
      recievers: [item._id],
      eventData: {
        firstName: item.firstName,
        lastName: item.lastName,
        profile: item.profile,
        userId: item._id,
        phoneNumber: item.phoneNumber,
        alternateNumber: item.alternateNumber,
        status: 'pending',
      },
      token: userData.token,
    };
    socket.emit('ShareContacts', body, confirmSingleShared);
    const modifiedObject = {...item, connection: 'pending'}; 
    onDataChange(modifiedObject, index);
  };

  const confirmSingleShared = (response: any) => {
    setIsasked(true);
    showMessage('Connection Request send successfully');
  };

  const separator = () => {
    return <View style={{height: (matrics.screenAverage * 2) / 100}} />;
  };

  const emptyList = () => {
    return (
      <View
        style={{
          height: (matrics.screenAverage * 70) / 100,
          alignItems: 'center',
          alignContent: 'center',
          paddingTop: '20%',
        }}>
        <Text style={styles.noContactMatch}>No Contact Match</Text>
      </View>
    );
  };

  return (
    <View style={{marginTop: '5%', flex: 1, marginHorizontal: '1'}}>
      <FlashList
        data={data}
        extraData={selectedContact}
        keyboardShouldPersistTaps="always"
        renderItem={renderItem}
        ItemSeparatorComponent={separator}
        ListEmptyComponent={emptyList}
        ListFooterComponentStyle={{height: (matrics.screenAverage * 10) / 100}}
        estimatedItemSize={200}
      />
    </View>
  );
};

export default SearchResultList;

// --- Local Styles to override/add to existing styles ---
const localStyles = StyleSheet.create({
  serviceCard: {
     alignItems: 'flex-start',
    //  paddingVertical: 6,
  },
  serviceImage: {
    width: 40,
    height: 40,
    borderRadius: 12, // Rounded Square
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 2
  },
  ratingContainerTopRight: {
      flexDirection: 'row',
      alignItems: 'center',
  },
  ratingPill: {
      backgroundColor: Colors.hex_000, // Black background
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 2,
      marginRight: 4,
  },
  ratingText: {
      color: Colors.hex_fff,
      fontSize: fontSize.font11,
      fontWeight: 'bold',
      fontFamily: fontType.manrope,
  },
  ratingCountText: {
      color: Colors.hex_888,
      fontSize: fontSize.font12,
      fontFamily: fontType.manrope,
  },
  categoryText: {
    color: Colors.hex_666,
    fontSize: fontSize.font13,
    fontFamily: fontType.manrope,
    marginBottom: 4,
  },
  descriptionText: {
    color: Colors.hex_999,
    fontSize: fontSize.font12,
    fontFamily: fontType.manrope,
  }
});