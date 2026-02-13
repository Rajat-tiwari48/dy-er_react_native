import React, { useEffect, useState } from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView, ActivityIndicator } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

// --- Imports from your project ---
// import HeaderBack from './HeaderBack'; // Ensure path is correct
// import TimelineTab from '../../Component/TimelineTab'; // This component renders the list of chats
import { getProfileTimeline } from '../../../../Redux/Actions/UserAction'; // Your Redux Action
import { url, colors } from '../../../../Theme'; // Your Theme configuration
import HeaderBack from '../components/HeaderBack';
import TimelineTab from '../components/MessageChatComponent';
import Colors from "../../../../Theme/Colors";

const PersonalChatScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  // 1. Get Real Data from Navigation Params
  // 'data' contains { firstName, lastName, profile, userId/ _id, phoneNumber, etc. }
  const { data, comingFrom } = route.params;

  const [isLoading, setIsLoading] = useState(true);

  // 2. Format Real Data for Display
  const displayName = getDisplayName(data);
  
  // 3. Fetch Real Chat History on Mount
  useEffect(() => {
    const fetchChatHistory = async () => {
      try {
        // Use the userId from params to fetch specific timeline/chats
        // Ensure we handle both '_id' (from mongo) and 'userId' keys
        const targetUserId = data.userId || data._id;
        
        if (targetUserId) {
          await dispatch(getProfileTimeline({ userId: targetUserId }));
        }
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching chat history:", error);
        setIsLoading(false);
      }
    };

    fetchChatHistory();
  }, [data._id, data.userId]);


  // Helper to format name correctly from real data object
  function getDisplayName(userData) {
    if (!userData) return "Unknown";
    
    // Check if firstName exists, otherwise fallback to phone
    if (userData.firstName) {
      return `${userData.firstName} ${userData.lastName || ''}`.trim();
    }
    
    // Fallback for unsaved contacts
    return userData.phoneNumber || userData.user_name || "Unknown User";
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.hex_fff} />

      {/* --- COMPONENT 2: CHAT AREA (TimelineTab) --- */}
      <View style={styles.chatContainer}>
        {isLoading ? (
          <View style={styles.loaderContainer}>
             <ActivityIndicator size="large" color={colors.baseBlack} />
          </View>
        ) : (
          <TimelineTab 
            localData={data} 
            comingFrom={comingFrom || "ChatScreen"} 
          />
        )}
      </View>

    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
  },
  chatContainer: {
    flex: 1,
    backgroundColor: Colors.f5, // Slight contrast for chat background
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PersonalChatScreen;