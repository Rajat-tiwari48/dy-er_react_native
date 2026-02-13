import React, { useEffect, useState, useRef } from "react";
import { 
  View, 
  TextInput, 
  StyleSheet, 
  BackHandler, 
  Text, 
  TouchableOpacity, 
  Keyboard, 
  Platform, 
  LayoutAnimation, 
  UIManager 
} from "react-native";
import { Icons, colors, matrics } from "../../Theme"; // Assuming these exist in your project
// import CustomButton from "../CustomButton"; // Unused in this snippet
// import CustomImage from "../CustomImage";   // Unused in this snippet

import PlusIcon from '../../Assets/icn/add.svg';      
import SmileyIcon from '../../Assets/icn/emojieIcon.svg';  
import MicIcon from '../../Assets/icn/mic.svg';        
import SendIcon from '../../Assets/icn/SendIcon1.svg';
import LocationIcon from '../../Assets/icn/LocationIcon.svg'; 
import ContactIcon from '../../Assets/icn/contact_recent.svg';
import KeyboardIcon from '../../Assets/icn/add.svg'; // Using add.svg as placeholder for keyboard icon?
import Colors from "../../Theme/Colors";
import { fontSize } from "../../Theme/Fonts";

// Enable LayoutAnimation for Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const InputView = (props: any) => {

  const {
    onShareLocation,
    onShareContact,
    onSendCallNote
  } = props

  const [callnote, setCallnote] = useState("")
  const [isMenuVisible, setMenuVisible] = useState(false);
  const [isEmojiPickerOpen, setEmojiPickerOpen] = useState(false);
  
  // New State: Tracks if input is focused/keyboard is open
  const [isFocused, setIsFocused] = useState(false);

  const inputRef = useRef<TextInput>(null);

  // --- Keyboard Listeners to handle shrinking when keyboard closes ---
  useEffect(() => {
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        // When keyboard closes, bring back the + button
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsFocused(false);
        inputRef.current?.blur(); // Ensure focus is actually lost
      }
    );

    return () => {
      keyboardDidHideListener.remove();
    };
  }, []);

  const onChangeText = (text: string) => {
    setCallnote(text)
  }

  const handleSend = () => {
    if (callnote.trim().length > 0) {
      onSendCallNote(callnote)
      setCallnote("")
      setEmojiPickerOpen(false); 
      // Optional: Close keyboard on send? 
      // Keyboard.dismiss(); 
    }
  }

  const handlePlusPress = () => {
    setMenuVisible(!isMenuVisible);
    setEmojiPickerOpen(false);
  };

  const handleSmileyPress = () => {
    if (isEmojiPickerOpen) {
        // Switch back to Keyboard
        setEmojiPickerOpen(false);
        setTimeout(() => inputRef.current?.focus(), 100); 
    } else {
        // Switch to Emoji Picker
        Keyboard.dismiss();
        setMenuVisible(false);
        setEmojiPickerOpen(true);
        // Note: When switching to Emoji, keyboard hides, so setIsFocused(false) triggers automatically via listener
    }
  };

  const handleInputFocus = () => {
    // Animate the expansion
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    
    setMenuVisible(false);
    setEmojiPickerOpen(false);
    setIsFocused(true); // Hide the plus button
  };

  // Close menus on Back Press (Android)
  useEffect(() => {
    const backAction = () => {
      if (isEmojiPickerOpen || isMenuVisible) {
        setEmojiPickerOpen(false);
        setMenuVisible(false);
        return true; 
      }
      // If focused, back button closes keyboard (handled by system), 
      // listener will reset isFocused state.
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [isEmojiPickerOpen, isMenuVisible]);

  const onLocationClick = () => {
    setMenuVisible(false);
    onShareLocation();
  }

  const onContactClick = () => {
    setMenuVisible(false);
    onShareContact();
  }

  return (
    <View style={styles.mainContainer}>
      
      {/* --- ATTACHMENT POPUP MENU --- */}
      {/* Only render menu if the Plus button is actually visible/active */}
      {isMenuVisible && !isFocused && (
        <View style={styles.attachmentMenu}>
          <TouchableOpacity style={styles.menuItem} onPress={onLocationClick}>
            <View style={styles.menuIconContainer}>
               <LocationIcon width={22} height={22} />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={onContactClick}>
            <View style={styles.menuIconContainer}>
               <ContactIcon width={22} height={22} />
            </View>
          </TouchableOpacity>
          
          <View style={styles.menuArrow} />
        </View>
      )}

      {/* --- INPUT BAR ROW --- */}
      <View style={styles.container}>
        
        {/* 1. Left Plus Button - CONDITIONALLY RENDERED */}
        {!isFocused && (
          <TouchableOpacity 
              style={[styles.plusButton, isMenuVisible && styles.plusButtonActive]} 
              onPress={handlePlusPress}
          >
            <PlusIcon width={24} height={24} color={isMenuVisible ? Colors.hex_fff : Colors.hex_555} /> 
          </TouchableOpacity>
        )}

        {/* 2. Middle Input Container */}
        <View style={styles.inputWrapper}>
          
          {/* Smiley Icon */}
          <TouchableOpacity style={styles.iconButtonLeft} onPress={handleSmileyPress}>
             {isEmojiPickerOpen ? (
                 <KeyboardIcon width={24} height={24} color={Colors.hex_555} />
             ) : (
                 <SmileyIcon width={24} height={24} color={Colors.hex_555} />
             )}
          </TouchableOpacity>

          {/* Text Input */}
          <TextInput
            ref={inputRef}
            placeholder="Message"
            placeholderTextColor={Colors.hex_888}
            style={styles.textInput}
            multiline={true}
            value={callnote}
            onChangeText={onChangeText}
            onFocus={handleInputFocus} 
          />

          {/* Mic Icon */}
          <TouchableOpacity style={styles.iconButtonRight}>
               <MicIcon width={24} height={24} color={Colors.hex_555} />
          </TouchableOpacity>
        </View>

        {/* 3. Right Send Button */}
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <SendIcon width={24} height={24} color={Colors.hex_fff} />
        </TouchableOpacity>

      </View>

      {/* --- EMOJI PICKER AREA --- */}
      {isEmojiPickerOpen && (
        <View style={styles.emojiPickerContainer}>
             <Text style={{color: Colors.hex_888}}>Emoji Picker Component Goes Here</Text>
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
    borderTopColor: Colors.f5,
  },
  
  // --- Attachment Menu Styles ---
  attachmentMenu: {
    position: 'absolute',
    bottom: 80, 
    left: 16,
    backgroundColor: Colors.hex_fff,
    borderRadius: 12,
    padding: 10,
    flexDirection: 'column', 
    elevation: 5,
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 100,
    minWidth: 60,
    alignItems: 'center',
    gap: 15, 
  },
  menuItem: {
    padding: 5,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.hex_f0f0f0,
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
    borderTopColor: Colors.hex_fff, 
  },

  // --- Left Plus Button ---
  plusButton: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.hex_a0a0a0,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 0,
    backgroundColor: Colors.hex_fff,
    // Added margin right to separate from input when visible
    marginRight: 0 
  },
  plusButtonActive: {
      backgroundColor: Colors.hex_363636, 
      borderColor: Colors.hex_363636,
  },

  // --- Middle Input Wrapper ---
  inputWrapper: {
    flex: 1, // This makes it fill available space automatically
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    maxHeight: 120,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: Colors.hex_a0a0a0,
    marginHorizontal: 10,
    paddingHorizontal: 6,
    backgroundColor: Colors.hex_fff
  },
  textInput: {
    flex: 1,
    fontSize: fontSize.font16,
    color: Colors.hex_000,
    paddingVertical: 10,
    paddingHorizontal: 8,
    // Fix: Explicitly check Platform for safe styles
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
    backgroundColor: Colors.hex_363636,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // --- Emoji Picker Area ---
  emojiPickerContainer: {
      height: 300, 
      backgroundColor: Colors.hex_f2f2f2,
      justifyContent: 'center',
      alignItems: 'center',
      borderTopWidth: 1,
      borderTopColor: Colors.hex_ddd
  }
})