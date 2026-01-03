import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Platform,
  PermissionsAndroid,
  ToastAndroid,
  Linking,
  Alert,
  Pressable,
} from 'react-native';
import mainStyle from '../../../Theme/Styles';
import {
  Button,
  CustomButton,
  CustomImage,
  SearchResultList,
} from '../../../Component';
import {Icons, colors} from '../../../Theme';
import styles from './../Style';
import {useSelector} from 'react-redux';
import {SafeAreaView} from 'react-native-safe-area-context';
import {callApi} from '../../../Utils/ApiConfig';
import {filterContactsBy, showMessage} from '../../../Utils';
import {useDispatch} from 'react-redux';
import {updateLoaderStatus} from '../../../Redux/Actions/UserAction';
import Geolocation, {GeoPosition} from 'react-native-geolocation-service';
import OldPhoneNumber from '../../../Component/OldPhoneNumber';
import MasterGroupView from './MasterGroupView';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SuggestionListView from './SuggestionListView';
import { getContactInLocalDB } from '../../../LocalDB/ContactDB';
import { useFocusEffect } from '@react-navigation/native';



const MasterSearch = (props: any) => {
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const userData = useSelector((state: any) => state.user.userData);
  console.log("props",JSON.stringify(props));
  
  const { tab } = props.route.params
  console.log("tab",tab);
  
  const [filter, setFilter] = useState(10);
  const [text, setText] = useState('');
  const [searchResult, setSearchResult] = useState(contactData.slice(0, 10));
  const [oldFriend, setOldFriend] = useState([]);
  const [lat, setLat] = useState(0.0);
  const [lng, setLng] = useState(0.0);
  const [select, setSelect] = useState(false);
  const [searchResultGroup, setSearchResultGroup] = useState([]);
  const [suggestionArray, setSuggestionArray] = useState<any>([]);
  const [array, setArray] = useState<any[]>([]); // Local state to store filtered groups

  const searchGroups = [
    {
      id: 10,
      name: 'Services Near Me',
      isSelected: false,
    },
    {
      id: 12,
      name: 'Old Friend',
      isSelected: false,
    },
  ];
  // console.log("text ========>",text);

  const dispatch = useDispatch();

  useEffect(() => {

    getLocation();
  
  }, []);

  function updateGroups() {
    try {
      // Filter based on the tab value and ensure only one item remains
      const filteredArray = searchGroups.filter((item: any) => {
        if (tab === 'oldfriend') {
          return item.name === 'Old Friend';
        } else if (tab === 'master') {
          return item.name === 'Services Near Me';
        }
        return false; // Default: no items if tab doesn't match
      });

      // If a relevant item is found, set it as selected
      if (filteredArray.length > 0) {
        filteredArray[0].isSelected = true; // Ensure only the relevant item is selected
      }

      setArray(filteredArray); // Replace the state with the filtered array
    } catch (error) {
      console.log("Error in updateGroups:", error);
    }
  }


  // Re-run the function when the tab value changes
  useEffect(() => {
    updateGroups();
  }, [tab]);



  const getLocation = async () => {
    const hasPermission = await hasLocationPermission();

    if (!hasPermission) {
      return;
    }

    Geolocation.getCurrentPosition(
      position => {
        setLat(position.coords.latitude);
        setLng(position.coords.longitude);
        // console.log("posss"+JSON.stringify(position));
      },
      error => {
        Alert.alert(`Code ${error.code}`, error.message);

        console.log(error);
      },
      {
        accuracy: {
          android: 'high',
          ios: 'best',
        },
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        distanceFilter: 0,
        forceRequestLocation: true,
        forceLocationManager: false,
        showLocationDialog: true,
      },
    );
  };

  const hasPermissionIOS = async () => {
    const openSetting = () => {
      Linking.openSettings().catch(() => {
        Alert.alert('Unable to open settings');
      });
    };
    const status = await Geolocation.requestAuthorization('whenInUse');

    if (status === 'granted') {
      return true;
    }

    if (status === 'denied') {
      Alert.alert('Location permission denied');
    }

    if (status === 'disabled') {
      Alert.alert(
        `Turn on Location Services to allow TelePhone App to determine your location.`,
        '',
        [
          {text: 'Go to Settings', onPress: openSetting},
          {text: "Don't Use Location", onPress: () => {}},
        ],
      );
    }

    return false;
  };

  const hasLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      const hasPermission = await hasPermissionIOS();
      return hasPermission;
    }

    if (Platform.OS === 'android' && Platform.Version < 23) {
      return true;
    }

    const hasPermission = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (hasPermission) {
      return true;
    }

    const status = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (status === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    }

    if (status === PermissionsAndroid.RESULTS.DENIED) {
      ToastAndroid.show(
        'Location permission denied by user.',
        ToastAndroid.LONG,
      );
    } else if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      ToastAndroid.show(
        'Location permission revoked by user.',
        ToastAndroid.LONG,
      );
    }

    return false;
  };

  // useEffect(() => {
    

  //   const initializeSuggestions = async () => {
  //     const loadedSuggestions = await loadSuggestions();
  //     // console.log("load sugges",JSON.stringify(loadedSuggestions));
      
  //     setSuggestionArray(loadedSuggestions);
  //   };

  //   initializeSuggestions();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      const initializeSuggestions = async () => {
        const loadedSuggestions = await loadSuggestions();
        console.log("load sugges",JSON.stringify(loadedSuggestions));
        
        setSuggestionArray(loadedSuggestions);
      };

      // if(props.route.params.tab === "oldfriend"){
      //   setFilter(12)
      // }else{
      //   setFilter(10)
      // }
  
      initializeSuggestions();

      return () => {
        console.log('Screen is unfocused');
      };
    }, []),
  );

  const CheckInDb = async (uniqueSuggestions: any[]) => {
    const existingContacts = [];
    for (const item of uniqueSuggestions) {
      const data = await getContactInLocalDB(item);
      if (data) {
        existingContacts.push(item);
      }
    }
    return existingContacts;
  };

  const loadSuggestions = async () => {
    try {
      const suggestions = await AsyncStorage.getItem('suggestions');
      console.log("suggestions"+suggestions);
      if (suggestions) {
        const parsedSuggestions = JSON.parse(suggestions);
        const uniqueSuggestions = removeDuplicates(parsedSuggestions);
        const existingContacts = await CheckInDb(uniqueSuggestions);

        await AsyncStorage.setItem('suggestions', JSON.stringify(existingContacts))
          .then(() => {
            console.log('Updated suggestions in AsyncStorage.');
          })
          .catch((error) => {
            console.error('Failed to update the suggestions in AsyncStorage.', error);
          });

        return existingContacts;
      }
      return [];
    } catch (e) {
      console.error('Failed to load suggestions from AsyncStorage.', e);
      return [];
    }
  };


  const clearArray = async () => {
    try {
      await AsyncStorage.removeItem('suggestions');
      setSuggestionArray([]); // Clear the state
    } catch (e) {
      console.error('Failed to clear the array.', e);
    }
  };

  const onPressFilter = (item: any) => {
    console.log("item",item.id);
    console.log("text",text);
    

    if (item.id === 12) {
      if (userData.oldNumbers && userData.oldNumbers.length > 0) {
        setFilter(item.id);
        setOldFriend([]);
       
        if (text.length > 0) onSearch(text, item.id);
      } else {
        setSelect(true);
      }
    } else if (item.id >= 1 && item.id <= 8) {
      console.log('========in in filter conditon on press');
      setFilter(item.id);
      setOldFriend([]);
     
      const filteredContacts = filterContactsBy(contactData, item.id, 'group');

      const filteredContacts_final = filterContactsBy(filteredContacts, text, '');
    
      setSearchResult(filteredContacts_final);
      setSearchResultGroup(filteredContacts_final);
    } else if (item.id == 10){

      console.log("old friend",item.id);
      setFilter(item.id);
      // setOldFriend([]);
      CheckOldFriend(text)

    }else if(item.id == 11) {
      setFilter(item.id);
      const filteredContacts = filterContactsBy(contactData, text, 'blood');
      setSearchResult([]);

    }else {

   
      if (text.length > 0)
        onSearch(text, item.id); 
      else
      setSearchResult(contactData.slice(0, 10));
    }
  // }
  };

  const onSearch = (param: any, filter: any) => {
    console.log('param : in search : ', param);
    console.log('filter : in search : ', filter);
    setFilter(filter);
    if (param?.length > 0) {
      if (filter === 9) {
        console.log(' filter===9 ');
        const filteredContacts = filterContactsBy(contactData, param, '');
        setSearchResult(filteredContacts);
      } else if (filter === 11) {
        console.log("filter===11 ");
        const filteredContacts = filterContactsBy(contactData, param, 'blood');
        // console.log("filteredContacts",JSON.stringify(filteredContacts));

        setSearchResult(filteredContacts);
      } else if (filter >= 1 && filter <= 8) {
        console.log('filter>=1 && filter<=8');
        const filteredContacts = filterContactsBy(searchResultGroup, param,"");
         setSearchResult(filteredContacts)
      }
      // console.log('filter===11 ');
    } else if (filter === 10){


    }else{

      console.log('param ',param);
      if (searchResultGroup.length > 0) 
        setSearchResult(searchResultGroup);
      else 
      setSearchResult(contactData.slice(0, 10));
    }
  };

  const CheckOldFriend = (text: any) => {
    if (text.length > 2) {
      console.log("CheckOldFriend ==> ",text+" "+filter);

      let body = {
        searchQuery: text,
        longitude: lng,
        latitude: lat,
      };

      callApi(filter === 12 ? 'searchUser' : 'searchServices', 'POST', body)
        .then(response => {
          console.log(
            'response filter:=>' + filter + ' ',
            JSON.stringify(response),
          );
          dispatch(updateLoaderStatus(false));
          if (response.status == 'success') {
            setOldFriend(response.data);
          } else {
          }
        })
        .catch(error => {
          showMessage('Oops, ' + error);
          dispatch(updateLoaderStatus(false));
        });
    } else {
      setOldFriend([]);
    }
  };

  const onChangeText = (text: string) => {
    setText(text);
    console.log(" onchqnge text filter",filter);
    
    if (filter === 12 || filter === 10) {
      CheckOldFriend(text);
    } else onSearch(text, filter);
  };

  const DataChange = (item: any, index: any) => {
    if (filter === 12) {
      console.log('item ==> ', JSON.stringify(item));

      setOldFriend(currentItems => {
        const updatedItems: any = [...currentItems]; // Make a shallow copy of the array
        updatedItems[index] = item; // Replace the element at the specified index
        return updatedItems; // Return the modified array
      });
    }

    // const newItemsArray = [...oldFriend, item]; // Directly spread the current state for testing
    // console.log("New items array:", newItemsArray);
    // setOldFriend((prevItems) => {
    //   console.log("Updating items with:", [...prevItems, item]);
    //   return [...prevItems, item];
    // });
    // // setOldFriend(newItemsArray); // Update without the functional update form
    console.log('Items updated:', oldFriend);
  };

  const SearchFilteer4 = () => {
    setSelect(false);
    setFilter(12);
    setOldFriend([]);
    setText('');
    if (text.length > 0) onSearch(text, 12);
  };

  useEffect(() => {
    // console.log("Items updated:", oldFriend);
  }, [oldFriend]);

  const removeDuplicates = (array:any) => {
    const uniqueIds = new Set();
    return array.filter((item:any) => {
      const id = item.phoneNumber || item.phoneNumber;
      if (uniqueIds.has(id)) {
        return false;
      } else {
        uniqueIds.add(id);
        return true;
      }
    });
  };

  const addTextToArray = async (item: any, filter: string) => {
    console.log('text', JSON.stringify(item) + ' filter ms ' + filter);
    // clearArray();
    try {
      item.filter = filter;
      console.log("suggrstion",JSON.stringify(suggestionArray));
      const loadedSuggestions = await loadSuggestions();

       // Remove any existing instance of the item
    const filteredSuggestions = loadedSuggestions.filter(
      (suggestion:any) => suggestion.id !== item.id
    );

    // Add the new item at the beginning
    let updatedArray = [item, ...filteredSuggestions];

            // console.log('array', JSON.stringify(loadedSuggestions));

      if (updatedArray.length > 10) {
        updatedArray = updatedArray.slice(0, 10);
      }
      setSuggestionArray(updatedArray);
      console.log('array', JSON.stringify(loadedSuggestions));

      await AsyncStorage.setItem('suggestions', JSON.stringify(updatedArray))
      .then(() => {
        console.log('Data successfully saved in AsyncStorage.');
      })
      .catch((error) => {
        console.error('Failed to save the data in AsyncStorage.', error);
      });
    } catch (e) {
      console.error('Failed to save the array.', e);
    }
  };

  const deleteItem = async (id: any) => {
    console.log('idddd',id);
    
    const updatedItems = suggestionArray.filter((item:any) => item.id !== id);
    console.log("updated items",);
    
    setSuggestionArray(updatedItems);


    try {
      await AsyncStorage.setItem('suggestions', JSON.stringify(updatedItems));
      console.log('Updated suggestions saved to AsyncStorage.');
    } catch (e) {
      console.error('Failed to save updated suggestions to AsyncStorage.', e);
    }
  };
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={mainStyle.screenContainer}>
        <CustomButton style={styles.searchView}>
          <TextInput
            placeholder="Search"
            placeholderTextColor={colors.baseBlack}
            style={styles.searchInputStyle}
            autoFocus={true}
            value={text}
            onChangeText={onChangeText}
          />
          {text.length > 0 ? (
            <Pressable onPress={() => onChangeText('')}>
              <CustomImage
                source={Icons.close}
                style={styles.searchIcon}
                tintColor={colors.baseBlack}
              />
            </Pressable>
          ) : (
            <CustomImage
              source={Icons.search}
              style={styles.searchIcon}
              tintColor={colors.baseBlack}
            />
          )}
        </CustomButton>
        <MasterGroupView onPress={(item: any) => onPressFilter(item)} array={array} />
        {/* <Text style={{}}>{tab}</Text> */}

        {suggestionArray.length > 0 ? (
          <>
            {text.length == 0 ? (
              <SuggestionListView
                data={suggestionArray}
                keyExtractor={(item:any) => item._id || item.id}
                deleteItem={(id: any) => deleteItem(id)}
              />
            ) : (
              <SearchResultList
                data={filter === 12 || filter === 10 ? oldFriend : searchResult}
                filter={filter}
                keyword={text}
                suggestionArray={(text: string, filter: string) =>
                  addTextToArray(text, filter)
                }
                onDataChange={DataChange}
              />
            )}
          </>
        ) : (
          <SearchResultList
            data={filter === 12 || filter === 10 ? oldFriend : searchResult}
            filter={filter}
            keyword={text}
            suggestionArray={(text: string, filter: string) =>
              addTextToArray(text, filter)
            }
            onDataChange={DataChange}
          />
        )}
      </View>

      {/* <SuggestionListView data={suggestionArray} /> */}

      <OldPhoneNumber
        isOpen={select}
        onClosed={() => setSelect(false)}
        onPress={() => SearchFilteer4()}
      />
    </SafeAreaView>
  );
};

export default MasterSearch;
