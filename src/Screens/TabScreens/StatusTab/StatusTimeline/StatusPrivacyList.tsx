import {Pressable, StatusBar, StyleSheet, Text, View} from 'react-native';
import React, { useEffect, useState } from 'react';
import AppHeader from '../../../../Component/AppHeader';
import {FlashList} from '@shopify/flash-list';
import {useDispatch, useSelector} from 'react-redux';
import {navigate} from '../../../../Navigation/NavigationService';
import {Icons, Images, colors, fontSize, fontType} from '../../../../Theme';
import {CustomButton, CustomImage, EmptyListView} from '../../../../Component';
import {useNavigation} from '@react-navigation/native';
import { UPDATE_STATUS_GROUPS } from '../StatusRedux/StatusContants';

const StatusPrivacyList = (props:any) => {

  const { onBack } =  props.route.params
  const groups = useSelector((state: any) => state.deviceData.groups)
  const selectedGroups = useSelector((state: any) => state.StatusReducer.selectedGroups)
  const [data , setData ] = useState(JSON.parse(JSON.stringify(groups))) 

  useEffect(() => 
    {    
         updateList()
    },[])

    function updateList() 
    {
        let arr = [...data]
        selectedGroups.map((item:any,index:number)=>
        {
            const findIndex = arr.findIndex(i => item.id === i.id);
            if(findIndex!==-1)
            {
               arr[findIndex].isSelected = true
            }
        }) 
        setData(arr)
    }
  
  const navigation = useNavigation();
  const dispatch = useDispatch()

  const onPressBack = () => {
    onBack()
  };


  function onPress(item:any, index : number) 
  {
      let dataArray = [...data]  
      dataArray[index].isSelected = !item.isSelected;
      setData(dataArray)
      const newSelectedItems = dataArray.filter(item => item.isSelected);
      dispatch({type : UPDATE_STATUS_GROUPS , data :newSelectedItems })
  }

  const renderItem = ({item , index}:any) => 
  {  
     const selected = item.isSelected  

     return(
        <Pressable style={styles.groupsItem} onPress = {()=>onPress(item,index)}>
          <CustomImage 
           source={selected? Icons.check: Icons.uncheck  } 
           style={[styles.itemImage,{tintColor : selected?undefined : "green"}]}/>
          <Text style={styles.statusText}>{item.name}</Text>
        </Pressable>
     ) 
  };



  const onPressUpload = () =>
    {
         onBack("true")
         navigation.goBack()
    }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />
      <AppHeader 
        title={'Status Privacy'} 
        style={{borderBottomWidth:0.5,borderBottomColor:"lightgray"}}
        onPressBack={onPressBack} />
       <View style={styles.container1}>
       {data?.length > 0 ? (
        <FlashList
          showsVerticalScrollIndicator={false}
          data={data}
          estimatedItemSize={10}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}/>
      ) : (
        <EmptyListView title="No Data Found" />
      )}
       </View>
       <CustomButton style={styles.shareButton} onPress={onPressUpload}>
        <CustomImage source={Icons.share} style={styles.closeButtonStyle} tintColor="white" />
     </CustomButton>
    </View>
  );
};

export default StatusPrivacyList;

const styles = StyleSheet.create({
    container : 
    {
        flex:1,
        backgroundColor:"white"
    },
    container1 : 
    {
        flex:1,
        paddingTop:"5%"
    },
    groupsItem : 
    {
         marginBottom:5,
         marginHorizontal:20,
         flexDirection:"row",
         alignItems:"center",
         padding:10,
    },
    statusText:
    {
        color: colors.dimBlack,
        fontSize: fontSize.font16,
        fontFamily: fontType.NunitoSemiBold,
    },
    itemImage : 
    {
         height:25,
         width:25,
         marginRight:15
    },
    shareButton:
    {
        height: 45,
        width: 45,
        borderRadius: 45 / 2,
        backgroundColor: colors.lightSeaGreen,
        justifyContent: "center",
        alignItems: "center",  
        alignSelf:"flex-end",
        marginBottom:"10%",
        marginRight:"7%"    
    },

    closeButtonStyle:
    {
        height: "60%",
        width: "60%"
    },
  
});
