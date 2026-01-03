import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import mainStyle from '../../../../Theme/Styles'
import { useNavigation } from '@react-navigation/native'
import { CustomButton, CustomImage } from '../../../../Component'
import { Icons, matrics } from '../../../../Theme'
import { useDispatch, useSelector } from 'react-redux'
import { showMessage } from '../../../../Utils'
import { CLEAR_STATUS_MEDIA } from '../StatusRedux/StatusContants'

const MyStatusView = () => {

  const navigation:any = useNavigation()  
  const dispatch = useDispatch()  
  const loading = useSelector((state: any) => state.StatusReducer.uploadingStatus)
  const userData = useSelector((state: any) => state.user.userData);
  const data = useSelector((state: any)=> state.StatusReducer.myStatusData?.stories)
  const totalViews=useSelector((state:any)=>state.StatusReducer.totalViews)
  const totalUserStatus=useSelector((state:any)=>state.StatusReducer.totalUserStatus)
  console.log("data totalViews",totalViews);
  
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

  const onPress1 = () =>
    {
        if(!loading)
        {
            if(data?.length>0)
            {
               navigation.navigate("MyStatusList")
            }else{
              showMessage("No Hype")
            }
        }    
        else
        showMessage("Current Status is Uploading...Please wait...")
    }

  return (
    <View style={mainStyle.statusCard} >
    <CustomButton onPress={onPress}>
    <CustomImage source={Icons.add_status} style={styles.addStatusImage} />
      </CustomButton>  
    <Pressable style={mainStyle.statusInfoView} onPress={onPress1}>
        <Text style={mainStyle.username}>{userData?.firstName+" "+userData?.lastName}</Text>
        <Text style={mainStyle.statusTime}> {loading ? 
    "Uploading Status..." : 
    (data?.length > 0 ? 
      `${totalUserStatus} Hypes  ~  ${totalViews} Views` : 
      "Add Hype")}</Text>
    </Pressable>
</View>
  )
}

export default MyStatusView

const styles = StyleSheet.create({
    addStatusImage: {
        height: matrics.screenAverage*6.5/100,
        width: matrics.screenAverage*6.5/100,
        
      },
})