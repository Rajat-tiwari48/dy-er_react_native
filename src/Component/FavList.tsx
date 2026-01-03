import React, { useEffect, useRef, useState } from "react";
import { View, Text, TextInput, Alert, Linking, Platform, Keyboard, Pressable, NativeModules, ActivityIndicator } from "react-native"
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import socket from "../Utils/socket";
import { isEmpty, showMessage } from "../Utils";
import { addFavourite, updateProfileTimeline } from "../Redux/Actions/UserAction";
import mainStyle from "../Theme/Styles";
import CustomButton from "./CustomButton";
import styles from "./Styles";
import { colors, Icons, Images, matrics, url } from "../Theme";
import CustomImage from "./CustomImage";
import { FlashList } from "@shopify/flash-list";
import moment from "moment";
import ProfileImage from "./ProfileImage";
import Button from "./Button";

const FavList=(props: any)=>{

  const navigation:any = useNavigation()
  const dispatch = useDispatch()
  const [text, setText] = useState('');

  const contactData = useSelector((state: any)=>state.deviceData.contactData)
  const userData = useSelector((state: any)=> state.user.userData)
  const [selectedContact, setSelectedContact] = useState<any>([])
  const [searchResult, setSearchResult] = useState(contactData)
  const [loadingContact, setLoadingContact] = useState<{ [key: string]: boolean }>({});

  useEffect(()=>{
    
    if(!socket.connected) socket.connect();
  }, [])


  useEffect(()=>{
    
    setSearchResult(contactData)
  }, [])


// Use useEffect to log the updated state after the loader state changes
useEffect(() => {
  console.log("Updated loadingContact state:", loadingContact);
}, [loadingContact]);


    const onSelectMultipleContact=(item:any, index: any)=>{
      Keyboard.dismiss()
      const i = selectedContact.findIndex((v:any, i:any)=>{
        return v.phoneNumber === item.phoneNumber
      })
      let selectedArray = [...selectedContact]
  
      if(i === -1){
        selectedArray.push(item)
      }else{
        selectedArray.splice(i, 1)
      }
      setSelectedContact(selectedArray)
    }




  const debounce = (func: { (param: any): void; apply?: any; }, delay: number) => {
    let timeoutId: string | number | NodeJS.Timeout | undefined;
    return (...args: any) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        func.apply(this, args);
      }, delay);
    };
  };

  // const compareString=(obj: any, str: string)=>{
  //   console.log("objj",JSON.stringify(obj));
    
  //   return (
  //     obj?.firstName.slice(0, str.length).toUpperCase() === str.toUpperCase() ||
  //     obj?.lastName.slice(0, str.length).toUpperCase() === str.toUpperCase() ||
  //     (obj?.firstName+" "+obj?.lastName).slice(0, str.length).toUpperCase() === str.toUpperCase()
  //   );
  // }

  const compareString = (obj: any, str: string) => {
    // Safely default firstName and lastName to empty strings if they are undefined or null
    const firstName = obj?.firstName ? obj.firstName : '';
    const lastName = obj?.lastName ? obj.lastName : '';
  
    console.log("objj", JSON.stringify(obj));
    
    return (
      firstName.slice(0, str.length).toUpperCase() === str.toUpperCase() ||
      lastName.slice(0, str.length).toUpperCase() === str.toUpperCase() ||
      (firstName + " " + lastName).slice(0, str.length).toUpperCase() === str.toUpperCase()
    );
  };

  const compareNumber=(obj: any, num: string)=>{
    return obj.phoneNumber.includes(num) || obj.alternateNumber.includes(num);
  }
  
  const onSearch=(param : any)=>{
    setText(param)
    if(param?.length > 0){
      console.log("param",param);
        setSearchResult(
          contactData.filter(
            (item: any) =>
              compareString(item, param) 
          ),
        );
    }else{
      setSearchResult(contactData)
    }
  }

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


  const openProfileImage = (item: any) => {    
    if(item.profile)
    {
       let uri = url.ImageURL + item.profile 
       navigation.navigate('ImageViewer', { data: uri})
    }
    else{}
  }
  
  const profilePic = (item: any) => {
    // Check if the item has a profile picture
    if (item.profile && item.profile.length > 0) {
     
      
      // Further check if the profile should be taken from the business user
      if (item.fromBusinessUser && item.businessUser && item.businessUser.profile) {
      
        return { uri: url.ImageURL + item.businessUser.profile };
      } else {
       
        return { uri: url.ImageURL +item.profile};
      }
    } else {
      // If no profile, return the first letter of the firstName or a placeholder
      
      return Images.dummy1
    }
  };
  

  // const addToFavourite = (item:any,index:any) => {
  //   alert("item"+item.phoneNumber)
  //   // setLoader(true)
  //   setLoadingContact({ ...loadingContact, [item.phoneNumber]: true }); // Set the contact as loading
  //   console.log("loading",JSON.stringify(loadingContact));
    
  //   const updatedContacts = searchResult.map((contact: any) => {

  //     if (contact.phoneNumber === item.phoneNumber) {
  //       console.log("contact",JSON.stringify(contact));

  //       // console.log("item",JSON.stringify(item));
  //       // myData.isFavourite = !contact.isFavourite;

  //       return { ...contact, isFavourite: !contact.isFavourite };
  //     }
  //     return contact;
  //   });
  //   // console.log("updatedContacts",JSON.stringify(updatedContacts));
  //   setSearchResult(updatedContacts);
  //   dispatch(addFavourite(item));

  //   updateContact(
  //     item.recordID,
  //     item.rawContactId,
  //     item.firstName + ' ' + item.lastName,
  //     item.alternateNumber,
  //     { ...item, isFavourite: !item.isFavourite } // Pass the updated item

  //   ).then(response => {
  //     console.log('response' + response);
  //     console.log("iyem",item.phoneNumber);
      
      
  //     setLoadingContact({ ...loadingContact, [item.phoneNumber]: false }); // Set loading to false after updating
  //     console.log(JSON.stringify(loadingContact));

  //     // dispatch(addFavourite(item));
  //     showMessage('Contact Updated');
  //   }).catch((error) => {
  //     showMessage('Error updating contact');
  //     setLoadingContact({ ...loadingContact, [item.phoneNumber]: false }); // Set loading to false on error
  //   });;
    
  // };

  const addToFavourite = async (item: any, index: any) => {
    // Show loader for this contact
    setLoadingContact({ ...loadingContact, [item.phoneNumber]: true });
  
    try {
      // Update contact's favourite status in the UI
      const updatedContacts = searchResult.map((contact: any) => {
        if (contact.phoneNumber === item.phoneNumber) {
          return { ...contact, isFavourite: !contact.isFavourite }; // Toggle favourite status
        }
        return contact;
      });
  
      setSearchResult(updatedContacts); // Update the search result with the new favourite status
      dispatch(addFavourite(item)); // Dispatch to update the Redux store
  
      // Call the updateContact function to update the contact in the native module (or API)
      await updateContact(
        item.recordID,
        item.rawContactId,
        item.firstName + ' ' + item.lastName,
        item.alternateNumber,
        { ...item, isFavourite: !item.isFavourite } // Pass the updated item
      );
  
      // Show success message
      showMessage('Contact Updated');
    } catch (error) {
      // Handle the error and show a failure message
      console.error('Error updating contact:', error);
      showMessage('Error updating contact');
    } finally {
      
      
      // Ensure that the loader is turned off after the update operation (success or failure)
      setLoadingContact({ ...loadingContact, [item.phoneNumber]: false });
      console.log("after",loadingContact);
    }
  };
  

  

  const updateContact = async (
    recordID: string,
    rawID: string,
    newDisplayName: string,
    phoneNumbers: any,
    myData: any
  ) => {
    console.log("newDisplayName", phoneNumbers);
  
    try {
      // Ensure `phoneNumbers` is an actual array
      const formattedPhoneNumbers = Array.isArray(phoneNumbers)
        ? phoneNumbers
        : JSON.parse(phoneNumbers); // Parse if it's a stringified array
  
      const response = await new Promise((resolve, reject) => {
        NativeModules.CallModule.updateContact(
          recordID,
          rawID,
          newDisplayName,
          formattedPhoneNumbers, // Pass the corrected array
          myData,
          (successMessage: any) => resolve(successMessage),
          (errorMessage: any) => reject(errorMessage)
        );
      });
      console.log(response); // Contact updated successfully
    } catch (error) {
      console.error(error); // Handle the error
    }
  };
  

  const renderItem = ({item, index}: any) => {
    
    // console.log("render itemm==> ",item);
    
    return (
      <CustomButton
        style={styles.resultCard}
        onPress={() => {
          addToFavourite(item,index)
        }}>
       <Pressable  onPress={() => openProfileImage(item)} >
        <ProfileImage
         source={profilePic(item)}  // Directly use the profilePic function return value
        />
        
        </Pressable>
        <View style={styles.resultCenterView}>
          <Text style={styles.resultUsername}>
            {item.firstName + ' ' + item.lastName}
          </Text>
          {/* <Text style={styles.resultUsername}>{JSON.stringify(loadingContact)}</Text> */}
        </View>
      
        <CustomButton onPress={()=>addToFavourite(item,index)}>

        {loadingContact[item.phoneNumber] ? (
              <ActivityIndicator size="small" color={colors.baseBlack} />
            ):
                  <CustomImage
                    source={
                      item?.isFavourite ? Icons.blackHeart : Icons.greyHeart
                    }
                    style={styles.resultNextIcon}
                  />
                }
           
                </CustomButton>
      </CustomButton>
    );
  };




  return(
    <SafeAreaView style={{flex:1,}}>
    <View style={[mainStyle.screenContainer,{paddingTop:'5%'}]}>
      <CustomButton style={styles.searchView}>
        <TextInput
          placeholder="Search"
          value={text}
          placeholderTextColor={colors.baseBlack}
          style={styles.searchInputStyle}
          onChangeText={(text)=>onSearch(text)}
        />

         {text.length > 0 ? (
            <Pressable onPress={() => onSearch('')}>
              <CustomImage
                source={Icons.close}
                style={styles.searchIcon}
                tintColor={colors.baseBlack}
              />
            </Pressable>
          ) : (
            <CustomImage
              source={Icons.search}
              style={styles.searchIcon}
              tintColor={colors.baseBlack}
            />
          )}
      </CustomButton>

      <FlashList
      data={searchResult}
      extraData={loadingContact}
      keyboardShouldPersistTaps="always"
      renderItem={renderItem}
      ItemSeparatorComponent={separator}
      ListEmptyComponent={emptyList}
      ListFooterComponentStyle={{height: (matrics.screenAverage * 10) / 100}}
      estimatedItemSize={200}
    />

     
    </View>

 
    </SafeAreaView>
  )
}

export default FavList