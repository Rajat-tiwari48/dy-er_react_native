import { Alert, Image, ImageBackground, Linking, Platform, Text, View } from "react-native"
import CustomImage from "../CustomImage"
import Button from "../Button"
import styles from "./Style"
import { colors, fontSize, Icons, Images, matrics } from "../../Theme"
import { useDispatch, useSelector } from "react-redux"
import { formatDate, formatTimestamp } from "../../Utils"
import { TouchableOpacity } from "react-native"
import { callApi } from "../../Utils/ApiConfig"
import { getGlobalTimeline, getProfileTimeline } from "../../Redux/Actions/UserAction"
import { useNavigation } from "@react-navigation/native"
import LongPressDeleteAlert from "../PopUp/LongPressDeleteAlert"
import { useState } from "react"

const LocationView=(props: any)=>{

  const {
    type,
    item,
  } = props

  const profileDetail = useSelector((state: any)=> state.user.profileDetail)
  const dispatch = useDispatch()
  const navigation: any = useNavigation();
  const [isdelete,setDelete] =useState(false)
  const userData = useSelector((state: any) => state.user.userData);

  console.log("loccationview",userData);
  
  const followDirection=()=>{
    const scheme = Platform.select({
      ios: 'maps:0,0?q=',
      android: 'geo:0,0?q=',
    });

    const latLng = `${item.eventData.latitude},${item.eventData.longitude}`;
    const label = "";
    const url:any = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    });
    Linking.openURL(url);
  }

  const DeleteItem= ()=>{
    let body = {"timelineId": item._id, }
    // console.log("body : ",body);

    callApi("deleteTimeline", "POST", body)
      .then((response) => 
      { 
        console.log("response : ",response);
        setDelete(false)
        if(type === "private"){
          dispatch(getProfileTimeline({userId: item.reciever}))
        }else {
          
          dispatch(getGlobalTimeline({page: 1}))

        }
      })
      .catch((error) => {
        console.log("error : ",error);
        
      })
  }

  const handleLongPress = () => {
    Alert.alert(
      "Confirmation", // Title
      "Are you sure you want to delete this?", // Message
      [
       
        {
          text: "OK",
          onPress: () => DeleteItem()
        }, {
          text: "Cancel",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel"
        }
      ],
      { cancelable: true } // This allows for the dialog to be dismissed by clicking outside
    );
  };

  const viewDetails = () => {
    // Alert.alert("We are working on it.Contact")
    navigation.navigate('CompleteProfile', {
      data: item,
      comingFrom: 'savedContact',
      timeline:true
    });
    // navigation.push("SharedContactProfile", {data: item.eventData, comingFrom: "timeline"})
  };
 

    return(
      <View style={{  alignSelf:
        type === 'private' && item.sender === profileDetail?.userId
          ? 'flex-start'
          : 'flex-end',}}>
        {/* {type === 'global' && ( */}
          {/* <Text style={styles.cardTime}>
          {formatTimestamp(item.createdAt)}
          </Text> */}
        {/* )} */}
        <ImageBackground style={[styles.googleImage,{marginRight:item.sender === profileDetail?.userId?'1%':"4%",
        marginLeft:item.sender === profileDetail?.userId?'4%':"1%"}]} 
        resizeMode="cover"
        source={Images.place}>

                 
        <TouchableOpacity
          onPress={() => {
              type === "global"?viewDetails()
              : undefined;
          }}
          onLongPress={()=>setDelete(true)} 
          style={
            type === 'global'
              ? styles.timelineCardView
              : [
                  styles.privateTimeline,
                  {
                    backgroundColor:"transparent"
                     
                  },
                ]}>
      
            
          <View style={[styles.cardLocation,{ marginBottom: (matrics.screenAverage *6) / 100,}]}>
            <CustomImage source={Icons.locationBlack} style={styles.msgIcon} />
            {type === 'global' ? (
              <Text style={styles.cardTypeText}>
                Location <Text style={styles.from}>from</Text> {item.firstName}{" "}{item.lastName}
              </Text>
            ) : (
              <Text style={styles.cardTypeText}>
                Location <Text style={styles.from}>{item.sender===profileDetail?.userId ? "received at" : "sent at"}</Text>{' '}
                <Text style={[styles.cardTypeText,{ fontSize:fontSize.font12,}]}> {formatDate(item.createdAt, 'time')}</Text>
              </Text>
            )}
          </View>
  
  
          <Button 
            title="Follow Direction" 
            buttonExtStyle={[styles.followDirectionBtn,{ marginRight:'10%' }]}
            titleExtStyle={styles.followDirectionLabel}
            onPress={followDirection}
          />
          
         
         {item.sender === userData?.id ? (
              <Image
                source={item.seen ? Icons.doubletick : Icons.tick}
                style={[styles.icon2,{marginRight:'10%',marginBottom:'5%',alignSelf:'flex-end'}]}
                
              />
          ) : null }
        </TouchableOpacity>
        
        </ImageBackground>
        
        <LongPressDeleteAlert
              visible={isdelete}
              onClosed={()=>setDelete(false)}    
              onPress={() => DeleteItem()}
                />
      </View>
    )
  }

export default LocationView