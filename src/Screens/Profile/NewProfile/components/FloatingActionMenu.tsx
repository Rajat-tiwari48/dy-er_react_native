import React, {useRef, useState} from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  Animated,
  StyleSheet,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import AddIcon from '../../../../Assets/icn/add1.svg';
import Colors from "../../../../Theme/Colors";

interface FloatingActionMenuProps {
  buttons: {icon: any; onPress: () => void}[];
  mainIcon: any;
  color?: string;
  bottomOffset?: number;
}

const FloatingActionMenu: React.FC<FloatingActionMenuProps> = ({
  buttons,
  color = Colors.hex_3D3D3D,
  bottomOffset = 30,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const toggleMenu = () => {
    Animated.spring(animation, {
      toValue: menuOpen ? 0 : 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
    setMenuOpen(!menuOpen);
  };

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return (
    <View style={[styles.container, { bottom: bottomOffset }]}>
      {buttons.map((btn, i) => {
        const translateY = animation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -(wp('17%') * (i + 1))],
        });

        return (
          <Animated.View
            key={i}
            style={[styles.subBtnWrapper, {transform: [{translateY}]}]}>
            <TouchableOpacity
              style={[styles.subButton, {backgroundColor: color}]}
              onPress={btn.onPress}>
              <Image source={btn.icon} style={styles.icon} />
            </TouchableOpacity>
          </Animated.View>
        );
      })}

      <TouchableOpacity
        style={[styles.mainButton, {backgroundColor: color}]}
        onPress={toggleMenu}>
        <Animated.View style={{transform: [{rotate}]}}>
          <AddIcon width={26} height={26} />
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: wp('7%'),
    right: wp('7%'),
    alignItems: 'center',
  },
  subBtnWrapper: {position: 'absolute', bottom: 0, right: 0},
  subButton: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('7%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainButton: {
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: wp('8%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {width: wp('6.5%'), height: wp('6.5%'), tintColor: Colors.hex_ffff},
});

export default FloatingActionMenu;
