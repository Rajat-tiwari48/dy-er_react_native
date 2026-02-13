import React, {useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Slider from '@react-native-community/slider';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

interface PromoteYourBusinessProps {
  initialRadius?: number;
  onRadiusChange?: (radius: number) => void;
}

const PromoteYourBusiness: React.FC<PromoteYourBusinessProps> = ({
  initialRadius = 50,
  onRadiusChange,
}) => {
  const [radius, setRadius] = useState(initialRadius);

  const handleChange = (value: number) => {
    setRadius(value);
    onRadiusChange?.(value);
  };

  return (
    <View>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Promote Your Business</Text>
        <Text style={styles.freeLabel}>Free</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.radiusRow}>
          <Text style={styles.subText}>Service Area Radius</Text>
          <Text style={styles.radiusValue}>{radius} KM</Text>
        </View>

        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={200}
          step={1}
          minimumTrackTintColor={Colors.hex_000}
          maximumTrackTintColor={Colors.hex_ccc}
          thumbTintColor={Colors.hex_3D3D3D}
          onValueChange={handleChange}
          value={radius}
        />

        <View style={styles.tipRow}>
          <Icon name="information-circle-outline" size={16} color={Colors.hex_555} />
          <Text style={styles.tipText}>
            Be Smart: Select actual area of your service so that you do not get
            unnecessary calls.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default PromoteYourBusiness;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.hex_f8f8f8,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: fontSize.font16,
    fontWeight: '600',
    color: Colors.hex_3D3D3D,
    fontFamily: fontType.Manrope,
  },
  freeLabel: {
    color: Colors.hex_3D3D3D,
    fontWeight: '600',
    fontSize: fontSize.font14,
  },
  radiusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 8,
  },
  subText: {
    color: Colors.hex_3D3D3D,
    fontSize: fontSize.font14,
    fontFamily: fontType.Manrope,
    fontWeight: '500',
  },
  radiusValue: {
    fontWeight: '600',
    color: Colors.hex_3D3D3D,
    fontSize: fontSize.font14,
  },
  slider: {
    width: '100%',
    height: 40,
    borderRadius: 10,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  tipText: {
    fontSize: fontSize.font12,
    color: Colors.hex_777,
    marginLeft: 6,
    flex: 1,
  },
});
