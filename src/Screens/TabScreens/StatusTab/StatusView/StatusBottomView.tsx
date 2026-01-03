import { Alert, Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Icons, colors, fontSize, fontType, matrics } from '../../../../Theme'
import { CustomButton, CustomImage } from '../../../../Component'
import { useSelector } from 'react-redux'
import socket from '../../../../Utils/socket'
import { showMessage } from '../../../../Utils'

const StatusBottomView = ({ isLoginUser, current, content , onPressCount  , onRepost ,  onFocus , onBlur}:any) => {

  const myStatusData  = useSelector((state: any) => state.StatusReducer.myStatusData)
  const userData = useSelector((state: any)=> state.user.userData)

  const [ counts , setCounts] = useState(
    {
       viewCounts : 0 ,
       repostCounts : 0
    }
  )

  const [ replyText , setReplyText ] = useState('')
  
  const { viewCounts , repostCounts} = counts 


  useEffect(()=>
    {       
      if(isLoginUser)
      {
        let count = myStatusData.stories[current].count 
        let repost = myStatusData.stories[current].repostCount             
        setCounts({...counts,viewCounts:count,repostCounts:repost})
        setReplyText("")
      }
    },[current])


    useEffect(() => 
      {    
    
      },[])

      const onSendCallNote=(callnote: string)=>{
        console.log("call note------> ",JSON.stringify(content[current]));
        if(callnote.length>0){
    
        if(!socket.connected){
          showMessage("Oops, Socket not connected")
          return 
        }
    
       
          const body = {
            type: "statusReply",
            recievers : [content[current].userId],
            eventData: {
              callnote: callnote,
              id:content[current]._id
            },
            token : userData.token
          }
          socket.emit("ShareContacts", body, confirmShared)
          } else{
            showMessage("Enter Something")
          }   
      
      }
    
      const confirmShared=(response: any)=>{
      console.log("response",response);
      showMessage(response.message)
      Keyboard.dismiss()
      setReplyText("")
      }
    

  return (isLoginUser?
    <View style={styles.container}>
       <Pressable style={styles.eyeView} onPress={()=>viewCounts>0?onPressCount():""}>
         <CustomImage source={Icons.eyeIcon} style={styles.eyeIcon} tintColor={colors.white}/>
         <Text style={styles.countText}>{viewCounts} Views</Text>
       </Pressable>
       <Pressable style={styles.eyeView}>
         <CustomImage source={Icons.reposts} style={styles.eyeIcon} tintColor={colors.white}/>
         <Text style={styles.countText}>{repostCounts} Reposts</Text>
       </Pressable>
    </View>:
    <View style={styles.container1}>
        <Pressable style={styles.repostButton} onPress={onRepost}>
          <Text style={styles.repostButtonText}>Re-Post</Text>
        </Pressable>
        <TextInput
         placeholder='Reply'
         onChangeText={(text)=>setReplyText(text)}
         placeholderTextColor={colors.dimBlack}
         value={replyText}
         onFocus={onFocus}
         onBlur={onBlur}
         multiline={true}
         style={styles.textInputStyle} />
          <CustomButton style={styles.sendButton} onPress={()=>onSendCallNote(replyText)}>
            <CustomImage
              source={Icons.reply_status}
              style={styles.sendIcon}
             
            />
          </CustomButton>

         {/* <Pressable style={styles.sendButton} onPress={()=>onSendCallNote(replyText)}>
           <CustomImage source={Icons.send} style={styles.sendIcon} />
         </Pressable> */}
    </View>
  )
}

export default StatusBottomView

const styles = StyleSheet.create({

    container:
    {
        height:matrics.screenHeight*6/100,
        bottom:10,
        position:"absolute",
        width:"100%",
        justifyContent:"center",
        alignItems:"center",
        flexDirection:"row",
        paddingHorizontal:"20%" 
    },

    container1:
    {
       
        bottom:5,
        position:"absolute",
        width:"100%",
        flexDirection:"row",
        paddingHorizontal:"5%",
        paddingLeft:'2%' 

    },

    repostButton:
    {
       height:matrics.screenHeight*5/100,
       borderRadius:15,
       backgroundColor:"#4abc96",
       paddingHorizontal:"4%",
       justifyContent:"center",
       alignSelf:'flex-end',
       marginBottom:'3%',
       marginRight:'2%'
    },

    sendButton:
    {
       height:(matrics.screenHeight*6/100)*0.85,
       width:(matrics.screenHeight*6/100)*0.85,
       borderRadius:((matrics.screenHeight*6/100)*0.85)/2,
       alignSelf:'flex-end',
       marginBottom:'3%',
       paddingLeft:'0.8%'
    },

    repostButtonText:
    {
      fontSize: fontSize.font14,
      fontFamily: fontType.NunitoBold,
      color:"white",

    },
    
    textInputStyle:
    {
      paddingVertical:'1.2%',
      maxHeight:(matrics.screenHeight*30/100)*0.85,
       flex:1,
       backgroundColor:"#eaedec",
       borderTopLeftRadius:20,
       borderTopRightRadius:20,
       borderBottomLeftRadius:20,
       borderBottomRightRadius:20,
       paddingHorizontal:"5%",
       fontSize: fontSize.font16,
       fontFamily: fontType.NunitoSemiBold,
       color:colors.baseBlack,
        marginBottom:'3%',
       marginHorizontal:"1.5%"
    },

    eyeView:
    {
      alignItems:"center",
      zIndex:999,
      justifyContent:'center',
      flexDirection:'row',
      paddingVertical:"3%",
      paddingHorizontal:"7%",
      // backgroundColor:'rgba(1, 1, 1, 0.1)',
      // backgroundColor: 'rgba(255, 255, 255, 0.2)',
      backgroundColor:"#4abc96",
      marginHorizontal:'5%',
      borderRadius:20,
     
    },

    eyeIcon:
    {
      height :  (matrics.screenHeight*3/100)*0.85,
      width :  (matrics.screenHeight*3/100)*0.85,
    },

    sendIcon:
    {
       height : (matrics.screenHeight*6/100)*0.85,
       width : (matrics.screenHeight*6/100)*0.85,
    },


    shareIcon:
    {
       height :  (matrics.screenHeight*4/100)*0.85,
       width :  (matrics.screenHeight*4/100)*0.85,
    },

    repostIcon:
    {
       height : 30,
       width : 30,
    },


    countText:
    {
      color: colors.white,
      fontSize: fontSize.font12,
      fontFamily: fontType.NunitoSemiBold,
      marginLeft:'10%'
    }

})