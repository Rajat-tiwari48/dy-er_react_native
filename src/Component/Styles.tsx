import {Platform, StyleSheet} from 'react-native';
import {colors, fontSize, fontType, matrics} from '../Theme';
import Colors from "../Theme/Colors";

const styles = StyleSheet.create({
  //ProfileImage
  profileImageView: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 0.8) / 100,
    marginVertical: (matrics.screenWidth * 2.5) / 100,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
  },
  profileImage: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: 16,
  },
  profileImageWithStatus: {
    height: (matrics.screenWidth * 10) / 100,
    width: (matrics.screenWidth * 10) / 100,
    borderRadius: 16,
  },
  timeBox: {
    color: colors.lightBlack,
    fontSize: fontSize.font18,
    padding: '1.5%',
    fontFamily: fontType.NunitoLight,
    marginTop: (matrics.screenWidth * 2) / 100,
    marginLeft: (matrics.screenWidth * 6) / 100,
    backgroundColor: colors.inputBg,
  },
  //ProfileTab
  mobileNumberView: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    marginTop: (matrics.screenAverage * 5) / 100,
    paddingVertical: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
  },
  mobileNumberSubView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  callIcon: {
    width: (matrics.screenAverage * 2) / 100,
    aspectRatio: 1 / 1,
    marginLeft: (matrics.screenAverage * 8) / 100,
    marginRight: (matrics.screenAverage * 2) / 100,
  },
  count: {
    color: colors.inputBg,
    fontSize: fontSize.font6,
    fontFamily: fontType.NunitoRegular,
    backgroundColor: colors.pureBlack,
    borderRadius: Platform.OS === 'android' ? 10 : 5,
    overflow: 'hidden',
    paddingHorizontal: (matrics.screenAverage * 1) / 100,
    paddingVertical: (matrics.screenAverage * 0.4) / 100,
    marginRight: (matrics.screenAverage * 4) / 100,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  mobileText: {
    flex: 1,
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
  },
  specialityText: {
    fontSize: fontSize.font18,
    paddingTop: '5%',
    paddingBottom:'2%',
    paddingHorizontal: '3%',
    color: colors.pureBlack,
    flex: 1,
    fontFamily: fontType.NunitoRegular,
  },
  callOptionTabView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: (matrics.screenWidth * 4) / 100,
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
  callTabViewsmall: {
    backgroundColor: colors.baseBlack,
    borderRadius: (matrics.screenWidth * 10) / 100 / 2,
    width: (matrics.screenWidth * 12) / 100,
    height: (matrics.screenWidth * 12) / 100,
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
    right: (matrics.screenWidth * 8) / 100,
    color: colors.inputBg,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
  },
  groupContainer: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    marginTop: (matrics.screenAverage * 4) / 100,
    padding: (matrics.screenAverage * 4) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
  },
  groupLabel: {
    color: colors.lightBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
  },
  selectedGroup: {
    // flex: 1.5,
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    backgroundColor: colors.inputBg,
    borderRadius:
      Platform.OS === 'android'
        ? (matrics.screenAverage * 5) / 100
        : (matrics.screenAverage * 2) / 100,
    paddingHorizontal: (matrics.screenAverage * 3) / 100,
    paddingVertical: (matrics.screenAverage * 0.5) / 100,
    marginLeft: (matrics.screenAverage * 2) / 100,
    overflow: 'hidden',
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
    marginLeft: (matrics.screenAverage * 6) / 100,
    marginRight: (matrics.screenAverage * 4) / 100,

    alignItems: 'center',
    // backgroundColor: "green",
    justifyContent: 'flex-end',
  },
  Desheader: {
    color: colors.dimBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    marginLeft: '3%',
    alignSelf: 'flex-start',
  },
  bioDetailContainer: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: '2%',
    borderRadius: (matrics.screenWidth * 5) / 100,
    paddingLeft:'7%'
    

  },
  desDetail: {
    paddingHorizontal: '5%',
    borderColor: colors.gray,
    backgroundColor: 'transparent',
    paddingVertical: '2%',
    borderWidth: 0.5,
    marginTop: (matrics.screenAverage * 4) / 100,
    // marginBottom: (matrics.screenAverage * 2) / 100,
  },
  bioDetailTitle: {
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
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoSemiBold,
    padding: 0,
  },
  doYouKnowText: {
    flex: 1.5,
    marginTop: '3%',
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    paddingTop: 10,
    textAlign: 'center',
  },
  callHistoryBtn: {
    marginVertical: (matrics.screenAverage * 3) / 100,
    alignSelf: 'center',
    backgroundColor: colors.pureBlack,
  },
  callHistoryLabel: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoSemiBold,
  },
  copyIconView: {
    height: matrics.screenAverage*4.5/100,
    width: matrics.screenAverage*4.5/100,
    borderRadius: (matrics.screenAverage * 2) / 100,
    backgroundColor: colors.backColor,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },
  copyIcon: {
    height: (matrics.screenAverage * 2) / 100,
    width: (matrics.screenAverage * 2) / 100,
  },
  blockOptionContainer: {
    flexDirection: 'row',
    paddingHorizontal: (matrics.screenAverage * 4) / 100,
    marginVertical: (matrics.screenAverage * 4) / 100,
    justifyContent: 'space-evenly',
  },
  blockOptionView: {
    alignItems: 'center',
  },
  blockIcon: {
    height: (matrics.screenAverage * 4) / 100,
    width: (matrics.screenAverage * 4) / 100,
    marginVertical: (matrics.screenAverage * 2) / 100,
  },
  blockOptionLabel: {
    color: colors.baseBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoBold,
  },
  resendIcon: {
    width: (matrics.screenAverage * 2) / 100,
    aspectRatio: 1 / 1,
    marginRight: '1%',
    marginTop: '1%',
  },

  //GooglePlaces
  mainView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.inputBgOpacity,
  },
  subView: {
    backgroundColor: colors.white,
    width: (matrics.screenWidth * 75) / 100,
    height: (matrics.screenHeight * 48) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    // marginTop: matrics.screenWidth*50/100
  },

  //contact notified

  subView2: {
    backgroundColor: colors.white,
    width: (matrics.screenWidth * 80) / 100,
    height: (matrics.screenHeight * 70) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    // marginTop: matrics.screenWidth*50/100
  },

  resultNextIcon2: {
    height: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenAverage * 3) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
  },
  resultNextIcon3: {
    height: (matrics.screenAverage * 3.5) / 100,
    width: (matrics.screenAverage * 3.5) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    alignSelf: 'flex-end',
  },
  render_item: {
    justifyContent: 'center',
    marginBottom: (matrics.screenAverage * 2) / 100,
    marginLeft: (matrics.screenAverage * 5) / 100,
    flex: 0.9,
  },

  //old phn numbeer

  inputExt: {
    fontSize: fontSize.font14,
    height: (matrics.screenWidth * 10) / 100,
    paddingTop: 0,
    paddingBottom: 0,
    // backgroundColor: "red"
  },
  inputContainerExt: {
    backgroundColor: colors.inputBgOpacity,

    borderRadius: (matrics.screenWidth * 8) / 100,
    paddingHorizontal: (matrics.screenWidth * 4) / 100,
    marginVertical: (matrics.screenWidth * 2) / 100,
  },

  searchView: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    borderColor: colors.color5,
    marginHorizontal: (matrics.screenAverage * 6) / 100,
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 0.5) / 100,
    marginBottom: '5%',
    backgroundColor: colors.color5,
  },
  searchInputStyle: {
    flex: 1,
    paddingVertical: 0,
    color: colors.baseBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
  },
  searchIcon: {
    width: (matrics.screenAverage * 3) / 100,
    aspectRatio: 1 / 1,
  },

  //TimelineViews
  cardTime: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    marginLeft: (matrics.screenWidth * 10) / 100,
    marginTop: (matrics.screenWidth * 6) / 100,
    marginBottom: (matrics.screenWidth * 3) / 100,
  },
  timelineCardView: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 4) / 100,
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
  },
  cardTypeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: (matrics.screenAverage * 2) / 100,
  },
  cardTypeText: {
    color: colors.baseBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
  },
  privateTimeline: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
    marginVertical: (matrics.screenAverage * 1.2) / 100,
    paddingTop: (matrics.screenAverage * 2) / 100,
    paddingHorizontal: (matrics.screenAverage * 1) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    width: (matrics.screenWidth * 80) / 100,
  },
  from: {
    color: colors.baseBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
  },
  msgIcon: {
    height: (matrics.screenAverage * 2.5) / 100,
    width: (matrics.screenAverage * 2.5) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
  },
  contactDetailView: {
    flexDirection: 'row',
    backgroundColor: colors.pureBlack,
    borderRadius: (matrics.screenAverage * 3) / 100,
    paddingVertical: (matrics.screenAverage * 1) / 100,
  },
  contactUserView: {},
  contactName: {
    color: colors.inputBg,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    marginTop: (matrics.screenAverage * 0.8) / 100,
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
    // backgroundColor: "red",
    marginTop: (matrics.screenAverage * 3) / 100,
  },
  followDirectionBtn: {
    width: (matrics.screenWidth * 42) / 100,
    alignSelf: 'center',
  },
  followDirectionLabel: {
    color: colors.inputBg,
    fontSize: fontSize.font16,
  },

  //SearchResultList
  resultCard: {
    backgroundColor: Colors.hex_F5F7F6,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    paddingLeft: 0,
    borderRadius: (matrics.screenAverage * 3) / 100,
    flex: 1,
  },

  resultCard2: {
    width: (matrics.screenAverage * 55) / 100,
    backgroundColor: colors.color5,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenAverage * 3) / 100,
  },
  resultCenterView: {
    flex: 1,
  },
  resultUsername: {
    color: colors.pureBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },
  resultUserCompany: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
  },
  resultCity: {
    color: colors.gray,
    fontSize: fontSize.font12,
    marginTop: '2%',
    fontFamily: fontType.NunitoRegular,
  },
  resultNextIcon: {
    height: (matrics.screenAverage * 4) / 100,
    width: (matrics.screenAverage * 4) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
  },
  deleteIcon: {
    height: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenAverage * 3) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
  },
  addtocontact: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
  },
  categoryText: {
    color: colors.dimBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
    marginVertical: '3%',
  },

  //DialerViews
  numpadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: (matrics.screenWidth * 81) / 100,
    justifyContent: 'center',
    // marginHorizontal: matrics.screenWidth*3/100,
    marginVertical: (matrics.screenAverage * 1) / 100,
    // backgroundColor: "red"
  },
  numButton: {
    width: (matrics.screenWidth * 22) / 100,
    marginHorizontal: (matrics.screenWidth * 1.5) / 100,
    marginVertical: (matrics.screenAverage * 1.5) / 100,
    backgroundColor: colors.white,
    borderRadius: (matrics.screenWidth * 4) / 100,
    alignItems: 'center',
    paddingVertical: (matrics.screenAverage * 1) / 100,
  },
  num: {
    color: colors.baseBlack,
    fontSize: fontSize.font20,
    fontFamily: fontType.NunitoExtraBold,
  },
  alpha: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    letterSpacing: 2,
  },
  otherButton: {
    width: (matrics.screenWidth * 22) / 100,
    marginHorizontal: (matrics.screenWidth * 1.5) / 100,
    marginVertical: (matrics.screenAverage * 1.5) / 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: (matrics.screenAverage * 1) / 100,
  },
  callNowButton: {
    width: (matrics.screenWidth * 12) / 100,
    height: (matrics.screenWidth * 12) / 100,
    marginHorizontal: (matrics.screenWidth * 2) / 100,
    marginVertical: (matrics.screenAverage * 1.5) / 100,
    backgroundColor: colors.inputBg,
    borderRadius: (matrics.screenWidth * 8) / 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIcon: {
    height: (matrics.screenWidth * 6) / 100,
    width: (matrics.screenWidth * 6) / 100,
  },
  simNumber: {
    color: colors.pureBlack,
    fontSize: fontSize.font8,
    fontFamily: fontType.NunitoRegular,
    position: 'absolute',
    top: (matrics.screenWidth * 2) / 100,
    right: (matrics.screenWidth * 4) / 100,
  },
  carouselContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: (matrics.screenAverage * 3) / 100,
    borderRadius: 20,
  },
  carouselFocusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: colors.pureBlack,
    borderRadius: (matrics.screenAverage * 5) / 100,
    paddingVertical: (matrics.screenAverage * 1) / 100,
    marginHorizontal: (matrics.screenAverage * 4) / 100,
  },
  dialerProfileViewExt: {
    height: (matrics.screenAverage * 7) / 100,
    width: (matrics.screenAverage * 7) / 100,
  },
  carouselCenterView: {},
  carouselUsername: {
    color: colors.inputBg,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
  },
  carouselCity: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
  },
  carouselPhoneNumber: {
    color: colors.inputBg,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
  },
  carouselOptionView: {
    flexDirection: 'row',
    marginVertical: (matrics.screenAverage * 2) / 100,
  },
  carouselOptionButton: {
    height: (matrics.screenAverage * 6) / 100,
    width: (matrics.screenAverage * 6) / 100,
    borderRadius: (matrics.screenAverage * 3) / 100,
    backgroundColor: colors.baseBlack,
    marginRight: (matrics.screenAverage * 2) / 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselOptionIcon: {
    height: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenAverage * 3) / 100,
  },
  noContactMatch: {
    color: colors.lightBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular,
    // marginTop: matrics.screenAverage*10/100,
  },
  emptyListView: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',
  },

  //date picker

  datePicker: {
    height: (matrics.screenAverage * 20) / 100, // Adjust the height as needed
    width: (matrics.screenAverage * 27) / 100, // Adjust the width as needed
    fontSize: fontSize.font14,
  },

  androidDatePicker: {
    backgroundColor: 'transparent', // Remove background color to hide bottom line
  },

  saveButton: {
    width: (matrics.screenAverage * 12) / 100,
    minHeight: (matrics.screenAverage * 5) / 100,
    backgroundColor: colors.pureBlack,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: (matrics.screenWidth * 10) / 100,
    marginVertical: (matrics.screenWidth * 5) / 100,
    flexDirection: 'row',
    alignSelf: 'flex-end',
  },
  saveTitle: {
    fontSize: fontSize.font16,
    color: colors.white,
    fontFamily: fontType.NunitoRegular,
  },

  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    marginBottom: '3%',
  },
  rating: {
    backgroundColor: Colors.hex_000,
    color: 'white',
    fontSize: fontSize.font10,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 10,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  reviews: {
    fontSize: fontSize.font12,
    color: Colors.hex_6C757D,
    marginLeft: 5,
  },
});

export default styles;
