import React, {useEffect, useRef, useState} from 'react';
import {View, Text, Keyboard, ActivityIndicator, Alert, Pressable} from 'react-native';
import {Icons, Images, colors, matrics, url} from '../../../Theme';
import {useNavigation} from '@react-navigation/native';
import {FlashList} from '@shopify/flash-list';
import socket from '../../../Utils/socket';
import {showMessage} from '../../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import {
  addContactToDB,
  checkContactInLocalDBOldFriend,
} from '../../../LocalDB/ContactDB';
import { CustomButton, CustomImage, ProfileImage } from '../../../Component';
import styles from '../../../Component/Styles';

const SuggestionListView = (props: any) => {
  const {data,deleteItem } = props;


  // console.log('mydata',JSON.stringify(data))
  const navigation: any = useNavigation();
  const [list,setList]=useState(data)
  const userData = useSelector((state: any) => state.user.userData);
  const [isAsked, setIsasked] = useState(false);
  const dispatch = useDispatch();

//   const isContactSelected = (item: any) => {
//     const i = selectedContact.findIndex((v: {id: any}, i: any) => {
//       return v.id === item.id;
//     });

//     return i !== -1;
//   };

  const AddInsights = (item :any)=>{    
    
    console.log("item",item);
    
    if (!socket.connected) {
      // showMessage('Oops!, Socket not connected');
      return;
    }
    // setIsasked(true);
    const body = {
      type: 'click',
      receiverId: item._id,
      token: userData.token,
    };

    socket.emit('updateInsights', body, confirmInsights);

    // suggestionArray(item,filter)
    navigation.navigate('BusinessProfile', {
      data: item,
      keyboard:'',
      comingFrom: 'services',
    });
  }
  const confirmInsights = (response: any) => {
    console.log("AddInsights",JSON.stringify(response));
    
    
  };
  const onPressItem = (item: any, index: any) => 
  {
   
   
      if (item.filter === 10) 
      {
        AddInsights(item)
      } 
      else if(item.filter === 12)
      {
        
        if(item.profileType == 2){

          navigation.navigate('BusinessProfile', {
            data: item,
            comingFrom: 'oldfriend',
            keyboard:'',
            timeline:false
          });
        } else {
          navigation.navigate('CompleteProfile', {
              data: item,
              comingFrom: 'oldfriend',
              timeline:false
            });
          }
      }
      else
      {

       
        if(item.profileType == 2){

          navigation.navigate('BusinessProfile', {
            data: item,
            comingFrom: 'savedContact',
            keyboard:'',
            timeline:false
          });
        } else {
          navigation.navigate('CompleteProfile', {
              data: item,
              comingFrom: 'savedContact',
              timeline:false
            });
          }
      }
   
  };



  useEffect(() => {
    if (!socket.connected) socket.connect();
  }, []);

  const isFilter4or2 = (filter:any) => {
    if (filter === 12 || filter === 10) return true;
    else false;
  };
  const openProfileImage = (item: any) => {    
    if(item.profile)
    {
       let uri = url.ImageURL + item.profile 
       navigation.navigate('ImageViewer', { data: uri})
    }
    else{}
  }


  
  const profilePic = (item: any) => {
    // console.log("profilePic",JSON.stringify(item));
    
    // Check if the item has a profile picture
    if (item.profile && item.profile.length > 0) {
     
      
      // Further check if the profile should be taken from the business user
      if (item.fromBusinessUser && item.businessUser && item.businessUser.profile) {
        console.log("dddd");
        return { uri: url.ImageURL + item.businessUser.profile };
      } else {
        return { uri: url.ImageURL +item.profile};
      }
    } else {
      // If no profile, return the first letter of the firstName or a placeholder
      return Images.dummy1
    }
  };
  
  const getPhoneNumber = (item: any) => {
    if (item.isBusinessUser && item.businessUser && item.businessUser.officeContactNumber) {
      return item.businessUser.officeContactNumber;
    } else {
      return item.phoneNumber;
    }
  };

  const getAddress = (item: any) => {
  
    
    if (item.isBusinessUser && item.businessUser && item.businessUser.officeAddress) {
      return item.businessUser.officeAddress;
    } else if (item.currentCity && item.currentCity.cityName) {
      return `Living in ${item.currentCity.cityName}`;
    } else {
      return null;
    }
  };



  const renderItem = ({item, index}: any) => {
    
    return (
        <View>
            
      
      <CustomButton
        style={styles.resultCard}
        onPress={() => {
         onPressItem(item, index);
        }}>
       <Pressable  onPress={() => openProfileImage(item)} >
        <ProfileImage
           source={profilePic(item)}  // Directly use the profilePic function return value
        />
        </Pressable>
        <View style={styles.resultCenterView}>
          <Text style={styles.resultUsername}>
            {item.filter === 10
              ? item.businessUser.buisnessname
              : item.firstName + ' ' + item.lastName}
          </Text>
          {!isFilter4or2(item.filter) && (
             <Text style={styles.resultUserCompany}>{getPhoneNumber(item)}</Text>
          )}

          {item.filter === 10 ? (
            <>
              <Text style={styles.categoryText}>{item.businessUser.category}</Text>
              {item?.location?.address && (
                <Text style={styles.resultCity}>{item.businessUser.location?.address}</Text>
              )}
            </>
          ) : (
            <>
              
            {getAddress(item) && (
              <Text style={styles.resultCity}>
                {getAddress(item)}
              </Text>
            )}
            </>
          )}
          {!checkContactInLocalDBOldFriend(item) && (
            <>
              {item.filter === 12 && (
                <View
                  style={{
                    padding: '3%',
                    paddingLeft:0,
                  }}>
                   
                  {item.connection !== "start" ? (
                    <CustomButton style={{ flexDirection: 'row',}}>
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
                    <CustomButton style={{ flexDirection: 'row',}}onPress={() => AskToContact(item, index)}>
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
        <Pressable onPress={()=>deleteItem(item.id)}>      
        <CustomImage
          source={
             Icons.delete
          }
          style={styles.deleteIcon}
          tintColor={colors.color6}
        />
       </Pressable>

      </CustomButton>
      </View>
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
    const modifiedObject = { ...item, connection: 'pending' }; // Change 'value' to the new value
    // onDataChange(modifiedObject,index)
    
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
          height: (matrics.screenAverage * 50) / 100,
          alignItems: 'center',
        }}>
        <Text style={styles.noContactMatch}>No Contact Match</Text>
      </View>
    );
  };


  return (
    <FlashList
      data={data}
      extraData={data}
      keyboardShouldPersistTaps="always"
      renderItem={renderItem}
      ItemSeparatorComponent={separator}
      ListEmptyComponent={emptyList}
      ListFooterComponentStyle={{height: (matrics.screenAverage * 10) / 100}}
      estimatedItemSize={200}
     
    />
  );
};

export default SuggestionListView;
