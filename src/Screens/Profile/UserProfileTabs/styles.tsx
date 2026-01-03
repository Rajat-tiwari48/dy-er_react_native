import { Platform, StyleSheet } from "react-native";
import { colors, fontSize, fontType, matrics } from "../../../Theme";

const styles = StyleSheet.create({
    // Profile Tab styles /////////////////////

    mobileNumberViewParent:{
      marginHorizontal: (matrics.screenAverage * 2) / 100,
      marginTop: (matrics.screenAverage * 5) / 100,
    },
  mobileNumberView: {
    backgroundColor: colors.color2,
    borderRadius: (matrics.screenWidth * 5) / 100,
    
  },
  mobileNumberSubView: {
    flexDirection: 'row',
    paddingVertical:'3%'
    // justifyContent: "center"
  },
  businessButton:{
    width: matrics.screenAverage*12/100,
    minHeight: matrics.screenAverage*3/100,
    marginRight: matrics.screenAverage*3/100,
    marginVertical: 0,
    alignSelf:'flex-end',
    marginBottom:"2%" 
},
inputExt: {
  fontSize: fontSize.font14,
  height: matrics.screenWidth * 10 / 100,
  paddingTop: 0,
  paddingBottom: 0,
  // backgroundColor: "red"
},
pickerTextExt: {
  flex: 1,
  fontSize: fontSize.font16,
  textAlignVertical: "center",
  height: matrics.screenWidth * 10 / 100,
  marginVertical: 0
},
inputContainerExt: {
  backgroundColor: colors.inputBgOpacity,
  borderRadius: (matrics.screenWidth * 8) / 100,
  paddingHorizontal: (matrics.screenWidth * 4) / 100,
  marginVertical: (matrics.screenWidth * 2) / 100,
},
saveButton: {
  width: matrics.screenAverage*13/100,
  minHeight: matrics.screenAverage*4/100,
  marginRight:'5%',
  alignSelf:'flex-end'
},

saveTitle: {
  fontSize: fontSize.font14,
    color: colors.white,
    
    fontFamily: fontType.NunitoSemiBold,
},
  callIcon: {
    width: (matrics.screenAverage * 2.5) / 100,
    aspectRatio: 1 / 1,
    marginRight:'5%',
  },
  count: {
    color: colors.inputBg,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    borderRadius:Platform.OS==="android"?10:5,
    overflow:'hidden',
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 0.4) / 100,
    marginRight: (matrics.screenAverage * 1) / 100,
    flex:0.4,
    alignSelf:'center',
    alignItems:'center',
    marginLeft:'8%',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  defult_text:{
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
  },
  mobileView:{
    padding:'2%',
    borderRadius:20,
    paddingLeft:'8%',
    overflow:'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    flex:1.2,
    marginLeft:'4%',
  },
  mobileText: {
    flex: 1,
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
    padding: 0
  },
  callOptionTabView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: (matrics.screenWidth * 6) / 100,
    marginTop: (matrics.screenAverage * 4) / 100,
  },
  callTabView: {
    backgroundColor: colors.baseBlack,
    borderRadius: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenWidth * 20) / 100,
    paddingVertical: (matrics.screenAverage * 1.5) / 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIcon: {
    width: (matrics.screenAverage * 3) / 100,
    height: (matrics.screenAverage * 3) / 100,
    marginBottom: (matrics.screenAverage * 0.5) / 100,
  },
  locationIcon: {
    width: (matrics.screenAverage * 4) / 100,
    height: (matrics.screenAverage * 4) / 100,
    // marginBottom: matrics.screenAverage*0.5/100,
  },
  tabLabel: {
    color: colors.inputBg,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
  },
  callCount: {
    position: 'absolute',
    top: 5,
    right: (matrics.screenWidth * 7) / 100,
    color: colors.inputBg,
    fontSize: fontSize.font8,
    fontFamily: fontType.NunitoRegular,
  },
  groupContainer: {
    flexDirection: 'row',
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    marginTop: matrics.screenAverage*4/100,
    padding: (matrics.screenAverage * 4) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
  },
  groupLabel: {
    color: colors.lightBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    marginHorizontal: matrics.screenAverage*2/100
  },
  selectedGroup: {
    // flex: 1.5,
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    backgroundColor: colors.inputBg,
    borderRadius:Platform.OS==="android"?matrics.screenAverage*5/100:matrics.screenAverage*2/100,
    paddingHorizontal: matrics.screenAverage*3/100,
    paddingVertical: matrics.screenAverage*0.5/100,
    marginLeft: matrics.screenAverage*2/100,
    overflow:'hidden'
  },
  bioLabel: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    marginLeft: (matrics.screenAverage * 8) / 100,
    marginTop: (matrics.screenAverage * 5) / 100,
    marginBottom: (matrics.screenAverage * 2) / 100,
  },
  bioDetail: {
    flexDirection: 'row',
    marginHorizontal: (matrics.screenAverage * 6) / 100,
    marginVertical: (matrics.screenAverage * 2) / 100,
    alignItems: "center",
    // backgroundColor: "green",
    justifyContent:"flex-end"
  },
  bioDetailContainer: {
   backgroundColor:colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
  },
  bioDetailTitle: {
    flex: 1,
    color: colors.lightBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular,
  },

  bioDetailTitle2: {
    flex: 1,
    color: colors.green,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular,
  },
  bioDetailTitle3: {
    marginLeft:'10%',
    marginTop:'10%',
    marginBottom:'3%',
    color: colors.lightBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular,
  },
  bioDetailValue: {
    flex: 1.5,
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    padding: 0,
  },
  doYouKnowText:{
    flex: 1.5,
    marginTop:'3%',
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    paddingTop: 10,
    textAlign:'center'
  },
  callHistoryBtn: {
    marginVertical: (matrics.screenAverage * 3) / 100,
    alignSelf: 'center',
    backgroundColor: colors.baseBlack,
  },
  callHistoryLabel: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoSemiBold
  },
  copyIconView: {
    height: matrics.screenAverage*4.5/100,
    width: matrics.screenAverage*4.5/100,
    borderRadius: matrics.screenAverage*2/100,
    backgroundColor: colors.backColor,
    justifyContent: "center",
    alignItems: "center",
    marginLeft:5
  },
  copyIcon: {
    height: matrics.screenAverage*2/100,
    width: matrics.screenAverage*2/100,
  },
  blockOptionContainer: {
    flexDirection: "row",
    paddingHorizontal: matrics.screenAverage*5/100,
    marginVertical: matrics.screenAverage*4/100,
    justifyContent: "space-evenly"
  },
  blockOptionView: {
    alignItems: "center",
  
    flex:0.3
  },
  blockIcon: {
    height: matrics.screenAverage*3.5/100,
    width: matrics.screenAverage*3.5/100,
    marginVertical: matrics.screenAverage*2/100

  },
  blockOptionLabel: {
    color: colors.baseBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoSemiBold,
  },
  resendIcon: {
    width: matrics.screenAverage*2/100,
    aspectRatio: 1/1,
    marginRight:'1%',
    marginTop:'1%'
  },
})


export default styles