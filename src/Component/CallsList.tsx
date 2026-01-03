import React from "react";
import { Image, SectionList, StyleSheet, Text, View } from "react-native";
import { Icons, colors, fontSize, fontType, matrics } from "../Theme";
import CustomImage from "./CustomImage";


const CallsList=(props: any)=>{
  const {
    data,
  } = props

  const renderItem=({item, index}: any)=>{
    return(
      <View style={styles.callLogsView}>
        <CustomImage source={item.type==="MISSED" ? Icons.missedCall : item.type==="OUTGOING" ? Icons.outgoingCall : Icons.receivedCall} style={styles.callsIcon} />
        <Text style={styles.callerName}>{item.name == "" || !item.name  ? item.phoneNumber : item.name}</Text>
        <Text style={styles.time}>{item.dateTime}</Text>
        {/* <Text style={styles.count}>2</Text> */}
      </View>
    )
  }

  const separator=()=>{
    return(
      <View style={styles.separator} />
    )
  }

  return(
    <SectionList
      sections={data}
      renderItem={renderItem}
      stickySectionHeadersEnabled={false}
      renderSectionFooter={({section})=>(
        <View style={styles.sectionFooter}/>
      )}
      renderSectionHeader={({section})=>(
        <>
          <Text style={styles.headerTitle}>{section.title}</Text>
          <View style={styles.sectionHeader} />
        </>
      )}
      ItemSeparatorComponent={separator}
      keyExtractor={(item, index)=> index.toString()}
    />
  )
}

export default CallsList

const styles = StyleSheet.create({
  callLogsView: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.callsTabBg,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    paddingHorizontal: (matrics.screenAverage * 4) / 100,
    // paddingVertical: matrics.screenAverage*3/100
    // borderRadius: 10,
  },
  callsIcon: {
    width: (matrics.screenAverage * 3.5) / 100,
    aspectRatio: 1 / 1,
  },
  callerName: {
    flex: 1,
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoExtraBold,
    marginLeft: matrics.screenAverage*4/100
  },
  separator: {
    height: (matrics.screenAverage * 6) / 100,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    backgroundColor: colors.callsTabBg,
  },
  headerTitle: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    marginLeft: matrics.screenAverage*8/100,
    marginTop: matrics.screenAverage*5/100,
    marginBottom: matrics.screenAverage*2/100
  },
  sectionHeader: {
    height: (matrics.screenAverage * 5) / 100,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    backgroundColor: colors.callsTabBg,
  },
  sectionFooter: {
    height: (matrics.screenAverage * 5) / 100,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    backgroundColor: colors.callsTabBg,
  },
  time: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular
  },
  count: {
    color: colors.inputBg,
    fontSize: fontSize.font6,
    fontFamily: fontType.NunitoRegular,
    backgroundColor: colors.pureBlack,
    borderRadius: 10,
    paddingHorizontal: matrics.screenAverage*1/100,
    paddingVertical: matrics.screenAverage*0.4/100,
    marginLeft: matrics.screenAverage*1/100,
    textAlign: "center",
  }
});