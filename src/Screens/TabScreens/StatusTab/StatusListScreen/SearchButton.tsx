import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { colors, fontSize, fontType } from '../../../../Theme'
import { useNavigation } from '@react-navigation/native'
import Colors from "../../../../Theme/Colors";

const SearchButton = () => {


     const navigation = useNavigation()


   const onPress = () => 
      {
          navigation.navigate("StatusSearchScreen")
      }
  return (
        <Pressable style={styles.searchView} onPress = {onPress}>
           <Text style={styles.searchText}>Search Hypes</Text>
        </Pressable>
  )
}

export default SearchButton

const styles = StyleSheet.create({

     container : 
     {
         backgroundColor:"gray",
         paddingVertical:"5%"
     },

     searchView:
     {
        borderRadius:20,
        backgroundColor: Colors.hex_e3e8e6,
        marginRight:"10%",
        alignSelf:"flex-end",
        paddingVertical:"1%",
        paddingHorizontal:"6%",
        marginTop:'10%'
     },

     searchText:
     {
        color: colors.gray,
        fontSize: fontSize.font12,
        fontFamily: fontType.NunitoMedium,
        marginBottom:1
     }
})