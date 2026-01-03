import React from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Image,
  StyleSheet,
  NativeModules,
  Platform,
} from 'react-native';
import {
  Icons,
  Images,
  colors,
  fontSize,
  fontType,
  matrics,
  url,
} from '../Theme';
import ProfileImage from './ProfileImage';
import {useNavigation} from '@react-navigation/native';
import {
  checkContactInLocalDBNum,
  getContactInLocalDB,
  getContactInLocalDBWithNumber,
} from '../LocalDB/ContactDB';
import {normalizePhoneNumber} from '../Utils';
import CustomImage from './CustomImage';

const Frequent = (props: any) => {
  const {data, status} = props;

  // console.log('data,', status);

  const navigation: any = useNavigation();

  const modifiedData = [...data, {id: 'add-new-item'}];

  const openProfileLongPress = (item: any) => {
    // console.log('item===>long press ', JSON.stringify(item));

    navigation.navigate('CompleteProfile', {
      data: item,
      comingFrom: 'savedContact',
      timeline: false,
    });
  };

  const openProfile = (item: any) => {
    if (Platform.OS === 'android') {
      if (item?.phoneNumber.length > 0)
        NativeModules.DemoClass.MakeACall(item?.phoneNumber, '0');
    }
  };

  const openProfile1 = (item: any) => {
    if (item.isFavourite) {
      navigation.navigate('CompleteProfile', {
        data: item,
        comingFrom: 'savedContact',
        timeline: false,
      });
    } else {
      if (Platform.OS === 'android') {
        if (item?.phoneNumber.length > 0)
          NativeModules.DemoClass.MakeACall(item?.phoneNumber, '0');
      }
    }
  };

  const getTitle = (item: any) => {
    // console.log('item', item);

    if (item.firstName) {
      if (item.firstName.length > 0) {
        if (item.lastName) {
          return item.firstName + ' ' + item.lastName;
        } else {
          return item.firstName;
        }
      } else {
        return item.phoneNumber;
      }
    } else {
      return item.phoneNumber;
    }
  };
  const openFrequent = (item: any) => {
    // console.log('item', item);

  
      let numbr = checkAllNumbersInDB(item.phoneNumber);
      // console.log('numb', numbr);
      // if (!numbr) {
      let data = getContactInLocalDBWithNumber(numbr);
      // console.log('dataaaaaa', data);
      if (data != undefined) {
        navigation.navigate('CompleteProfile', {
          data: data,
          comingFrom: 'savedContact',
          timeline: false,
        });
      }
   
  };


  const checkAllNumbersInDB = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
    // console.log('nor num', normalizedNumber);

    if (checkContactInLocalDBNum(normalizedNumber)) {
      // console.log("nor1",normalizedNumber);
      
      return normalizedNumber;
    }
    if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
      // console.log("nor2 +91",normalizedNumber);
      return `+91${normalizedNumber}`;
    }
    if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
      // console.log("nor3 0",normalizedNumber);
      return `0${normalizedNumber}`;
      
    }

    return false;
  };

  const renderItem = ({item, index}: any) => {

    if (!item.firstName || item.firstName.trim() === '') {
      return null; // Skip rendering the item if it doesn't have a name
    }

    
    if (item.id === 'add-new-item') {
      return <AddFavIcon />;
    }
    
    return (
      <Pressable
        style={styles.favItemContainer}
        onLongPress={() => {
          status ? openFrequent(item) : openProfileLongPress(item);
        }}
        onPress={() => openProfile(item)}>
        <ProfileImage
          source={
            item.profile ? {uri: url.ImageURL + item.profile} : Images.dummy1
          }
          isStatus={item.isStatus}
        />
        <Text style={styles.favName} numberOfLines={2}>{getTitle(item)}</Text>
      </Pressable>
    );
  };

  const saperator = () => {
    return <View style={{width: (matrics.screenWidth * 2) / 100}} />;
  };

  const AddFavIcon = () => {
    return (
      // <Pressable
      //   onPress={() => {
      //     navigation.navigate('FavList');
      //   }}>
      //   <CustomImage source={Icons.addicon} style={styles.profileImage} />
      //   <Text style={styles.favName}>{'Add New'}</Text>
      // </Pressable>


          <Pressable
          style={styles.favItemContainer}

          onPress={() =>  navigation.navigate('FavList')}>
          <ProfileImage
            source={
              Icons.addicon
            }
            
          />
          <Text style={styles.favName}>{'Add New'}</Text>
          </Pressable>

    );
  };

  return (
    <>
      {!status ? (
        <View
          style={[
            styles.contentView,
            {height: (matrics.screenWidth * 34) / 100},
          ]}>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            data={modifiedData}
            bounces={false}
            style={{marginHorizontal:"2%"}}
            ListHeaderComponent={saperator}
            ListFooterComponent={saperator}
            renderItem={renderItem}
            overScrollMode="never" // Android-specific
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      ) : (
        <View
          style={[
            styles.contentView,
            {height: (matrics.screenWidth * 34) / 100},
          ]}>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            data={data}
            style={{marginHorizontal:"4%"}}
            ListHeaderComponent={saperator}
            overScrollMode="never" // Android-specific
            ListFooterComponent={saperator}
            renderItem={renderItem}
            bounces={false}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      )}
    </>
  );
};

export default Frequent;

const styles = StyleSheet.create({
  contentView: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
    marginBottom: (matrics.screenWidth * 8) / 100,
    borderWidth:0.5,
    borderColor:colors.lightGray,
  },
  favItemContainer: {
    alignItems: 'center',
    marginVertical: (matrics.screenWidth * 3) / 100,
    marginHorizontal: (matrics.screenWidth * 1) / 100,
    width: (matrics.screenWidth * 20) / 100,
  
  },
  favName: {
    color: colors.pureBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
    marginVertical: (matrics.screenWidth * 1) / 100,
    textAlign: 'center',
  },
  profileImageView: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 0.8) / 100,
    marginVertical: (matrics.screenWidth * 2.5) / 100,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
  },
  profileImage: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
    marginTop: (matrics.screenWidth * 10) / 100,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
  },
  profileImageWithStatus: {
    height: (matrics.screenWidth * 10) / 100,
    width: (matrics.screenWidth * 10) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
  },
});