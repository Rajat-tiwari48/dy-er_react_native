import { Platform, StyleSheet } from "react-native";
import { colors, fontSize, fontType, matrics } from "../../Theme";
import Colors from "../../Theme/Colors";


const styles = StyleSheet.create({
  cardTime: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    marginTop: (matrics.screenWidth * 6) / 100,
    marginBottom: (matrics.screenWidth * 3) / 100,
    textAlign:'center'
  },
  timelineCardView: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
    marginVertical: (matrics.screenWidth * 4) / 100,
    paddingVertical: (matrics.screenAverage * 4) / 100,
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
  },
  privateTimeline: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
    marginVertical: matrics.screenAverage*1.2/100,
    paddingTop: (matrics.screenAverage * 2) / 100,
    paddingHorizontal: (matrics.screenAverage * 1) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    width: matrics.screenWidth*80/100,
  },
  googleImage:{
    width:matrics.screenWidth*80/100,
    height:matrics.screenWidth*45/100,
    overflow:'hidden',
    marginVertical: matrics.screenAverage*1.2/100,
    borderRadius:20,
    borderColor:colors.blackOpacity,
    borderWidth:1
  },
  reminderStatus: {
    color: colors.pureBlack,
    alignContent: 'flex-end',

    textAlign:'center',
    fontSize: fontSize.font10,
    borderWidth: 0.3,
    borderColor: colors.baseBlack,
    marginRight: '2%',
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '1%',
    paddingBottom: '1%',
    borderRadius: 20,
    fontFamily: fontType.NunitoBold,
  },
  reminderText: {
    color: colors.pureBlack,
    alignContent: 'flex-end',
    fontSize: fontSize.font14,
    borderWidth: 0.2,
    marginHorizontal: '6%',
    borderColor: colors.baseBlack,
    paddingLeft: '5%',
    paddingRight: '4%',
    paddingTop: '4%',
    paddingBottom: '4%',
    borderRadius: 10,
    fontFamily: fontType.NunitoRegular,
  },
  reminderNote: {
    flex: 1,
    backgroundColor: colors.inputBg,
    borderRadius: (matrics.screenAverage * 2) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    marginLeft: (matrics.screenAverage * 2) / 100,
    textAlign: 'justify',
  },
  content: {
    fontSize: fontSize.font15,
    color: colors.dimBlack,
    fontFamily: fontType.NunitoRegular,
    marginTop: '2%',
  },
  callIcon: {
    width: (matrics.screenAverage * 2) / 100,
    aspectRatio: 1 / 1,
    marginLeft: (matrics.screenAverage * 8) / 100,
    marginRight: (matrics.screenAverage * 2) / 100,
  },
  cardTypeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: (matrics.screenAverage * 2) / 100,
  },
  cardLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: (matrics.screenAverage * 2) / 100,
    backgroundColor:colors.white,
    borderColor:colors.smokeWhite,
    borderWidth:1,
    width:'80%',
    padding:'2%',
    borderRadius:20,
    alignContent:'center',
    justifyContent:'center'
  },
  timetext:{
    alignItems:'center',
    alignSelf:'center',
    color:colors.lightWhite,
    fontSize:fontSize.font8,
    marginTop:'20%'
  },
  
  notification_text:{
    color: colors.dimBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
  },
    cardTypeText: {
    color: colors.baseBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    textAlign:'center'
  },
  savedText:{
    color: Colors.hex_9a9898,
    fontSize: fontSize.font11,
    fontFamily: fontType.NunitoRegular,
    borderColor:Colors.hex_9a9898,
    backgroundColor:Colors.hex_403f3f,
    paddingTop:'1%',
    paddingBottom:'1%',
    borderRadius:20,
    textAlign:'center',
    width:'40%',
    alignSelf:'flex-end',
    marginRight:'5%',
    marginTop:'2%',
    marginBottom:'5%'
  },
  icon: {
    width:(matrics.screenAverage * 3.5) / 100,
    height: (matrics.screenAverage * 3.5) / 100,
    alignItems:'flex-end',
    alignSelf:'flex-end'
  },
  icon2: {
    width:(matrics.screenAverage * 2) / 100,
    height: (matrics.screenAverage * 2) / 100,
    alignItems:'flex-end',
    marginTop:'2%',
    marginHorizontal:'2%',
    marginRight:'5%'
  },
  savedIcon:{
    width:(matrics.screenAverage * 1.8) / 100,
    height: (matrics.screenAverage * 1.8) / 100,
    alignItems:'flex-end',
    marginHorizontal:'2%',
    
  },
  from: {
    color: colors.baseBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    width:'70%'
  },
  msgIcon: {
    height: (matrics.screenAverage * 2.5) / 100,
    width: (matrics.screenAverage * 2.5) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    alignSelf:'center'
  },
  contactDetailView: {
    flexDirection: 'row',
    backgroundColor: colors.pureBlack,
    marginHorizontal:'5%',
    paddingTop:'2%',
    borderRadius: (matrics.screenAverage * 3) / 100,
  },
  contactUserView: {},
  contactName: {
    color: colors.lightWhite,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    marginTop: (matrics.screenAverage * 1) / 100,
  },
  contactCity: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    // marginVertical: matrics.screenAverage*0.5/100
  },
  profileViewExt: {
    height: (matrics.screenAverage * 7) / 100,
    width: (matrics.screenAverage * 7) / 100,
    overflow:'hidden'
  },
  profileImageExt: {
    height: (matrics.screenAverage * 7) / 100,
    width: (matrics.screenAverage * 7) / 100,
  },
  viewSaveButton: {
    color: colors.pureBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    alignSelf: 'center',
    marginTop:"4%"
  },
  saveView: {
    flexDirection: 'row',
    marginBottom:'4.5%',
    marginLeft:'2%',
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
  },
  allowed_image:{
    width: (matrics.screenAverage * 2) / 100, 
    aspectRatio: 1 / 1, 
    marginTop: (matrics.screenAverage * 3) / 100,
    marginRight:'1%'
  },
  followDirectionBtn: {
    width: (matrics.screenWidth * 35) / 100,
    alignSelf: 'center',
    
  },
  followDirectionLabel: {
    color: colors.lightWhite,
    fontSize: fontSize.font14,
    fontFamily:fontType.NunitoRegular
  },
  callNoteText: {
    color: colors.lightBlack,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
  },
  reminderTime: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,

  },
  time: {
    color: 'gray',
    textAlign:'right',
    marginRight:'10%',
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    marginTop:'5%'
  },
  reminderDate: {
    color: colors.pureBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
  },

  menuIcon: {
    height: 20,
    width: 20,
    marginLeft: 15,
  },
  menu_text:{
    padding: 5,
    color: colors.pureBlack,
  },
  callTabView: {
    backgroundColor: colors.baseBlack,
    borderRadius: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenWidth * 20) / 100,
    paddingVertical: (matrics.screenAverage * 2.5) / 100,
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
  // status reply
  post_text:{
    color: colors.baseBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    width:'100%'
  },
  cardBackground:{
    flexDirection: 'row',
    borderColor:colors.gray,
    borderWidth:0.2,
    padding:"2%",
    borderRadius: (matrics.screenAverage * 2) / 100,
    marginVertical:'3%',
    marginHorizontal:'5%'
  },
  reply_text: {
    color: Colors.hex_a6a6a6,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
    
  },
  reply_icon: {
    height: (matrics.screenAverage * 2.5) / 100,
    width: (matrics.screenAverage * 2.5) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    marginRight:(matrics.screenAverage * 1) / 100,
  },
  reply:{
    color: colors.pureBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    marginLeft:"10%",
    marginRight:'2%',
    marginTop:'1%',
    marginBottom:'5%'
  },
  reminderContainer: {
    marginTop: 10,
    alignItems: 'flex-end',
    marginRight: '10%',
  },
  reminderText2: {
    fontSize: fontSize.font12,
    color: Colors.hex_a0a0a0, 
    fontFamily: fontType.NunitoRegular,
  },
  dateText: {
    fontSize: fontSize.font11,
    fontWeight: 'bold',
    color: colors.dimBlack, 
    fontFamily: fontType.NunitoRegular,

  },
});

export default styles