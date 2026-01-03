import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {ModalBox} from '../../../../MiniLibs';
import {colors, fontSize, fontType, matrics, url} from '../../../../Theme';
import {CustomImage} from '../../../../Component';
import {formatStatusDate} from '../StatusRedux/StatusUtils';
import mainStyle from '../../../../Theme/Styles';
import { useDispatch, useSelector } from 'react-redux';
import { GET_STATUS_VIEW_COUNT } from '../StatusRedux/StatusContants';
import { checkContactInLocalDBNum, getContactInLocalDBWithNumber } from '../../../../LocalDB/ContactDB';
import { normalizePhoneNumber } from '../../../../Utils';

const StatusCountModal = (props: any) => {
  const {onClose , current , content } = props;
  const myStatusData  = useSelector((state: any) => state.StatusReducer.myStatusData)
  
  const [ loading , setLoading ] = useState(false)
  const [ data , setData ] = useState([])
  const dispatch = useDispatch()

  useEffect(()=>
  {
     dispatch({type : GET_STATUS_VIEW_COUNT , data : { statusId : content[current]._id , index : current } })
  },[])

  useEffect(()=>
  {       
      let arr = myStatusData.stories[current].countList  
      
      console.log("arr",JSON.stringify(arr));
      
      setData(arr)
  },[myStatusData])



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


  const _renderItem = ({item, index}: any) => {
    return (
      <View
        style={[styles.statusCardView, index === 0 ? styles.margin_top : {}]}>
        <View style={styles.statusImageView}>
          <CustomImage
            source={{uri: url.ImageURL + item.profile}}
            style={styles.statusImageWithStatus}
          />
        </View>
        <View style={mainStyle.statusInfoView}>
          <Text style={mainStyle.username}>{getNameforContact(item)}</Text>
          <Text style={mainStyle.statusTime}>{formatStatusDate(item.createdAt)}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ModalBox
        isOpen={true}
        swipeToClose={true}
        animationDuration={300}
        backButtonClose={true}
        backdropPressToClose={true}
        style={styles.modalStyles}
        position={'bottom'}
        onClosed={() => onClose()}>
        <View style={styles.containerStyle}>
          <View style={styles.headerView}>
            <Text style={styles.headerTitle}>Viewed by {data?.length}</Text>
          </View>
          {!loading?
            <FlatList
            showsVerticalScrollIndicator={false}
            data={data}
            keyboardShouldPersistTaps="always"
            keyExtractor={(item, index) => 'key' + index}
            renderItem={_renderItem}/>:
            <View style={styles.loaderView}>
              <ActivityIndicator size = {30} color={colors.baseBlack}/>
            </View>
          }
        </View>
      </ModalBox>
    </View>
  );
};

export default StatusCountModal;

const styles = StyleSheet.create({
  modalStyles: {
    height: '55%',
    width: '100%',
    backgroundColor: 'transparent',
  },

  containerStyle: {
    flex: 1,
    borderTopStartRadius: 25,
    borderTopEndRadius: 25,
    backgroundColor:"white",
  },

  loaderView : 
  {
     flex:1,
     backgroundColor:"red"
  },

  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },

  headerView: {
    height:60,
    borderTopEndRadius:25,
    borderTopStartRadius:25,
    paddingHorizontal:"5%",
    justifyContent:"center",
    borderBottomWidth:0.5,
    borderBottomColor:"lightgray"
  },


  headerTitle : 
  {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    color:colors.baseBlack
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

  statusCardView: {
    flexDirection: 'row',
    marginBottom: '5%',
    marginHorizontal: '5%',
  },

  margin_top: {
    marginTop: '4%',
  },
});
