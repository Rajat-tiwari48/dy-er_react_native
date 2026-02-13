import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from "../../../Theme/Colors";
import { fontSize } from "../../../Theme/Fonts";

const DialerScreen = () => {
  const [number, setNumber] = useState('');

  const handlePress = (digit:string) => {
    setNumber(number + digit);
  };

  const handleBackspace = () => {
    setNumber(number.slice(0, -1));
  };

  return (
    <View style={styles.container}>
      {/* Number display */}
      <Text style={styles.numberText}>{number}</Text>

      {/* Dialer buttons */}
      <View style={styles.dialerGrid}>
        {['1','2','3','4','5','6','7','8','9','*','0','#'].map((digit) => (
          <TouchableOpacity
            key={digit}
            style={styles.button}
            onPress={() => handlePress(digit)}
          >
            <Text style={styles.buttonText}>{digit}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Backspace button */}
      <TouchableOpacity onPress={handleBackspace} style={styles.backspaceButton}>
        <Text style={styles.buttonText}>⌫</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  numberText: { fontSize: fontSize.font36, marginBottom: 30 },
  dialerGrid: { flexDirection: 'row', flexWrap: 'wrap', width: 250, justifyContent: 'center' },
  button: {
    width: 70,
    height: 70,
    margin: 5,
    borderRadius: 35,
    backgroundColor: Colors.hex_e0e0e0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: { fontSize: fontSize.font24 },
  backspaceButton: {
    marginTop: 20,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.hex_ff4d4d,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DialerScreen;
