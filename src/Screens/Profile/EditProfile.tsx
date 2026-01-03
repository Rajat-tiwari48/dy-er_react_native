import React, { useEffect } from "react"
import { View, Text, Pressable, ActivityIndicator } from "react-native"
import mainStyle from "../../Theme/Styles"
import { Button, CustomImage, ProfileImage, ProfileTab, TabView, TimelineTab } from "../../Component"
import { Icons, Images, colors, url } from "../../Theme"
import styles from "./Styles"
import { useDispatch, useSelector } from "react-redux"
import { clearProfileDetail, getProfileDetail } from "../../Redux/Actions/UserAction"


const EditProfile=(props: any)=>{

  const { navigation } = props
  const { id } = props.route.params
  const dispatch = useDispatch()
  const { profileDetail, isProfileDetailLoading } = useSelector((state: any)=> state.user)

  // console.log("profileDetail", profileDetail)

  useEffect(()=>{
    dispatch(getProfileDetail({id: id}))

    return ()=>{
      dispatch(clearProfileDetail())
    }
  }, [])

  if(!profileDetail || isProfileDetailLoading){
    return(
      <View style={[mainStyle.container, mainStyle.screenContainer]}>
        <ActivityIndicator size={"large"} color={colors.baseBlack} />
      </View>
    )
  }

  return (
    <View style={{flex: 1}}>
      <View style={{backgroundColor: colors.color2}}>
        <View style={styles.contactCard}>

          <ProfileImage
            source={
              profileDetail?.profile
                ? {uri: url.ImageURL + profileDetail?.profile}
                : Images.dummy1
            }
          />
          <Pressable
            style={styles.centerView}
            onPress={() => navigation.navigate('ShortProfile')}>
            <Text style={styles.nameText}>
              {profileDetail?.firstName} {profileDetail?.lastName}
            </Text>
            <Text style={styles.designation1}>
              {profileDetail?.designation} in {profileDetail?.company}
            </Text>
          </Pressable>
          { id !== "" &&
          <Button
            title="+ Save"
            buttonExtStyle={styles.saveButton}
            titleExtStyle={styles.saveTitle}
            //   onPress={onNext}
          />}
        </View>
      </View>

      {/* Tabs View */}
      <TabView tabNames={['Profile', 'Timeline']} tabIndex={0}>
        <ProfileTab />
        <ProfileTab />
        {/* <TimelineTab /> */}
      </TabView>
    </View>
  );
}

export default EditProfile