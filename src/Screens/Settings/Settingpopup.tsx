import {View, Text, StyleSheet, FlatList, TextInput, Modal, Alert} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {InputField, PopupContainer} from '../../Component';
import mainStyle from '../../Theme/Styles';
import {colors, fontSize, fontType, matrics} from '../../Theme';

import {useDispatch, useSelector} from 'react-redux';
import Settingbutton from './Settingbutton';
import {useNavigation} from '@react-navigation/native';
import {updateGroupNames} from '../../Redux/Actions/DeviceDataAction';
import { showMessage } from '../../Utils';

const Settingpopup = (props: any) => {
  const dispatch = useDispatch();

  const [dataArray, setGroups] = useState<any>(
    JSON.parse(JSON.stringify(props.groups)),
  );
  const [error,setError]=useState(false)

  useEffect(() => {
    if (props.isOpen) {
      setGroups(JSON.parse(JSON.stringify(props.groups)));
    }
  }, [props.groups, props.isOpen]);

  const _onChangeText = (text: string, item: any, index: number) => {
    setError(false)
    const find_index = dataArray.findIndex((v: any, i: any) => {
      return v.id === item.id;
    });
    if (find_index !== -1) {
      let arr = [...dataArray];
      arr[find_index].name = text;
      setGroups(arr);
    }
  };

  // const onSave = (isCanceled: boolean) => {
  //   props.onPress(dataArray, isCanceled);
  // };

  const onSave = (isCanceled: boolean) => {
    // Check if any input field is blank before proceeding
    if(!isCanceled){
      const isAnyBlank = dataArray.some((item: any) => item.name.trim() === '');

      if (isAnyBlank) {
        // Alert.alert('Validation', 'Please fill in all fields before submitting.');
        // showMessage("Please fill all group")
        setError(true)
        return;
      }
  
      // If all fields are filled, call the onPress function passed as a prop
      props.onPress(dataArray, isCanceled);
    }else{
  
      // If all fields are filled, call the onPress function passed as a prop
      props.onPress(dataArray, isCanceled);
    }
   
  };

  const _renderInputs = ({item, index}: any) => {
    return (
      <View style={styles.inputView}>
        <Text style={styles.box1text}>Group {index + 1}</Text>
        <TextInput
          style={styles.inputStyle}
          maxLength={20}
          value={item.name}
          onChangeText={(text: string) => _onChangeText(text, item, index)}
        />
      </View>
    );
  };

  return (

    <Modal
    visible={props.isOpen}
    onRequestClose={props.onClosed}
    transparent={true}
  >
    <View style={styles.mainView}>
      <View style={styles.subView}>
      <Text
        style={[styles.contactName]}>
        {'Rename Groups'}
      </Text>
      <View style={styles.listView}>
        <FlatList
          data={dataArray.slice(4, 8)}
          keyboardShouldPersistTaps="always"
          renderItem={_renderInputs}
        />
      </View>
      {error && 
      <Text style={styles.errorMsg}>Enter all group names </Text>
    }
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          marginTop: '5%',
        }}>
       
        <Settingbutton
          title="Cancel"
          style={[styles.btn]}
          onPress={() => onSave(true)}
        />
         <Settingbutton
          title="Submit"
          style={styles.btn}
          onPress={() => onSave(false)}
        />
      </View>
      </View>
    </View>
  </Modal>

  );
};

const styles = StyleSheet.create({
  btn: {
    backgroundColor:colors.baseBlack,
    width: (matrics.screenWidth * 25) / 100,
    height: (matrics.screenWidth * 9) / 100,
    alignItems: 'center',
    marginLeft: '3%',
    marginRight: '3%',
    paddingBottom:'1%',
    justifyContent: 'center',
    alignContent:'center',
    borderRadius: 55,
    alignSelf: 'center',
  },

  mainView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.inputBgOpacity,
  },
  subView: {
    backgroundColor: colors.white,
    width: (matrics.screenWidth * 75) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    paddingBottom:'10%'
    // marginTop: matrics.screenWidth*50/100
  },
  contactName: {
    color:"#000",
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    textAlign: 'center',
    padding: '5%',
    marginTop:'5%'
  },

  box1: {
    flexDirection: 'row',
    gap: (matrics.screenWidth * 5) / 100,
  },

  box1text: {
    color: 'black',
    alignSelf: 'center',
    fontSize: fontSize.font14,
    fontWeight: 'bold',
    marginLeft:'5%'
  },
  errorMsg: {
    color: 'red',
    alignSelf: 'center',
    fontSize: fontSize.font14,
    fontWeight: 'bold',
    marginLeft:'5%'
  },

  inputView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: '5%',
  },

  inputStyle: {
    width: matrics.screenWidth * 0.4,
    backgroundColor: colors.inputBg,
    borderRadius: 25,
    height:(matrics.screenWidth * 10) / 100,
    paddingLeft: 20,
    marginRight:'7%',
    fontSize: fontSize.font15,
    color: colors.gray,
    fontFamily: fontType.NunitoRegular,
  },

  listView: {
    paddingTop: '5%',
  },
});

export default Settingpopup;
