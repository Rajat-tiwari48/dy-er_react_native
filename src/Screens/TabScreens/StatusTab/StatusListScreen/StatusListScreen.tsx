import { ScrollView, StatusBar, StyleSheet, View } from 'react-native'
import React, { useEffect } from 'react'
import mainStyle from '../../../../Theme/Styles'
import { colors, fontSize, fontType, matrics, url } from '../../../../Theme'
import StatusList from './StatusList'
import { useNavigation } from '@react-navigation/native'
import MyStatusView from './MyStatusView'
import SettingView from './SettingView'
import SearchButton from './SearchButton'
import { useDispatch, useSelector } from 'react-redux'
import { CLEAR_STATUS_MEDIA, GET_STATUS_DATA } from '../StatusRedux/StatusContants'
import { Loader } from '../../../../Component'
import socket  from '../../../../Utils/socket'
import { io } from "socket.io-client";
import TextStatusButton from './TextStatusButton'
import { showMessage } from '../../../../Utils'
import CameraStatusButton from './CameraStatusButton'
// let socket
const StatusListScreen = () => {

    const navigation:any = useNavigation()
    const dispatch = useDispatch()
    const loading = useSelector((state: any) => state.StatusReducer.statusDataLoading)
    const userData = useSelector((state: any) => state.user.userData);

    console.log("userData",JSON.stringify(userData));
    
    useEffect(()=>{
    
      socketInitialize()

    }, [])

    useEffect(() => {
      dispatch({type : GET_STATUS_DATA})
      return () => {};
  }, [])

  React.useEffect(() => 
  {
    const unsubscribe = navigation.addListener('tabPress', (e:any) => 
    {
        dispatch({type : GET_STATUS_DATA , data : {type:"hide"}})       
    });
  
    return unsubscribe;
  }, [navigation]);
  

  function socketInitialize() 
  {
      try 
      {

         let payload = {token : userData.token}
         socket.emit('join_globally',payload,joinedUser);
         socket.on("allUserStatusUpdate",data => 
         {
           console.log("========== call event ===========",data)
           if(data.userId === userData._id)
            {
              dispatch({type : GET_STATUS_DATA, data : {type : "hide"}})
            }
         });

         socket.on("statusUploadedbyContact",data => 
          {
            console.log("========== statusUploadedbyContact call event ===========",JSON.stringify(data))
            console.log("========== statusUploadedbyContact call event ===========",userData._id)

            if(data.userId === userData._id)
              {
                console.log("========== statusUploadedbyContact call event ===========","into condition ")

                dispatch({type : GET_STATUS_DATA, data : {type : "hide"}})
              }
          });
    
         socket.on("disconnect", (reason) => 
         {
            
         });
    
         socket.on('connect_error', function(error)
         {
          
         });
        
      }catch(error) 
      {
          console.log("spcket error L : ",error)
      }

  }


  const onPress = () =>
    { 
        if(!loading)
        {
          dispatch({ type: CLEAR_STATUS_MEDIA });
  
          navigation.navigate("StatusCameraScreen") 
        }
        else
        showMessage("Current Status is Uploading...Please wait...")
    }

  const joinedUser = (response:any) =>
    {
      //  console.log("response : of joined globally ",response); 
    }

    return (
        <View style={mainStyle.screenContainer}>
            {/* <StatusBar backgroundColor={colors.inputBg} barStyle={'dark-content'} /> */}
            {!loading?
            <>
              <SettingView/>
              <MyStatusView/> 
              <SearchButton/>
              <ScrollView showsVerticalScrollIndicator={false}>
                 <StatusList/>
              </ScrollView>
            </>:
            <Loader/>}
            {!loading && <TextStatusButton/>}
            {!loading && <CameraStatusButton/>}
        </View>
    )
}

export default StatusListScreen

const styles = StyleSheet.create({

    searchStatus: {
      color: colors.lightSeaGreen,
      fontSize: fontSize.font12,
      fontFamily: fontType.NunitoSemiBold,
      alignSelf: "flex-end",
      marginRight: matrics.screenAverage*9/100,
      marginVertical: matrics.screenAverage*4/100
    },

    friendTitle: {
      color: colors.lightSeaGreen,
      fontSize: fontSize.font12,
      fontFamily: fontType.NunitoBold,
      marginHorizontal: matrics.screenAverage*9/100,
      marginVertical: matrics.screenAverage*1.5/100
    },
})