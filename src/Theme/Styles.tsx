import React from "react";
import { Platform, StyleSheet } from "react-native";
import { fontSize, fontType, normalize } from "./Fonts";
import colors from "./Colors";
import { matrics } from "./Constants";
import Colors from "./Colors";


const mainStyle = StyleSheet.create({
  logout: {
    color: colors.baseBlack,
    fontSize: fontSize.font20,
    fontFamily: fontType.NunitoBold,
    paddingHorizontal: (matrics.screenWidth * 5) / 100,
    paddingVertical: (matrics.screenWidth * 2) / 100,
    alignSelf: 'flex-end',
    
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderText:{
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    marginTop:'5%'
  },
  // flashMessage: {
  //   borderRadius: 50,
  //   alignItems: 'center',
  //   alignSelf: 'center',
  //   backgroundColor: colors.baseBlack,
  // },
  // flashText: {
  //   fontFamily: fontType.NunitoRegular,
  //   textAlign: 'center',
  //   width:"100%"
  // }
  flashMessage: {
   elevation:1000,
    borderRadius: 50,
    paddingHorizontal: 20,
    marginLeft:'5%',
    marginRight:'5%',
    marginBottom:'10%',
    paddingVertical: 10,
    marginHorizontal: 20,
    backgroundColor: colors.baseBlack,
  },
  flashTitle: {
    fontSize: fontSize.font16, // Customize font size
  
    textAlign: 'center', // Center text horizontally
    color: Colors.hex_fff, // Customize text color
    
  },
  flashDescription: {
    fontSize: fontSize.font14, // Customize font size
    textAlign: 'center', // Center text horizontally
    color: Colors.hex_ddd, // Customize text color
    flex: 1,
  },

  tabBarStyle: {
    backgroundColor: colors.inputBg,
    elevation: 0,
    borderTopWidth: 0,
  },
  tabBarActiveLabel: {
    flex: 1,
    textAlignVertical: 'center',
    fontSize: normalize(15),
    fontFamily: fontType.NunitoBold,
    color: colors.white,
    // marginBottom: 5,
    paddingTop:Platform.OS === "ios"?"15%":0,
    borderColor: colors.pureBlack,
    paddingBottom: 5,
    width:'100%',
    alignSelf:'center',
    alignItems:'center',
    textAlign:'center',
    justifyContent:'center',
   
  },
  tabBarInactiveLabel: {
    flex: 1,
    textAlignVertical: 'center',
    fontSize: normalize(15),
    fontFamily: fontType.NunitoBold,
    color: colors.lightBlack,
    marginBottom: 5,
    width:'100%',
    alignSelf:'center',
    alignItems:'center',
    justifyContent:'center',
    textAlign:'center',
    paddingTop:Platform.OS === "ios"?"15%":0,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  screenContainer: {
    flex: 1,
    width:"100%",
    backgroundColor:Colors.hex_fff,
    
  },
  h1: {
    fontSize: fontSize.font26,
    color: colors.pureBlack,
    fontFamily: fontType.NunitoExtraBold,
  },
  h2: {
    fontSize: fontSize.font22,
    color: colors.pureBlack,
    fontFamily: fontType.NunitoBold,
  },
  h6: {
    fontSize: fontSize.font12,
    color: colors.dimBlack,
    fontFamily: fontType.NunitoRegular,
  },
  nextBtnImage: {
    height: (matrics.screenWidth * 15) / 100,
    aspectRatio: 1 / 1,
    borderRadius: (matrics.screenWidth * 8) / 100,
    overflow:'hidden'
  },
  ripple: {
    marginVertical: (matrics.screenWidth * 6) / 100,
    borderRadius: (matrics.screenWidth * 8) / 100,
  },

  //ContactTab
  contactListView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    // paddingHorizontal: (matrics.screenAverage * 4) / 100,
  },
  contactListHeader: {
    height: (matrics.screenAverage * 2) / 100,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    backgroundColor: colors.white,
  },
  contactListFooter: {
    height: (matrics.screenAverage * 2) / 100,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    marginBottom: (matrics.screenAverage * 3) / 100,
    backgroundColor: colors.white,
  },
  profileText: {
    color: colors.white,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
    paddingTop:Platform.OS==="android"?0:'35%',
    textAlign: 'center',
    textAlignVertical: 'center',
    alignContent:'center',
    overflow:'hidden',
    alignSelf:'center',
    alignItems:'center',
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
    alignItems:'center',
    textAlignVertical: 'center',
    backgroundColor: Colors.hex_8CA06E,
    
  },
  contactName: {
    color: colors.pureBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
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
  favorites: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    marginLeft: (matrics.screenWidth * 10) / 100,
    marginTop: (matrics.screenWidth * 3) / 100,
    marginBottom: (matrics.screenWidth * 3) / 100,
  },
  profileImageView: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent:'center',
    textAlign:'center',
    borderWidth: (matrics.screenWidth * 0.8) / 100,
    marginVertical: (matrics.screenWidth * 2.5) / 100,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
  },

  //Status
  topBlankView: {
    height: (matrics.screenAverage *16) / 100,
    justifyContent: 'center',
  },
  statusCard: {
    flexDirection: 'row',
    backgroundColor: Colors.hex_e3e8e6,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
    borderRadius: (matrics.screenAverage * 4.5) / 100,
    alignItems: 'center',
    paddingHorizontal: (matrics.screenAverage * 4.5) / 100,
    paddingVertical: (matrics.screenAverage * 3) / 100,
  },
  statusInfoView: {
    marginLeft: (matrics.screenAverage * 4) / 100,
    justifyContent: 'center',
  },
  username: {
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    marginBottom: (matrics.screenAverage * 0.5) / 100,
  },
  statusTime: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
  },

  //ShortProfile
  profileQR: {
    height: (matrics.screenAverage * 35) / 100,
    aspectRatio: 1 / 1,
    marginVertical:'3%'
  },
  dpView: {
    height: (matrics.screenWidth * 30) / 100,
    width: (matrics.screenWidth * 30) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 2.3) / 100,
    marginBottom: (matrics.screenWidth * 5) / 100,
  },
  userDp: {
    height: (matrics.screenWidth * 24) / 100,
    width: (matrics.screenWidth * 24) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
  },

  //Dialpad Screen
  dialedNumber: {
    color: colors.pureBlack,
    fontSize: fontSize.font24,
    fontFamily: fontType.NunitoExtraBold,
    textAlign: 'center',
    margin: (matrics.screenAverage * 1) / 100,
    letterSpacing: 2,
    // backgroundColor:"red"
  },
  sliderView: {
    // transform: [{rotate: '-90deg'}],
    backgroundColor: 'red',
    width: "100%",
    height: matrics.screenAverage*7/100,
    overflow: "hidden",
    borderRadius: 50,
    borderWidth: 5,
    
  },
});

export default mainStyle