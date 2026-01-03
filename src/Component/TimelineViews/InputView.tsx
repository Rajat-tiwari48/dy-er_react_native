import React, { useEffect, useState } from "react";
import { View, TextInput, StyleSheet, BackHandler } from "react-native"
import { Icons, colors, matrics } from "../../Theme";
import CustomButton from "../CustomButton";
import CustomImage from "../CustomImage";

import PlusIcon from '../../Assets/icn/add.svg';      // The '+' icon
import SmileyIcon from '../../Assets/icn/emojieIcon.svg';  // The Face icon
import MicIcon from '../../Assets/icn/mic.svg';        // The Microphone icon
import SendIcon from '../../Assets/icn/SendIcon1.svg';
import LocationIcon from '../../Assets/icn/LocationIcon.svg'; // New Import
import ContactIcon from '../../Assets/icn/contact_recent.svg';
import KeyboardIcon from '../../Assets/icn/add.svg';
import { Text } from "react-native";
import { TouchableOpacity } from "react-native";
import { Keyboard } from "react-native";

const InputView = (props: any) => {

  const {
    onShareLocation,
    onShareContact,
    onSendCallNote
  } = props

  const [callnote, setCallnote] = useState("")
  const [isMenuVisible, setMenuVisible] = useState(false); // Controls the +/- menu
  const [isEmojiPickerOpen, setEmojiPickerOpen] = useState(false); // Controls Emoji View

  const onChangeText = (text: string) => {
    setCallnote(text)
  }

const handleSend = () => {
    if (callnote.trim().length > 0) {
      onSendCallNote(callnote)
      setCallnote("")
      setEmojiPickerOpen(false); // Close emoji on send
    }
  }
  const handlePlusPress = () => {
    setMenuVisible(!isMenuVisible);
    setEmojiPickerOpen(false); // Close emoji if opening menu
  };
  const handleSmileyPress = () => {
    if (isEmojiPickerOpen) {
        // Switch back to Keyboard
        setEmojiPickerOpen(false);
        // We use a timeout to let the UI update before focusing
        setTimeout(() => inputRef.current?.focus(), 100); 
    } else {
        // Switch to Emoji Picker
        Keyboard.dismiss();
        setMenuVisible(false); // Close menu if open
        setEmojiPickerOpen(true);
    }
  };
  const handleInputFocus = () => {
    setMenuVisible(false);
    setEmojiPickerOpen(false);
  };
// Close menus on Back Press (Android)
  useEffect(() => {
    const backAction = () => {
      if (isEmojiPickerOpen || isMenuVisible) {
        setEmojiPickerOpen(false);
        setMenuVisible(false);
        return true; // Prevent default behavior
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [isEmojiPickerOpen, isMenuVisible]);

  // Handle Location Click
  const onLocationClick = () => {
    setMenuVisible(false);
    onShareLocation();
  }

  // Handle Contact Click
  const onContactClick = () => {
    setMenuVisible(false);
    onShareContact();
  }

  const inputRef = React.useRef<TextInput>(null);

  return (
    <View style={styles.mainContainer}>
      
      {/* --- ATTACHMENT POPUP MENU --- */}
      {isMenuVisible && (
        <View style={styles.attachmentMenu}>
          <TouchableOpacity style={styles.menuItem} onPress={onLocationClick}>
            <View style={styles.menuIconContainer}>
               <LocationIcon width={22} height={22} />
            </View>
            <View style={styles.menuLabel}>
                {/* Optional Text Label if needed */}
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={onContactClick}>
            <View style={styles.menuIconContainer}>
               <ContactIcon width={22} height={22} />
            </View>
          </TouchableOpacity>
          
          {/* Small arrow pointing down to the + button */}
          <View style={styles.menuArrow} />
        </View>
      )}

      {/* --- INPUT BAR ROW --- */}
      <View style={styles.container}>
        
        {/* 1. Left Plus Button (Rotates 45deg if menu open? Optional) */}
        <TouchableOpacity 
            style={[styles.plusButton, isMenuVisible && styles.plusButtonActive]} 
            onPress={handlePlusPress}
        >
          <PlusIcon width={24} height={24} color={isMenuVisible ? "#FFF" : "#555"} /> 
        </TouchableOpacity>

        {/* 2. Middle Input Container */}
        <View style={styles.inputWrapper}>
          
          {/* Smiley Icon */}
          <TouchableOpacity style={styles.iconButtonLeft} onPress={handleSmileyPress}>
              {/* Toggle Icon based on state */}
              {isEmojiPickerOpen ? (
                 <KeyboardIcon width={24} height={24} color="#555" />
              ) : (
                 <SmileyIcon width={24} height={24} color="#555" />
              )}
          </TouchableOpacity>

          {/* Text Input */}
          <TextInput
            ref={inputRef}
            placeholder="Message"
            placeholderTextColor="#888"
            style={styles.textInput}
            multiline={true}
            value={callnote}
            onChangeText={onChangeText}
            onFocus={handleInputFocus} // Close emoji picker when typing
          />

          {/* Mic Icon */}
          <TouchableOpacity style={styles.iconButtonRight}>
               <MicIcon width={24} height={24} color="#555" />
          </TouchableOpacity>
        </View>

        {/* 3. Right Send Button */}
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <SendIcon width={24} height={24} color="#FFF" />
        </TouchableOpacity>

      </View>

      {/* --- EMOJI PICKER AREA --- */}
      {isEmojiPickerOpen && (
        <View style={styles.emojiPickerContainer}>
            {/* TODO: INTEGRATE YOUR EMOJI LIBRARY HERE 
               Example: <EmojiPicker onEmojiSelected={(emoji) => setCallnote(callnote + emoji)} />
            */}
             <Text style={{color: '#888'}}>Emoji Picker Component Goes Here</Text>
        </View>
      )}

    </View>
  )
}

export default InputView

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
  },
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  
  // --- Attachment Menu Styles ---
  attachmentMenu: {
    position: 'absolute',
    bottom: 80, // Adjust based on input height
    left: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'column', // Stack them or 'row' to side-by-side
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 100,
    minWidth: 60,
    alignItems: 'center',
    gap: 15, // Space between icons
  },
  menuItem: {
    padding: 5,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuArrow: {
    position: 'absolute',
    bottom: -10,
    left: 20,
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#fff', // Matches menu background
  },

  // --- Left Plus Button ---
  plusButton: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#A0A0A0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 0,
    backgroundColor: '#fff'
  },
  plusButtonActive: {
      backgroundColor: '#363636', // Darken when active
      borderColor: '#363636',
  },

  // --- Middle Input Wrapper ---
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    maxHeight: 120,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#A0A0A0',
    marginHorizontal: 10,
    paddingHorizontal: 6,
    backgroundColor: '#fff'
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    paddingVertical: 10,
    paddingHorizontal: 8,
    paddingTop: Platform.OS === 'android' ? 10 : 0,
    paddingBottom: Platform.OS === 'android' ? 10 : 0,
  },
  iconButtonLeft: {
    padding: 8,
  },
  iconButtonRight: {
    padding: 8,
  },

  // --- Right Send Button ---
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#363636',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // --- Emoji Picker Area ---
  emojiPickerContainer: {
      height: 300, // Standard keyboard height
      backgroundColor: '#f2f2f2',
      justifyContent: 'center',
      alignItems: 'center',
      borderTopWidth: 1,
      borderTopColor: '#ddd'
  }
})