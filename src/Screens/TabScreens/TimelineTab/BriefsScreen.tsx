import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Pressable,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  Keyboard,
} from 'react-native';
import {
  colors,
  fontSize,
  fontType,
  Icons,
  Images,
  matrics,
  url,
} from '../../../Theme';
import TimelineSearch from './TimelineSearch';
import {useSelector} from 'react-redux';
import {formatDate} from '../../../Utils';
import moment from 'moment';
import {BASE_URL} from '../../../Utils/ApiConfig';
import BriefsComponent from '../../../Component/TimelineViews/BriefsComponent';
import {CustomImage} from '../../../Component';
import FriendRequest from './FriendRequest';
import LocationNotification from './LocationNotification';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import ReminderComponent from '../../../Component/TimelineViews/ReminderComponent';

const briefs = [
  {
    id: 1,
    name: 'Sumit Raheja',
    time: 'Just Now',
    profileImage:
      'https://cdn.openart.ai/published/Eb8kKVRSVNmrpwsB1rRO/SFTYEVEo_tqaf_raw.jpg',
    content:
      'This is the sample text of last message which will display here in 2 lines.',
    type: 'message',
  },
  {
    id: 2,
    name: 'Deepak Jangra',
    time: '19 Mins Ago',
    profileImage:
      'https://cdn.openart.ai/published/Eb8kKVRSVNmrpwsB1rRO/SFTYEVEo_tqaf_raw.jpg',
    content: 'This is my current location.',
    type: 'location',
  },
  {
    id: 3,
    name: 'Sandeep Chaudhary',
    time: '4:00 PM',
    profileImage:
      'https://cdn.openart.ai/published/Eb8kKVRSVNmrpwsB1rRO/SFTYEVEo_tqaf_raw.jpg',
    content: 'Find the contact no. of Sunder Pichai here.',
    type: 'contact',
  },
  {
    id: 4,
    name: 'Rohit Chaudhary',
    time: '4:00 PM',
    profileImage:
      'https://cdn.openart.ai/published/Eb8kKVRSVNmrpwsB1rRO/SFTYEVEo_tqaf_raw.jpg',
    content: 'Find the contact no. of Sunder Pichai here.',
    type: 'contact',
  },
];

const BriefsScreen = ({isfollow}: any) => {
  console.log(' BriefsScreen isfollow', isfollow);
  const textInputRef = useRef<TextInput>(null); // Create a ref for the TextInput

  const [activeTab, setActiveTab] = useState('Reminder');
  const navigation: any = useNavigation();
  const badgeCount = useSelector((state: any) => state.user.totalFriendRequest);
  const [searchText,setSearchText]=useState('')
  // ✅ Ensure activeTab updates when isfollow changes

  useFocusEffect(
    useCallback(() => {
      console.log("kdkdkdkdkdkdkdkdkdkdkdkdkkddkdkdkdkdk",global.isfollow);
     
      setSearchText('')
     
    }, []),
  );


    const onChangeText = (text: any) => {
      setSearchText(text);
      // const results = filterStatus(mainArray, text);
      // setData(results);
    };

    const handleSearchPress = () => {
     
      if (textInputRef.current) {
        textInputRef.current.focus(); // Focus the TextInput to open the keyboard
      }
    };

  return (
    <View style={{flex: 1}}>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search Briefs"
            ref={textInputRef} // Set the ref on the TextInput
            placeholderTextColor={colors.baseBlack}
            style={styles.searchInput}
            value={searchText}
            onChangeText={onChangeText}
           
          />
           
         {searchText.length > 0 ? (
            <Pressable   onPress={() => { Keyboard.dismiss(),setSearchText('')}}>
              <CustomImage
                source={Icons.close}
                style={styles.searchIcon}
                tintColor={colors.baseBlack}
              />
            </Pressable>
          ) : (
            <Pressable 
            // onPress={() => { }}
            >
            <CustomImage
              source={Icons.search}
              style={styles.searchIcon}
              tintColor={colors.baseBlack}
            />
            </Pressable>
          )}
        
        </View>
        <TouchableOpacity
          style={{marginHorizontal: '6%'}}
          onPress={() => navigation.navigate('FriendRequest')}>
          <View style={{position: 'relative'}}>
            <CustomImage source={Icons.request} style={styles.tabIcon2} />

            {/* Badge Count */}
            {badgeCount > 0 && (
              <View style={styles.countView}>
                <Text style={styles.count}>{badgeCount}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('LocationNotification')}>
          <CustomImage source={Icons.pin} style={[styles.tabIcon]} />
        </TouchableOpacity>
      </View>

      {/* Header with Tabs */}
      <View style={styles.header}>

      <Pressable
          style={[styles.tab, activeTab === 'Reminder' && styles.activeTab]}
          onPress={() => setActiveTab('Reminder')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'Reminder' && styles.activeTabText,
            ]}>
            Follow-ups
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tab, activeTab === 'Briefs' && styles.activeTab]}
          onPress={() => setActiveTab('Briefs')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'Briefs' && styles.activeTabText,
            ]}>
            Briefs
          </Text>
        </Pressable>
       
      </View>

      <View style={{paddingHorizontal: 10}}>
        {activeTab === 'Briefs' ? <BriefsComponent searchText={searchText} /> : <ReminderComponent searchText={searchText} />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: '3%',
    marginHorizontal: '10%',
  },
  callTabView: {
    backgroundColor: colors.baseBlack,
    flex: 0.2,
    borderRadius: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenWidth * 3) / 100,
    height: (matrics.screenWidth * 3) / 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIcon: {
    width: (matrics.screenAverage * 3.5) / 100,
    height: (matrics.screenAverage * 3.5) / 100,
  },
  tabIcon2: {
    width: (matrics.screenAverage * 4.5) / 100,
    height: (matrics.screenAverage * 4.5) / 100,
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: '8%',
    marginBottom: 15,
    marginTop: '13%',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    flex: 1,
    borderRadius: 20,
    marginRight: '2%',
    borderColor: colors.baseBlack,
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 0.5) / 100,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 0,
    color: colors.baseBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
  },
  searchIconContainer: {
    paddingLeft: 10,
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: '#a0a0a0',
  },
  countView: {
    position: 'absolute',
    right: -5,
    top: -5,
    backgroundColor: colors.baseBlack,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  count: {
    color: 'white',
    fontSize: fontSize.font11,
    fontWeight: '800',
    fontFamily: fontType.NunitoRegular,
  },
  filterButton: {
    alignItems: 'flex-end',
  },
  filterIcon: {
    width: 30,
    height: 30,
    marginLeft: '4%',
  },
  tab: {
    padding: 10,
    marginHorizontal: 10,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: 'black',
  },
  tabText: {
    fontSize: fontSize.font18,
    color: colors.baseBlack,
    fontFamily: fontType.NunitoRegular,
  },
  activeTabText: {
    color: 'black',
    fontWeight: 'bold',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginRight: '5%',
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  messageCard: {
    marginHorizontal: '5%',
    marginVertical: '2%',
  },
  locationCard: {
    marginHorizontal: '5%',
    marginVertical: '2%',
  },
  contactCard: {
    marginHorizontal: '5%',
    marginVertical: '2%',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 20,
  },
  cardContent: {
    marginLeft: 10,
    flex: 1,
  },
  name: {
    fontWeight: '700',
    fontSize: fontSize.font18,
    color: colors.pureBlack,
    fontFamily: fontType.NunitoSemiBold,
  },
  content: {
    fontSize: fontSize.font12,
    color: colors.pureBlack,
    fontFamily: fontType.NunitoLight,
    marginTop: '5%',
  },
  time: {
    color: 'gray',
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
  },
});

export default BriefsScreen;
