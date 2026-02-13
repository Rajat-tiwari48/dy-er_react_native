import React from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const SuccessScreen = ({ navigation }: any) => {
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
    backgroundColor: Colors.rgba_0_0_0_06,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  card: {
    width: '100%',
    backgroundColor: Colors.hex_fff,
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
    fontFamily: fontType.NunitoBold,
    fontSize: fontSize.font20,
    fontWeight: '700',
    color: Colors.hex_3D3D3D,
    marginTop: 6,
  },

  desc: {
    textAlign: 'center',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font14,
    color: Colors.hex_3D3D3D,
    marginTop: 4,
    marginBottom: 20,
    lineHeight: 18,
    fontWeight: '500',
  },

  btn: {
    width: '100%',
    backgroundColor: Colors.hex_2E2B2D,
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  btnText: {
    fontFamily: fontType.NunitoSemiBold,
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontWeight: '600',
  },
});
