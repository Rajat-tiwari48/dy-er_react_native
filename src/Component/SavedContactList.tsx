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
  FlatList,
} from 'react-native';
import {colors, fontSize, fontType, matrics, url} from '../Theme';
import {useDispatch, useSelector} from 'react-redux';
import {FlashList} from '@shopify/flash-list';
import {useNavigation} from '@react-navigation/native';
import FavoriteView from '../Screens/TabScreens/ContactTab/FavoriteView';
import SearchContainer from '../Screens/TabScreens/ContactTab/SearchContainer';
import ContactItem from './SavedContactListItem';
import { deleteAllRecords, getContactInLocalDBWithNumber, getlocalDataDetails } from '../LocalDB/ContactDB';
import { isEmpty, showMessage } from '../Utils';
import {  UPDATE_AVAILABLITY_STATUS, UPDATE_AVAILABLITY_STATUS_LIVE } from '../Redux/Constants';
import socket from '../Utils/socket';
import moment from 'moment';
import { getContactsShort } from '../Redux/Actions/DeviceDataAction';
import Colors from "../Theme/Colors";
const { ContactsModule } = NativeModules;

const SavedContactList = React.memo((props: any) => {
  const navigation: any = useNavigation();

  // console.log("stacck saved contaccct list ");
  
   const shortContactList = useSelector((state:any) => state.deviceData.shortContactList);

   const contactData = useSelector((state:any) => state.deviceData.contactData);


  // console.log("shortcontacct",shortContactList);
  
  
  const [sticky, setSticky] = useState(false);
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);
  const [contact,setContect]=useState([])
  const [searchContainerHeight, setSearchContainerHeight] = useState(0);
  const { ContactObserver } = NativeModules;
  const contactObserverEmitter = new NativeEventEmitter(ContactObserver);

  const openProfile = (item: any) => {

   
    // console.log("itemmmmmmmmm====>",JSON.stringify(item));
    let data = getContactInLocalDBWithNumber(item.primaryPhoneNumber)
    console.log("dataaa  details",data);
    if(data!=undefined){
      
    if(data.profileType == 2){

      navigation.navigate('BusinessProfile', {
        data: data,
        comingFrom: 'savedContact',
        timeline:false
      });
    } else {
      navigation.navigate('CompleteProfile', {
          data: data,
          comingFrom: 'savedContact',
          timeline:false
        });
  }

}
  };

  useEffect(() => {
    // Dispatch the action to start fetching contacts
    // dispatch(getContactsShort());

    // ContactsModule.getPrimaryContacts((result) => {
    //   if (result) {
    //     console.log("result",result);
    //     setContect(result)
        
    //   } else {
    //   }
    // });

  }, []);

  const openProfileImage = (item: any) => {
    if (item.profile) {
      let uri = url.ImageURL + item.profile;
      navigation.navigate('ImageViewer', {data: uri});
    } else {
    }
  };

  const getStatus=(item:any)=>{
    // console.log("<<<<<<item>>>",JSON.stringify(item));
      // Further check if the profile should be taken from the business user
      if (item.fromBusinessUser && item.businessUser && item.businessUser.profile) {
        return item.businessUser.category
    }else{
      if (!isEmpty(item.availabilityStatus)) {
        if(item.availabilityStatus.reason){
          
          let date =item.availabilityStatus.time
          const currentDateTime = moment.tz('Asia/Kolkata');
        const inputDateTime = moment.tz(date, 'YYYY-MM-DD HH:mm:ss', 'Asia/Kolkata');

          // console.log("current time ",currentDateTime);
          // console.log("coming tiome",inputDateTime);
          const localTime = moment.utc(date).format('hh:mm A');
          const daysDiff = inputDateTime.diff(currentDateTime, 'days');
  
          let dayIndicator = '';
          if (daysDiff === 0) {
            dayIndicator = 'today';
          } else if (daysDiff === 1) {
            dayIndicator = 'tomorrow';
          }
          
          if (inputDateTime.isAfter(currentDateTime)) {
          
            return item.availabilityStatus.reason +"till " + dayIndicator +localTime
          } else {
            
            return item.userStatus
          }
          

        }
        else {
          return item.userStatus
        }

      }else{
        return item.userStatus
      }
    }
  }
 
  const renderItem = ({item, index}: any) => {

    // if(index==0)
    //   alert(index)

    // console.log("render data issue",JSON.stringify(item));
    const isFirstIndex = index === 0 ? true : false;
    const isFirst =
      index === 0 ||
      (shortContactList[index - 1]?.name || ' ')[0]?.toUpperCase() !==
        (item.name || ' ')[0]?.toUpperCase();
    const isLast =
      (shortContactList[index + 1]?.name || ' ')[0]?.toUpperCase() !==
      (item.name || ' ')[0]?.toUpperCase();

    const status=getStatus(item)
    // console.log("status",JSON.stringify(item));
    
    return (
    
      <ContactItem
        item={item}
        isFirst={isFirst}
        isLast={isLast}
        openProfile={openProfile}
        isFirstIndex={isFirstIndex}
        status={status}
        openProfileImage={openProfileImage}
      />
     
    );
  };

  const keyExtractor = useCallback((item: any) => {
    return item?.name ? item.name.toString() : '';
  }, []);
  
  const listEmptyComponent = () => {
    return (
      <View style={styles.listEmptyView}>
        {/* {isContactLoading ? (
          <ActivityIndicator size={'large'} color={colors.baseBlack} />
        ) : (
          <Text>No Contacts Available</Text>
        )} */}
      </View>
    );
  };

  const handleScroll = useCallback(
    (event: any) => {
      const scrollY = event.nativeEvent.contentOffset.y;
      if (scrollY >= searchContainerHeight) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    },
    [searchContainerHeight],
  );

  const onLayout = (event: any) => {
    const {height} = event.nativeEvent.layout;
    setSearchContainerHeight(height);
  };

  const listHeaderComponent = () => {
    return (
      <>
        <FavoriteView />
        <View onLayout={onLayout}>
          {!sticky ? (
            <SearchContainer />
          ) : (
            <View style={{paddingVertical: (matrics.screenWidth * 1) / 100}}>
              <Text></Text>
            </View>
          )}
        </View>
      </>
    );
  };

 
    useEffect(()=>{


      socket.on("availablityStatusbyContact",data => 
        {
          console.log("========== availablityStatusbyContact ===========",data)
          if(data.status === true){
            dispatch({type: UPDATE_AVAILABLITY_STATUS_LIVE, data: data});

          }
        });
    },[])

    useEffect(()=>{

      const data = { token: userData.token };
      if(socket.connected){
        // Alert.alert("cehcl")

        socket.emit('getBothStatus', data,getconfirmRespon);
      }else{
        socket.connect();
      }
   

    },[socket.connected])

    const getconfirmRespon=(res:any)=>{
      if(res.status == true){
        dispatch({type: UPDATE_AVAILABLITY_STATUS, data: res.data});
      }
      // console.log("getBothStatus",JSON.stringify(res));


    }

  useEffect(() => {
    const subscription = contactObserverEmitter.addListener('onContactChange', () => {
      
      // console.log("new contact added sync in progress");
      //  syncContact()

    });

    // Start observing contacts
    ContactObserver.startObserving()
      .then(() => {
        // console.log("Started observing contacts changes");
      })
      .catch((error:any) => {
        console.error("Error starting observer: ", error);
      });

    // Cleanup on unmount
    return () => {
      subscription.remove();
      ContactObserver.stopObserving()
        .then(() => {
          console.log("Stopped observing contacts changes");
        })
        .catch((error:any) => {
          console.error("Error stopping observer: ", error);
        });
    };
  }, []);

  const renderContact = ({ item }) => (
    <View style={{ padding: 10 }}>
      <Text>{item.name}</Text>
      <Text>{item.phone}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {sticky && (
        <View style={styles.stickyHeader}>
          <SearchContainer />
        </View>
      )}

<FlatList
  data={shortContactList}
  renderItem={renderItem}
  keyExtractor={keyExtractor}
  onScroll={handleScroll}
  initialNumToRender={10} // Number of items to render initially
  maxToRenderPerBatch={10} // Number of items to render in each batch
  windowSize={5} // Number of items to keep in memory outside of the visible area
  updateCellsBatchingPeriod={50} // Time (ms) between rendering batches
  removeClippedSubviews={true} // Unmount items outside of view to save memory
/>
    </View>
  );
});

export default SavedContactList;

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
    fontFamily: fontType.NunitoBold,
  },
  contactName: {
    color: colors.pureBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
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
    fontFamily: fontType.NunitoBold,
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
    fontFamily: fontType.NunitoBold,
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
