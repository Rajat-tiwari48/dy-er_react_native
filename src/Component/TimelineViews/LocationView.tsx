import React, { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Platform,
  Text,
  View,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";

import { colors, fontSize, Icons, Images, matrics } from "../../Theme";
import { formatDate } from "../../Utils";
import { callApi } from "../../Utils/ApiConfig";
import { getGlobalTimeline, getProfileTimeline } from "../../Redux/Actions/UserAction";
import LongPressDeleteAlert from "../PopUp/LongPressDeleteAlert";
import Locationicon from '../../Assets/icn/LocationIcon.svg';
import LocationSendIcon from '../../Assets/icn/LocationSendIcon.svg';
import Colors from "../../Theme/Colors";
import { fontType } from "../../Theme/Fonts";

const LocationView = (props: any) => {
  const { type, item } = props;
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const [isdelete, setDelete] = useState(false);
  
  const userData = useSelector((state: any) => state.user.userData);
  const isMyMessage = item.sender === userData?.id;

  // --- Dynamic Colors based on Sender/Receiver ---
  const backgroundColor = isMyMessage ? Colors.pureBlack : Colors.white;
  const textColor = isMyMessage ? Colors.white : Colors.hex_333333;
  const iconTintColor = isMyMessage ? Colors.white : Colors.hex_333333;

  const followDirection = () => {
    const scheme = Platform.select({ ios: 'maps:0,0?q=', android: 'geo:0,0?q=' });
    const latLng = `${item.eventData.latitude},${item.eventData.longitude}`;
    const label = item.eventData.address || "Location";
    const url: any = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    });
    Linking.openURL(url);
  };
  console.log("LocationView item.eventData:", item.eventData.address);
  const getDisplayAddress = () => {
    if (item.eventData.address) return item.eventData.address;
    
    // Optional: Show Lat/Long if address is missing
    if (item.eventData.latitude && item.eventData.longitude) {
       // return `${item.eventData.latitude}, ${item.eventData.longitude}`;
       return "Shared Location"; 
    }
    return "Unknown Location";
  };
  const displayAddress = getDisplayAddress();

  const DeleteItem = () => {
    let body = { timelineId: item._id };
    callApi("deleteTimeline", "POST", body)
      .then((response) => {
        setDelete(false);
        if (type === "private") {
          dispatch(getProfileTimeline({ userId: item.reciever }));
        } else {
          dispatch(getGlobalTimeline({ page: 1 }));
        }
      })
      .catch((error) => console.log("error : ", error));
  };

  const viewDetails = () => {
    navigation.navigate('CompleteProfile', {
      data: item,
      comingFrom: 'savedContact',
      timeline: true
    });
  };

  return (
    <View style={{
      width: '100%',
      alignItems: isMyMessage ? 'flex-end' : 'flex-start',
      marginBottom: 10,
      paddingHorizontal: 12
    }}>
      
      {/* CARD CONTAINER */}
      <TouchableOpacity
        onPress={() => type === "global" ? viewDetails() : undefined}
        onLongPress={() => setDelete(true)}
        activeOpacity={0.9}
        style={[styles.cardContainer, { backgroundColor: backgroundColor }]}
      >
        
        {/* 1. HEADER: Icon + Address */}
        <View style={styles.headerRow}>
          <Locationicon width={16} height={16} style={{ tintColor: iconTintColor, marginRight: 6 }} />
          <Text style={[styles.addressText, { color: textColor }]} numberOfLines={1}>
             {displayAddress}
          </Text>
        </View>

        {/* 2. BODY: Map Image */}
        <View style={styles.mapContainer}>
           <Image
             source={Images.place} 
             style={styles.mapImage}
             resizeMode="cover"
           />
           {/* Center Pin */}
           <View style={styles.pinOverlay}>
              <Image 
                source={Icons.location} 
                style={{width: 30, height: 30, tintColor: Colors.hex_EA4335}} 
                resizeMode="contain"
              />
           </View>
        </View>

        {/* 3. FOOTER: Get Directions Button */}
        <TouchableOpacity 
          style={styles.footerBtn} 
          onPress={followDirection}
        >
       <LocationSendIcon width={16} height={16} style={{tintColor: iconTintColor, marginRight: 6}} />
          <Text style={[styles.directionText, { color: textColor }, {textDecorationLine: 'underline'}]}>Get Directions</Text>
        </TouchableOpacity>

      </TouchableOpacity>

      {/* TIMESTAMP & STATUS */}
      <View style={styles.metaContainer}>
         <Text style={styles.timeText}>
           {formatDate(item.createdAt, 'time')}
         </Text>
         {isMyMessage && (
            <View style={{flexDirection:'row', alignItems:'center', marginLeft: 4}}>
               {/* <Text style={{color: Colors.hex_999, fontSize: fontSize.font10, marginRight: 2}}>·</Text> */}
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
    borderRadius: 16,
    padding: 12,
    width: 260,
    maxWidth: '80%',
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  addressText: {
    fontSize: fontSize.font18,
    fontWeight: '500',
    fontFamily: fontType.Manrope,
    color: Colors.hex_3D3D3D,
    flex: 1,
  },
  mapContainer: {
    height: 120,
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: Colors.hex_f0f0f0,
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  pinOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 15,
  },
  footerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    paddingTop: 4,
  },
  directionText: {
    fontSize: fontSize.font16,
    fontWeight: '600',
    fontFamily: fontType.Manrope,
    color: Colors.hex_3D3D3D
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    justifyContent: 'flex-end',
    width: 260, 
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

export default LocationView;