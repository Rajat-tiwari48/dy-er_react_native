import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Image,
  Pressable,
  Keyboard,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FocusAwareStatusBar from '../../../../Component/FocusAwareStatusBar';
import { useNavigation } from '@react-navigation/native';

// --- Imports from your Project Structure ---
// Adjust these paths based on your actual file structure
import HeaderBack from '../components/HeaderBack';
import BriefsComponent from '../components/messageComponent';
import SearchBar from '../components/SearchBar';
import {
  fontType,
} from '../../../../Theme';
import Colors from "../../../../Theme/Colors";

const MessagesScreen = () => {
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState('');

  const onChangeText = (text: string) => {
    setSearchText(text);
  };

  return (
    <SafeAreaView style={styles.mainContainer} edges={['bottom']}>
      <FocusAwareStatusBar barStyle="dark-content" backgroundColor={Colors.hex_fff} />

      {/* 1. HEADER COMPONENT */}
      <HeaderBack title="Messages" backgroundColor={Colors.hex_fff} />

      {/* 2. SEARCH COMPONENT */}
      <View style={styles.searchSection}>
        <SearchBar
          value={searchText}
          onChangeText={onChangeText}
          placeholder="Search Messages"
        />
      </View>

      {/* 3. LIST COMPONENT (BriefsComponent) */}
      <View style={styles.listContainer}>
        <BriefsComponent searchText={searchText} />
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 15,
    backgroundColor: Colors.hex_fff,
  },
  listContainer: {
    flex: 1,
  }
});

export default MessagesScreen;