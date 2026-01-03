import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Icons, colors, fontSize, fontType, matrics } from '../../../Theme';
import { useNavigation } from '@react-navigation/native';
import Image from '../../../Component/Image';
const SearchContainer = React.memo(() => {

  // 

  const navigation:any = useNavigation()

  const onPressSearch = () => {
    navigation.navigate('MasterSearch')
  }

  return (
    <View style={styles.searchContainer}>
      <Pressable
        style={styles.searchView}
        onPress={onPressSearch}>
        <Text style={styles.searchText}>Search Contacts</Text>
        <Image
          source={Icons.search}
          style={styles.searchIcon}
          tintColor={colors.lightBlack}
          type="1"/>
      </Pressable>
    </View>
  )
});

export default SearchContainer

const styles = StyleSheet.create({

  searchContainer: {
    paddingHorizontal: matrics.screenWidth * 10 / 100,

  },
  searchView: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    backgroundColor: colors.white,
    borderRadius: matrics.screenWidth * 10 / 100,
    paddingVertical: matrics.screenWidth * 1 / 100,
    paddingHorizontal: matrics.screenWidth * 3 / 100,
  },
  searchText: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
  },
  searchIcon: {
    width: matrics.screenWidth * 3 / 100,
    aspectRatio: 1 / 1,
    marginLeft: matrics.screenWidth * 1 / 100
  },
})