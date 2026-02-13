import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import AppHeader from '../../../../Component/AppHeader'
import { Icons, colors, fontSize, fontType, url } from '../../../../Theme'
import { CustomButton, CustomImage } from '../../../../Component'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { formatStatusDate } from '../StatusRedux/StatusUtils'
import socket from '../../../../Utils/socket'
import { GET_STATUS_DATA } from '../StatusRedux/StatusContants'
import { showMessage } from '../../../../Utils'
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
  MenuProvider,
} from 'react-native-popup-menu';

const MyStatusList = () => {

  const navigation:any = useNavigation()
  const myStatusData = useSelector((state: any)=> state.StatusReducer.myStatusData)
  const data = myStatusData.stories
  const userData = useSelector((state: any)=> state.user.userData)
  const dispatch = useDispatch()

  const [ stories , setStories ] = useState([...data])
 
  useFocusEffect(
    React.useCallback(() => {
      // alert(data.length)
      // This will run whenever the screen is focused
      if (data.length === 0) {
        navigation.goBack();
      }else {
        setStories([...data])
      }
      
      // Optionally, you can perform other updates or fetch data here

      return () => {
        // Cleanup if necessary when screen loses focus
      };
    }, [data]) // Add other dependencies if needed
  );

  useEffect(() => 
    {    
      if(data.length===0)
      {
         navigation.goBack()
      }
    },[myStatusData])

  function _onPress(index:any) 
  {
     navigation.navigate("StatusPagerView",{currentIndex : index, type : "owner"})
  }

  function onPressDelete(item:any)
  {    
    if(socket.connected)
     {
       const body = 
       {
         statusId:item._id,
         token : userData.token
       }
       socket.emit("deleteStatus", body, onDelete)
     }
     else
     {
        console.log("socket  not connected "); 
     }
}

const onDelete = (response:any) =>
  {
      // console.log("response after delete ",response);
      if(response.status)
      {
         showMessage(response.message)
         dispatch({type : GET_STATUS_DATA, data : {type : "hide"}})
      }    
  }
   
  const handleLongPress = () => {

    // setDelete(true)
  };

  const renderItem = ({ item, index }: any) => {

    return (
      <Pressable style={styles.itemStyle} onPress={()=>_onPress(index)}>
        <View style={[styles.itemPreview,{backgroundColor:item.type==="text"?item.color:undefined}]}>
            {item.type!=="text" && <CustomImage source={{ uri: url.ImageURL+item.content }} style={styles.itemImage} />}
            {item.type ==="text" && <Text numberOfLines={5} style={[styles.itemText,{fontFamily:item.fontFamily}]}>{item.description}</Text>}
        </View>
        <View style={styles.commonView}>
          <Text style={styles.viewText}>{item.count} views</Text>
          <Text style={styles.timeText}>{formatStatusDate(item.createdAt)}</Text>
        </View>
        {/* <CustomButton onPress={()=>onPressDelete(item)}>
        <CustomImage source={Icons.delete} style={styles.menuIcon} />
        </CustomButton> */}
        <Menu>
              <MenuTrigger>
                <CustomImage source={Icons.menuVertical} style={optionsStyles.menuIcon} />
              </MenuTrigger>
              <MenuOptions customStyles={optionsStyles}>
              <MenuOption onSelect={()=>onPressDelete(item)}>
                  <Text style={optionsStyles.menu_text}>Delete</Text>
                </MenuOption>
              
              </MenuOptions>
            </Menu>
      </Pressable>
    )
  }

  return (
     <MenuProvider>
    <View style={styles.container}>
      <AppHeader titleStyle={styles.headerTitle} title={"My Hypes"} onPressBack={()=>navigation.goBack()}/>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={stories}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()} />
    </View>
    </MenuProvider>
  )
}

export default MyStatusList

const optionsStyles = {
  optionsContainer: {
    borderRadius: 10,
    padding: 3,
  },
  optionWrapper: {
  
  },
  optionTouchable: {
    underlayColor: 'gold',
    activeOpacity: 70,
  },
  optionText: {
    color: 'brown',
  },
  menu_text:{
    padding: 5,
    color: colors.pureBlack,
  },
  menuIcon: {
    height: 20,
    width: 20,
    marginRight: 10,
  },

};


const styles = StyleSheet.create({

  container:
  {
    flex: 1,
    backgroundColor: colors.inputBg,
  },

  headerTitle:
  {
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
  },

  itemStyle:
  {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.lightGray,
    paddingVertical: "3%",
    flexDirection: "row",
    alignItems: "center",
    marginLeft: "5%",
    marginRight: "3%"

  },

  itemImage:
  {
    height: 50,
    width: 50,
    borderRadius: 50 / 2
  },


  menuIcon:
  {
    height: 25,
    width: 25,
    //  backgroundColor:"red"
  },

  commonView:
  {
    flex: 1,
    paddingHorizontal: "5%"
  },

  viewText:
  {
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },

  timeText:
  {
    color: colors.gray,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoSemiBold,
  },


  itemPreview:
  {
     height: 50,
     width: 50,
     borderRadius: 50 / 2,
     justifyContent:"center",
     padding:"2%"
  },

  itemText:
  {
     fontSize: fontSize.font4,
     color:"white",
     textAlign:"center"
  }
})