import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Keyboard,
  ActivityIndicator,
  Alert,
  Pressable,
} from 'react-native';
import styles from './Styles';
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

  // console.log('mydata',data)
  const navigation: any = useNavigation();
  const [list, setList] = useState(data);
  const userData = useSelector((state: any) => state.user.userData);
  const [isAsked, setIsasked] = useState(false);
  const dispatch = useDispatch();

  const isContactSelected = (item: any) => {
    console.log('selectedArray' + JSON.stringify(selectedContact));
    const i = selectedContact.findIndex((v: {phoneNumber: any}, i: any) => {
      return v.phoneNumber === item.phoneNumber;
    });

    return i !== -1;
  };

  const AddInsights = (item: any) => {
    console.log('item', JSON.stringify(item));

    if (!socket.connected) {
      // showMessage('Oops!, Socket not connected');
      return;
    }
    // setIsasked(true);
    const body = {
      type: 'click',
      receiverId: item.businessUser._id,
      token: userData.token,
    };

    console.log('body clickc', JSON.stringify(body));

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
    console.log('item', JSON.stringify(item));

    if (type === 'option') {
      console.log(type + '==>', item);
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
        // console.log("savedContact friend",item.firstName+" filter "+filter);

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
    } else {
    }
  };

  const getStatus = (item: any) => {
    // console.log("<<<<<<item>>>",JSON.stringify(item));
    // Further check if the profile should be taken from the business user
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

          // console.log("current time ",currentDateTime);
          // console.log("coming tiome",inputDateTime);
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
    // Check if the item has a profile picture
    if (item.profile && item.profile.length > 0) {
      console.log('1');

      // Further check if the profile should be taken from the business user
      if (item.businessUser && item.businessUser.profile) {
        console.log('2');
        return {uri: url.ImageURL + item.businessUser.profile};
      } else {
        console.log('3');
        return {uri: url.ImageURL + item.profile};
      }
    } else {
      // If no profile, return the first letter of the firstName or a placeholder
      console.log('4');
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

  const renderItem = ({item, index}: any) => {
    console.log('Business itemm==> ', JSON.stringify(item));

    return (
      <CustomButton
        style={styles.resultCard}
        onPress={() => {
          onPressItem(item, index);
        }}>
        <Pressable onPress={() => openProfileImage(item)}>
          <ProfileImage
            source={profilePic(item)} // Directly use the profilePic function return value
          />
        </Pressable>
        <View style={styles.resultCenterView}>
          <Text style={styles.resultUsername}>
            {filter === 10
              ? item.businessUser.buisnessname
              : item.firstName + ' ' + item.lastName}
          </Text>

          {!isFilter4or2() && (
            <Text style={styles.resultUserCompany}>{getPhoneNumber(item)}</Text>
          )}

          {filter === 10 ? (
            <>
              <Text style={styles.categoryText}>
                {item.businessUser.category} • {((item.businessUser.distance / 1000).toFixed(2))}{' km away'}
              </Text>
              <Text
                style={[
                  styles.categoryText,
                  {
                    fontSize: fontSize.font13,
                    color: colors.gray,
                    marginVertical: '1%',
                    marginBottom: '4%',
                  },
                ]}
                numberOfLines={2}>
                {
                  item.businessUser.description 
                }
              </Text>
              <View style={styles.ratingContainer}>
                <Text style={styles.rating}>
                  {/* {item.averageRating} ★ */}
                  {item.averageRating.toFixed(1)} ★
                </Text>
                <Text style={styles.reviews}>({item.ratingsCount})</Text>
              </View>
            </>
          ) : (
            <>
              {getAddress(item) && (
                <Text style={styles.resultCity}>{getAddress(item)}</Text>
              )}

              {getStatus(item).length > 0 && (
                <Text style={styles.resultCity}>{getStatus(item)}</Text>
              )}
            </>
          )}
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

    // item.connection = "pending"
    const modifiedObject = {...item, connection: 'pending'}; // Change 'value' to the new value
    onDataChange(modifiedObject, index);
  };
  const confirmSingleShared = (response: any) => {
    //
    setIsasked(true);
    showMessage('Connection Request send successfully');

    // dispatch(updateProfileTimeline(response.data))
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
    <View style={{marginTop: '5%', flex: 1, marginHorizontal: '2%'}}>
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
