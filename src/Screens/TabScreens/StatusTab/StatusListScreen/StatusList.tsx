import React from "react";
import { View, Text, FlatList, StyleSheet, Pressable } from "react-native"
import { Images, colors, fontSize, fontType, matrics, url } from "../../../../Theme";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import mainStyle from "../../../../Theme/Styles";
import { CustomImage } from "../../../../Component";
import { formatStatusDate } from "../StatusRedux/StatusUtils";
import { checkContactInLocalDBNum, getContactInLocalDBWithNumber } from "../../../../LocalDB/ContactDB";
import { normalizePhoneNumber } from "../../../../Utils";
import Colors from "../../../../Theme/Colors";
const StatusList=(props: any)=>{

  const statusData = useSelector((state: any) => state.StatusReducer.statusData)
  const viewedStatusData = useSelector((state: any) => state.StatusReducer.viewedStatusData)
  const navigation:any = useNavigation()

  const onPress = (item : any , index : any)=>
  {          
    console.log("isviewed",JSON.stringify(item));
    
      navigation.navigate("StatusPagerView",{currentIndex : index, type : "other", isViewed: item.allDownloaded })
  }


  
  const checkAllNumbersInDB = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
    // Only normalize once
    const numbersToCheck = [
        normalizedNumber, 
        `+91${normalizedNumber}`, 
        `0${normalizedNumber}`
    ];
    
    // Check if any of the numbers exist in the local DB
    for (const number of numbersToCheck) {
        if (checkContactInLocalDBNum(number)) {
            return number;
        }
    }

    return false;
  };
  

  const getNameforContact = (item: any) => {
    let numbr = checkAllNumbersInDB(item.phoneNumber);
    
    let data = getContactInLocalDBWithNumber(numbr);
    
    if (data != undefined) {
        if (data.firstName && data.firstName.length > 0) {
            return data.lastName ? `${data.firstName} ${data.lastName}` : data.firstName;
        }
        return data.phoneNumber;
    } else {
        return item.name === '' || !item.name ? item.phoneNumber : item.name;
    }
};

const CheckContact = (item: any) => {
  let numbr = checkAllNumbersInDB(item.phoneNumber);
  
  let data = getContactInLocalDBWithNumber(numbr);
  
  if (data != undefined) {
      if (data.firstName && data.firstName.length > 0) {
          return data.lastName ? `${data.firstName} ${data.lastName}` : data.firstName;
      }
      return data.phoneNumber;
  } else {
      return "";
  }
};


  const renderItem=({item, index}: any)=>{
          // console.log("item",JSON.stringify(item));
          const contactName = CheckContact(item);

          // Skip rendering if there's no valid name
          if (contactName.length === 0) {
            return null;
          }

    return(
      <Pressable style={styles.statusCardView} onPress={()=>onPress(item,index)}>
        <View style={styles.statusImageView} >
          <CustomImage source={{uri : url.ImageURL+item.user_image}} style={styles.statusImageWithStatus} />
        </View>
          <View style={mainStyle.statusInfoView}>
            <Text style={mainStyle.username}>{getNameforContact(item)}</Text>
            <Text style={mainStyle.statusTime}>{formatStatusDate(item.date)}</Text>
          </View>
      </Pressable>
    )
  }



  const separator=()=>{
    return(
      <View style={styles.separator} />
    )
  }

  return(
    <View>
      {statusData?.length>0 && 
        <>
        <Text style={styles.headingText}>Recents Updates</Text>
         <FlatList 
          showsVerticalScrollIndicator={false}
          data={statusData}
          style={[styles.listContainerStyle,{marginBottom:'3%'}]}
          renderItem={renderItem}
          ItemSeparatorComponent={separator}
          keyExtractor={(item, index)=> index.toString()}/>
        </>
        }
       {
        viewedStatusData?.length>0 &&
        <>
          <Text style={styles.headingText1}>Viewed Updates</Text>
          <FlatList 
            showsVerticalScrollIndicator={false}
            data={viewedStatusData}
            style={styles.listContainerStyle}
            renderItem={renderItem}
            ItemSeparatorComponent={separator}
            keyExtractor={(item, index)=> index.toString()}/>
        </>
       }
    </View>
  )
}

export default StatusList

const styles = StyleSheet.create({
  statusCardView: {
    flexDirection: "row",
  },
  addStatusImage: {
    height: matrics.screenAverage*10/100,
    width: matrics.screenAverage*10/100,
  },
  listContainerStyle: {
    backgroundColor: Colors.hex_e3e8e6,
    marginHorizontal: matrics.screenWidth*4/100,
    // marginVertical: matrics.screenWidth*2/100,
    borderRadius: matrics.screenAverage*4.5/100,
    paddingHorizontal: matrics.screenAverage*4.5/100,
    paddingVertical: matrics.screenAverage*3/100,
    
  },
  separator: {
    height: (matrics.screenAverage * 4) / 100,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
  },
  statusImageView: {
    height: matrics.screenWidth*14/100,
    width: matrics.screenWidth*14/100,
    borderRadius: matrics.screenWidth*15/100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent:"center",
    alignItems: "center",
    borderWidth: matrics.screenWidth*0.8/100,
    // marginVertical: matrics.screenWidth*2.5/100,
    // marginHorizontal: matrics.screenWidth*4/100,
  },
  statusImage: {
    height: matrics.screenWidth*14/100,
    width: matrics.screenWidth*14/100,
    borderRadius: matrics.screenWidth*6/100,
  },
  statusImageWithStatus: {
    height: matrics.screenWidth*12/100,
    width: matrics.screenWidth*12/100,
    borderRadius: matrics.screenWidth*6/100,
  },

  headingText:
  {
     marginHorizontal :  matrics.screenWidth*12/100,
     marginBottom:matrics.screenWidth*2/100,
     fontFamily:fontType.NunitoBold,
     fontSize:fontSize.font14,
     color:colors.baseBlack
  },

  headingText1:
  {
     marginHorizontal :  matrics.screenWidth*12/100,
     marginVertical:matrics.screenWidth*3/100,
     fontFamily:fontType.NunitoBold,
     fontSize:fontSize.font14,

     color:colors.baseBlack
  }
})