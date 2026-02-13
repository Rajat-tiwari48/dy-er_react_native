import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Platform,
  NativeModules,
  NativeEventEmitter,
  Alert,
  Pressable,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {FlashList} from '@shopify/flash-list';
import {useNavigation} from '@react-navigation/native';

import moment from 'moment';
import { colors, fontSize, fontType, matrics, url } from '../../../Theme';
import ContactItem from '../../../Component/SavedContactListItem';
import { CustomButton } from '../../../Component';
import mainStyle from '../../../Theme/Styles';
import Colors from "../../../Theme/Colors";

const ContactList = React.memo((props: any) => {
  const navigation: any = useNavigation();
  const { ContactsModule } = NativeModules;



  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    console.log("aaaa");
    // alert("1111")
    const startTime = Date.now();  // Start time in milliseconds

    ContactsModule.getContacts((contactList:any) => {

      const endTime = Date.now();  // End time in milliseconds

      console.log("ooo");
      const timeInSeconds = (endTime - startTime) / 1000;  // Convert milliseconds to seconds
      // alert("Time taken to fetch contacts (in seconds):"+timeInSeconds);
  
     
      setContacts(contactList);
      // alert("2222")
    });
  }, []);

  




//   const openProfile = (item: any) => {

//     // console.log("itemmmmmmmmm====>",JSON.stringify(item));
//     if(item.profileType == 2){

//       navigation.navigate('BusinessProfile', {
//         data: item,
//         comingFrom: 'savedContact',
//         keyboard:'',
//         timeline:false
//       });
//     } else {
//       navigation.navigate('CompleteProfile', {
//           data: item,
//           comingFrom: 'savedContact',
//           timeline:false
//         });
// }
    

//   };

//   const openProfileImage = (item: any) => {
//     if (item.profile) {
//       let uri = url.ImageURL + item.profile;
//       navigation.navigate('ImageViewer', {data: uri});
//     } else {
//     }
//   };

//   const getStatus=(item:any)=>{
//     // console.log("<<<<<<item>>>",JSON.stringify(item));
//       // Further check if the profile should be taken from the business user
//       if (item.fromBusinessUser && item.businessUser && item.businessUser.profile) {
//         return item.businessUser.category
//     }else{
//       if (!isEmpty(item.availabilityStatus)) {
//         if(item.availabilityStatus.reason){
          
//           let date =item.availabilityStatus.time
//           const currentDateTime = moment();
//           const inputDateTime = moment(date);

//           // console.log("current time ",currentDateTime);
//           // console.log("coming tiome",inputDateTime);
//           const localTime = moment.utc(date).format('hh:mm A');
//           const daysDiff = inputDateTime.diff(currentDateTime, 'days');
  
//           let dayIndicator = '';
//           if (daysDiff === 0) {
//             dayIndicator = 'today';
//           } else if (daysDiff === 1) {
//             dayIndicator = 'tomorrow';
//           }
          
//           if (inputDateTime.isAfter(currentDateTime)) {
          
//             return item.availabilityStatus.reason +"till " + dayIndicator +localTime
//           } else {
            
//             return item.userStatus
//           }
          

//         }
//         else {
//           return item.userStatus
//         }

//       }else{
//         return item.userStatus
//       }
//     }
//   }
 
  const renderItem = ({item, index}: any) => {

    // console.log("render data issue",JSON.stringify(item));
    // const isFirstIndex = index === 0 ? true : false;
    // const isFirst =
    //   index === 0 ||
    //   (contactData[index - 1]?.firstName || ' ')[0]?.toUpperCase() !==
    //     (item.firstName || ' ')[0]?.toUpperCase();
    // const isLast =
    //   (contactData[index + 1]?.firstName || ' ')[0]?.toUpperCase() !==
    //   (item.firstName || ' ')[0]?.toUpperCase();

    // const status=getStatus(item)
    // console.log("status",JSON.stringify(item));
    
    return (
    
      
                <View >
                    <Text>{item.name }</Text>
                    {/* <Text style={mainStyle.contactName}>{"profileType "}{item.profileType}</Text> */}

                    <Text >{item.number}</Text>
                </View>
    
       
     
    );
  };

  // const keyExtractor = useCallback((item: any) => {
  //   return item?.name ? item.name.toString() : '';
  // }, []);
  


//   const handleScroll = useCallback(
//     (event: any) => {
//       const scrollY = event.nativeEvent.contentOffset.y;
//       if (scrollY >= searchContainerHeight) {
//         setSticky(true);
//       } else {
//         setSticky(false);
//       }
//     },
//     [searchContainerHeight],
//   );

//   const onLayout = (event: any) => {
//     const {height} = event.nativeEvent.layout;
//     setSearchContainerHeight(height);
//   };

//   const listHeaderComponent = () => {
//     return (
//       <>
//         <FavoriteView />
//         <View onLayout={onLayout}>
//           {!sticky ? (
//             <SearchContainer />
//           ) : (
//             <View style={{paddingVertical: (matrics.screenWidth * 1) / 100}}>
//               <Text></Text>
//             </View>
//           )}
//         </View>
//       </>
//     );
//   };

//   const syncContact = async () => 
//     {
//       //deleteAllRecords();
//       // showMessage('Syncing Saved Contact');
//       const timeout = setTimeout(() => {
//               const data = { token: userData.token };

//         socket.emit('getBothSstatus', data,getconfirmRespon);

//         // console.log("cehck 12345");
        
//         dispatch({ type: GET_CONTACTS, data: { type: 'RESET' } });
//       }, 500);
//       return () => clearTimeout(timeout);
//     };
  
//     useEffect(()=>{


//       socket.on("availablityStatusbyContact",data => 
//         {
//           console.log("========== availablityStatusbyContact ===========",data)
//           if(data.status === true){
//             dispatch({type: UPDATE_AVAILABLITY_STATUS_LIVE, data: data});

//           }
//         });
//     },[])

    // useEffect(()=>{

    //   const data = { token: userData.token };
    //   if(socket.connected){
    //     // Alert.alert("cehcl")

    //     socket.emit('getBothStatus', data,getconfirmRespon);
    //   }else{
    //     socket.connect();
    //   }
   

    // },[socket.connected])

    // const getconfirmRespon=(res:any)=>{
    //   if(res.status == true){
    //     dispatch({type: UPDATE_AVAILABLITY_STATUS, data: res.data});
    //   }
    //   // console.log("getBothStatus",JSON.stringify(res));


    // }

//   useEffect(() => {
//     const subscription = contactObserverEmitter.addListener('onContactChange', () => {
      
//       // console.log("new contact added sync in progress");
//       //  syncContact()

//     });

//     // Start observing contacts
//     ContactObserver.startObserving()
//       .then(() => {
//         // console.log("Started observing contacts changes");
//       })
//       .catch((error:any) => {
//         console.error("Error starting observer: ", error);
//       });

//     // Cleanup on unmount
//     return () => {
//       subscription.remove();
//       ContactObserver.stopObserving()
//         .then(() => {
//           console.log("Stopped observing contacts changes");
//         })
//         .catch((error:any) => {
//           console.error("Error stopping observer: ", error);
//         });
//     };
//   }, []);

  

  return (
    <View style={styles.container}>
      {/* {sticky && (
        <View style={styles.stickyHeader}>
        
        </View>
      )} */}

      <FlashList
        showsVerticalScrollIndicator={false}
        data={contacts}
        estimatedItemSize={2000}
     
        // ListHeaderComponent={listHeaderComponent}
        renderItem={renderItem}
        // keyExtractor={keyExtractor}
        // onScroll={handleScroll}
        scrollEventThrottle={16}
      />
    </View>
  );
});

export default ContactList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  stickyHeader: {
    position: 'absolute',
    width: '100%',
    zIndex: 1,
    backgroundColor: colors.inputBg,
    paddingBottom: (matrics.screenWidth * 2) / 100,
  },

  containerStyle: {
    minHeight: Platform.OS == 'android' ? 10000 : 1000,
  },
  centerView: {
    flex: 1,
    marginHorizontal: (matrics.screenWidth * 1) / 100,
  },
  myStatusText: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.manrope_bold,
  },
  contactName: {
    color: colors.pureBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.manrope_bold,
  },
  profileImageView: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 0.8) / 100,
    marginVertical: (matrics.screenWidth * 2.5) / 100,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
  },
  profileImage: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
  },
  profileImageWithStatus: {
    height: (matrics.screenWidth * 10) / 100,
    width: (matrics.screenWidth * 10) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
  },
  profileText: {
    color: colors.white,
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_bold,
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: Colors.hex_8CA06E,
  },
  profileTextWithStatus: {
    color: colors.white,
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_bold,
    height: (matrics.screenWidth * 10) / 100,
    width: (matrics.screenWidth * 10) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: Colors.hex_8CA06E,
  },
  itemContainer: {
    width: '90%',
    backgroundColor: 'white',
    alignSelf: 'center',
    flexDirection: 'row',
  },
  itemFirst: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  itemLast: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  listEmptyView: {
    flex: 1,
    alignContent: 'center',
    alignItems: 'center',
  },
});

