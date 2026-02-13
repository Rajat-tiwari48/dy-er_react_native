import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  StyleSheet, 
  TouchableOpacity, 
  StatusBar 
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather'; // Using Feather for clean UI icons
import HeaderBack from '../components/HeaderBack';
import ReminderComponent from '../../../../Component/TimelineViews/ReminderComponent';


import SearchIcon from '../../../../Assets/icn/search.svg';
import MicIcon from '../../../../Assets/icn/mic.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const FollowUpScreen = () => {
  const [searchText, setSearchText] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.hex_fff} />
      
      {/* 1. Header */}
      <HeaderBack
        title="Follow-ups" 
        backgroundColor={Colors.hex_fff}
        onTitlePress={() => console.log('Title Pressed')}
      />

      {/* 2. Search Box */}
      <View style={styles.searchContainerWrapper}>
        <View style={styles.searchBar}>
          <SearchIcon height={20} width={20} color={Colors.hex_888} style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder="Search follow-ups"
            placeholderTextColor={Colors.hex_999}
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity onPress={() => console.log('Mic pressed')}>
            <MicIcon height={20} width={20} color={Colors.hex_888} style={styles.micIcon} />
          </TouchableOpacity>
        </View>
      </View>

      {/* 3. Content - Added explicit flex styling to wrapper */}
      <View style={styles.contentContainer}>
        {/* Ensure ReminderComponent fills this space */}
        <View style={{ flex: 1 }}>
            <ReminderComponent searchText={searchText} />
        </View>
      </View>
      
    </View>
  );
};

export default FollowUpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff, // Main background
  },
  searchContainerWrapper: {
    backgroundColor: Colors.hex_fff,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.hex_fff, // White background for the input itself
    height: 50,
    borderRadius: 16, // High border radius for the "Pill" shape
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0, // Light grey border
    paddingHorizontal: 16,
    // Optional: Add shadow if you want it to pop slightly like the image
    shadowColor: Colors.hex_000,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 10,
  },
  micIcon: {
    marginLeft: 10,
  },
  input: {
    flex: 1,
    fontSize: fontSize.font16,
    color: Colors.hex_333,
    fontFamily: fontType.Manrope, // Matching your Header font
    height: '100%',
  },
  contentContainer: {
    margin: 1,
    flex: 1,

  }
});