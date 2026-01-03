import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Image,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import RatingStars from './RatingStars';

const RateServiceScreen = ({route, navigation}: any) => {
  const {provider, category} = route.params;
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [images, setImages] = useState<string[]>([]);

  // TODO: Replace with actual image picker
  const pickImage = () => {
    setImages(prev => [...prev, 'https://i.ibb.co/J3h1Rdj/mechanic.png']);
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <SafeAreaView style={styles.overlay}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1, justifyContent: 'center'}}>
        <View style={styles.box}>
          <Text style={styles.title}>
            You last availed services from{' '}
            <Text style={styles.bold}>"{provider?.name || category}"</Text>
          </Text>

          <Text style={styles.subTitle}>Rate this business</Text>

          {/* ⭐ Bigger Stars */}
          <RatingStars rating={rating} setRating={setRating} size={40} />

          <Text style={styles.infoText}>
            Rating helps us to find better services for you next time. It also
            helps good service providers to scale higher on our app.
          </Text>

          {/* Review Section */}
          <Text style={styles.label}>Write a review (optional)</Text>

          <View style={styles.reviewInputRow}>
            <Icon name="edit-3" size={18} color="#9E9E9E" />
            <TextInput
              placeholder="Write your review here..."
              placeholderTextColor="#B1B1B1"
              value={review}
              onChangeText={setReview}
              style={styles.reviewBox}
              multiline
            />
          </View>

          {/* Upload Section */}
          <Text style={styles.label}>Add Photos</Text>

          <View style={styles.imageRow}>
            {images.map((img, index) => (
              <View key={index} style={styles.imageContainer}>
                <Image source={{uri: img}} style={styles.uploadedImg} />
                <TouchableOpacity
                  style={styles.removeIcon}
                  onPress={() => removeImage(index)}>
                  <Icon name="x" size={12} color={'#fff'} />
                </TouchableOpacity>
              </View>
            ))}

            {/* Upload Box */}
            <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
              <Icon name="camera" size={20} color="#5A5A5A" />
            </TouchableOpacity>
          </View>

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => navigation.goBack()}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.submitBtn, rating === 0 && {opacity: 0.4}]}
              disabled={rating === 0}
              onPress={() => navigation.navigate('SuccessScreen')}>
              <Text style={styles.submitText}>Post</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RateServiceScreen;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  box: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
  },

  title: {
    fontFamily: 'Manrope',
    fontSize: 15,
    color: '#3D3D3D',
    marginBottom: 6,
  },

  bold: {
    fontFamily: 'Manrope',
    fontWeight: '700',
    fontSize: 15,
  },

  subTitle: {
    fontFamily: 'Manrope',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 12,
  },

  infoText: {
    fontFamily: 'Manrope',
    fontSize: 12,
    color: '#7B7B7B',
    marginTop: 6,
  },

  label: {
    fontFamily: 'Manrope',
    fontSize: 14,
    marginTop: 18,
    fontWeight: '600',
  },

  reviewInputRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 6,
    backgroundColor: '#F7F7F7',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1.3,
    borderColor: '#E3E3E3',
  },

  reviewBox: {
    flex: 1,
    fontFamily: 'Manrope',
    fontSize: 14,
    textAlignVertical: 'top',
    paddingHorizontal: 10,
  },

  uploadBox: {
    width: 60,
    height: 60,
    borderStyle: 'dashed',
    borderWidth: 1.5,
    borderColor: '#C4C4C4',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    flexWrap: 'wrap',
  },

  imageContainer: {
    position: 'relative',
  },

  uploadedImg: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },

  removeIcon: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FF4D4D',
    width: 18,
    height: 18,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 22,
    justifyContent: 'space-between',
  },

  cancelBtn: {
    width: '46%',
    borderWidth: 1,
    borderColor: '#BDBDBD',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },

  cancelText: {
    fontFamily: 'Manrope',
    color: '#5A5A5A',
    fontSize: 14,
  },

  submitBtn: {
    width: '46%',
    backgroundColor: '#2E2B2D',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },

  submitText: {
    color: '#fff',
    fontWeight: '700',
    fontFamily: 'Manrope',
  },
});
