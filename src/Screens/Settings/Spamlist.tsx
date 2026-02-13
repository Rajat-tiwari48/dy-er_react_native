import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import Settingheader from './Settingheader';
import {
  CustomButton,
  CustomImage,
  ProfileImage,
  SearchResultList,
} from '../../Component';
import FocusAwareStatusBar from '../../Component/FocusAwareStatusBar';
import SearchResultList2 from '../../Component/SearchResultList2';
import AppHeader from '../../Component/AppHeader';
import {Icons, Images, colors, fontSize, fontType, matrics, url} from '../../Theme';
import {useNavigation} from '@react-navigation/native';
import mainStyle from '../../Theme/Styles';
import socket from '../../Utils/socket';
import { showMessage } from '../../Utils';
import { UPDATE_BLOCK_STATUS, UPDATE_SPAM_STATUS } from '../../Redux/Constants';
const SpamList = (props:any) => 
 {
  // const spamList = useSelector((state: any) => state.deviceData.spamList);

  const { type } = props.route.params 

  const contactData = useSelector((state: any) => state.deviceData.contactData);

  const userData = useSelector((state: any)=> state.user.userData)

  const [dataArray , setArray] = useState([])

  const navigation:any = useNavigation();

  const dispatch = useDispatch()

  // console.log('dataArray : ', dataArray);

  useEffect(() => 
  {
    (async () => 
     {
        let dataArray = []
        if(type==="spam")
         dataArray = contactData.filter((items:any) => items.isSpam===true);
        else
         dataArray = contactData.filter((items:any) => items.isBlock===true);
        setArray(dataArray)
    })();
  }, [contactData]);

  const onPressSpam=(item : any)=>
    {
        console.log("data : ",item);

        if(type ==="spam")
          {
        
            if(socket.connected)
              {
                let isSpam = false
                let local_data = {...item}
                local_data.isSpam = isSpam
                let  payload = 
                {
                  token :userData.token,
                  spamNumber :item.phoneNumber, 
                  data : item,
                  type : "unspam"
                }
                console.log("payload  : ",payload);
                
                socket.emit("createSpamNumber", payload, handleSpamResponse)
      
                let tempData = {...item}
                tempData.isSpam = false
                dispatch({type:UPDATE_SPAM_STATUS,data : tempData})
              }
              else
              {
                showMessage("Oops, Socket not connected")
                return 
              }
          }
          else
          {
             console.log("in block stattus : ");
             let tempData = {...item}
             tempData.isBlock = false
             dispatch({type:UPDATE_BLOCK_STATUS,data : tempData})
          }  

    
    }
  
    const handleSpamResponse = (data : any ) => 
      {       
           if(data.status===2)
            {
              console.log("======== contact deleted from spam list======= ")

            }
            else
            {
                console.log("contacts added failed !"); 
            }
      }

      const onOpenProfile=(item:any)=>{

          // console.log("item",item);
          navigation.navigate('CompleteProfile', {
            data: item,
            comingFrom: 'savedContact',
            timeline:false
          });

      }
  

  const _renderItem = ({item, index}) => {
    return (
      <CustomButton style={[styles.itemContainer]} onPress={()=>onOpenProfile(item)}>
        <View style={mainStyle.contactListView}>
          <Pressable
            style={mainStyle.profileImageView}
            // onPress={() => openProfileImage(item)}
          >
            <CustomImage
              type={item.profile ? 'image' : 'letter'}
              source={
                item.profile
                  ? {uri: url.ImageURL + item.profile}
                  : (item.firstName || '')[0]
              }
              style={
                item?.isStatus
                  ? mainStyle.profileTextWithStatus
                  : mainStyle.profileText
              }
              title={(item.firstName || '')[0]}
            />
          </Pressable>
          {item.firstName && (
            <View style={mainStyle.centerView}>
              <Text style={mainStyle.contactName}>
                {item.firstName || ''} {item.lastName || ''}
              </Text>
              <Text style={mainStyle.myStatusText}>{item.phoneNumber}</Text>
            </View>
          )}
        </View>
        <Pressable onPress={()=>onPressSpam(item)}>      
        <CustomImage
          source={
             Icons.delete
          }
          style={styles.deleteIcon}
          tintColor={colors.color6}
        />
       </Pressable>

      </CustomButton>
    );
  };

  const emptyList = () => {
    return (
      <View
        style={{
          height: matrics.screenAverage ,
          justifyContent:'center',
          alignItems: 'center',
        }}>
        <Text style={styles.noContactMatch}>No Contact Match</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FocusAwareStatusBar backgroundColor={colors.white} barStyle="dark-content" />
      <AppHeader title={type==="spam"?"Spam Contacts":"Block Contacts"} onPressBack={() => navigation.pop()} />
      <FlatList
        data={dataArray}
        style={{marginTop: 10}}
        ListEmptyComponent={emptyList}
        renderItem={_renderItem}
      />
    </View>
  );
};
export default SpamList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //  backgroundColor:"red"
  },
  noContactMatch: {
    color: colors.lightBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    // marginTop: matrics.screenAverage*10/100,
  },
  deleteIcon: {
    height: matrics.screenAverage*3/100,
    width: matrics.screenAverage*3/100,
    marginHorizontal: matrics.screenAverage*2/100,
    marginTop:'50%'
  },
  itemContainer: {
    width: '90%',
    backgroundColor: 'white',
    alignSelf: 'center',
    flexDirection: 'row',
    marginBottom:10,
    borderRadius:10
  },
});
