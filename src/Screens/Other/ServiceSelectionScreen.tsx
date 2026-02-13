import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {colors, fontType, url} from '../../Theme'; 
import {ProfileImage} from '../../Component';
import axios from 'axios';
import {BASE_URL} from '../../Utils/ApiConfig';
import {useSelector} from 'react-redux';
import NoserviceFound from '../../Component/PopUp/NoserviceFound';
import Colors from "../../Theme/Colors";
import { fontSize } from "../../Theme/Fonts";
import { getServiceImage } from '../../Utils/ServiceImageMapping';

const ServiceSelectionScreen = () => {
  const navigation: any = useNavigation();
  const route: any = useRoute();
  const userData = useSelector((state: any) => state.user.userData);

  // 1️⃣ Get params
  const {searchText} = route.params || {};

  // 2️⃣ State
  const [keyword, setKeyword] = useState(searchText || '');
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [calls, setCalls] = useState({keyword: '', time: '', _id: ''});
  const [isnoServiceFound, setNoServiceFound] = useState(false);

  // 3️⃣ Update keyword based on Search Text initially
  useEffect(() => {
    if (searchText) {
      setKeyword(searchText);
    }
  }, [searchText]);

  // 4️⃣ API Logic
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(BASE_URL + 'getFeedbackServices', {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'bearer-token': userData?.token,
          },
        });

        const allServices = response.data.data.calls || [];
        setServices(allServices);
        setCalls(response.data.data);

        // --- UPDATED LOGIC: Set Keyword to Category ---
        if (allServices.length > 0) {
            const firstCategory = allServices[0]?.details?.category;
            if (firstCategory) {
                setKeyword(firstCategory);
            }
        }
        // ---------------------------------------------

        // Keep original condition
        if (Object.values(response.data.data).length === 0) {
          navigation.replace('MasterSearch', {
            tab: 'master',
            searchText: searchText || '',
          });
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        navigation.replace('MasterSearch', {
          tab: 'master',
          searchText: searchText || '',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // --- Handlers ---

  const handleNext = () => {
    if (selectedService) {
      navigation.replace('ReviewScreen', {
        selectedService: selectedService,
        _id: calls._id,
      });
    }
  };

  const handleAskMeLater = () => {
    navigation.replace('MasterSearch', {
      tab: 'master',
      searchText: searchText || '',
    });
  };

  const submitRejection = () => {
    setNoServiceFound(true);
  };

  // --- Render Item (Updated Dimensions) ---
  const renderItem = ({item}: any) => {
    const isSelected = selectedService?.id === item.id;
    const distance = '15.64 km away'; 

    let imageSource = {uri: url.ImageURL + item.details.profile};
    if (item.details.category) {
      const localImg = getServiceImage(item.details.category);
      if (localImg) imageSource = localImg;
    }

    return (
      <TouchableOpacity
        onPress={() => setSelectedService(item)}
        activeOpacity={0.8}
        // Apply specific dimensions: Width 310, Height 64
        style={[
            styles.itemRow, 
            isSelected && styles.itemRowSelected
        ]}>
        
        {/* Radio Button */}
        <View style={styles.radioContainer}>
          <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
            {isSelected && <View style={styles.radioInner} />}
          </View>
        </View>

        {/* Image */}
        <ProfileImage
          source={imageSource}
          style={styles.cardImage}
          imageStyle={styles.cardImage}
        />

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.businessName} numberOfLines={1}>
            {item.details.buisnessname || 'Business Name'}
          </Text>
          <Text style={styles.categoryText} numberOfLines={1}>
            {item.details.category || 'Service'} • {distance}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.overlayContainer}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.hex_fff} />
        ) : (
          // Card Width: 342, Padding 16
          <View style={styles.modalCard}>
            
            {/* Header Text */}
            <View style={{marginBottom: 24}}>
                <Text style={styles.titleText}>
                You last called following businesses for{'\n'}
                <Text style={styles.boldTitle}>"{keyword}"</Text>
                </Text>

                <Text style={styles.subtitleText}>
                Select whose services you availed:
                </Text>
            </View>

            {/* Service List */}
            <View style={styles.listContainer}>
              <FlatList
                data={services}
                keyExtractor={(item: any) => item.id.toString()}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                // Separator logic via styles marginBottom
              />
            </View>

            {/* Desired Service Not Found */}
            <TouchableOpacity 
              style={styles.notFoundButton} 
              onPress={submitRejection}>
              <Text style={styles.notFoundText}>Desired service not found!</Text>
            </TouchableOpacity>

            {/* Footer Actions */}
            <View style={styles.footerRow}>
              <TouchableOpacity onPress={handleAskMeLater} style={styles.askLaterBtn}>
                <Text style={styles.askLaterText}>Ask me later</Text>
              </TouchableOpacity>

              {/* Next Button: Width 186, Height 44, Color #292929 */}
              <TouchableOpacity 
                style={[
                    styles.nextButton, 
                    !selectedService && {backgroundColor: Colors.hex_ccc} 
                ]}
                disabled={!selectedService}
                onPress={handleNext}>
                <Text style={styles.nextButtonText}>Next</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <NoserviceFound
        visible={isnoServiceFound}
        onClosed={() => {
          setNoServiceFound(false);
          navigation.replace('MasterSearch', {tab: 'master'});
        }}
      />
    </SafeAreaView>
  );
};

export default ServiceSelectionScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent', 
  },
  overlayContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: Colors.hex_0000007A, // Opacity background as requested
  },
  
  // --- CARD STYLES ---
  modalCard: {
    width: 342,
    backgroundColor: Colors.hex_fff,
    borderRadius: 16,
    padding: 16,
    // Gap is handled via margins in children for compatibility
  },
  
  // Text Styles
  titleText: {
    fontSize: fontSize.font16,
    color: Colors.hex_333,
    fontFamily: fontType.NunitoRegular,
    marginBottom: 8,
    lineHeight: 22,
  },
  boldTitle: {
    fontFamily: fontType.NunitoBold,
    fontWeight: 'bold',
    color: Colors.hex_000,
  },
  subtitleText: {
    fontSize: fontSize.font14,
    color: Colors.hex_666,
    fontFamily: fontType.NunitoRegular,
  },

  // List Styles
  listContainer: {
    maxHeight: 250, 
    marginBottom: 24, // Gap 24
  },

  // --- ITEM STYLES (Width 310, Height 64) ---
  itemRow: {
    width: 310,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.hex_fff, 
    borderRadius: 16,
    padding: 12,
    marginBottom: 12, // Gap 12
    borderWidth: 1,
    borderColor: Colors.hex_E5E5E5, // Default light border
  },
  itemRowSelected: {
    borderColor: Colors.hex_000, // Highlight border when selected
    backgroundColor: Colors.hex_f9f9f9,
  },
  
  // Radio
  radioContainer: {
    marginRight: 12,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.hex_d9d9d9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: Colors.hex_000,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.hex_000,
  },

  // Image & Text
  cardImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  businessName: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_000,
    marginBottom: 2,
  },
  categoryText: {
    fontSize: fontSize.font11,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_666,
  },

  // Not Found Button
  notFoundButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: Colors.hex_E5E5E5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24, // Gap 24
  },
  notFoundText: {
    fontSize: fontSize.font14,
    color: Colors.hex_333,
    fontFamily: fontType.NunitoRegular,
  },

  // Footer
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  askLaterBtn: {
    flex: 1,
    alignItems: 'center',
  },
  askLaterText: {
    fontSize: fontSize.font15,
    color: Colors.hex_333,
    fontFamily: fontType.NunitoRegular,
    textDecorationLine: 'underline',
  },
  
  // --- NEXT BUTTON (Width 186, Height 44) ---
  nextButton: {
    width: 186,
    height: 44,
    backgroundColor: Colors.hex_292929, // Specified Color
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },
});