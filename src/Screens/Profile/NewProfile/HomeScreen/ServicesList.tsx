import React from 'react';
import {
  View,
  TextInput,
  FlatList,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import MicIcon from '../../../../Assets/icn/mic.svg'; // Check your path
import {useNavigation} from '@react-navigation/native';
import SearchIcon from '../../../../Assets/icn/search.svg'; // Check your path
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

// You can remove searchText props if this component doesn't need to control state anymore
// since the actual searching happens on the next screen.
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

      {/* 🔍 Search Bar - Acts as a button to navigate */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => navigation.navigate('ServiceSelectionScreen')}
        style={styles.searchContainer}>
        <SearchIcon width={13.33} height={16.67} />
        
        {/* editable={false} ensures the keyboard doesn't open here; 
            pointerEvents="none" ensures the touch goes to the TouchableOpacity */}
        <View style={{flex: 1}} pointerEvents="none">
          <TextInput
            style={styles.searchInput}
            placeholder="Search services"
            placeholderTextColor="#A3A3A3"
            editable={false} 
            selectTextOnFocus={false}
          />
        </View>
        <MicIcon width={18.33} height={18.33} />
      </TouchableOpacity>

      {/* 🧾 Services List */}
      <FlatList
        horizontal
        data={services}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={({item}) => {
          const imageSource = item.image
            ? {uri: item.image}
            : require('../../../../Assets/Images/photo1.png'); // ✅ Dummy fallback

          return (
            <TouchableOpacity
              style={styles.serviceItem}
              activeOpacity={0.7}
              onPress={() =>
                // Navigate to the screen and pass the service name
                navigation.navigate('ServiceSelectionScreen', {
                  searchText: item.name, 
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
    backgroundColor: '#F5F5F5',
    padding: wp('3%'),
    borderRadius: wp('5%'),
  },
  sectionTitle: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#292929',
    marginBottom: hp('1.5%'),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: wp('4%'),
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    marginBottom: hp('1%'),
    paddingHorizontal: wp('3%'),
    height: hp('5.5%'), // Fixed height for better touch area
  },
  searchInput: {
    flex: 1,
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('2%'),
    fontSize: hp('1.8%'),
    color: '#000',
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
    backgroundColor: '#EAEAEA',
  },
  serviceText: {
    fontSize: hp('1.5%'),
    color: '#000',
    textAlign: 'center',
    lineHeight: hp('2%'),
    fontFamily: 'Manrope-Regular', // Optional: Add your font if needed
  },
});