import {
  StyleSheet,
  TextInput,
  View,
  Text,
  FlatList,
  Pressable,
  TouchableHighlight,
  TouchableOpacity,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import {CustomButton, CustomImage} from '../../../../Component';
import {Icons, colors, fontSize, fontType, matrics} from '../../../../Theme';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {
  RESET_STATUS_TEXT,
  UPDATE_STATUS_GROUPS,
  UPDATE_STATUS_MEDIA,
  UPLOADING_STATUS,
} from '../StatusRedux/StatusContants';
import Image from '../../../../Component/Image';
import StatusPrivacyModal from './StatusPrivacyModal';
import {showMessage} from '../../../../Utils';
import Colors from "../../../../Theme/Colors";

const StatusTimelineBottom = ({currentIndex, statusType}: any) => {
  const data = useSelector((state: any) => state.StatusReducer.selectedMedia);
  const statusTextData = useSelector(
    (state: any) => state.StatusReducer.statusTextData,
  );

  const [isModalVisible, setModalVisible] = useState(false);
  const groups = useSelector((state: any) => state.deviceData.groups);

  const selectedGroups = useSelector(
    (state: any) => state.StatusReducer.selectedGroups,
  );

  const navigation: any = useNavigation();

  const dispatch = useDispatch();

  function _onChangeText(text: any) {
    let payload = {text: text, index: currentIndex, type: 'description'};
    dispatch({type: UPDATE_STATUS_MEDIA, data: payload});
  }

  function _onUpdateStatus() {
    console.log('status type', statusType);
    console.log('status statusTextData', statusTextData);
    // if(statusType === "text" ){
    //   if( statusTextData.text.length>0){
    //     if (selectedGroups?.length === 0) {
    //       setModalVisible(true);
    //       // navigation.navigate('StatusPrivacyList', {onBack: uploadStatus});
    //     } else {
    //     uploadStatus('true');
    //     }
    //   }else {
    //     showMessage('Write Something to Upload')
    //   }
    // }else{
    //   if (selectedGroups?.length === 0) {
    //     setModalVisible(true);
    //     // navigation.navigate('StatusPrivacyList', {onBack: uploadStatus});
    //   } else {
    //   uploadStatus('true');
    //   }
    // }

    if (selectedGroups?.length === 0) {
      setModalVisible(true);
      // navigation.navigate('StatusPrivacyList', {onBack: uploadStatus});
    } else {
      console.log('status type', statusType);
      console.log('status statusTextData', statusTextData);

      if (statusType === 'text') {
        if (statusTextData.text.length > 0) {
          uploadStatus('true');
        } else {
          showMessage('Write Something to Upload');
        }
      } else {
        uploadStatus('true');
      }
    }
  }

  function UpdateGroup() {
    let dataArray = [...groups];

    dataArray.forEach(dataItem => {
      dataItem.isSelected = false;
    });

    const newSelectedItems = dataArray.filter(item => item.isSelected);

    console.log('newSelectedItems', JSON.stringify(newSelectedItems));

    // Dispatch the action with the new selected items
    dispatch({type: UPDATE_STATUS_GROUPS, data: newSelectedItems});
  }

  const uploadStatus = useCallback((response: any) => {
    if (response === 'true') {
      let payload = {
        type: statusType === 'text' ? 'text' : 'media',
        data: statusType === 'text' ? statusTextData : data,
      };
      dispatch({type: UPLOADING_STATUS, data: payload});
      dispatch({type: RESET_STATUS_TEXT});

      UpdateGroup();
      console.log('check');

      setModalVisible(false);
      const stackLength = navigation.getState().routes.length;

      // Determine the count dynamically
      const count = stackLength >= 2 ? 2 : 1;

      if (stackLength > 0) {
        navigation.pop(count);
      } else {
        console.warn('No screens to go back to');
      }

      // navigation.goBack();
    }
  });

  const renderItem = ({item, index}: any) => {
    return (
      <TouchableOpacity onPress={() => onPress()}>
        <View
          style={[
            styles.itemView2,
            {
              backgroundColor:
                statusType == 'text'
                  ? Colors.rgba_241_236_236_07
                  : Colors.rgba_0_0_0_08,
            },
          ]}>
          <CustomImage
            source={Icons.tick}
            style={[styles.callIcon]}
            tintColor={colors.white}
          />

          <Text style={styles.statusText}>{item.name}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const onPressDelete = () => {
    let payload = {index: currentIndex, type: 'delete'};
    dispatch({type: UPDATE_STATUS_MEDIA, data: payload});
  };

  const renderItemData = ({item, index}: any) => {
    const isSelected = currentIndex === index;
    return (
      <Pressable
        style={[styles.dataItem, isSelected && {borderWidth: 2}]}
        onPress={isSelected ? onPressDelete : undefined}>
        {isSelected && (
          <View style={styles.absoluteView}>
            <CustomImage
              source={Icons.delete_white}
              tintColor="white"
              style={styles.deleteImageStyle}
            />
          </View>
        )}
        <Image source={{uri: item.path}} style={styles.dataItemImage} />
      </Pressable>
    );
  };

  function onPress() {
    setModalVisible(true);
    // navigation.navigate('StatusPrivacyList', {onBack: uploadStatus});
  }

  return (
    <View style={styles.bottomView}>
      {statusType !== 'text' && (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={data}
          renderItem={renderItemData}
          keyExtractor={(item, index) => index.toString()}
          style={{alignSelf: 'center', marginBottom: 20}}
        />
      )}
      {statusType !== 'text' && (
        <View style={{flexDirection: 'row'}}>
          <View style={styles.textInputView}>
            <Pressable onPress={() => navigation.goBack()}>
              <CustomImage
                source={Icons.image}
                style={styles.textInputIcon}
                tintColor="white"
                onPress={() => navigation.goBack()}
              />
            </Pressable>
            <View style={{backgroundColor:Colors.rgba_241_236_236_06,marginLeft:4,height:'55%',width:0.2}}/>
            <TextInput
              style={styles.textInputStyle}
              placeholder="Add a caption..."
              placeholderTextColor={colors.white}
              onChangeText={_onChangeText}
              value={data[currentIndex]?.description}
            />
          </View>
          <Pressable style={styles.itemView} onPress={_onUpdateStatus}>
            <Text style={styles.posttext}>{'Post'}</Text>
          </Pressable>
        </View>
      )}
      <View style={styles.bottomInnerView}>
        <FlatList
          horizontal
          showsVerticalScrollIndicator={false}
          data={selectedGroups}
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
        />
        {statusType == 'text' && (
          <CustomButton style={styles.shareButton} onPress={_onUpdateStatus}>
            <CustomImage
              source={Icons.text_status}
              style={styles.closeButtonStyle}
            />
          </CustomButton>
        )}
      </View>

      <StatusPrivacyModal
        visible={isModalVisible}
        statusType={statusType}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
};

export default StatusTimelineBottom;

const styles = StyleSheet.create({
  shareButton: {
    height: 45,
    width: 45,
    borderRadius: 45 / 2,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    right: 20,
    bottom: 10,
    shadowColor: Colors.hex_000,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 15,
  },
  posttext: {
    color: colors.white,
    alignSelf: 'center',
    alignItems: 'center',
    fontSize: fontSize.font16,
    paddingHorizontal: '5%',
    fontFamily: fontType.NunitoSemiBold,
  },
  itemView: {
    alignContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderRadius: 20,
    height: 50,
    justifyContent: 'center',
    backgroundColor: Colors.rgba_0_0_0_1,
  },
  callIcon: {
    width: (matrics.screenAverage * 3) / 100,
    aspectRatio: 1 / 1,
    marginRight: 7,
  },
  bottomView: {
    position: 'absolute',
    bottom: 0,
    zIndex: 999,
    width: '100%',
  },
  itemView2: {
    paddingHorizontal: 18,
    paddingVertical: 6,
    borderRadius: 25,
    flexDirection: 'row',
    backgroundColor: Colors.rgba_241_236_236_07,
    marginRight: 8,
  },
  textInputStyle: {
    height: '100%',
    paddingHorizontal: '3%',
    fontFamily: fontType.NunitoMedium,
    fontSize: fontSize.font16,
    color: colors.white,
    flex: 1,
    marginLeft:'2%'
  },

  textInputView: {
    height: 50,
    backgroundColor: Colors.rgba_0_0_0_08,
    width: '70%',
    borderRadius: 20,

    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: '4%',
  },

  textInputIcon: {
    height: 20,
    width: 20,
    marginRight: 10,
    marginLeft: 20,
  },

  sendIcon: {
    height: 40,
    width: 40,
  },

  bottomInnerView: {
    paddingVertical: '2%',

    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: '3%',
    marginTop: 5,
    height: 60,
  },

  closeButtonStyle: {
    height: '100%',
    width: '100%',
  },

  statusText: {
    color: colors.white,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoSemiBold,
  },

  dataItem: {
    height: 60,
    width: 60,
    borderColor: 'black',
    marginHorizontal: 2,
    borderRadius: 50,
    borderWidth: 3,
  },

  dataItemImage: {
    height: '100%',
    width: '100%',
    borderRadius: 60,
  },

  deleteImageStyle: {
    height: '40%',
    width: '40%',
  },
  absoluteView: {
    height: '100%',
    width: '100%',
    backgroundColor: 'black',
    borderRadius: 60,
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
