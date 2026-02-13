import React from 'react';
import {
  View,
  TextInput,
  FlatList,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import SearchIcon from '../../../../Assets/icn/search.svg'; 
import MicIcon from '../../../../Assets/icn/mic.svg'; 
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import RotatingPlaceholder from '../../../../Component/AnimatedSearchBox';
import ServiceSelectionScreen from '../../../Other/ServiceSelectionScreen';
import Colors from "../../../../Theme/Colors";
import { fontType } from "../../../../Theme/Fonts";

interface ServiceItem {
  name: string;
  image?: string | null;
}

interface ServicesListProps {
  services: ServiceItem[];
}

const ServicesList: React.FC<ServicesListProps> = ({services}) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.services}>
      <Text style={styles.sectionTitle}>Services available around you</Text>

      {/* Main Search Bar - Navigates with empty search text */}
      <TouchableOpacity>
        <RotatingPlaceholder navigation={navigation}/>
        
      </TouchableOpacity>

      {/* Services List - Navigates with specific item name */}
      <FlatList
        horizontal
        data={services}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={({item}) => {
          const imageSource = item.image
            ? typeof item.image === 'string'
              ? {uri: item.image}
              : item.image // Local asset number from require
            : require('../../../../Assets/Images/photo1.png');

          return (
           <TouchableOpacity
  style={styles.serviceItem}
  activeOpacity={0.7}
  onPress={() =>
    // 1. Go to ServiceSelection first to check history
    navigation.navigate('ServiceSelectionScreen', {
      searchText: item.name, // e.g., "Saloon"
    })
  }>
              <Image
                source={imageSource}
                style={styles.serviceImage}
                resizeMode="cover"
              />
              <Text
                style={styles.serviceText}
                numberOfLines={2}
                ellipsizeMode="tail">
                {item.name || 'Unnamed Service'}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default ServicesList;

const styles = StyleSheet.create({
  services: {
    marginBottom: hp('2%'),
    backgroundColor: Colors.f5,
    padding: wp('3%'),
    borderRadius: wp('5%'),
  },
  sectionTitle: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: Colors.hex_292929,
    marginBottom: hp('1.5%'),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp('4%'),
    borderWidth: 1.5,
    borderColor: Colors.hex_E5E5E5,
    marginBottom: hp('1%'),
    paddingHorizontal: wp('3%'),
    height: hp('5.5%'),
  },
  searchInput: {
    flex: 1,
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('2%'),
    fontSize: hp('1.8%'),
    color: Colors.hex_000,
  },
  serviceItem: {
    width: wp('22%'),
    alignItems: 'center',
    marginRight: wp('3%'),
  },
  serviceImage: {
    width: wp('16%'),
    height: wp('16%'),
    borderRadius: wp('8%'),
    marginBottom: hp('0.5%'),
    backgroundColor: Colors.hex_EAEAEA,
  },
  serviceText: {
    fontSize: hp('1.5%'),
    color: Colors.hex_000,
    textAlign: 'center',
    lineHeight: hp('2%'),
    fontFamily: fontType.manrope_regular,
  },
});