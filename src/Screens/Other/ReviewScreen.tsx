import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Alert,
  Platform,
} from "react-native";
import { colors, fontSize, fontType, Icons, matrics } from "../../Theme";
import FastImage from "react-native-fast-image";
import { Gifs } from "../../Theme/Constants";
import axios from "axios";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../Utils/ApiConfig";
import { showMessage } from "../../Utils";
import { useNavigation } from "@react-navigation/native";
// Import Image Picker
import ImagePicker from 'react-native-image-crop-picker';
import EmjieIcon from '../../Assets/icn/emojieIcon.svg'
import GalaryIcon from '../../Assets/icn/GalaryIcon.svg'
import Colors from "../../Theme/Colors";


const { width } = Dimensions.get("window");

const ReviewScreen = ({ route }: any) => {
  const { selectedService, _id } = route.params;
  const navigation: any = useNavigation();

  // State
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [IssubmitDone, setSubmitDone] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Photo State (UI Only - Not sent to backend)
  const [photos, setPhotos] = useState<string[]>([]);

  const userData = useSelector((state: any) => state.user.userData);

  // --- Handlers ---

  const handleRating = (rating: number) => {
    setSelectedRating(rating);
  };

  // 📸 OPEN GALLERY FUNCTIONALITY
  const handleAddPhoto = async () => {
    try {
      const images = await ImagePicker.openPicker({
        multiple: true, // Allow selecting multiple photos
        mediaType: 'photo',
        maxFiles: 5, // Limit to 5 if needed
      });

      // Map the result to get paths
      const newPhotos = images.map((img: any) => img.path);
      setPhotos([...photos, ...newPhotos]);
      
    } catch (error: any) {
      if (error.code !== 'E_PICKER_CANCELLED') {
         console.log("Image Picker Error: ", error);
         // Fallback alert if package is missing or permissions denied
         Alert.alert(
            "Gallery Error", 
            "Could not open gallery. Ensure 'react-native-image-crop-picker' is installed and permissions are granted."
         );
      }
    }
  };

  const handleRemovePhoto = (indexToRemove: number) => {
    setPhotos(photos.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async () => {
    if (selectedRating === 0) {
      showMessage("Please select a rating before submitting.");
      return;
    }

    setLoading(true);

    // Only sending text and rating as requested (Backend doesn't handle images)
    const requestBody = {
      review: reviewText,
      businessUserId: selectedService?.details?._id,
      rating: selectedRating,
      trackId: _id,
      status: "accepted",
    };

    try {
      const response = await axios.post(BASE_URL + "createRating", requestBody, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "bearer-token": userData?.token,
        },
      });

      if (response.status === 200) {
        setSubmitDone(true);
      } else {
        showMessage("Error", response.data.message || "Something went wrong.");
      }
    } catch (error) {
      showMessage("Error", "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.overlayContainer}>
        
        {!IssubmitDone ? (
          <View style={styles.card}>
            
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                
                {/* Header */}
                <View style={styles.headerContainer}>
                <Text style={styles.headerLabel}>You last availed services from</Text>
                <Text style={styles.headerBusinessName}>
                    "{selectedService?.details?.category || "Electrician"}"
                </Text>
                </View>

                {/* Rating Section */}
                <Text style={styles.sectionLabel}>Rate this business</Text>
                <View style={styles.starsRow}>
                    {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity
                        key={star}
                        activeOpacity={0.7}
                        onPress={() => handleRating(star)}
                    >
                        <Image
                        source={
                            star <= selectedRating
                            ? Icons.star_filled 
                            : Icons.star_outline
                        }
                        style={styles.starIcon}
                        />
                    </TouchableOpacity>
                    ))}
                </View>

                {/* Helper Text (Manrope 12px style) */}
                <Text style={styles.helperText}>
                    Rating helps us to find better services for you next time. It also helps good service providers to scale higher on our app.
                </Text>

                {/* Review Input Section */}
                <Text style={styles.sectionLabel}>Write a review (optional)</Text>
              <View style={styles.inputContainer}>
    <View style={styles.inputIconContainer}>
        {/* Smile Icon */}
        <EmjieIcon width={24} height={24} />
    </View>
    <TextInput
        style={styles.textInput}
        placeholder="Write your review here..."
        placeholderTextColor={Colors.hex_A9A9A9}
        value={reviewText}
        onChangeText={setReviewText}
        multiline={true} 
        // Optional: Limits growth to 4 lines before scrolling
        // numberOfLines={4} 
    />
</View>

                {/* Photos Section */}
                <Text style={styles.sectionLabel}>Add Photos</Text>
                <View style={styles.photosContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    
                    {/* Render Added Photos */}
                    {photos.map((photoUri, index) => (
                        <View key={index} style={styles.photoItemWrapper}>
                        <FastImage
                            source={{ uri: photoUri }}
                            style={styles.photoImage}
                            resizeMode={FastImage.resizeMode.cover}
                        />
                        <TouchableOpacity
                            style={styles.deleteBadge}
                            onPress={() => handleRemovePhoto(index)}
                        >
                            <Text style={styles.deleteText}>✕</Text> 
                        </TouchableOpacity>
                        </View>
                    ))}

                    {/* Add Photo Button (Triggers Gallery) */}
                    <TouchableOpacity
                        style={styles.addPhotoButton}
                        onPress={handleAddPhoto}
                    >
                        {/* Gallery Icon Placeholder - Replace with your <Icons.Gallery /> */}
                        {/* <Text style={{fontSize: fontSize.font24, color: Colors.hex_cccccc}}>+</Text> */}
                        <GalaryIcon width={24} height={24} />
                    </TouchableOpacity>

                    </ScrollView>
                </View>

            </ScrollView>

            {/* Footer Buttons */}
            <View style={styles.footerButtonsRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.postButton} onPress={handleSubmit}>
                <Text style={styles.postButtonText}>{loading ? "Posting..." : "Post"}</Text>
              </TouchableOpacity>
            </View>

          </View>
  ) : (
 <View style={[styles.card, styles.successCard]}>
  
  {/* Illustration Image */}
  <FastImage
    source={require('../../Assets/Images/thankyou.png')} // Ensure this GIF/Image matches the clipboard illustration
    style={styles.successImage}
    resizeMode={FastImage.resizeMode.contain}
  />

  {/* Title Text */}
  <Text style={styles.successTitle}>Thank You!</Text>

  {/* Subtitle Text */}
  <Text style={styles.successSubtitle}>
    Your feedback has been successfully received!
  </Text>

  {/* Done Button */}
  <TouchableOpacity
    style={styles.doneButton}
    onPress={() => navigation.replace("MasterSearch", { tab: "master" })}
  >
    <Text style={styles.doneButtonText}>Done</Text>
  </TouchableOpacity>

</View>
        )}

      </View>
    </SafeAreaView>
  );
};

export default ReviewScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  overlayContainer: {
    flex: 1,
    backgroundColor: Colors.hex_0000007A, // Opacity background
    justifyContent: "center",
    alignItems: "center",
  },
  
  // --- CARD (342px Width, Padding 16px) ---
  card: {
    width: 342,
    // height: 476, // Height can be auto to fit content, but max set if needed
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    // Gap logic is handled via margins between elements
  },
  scrollContent: {
      paddingBottom: 20
  },
  successCard: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
  },

  // --- Header ---
  headerContainer: {
    marginBottom: 24, // Gap 24
  },
  headerLabel: {
    fontSize: fontSize.font14,
    fontFamily: fontType.Manrope, // Fallback if Manrope not avail
    color: Colors.hex_333,
  },
  headerBusinessName: {
    fontSize: fontSize.font18,
    fontFamily: fontType.Manrope,
    color: Colors.hex_000,
    marginTop: 4,
  },

  // --- Star Section ---
  sectionLabel: {
    fontSize: fontSize.font14,
    fontFamily: fontType.Manrope,
    color: Colors.hex_666,
    marginBottom: 10,
  },
  starsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  starIcon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  
  // --- Helper Text (Manrope 12px/18px) ---
  helperText: {
    fontFamily: fontType.NunitoRegular, // Use Manrope if you have it imported
    fontWeight: '400',
    fontSize: fontSize.font12,
    lineHeight: 18,
    color: Colors.hex_999,
    marginBottom: 24, // Gap 24
  },

  // --- Input (Width 310, Height 94) ---
inputContainer: {
    width: 310,
    minHeight: 48, // Changed from fixed height to minHeight
    flexDirection: "row",
    alignItems: "center", // Keeps icon centered vertically for single line
    borderWidth: 1,
    borderColor: Colors.hex_E5E5E5,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8, // Add vertical padding so text doesn't touch borders when growing
    marginBottom: 24,
  },
  
  inputIconContainer: {
    marginRight: 10,
    height: '100%', // Ensures icon container respects parent height
    justifyContent: 'flex-start', // Aligns icon to top if box gets very tall
    paddingTop: 4, // distinct top alignment for the icon
  },
  textInput: {
    flex: 1,
    fontSize: fontSize.font14,
    fontFamily: fontType.Manrope,
    color: Colors.hex_000,
    padding: 0, 
    textAlignVertical: "top",
  },

  // --- Photos Section ---
  photosContainer: {
    flexDirection: "row",
    marginBottom: 18, // Gap 24
    height: 72, // Enough to hold the 72px items
  },
  photoItemWrapper: {
    width: 83,
    height: 72,
    marginRight: 12,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  deleteBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.rgba_0_0_0_05,
    width: 25,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font10,
  },

  // --- Add Photo Button (Width 40, Height 40, Border 1.5px solid #CCC) ---
  addPhotoButton: {
    width: 83,
    height: 72,
    borderRadius: 8, // Standard radius for small button
    borderWidth: 1.5,
    borderColor: Colors.hex_cccccc, // Specified Grey-80
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },

  // --- Buttons ---
  footerButtonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    borderWidth: 1,
    borderColor: Colors.hex_000,
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: "center",
  },
  cancelButtonText: {
    color: Colors.hex_000,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },
  postButton: {
    flex: 1,
    backgroundColor: Colors.hex_1E1E1E,
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: "center",
  },
  postButtonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },

 successCard: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
    width: 342, // Consistent with other cards
    borderRadius: 16,
    backgroundColor: 'white',
  },
  
  successImage: {
    width: 143, // Adjust based on your actual asset aspect ratio
    height: 186,
    marginBottom: 24,
  },

  successTitle: {
    fontSize: fontSize.font20,
    fontFamily: fontType.manrope_bold,
    color: Colors.hex_3D3D3D,
    marginBottom: 8,
    textAlign: "center",
  },

  successSubtitle: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_regular,
    color: Colors.hex_3D3D3D,
    textAlign: "center",
    marginBottom: 32, // Gap before button
    lineHeight: 20,
    paddingHorizontal: 10,
  },

  doneButton: {
    width: '100%',
    backgroundColor: Colors.hex_2E2D2B, // Dark button color
    paddingVertical: 14,
    borderRadius: 30, // Pill shape
    alignItems: "center",
  },

  doneButtonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },
});