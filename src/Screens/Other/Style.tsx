import { StyleSheet } from "react-native";
import { colors, fontSize, fontType, matrics } from "../../Theme";
import Colors from "../../Theme/Colors";

const styles = StyleSheet.create({
    searchView: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 30,
        marginTop:'10%',
        marginHorizontal: matrics.screenAverage*4/100,
        paddingHorizontal: matrics.screenAverage*2/100,
        paddingVertical: matrics.screenAverage*2/100,
        backgroundColor: Colors.hex_F5F7F6,
        marginVertical: matrics.screenAverage*1/100
      },
      searchInputStyle: {
        flex: 1,
        paddingVertical: 0,
        paddingLeft:'5%',
        color: colors.baseBlack,
        fontSize: fontSize.font16,
        fontFamily: fontType.NunitoRegular
      },
      searchIcon: {
        width: matrics.screenAverage*4/100,
        marginRight:'5%',
        aspectRatio: 1/1
      },
  filterButtonView: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    marginVertical: matrics.screenAverage*3/100
  },
  filterButton: {
    width: undefined,
    minHeight: matrics.screenAverage*5/100,
    minWidth: matrics.screenAverage*25/100
  },
  filterTitle: {
    marginHorizontal: matrics.screenAverage*3/100,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular
  },


  groupStyle : 
  {
    paddingHorizontal:"4%",
    paddingVertical:"1%",
    marginVertical:5,
    marginHorizontal:2,
    borderRadius:20
  },

  groupView:
  {
    flexDirection:"row",
    flexWrap:"wrap",
    paddingHorizontal:"3%",
    paddingVertical:"2%"
    // backgroundColor:"gray"
 },

 groupText:
 {
   fontSize: fontSize.font14,
   fontFamily: fontType.NunitoRegular
 }

 
})

export default styles