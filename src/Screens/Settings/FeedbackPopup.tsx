import { View, Text, StyleSheet, TextInput } from 'react-native'
import React, { useState } from 'react'
import { CustomImage, PopupContainer } from '../../Component';
import { TouchableOpacity } from 'react-native';
import { Icons, colors, fontSize, matrics } from '../../Theme';
import Settingbutton from './Settingbutton';
import mainStyle from '../../Theme/Styles';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

const FeedbackPopup = (props) => {
    const navigation = useNavigation();
    // const {isOpen, onClosed, onPress} = props;
  
    const [selected, setSelected] = useState('user');
  
    const selection = type => {
      console.log(type);
  
      setSelected(type);
    };
    const [mobileNum, setMobileNum] = useState<string[]>([]);
    const dispatch = useDispatch();
    const[text,setText]=useState();
    return (
      <PopupContainer isOpen={props.isOpen}>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Text
            style={[
              mainStyle.contactName,
              {alignSelf: 'center', padding: '10%',marginBottom:'5%'},
            ]}>
            {'Feedback'}
          </Text>
        <TextInput
        multiline={true}
        numberOfLines={4} 
        onChangeText={setText}
        value={text}
        style={styles.textInput}
        placeholder="Enter your text here..."
      />
  
          <Settingbutton
            title="Submit"
            style={styles.btn}
            onPress={props.onPress}
          />
        </View>
      </PopupContainer>
    );
  };
  
  const styles = StyleSheet.create({
    btn: {
      backgroundColor: '#737373',
      width: (matrics.screenWidth * 40) / 100,
      height: (matrics.screenWidth * 10) / 100,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 55,
      // alignSelf: 'center',
      marginTop: (matrics.screenWidth * 4) / 100,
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
      marginBottom:(matrics.screenHeight*3)/100
    },
    box1text: {
      color: 'black',
  
      alignSelf: 'flex-start',
      fontSize: fontSize.font16,
      fontWeight: 'bold',
    },

    textInput:{
        color:'black',
        borderWidth:1,
        height:'30%',
        width:'70%',
        
    }
  });

export default FeedbackPopup