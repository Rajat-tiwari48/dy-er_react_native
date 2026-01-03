import React, {useCallback, useRef, useState} from 'react';
import {View, Text, Modal, Pressable, TextInput, TouchableOpacity, Alert} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics, url} from '../Theme';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import styles from './Styles';
import PopupContainer from './PopupContainer';
import {FlashList} from '@shopify/flash-list';
import {useSelector} from 'react-redux';
import ContactItem from './SavedContactListItem';
import {useNavigation} from '@react-navigation/native';
import mainStyle from '../Theme/Styles';
import CustomImage from './CustomImage';
import Button from './Button';

const ContactNotified = (props: any) => {
  const {isOpen, onClosed, onPress,data} = props;
  const searchRef = useRef(null);
  const registeredContacts = useSelector((state: any) => state.deviceData.registeredContacts)
  const [selectedIds, setSelectedIds] = useState<any>([]);

  // 
  
  const keyExtractor = useCallback((item: any) => item._id.toString(), []);
  const navigation: any = useNavigation();

  const listEmptyComponent = () => {
    return <Text style={{flex:1,alignSelf:"center",marginTop:'50%'}}>No Contacts Available</Text>;
  };



  const sendId=()=>{
    onPress(selectedIds)
  }
  const renderItem = ({item, index}: any) => {
    // 
    
    return (
      <TouchableOpacity 
      // onPress={() => handleSelectItem(item.userId)}
        style={{flexDirection:'row',alignItems:'center', 
        marginBottom:'1%'}}>
        <View
          style={[styles.render_item]}>
          <Text style={[mainStyle.username, {marginBottom: 0, fontSize: fontSize.font14,}]}>
            {item.firstName || ''} {item.lastName || ''}
          </Text>
          <Text style={[mainStyle.statusTime,{ fontSize: fontSize.font12,}]}>{item.designation }</Text>
        </View>
        {/* <CustomImage
          source={
            selectedIds.includes(item.userId)
                ? Icons.selectedRadio
                : Icons.emptyRadio }
          style={styles.resultNextIcon2}
          tintColor={colors.color6}
        /> */}
      </TouchableOpacity>
    );
  };

  return (
    <Modal visible={isOpen} onRequestClose={onClosed} transparent={true}>
      <View style={styles.mainView}>
        <View style={styles.subView2}>
          <Text
            onPress={() => onPress}
            style={[
              mainStyle.contactName,
              {alignSelf: 'center', padding: '7%'},
            ]}>
            {'Following Contacts Notified'}
          </Text>
          
          <FlashList
            showsVerticalScrollIndicator={false}
            data={data}
            extraData={selectedIds}
            estimatedItemSize={2000}
            ListEmptyComponent={listEmptyComponent}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            scrollEventThrottle={16}
          />
          
     
        <Button
          title="Done"
          buttonExtStyle={{alignSelf: "center",marginBottom:'10%',marginHorizontal:'9%'}}
          onPress={()=>sendId()}
        />
    
        </View>
      </View>
    </Modal>
  );
};

export default ContactNotified;
