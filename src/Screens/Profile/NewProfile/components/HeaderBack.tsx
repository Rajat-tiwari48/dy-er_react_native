import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons'; // or use Feather if you prefer
import BackIcon from '../../../../Assets/icn/BackIcon.svg';

interface HeaderBackProps {
  title: string;
  backgroundColor?: string;
  color?: string;
  onTitlePress?: () => void; 
}

const HeaderBack: React.FC<HeaderBackProps> = ({
  title,
  backgroundColor,
  color = '#1c1b1bff',
  onTitlePress 
}) => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor }]}>
      <View style={[styles.container, { backgroundColor }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <BackIcon width={22} height={22} fill={color} />
        </TouchableOpacity>

         {/* Title clickable */}
     <TouchableOpacity 
  onPress={onTitlePress} 
  style={{ flex: 1, justifyContent: 'center', height: 20 }}  // height same as backButton
>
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
    backgroundColor: '#f5f5f5',
  },
  titleWrapper: {
  flex: 1,
  justifyContent: 'center', // 🔥 aligns title vertically with icon
},

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 66,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  title: {
    flex: 1,
    textAlign: 'left',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Manrope',
    
  },
});
