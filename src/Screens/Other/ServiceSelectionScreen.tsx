import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {colors, fontSize, fontType, Icons, matrics, url} from '../../Theme';
import {CustomButton, ProfileImage} from '../../Component';
import FastImage from 'react-native-fast-image';
import axios from 'axios';
import {BASE_URL} from '../../Utils/ApiConfig';
import {useSelector} from 'react-redux';
import moment from 'moment';
import {showMessage} from '../../Utils';
import NoserviceFound from '../../Component/PopUp/NoserviceFound';

const ServiceSelectionScreen = () => {
  const navigation: any = useNavigation();
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const userData = useSelector((state: any) => state.user.userData);
  const [calls, setCalls] = useState({keyword: '', time: '', _id: ''});
  const [isnoServiceFound, setNoServiceFound] = useState(false);
  const [searchText, setSearchText] = useState('');
  const route = useRoute<any>();

   const fetchServices = async (query: string) => {
    
      try {
        const response = await axios.get(BASE_URL + 'getFeedbackServices', {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'bearer-token': userData?.token,
          },
        });
        console.log('ressss', JSON.stringify(response.data.data));

        setServices(response.data.data.calls);
        setCalls(response.data.data);

        // If no services are available, navigate to NextScreen
        if (Object.values(response.data.data).length === 0) {
          console.log('No services found, navigating...');
          navigation.replace('MasterSearch', {tab: 'master'});
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        navigation.replace('MasterSearch', {tab: 'master'});
      } finally {
        setLoading(false);
      }
    };

useEffect(() => {
    if (route.params?.searchText) {
      const query = route.params.searchText;
      setSearchText(query);
      fetchServices(query);
    } else {
      // If came here without text, maybe fetch all or empty
      fetchServices('');
    }
  }, [route.params?.searchText]);

  const renderItem = ({item, index}: any) => {
    console.log('render itemm==> ', JSON.stringify(item));
    const isSelected = selectedService?.id === item.id;

    return (
      <CustomButton
        onPress={() => setSelectedService(item)}
        style={styles.resultCard}>
        <Pressable>
          <ProfileImage
            source={{
              uri: url.ImageURL + item.details.profile,
            }}
          />
        </Pressable>
        <View style={styles.resultCenterView}>
          <Text style={styles.resultUsername}>{item.details.buisnessname}</Text>

          <Text style={styles.categoryText}>
            {item.details.category}   •   {'201 km away'}
          </Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>{'4'} ★</Text>
            <Text style={styles.reviews}>
              ({'202'}
              {isSelected})
            </Text>
          </View>
        </View>

        <View style={styles.radioButton}>
          {isSelected && <View style={styles.radioButtonInner} />}
        </View>
      </CustomButton>
    );
  };

  const submitRejection = async () => {
    const requestBody = {
      review: '',
      businessUserId: '',
      rating: '',
      trackId: calls._id,
      status: 'rejected',
    };

    console.log('req', JSON.stringify(requestBody));

    try {
      const response = await axios.post(
        BASE_URL + 'createRating',
        requestBody,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'bearer-token': userData?.token,
          },
        },
      );
      console.log('response', JSON.stringify(response));

      if (response.status === 200) {
        // setSubmitDone(true);

        setNoServiceFound(true);
      } else {
        showMessage('Error', response.data.message || 'Something went wrong.');
        // Alert.alert("Error", response.data.message || "Something went wrong.");
      }
    } catch (error) {
      showMessage('Error' + 'Network error. Please try again.');
      // Alert.alert("Error", "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: loading ? '#fff' : '#1E1E1E'},
      ]}>
      {/* Show loading indicator while fetching data */}
      {loading ? (
        <ActivityIndicator size="large" color="black" style={styles.loader} />
      ) : (
        <>
          <View style={styles.header}>
            <Text style={styles.headerText}>You Last Called For</Text>
            <Text style={styles.serviceName}>
              "{calls.keyword.charAt(0).toUpperCase() + calls.keyword.slice(1)}"
            </Text>
            {/* <Text style={styles.serviceInfo}>{moment.utc(calls.time).tz("Asia/Kolkata")moment(calls.time).format('MMMM D, YYYY h:mm A')}</Text> */}
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Whose Service You Used:</Text>

            {/* Service List */}
            <View
              style={{
                backgroundColor: '#F5F7F6',
                padding: '5%',
                marginTop:'5%',
                borderRadius: 20,
              }}>
              <FlatList
                data={services}
                keyExtractor={(item: any) => item.id.toString()}
                renderItem={renderItem}
              />
              <TouchableOpacity
                style={{marginTop: '4%'}}
                onPress={() => submitRejection()}>
                <Text style={styles.notFoundText}>
                  Desired Service Not Found
                </Text>
              </TouchableOpacity>
            </View>

            {/* Service Not Found Link */}

            {/* Next Button */}
            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => {
                if (selectedService) {
                  navigation.replace('ReviewScreen', {
                    selectedService: selectedService,
                    _id: calls._id,
                  });
                }
              }}
              disabled={!selectedService}>
              <Text style={styles.nextButtonText}>NEXT</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <NoserviceFound
        visible={isnoServiceFound}
        onClosed={() => {
          setNoServiceFound(false);
          navigation.replace('MasterSearch', {tab: 'master'});
        }}
        // onPress={() => sendAsSms(message)}
      />
    </View>
  );
};

export default ServiceSelectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: '10%',
    marginTop: '25%',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'black',
  },
  loader: {
    marginTop: '100%',
  },
  serviceImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginHorizontal: '5%',
  },
  headerText: {
    color: '#D3D3D3',
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
  },
  serviceName: {
    fontSize: 18,
    fontFamily: 'Nunito-Bold',
    color: 'white',
    marginTop: 5,
  },
  serviceInfo: {
    fontSize: 12,
    fontFamily: 'Nunito-Regular',
    color: '#D3D3D3',
    marginTop: '3%',
  },
  card: {
    backgroundColor: 'white',
    width: '100%',
    padding: 20,
    borderTopRightRadius: 40,
    borderTopLeftRadius:40,
    alignContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    flex: 1,
  },
  resultCenterView: {
    flex: 1,
  },
  resultUsername: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
  },
  categoryText: {
    color: colors.dimBlack,
    fontSize: fontSize.font11,
    fontFamily: fontType.NunitoBold,
    marginVertical: '3%',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  rating: {
    backgroundColor: '#000',
    color: 'white',
    fontSize: fontSize.font10,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 10,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  reviews: {
    fontSize: fontSize.font12,
    color: '#6C757D',
    marginLeft: 5,
  },

  //SearchResultList
  resultCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: (matrics.screenAverage * 0.5) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    paddingLeft: 0,
    marginTop: '3%',
    borderRadius: (matrics.screenAverage * 4) / 100,
    flex: 1,
  },

  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Nunito-Bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 10,
  },

  notFoundText: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    color: '#929292',
    textDecorationLine: 'underline',
    marginVertical: 10,
    textAlign: 'center',
  },
  nextButton: {
    backgroundColor: 'black',
    paddingVertical: '3.5%',
    paddingHorizontal: '7%',
    borderRadius: 15,
    marginHorizontal: '30%',
    alignItems: 'center',
    marginTop: '10%',
  },
  nextButtonText: {
    color: colors.lightWhite,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
  },
});
