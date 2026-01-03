import React from "react";
import { View, Text, ScrollView, StyleSheet, Alert } from "react-native"
import { Icons, colors, fontSize, fontType, matrics } from "../../Theme";
import { Ripple } from "../../MiniLibs";
import { CommonActions } from "@react-navigation/native";
import { Container } from "../../Component";
import mainStyle from "../../Theme/Styles";
import Image from "../../Component/Image";
import { useSelector } from "react-redux";

const CongratsScreen=(props: any)=>{

    const { navigation } = props

    const userData = useSelector((state: any)=>state.user.userData)
    const linkData = useSelector((state: any)=>state.user.linkData)
    // console.log("userData ==========>: ",userData);

    // console.log("linkData ==========>: ",linkData);

    const onNext=()=>
    {
      if(linkData!==null && userData?.id!==linkData?.metaData?.id)
      {
        console.log("in if congrats screen");

        if(linkData.isShowBussiness==="true")
        {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                { name: "BottomTabNavigator", params: { isLoggedIn: true } },  // Passing isLoggedIn here
                { name: "BusinessProfile", params: {
                  data: { ...linkData.metaData.businessUser },
                  comingFrom: 'scanner',
                  isLoggedIn: true // Flag indicating user came from login

                }},
              ],
            })
          );
        }
        else
        {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                { name: "BottomTabNavigator", params: { isLoggedIn: true } },  // Passing isLoggedIn here
                { name: "CompleteProfile", params: {
                  data: { ...linkData.metaData, userId: linkData.metaData.id },
                  comingFrom: 'scanner',
                  isLoggedIn: true // Flag indicating user came from login

                }},
              ],
            })
          );
        }
      }
      else
      {
        console.log("========same user in congrats screen ========= "); 
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              { name: "BottomTabNavigator", params: { isLoggedIn: true } } // Pass the flag here too
            ]
          })
        );
      }
    }
  return(
    <Container>
        <Text style={styles.congText}>Congratulations!</Text>
        <Text style={styles.adsFree}>Enjoy Ad free services.</Text>
        <Text style={styles.para}>Make Calls, Send Call note & location, Schedule message, set reminder, view Status and Timeline in an effective and interactive way </Text>
        <Text style={styles.para}>You are now eligible to access important contacts around you when you are in need, . . . .  no matter whether they are in your contact list or not.</Text>
        <Text style={styles.para}>Enjoy Collaboration once again with Golden friends through "Magic Search".</Text>
        <Text style={styles.para}>Let’s enter a new journey of impressive experience.</Text>
        <View style={{flex: 1, justifyContent: 'flex-end'}}>
          <Ripple style={mainStyle.ripple} onPress={onNext}>
            <Image source={Icons.rightArrow} style={mainStyle.nextBtnImage} type="1" />
          </Ripple>
        </View>
    </Container>
  )
}

export default CongratsScreen

const styles = StyleSheet.create({
    container: {
        minHeight: matrics.screenHeight,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
      },
      h2: {
        fontSize: fontSize.font22,
        fontWeight: '700',
        color: colors.pureBlack,
      },
    h1: {
        fontSize: fontSize.font26,
        fontWeight: '800',
        color: colors.pureBlack,
      },
  congText: {
    fontSize: fontSize.font26,
    fontFamily: fontType.NunitoBold,
    color: colors.baseBlack,
    marginBottom: (matrics.screenWidth * 6) / 100,
    marginTop: (matrics.screenWidth * 15) / 100,
  },
  adsFree: {
    fontSize: fontSize.font20,
    fontFamily: fontType.NunitoRegular,
    color: colors.lightBlack,
    width: matrics.screenWidth*74/100,
    marginVertical: matrics.screenWidth*4/100,
  },
  para: {
    fontSize: fontSize.font16,
    color: colors.baseBlack,
    fontFamily: fontType.NunitoLight,
    width: matrics.screenWidth*74/100,
    marginVertical: matrics.screenWidth*4/100,
    textAlign: "justify"
  },
})