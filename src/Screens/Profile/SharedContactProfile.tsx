import React, { useEffect, useRef, useState } from "react"
import { View, Text, Pressable, ActivityIndicator, TextInput, BackHandler, Alert, TouchableOpacity, StatusBar } from "react-native"
import mainStyle from "../../Theme/Styles"
import { Button, CustomButton, CustomImage, InputField, PopupContainer, ProfileImage, ProfileTab, TabView, TimelineTab } from "../../Component"
import { Icons, Images, colors, matrics, url } from "../../Theme"
import styles from "./Styles"
import { useDispatch, useSelector } from "react-redux"
import { addFavourite, clearProfileDetail, clearProfileTimeline, editProfile, getProfileDetail, updateLoaderStatus } from "../../Redux/Actions/UserAction"
import Contacts from "react-native-contacts";
import { showMessage } from "../../Utils"
import { SafeAreaView } from "react-native-safe-area-context"
import { addContactToDB, checkContactInLocalDB } from "../../LocalDB/ContactDB"
import { EDIT_PROFILE_SUCCESS, GET_USER_DETAIL_SUCCESS, SET_CONTACTS } from "../../Redux/Constants"
import ImageCropPicker from "react-native-image-crop-picker";

const SharedContactProfile = (props: any) => {

  const { navigation } = props
  const { data, comingFrom } = props.route.params
  const dispatch = useDispatch()
  const profileDetail = useSelector((state: any) => state.user.profileDetail)
  const contactData = useSelector((state: any) => state.deviceData.contactData)
  const [isEditable, setEditable] = useState(false)
  const [isSaved, setSaved] = useState(true)
  const [username, setUsername] = useState(data?.firstName + " " + data?.lastName)
  const [designation, setDesignation] = useState(data?.designation)
  const [company, setCompany] = useState(data?.company)
  const [isOpen, setOpen] = useState(false)
  const [profile, setProfile] = useState(url.ImageURL + data?.profile)
  // const [isFavourite, setFavourite] = useState(data.isFavourite)

  const usernameRef = useRef(null)
  // console.log("data===>", data)
  useEffect(() => {
    // console.log("profileData", data)
    // dispatch({type: GET_USER_DETAIL_SUCCESS, data: data})
    setSaved(checkContactInLocalDB(data))

    return () => {
      //   dispatch(clearProfileDetail())
      //   dispatch(clearProfileTimeline())
    }
  }, [])


  // useEffect(()=>{
  //   setUsername(profileDetail?.firstName+" "+profileDetail?.lastName)
  //   setProfile(url.ImageURL+profileDetail?.profile)
  //   setDesignation(profileDetail?.designation)
  //   setCompany(profileDetail?.company)
  // }, [profileDetail])

  useEffect(() => {
    if (isEditable) usernameRef.current.focus()
  }, [isEditable])

  const onClickEdit = () => {
    setEditable(prevState => !prevState)
  }

  const onSaveContact = () => {
    dispatch(updateLoaderStatus(true))
    var newPerson = {
      phoneNumbers: [{
        label: 'mobile',
        number: data?.phoneNumber,
      }],
      familyName: data?.lastName,
      givenName: data?.firstName,
    }

    Contacts.addContact(newPerson)
      .then((contact) => {
        // console.log("contact", contact)
        showMessage("Contact Saved.")
        setSaved(true)

        // deleteAllRecords()
        let array = [{
          "firstName": data?.firstName,
          "lastName": data?.lastName,
          "phoneNumber": data?.phoneNumber,
          "alternateNumber": data?.alternateNumber,
          "userId": data?.userId,
          "profile": "",
          "userStatus": "",
          "currentCity": "",
          "isAlreadyRegistered": data?.userId ? true : false,
          "homeCity": "",
          "designation": "",
          "company": "",
          "emailId": "",
          "upiId": "",
          "bloodGroup": "",
          "userQr": "",
          "recordID": contact.recordID,
          "isFavourite": false,
          "isBuniness": false,
          // "stories":[]
        }]

        const obj = addContactToDB(array)
        // console.log("objjj", obj)
        const sortedArray = [...contactData, obj].sort((a, b) => (a.firstName || "").localeCompare(b.firstName || ""))

        dispatch({ type: SET_CONTACTS, data: sortedArray })
        dispatch(updateLoaderStatus(false))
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
        // console.log("image", image)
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
      let img = {
        name: "checkkkkk.jpg",
        type: "image/jpeg",
        uri: profile,
      };

      formData.append("profile", img)
    }

    // console.log("newData", newData)

    // console.log("formData", JSON.stringify(formData))

    dispatch(editProfile(formData))
    setEditable(false)
  }

  const addToFavourite = () => {
    dispatch(addFavourite(profileDetail))
  }

  const shareContact = () => {
    navigation.navigate("SelectContact", { sharingData: data })
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar
        backgroundColor={colors.color2}
        barStyle="dark-content"
        translucent={false}
      />
      <View style={{ flex: 1 }}>
        <View style={{ backgroundColor: colors.color2 }}>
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
                style={styles.nameText}
                editable={isEditable}
                onChangeText={text => setUsername(text)}
                value={username}
              />
              {(designation || company) && (
                <Text
                  style={styles.designation1}
                  onPress={() => (isEditable ? setOpen(true) : {})}>
                  {designation} in {company}
                </Text>
              )}
            </Pressable>
            {comingFrom === 'myContact' ? (
              <View style={styles.editOptionView}>
                {!isEditable && (
                  <CustomButton onPress={onClickEdit}>
                    <CustomImage source={Icons.edit} style={styles.editIcon} />
                  </CustomButton>
                )}
              </View>
            ) : !isSaved ? (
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

        {/* Tabs View */}
        <TabView tabNames={['Profile', 'Timeline']} tabIndex={0}>
          <ProfileTab
            localData={data}
            editable={isEditable}
            onSave={onSaveChanges}
            comingFrom={comingFrom}
          />
          <TimelineTab
            localData={data}
            comingFrom="SharedContactProfile"
          />
        </TabView>
      </View>

      <PopupContainer isOpen={isOpen} onClosed={() => setOpen(false)}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.updateDetail}>Update Details</Text>
          <InputField
            // ref={desRef}
            label="Designation"
            placeholder="e.g. Teacher"
            onChangeText={(text: any) => setDesignation(text)}
            value={designation}
          // onSubmitEditing={()=>companyRef.current.focus()}
          // returnKeyType="next"
          />
          <InputField
            // ref={companyRef}
            label="Company/Organization"
            placeholder="e.g. Govt School, Pabra"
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
  );
}

export default SharedContactProfile