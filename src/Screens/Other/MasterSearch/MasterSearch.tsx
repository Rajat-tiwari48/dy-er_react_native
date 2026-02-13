// import React, {useCallback, useEffect, useState} from 'react';
// import {
//   View,
//   TextInput,
//   Platform,
//   PermissionsAndroid,
//   ToastAndroid,
//   Linking,
//   Alert,
//   Pressable,
//   SafeAreaView,
//   StyleSheet,
// } from 'react-native';
// import {
//   SearchResultList,
// } from '../../../Component';
// import {Icons, colors, fontType, fontSize, matrics} from '../../../Theme';
// import {useSelector, useDispatch} from 'react-redux';
// import {callApi} from '../../../Utils/ApiConfig';
// import {filterContactsBy, showMessage} from '../../../Utils';
// import {updateLoaderStatus} from '../../../Redux/Actions/UserAction';
// import Geolocation from 'react-native-geolocation-service';
// import OldPhoneNumber from '../../../Component/OldPhoneNumber';
// import MasterGroupView from './MasterGroupView';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import SuggestionListView from './SuggestionListView';
// import {getContactInLocalDB} from '../../../LocalDB/ContactDB';
// import {useFocusEffect, useRoute} from '@react-navigation/native';
// import CustomImage from '../../../Component/CustomImage';
// import HeaderBack from '../../Profile/NewProfile/components/HeaderBack';
// // import HeaderBack from './HeaderBack'; // Ensure this path is correct

// const MasterSearch = (props: any) => {
//   const route = useRoute<any>();
//   const contactData = useSelector((state: any) => state.deviceData.contactData);
//   const userData = useSelector((state: any) => state.user.userData);

//   const {tab} = props.route.params || {};

//   const [filter, setFilter] = useState(10);
//   const [text, setText] = useState('');
//   const [searchResult, setSearchResult] = useState(contactData.slice(0, 10));
//   const [oldFriend, setOldFriend] = useState([]);
//   const [lat, setLat] = useState(0.0);
//   const [lng, setLng] = useState(0.0);
//   const [select, setSelect] = useState(false);
//   const [searchResultGroup, setSearchResultGroup] = useState([]);
//   const [suggestionArray, setSuggestionArray] = useState<any>([]);
//   const [array, setArray] = useState<any[]>([]);

//   const searchGroups = [
//     {id: 10, name: 'Services Near Me', isSelected: false},
//     {id: 12, name: 'Old Friend', isSelected: false},
//   ];

//   const dispatch = useDispatch();

//   useEffect(() => {
//     getLocation();
//   }, []);

// // Inside MasterSearch.tsx

//   useEffect(() => {
//     if (route.params?.searchText) {
//       const incomingText = route.params.searchText;

//       // 1. Set the Input Box Text
//       setText(incomingText);

//       // 2. TRIGGER THE API HIT IMMEDIATELY
//       // We use 'incomingText' directly because 'text' state might not be updated yet
//       if (filter === 12 || filter === 10) {
//         CheckOldFriend(incomingText); 
//       } else {
//         onSearch(incomingText, filter);
//       }
//     }
//   }, [route.params?.searchText]); // Run whenever params change

//   function updateGroups() {
//     try {
//       const filteredArray = searchGroups.filter((item: any) => {
//         if (tab === 'oldfriend') {
//           return item.name === 'Old Friend';
//         } else if (tab === 'master') {
//           return item.name === 'Services Near Me';
//         }
//         return false;
//       });

//       if (filteredArray.length > 0) {
//         filteredArray[0].isSelected = true;
//       }
//       setArray(filteredArray);
//     } catch (error) {
//       console.log('Error in updateGroups:', error);
//     }
//   }

//   useEffect(() => {
//     updateGroups();
//   }, [tab]);

//   const getLocation = async () => {
//     const hasPermission = await hasLocationPermission();
//     if (!hasPermission) return;

//     Geolocation.getCurrentPosition(
//       position => {
//         setLat(position.coords.latitude);
//         setLng(position.coords.longitude);
//       },
//       error => {
//         // Alert.alert(`Code ${error.code}`, error.message);
//         console.log(error);
//       },
//       {
//         accuracy: {android: 'high', ios: 'best'},
//         enableHighAccuracy: true,
//         timeout: 15000,
//         maximumAge: 10000,
//         showLocationDialog: true,
//       },
//     );
//   };

//   const hasLocationPermission = async () => {
//     if (Platform.OS === 'ios') {
//        // ... existing ios logic
//        return true; 
//     }
//     if (Platform.OS === 'android' && Platform.Version < 23) return true;

//     const hasPermission = await PermissionsAndroid.check(
//       PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//     );
//     if (hasPermission) return true;

//     const status = await PermissionsAndroid.request(
//       PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//     );

//     if (status === PermissionsAndroid.RESULTS.GRANTED) return true;
//     return false;
//   };

//   useFocusEffect(
//     useCallback(() => {
//       const initializeSuggestions = async () => {
//         const loadedSuggestions = await loadSuggestions();
//         setSuggestionArray(loadedSuggestions);
//       };
//       initializeSuggestions();
//     }, []),
//   );

//   const CheckInDb = async (uniqueSuggestions: any[]) => {
//     const existingContacts = [];
//     for (const item of uniqueSuggestions) {
//       const data = await getContactInLocalDB(item);
//       if (data) existingContacts.push(item);
//     }
//     return existingContacts;
//   };

//   const loadSuggestions = async () => {
//     try {
//       const suggestions = await AsyncStorage.getItem('suggestions');
//       if (suggestions) {
//         const parsedSuggestions = JSON.parse(suggestions);
//         const uniqueSuggestions = removeDuplicates(parsedSuggestions);
//         const existingContacts = await CheckInDb(uniqueSuggestions);
//         await AsyncStorage.setItem('suggestions', JSON.stringify(existingContacts));
//         return existingContacts;
//       }
//       return [];
//     } catch (e) {
//       return [];
//     }
//   };

//   const onPressFilter = (item: any) => {
//     if (item.id === 12) {
//       if (userData.oldNumbers && userData.oldNumbers.length > 0) {
//         setFilter(item.id);
//         setOldFriend([]);
//         if (text.length > 0) onSearch(text, item.id);
//       } else {
//         setSelect(true);
//       }
//     } else if (item.id >= 1 && item.id <= 8) {
//       setFilter(item.id);
//       setOldFriend([]);
//       const filteredContacts = filterContactsBy(contactData, item.id, 'group');
//       const filteredContacts_final = filterContactsBy(filteredContacts, text, '');
//       setSearchResult(filteredContacts_final);
//       setSearchResultGroup(filteredContacts_final);
//     } else if (item.id == 10) {
//       setFilter(item.id);
//       CheckOldFriend(text);
//     } else if (item.id == 11) {
//       setFilter(item.id);
//       const filteredContacts = filterContactsBy(contactData, text, 'blood');
//       setSearchResult([]);
//     } else {
//       if (text.length > 0) onSearch(text, item.id);
//       else setSearchResult(contactData.slice(0, 10));
//     }
//   };

//   const onSearch = (param: any, filter: any) => {
//     setFilter(filter);
//     if (param?.length > 0) {
//       if (filter === 9) {
//         const filteredContacts = filterContactsBy(contactData, param, '');
//         setSearchResult(filteredContacts);
//       } else if (filter === 11) {
//         const filteredContacts = filterContactsBy(contactData, param, 'blood');
//         setSearchResult(filteredContacts);
//       } else if (filter >= 1 && filter <= 8) {
//         const filteredContacts = filterContactsBy(searchResultGroup, param, '');
//         setSearchResult(filteredContacts);
//       }
//     } else if (filter === 10) {
//     } else {
//       if (searchResultGroup.length > 0) setSearchResult(searchResultGroup);
//       else setSearchResult(contactData.slice(0, 10));
//     }
//   };

//   const CheckOldFriend = (text: any) => {
//     if (text.length > 2) {
//       let body = {
//         searchQuery: text,
//         longitude: lng,
//         latitude: lat,
//       };
//       callApi(filter === 12 ? 'searchUser' : 'searchServices', 'POST', body)
//         .then(response => {
//           dispatch(updateLoaderStatus(false));
//           if (response.status == 'success') {
//             setOldFriend(response.data);
//           }
//         })
//         .catch(error => {
//           showMessage('Oops, ' + error);
//           dispatch(updateLoaderStatus(false));
//         });
//     } else {
//       setOldFriend([]);
//     }
//   };

//   const onChangeText = (text: string) => {
//     setText(text);
//     if (filter === 12 || filter === 10) {
//       CheckOldFriend(text);
//     } else onSearch(text, filter);
//   };

//   const DataChange = (item: any, index: any) => {
//     if (filter === 12) {
//       setOldFriend(currentItems => {
//         const updatedItems: any = [...currentItems];
//         updatedItems[index] = item;
//         return updatedItems;
//       });
//     }
//   };

//   const SearchFilteer4 = () => {
//     setSelect(false);
//     setFilter(12);
//     setOldFriend([]);
//     setText('');
//     if (text.length > 0) onSearch(text, 12);
//   };

//   const removeDuplicates = (array: any) => {
//     const uniqueIds = new Set();
//     return array.filter((item: any) => {
//       const id = item.phoneNumber || item.phoneNumber;
//       if (uniqueIds.has(id)) {
//         return false;
//       } else {
//         uniqueIds.add(id);
//         return true;
//       }
//     });
//   };

//   const addTextToArray = async (item: any, filter: string) => {
//     try {
//       item.filter = filter;
//       const loadedSuggestions = await loadSuggestions();
//       const filteredSuggestions = loadedSuggestions.filter(
//         (suggestion: any) => suggestion.id !== item.id,
//       );
//       let updatedArray = [item, ...filteredSuggestions];
//       if (updatedArray.length > 10) {
//         updatedArray = updatedArray.slice(0, 10);
//       }
//       setSuggestionArray(updatedArray);
//       await AsyncStorage.setItem('suggestions', JSON.stringify(updatedArray));
//     } catch (e) {
//       console.error('Failed to save the array.', e);
//     }
//   };

//   const deleteItem = async (id: any) => {
//     const updatedItems = suggestionArray.filter((item: any) => item.id !== id);
//     setSuggestionArray(updatedItems);
//     try {
//       await AsyncStorage.setItem('suggestions', JSON.stringify(updatedItems));
//     } catch (e) {}
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>

//       {/* 1. Header Back Component */}
//       <HeaderBack 
//         title={tab === 'oldfriend' ? "Old Friends" : "Services Near Me"} 
//         backgroundColor={Colors.hex_fff} 
//       />

//       <View style={styles.mainContainer}>

//         {/* 2. New Pill-Shaped Search Bar */}
//         <View style={styles.searchContainer}>
//           <CustomImage
//             source={Icons.search}
//             style={styles.searchIcon}
//             tintColor={Colors.hex_888} // Gray icon
//           />
//           <TextInput
//             placeholder="Search"
//             placeholderTextColor={Colors.hex_A3A3A3}
//             style={styles.searchInput}
//             autoFocus={true}
//             value={text}
//             onChangeText={onChangeText}
//           />
//           {text.length > 0 && (
//             <Pressable onPress={() => onChangeText('')}>
//               <CustomImage
//                 source={Icons.close}
//                 style={styles.closeIcon}
//                 tintColor={Colors.hex_888}
//               />
//             </Pressable>
//           )}
//         </View>

//         {/* 3. Group Filters (Preserved Functionality) */}
//         <MasterGroupView onPress={(item: any) => onPressFilter(item)} array={array} />

//         <View style={styles.listContainer}>
//             {suggestionArray.length > 0 ? (
//             <>
//                 {text.length == 0 ? (
//                 <SuggestionListView
//                     data={suggestionArray}
//                     keyExtractor={(item: any) => item._id || item.id}
//                     deleteItem={(id: any) => deleteItem(id)}
//                 />
//                 ) : (
//                 <SearchResultList
//                     data={filter === 12 || filter === 10 ? oldFriend : searchResult}
//                     filter={filter}
//                     keyword={text}
//                     suggestionArray={(text: string, filter: string) =>
//                     addTextToArray(text, filter)
//                     }
//                     onDataChange={DataChange}
//                 />
//                 )}
//             </>
//             ) : (
//             <SearchResultList
//                 data={filter === 12 || filter === 10 ? oldFriend : searchResult}
//                 filter={filter}
//                 keyword={text}
//                 suggestionArray={(text: string, filter: string) =>
//                 addTextToArray(text, filter)
//                 }
//                 onDataChange={DataChange}
//             />
//             )}
//         </View>
//       </View>

//       <OldPhoneNumber
//         isOpen={select}
//         onClosed={() => setSelect(false)}
//         onPress={() => SearchFilteer4()}
//       />
//     </SafeAreaView>
//   );
// };

// export default MasterSearch;

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: Colors.f5,
//   },
//   mainContainer: {
//     flex: 1,
//     backgroundColor: Colors.hex_fff,
//     paddingHorizontal: 16,
//     paddingTop: 15,
//   },

//   // --- New Pill Search Bar Styles ---
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.hex_fff, 
//     borderRadius: 16, // Pill shape
//     height: 50,
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: Colors.hex_e0e0e0, // Light gray border
//     paddingHorizontal: 15,
//   },
//   searchIcon: {
//     width: 24,
//     height: 24,
//     marginRight: 10,
//     opacity: 0.6,
//   },
//   closeIcon: {
//     width: 18,
//     height: 18,
//     marginLeft: 10,
//     opacity: 0.6,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: fontSize.font16,
//     color: Colors.hex_000,
//     fontFamily: 'manrope-regular',
//    // Pill shape
//     paddingVertical: 0, // Fix alignment on Android
//   },

//   // List Container
//   listContainer: {
//       flex: 1,
//   }
// });

import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  TextInput,
  Platform,
  PermissionsAndroid,
  Pressable,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { SearchResultList } from '../../../Component';
import { Icons, fontSize } from '../../../Theme';
import { useSelector, useDispatch } from 'react-redux';
import { callApi } from '../../../Utils/ApiConfig';
import { filterContactsBy, showMessage } from '../../../Utils';
import { updateLoaderStatus } from '../../../Redux/Actions/UserAction';
import Geolocation from 'react-native-geolocation-service';
import OldPhoneNumber from '../../../Component/OldPhoneNumber';
import MasterGroupView from './MasterGroupView';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SuggestionListView from './SuggestionListView';
import { getContactInLocalDB } from '../../../LocalDB/ContactDB';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import CustomImage from '../../../Component/CustomImage';
import HeaderBack from '../../Profile/NewProfile/components/HeaderBack';
import Colors from "../../../Theme/Colors";

const MasterSearch = (props: any) => {
  const route = useRoute<any>();
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const userData = useSelector((state: any) => state.user.userData);

  const { tab } = props.route.params || {};

  const [filter, setFilter] = useState(10);
  const [text, setText] = useState('');
  const [searchResult, setSearchResult] = useState(contactData.slice(0, 10));
  const [oldFriend, setOldFriend] = useState([]);
  const [lat, setLat] = useState(0.0);
  const [lng, setLng] = useState(0.0);
  const [select, setSelect] = useState(false);
  const [searchResultGroup, setSearchResultGroup] = useState([]);
  const [suggestionArray, setSuggestionArray] = useState<any>([]);
  const [array, setArray] = useState<any[]>([]);

  const searchGroups = [
    { id: 10, name: 'Services Near Me', isSelected: false },
    { id: 12, name: 'Old Friend', isSelected: false },
  ];

  const dispatch = useDispatch();

  useEffect(() => {
    getLocation();
  }, []);

  // ------------- FIX START -------------
  useEffect(() => {
    if (route.params?.searchText) {
      const incomingText = route.params.searchText.trim();
      setText(incomingText);

      // Determine filter based on tab
      let activeFilter = 10;
      if (tab === 'oldfriend') activeFilter = 12;
      setFilter(activeFilter);

      // STRICT CHECK: Both lat AND lng must be valid before searching services
      const isLocationReady = lat !== 0 && lng !== 0;

      if ((activeFilter === 10 || activeFilter === 12)) {
        if (!isLocationReady) {
          // Location not ready yet, simply return. 
          // This Effect will run again automatically once setLat/setLng updates them.
          return;
        }

        // Location is ready, trigger the API
        CheckOldFriend(incomingText, activeFilter, lat, lng);
      } else {
        onSearch(incomingText, activeFilter);
      }
    }
  }, [route.params?.searchText, tab, lat, lng]);
  // ------------- FIX END -------------

  function updateGroups() {
    try {
      const filteredArray = searchGroups.filter((item: any) => {
        if (tab === 'oldfriend') {
          return item.name === 'Old Friend';
        } else if (tab === 'master') {
          return item.name === 'Services Near Me';
        }
        return false;
      });

      if (filteredArray.length > 0) {
        filteredArray[0].isSelected = true;
      }
      setArray(filteredArray);
    } catch (error) {
      console.log('Error in updateGroups:', error);
    }
  }

  useEffect(() => {
    updateGroups();
  }, [tab]);

  const getLocation = async () => {
    const hasPermission = await hasLocationPermission();
    if (!hasPermission) return;

    Geolocation.getCurrentPosition(
      position => {
        setLat(position.coords.latitude);
        setLng(position.coords.longitude);
      },
      error => {
        console.log(error);
      },
      {
        accuracy: { android: 'high', ios: 'best' },
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        showLocationDialog: true,
      },
    );
  };

  const hasLocationPermission = async () => {
    if (Platform.OS === 'ios') return true;
    if (Platform.OS === 'android' && Platform.Version < 23) return true;

    const hasPermission = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    if (hasPermission) return true;

    const status = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (status === PermissionsAndroid.RESULTS.GRANTED) return true;
    return false;
  };

  useFocusEffect(
    useCallback(() => {
      const initializeSuggestions = async () => {
        const loadedSuggestions = await loadSuggestions();
        setSuggestionArray(loadedSuggestions);
      };
      initializeSuggestions();
    }, []),
  );

  const CheckInDb = async (uniqueSuggestions: any[]) => {
    const existingContacts = [];
    for (const item of uniqueSuggestions) {
      const data = await getContactInLocalDB(item);
      if (data) existingContacts.push(item);
    }
    return existingContacts;
  };

  const loadSuggestions = async () => {
    try {
      const suggestions = await AsyncStorage.getItem('suggestions');
      if (suggestions) {
        const parsedSuggestions = JSON.parse(suggestions);
        const uniqueSuggestions = removeDuplicates(parsedSuggestions);
        const existingContacts = await CheckInDb(uniqueSuggestions);
        await AsyncStorage.setItem(
          'suggestions',
          JSON.stringify(existingContacts),
        );
        return existingContacts;
      }
      return [];
    } catch (e) {
      return [];
    }
  };

  const onPressFilter = (item: any) => {
    if (item.id === 12) {
      if (userData.oldNumbers && userData.oldNumbers.length > 0) {
        setFilter(item.id);
        setOldFriend([]);
        if (text.length > 0) onSearch(text, item.id);
      } else {
        setSelect(true);
      }
    } else if (item.id >= 1 && item.id <= 8) {
      setFilter(item.id);
      setOldFriend([]);
      const filteredContacts = filterContactsBy(contactData, item.id, 'group');
      const filteredContacts_final = filterContactsBy(filteredContacts, text, '');
      setSearchResult(filteredContacts_final);
      setSearchResultGroup(filteredContacts_final);
    } else if (item.id == 10) {
      setFilter(item.id);
      CheckOldFriend(text);
    } else if (item.id == 11) {
      setFilter(item.id);
      const filteredContacts = filterContactsBy(contactData, text, 'blood');
      setSearchResult([]);
    } else {
      if (text.length > 0) onSearch(text, item.id);
      else setSearchResult(contactData.slice(0, 10));
    }
  };

  const onSearch = (param: any, filter: any) => {
    setFilter(filter);
    if (param?.length > 0) {
      if (filter === 9) {
        const filteredContacts = filterContactsBy(contactData, param, '');
        setSearchResult(filteredContacts);
      } else if (filter === 11) {
        const filteredContacts = filterContactsBy(contactData, param, 'blood');
        setSearchResult(filteredContacts);
      } else if (filter >= 1 && filter <= 8) {
        const filteredContacts = filterContactsBy(searchResultGroup, param, '');
        setSearchResult(filteredContacts);
      }
    } else if (filter === 10) {
    } else {
      if (searchResultGroup.length > 0) setSearchResult(searchResultGroup);
      else setSearchResult(contactData.slice(0, 10));
    }
  };

  const CheckOldFriend = (searchText: any, explicitFilter?: number, explicitLat?: number, explicitLng?: number) => {
    const activeFilter = explicitFilter ?? filter;
    const activeLat = explicitLat ?? lat;
    const activeLng = explicitLng ?? lng;

    const cleanText = searchText.trim();

    if (cleanText.length > 2) {
      dispatch(updateLoaderStatus(true)); // Show loader while fetching

      let body = {
        searchQuery: cleanText,
        longitude: activeLng,
        latitude: activeLat,
      };

      callApi(
        activeFilter === 12 ? 'searchUser' : 'searchServices',
        'POST',
        body,
      )
        .then(response => {
          dispatch(updateLoaderStatus(false));
          if (response.status == 'success') {
            setOldFriend(response.data);
          } else {
            setOldFriend([]); // Ensure we clear if no success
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
    if (filter === 12 || filter === 10) {
      CheckOldFriend(text);
    } else onSearch(text, filter);
  };

  const DataChange = (item: any, index: any) => {
    if (filter === 12) {
      setOldFriend(currentItems => {
        const updatedItems: any = [...currentItems];
        updatedItems[index] = item;
        return updatedItems;
      });
    }
  };

  const SearchFilteer4 = () => {
    setSelect(false);
    setFilter(12);
    setOldFriend([]);
    setText('');
    if (text.length > 0) onSearch(text, 12);
  };

  const removeDuplicates = (array: any) => {
    const uniqueIds = new Set();
    return array.filter((item: any) => {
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
    try {
      item.filter = filter;
      const loadedSuggestions = await loadSuggestions();
      const filteredSuggestions = loadedSuggestions.filter(
        (suggestion: any) => suggestion.id !== item.id,
      );
      let updatedArray = [item, ...filteredSuggestions];
      if (updatedArray.length > 10) {
        updatedArray = updatedArray.slice(0, 10);
      }
      setSuggestionArray(updatedArray);
      await AsyncStorage.setItem('suggestions', JSON.stringify(updatedArray));
    } catch (e) {
      console.error('Failed to save the array.', e);
    }
  };

  const deleteItem = async (id: any) => {
    const updatedItems = suggestionArray.filter((item: any) => item.id !== id);
    setSuggestionArray(updatedItems);
    try {
      await AsyncStorage.setItem('suggestions', JSON.stringify(updatedItems));
    } catch (e) { }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBack
        title={tab === 'oldfriend' ? 'Old Friends' : 'Services Near Me'}
        backgroundColor={Colors.hex_fff}
      />

      <View style={styles.mainContainer}>
        <View style={styles.searchContainer}>
          <CustomImage
            source={Icons.search}
            style={styles.searchIcon}
            tintColor={Colors.hex_888}
          />
          <TextInput
            placeholder="Search"
            placeholderTextColor={Colors.hex_A3A3A3}
            style={styles.searchInput}
            autoFocus={true}
            value={text}
            onChangeText={onChangeText}
          />
          {text.length > 0 && (
            <Pressable onPress={() => onChangeText('')}>
              <CustomImage
                source={Icons.close}
                style={styles.closeIcon}
                tintColor={Colors.hex_888}
              />
            </Pressable>
          )}
        </View>

        <MasterGroupView
          onPress={(item: any) => onPressFilter(item)}
          array={array}
        />

        <View style={styles.listContainer}>
          {suggestionArray.length > 0 ? (
            <>
              {text.length == 0 ? (
                <SuggestionListView
                  data={suggestionArray}
                  keyExtractor={(item: any) => item._id || item.id}
                  deleteItem={(id: any) => deleteItem(id)}
                />
              ) : (
                <SearchResultList
                  data={
                    filter === 12 || filter === 10 ? oldFriend : searchResult
                  }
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
      </View>

      <OldPhoneNumber
        isOpen={select}
        onClosed={() => setSelect(false)}
        onPress={() => SearchFilteer4()}
      />
    </SafeAreaView>
  );
};

export default MasterSearch;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.f5,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    paddingHorizontal: 16,
    paddingTop: 15,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.hex_fff,
    borderRadius: 16,
    height: 50,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0,
    paddingHorizontal: 15,
  },
  searchIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
    opacity: 0.6,
  },
  closeIcon: {
    width: 18,
    height: 18,
    marginLeft: 10,
    opacity: 0.6,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.font16,
    color: Colors.hex_000,
    fontFamily: 'manrope-regular',
    paddingVertical: 0,
  },
  listContainer: {
    flex: 1,
  },
});