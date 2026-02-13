import { View, Text, TouchableOpacity, StyleSheet, ImageSourcePropType, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import FocusAwareStatusBar from '../../../../Component/FocusAwareStatusBar';
import Icon from 'react-native-vector-icons/Ionicons'; // or use Feather if you prefer
import BackIcon from '../../../../Assets/icn/BackIcon.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

interface HeaderBackProps {
  title: string;
  backgroundColor?: string;
  color?: string;
  onTitlePress?: () => void;
  profileImage?: ImageSourcePropType;
}

const HeaderBack: React.FC<HeaderBackProps> = ({
  title,
  backgroundColor,
  color = Colors.hex_1c1b1bff,
  onTitlePress,
  profileImage
}) => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: backgroundColor || Colors.white }]} edges={['top']}>
      <View style={[styles.container, { backgroundColor: backgroundColor || Colors.white }]}>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <BackIcon width={22} height={22} fill={color} />
        </TouchableOpacity>

        {/* Title & Profile Area */}
        <TouchableOpacity
          onPress={onTitlePress}
          // Disable click if no function passed (optional good practice)
          disabled={!onTitlePress}
          // Changed layout to Row to support Image + Text side-by-side
          style={styles.titleWrapper}
        >
          {/* Conditional Rendering: Only show Image if profileImage is passed */}
          {profileImage && (
            <Image
              source={profileImage}
              style={styles.profilePic}
            // resizeMode="cover"
            />
          )}

          <Text style={[styles.title, { color }]} numberOfLines={1}>
            {title}
          </Text>
        </TouchableOpacity>

        <View style={{ width: 30 }} />
      </View>
    </SafeAreaView>
  );
};

export default HeaderBack;

const styles = StyleSheet.create({
  safe: {
    backgroundColor: Colors.white,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 66,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  titleWrapper: {
    flex: 1,
    flexDirection: 'row', // Align image and text horizontally
    alignItems: 'center',   // Vertically center them
    height: '100%',         // Fill the height of the header
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 14, // Half of width/height to make it circular
    marginRight: 10,  // Spacing between image and text
    // backgroundColor: Colors.hex_f0f0f0, // Fallback color if image loads slowly
    borderWidth: 0.5,
    borderColor: Colors.hex_e0e0e0
  },
  title: {
    flex: 1, // Take remaining space
    textAlign: 'left',
    fontSize: fontSize.font16,
    fontWeight: '700',
    fontFamily: fontType.Manrope,
  },
});
