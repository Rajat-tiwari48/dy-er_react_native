// import React from 'react';
// import {View, ScrollView, StyleSheet, Text} from 'react-native';
// import PromoteYourBusiness from '../profileComponents/PromoteYourBusiness';
// import ThisWeekStats from '../profileComponents/ThisWeekStats';
// import Invites from '../profileComponents/Invites';

// import SavedIcon from '../../../../Assets/icn/SavedIcon.svg';
// import ClicksIcon from '../../../../Assets/icn/ClicksIcon.svg';
// import CallIcon from '../../../../Assets/icn/caller.svg';
// import ReachIcon from '../../../../Assets/icn/ReachIcon.svg';

// const PromoteSection = () => {
//   const statsData = [
//     {icon: <ReachIcon width={20} height={20} />, label: 'Reach', value: 256},
//     {icon: <ClicksIcon width={20} height={20} />, label: 'Clicks', value: 1469},
//     {icon: <SavedIcon width={20} height={20} />, label: 'Saved', value: 112},
//     {icon: <CallIcon width={20} height={20} />, label: 'Calls', value: 98},
//   ];

//   return (
//     <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
//       <PromoteYourBusiness
//         initialRadius={101}
//         onRadiusChange={r => console.log('Radius:', r)}
//       />

//       <ThisWeekStats stats={statsData} />

//       <Invites
//         invitesCount={14}
//         neededInvites={6}
//         onInvitePress={() => console.log('Invite pressed')}
//       />

//       <View>
//         <Text style={styles.infoTitle}>Do You Know?</Text>
//         <View style={styles.infoBox}>
//           <Text style={styles.infoText}>
//             You can continue to reach thousands of new customers by leveraging
//             free ads for the next two weeks.{' '}
//           </Text>
//           <Text style={styles.infoText}>
//             Simply have five users download our app within a week by scanning
//             the QR code below. Let's start!
//           </Text>
//         </View>
//       </View>
//     </ScrollView>
//   );
// };

// export default PromoteSection;

// const styles = StyleSheet.create({
//   container: {flex: 1, backgroundColor: Colors.hex_fff, padding: 16},
//   infoBox: {
//     backgroundColor: Colors.hex_f8f8f8,
//     borderRadius: 12,
//     padding: 14,
//     marginBottom: 20,
//     margin: 14,
//   },
//   infoTitle: {
//     fontWeight: '500',
//     color: Colors.hex_7A7A7A,
//     marginBottom: 4,
//     fontFamily: fontType.Manrope,
//     fontSize: fontSize.font16,
//     padding: 5,
//   },
//   infoText: {
//     color: Colors.hex_666666,
//     fontSize: fontSize.font14,
//     fontFamily: fontType.Manrope,
//     fontWeight: '400',
//     paddingLeft: 1,
//   },
// });


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  Platform,
  StyleSheet,
  PermissionsAndroid,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Svg, { Polygon } from 'react-native-svg'; // Ensure react-native-svg is installed

// --- Assets & Components ---
import mainStyle from '../../../../Theme/Styles';
import { showMessage } from '../../../../Utils';
import { updateRadius } from '../../../../Redux/Actions/UserAction';
import { callApi } from '../../../../Utils/ApiConfig';

// --- SVG Icons ---
import ReachIcon from '../../../../Assets/icn/ReachIcon.svg';
import ClickIcon from '../../../../Assets/icn/ClicksIcon.svg';
import SavedIcon from '../../../../Assets/icn/SavedIcon.svg';
import CallIcon from '../../../../Assets/icn/caller.svg';
import QrScanIcon from '../../../../Assets/icn/qr.svg'; 
import InfoIcon from '../../../../Assets/icn/InfoIcon.svg'; 
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const { width } = Dimensions.get('window');

// ✅ 1. Custom Hexagon Marker Component
const HexagonMarker = () => {
  return (
    <View style={styles.markerContainer}>
      <Svg height="24" width="24" viewBox="0 0 24 24">
        <Polygon
          points="12,2 22,7 22,17 12,22 2,17 2,7"
          fill={Colors.hex_333333} // Dark grey/black color from screenshot
        />
      </Svg>
    </View>
  );
};

const Promote = (props: any) => {

  const { localData, editable, onSave, comingFrom } = props;

  const navigation: any = useNavigation();

  const dispatch = useDispatch();

  const userData = useSelector((state: any) => state.user.userData);
  // --- State ---
  const [statsData, setStatsData] = useState({ reach: 0, clicks: 0, saved: 0, calls: 0 });
  const [sliderValue, setSliderValue] = useState<number[]>([userData.businessUser.serviceAreaRadius || 5]);
  const [showUpdateBtn, setShowUpdateBtn] = useState(false); // Controls button visibility
  const [loading, setLoading] = useState(false);

  // --- Fetch Stats ---
  useEffect(() => {
    callApi("getUserInsights", "GET", {})
      .then((response) => {
        if (response.status === "success") {
          setStatsData(response.data);
        }
      })
      .catch((error) => {
        console.log("Error fetching insights:", error);
      });
  }, []);

  // --- Handle Slider Change ---
  const handleSliderChange = (values: number[]) => {
    setSliderValue(values);
    // ✅ Show button only if value changed from initial or user is dragging
    setShowUpdateBtn(true);
  };

  // --- API: Update Radius (Button Press) ---
  const handleUpdateRadius = () => {
    setLoading(true);
    const newRadius = sliderValue[0];
    let body = {
      "serviceAreaRadius": newRadius,
    };

    callApi("updateBusinessUserRadius", "POST", body)
      .then((response) => {
        setLoading(false);
        if (response.status === "success") {
          dispatch(updateRadius(newRadius));
          showMessage("Radius updated successfully");
          setShowUpdateBtn(false); // Hide button after success

          // Persist to Async Storage
          const updatedUserData = {
            ...userData,
            businessUser: {
              ...userData.businessUser,
              serviceAreaRadius: newRadius,
            },
          };
          AsyncStorage.setItem('userData', JSON.stringify(updatedUserData));
        }
      })
      .catch((error) => { 
        setLoading(false);
        console.log(error); 
      });
  };

  // --- Download Logic ---
  const handleInvite = async () => {
      // (Keep your existing permission/download logic here)
      // For demo, navigating as per your previous code:
      navigation.navigate('ShortProfile', { index: "1" });
  };

  return (
    <ScrollView 
      style={[mainStyle.screenContainer, { flex: 1 }]} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom:100, paddingHorizontal: 10 }}
      nestedScrollEnabled={true}
    >
      
      {/* --- Header --- */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Promote Your Business</Text>
        <Text style={styles.freeBadge}>Free</Text>
      </View>

      {/* --- Section 1: Radius Slider --- */}
      <View style={styles.cardContainer}>
        
        {/* Title Row */}
        <View style={styles.sliderHeader}>
           <Text style={styles.cardTitle}>Service Area Radius</Text>
           <Text style={styles.radiusValue}>{sliderValue[0]} KM</Text>
        </View>

        {/* Slider */}
        <View style={styles.sliderWrapper}>
           <MultiSlider
              values={sliderValue}
              sliderLength={width - 80} // Adjust for padding
              onValuesChange={handleSliderChange} // Just update state
              min={5}
              max={100}
              step={1}
              allowOverlap={false}
              snapped
              selectedStyle={{ backgroundColor: Colors.hex_333 }} // Dark track
              unselectedStyle={{ backgroundColor: Colors.hex_e0e0e0 }} // Light track
              trackStyle={{ height: 6, borderRadius: 3 }}
              customMarker={HexagonMarker} // ✅ Hexagon Marker
              markerStyle={{ height: 24, width: 24 }} // Ensure space for marker
           />
        </View>

        {/* Info Text */}
        <View style={styles.infoRow}>
           <InfoIcon width={16} height={16} style={{marginTop: 2}} /> 
           <Text style={styles.infoText}>
             Be Smart: Select actual area of your service so that you do not get unnecessary calls.
           </Text>
        </View>

        {/* ✅ Update Radius Button (Appears on Drag) */}
        {showUpdateBtn && (
          <TouchableOpacity 
            style={styles.updateButton} 
            onPress={handleUpdateRadius}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color={Colors.hex_fff} />
            ) : (
              <Text style={styles.updateButtonText}>Update Radius</Text>
            )}
          </TouchableOpacity>
        )}
      </View>


      {/* --- Section 2: This Week's Stats --- */}
      <Text style={styles.sectionTitle}>This Week's Stats</Text>
      <View style={styles.statsGrid}>
         <View style={styles.statCard}>
            <View style={styles.statHeader}>
               <ReachIcon width={20} height={20} /> 
               <Text style={styles.statNumber}>{statsData.reach}</Text>
            </View>
            <Text style={styles.statLabel}>Reach</Text>
         </View>

         <View style={styles.statCard}>
            <View style={styles.statHeader}>
               <ClickIcon width={20} height={20} />
               <Text style={styles.statNumber}>{statsData.clicks}</Text>
            </View>
            <Text style={styles.statLabel}>Clicks</Text>
         </View>

         <View style={styles.statCard}>
            <View style={styles.statHeader}>
               <SavedIcon width={20} height={20} />
               <Text style={styles.statNumber}>{statsData.saved}</Text>
            </View>
            <Text style={styles.statLabel}>Saved</Text>
         </View>

         <View style={styles.statCard}>
            <View style={styles.statHeader}>
               <CallIcon width={20} height={20} />
               <Text style={styles.statNumber}>{statsData.calls}</Text>
            </View>
            <Text style={styles.statLabel}>Calls</Text>
         </View>
      </View>


      {/* --- Section 3: Invites (QR Code) --- */}
      <Text style={styles.sectionTitle}>Invites</Text>
      <View style={styles.cardContainer}>
         <View style={styles.inviteHeader}>
            <QrScanIcon width={24} height={24} />
            <Text style={styles.inviteCount}>{userData.businessUser.qrCount || 0}</Text>
         </View>
         
         <Text style={styles.inviteTitle}>Invites via QR Code</Text>
         
         <View style={[styles.infoRow, { marginTop: 8 }]}>
            <InfoIcon width={16} height={16} style={{marginTop: 2}} />
            <Text style={styles.infoText}>
               6 more <Text style={{fontWeight:'bold'}}>invites</Text> and you get another <Text style={{fontWeight:'bold'}}>2 weeks</Text> of <Text style={{fontWeight:'bold'}}>free advertisement</Text>
            </Text>
         </View>

         <TouchableOpacity style={styles.inviteButton} onPress={handleInvite}>
            <Text style={styles.inviteButtonText}>Invite</Text>
         </TouchableOpacity>
      </View>

      {/* --- Section 4: Do You Know? --- */}
      <Text style={styles.sectionTitle}>Do You Know?</Text>
      <View style={[styles.cardContainer, { backgroundColor: Colors.hex_f2f2f2 }]}> 
        <Text style={styles.doYouKnowText}>
          You can keep continue to reach thousands of new customers by leveraging free ads for next two weeks. 
          Simply have five users download our app within a week by scanning the QR code below. Let's start!
        </Text>
      </View>

    </ScrollView>
  );
};

export default Promote;

const styles = StyleSheet.create({
  // Marker Style
  markerContainer: {
    height: 24,
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent', 
  },
  
  // Header
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: fontSize.font16,
    color: Colors.hex_7A7A7A,
    fontFamily: fontType.manrope_medium,
  },
  freeBadge: {
    fontSize: fontSize.font16,
    fontWeight: 'bold',
    color: Colors.hex_333,
    fontFamily: fontType.manrope_bold,
  },

  // Cards
  cardContainer: {
    backgroundColor: Colors.hex_f9f9f9, //
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  
  // Slider Section
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: fontSize.font14,
    color: Colors.hex_333,
    fontFamily: fontType.manrope_semibold,
  },
  radiusValue: {
    fontSize: fontSize.font18,
    fontWeight: 'bold',
    color: Colors.hex_333,
    fontFamily: fontType.manrope_bold,
  },
  sliderWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    marginVertical: 5,
  },
  infoRow: {
    flexDirection: 'row',
    marginTop: 5,
    gap: 8,
  },
  infoText: {
    flex: 1,
    fontSize: fontSize.font12,
    color: Colors.hex_666,
    fontFamily: fontType.manrope_regular,
    lineHeight: 18,
  },
  updateButton: {
    backgroundColor: Colors.hex_333,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  updateButtonText: {
    color: Colors.hex_fff,
    fontWeight: '600',
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_semibold,
  },

  // Stats Grid
  sectionTitle: {
    fontSize: fontSize.font16,
    color: Colors.hex_7A7A7A,
    marginBottom: 12,
    fontFamily: fontType.manrope_medium,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    width: '48%', 
    backgroundColor: Colors.hex_f9f9f9,
    borderRadius: 16,
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: fontSize.font18,
    fontWeight: 'bold',
    color: Colors.hex_333,
  },
  statLabel: {
    fontSize: fontSize.font14,
    color: Colors.hex_333,
    fontFamily: fontType.manrope_semibold,
  },

  // Invites
  inviteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  inviteCount: {
    fontSize: fontSize.font18,
    fontWeight: 'bold',
    color: Colors.hex_333,
  },
  inviteTitle: {
    fontSize: fontSize.font14,
    color: Colors.hex_333,
    fontFamily: fontType.manrope_semibold,
  },
  inviteButton: {
    backgroundColor: Colors.hex_333,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  inviteButtonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontWeight: '600',
    fontFamily: fontType.manrope_semibold,
  },

  // Do You Know
  doYouKnowText: {
    fontSize: fontSize.font13,
    color: Colors.hex_666,
    lineHeight: 20,
    fontFamily: fontType.manrope_regular,
  }
});