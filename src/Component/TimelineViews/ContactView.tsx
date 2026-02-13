import React, { useState } from 'react';
import {
  Alert,
  Image,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Linking,
  Platform
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

// Custom Imports
import CustomImage from '../CustomImage';
import ProfileImage from '../ProfileImage';
import { colors, Icons, Images, matrics } from '../../Theme';
import { formatDate } from '../../Utils';
import { callApi } from '../../Utils/ApiConfig';
import {
  getGlobalTimeline,
  getProfileTimeline,
} from '../../Redux/Actions/UserAction';
import { getContactInLocalDB } from '../../LocalDB/ContactDB';
import LongPressDeleteAlert from '../PopUp/LongPressDeleteAlert';
import Messageicon from '../../Assets/icn/message2Icon.svg';
import ContactAddIcon from '../../Assets/icn/contactAddIcon.svg';
import Colors from "../../Theme/Colors";
import { fontSize, fontType } from "../../Theme/Fonts";

const ContactView = (props: any) => {
  const {
    item,
    type = 'global', // global || private
  } = props;

  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const [isdelete, setDelete] = useState(false);
  
  const userData = useSelector((state: any) => state.user.userData);
  const isMyMessage = item.sender === userData?.id;

  // Formatting Contact Info
  const contactName = `${item.eventData.firstName || ''} ${item.eventData.lastName || ''}`.trim() || item.eventData.name || "Unknown";
  const contactSubTitle = item.eventData.designation || item.eventData.phoneNumber || "Contact"; 

  // ---------------------------------------------------------
  // 1. HANDLE MESSAGE LOGIC (UPDATED)
  // ---------------------------------------------------------
  const handleMessage = () => {
     const phoneNumber = item.eventData.phoneNumber;

     // A. Check Local DB
     const localContact = getContactInLocalDB(phoneNumber);
     
     // B. Determine if Registered
     // We check:
     // 1. Local DB flag
     // 2. EventData flag
     // 3. Existence of a valid userId in eventData (Strongest indicator)
     const isAppUser = 
        (localContact && localContact.isAlreadyRegistered) || 
        item.eventData.isAlreadyRegistered ||
        (item.eventData.userId && item.eventData.userId !== "");

     console.log("Messaging Debug:", { 
        phone: phoneNumber, 
        isAppUser: isAppUser, 
        hasLocal: !!localContact, 
        hasUserId: !!item.eventData.userId 
     });

     if (isAppUser) {
         // SCENARIO: Registered User -> Navigate to Chat Screen
         // We pass 'timeline: true' which triggers the chat view in SavedContactProfile
         navigation.push('CompleteProfile', {
             data: localContact || item.eventData,
             comingFrom: 'savedContact',
             timeline: true 
         });
     } else {
         // SCENARIO: Not Registered -> Open System SMS
         if(phoneNumber) {
            const url = Platform.select({
                ios: `sms:${phoneNumber}`,
                android: `sms:${phoneNumber}`
            });
            
            Linking.canOpenURL(url).then(supported => {
                if (supported) {
                    Linking.openURL(url);
                } else {
                    Alert.alert("Error", "Unable to open messaging app");
                }
            });
         } else {
            Alert.alert("No phone number available");
         }
     }
  };

  // ---------------------------------------------------------
  // 2. SAVE CONTACT LOGIC
  // ---------------------------------------------------------
  const handleSaveContact = async () => {
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;
    let data = getContactInLocalDB(phoneNumber);

    if (data != undefined) {
      if(data.profileType == 2){
        navigation.navigate('BusinessProfile', {
          data: data,
          comingFrom: 'savedContact',
          keyboard:'',
          timeline:false
        });
      } else {
        navigation.replace('CompleteProfile', {
            data: data,
            comingFrom: 'savedContact',
            timeline:false
          });
       }
    } else {
      let ob = {
        alternateNumber: phoneNumber,
        firstName: item.eventData.firstName || item.eventData.name,
        lastName: item.eventData.lastName || '',
        phoneNumber: phoneNumber,
        isAlreadyRegistered: false,
      };
      navigation.replace('CompleteProfile', {
        data: ob,
        comingFrom: 'savedContact',
        timeline: false,
      });
    }
  };

  const DeleteItem = () => {
    let body = {timelineId: item._id};
    callApi('deleteTimeline', 'POST', body)
      .then(response => {
        setDelete(false);
        if (type === 'private') {
          dispatch(getProfileTimeline({userId: item.reciever})); 
        } else {
          dispatch(getGlobalTimeline({page: 1}));
        }
      })
      .catch(error => console.log('error : ', error));
  };

  return (
    <View style={{
        width: '100%',
        alignItems: isMyMessage ? 'flex-end' : 'flex-start',
        marginBottom: 10,
        paddingHorizontal: 12
    }}>
      
      {/* MAIN CARD CONTAINER */}
      <TouchableOpacity
        activeOpacity={0.9}
        onLongPress={() => setDelete(true)}
        style={styles.cardContainer}
      >
        
        {/* Header: Profile Image & Name */}
        <View style={styles.headerContainer}>
            <View style={styles.imageWrapper}>
                <ProfileImage
                    source={item.eventData?.profileImage ? {uri: item.eventData?.profileImage} : Images.dummy1}
                    profileViewExt={{width: 45, height: 45, borderRadius: 22.5}}
                    profileImageExt={{width: 45, height: 45, borderRadius: 22.5}}
                />
            </View>

            <View style={styles.textContainer}>
                <Text style={styles.nameText} numberOfLines={1}>
                    {contactName}
                </Text>
                <Text style={styles.roleText} numberOfLines={1}>
                    {contactSubTitle}
                </Text>
            </View>
        </View>

        {/* Action Buttons Row */}
        <View style={styles.buttonRow}>
            {/* Button 1: Message */}
            <TouchableOpacity style={styles.actionButton} onPress={handleMessage}>
              <Messageicon width={20} height={20} style={{tintColor: Colors.white, marginRight: 6}} />
                <Text style={[styles.btnText, {textDecorationLine: 'underline'}]}>Message</Text>
            </TouchableOpacity>

            <View style={{width: 10}} />

            {/* Button 2: Save Contact */}
            <TouchableOpacity style={styles.actionButton} onPress={handleSaveContact}>
                {/* <Image 
                    source={Icons.addUser || Icons.user} 
                    style={styles.btnIcon}
                    resizeMode="contain"
                /> */}
                <ContactAddIcon width={20} height={20} style={{tintColor: Colors.white, marginRight: 6}} />
                <Text style={[styles.btnText, {textDecorationLine: 'underline'}]}>Save Contact</Text>
            </TouchableOpacity>
        </View>

      </TouchableOpacity>

      {/* Footer: Timestamp & Status */}
      <View style={styles.metaContainer}>
         <Text style={styles.timeText}>
           {formatDate(item.createdAt, 'time')}
         </Text>
         {isMyMessage && (
            <View style={{flexDirection:'row', alignItems:'center', marginLeft: 4}}>
               <Image
                 source={item.seen ? Icons.doubletick : Icons.tick}
                 style={[styles.statusIcon, { tintColor: item.seen ? colors.blue : Colors.hex_999 }]}
                 resizeMode="contain"
               />
            </View>
         )}
      </View>

      <LongPressDeleteAlert
        visible={isdelete}
        onClosed={() => setDelete(false)}
        onPress={() => DeleteItem()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.hex_f2f2f2, 
    borderRadius: 16,
    padding: 10,
    width: 280, 
    maxWidth: '85%',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15, 
  },
  imageWrapper: {
    // marginRight: 12,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  nameText: {
    fontSize: fontSize.font16,
    fontWeight: '600',
    color: Colors.pureBlack,
    marginBottom: 2,
    fontFamily: fontType.Manrope,
  },
  roleText: {
    fontSize: fontSize.font14,
    color: Colors.hex_666666,
    fontWeight: '400',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1, 
    flexDirection: 'row',
    backgroundColor: Colors.hex_333333, 
    borderRadius: 8,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  btnText: {
    color: Colors.white,
    fontSize: fontSize.font14,
    fontWeight: '400',
    fontFamily: fontType.Manrope, 
  
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    justifyContent: 'flex-end',
    width: 280, 
  },
  timeText: {
    fontSize: fontSize.font11,
    color: Colors.hex_999,
  },
  statusIcon: {
    width: 14,
    height: 14,
    marginLeft: 4,
  }
});

export default ContactView;