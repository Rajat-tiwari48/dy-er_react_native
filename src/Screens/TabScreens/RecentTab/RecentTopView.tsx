import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import mainStyle from '../../../Theme/Styles'
import { Icons, colors, fontSize, fontType, matrics } from '../../../Theme'
import { CustomImage } from '../../../Component'

const RecentTopView = React.memo(() => {
  return (
    <View
    style={mainStyle.topBlankView}>
       {/* <Text style={styles.callerName}>
              {"Call"}
            </Text>
            <Text style={styles.history_name}>
              {"HISTORY"}
            </Text> */}
    {/* <Pressable style={styles.callNoteInfoView}>
      <CustomImage
        source={Icons.resend}
        style={styles.resendIcon}
        tintColor={colors.white}/>
       <Text style={styles.callNoteText}>
          Call Note Received from Sumit Raheja
       </Text>
    </Pressable> */}
  </View>
  )
});

export default RecentTopView

const styles = StyleSheet.create({
    callNoteInfoView: {
        flexDirection: "row",
        marginHorizontal: matrics.screenWidth*6/100,
        paddingVertical: matrics.screenWidth*2.5/100,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.baseBlack,
        borderRadius: matrics.screenAverage*10/100
      },
      resendIcon: {
        width: matrics.screenAverage*2.5/100,
        aspectRatio: 1/1
      },
      callerName: {
        flex: 1,
        marginTop:'10%',
        color: colors.baseBlack,
        fontSize: fontSize.font20,
        alignSelf:'center',
        fontFamily: fontType.NunitoItalic,
      },
      history_name:{
        flex: 1,
        color: colors.baseBlack,
        fontSize: fontSize.font24,
        fontWeight:'bold',
        alignSelf:'center',
        fontFamily: fontType.NunitoSemiBold,
      },
      callNoteText: {
        color: colors.inputBg,
        fontSize: fontSize.font10,
        fontFamily: fontType.NunitoRegular,
        marginLeft: matrics.screenAverage*2/100
      }
})