import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Platform, PermissionsAndroid, ToastAndroid, Linking, Alert } from "react-native"
import mainStyle from "../../../Theme/Styles";
import { Button, CustomButton, CustomImage, SearchResultList } from "../../../Component";
import { Icons, colors } from "../../../Theme";
import styles from "./../Style";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { callApi } from "../../../Utils/ApiConfig";
import { filterContactsBy, showMessage } from "../../../Utils";
import { useDispatch } from 'react-redux';
import { updateLoaderStatus } from "../../../Redux/Actions/UserAction";
import Geolocation, { GeoPosition } from 'react-native-geolocation-service';
import OldPhoneNumber from "../../../Component/OldPhoneNumber";

const MasterSearch=(props: any) =>{

  const contactData = useSelector((state: any)=>state.deviceData.contactData)
  const userData = useSelector((state: any) => state.user.userData);

  const [filter, setFilter] = useState("f1")
  const [text , setText] = useState("")
  const [searchResult, setSearchResult] = useState(contactData.slice(0, 10))
  const [oldFriend,setOldFriend] = useState([])
  const [lat,setLat]=useState(0.0)
  const [lng,setLng]=useState(0.0)
  const [select,setSelect]=useState(false)

  const dispatch = useDispatch()

  
  useEffect(()=>
  {
      // console.log("dataa==>",JSON.stringify(userData));
      getLocation()
  },[])

  const getLocation = async () => {
    const hasPermission = await hasLocationPermission();

    if (!hasPermission) {
      return;
    }

    Geolocation.getCurrentPosition(
      position => {
       
        setLat(position.coords.latitude)
        setLng(position.coords.longitude)
        // console.log("posss"+JSON.stringify(position));
      },
      error => {
        Alert.alert(`Code ${error.code}`, error.message);
     
        console.log(error);
      },
      {
        accuracy: {
          android: 'high',
          ios: 'best',
        },
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        distanceFilter: 0,
        forceRequestLocation: true,
        forceLocationManager: false,
        showLocationDialog: true,
      },
    );
  };

  const hasPermissionIOS = async () => {
    const openSetting = () => {
      Linking.openSettings().catch(() => {
        Alert.alert('Unable to open settings');
      });
    };
    const status = await Geolocation.requestAuthorization('whenInUse');

    if (status === 'granted') {
      return true;
    }

    if (status === 'denied') {
      Alert.alert('Location permission denied');
    }

    if (status === 'disabled') {
      Alert.alert(
        `Turn on Location Services to allow TelePhone App to determine your location.`,
        '',
        [
          { text: 'Go to Settings', onPress: openSetting },
          { text: "Don't Use Location", onPress: () => {} },
        ],
      );
    }

    return false;
  };


  const hasLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      const hasPermission = await hasPermissionIOS();
      return hasPermission;
    }

    if (Platform.OS === 'android' && Platform.Version < 23) {
      return true;
    }

    const hasPermission = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (hasPermission) {
      return true;
    }

    const status = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (status === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    }

    if (status === PermissionsAndroid.RESULTS.DENIED) {
      ToastAndroid.show(
        'Location permission denied by user.',
        ToastAndroid.LONG,
      );
    } else if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      ToastAndroid.show(
        'Location permission revoked by user.',
        ToastAndroid.LONG,
      );
    }

    return false;
  };


  const onPressFilter = (value : string) =>
  {     
        if(value === "f4"){
          if(userData.oldNumbers && userData.oldNumbers.length>0 ){
            setFilter(value)
            setOldFriend([])
            setText('')
            if(text.length>0)
            onSearch(text , value)
          }else{
            setSelect(true)
          }
        }else {
          setFilter(value)
          setOldFriend([])
          setText('')
          if(text.length>0)
          onSearch(text , value)

      }
  }

  
  const onSearch=(param : any , filter : any)=>{

    if(param?.length > 0){
      if(filter==="f1")
      {
         const filteredContacts = filterContactsBy(contactData, param,"");
         setSearchResult(filteredContacts)
      }
      else if(filter==="f3")
      {
        const filteredContacts = filterContactsBy(contactData, param,"blood");
        setSearchResult(filteredContacts)
      }
    }
    else
    {
      setSearchResult(contactData.slice(0, 10))
    }
  }
  const CheckOldFriend=(text : any)=>{
    if(text.length>2){
      // console.log("text==> ",text+" "+filter);
      
    let body = {
      "searchQuery": text,
      "longitude":lng,
      "latitude":lat
    }


    callApi(filter==="f4"?"searchUser":"searchServices", "POST",body)
    .then((response) => {
      console.log("response "+filter+" ", JSON.stringify(response))
      dispatch(updateLoaderStatus(false))
      if (response.status == "success") {
        setOldFriend(response.data)
        // setSearchResult(response.data)
        // // dispatch(updateUserData(body))
        // navigation.navigate('Verify');
      } else {
        // showMessage("Oops, " + response.message)
      }

    })
    .catch((error) => {
      showMessage("Oops, " + error)
      dispatch(updateLoaderStatus(false))
    })

  }else{
   
    setOldFriend([])
  }

  }
  
  const onChangeText=(text : string)=>
  {
    setText(text)
      if(filter === "f4" || filter === "f2"){
        
        CheckOldFriend(text)
        
      }else
      onSearch(text , filter)


  }

  const DataChange=(item:any,index:any)=>{
   
    if(filter === "f4"){
 
    // console.log("item ==> ",JSON.stringify(item));

    setOldFriend((currentItems) => {
      const updatedItems:any = [...currentItems]; // Make a shallow copy of the array
      updatedItems[index] = item; // Replace the element at the specified index
      return updatedItems; // Return the modified array
    });
  };

    
    // const newItemsArray = [...oldFriend, item]; // Directly spread the current state for testing
    // console.log("New items array:", newItemsArray);
    // setOldFriend((prevItems) => {
    //   console.log("Updating items with:", [...prevItems, item]);
    //   return [...prevItems, item];
    // });
    // // setOldFriend(newItemsArray); // Update without the functional update form
    console.log("Items updated:", oldFriend);
  
  }

  const SearchFilteer4 =()=>{
    setSelect(false)
    setFilter("f4")
    setOldFriend([])
    setText('')
    if(text.length>0)
    onSearch(text , "f4")
  }

  useEffect(() => {
    // console.log("Items updated:", oldFriend);
  }, [oldFriend]);



  const groups = [
    {
      id: 0,
      name: "Saved Contact"
    },
    {
      id: 1,
      name: "Services Near Me"
    },
    {
      id: 2,
      name: "By Blood Group"
    },
    {
      id: 3,
      name: "Old Friend"
    },
    {
      id: 4,
      name: "Family"
    },
    {
      id: 5,
      name: "Friends"
    },
    {
      id: 6,
      name: "Office"
    },
    {
      id: 7,
      name: "Group 1"
    }
  ]

  return(
    <SafeAreaView style={{flex:1}}>
    <View style={mainStyle.screenContainer} >
      <CustomButton style={styles.searchView}>
        <TextInput
          placeholder="Search"
          placeholderTextColor={colors.baseBlack}
          style={styles.searchInputStyle}
          autoFocus={true}
          onChangeText={onChangeText} />
        <CustomImage
          source={Icons.search}
          style={styles.searchIcon}
          tintColor={colors.baseBlack} />
      </CustomButton>

      <View style={styles.groupView}>
        {
           groups.map((item,index)=>
           {
              return(
                 <View style={[styles.groupStyle,{backgroundColor:index===0?colors.pureBlack:colors.color3}]}>
                     <Text style={[styles.groupText,{color : index===0?colors.color4:colors.lightBlack}]}>{item.name}</Text>
                  </View>
              )
           })
        }
      </View>

      {/* <View style={styles.filterButtonView}>
        <Button
          title="Saved Contact"
          buttonExtStyle={[styles.filterButton, {backgroundColor: filter==="f1" ? colors.pureBlack : colors.color3 }]}
          titleExtStyle={[styles.filterTitle, {color: filter==="f1" ? colors.color4 : colors.lightBlack}]}
          onPress={()=>onPressFilter("f1")} />
        <Button
          title="Services Near Me"
          buttonExtStyle={[styles.filterButton, {backgroundColor: filter==="f2" ? colors.pureBlack : colors.color3 }]}
          titleExtStyle={[styles.filterTitle, {color: filter==="f2" ? colors.color4 : colors.lightBlack}]}
          onPress={()=>onPressFilter("f2")} />
        <Button
          title="By Blood Group"
          buttonExtStyle={[styles.filterButton, {backgroundColor: filter==="f3" ? colors.pureBlack : colors.color3 }]}
          titleExtStyle={[styles.filterTitle, {color: filter==="f3" ? colors.color4 : colors.lightBlack}]}
          onPress={()=>onPressFilter("f3")}  />
        <Button
          title="Old Friend"
          buttonExtStyle={[styles.filterButton, {backgroundColor: filter==="f4" ? colors.pureBlack : colors.color3 }]}
          titleExtStyle={[styles.filterTitle, {color: filter==="f4" ? colors.color4 : colors.lightBlack}]}
          onPress={()=>onPressFilter("f4")} />
      </View> */}
      <SearchResultList 
       data={filter ==="f4" || filter === "f2" ?oldFriend:searchResult} 
       filter={filter} onDataChange={DataChange}/>
    </View>
    <OldPhoneNumber
         isOpen={select}
         onClosed={() => setSelect(false)}
         onPress={()=>SearchFilteer4()}
        />
    </SafeAreaView>
  )
}

export default MasterSearch