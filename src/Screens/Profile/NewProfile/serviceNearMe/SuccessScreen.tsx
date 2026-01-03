import React from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const SuccessScreen = ({navigation}: any) => {
  return (
    <SafeAreaView style={styles.overlay}>
      <View style={styles.card}>
        {/* Illustration */}
        <Image
          source={require('../../../../Assets/Images/thankyou.png')}
          style={styles.image}
        />

        {/* Text */}
        <Text style={styles.title}>Thank You!</Text>
        <Text style={styles.desc}>
          Your feedback has been successfully received!
        </Text>

        {/* Done Button */}
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Home')}>
          <Text style={styles.btnText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SuccessScreen;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
  },

  image: {
    width: 240,
    height: 240,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  title: {
    fontFamily: 'Manrope',
    fontSize: 20,
    fontWeight: '700',
    color: '#3D3D3D',
    marginTop: 6,
  },

  desc: {
    textAlign: 'center',
    fontFamily: 'Manrope',
    fontSize: 14,
    color: '#3D3D3D',
    marginTop: 4,
    marginBottom: 20,
    lineHeight: 18,
    fontWeight: '500',
  },

  btn: {
    width: '100%',
    backgroundColor: '#2E2B2D',
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  btnText: {
    fontFamily: 'Manrope',
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
