import {
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  Icons,
  colors,
  fontSize,
  fontType,
  matrics,
  url,
} from '../../../../Theme';
import {useNavigation} from '@react-navigation/native';
import Image from '../../../../Component/Image';
import {useSelector} from 'react-redux';
import mainStyle from '../../../../Theme/Styles';
import {filterStatus, formatStatusDate} from '../StatusRedux/StatusUtils';
import {CustomButton, CustomImage} from '../../../../Component';
import { checkContactInLocalDBNum, getContactInLocalDBWithNumber } from '../../../../LocalDB/ContactDB';
import { normalizePhoneNumber } from '../../../../Utils';
import Colors from "../../../../Theme/Colors";

const StatusSearchScreen = () => {
  const navigation = useNavigation();

  const [value, setValue] = useState('');
  const [data, setData] = useState([]);
  const statusData = useSelector((state: any) => state.StatusReducer.statusData);
  const viewedStatusData = useSelector((state: any) => state.StatusReducer.viewedStatusData);
  const [mainArray , setMainArray ] = useState([])

  const checkAllNumbersInDB = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
    // Only normalize once
    const numbersToCheck = [
        normalizedNumber, 
        `+91${normalizedNumber}`, 
        `0${normalizedNumber}`
    ];

    // Check if any of the numbers exist in the local DB
    for (const number of numbersToCheck) {
        if (checkContactInLocalDBNum(number)) {
            return number;
        }
    }

    return false;
  };

  const getNameforContact = (item: any) => {
    let numbr = checkAllNumbersInDB(item.phoneNumber);

    let data = getContactInLocalDBWithNumber(numbr);

    if (data != undefined) {
        if (data.firstName && data.firstName.length > 0) {
            return data.lastName ? `${data.firstName} ${data.lastName}` : data.firstName;
        }
        return data.phoneNumber;
    } else {
        return item.name === '' || !item.name ? item.phoneNumber : item.name;
    }
};

  useEffect(() => {
    let arr1: any[] = [], arr2: any[] = [];

    // Merging the statusData with names from local DB
    statusData.map((i, n) => {
        i.currentIndex = n;
        i.user_name = getNameforContact(i);  // Replace user_name with full name from local DB
        arr1.push(i);
    });

    // Merging the viewedStatusData with names from local DB
    viewedStatusData.map((i, n) => {
        i.currentIndex = n;
        i.user_name = getNameforContact(i);  // Replace user_name with full name from local DB
        arr2.push(i);
    });

    // Combine the arrays and update the state
    let mainArray = arr1.concat(arr2);
    setData(mainArray);
    setMainArray(mainArray);

    console.log("mainArray", JSON.stringify(mainArray));  // For debugging
}, [statusData, viewedStatusData]);

  const renderItem = ({item, index}: any) => {
    return (
      <Pressable
        style={[styles.statusCardView, index === 0 ? styles.margin_top : {}]}
        onPress={() => onPress(item, index, false)}>
        <View style={styles.statusImageView}>
          <CustomImage
            source={{uri: url.ImageURL + item.user_image}}
            style={styles.statusImageWithStatus} />
        </View>
        <View style={mainStyle.statusInfoView}>
          <Text style={mainStyle.username}>{item.user_name}</Text>
          <Text style={mainStyle.statusTime}>
            {formatStatusDate(item.date)}
          </Text>
        </View>
      </Pressable>
    );
  };

  const onPress = (item: any, index: any, isViewed: any) => 
  {
      navigation.replace('StatusPagerView',{
      currentIndex: item.currentIndex,
      type: 'other',
      isViewed: item.allDownloaded,
      });
  };

  const keyExtractor = useCallback(
    (item, index) => 'key' + item.id + '' + index,
    [],
  );

  const onChangeText = (text: any) => {
    setValue(text);
    const results = filterStatus(mainArray, text);
    setData(results);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchHeader}>
      <CustomButton style={styles.searchView}>
          <TextInput
            placeholder="Search in Hypes"
            placeholderTextColor={colors.baseBlack}
            style={styles.searchInputStyle}
            autoFocus={true}
            value={value}
            onChangeText={onChangeText}
          />
          {value.length > 0 ? (
            <Pressable onPress={() => onChangeText('')}>
              <CustomImage
                source={Icons.close}
                style={styles.searchIcon}
                tintColor={colors.baseBlack}
              />
            </Pressable>
          ) : (
            <CustomImage
              source={Icons.search}
              style={styles.searchIcon}
              tintColor={colors.baseBlack}
            />
          )}
        </CustomButton>
      </View>

      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
      <View style={[styles.container,{marginTop:'5%'}]}>
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          // ListEmptyComponent={ListEmptyComponent}
        />
      </View>
    </SafeAreaView>
  );
};

export default StatusSearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backColor,
  },

  statusCardView: {
    flexDirection: 'row',
    marginBottom: '5%',
    marginHorizontal: '5%',
  },

  margin_top: {
    marginTop: '4%',
  },

  searchHeader: {

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'center',

  },

  backButton: {
    height: 20,
    width: 20,
  },

  closeIcon: {
    height: 25,
    width: 25,
  },

  searchInput: {
    height: '100%',
    flex: 1,
    marginHorizontal: '3%',
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoMedium,
  },

  statusImageView: {
    height: (matrics.screenWidth * 14) / 100,
    width: (matrics.screenWidth * 14) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 0.8) / 100,
  },

  statusImage: {
    height: (matrics.screenWidth * 14) / 100,
    width: (matrics.screenWidth * 14) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
  },

  statusImageWithStatus: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
  },
  searchView: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 30,
    marginTop:'10%',
    marginHorizontal: matrics.screenAverage*4/100,
    paddingHorizontal: matrics.screenAverage*2/100,
    paddingVertical: matrics.screenAverage*2/100,
    backgroundColor: Colors.hex_F5F7F6,

    marginVertical: matrics.screenAverage*1/100
  },
  searchInputStyle: {
    flex: 1,
    paddingVertical: 0,
    paddingLeft:'5%',
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular
  },
  searchIcon: {
    width: matrics.screenAverage*4/100,
    marginRight:'5%',
    aspectRatio: 1/1
  },
});
