import React, { useState } from 'react';
import {ModalBox} from '../MiniLibs';
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics} from '../Theme';
import {countryCodes} from '../Utils';
import CustomImage from './CustomImage';
import PopupContainer from './PopupContainer';

const BottomSheet = (props: any) => {
  const {
    onSelect,
    isOpen,
    data,
    onClosed,
    showSearchBar= true
  } = props;

  const [listData, setListData] = useState(data)

  const renderItem = ({item, index}: any) => {
    return (
      <Pressable style={styles.countryView} onPress={() => {onSelect(item), setListData(data)}}>
        <Text style={styles.countryName}>
          {item.name} <Text style={styles.dialCode}>{item.dial_code}</Text>
        </Text>
        <CustomImage source={Icons.rightArrowGray} style={styles.rightArrow} />
      </Pressable>
    );
  };

  const saperator = () => {
    return <View style={{height: (matrics.screenWidth * 3) / 100}} />;
  };

  const debounce = (func: { (param: any): void; apply?: any; }, delay: number) => {
    let timeoutId: string | number | NodeJS.Timeout | undefined;
    return (...args: any) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        func.apply(this, args);
      }, delay);
    };
  };
  
  const onSearch=(param : any)=>{
    let filteredData = data.filter((item: any)=> item.name?.toLowerCase().includes(param?.toLowerCase()))
    setListData(filteredData)
  }
  
  const debouncedSearch = debounce(onSearch, 500);

  return (
    <PopupContainer isOpen={isOpen} onClosed={()=>{onClosed(), setListData(data)}}>
          {/* Search bar */}
          {showSearchBar && (
            <View style={styles.searchView}>
              <CustomImage
                source={Icons.search}
                style={styles.searchIcon}
                tintColor={colors.placeholder}
              />
              <TextInput
                placeholder="Search"
                placeholderTextColor={colors.placeholder}
                style={styles.searchInput}
                onChangeText={debouncedSearch}
              />
            </View>
          )}

          <FlatList
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            data={listData}
            ListHeaderComponent={saperator}
            renderItem={renderItem}
            // getItemLayout={(data, index) => (
            //   {length: matrics.screenWidth*11/100, offset: matrics.screenWidth*11/100 * index, index}
            // )}
            keyExtractor={(item, index) => index.toString()}
          />
          </PopupContainer>
  );
};

export default BottomSheet;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.inputBgOpacity,
  },
  subView: {
    backgroundColor: colors.white,
    width: (matrics.screenWidth * 75) / 100,
    height: (matrics.screenHeight * 48) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    // marginTop: matrics.screenWidth*50/100
  },
  searchView: {
    flexDirection: 'row',
    backgroundColor: colors.inputBg,
    borderRadius: (matrics.screenWidth * 4) / 100,
    marginHorizontal: (matrics.screenWidth * 5) / 100,
    paddingHorizontal: (matrics.screenWidth * 3) / 100,
    marginTop: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
  },
  searchIcon: {
    width: (matrics.screenWidth * 4) / 100,
    aspectRatio: 1 / 1,
  },
  searchInput: {
    flex: 1,
    color: colors.baseBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    height: (matrics.screenWidth * 10) / 100,
    marginLeft: (matrics.screenWidth * 2) / 100,
  },
  countryView: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: (matrics.screenWidth * 3) / 100,
    marginHorizontal: (matrics.screenWidth * 6) / 100,
  },
  countryName: {
    flex: 1,
    color: colors.dimBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    marginLeft: (matrics.screenWidth * 3) / 100,
  },
  dialCode: {
    color: colors.gray,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    marginLeft: (matrics.screenWidth * 5) / 100,
  },
  rightArrow: {
    width: (matrics.screenWidth * 4) / 100,
    aspectRatio: 1 / 1,
    marginLeft: (matrics.screenWidth * 1.5) / 100,
  },
  closeBtn: {
    height: (matrics.screenWidth * 10) / 100,
    alignSelf: 'flex-end',
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: 45,
    // backgroundColor: "red",
    // width: matrics.screenWidth*90/100,
    // borderRadius: matrics.screenWidth*5/100,
    // marginBottom: 5
  },
  closeText: {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    color: colors.baseBlack,
    marginHorizontal: (matrics.screenWidth * 2) / 100,
  },
});
