import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const BusinessSuccessScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.app}>
      <View style={styles.card}>
        <Text style={styles.title}>Congratulations..!</Text>

        <Text style={styles.highlight}>
          Now Sky is the limit for your Business to Shine
        </Text>

        <Text style={styles.text}>
          You are now one click away from customers around you... No matter
          whether you are in their contact list or not.
        </Text>

        <Text style={styles.text}>
          Upload your offers and announcements in your status, and we'll help
          you grow your business with better customer reach than ever.
        </Text>

        <Text style={styles.text}>
          Enjoy collaboration with new customers and get better opportunities in
          your profession.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('MyProfileWithBusiness')}>
          <Text style={styles.buttonText}>Let's go...!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BusinessSuccessScreen;

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: Colors.hex_bfbfbf, // light gray background
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: 350,
    backgroundColor: Colors.hex_fff,
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 20,
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  title: {
    fontSize: fontSize.font16,
    fontWeight: '700',
    color: Colors.hex_3D3D3D,
    textAlign: 'left',
    marginBottom: 12,
  },
  highlight: {
    fontSize: fontSize.font14,
    color: Colors.hex_3D3D3D,
    fontWeight: '500',
    fontFamily: fontType.Manrope,
    textAlign: 'left',
    marginBottom: 14,
  },
  text: {
    fontSize: fontSize.font14,
    fontFamily: fontType.Manrope,
    fontWeight: '400',
    color: Colors.hex_3D3D3D,
    textAlign: 'left',
    lineHeight: 20,
    marginBottom: 10,
  },
  button: {
    backgroundColor: Colors.hex_2B2E1E,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontWeight: '500',
    fontFamily: fontType.Manrope,
  },
});
