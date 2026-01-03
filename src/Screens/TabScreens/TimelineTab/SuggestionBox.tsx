import React, {useEffect, useState} from 'react';
import {
  FlatList,
  NativeModules,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  Icons,
  Images,
  colors,
  fontSize,
  fontType,
  matrics,
  url,
} from '../../../Theme';
import CustomImage from '../../../Component/CustomImage';
import {FlashList} from '@shopify/flash-list';

import {useNavigation} from '@react-navigation/native';

import {
  CustomButton,
  EmptyListView,
  Loader,
  ProfileImage,
} from '../../../Component';
import {useSelector} from 'react-redux';
import {showMessage} from '../../../Utils';
import socket from '../../../Utils/socket';

interface RenderItemProps {
  item: any;
  index: number;
}

const SuggestionBox = React.memo((props: any) => {
  const navigation: any = useNavigation();
  const suggestions = useSelector((state: any) => state.user.suggestion);
  const userData = useSelector((state: any) => state.user.userData);
  const [data, setData] = useState([]);
  const {route} = props;


  // console.log("suggestionsbox==>",JSON.stringify(data));
  useEffect(() => {
    if (!socket.connected) socket.connect();
  }, []);

  useEffect(() => {
    if(data.length == 0){
      setData(suggestions);
    } 
  }, [suggestions]);

  const AskToContact = (item: any, index: any) => {
    if (!socket.connected) {
      showMessage('Oops!, Socket not connected');
      return;
    }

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

    console.log('ask to connect');

    const modifiedObject = {...item, isFriendRequestSent: 'pending'}; // Change 'value' to the new value
    setData(currentItems => {
      const updatedItems: any = [...currentItems]; // Make a shallow copy of the array
      updatedItems[index] = modifiedObject; // Replace the element at the specified index
      return updatedItems; // Return the modified array
    });
  };
  const confirmSingleShared = (response: any) => {
    //

    showMessage('Connection Request send successfully');

    // dispatch(updateProfileTimeline(response.data))
  };

  const confirmInsights = (response: any) => {
    console.log("res click",JSON.stringify(response));
};

  const renderItem = ({item, index}: any) => {
    // console.log("iteem => ",item.type);

    return (
      <>
        {!(item.type === 'business') ? (
          <CustomButton
            style={[
              styles.resultCard,
              {marginTop: index === 0 ? (matrics.screenAverage * 1) / 100 : 0},
            ]}
            onPress={() =>
              navigation.navigate('CompleteProfile', {
                data: item,
                comingFrom: 'oldfriend',
                timeline:false
              })
            }>

            <Pressable
            // onPress={() => openProfileImage(item)}
            >
              <ProfileImage
                profileViewExt={styles.profileViewExt}
                profileImageExt={styles.profileImageExt}
                source={
                  item.profile
                    ? {uri: url.ImageURL + item.profile}
                    : Images.dummy1
                  // Images.dummy1
                }
              />
            </Pressable>
            <View style={styles.resultCenterView}>
              <Text style={styles.resultUsername}>
                {item.firstName + ' ' + item.lastName}
              </Text>

              {/* <Text style={styles.resultUserCompany}>{"9199191199"}</Text> */}

              {item?.currentCity?.cityName && (
                <Text style={styles.resultCity}>
                  Living in {item.currentCity.cityName}
                </Text>
              )}

              <View
                style={{
                  padding: '3%',
                  paddingLeft: 0,
                }}>
                {item.isFriendRequestSent !== 'start' ? (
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
                    <Text style={styles.addtocontact}>{'Ask To Connect'}</Text>
                  </CustomButton>
                )}
              </View>
            </View>
          </CustomButton>
        ) : (
          <Pressable
            style={[
              styles.contactDetailView,
              {marginTop: index === 0 ? (matrics.screenAverage * 1) / 100 : 0},
            ]}
            onPress={() =>{
              const body = {
                type: 'click',
                receiverId: item.businessUser._id,
                token: userData.token,
              };
              console.log("body clickc",JSON.stringify(body));
              socket.emit('updateInsights', body, confirmInsights);
              navigation.navigate('BusinessProfile', {
                data: item,
                comingFrom: 'oldfriend',
                keyboard:'',
              }) }
            }>
            <View style={{flexDirection: 'row'}}>
              <ProfileImage
                source={
                  item.profile
                    ? {uri: url.ImageURL + item.businessUser.profile}
                    : Images.dummy1
                  // Images.dummy1
                }
                profileViewExt={styles.profileViewExt}
                profileImageExt={styles.profileImageExt}
              />
              <View>
                <Text style={styles.contactName}>{item.businessUser.buisnessname}</Text>
                <Text style={styles.contactCity} numberOfLines={2}>{item.businessUser.location.address}</Text>
                <Text
                  style={[
                    styles.contactName,
                    {marginBottom: (matrics.screenAverage * 1) / 100},
                  ]}>
                  {item.businessUser.officeContactNumber}
                </Text>
              </View>
            </View>

            <View style={styles.callTabView}>
              <CustomImage source={Icons.contact} style={styles.tabIcon} />
            </View>
          </Pressable>
        )}
      </>
    );
  };

  return (
    <View
            style={{ }}>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={data}
              extraData={data}
             
              scrollEnabled={false}
              renderItem={renderItem}
              keyExtractor={(item, index) => index.toString()}
            />
            <Text
              style={styles.seemore}
              onPress={() => navigation.navigate('SuggestionList')}>
              See More
              
            </Text>
            <CustomImage source={Icons.downarw} style={styles.downarw} />
          </View>
  );
});

export default SuggestionBox;

const styles = StyleSheet.create({
  topBlankView: {
    marginTop: (matrics.screenAverage * 3) / 100,
    marginBottom: (matrics.screenAverage * 3) / 100,
    justifyContent: 'center',
  },
  seemore: {
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    marginTop:'5%',
    fontFamily: fontType.NunitoBold,
    paddingHorizontal: (matrics.screenWidth * 5) / 100,
    alignSelf: 'center',
  },
  resultCard: {
    backgroundColor:colors.color2,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenAverage * 3) / 100,
  },
  resultCenterView: {
    flex: 1,
  },
  contactDetailView: {
    backgroundColor:colors.color2,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    padding: (matrics.screenAverage * 1) / 100,
    borderRadius: (matrics.screenAverage * 3) / 100,
    justifyContent: 'space-between',
  },
  contactUserView: {},
  contactName: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoSemiBold,
    marginTop: (matrics.screenAverage * 0.8) / 100,
  },
  contactCity: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    width:"40%"
    
    // marginVertical: matrics.screenAverage*0.5/100
  },
  resendIcon: {
    width: (matrics.screenAverage * 2) / 100,
    aspectRatio: 1 / 1,
    marginRight: '1%',
    marginTop: '1%',
  },
  profileViewExt: {
    height: (matrics.screenAverage * 6) / 100,
    width: (matrics.screenAverage * 6) / 100,
  },
  profileImageExt: {
    height: (matrics.screenAverage * 6) / 100,
    width: (matrics.screenAverage * 6) / 100,
  },

  resultUsername: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
  },
  resultUserCompany: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
  },
  resultCity: {
    color: colors.gray,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoBold,
  },
  resultNextIcon: {
    height: (matrics.screenAverage * 4) / 100,
    width: (matrics.screenAverage * 4) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
  },
  addtocontact: {
    color: colors.pureBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
  },
  categoryText: {
    color: colors.dimBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoBold,
  },

  callTabView: {
    backgroundColor: colors.baseBlack,
    borderRadius: (matrics.screenAverage * 2) / 100,
    width: (matrics.screenWidth * 10) / 100,
    height: (matrics.screenWidth * 10) / 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '3%',
    position:'absolute',
    right:5,
  },
  tabIcon: {
    width: (matrics.screenAverage * 6) / 100,
    height: (matrics.screenAverage * 6) / 100,
  },
  downarw:{
    width: (matrics.screenAverage * 2) / 100,
    height: (matrics.screenAverage * 2) / 100,
    alignSelf:'center',
    marginBottom: (matrics.screenAverage * 3) / 100,
  },
  callNoteInfoView: {
    flexDirection: 'row',
    marginHorizontal: (matrics.screenWidth * 6) / 100,
    paddingVertical: (matrics.screenWidth * 2.5) / 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendIcon2: {
    width: (matrics.screenAverage * 2.5) / 100,
    aspectRatio: 1 / 1,
  },
  callNoteText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoExtraBold,
    color: colors.pureBlack,
    marginLeft: (matrics.screenAverage * 2) / 100,
  },
});
