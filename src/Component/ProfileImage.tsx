import React from "react";
import { View, Text, Pressable } from "react-native"
import CustomImage from "./CustomImage";
import styles from "./Styles";


const ProfileImage=(props: any)=>{

  const {
    source,
    isStatus,
    profileViewExt,
    profileImageExt,
    profileImageWithStatusExt
  } = props


  return(
    <View style={[styles.profileImageView, profileViewExt]}>
      <CustomImage
        source={source}
        style={[styles.profileImage, profileImageExt]}
      />
    </View>
  )
}

export default ProfileImage