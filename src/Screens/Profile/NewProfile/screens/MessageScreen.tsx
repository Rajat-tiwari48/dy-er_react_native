import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Image,
  Pressable,
  Keyboard,
  Platform,
  SafeAreaView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

// --- Imports from your Project Structure ---
// Adjust these paths based on your actual file structure
import HeaderBack from '../components/HeaderBack'; // Or wherever you saved the HeaderBack component
import BriefsComponent from '../components/messageComponent';
import {
  colors,
  fontSize,
  fontType,
  Icons, // Assuming you have search/mic/close icons here
  matrics,
} from '../../../../Theme'; 

const MessagesScreen = () => {
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState('');
  const textInputRef = useRef(null);

  const onChangeText = (text) => {
    setSearchText(text);
  };

  return (
    <View style={styles.mainContainer}>
      
      {/* 1. HEADER COMPONENT */}
      <HeaderBack title="Messages" />

      {/* 2. SEARCH COMPONENT */}
      <View style={styles.searchSection}>
        <Pressable 
          style={styles.searchBar}
          onPress={() => textInputRef.current?.focus()}
        >
          {/* Left Icon (Search) */}
          <Image
            source={Icons.search} // Ensure this exists in your Theme Icons
            style={styles.searchIcon}
            resizeMode="contain"
          />

          {/* Text Input */}
          <TextInput
            ref={textInputRef}
            placeholder="Search Messages"
            placeholderTextColor="#999"
            style={styles.input}
            value={searchText}
            onChangeText={onChangeText}
            returnKeyType="search"
          />

          {/* Right Icon (Mic or Close) */}
          {searchText.length > 0 ? (
            <Pressable onPress={() => { setSearchText(''); Keyboard.dismiss(); }}>
              <Image
                source={Icons.close} // Ensure this exists in your Theme Icons
                style={styles.rightIcon}
                resizeMode="contain"
              />
            </Pressable>
          ) : (
            <Image
              source={Icons.mic} // You might need to add a Mic icon to your Assets/Icons
              style={styles.rightIcon}
              resizeMode="contain"
            />
          )}
        </Pressable>
      </View>

      {/* 3. LIST COMPONENT (BriefsComponent) */}
      {/* This fills the rest of the screen */}
      <View style={styles.listContainer}>
        <BriefsComponent searchText={searchText} />
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  // --- Search Section Styles ---
searchSection: {
  paddingHorizontal: 20,
  paddingTop: 15,    // Keep space above the search bar
  paddingBottom: 0,  // Reduce or remove space below the search bar
  backgroundColor: '#fff',
},
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff', // Or #f9f9f9 if you want a slight contrast
    height: 50,
    borderRadius: 30, // High radius for Pill shape like screenshot
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0', // Light grey border as seen in screenshot
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    // Elevation for Android
    elevation: 2,
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: '#a0a0a0',
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16, // Match fontSize from BriefsComponent/Theme if needed
    color: '#000',
    paddingVertical: 0, // Fix alignment on Android
    height: '100%',
    fontFamily: fontType.NunitoRegular || 'System',
  },
  rightIcon: {
    width: 20,
    height: 20,
    tintColor: '#a0a0a0',
    marginLeft: 10,
  },
  // --- List Container ---
  listContainer: {
    flex: 1,
    // The BriefsComponent contains the FlatList, so we just let it fill the space
  }
});

export default MessagesScreen;