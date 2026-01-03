import React, { useEffect, useRef, useState } from "react"
import { View, Text, Pressable, TextInput, KeyboardAvoidingView, Alert, Image } from "react-native"
import { Button, CustomButton, CustomImage, InputField, PopupContainer, ProfileImage, ProfileTab, TabView, TimelineTab } from "../../Component"
import { Icons, Images, colors, fontType, matrics, url } from "../../Theme"
import styles from "../Profile/Styles"
import { useDispatch, useSelector } from "react-redux"
import { addFavourite, editProfile, updateLoaderStatus } from "../../Redux/Actions/UserAction"
import Contacts from "react-native-contacts";
import { showMessage } from "../../Utils"
import { SafeAreaView } from "react-native-safe-area-context"
import { addContactToDB,  checkContactInLocalDB, checkContactInLocalDBNum, checkContactInLocalDBOldFriend,  getContactInLocalDB, } from "../../LocalDB/ContactDB"
import { GET_USER_DETAIL_SUCCESS, SET_CONTACTS } from "../../Redux/Constants"
import ImageCropPicker from "react-native-image-crop-picker";
import BusinessProfileTab from "../../Component/BusinessProfileTab"
import { callApi } from "../../Utils/ApiConfig"
import socket from "../../Utils/socket"

const BusinessProfile = (props: any) => {
  
  const { navigation } = props
  const { data, comingFrom, keyboard } = props.route.params
  
  
  const dispatch = useDispatch()
  const [tempData,settempData]=useState(data)
  const profileDetail = useSelector((state: any) => state.user.profileDetail)
  const userData = useSelector((state: any) => state.user.userData);

  const contactData = useSelector((state: any) => state.deviceData.contactData)
  const [isEditable, setEditable] = useState(false)
  const [isSaved, setSaved] = useState(false)
  const [username, setUsername] = useState(tempData?.businessUser?.buisnessname)
  const [designation, setDesignation] = useState(tempData?.businessUser.description)
  const [company, setCompany] = useState(tempData?.businessUser.category)
  const [isOpen, setOpen] = useState(false)
  const [profile, setProfile] = useState(url.ImageURL + tempData?.businessUser.profile)

  // const [isFavourite, setFavourite] = useState(data.isFavourite)

  const usernameRef:any = useRef(null)

  const tabsBussinesUser = ['Profile', 'Timeline']


  console.log("   keyboard  : ",   keyboard);

  console.log("data in bussiness profile ========from params  : ",JSON.stringify(data));
  
  // console.log("profileDetail in bussiness profile ========from params  : ",profileDetail);

  // 

  
  useEffect(() => {
    if(comingFrom === "scanner"){
      const body = {
        type: 'click',
        receiverId: data.businessUser._id,
        token: userData.token,
      };
  
      socket.emit('updateInsights', body, confirmInsights);
    }
   
      
    // console.log("check dbb old save  ",checkContactInLocalDB(tempData.businessUser?.officeContactNumber));

    dispatch({ type: GET_USER_DETAIL_SUCCESS, data: data })
    if (comingFrom === 'savedContact') {
      setSaved(true);
    } else {
      setSaved(checkContactInLocalDBNum(tempData.businessUser?.officeContactNumber));
    }
  }, [])

  useEffect(() => {
    if (isEditable) usernameRef.current.focus()
  }, [isEditable])

  const onClickEdit = () => {
    setEditable(prevState => !prevState)
  }

  const onSaveContact = () => {
    dispatch(updateLoaderStatus(true))
    const name = username.split(' ');
    
    var newPerson = {
      phoneNumbers: [{
        label: 'mobile',
        number: tempData.businessUser?.officeContactNumber,
      }],
      familyName: name[1] ? name[1] : '',
      givenName: name[0],
    }

    Contacts.addContact(newPerson)
      .then((contact) => {
        showMessage("Contact Saved.")
        setSaved(true)

        let array = [{
          "firstName": name[0],
          "lastName": name[1] ? name[1] : '', 
          "phoneNumber": tempData.phoneNumber,    
          "userId": tempData.userId,
          "profile": tempData.profile,
          "userStatus": tempData.userStatus,
          "currentCity": tempData.currentCity,
          "isAlreadyRegistered": tempData.isAlreadyRegistered,
          "homeCity":tempData.homeCity,
          "designation": tempData.designation,
          "company": tempData.company,
          "emailId": tempData.emailId,
          "upiId": tempData.upiId,
          "bloodGroup": tempData.bloodGroup,
          "userQr": tempData.userQr,
          "recordID": tempData.recordID,
          "isFavourite": tempData.isFavourite,
          "isSpam":tempData.isSpam,
          "isBlock":tempData.isBlock,
          "defaultNumber":tempData.defaultNumber,
          "availabilityStatus":tempData.availabilityStatus,
          "businessUser":tempData.businessUser,
          "alternateNumber" : tempData.alternateNumber,
          "isBusinessUser":tempData.isBusinessUser,
          "fromBusinessUser":tempData.fromBusinessUser,
          "profileType":tempData.profileType,
          "groups":JSON.stringify([{"id" : 1 , "name" : "Public"}]),
        }]

        const obj = addContactToDB(array)
        
        const sortedArray = [...contactData, obj].sort((a, b) => (a.firstName || "").localeCompare(b.firstName || ""))
        
        
        dispatch({ type: SET_CONTACTS, data: sortedArray })
        dispatch(updateLoaderStatus(false))
      })


      saveInsightsApi()

      if (!socket.connected) {
        // showMessage('Oops!, Socket not connected');
        return;
      }
      // setIsasked(true);
      const body = {
        type: 'save',
        receiverId: data.businessUser._id,
        token: userData.token,
      };
  
      socket.emit('updateInsights', body, confirmInsights);


    }
    const confirmInsights = (response: any) => {
      console.log("response save",JSON.stringify(response));
      
    };
    useEffect(() => {
      if (!socket.connected) socket.connect();
    }, []);


    const saveInsightsApi =()=>{
      let body = 
      {
        subscriberId:data.businessUser?._id
      }
  
       console.log("body  : addSubscriber ",body);
       
      callApi("addSubscriber", "POST",body)
      .then((response) => {
         console.log("response  addSubscriber : ",response);
      })
      .catch((error) => {
      })
    
    }

  const openGallery = () => {
    // Alert.alert("Working")
    if (!isEditable) return

    ImageCropPicker.openPicker({
      mediaType: "photo",
      cropping: true,
      freeStyleCropEnabled: true
      // height: 500,
      // width: 500
    })
      .then((image) => {
        // 
        setProfile(image.path)
      })
  }

  const onSaveChanges = (data: any) => {

    let formData = new FormData()
    const name = username.split(" ")
    formData.append("firstName", name[0])
    formData.append("lastName", name[1] ? name[1] : "")
    formData.append("designation", designation)
    formData.append("company", company)
    formData.append("currentCity", JSON.stringify(data.currentCity))
    formData.append("homeCity", JSON.stringify(data.homeCity))
    formData.append("phoneNumber", data.phoneNumber)
    formData.append("alternateNumber", data.alternateNumber)
    formData.append("emailId", data.emailId)
    formData.append("upiId", data.upiId)
    formData.append("bloodGroup", data.bloodGroup)

    if (profile !== url.ImageURL + profileDetail.profile) {
      let img:any = {
        name: "checkkkkk.jpg",
        type: "image/jpeg",
        uri: profile,
      };

      formData.append("profile", img)
    }
    dispatch(editProfile(formData))
    setEditable(false)
  }

  const addToFavourite = () => {
    dispatch(addFavourite(profileDetail))
  }

  const shareContact = () => {
    navigation.navigate("SelectContact", { data: data, comingFrom: "profile" })
  }




  return(
    <SafeAreaView style={{ flex: 1 }}>
        <View style={{  flex: 1, backgroundColor: colors.inputBg}}>
          <View style={{ backgroundColor: colors.color2, alignItems: 'flex-end' }}>
            <View style={styles.contactCard}>
              <CustomButton onPress={openGallery}>
                <ProfileImage source={profile ? { uri: profile } : Images.dummy1} />
              </CustomButton>
              <Pressable
                style={styles.centerView}
              // onPress={() => navigation.navigate('ShortProfile')}
              >
                
                <TextInput
                  ref={usernameRef}
                  style={[styles.nameText,{ marginBottom:0,}]}
                  editable={isSaved?isEditable:true}
                  onChangeText={text => setUsername(text)}
                  value={username}
                />
               
                  <Text
                    style={[styles.designation1,{fontFamily: fontType.NunitoRegular,marginBottom:'3%',}]}
                    onPress={() => (isEditable ? setOpen(true) : {})}>
                       Category {" "}
                    <Text
                    style={styles.designation1}
                    onPress={() => (isEditable ? setOpen(true) : {})}>
                       {company} 
                  </Text> 
                  </Text>
                  {/* {(designation ) && (
                  <Text
                    style={styles.designation1}
                    onPress={() => (isEditable ? setOpen(true) : {})}>
                    {designation} 
                  </Text>
                )} */}

                  {/* <Pressable style={styles.ratingLabel}
                    onPress={()=>navigation.navigate('ReviewsDetailScreen',{data})}>
                   <Text style={[styles.ratingText,{ marginRight:'10%'}]}>Review  {data.averageRating.toFixed(1)} ★</Text>
                               
                              </Pressable> */}
               {data.averageRating > 0 &&
                <Pressable style={styles.ratingContainer} 
                           onPress={() => navigation.navigate('ReviewsDetailScreen', { data })}>
                  <Text style={styles.rating}>
                    {data.averageRating.toFixed(1)}{" ★"}
                  </Text>
                  <Text style={styles.reviews}>({data.ratingsCount})</Text>
                </Pressable>
              }
              
              </Pressable>

              {comingFrom === "myContact" ?
              <View style={styles.editOptionView}>
              {!isEditable && (
                <CustomButton onPress={onClickEdit}>
                  <CustomImage source={Icons.edit} style={styles.editIcon} />
                </CustomButton>
              )}
            </View>:
            !isSaved ? (
              <Button
                title="+ Save"
                buttonExtStyle={styles.saveButton}
                titleExtStyle={styles.saveTitle}
                onPress={onSaveContact}
              />
            ) : (
              <View style={styles.editOptionView}>
                <CustomButton onPress={addToFavourite}>
                  <CustomImage
                    source={profileDetail?.isFavourite ? Icons.blackHeart : Icons.greyHeart}
                    style={styles.editIcon}
                  />
                </CustomButton>
                <CustomButton onPress={shareContact}>
                  <CustomImage source={Icons.share} style={styles.editIcon} />
                </CustomButton>
              </View>
            )}
            </View>
           
          </View>

          
            <TabView tabNames={tabsBussinesUser} tabIndex={0}>
              <BusinessProfileTab
                localData={tempData}
                keyboard={keyboard}
                editable={false}
                onSave={onSaveChanges}
                comingFrom={comingFrom}
              />
              <TimelineTab
                localData={tempData}
                comingFrom="BusinessProfile"
              />
              
            </TabView>
        
        </View>
        <PopupContainer isOpen={isOpen} onClosed={() => setOpen(false)}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={styles.updateDetail}>Update Details</Text>
            <InputField
              // ref={desRef}
              label="Designation"
              placeholder="Enter Your Post"
              onChangeText={(text: any) => setDesignation(text)}
              value={designation}
            // onSubmitEditing={()=>companyRef.current.focus()}
            // returnKeyType="next"
            />
            <InputField
              // ref={companyRef}
              label="Company/Organization"
              placeholder="Enter Your Organisation Name"
              value={company}
              onChangeText={(text: any) => setCompany(text)}
            />
            <Button
              title="Done"
              buttonExtStyle={styles.doneButton}
              onPress={() => setOpen(false)}
            />
          </View>
        </PopupContainer>
    </SafeAreaView>
  )


}

export default BusinessProfile