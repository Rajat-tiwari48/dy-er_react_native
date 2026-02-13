import { StyleSheet, Text, View ,Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import { colors, fontSize, fontType } from '../../../Theme'
import { useSelector } from 'react-redux'

interface GroupItem {
  isSelected: boolean;
  name: string;
}

const MasterGroupView = ({onPress,array}:any) => {

  const [dataArray, setArray] = useState<GroupItem[]>([]);

  // Update dataArray when array prop changes
  useEffect(() => {
    setArray(array || []); // Ensure array is not undefined
  }, [array]);

 function _onPress(item : any ,main_index:number) 
 { 

    let arr1 = [...dataArray]
    if(!item.isSelected)
        {
            arr1.map((item,index)=>
            {
                if(index===main_index)
                {
                    item.isSelected = true
                }
                else
                {
                    item.isSelected = false
                }
            })
            onPress(item)
        }

    setArray(arr1)
 }


//  return null 

  return (
      <View style={styles.groupView}>
        {
           dataArray.map((item,index)=>
           {
              return(
                 <Pressable 
                   onPress ={()=>_onPress(item,index)}
                    style={[styles.groupStyle,{backgroundColor:item.isSelected?colors.color3:colors.color3}]}>
                     <Text style={[styles.groupText,{color : item.isSelected?colors.lightBlack:colors.lightBlack}]}>{item.name}</Text>
                  </Pressable>
              )
           })
        }
      </View>
  )
}

export default MasterGroupView

const styles = StyleSheet.create({

    groupStyle : 
    {
      paddingHorizontal:"4%",
      paddingVertical:"1%",
      marginVertical:5,
      marginHorizontal:2,
      borderRadius:20
    },
  
    groupView:
    {
      flexDirection:"row",
      flexWrap:"wrap",
      paddingHorizontal:"3%",
      paddingVertical:"2%",
      marginLeft:'5%'
      // backgroundColor:"gray"
    },
  
    groupText:
    {
        fontSize: fontSize.font14,
        fontFamily: fontType.NunitoRegular
    }
})