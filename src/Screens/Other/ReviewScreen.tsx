import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
  Alert,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { colors, fontSize, fontType, Icons, matrics } from "../../Theme";
import FastImage from "react-native-fast-image";
import { Gifs } from "../../Theme/Constants";
import axios from "axios";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../Utils/ApiConfig";
import { showMessage } from "../../Utils";
import { useNavigation } from "@react-navigation/native";

const ReviewScreen = ({ route }: any) => {
  const { selectedService, _id } = route.params;

  // console.log("buisnessname",JSON.stringify(selectedService));
  // console.log("_id",_id);
  const navigation: any = useNavigation();

  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [reviewText, setReviewText] = useState("");
  const [IssubmitDone,setSubmitDone]=useState(false)
  const [loading, setLoading] = useState(false);
  const userData = useSelector((state: any) => state.user.userData);

 

  const handleRating = (rating:any) => {
    if (!selectedIssue) {
      setSelectedRating(rating);
    }
  };



  const handleSubmit = async () => {
    if (selectedRating === 0) {
      // Alert.alert("Please select a rating before submitting.");
      showMessage("Please select a rating before submitting.")
      return;
    }

    setLoading(true);

    const requestBody = {
      review: reviewText,
      businessUserId: selectedService.details._id,
      rating: selectedRating,
      trackId: _id,
      status: "accepted",
    };

    console.log("req",JSON.stringify(requestBody));
    
    try {
      const response = await axios.post(BASE_URL+"createRating", requestBody, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'bearer-token': userData?.token,
        },
      });
      console.log("response",JSON.stringify(response));
      
      if (response.status === 200) {
        setSubmitDone(true);
      } else {
        showMessage("Error", response.data.message || "Something went wrong.")
        // Alert.alert("Error", response.data.message || "Something went wrong.");
      }
    } catch (error) {
      showMessage("Error" + "Network error. Please try again.")
      // Alert.alert("Error", "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <SafeAreaView style={{flex:1}}>
      <ScrollView>
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerText}>{!IssubmitDone?"You Recently Avalied":"You Just Rated"}</Text>
        <Text style={styles.serviceName}>{selectedService.details.buisnessname} Services</Text>
        <Text style={styles.serviceInfo}>{selectedService.details.category} </Text>
      </View>

      {/* Review Card */}
   
      <View style={styles.card}>
        {!IssubmitDone? 
      <View style={{ alignItems: "center",}}>
        <View style={{flexDirection:'row',marginRight:'20%',marginTop:'3%'}}>
            <Image
                source={Icons.sigma} // Replace with actual file path
                style={styles.profileImage}
                />
       
        {/* Image & Title */}
       
        <View style={{  marginBottom: 10,marginLeft:'5%'}}>
        <Text style={styles.title}>Now It's Time For</Text>
          <FastImage
              style={styles.reviews_gif}
              source={Gifs.reviews}
              resizeMode={FastImage.resizeMode.contain}
            />
        </View>
        </View>
        {/* Star Rating */}
        <View style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => handleRating(star)}
              disabled={selectedIssue !== null} // Disable if issue is selected
            >
              <Image
                source={
                  star <= selectedRating
                    ? Icons.star_filled // Change path based on your project
                    : Icons.star_outline
                }
                style={[
                  styles.starImage,
                  selectedIssue ? { opacity: 0.4 } : {}, // Grey out if disabled
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* If no rating selected, show issue options */}
        {selectedRating === 0 && (
         
            <Text style={styles.selectText}>
             Rating helps us to find better services for you next time. Also, it help good service providers to scale higher on our app
            </Text>
           
         
        )}

        {/* Show Review Input if a rating is selected */}
        {selectedRating !== 0 && (
          <TextInput
            style={styles.reviewInput}
            placeholder="Write a review here (optional)"
            placeholderTextColor="#A9A9A9"
            value={reviewText}
            onChangeText={setReviewText}
            multiline
          />
        )}

        {/* Submit Button */}
       
        <TouchableOpacity style={styles.submitButton}
        onPress={()=>handleSubmit()}>
          <Text style={styles.submitButtonText}>SUBMIT</Text>
        </TouchableOpacity>
        </View>
       
       :
       <View style={{ alignItems: "center",}}>

     <FastImage
          source={Gifs.thanku} // Replace with actual text image path
          style={styles.thankYouImage}
          resizeMode={FastImage.resizeMode.contain}
        />
        {/* Thank You Text */}
        <Image
          source={Icons.thnkyou} // Replace with actual text image path
          style={styles.thankYouText}
        />

        {/* Close Button */}
        <TouchableOpacity style={[styles.submitButton,{marginTop:'10%'}]}
        onPress={()=> navigation.replace('MasterSearch', {tab: 'master'})}>
          <Text style={styles.submitButtonText}>CLOSE</Text>
        </TouchableOpacity>

       </View> }
      </View>
    </View>
    </ScrollView>
    </SafeAreaView>
  );
};

export default ReviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E1E",
   
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: "10%",
    marginTop: '25%',
  },
  headerText: {
    color: "#D3D3D3",
    fontSize: fontSize.font12,
    fontFamily:fontType.NunitoRegular
  },
  serviceName: {
    fontSize: fontSize.font18,
    fontFamily:fontType.NunitoMedium,   
    color: "white",
    marginTop: 5,
  },
  serviceInfo: {
    fontSize: fontSize.font12,
    fontFamily:fontType.NunitoRegular,
    color: "#D3D3D3",
    marginTop: "3%",
  },
  card: {
    backgroundColor: "white",
    width: "100%",
    padding: 20,
    borderTopLeftRadius: 40,
    borderTopRightRadius:40,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    height:'100%'
  },
  title: {
    fontSize: fontSize.font20,
    fontFamily:fontType.NunitoBold,
    color: "black",
  },
  reviews_gif:{
    marginLeft: '2%',
    width: (matrics.screenAverage * 8) / 100,
    height: (matrics.screenAverage * 8) / 100,
},
  starsContainer: {
    flexDirection: "row",
    marginVertical: "10%",
    marginTop:'12%'
  },
  profileImage: {
    width: 50,
    height: 50,
  },
  starImage: {
     width: (matrics.screenAverage * 6) / 100,
     height: (matrics.screenAverage * 6) / 100,
     marginHorizontal: 10,
  },
  selectText: {
    fontSize: fontSize.font16,
    letterSpacing:1,
    fontFamily:fontType.NunitoRegular,
    color: "#929292",
    marginBottom: "7%",
    marginTop:'10%',
    marginHorizontal:'5%',
    textAlign: "left",
  },
  issuesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  issueButton: {
    backgroundColor: "#E5E5E5",
    paddingHorizontal: "4%",
    paddingVertical: "1.5%",
    marginVertical:'3%',
    borderRadius: 20,
    margin: 5,
  },
  issueText: {
    fontSize: fontSize.font14,
    fontFamily:fontType.NunitoRegular,
    color: "#929292",
  },
  selectedIssueButton: {
    backgroundColor: "black",
  },
  selectedIssueText: {
    color: "white",
  },
  reviewInput: {
    width:(matrics.screenAverage * 55) / 100,
    backgroundColor: "#F3F3F3",
    borderRadius: 10,
    padding: "5%",
    fontSize: fontSize.font14,
    fontFamily:fontType.NunitoRegular,
    color: "black",
    textAlign:'left',
    textAlignVertical:'top',
    height: (matrics.screenAverage * 20) / 100,
    marginVertical: 10,
    
  },
  submitButton: {
    backgroundColor: 'black',
    paddingVertical: '3.5%',
    paddingHorizontal: '7%',
    borderRadius: 15,
    marginHorizontal: '30%',
    alignItems: 'center',
    marginTop:'17%'
  },
  submitButtonText: {
    color: colors.lightWhite,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
  },

  thankYouImage: {
    width:  (matrics.screenAverage * 40) / 100,
    height:  (matrics.screenAverage * 40) / 100,
    resizeMode: "contain",
  },
  thankYouText: {
    width: (matrics.screenAverage * 30) / 100,
    height:  (matrics.screenAverage * 20) / 100,
    resizeMode: "contain",
    marginVertical: 0,
  },
  
});
