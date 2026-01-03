import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Keyboard,
  ActivityIndicator,
  Alert,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import styles from './Styles';
import ProfileImage from './ProfileImage';
import {Icons, Images, colors, matrics, url} from '../Theme';
import CustomImage from './CustomImage';
import CustomButton from './CustomButton';
import {useNavigation} from '@react-navigation/native';
import {FlashList} from '@shopify/flash-list';
import socket from '../Utils/socket';
import {showMessage} from '../Utils';
import {useDispatch, useSelector} from 'react-redux';
import {
  addContactToDB,
  checkContactInLocalDBOldFriend,
} from '../LocalDB/ContactDB';
import {FlatList} from 'react-native-gesture-handler';
import Button from './Button';

const SearchResultList2 = (props: any) => {
  const {data, selectedContact, spam,onSelectContact} =
    props;

  // console.log('mydata2', data);
  const navigation: any = useNavigation();
  const [list, setList] = useState(data);
  const userData = useSelector((state: any) => state.user.userData);
  const [isAsked, setIsasked] = useState(false);
  const dispatch = useDispatch();

 const [filterdata,setfilterdata]=useState(data);

 const isContactSelected = (item: any) => {
  const i = selectedContact.findIndex((v: {id: any}, i: any) => {
    return v.id === item.id;
  });

  return i !== -1;
};

// const onPressItem = (item: any, index: any) => {
//    console.log('auishssuwileghuid')
//   if (props.type === 'option') {
   
//     onSelectContact(item, index);
//   } 
// };

 const unBlockUser=(item)=>{

  const filteredData = list.filter(items => items.phoneNumber !== item);

  
setList(filteredData);
  console.log('itemphnnumber==', item.phoneNumber )
  console.log('itemphn==', item)
  // return filteredData;
  setfilterdata(filteredData);

 }





// console.log('selectedContact============',selectedContact)
  const renderItem = ({item, index}: any) => {
    // console.log('render itemm==> ', item);

    return (
     <View style={{width:'80%'}}>
      <CustomButton
        style={styles.resultCard2}
        onPress={() => {
          //  onPressItem(item, index);
        }}>
        <Pressable>
          <ProfileImage
            source={
             Images.dummy1
            }
          />
          
        </Pressable>
        <View style={{justifyContent:'center'}}>
          <Text style={styles.resultUsername}>
            {item.firstName} {item.lastName}
          </Text>
          <Text style={styles.resultUsername}>
            {item.phoneNumber}
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'center'}}>
          <TouchableOpacity onPress={() => {
              unBlockUser(item.phoneNumber, index);
             }} style={styles.resultNextIcon3}>
          {/* <TouchableOpacity  style={styles.resultNextIcon3}> */}
          <CustomImage
            source={
              spam ===1?
               Icons.spam:Icons.blocked
            }
            
            // source={
            //   props.type === 'option'
            //     ? isContactSelected(item)
            //       ? Icons.selectedRadio
            //       : Icons.blocked
            //     : Icons.blocked
            // }
            style={styles.resultNextIcon3}
            tintColor={colors.color6}
          />
          </TouchableOpacity>
        </View>
      </CustomButton>
      </View>
    );
  };


  const separator = () => {
    return <View style={{height: (matrics.screenAverage * 1) / 100}} />;
  };

  const emptyList = () => {
    return (
      <View
        style={{
          height: (matrics.screenAverage * 50) / 100,
          alignItems: 'center',
          justifyContent:'center'
        }}>
        <Text style={styles.noContactMatch}>No Contact Match</Text>
      </View>
    );
  };

  return (
    <FlatList
      data={filterdata}
      extraData={selectedContact}
      keyboardShouldPersistTaps="always"
      renderItem={renderItem}
      ItemSeparatorComponent={separator}
      ListEmptyComponent={emptyList}
    />
  );


};

export default SearchResultList2;
