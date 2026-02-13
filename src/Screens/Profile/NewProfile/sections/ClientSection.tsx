import { FlashList } from "@shopify/flash-list";
import React, { useEffect, useState } from "react";
import { View, Text, Pressable ,StyleSheet} from "react-native"
import styles from './../../../../Component/Styles';

import { useDispatch } from "react-redux";
import { Icons, Images, colors, matrics, url } from "../../../../Theme";
import socket from "../../../../Utils/socket";
import { updateProfileTimeline } from "../../../../Redux/Actions/UserAction";
import { CustomButton, CustomImage, EmptyListView, ProfileImage } from "../../../../Component";
import { useNavigation } from "@react-navigation/native";
import { callApi } from "../../../../Utils/ApiConfig";
import mainStyle from "../../../../Theme/Styles";
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";


const dummyClients = [
  {
    _id: "1",
    firstName: "Aarav",
    lastName: "Sharma",
    profile: "user1.jpg", // Assuming this appends to url.ImageURL
    designation: "Senior Developer",
    company: "Tech Solutions",
    currentCity: { cityName: "Mumbai, India" }
  },
  {
    _id: "2",
    firstName: "Sarah",
    lastName: "Jenkins",
    profile: null, // Test default image behavior
    designation: "Marketing Head",
    company: "Creative Pulse",
    currentCity: { cityName: "New York, USA" }
  },
  {
    _id: "3",
    firstName: "Rohan",
    lastName: "Mehta",
    profile: "user3.jpg",
    designation: "Product Manager",
    company: "Innovate Inc",
    currentCity: { cityName: "Bangalore, India" }
  },
  {
    _id: "4",
    firstName: "Emily",
    lastName: "Clark",
    profile: "user4.jpg",
    designation: "UX Designer",
    company: "Design Studio",
    currentCity: { cityName: "London, UK" }
  },
  {
    _id: "5",
    firstName: "Vikram",
    lastName: "Singh",
    profile: null,
    designation: "CEO",
    company: "StartUp Hub",
    currentCity: { cityName: "Delhi, India" }
  },
  {
    _id: "6",
    firstName: "Priya",
    lastName: "Patel",
    profile: "user6.jpg",
    designation: "HR Manager",
    company: "Global Corp",
    currentCity: { cityName: "Ahmedabad, India" }
  },
];

const ClientListTab=(props: any)=>{

  const {
    data,
    type,
    onEndReached
  } = props
  
  const dispatch = useDispatch()
  const [list,SetList]=useState<typeof dummyClients>([])
  const navigation: any = useNavigation();
  

  useEffect(()=>{
    // SetList(dummyClients);
    callApi("getAllSubscribers", "GET",{})
    .then((response) => {
      
      // dispatch(updateLoaderStatus(false))
      if (response.status == "true") {
        SetList(response.data)
        // setSearchResult(response.data)
        // // dispatch(updateUserData(body))
        // navigation.navigate('Verify');
      } else {
        // showMessage("Oops, " + response.message)
      }

    })
    .catch((error) => {
      // showMessage("Oops, " + error)
      // dispatch(updateLoaderStatus(false))
    })
   

   
  }, [])

  const openProfileImage = (item: any) => {    
    if(item.profile)
    {
       let uri = url.ImageURL + item.profile 
       navigation.navigate('ImageViewer', { data: uri})
    }
    else{}
  }
  
  const onPressItem = (item: any, index: any) => {
    // if (type === 'option') {
    //   onSelectContact(item, index);
    // } else {
    //   if (filter === 'f2') {
    //     navigation.navigate('BusinessProfile', {
    //       data: item,
    //       comingFrom: 'services',
    //     });
    //   } else {
    //     navigation.navigate('CompleteProfile', {
    //       data: item,
    //       comingFrom: 'savedContact',
    //     });
    //   }
    // }
  };

  const renderItem = ({item, index}: any) => {

   return (
      <CustomButton
        style={localStyles.clientCard} // ✅ Matches your specific CSS properties
        onPress={() => {
          onPressItem(item, index);
        }}>
       
       {/* 1. Profile Image (37x37, Radius 12) */}
       <Pressable onPress={() => openProfileImage(item)} >
        <ProfileImage
          source={item.profile ? {uri: url.ImageURL + item.profile} : Images.dummy1}
          style={localStyles.imageStyle} 
        />
       </Pressable>

        {/* 2. Name & Location (Center) */}
        <View style={localStyles.textContainer}>
          <Text style={localStyles.nameText}>
              {item.firstName} {item.lastName}
          </Text>  
          
          <Text style={localStyles.locationText} numberOfLines={1}>
              {item.currentCity?.cityName || "Location not available"}
          </Text>
        </View>

        {/* 3. Arrow Icon (Right) */}
        {/* <View style={localStyles.arrowContainer}>
            <Text style={localStyles.arrowText}>›</Text>
        </View> */}

      </CustomButton>
    );
  };

  if(list.length < 1){
    return <EmptyListView title="No Clients Found" /> 
  }

  return(
    <View style={[mainStyle.screenContainer, {flex: 1, backgroundColor: Colors.hex_fff, paddingHorizontal: 16, paddingTop: 10}]}>
        <FlashList 
        showsVerticalScrollIndicator={false}
        data={list}
        extraData={list}
        renderItem={renderItem}
        estimatedItemSize={70} 
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        nestedScrollEnabled={true}
        keyExtractor={(item, index)=> item._id ? item._id : index.toString()}
        />
    </View>
  )
}

export default ClientListTab

// ✅ EXACT STYLES FROM YOUR REQUEST
const localStyles = StyleSheet.create({
    clientCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.f5, // ✅ Card BG
        marginBottom: 12, // Gap between cards
        padding: 12,      // ✅ Padding 12px
        borderRadius: 24, // ✅ Radius 24px
        height: 61,       // ✅ Fixed Height 61px
        width: '100%',    // Responsive width (matches approx 358 on standard screen)
    },
    imageStyle: {
        width: 37,        // ✅ Width 37
        height: 37,       // ✅ Height 37
        borderRadius: 10, // ✅ Radius 10
        backgroundColor: Colors.hex_fff, // Fallback
    },
    textContainer: {
        flex: 1,
        marginLeft: 12,   // Gap 12px
        justifyContent: 'center',
    },
    nameText: {
        fontSize: fontSize.font16,
        fontWeight: '600',
        color: Colors.hex_1A1A1A,
        fontFamily: fontType.manrope_semibold,
        marginBottom: 2,
    },
    locationText: {
        fontSize: fontSize.font13,
        color: Colors.hex_666666,
        fontFamily: fontType.manrope_regular,
    },
    arrowContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    arrowText: {
        fontSize: fontSize.font24,
        color: Colors.hex_333, 
        fontWeight: '300',
        marginTop: -4 
    }
});