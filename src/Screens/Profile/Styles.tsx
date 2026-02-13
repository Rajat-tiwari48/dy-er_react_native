import { Dimensions, StyleSheet } from "react-native";
import { colors, fontSize, fontType, matrics } from "../../Theme";
import Colors from "../../Theme/Colors";
const { width: viewportWidth } = Dimensions.get('window');


const styles = StyleSheet.create({
  username: {
    color: colors.pureBlack,
    fontFamily:fontType.NunitoMedium,
    fontSize:fontSize.font20,
    marginTop:"5%",

  },
  designation: {
    fontSize: fontSize.font12,
    color: colors.baseBlack,
    fontFamily: fontType.NunitoRegular,
  },
  mobileNumber: {
    fontSize: fontSize.font18,
    color: colors.dimBlack,
    marginTop:'5%',
    fontFamily: fontType.NunitoRegular,

  },
  thickLine: {
    height: '2%',
    backgroundColor: colors.pureBlack,
    borderRadius: 20,
    width: '80%',
  },
  dpView: {
    height: matrics.screenWidth * 22 / 100,
    width: matrics.screenWidth * 22 / 100,
    borderWidth: matrics.screenWidth * 1.5 / 100,
    marginTop:-30,
    marginLeft:'10%'
  },
  userDp: {
    height: matrics.screenWidth * 18 / 100,
    width: matrics.screenWidth * 18 / 100,
  },

  resendIcon: {
    width: matrics.screenAverage * 2 / 100,
    aspectRatio: 1 / 1,
    marginRight: '1%',
    marginTop: '1%'
  },
  asktoconnectView: {
    backgroundColor: colors.baseBlack,
    alignItems: "center",
    justifyContent: "center",
    width: matrics.screenAverage * 25 / 100,
    marginRight: matrics.screenAverage * 6 / 100,
    borderRadius: matrics.screenWidth * 10 / 100,
    minHeight: matrics.screenAverage * 5 / 100,
    marginTop: -matrics.screenAverage * 3 / 100,
    marginVertical: matrics.screenWidth * 3 / 100,
    borderColor:colors.gray,
    borderWidth:0.8
  },
  addtocontact: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,

  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slide: {
    width: "100%",
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '10%'
  },

  //CompleteProfile
  contactCard: {
    flexDirection: "row",
    backgroundColor: Colors.hex_f2f2f2,
    marginHorizontal: matrics.screenAverage * 2 / 100,
    marginTop: matrics.screenAverage * 4 / 100,
    paddingVertical: matrics.screenAverage * 2 / 100,
    borderRadius: matrics.screenWidth * 5 / 100,
    alignItems: "center",
  },
  profileImageView: {
    height: matrics.screenWidth * 12 / 100,
    width: matrics.screenWidth * 12 / 100,
    borderRadius: matrics.screenWidth * 15 / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: matrics.screenWidth * 0.8 / 100,
    marginVertical: matrics.screenWidth * 2.5 / 100,
    marginHorizontal: matrics.screenWidth * 4 / 100,
  },
  profileImage: {
    height: matrics.screenWidth * 12 / 100,
    width: matrics.screenWidth * 12 / 100,
    borderRadius: matrics.screenWidth * 6 / 100,
  },
  profileImageWithStatus: {
    height: matrics.screenWidth * 10 / 100,
    width: matrics.screenWidth * 10 / 100,
    borderRadius: matrics.screenWidth * 6 / 100,
  },
  centerView: {
    flex: 1,
    marginHorizontal: matrics.screenWidth * 1 / 100
  },
  nameText: {
    color: colors.pureBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    marginBottom: matrics.screenWidth * 0.8 / 100,
    padding: 0
  },
  designation1: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
  },
  saveButton: {
    width: matrics.screenAverage * 9 / 100,
    minHeight: matrics.screenAverage * 5 / 100,
    marginRight: '5%'
  },
  businessButton: {
    width: matrics.screenAverage * 21 / 100,
    minHeight: matrics.screenAverage * 5 / 100,
    marginRight: matrics.screenAverage * 6 / 100,
    marginVertical: 0,
    marginTop: -matrics.screenAverage * 3 / 100,
    marginBottom: matrics.screenAverage * 5 / 100,
  },
  saveTitle: {
    fontSize: fontSize.font10
  },
  editOptionView: {
    flexDirection: "row",
    justifyContent: "space-between",
   
    // backgroundColor: "red"
  },
  editIcon: {
    height: matrics.screenAverage * 4 / 100,
    width: matrics.screenAverage * 4 / 100,
    margin: matrics.screenAverage * 2 / 100,
  },
  doneButton: {
    width: matrics.screenAverage * 25 / 100,
    minHeight: matrics.screenAverage * 6 / 100,
    marginTop: matrics.screenAverage * 5 / 100
  },
  updateDetail: {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    color: colors.baseBlack,
    marginBottom: matrics.screenAverage * 2 / 100
  },
  callHistoryBtn: {
    marginVertical: (matrics.screenAverage * 3) / 100,
    alignSelf: 'center',
    backgroundColor: colors.lightBlack,
  },
  callHistoryLabel: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoSemiBold
  },

  containertext: {
    flexDirection: 'row', // This aligns the Text and Image in a horizontal row
    alignItems: 'center', // This ensures the Image and Text are aligned properly
    marginBottom:'8%'
  },
  text: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_000, // Example text color
  },
  inlineImage: {
    width: matrics.screenAverage * 3 / 100, // Set the width of your image
    height: matrics.screenAverage * 3 / 100, // Set the height of your image
    marginHorizontal: '1%',
    resizeMode: 'contain', // Keeps the image aspect ratio
  },
  heading: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    marginLeft: (matrics.screenAverage * 8) / 100,
    marginTop: (matrics.screenAverage * 5) / 100,
    marginBottom: (matrics.screenAverage * 2) / 100,
  },

  groupContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 3) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
    // justifyContent:"center"
  },

  groupLabel: {
    color: colors.lightBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    // marginHorizontal: matrics.screenAverage * 2 / 100
  },
  groupItem: {
    marginHorizontal: '1.5%',
    marginVertical: 6,
    backgroundColor: 'white',
    paddingHorizontal: '5%',
    paddingVertical: '1%',
    borderRadius: 20,
    elevation: 0.5,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    marginBottom:'2%'
  },
  rating: {
    backgroundColor: Colors.hex_000,
    color: "white",
    fontSize: fontSize.font10,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 10,
    fontWeight: "bold",
    overflow: "hidden",
  },
  reviews: {
    fontSize: fontSize.font12,
    color: Colors.hex_6C757D,
    marginLeft: 5,
  },
  smallStar: {
    width: (matrics.screenWidth*3)/100,
    height: (matrics.screenWidth*3)/100,
  },
})

export default styles