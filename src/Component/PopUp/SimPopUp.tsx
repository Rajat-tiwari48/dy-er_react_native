import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  Text,
} from 'react-native';
import { colors, fontSize, fontType } from '../../Theme';
import Colors from "../../Theme/Colors";

const SimPopUp = (props: any) => {
  const { visible, onClosed, onSim1Press, onSim2Press } = props;

  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={onClosed}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.simButton]}
              onPress={onSim1Press}>
              <Text style={styles.buttonText}>{'Sim 1'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.simButton]}
              onPress={onSim2Press}>
              <Text style={styles.buttonText}>{'Sim 2'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SimPopUp;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.rgba_0_0_0_05,
  },
  popup: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 10,
    width: '80%',
    padding: 20,
    shadowColor: Colors.hex_000,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  button: {
    padding: 10,
    backgroundColor: colors.baseBlack,
    borderRadius: 20,
    overflow: 'hidden',
    width: '40%',
    alignItems: 'center',
  },
  simButton: {
    marginHorizontal: 5,
  },
  buttonText: {
    color: colors.white,
    fontWeight: '800',
    textAlign: 'center',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font16,
  },
});
