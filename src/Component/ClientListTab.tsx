import { FlashList } from "@shopify/flash-list";
import React, { useEffect, useState } from "react";
import { View, Text, Pressable } from "react-native"
import styles from './Styles';

import { useDispatch } from "react-redux";
import { Icons, Images, colors, matrics, url } from "../Theme";
import socket from "../Utils/socket";
import { updateProfileTimeline } from "../Redux/Actions/UserAction";
import { CustomButton, CustomImage, EmptyListView, ProfileImage } from ".";
import { useNavigation } from "@react-navigation/native";
import { callApi } from "../Utils/ApiConfig";
import mainStyle from "../Theme/Styles";


const ClientListTab=(props: any)=>{

  const {
    data,
    type,
    onEndReached
  } = props
  
  const dispatch = useDispatch()
  const [list,SetList]=useState([])
  const navigation: any = useNavigation();

  useEffect(()=>{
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
        style={[styles.resultCard,{ backgroundColor: colors.white, marginBottom: matrics.screenAverage*2/100,}]}
        onPress={() => {
          onPressItem(item, index);
        }}>
       <Pressable  onPress={() => openProfileImage(item)} >
        <ProfileImage
          source={
            item.profile ? {uri: url.ImageURL + item.profile} : Images.dummy1
          }
        />
        </Pressable>
        <View style={styles.resultCenterView}>
          <Text style={styles.resultUsername}>
           
              {item.firstName + ' ' + item.lastName}
          </Text>  
            <Text style={styles.resultCity}>
                  {item.designation} at {item.company}
                </Text>        
              {item?.currentCity?.cityName && (
                <Text style={styles.resultCity}>
                  Living in {item.currentCity?.cityName}
                </Text>
              )}
         
       
        </View>

      
      </CustomButton>
    );
  };

  const separator=()=>{
    return(
      <View style={{height: matrics.screenAverage*4/100}} />
    )
  }

  if(list.length < 1){
    return <EmptyListView title="Your Timeline is Empty" />
  }

  return(
    <View
    style={[mainStyle.screenContainer,{paddingHorizontal:'2%',paddingVertical:'4%'}]}>
    <FlashList 
      showsVerticalScrollIndicator={false}
      data={list}
      extraData={list}
      // inverted={type==="global"?false:true}
      renderItem={renderItem}
      estimatedItemSize={200}
      onEndReachedThreshold={0.5}
      onEndReached={onEndReached}
      keyExtractor={(item, index)=> item._id+"global"}
    />
    </View>
  )
}

export default ClientListTab