import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {CustomImage, InputField, PopupContainer} from '../../Component';
import mainStyle from '../../Theme/Styles';
import {Icons, colors, fontSize, fontType, matrics} from '../../Theme';
import Settingbutton from './Settingbutton';
// import {TouchableOpacity} from 'react-native-gesture-handler';

const DeleteprofilePopup = (props: any) => {
  const navigation = useNavigation();
  // const {isOpen, onClosed, onPress} = props;

  const [selected, setSelected] = useState('user');
  const userData = useSelector((state: any) => state.user.userData);
  // console.log("userData== >",JSON.stringify(userData));

  const selection = (type: any) => {
    console.log(type);

    setSelected(type);
  };
  const [mobileNum, setMobileNum] = useState<string[]>([]);
  const dispatch = useDispatch();
  return (
    <Modal
      visible={props.isOpen}
      onRequestClose={props.onClosed}
      transparent={true}>
      <View style={styles.mainView}>
        <View style={styles.subView}>
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <Text style={[styles.contactName]}>{'Delete Profile'}</Text>
            <TouchableOpacity onPress={() => selection('user')}>
              <View style={styles.box1}>
                <Text style={styles.box1text}>User Profile</Text>

                <CustomImage
                  source={
                    selected === 'user' ? Icons.selectedRadio : Icons.emptyRadio
                    //   Icons.emptyRadio
                  }
                  style={styles.resultNextIcon}
                  tintColor={colors.color6}
                />
              </View>
            </TouchableOpacity>
            {userData.isBusinessUser && (
              <TouchableOpacity onPress={() => selection('businessUser')}>
                <View style={styles.box1}>
                  <Text style={styles.box1text}>Business Profile</Text>

                  <CustomImage
                    source={
                      selected === 'businessUser'
                        ? Icons.selectedRadio
                        : Icons.emptyRadio
                      //   Icons.emptyRadio
                    }
                    style={styles.resultNextIcon}
                    tintColor={colors.color6}
                  />
                </View>
              </TouchableOpacity>
            )}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: '5%',
              }}>
              <Settingbutton
                title="Cancel"
                style={[styles.btn]}
                onPress={() => props.onPress('')}
              />
              <Settingbutton
                title="Delete"
                style={styles.btn}
                onPress={() => props.onPress(selected)}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.baseBlack,
    width: (matrics.screenWidth * 25) / 100,
    height: (matrics.screenWidth * 9) / 100,
    alignItems: 'center',
    marginLeft: '3%',
    marginRight: '3%',
    paddingBottom: '1%',
    justifyContent: 'center',
    alignContent: 'center',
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
    paddingBottom: '10%',
    // marginTop: matrics.screenWidth*50/100
  },
  contactName: {
    color: '#000',
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    textAlign: 'center',
    padding: '5%',
    marginTop: '5%',
    marginBottom: '7%',
  },
  resultNextIcon: {
    height: (matrics.screenAverage * 4) / 100,
    width: (matrics.screenAverage * 4) / 100,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
  },
  box1: {
    flexDirection: 'row',
    // gap: (matrics.screenWidth * 15) / 100,
    justifyContent: 'space-between',
    width: (matrics.screenAverage * 40) / 100,
    marginBottom: (matrics.screenHeight * 3) / 100,
  },
  box1text: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    textAlign: 'left',
    color: colors.baseBlack,
  },
});
export default DeleteprofilePopup;
