import React, {useState, useRef, useMemo, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  Pressable,
  PanResponder,
  PanResponderInstance,
} from 'react-native';

import {FlashList} from '@shopify/flash-list';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

import ContactCard from './components/ContactCard';
import SearchBar from './components/SearchBar';
import TabSelector from './components/TabSelector';
import AddIcon from '../../../Assets/icn/add.svg';
import Colors from "../../../Theme/Colors";

const alphabets = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

const dummyImg = 'https://cdn-icons-png.flaticon.com/512/847/847969.png';
const CONTACT_CARD_HEIGHT = hp(9);

const ContactsScreen: React.FC = () => {
  const navigation: any = useNavigation();
  const listRef = useRef<FlashList<any>>(null);

  // Take contacts from Redux (NOT from JSON)

  const loading = useSelector(
    (state: any) => state.deviceData.isContactsLoading,
  );
  const isLoaded = useSelector(
    (state: any) => state.deviceData.isContactsLoaded,
  );
  const allContacts = useSelector((state: any) => state.deviceData.contactData);
  console.log(
    '👀 ContactsScreen → isLoaded:',
    isLoaded,
    'len:',
    allContacts.length,
  );

  const [selectedTab, setSelectedTab] = useState('Saved');
  const [searchText, setSearchText] = useState('');
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const sidebarSize = useRef(screenHeight);

  //  Format contacts for UI

  type FormattedContact = {
    id: string;
    name: string;
    raw: any;
  };

  const formattedContacts = useMemo<FormattedContact[]>(() => {
    return allContacts
      .map(
        (c: any): FormattedContact => ({
          id: String(c.recordID ?? c.phoneNumber ?? ''),
          name: String(`${c.firstName || ''} ${c.lastName || ''}`).trim(),
          raw: c,
        }),
      )
      .sort((a: FormattedContact, b: FormattedContact) =>
        a.name.localeCompare(b.name),
      );
  }, [allContacts]);

  // Search
  const filtered = useMemo(() => {
    const q = searchText.toLowerCase();
    return formattedContacts.filter(c => c.name.toLowerCase().includes(q));
  }, [formattedContacts, searchText]);

  // Alphabet index → list index mapping

  const indexMap = useMemo(() => {
    const map: Record<string, number> = {};

    filtered.forEach((item, index) => {
      const first = (item.name[0] || '#').toUpperCase();
      if (map[first] === undefined) map[first] = index;
    });

    return map;
  }, [filtered]);

  // Scroll to a specific letter

  const scrollToLetter = useCallback(
    (letter: string) => {
      setActiveLetter(letter);

      const index = indexMap[letter];
      if (index !== undefined) {
        listRef.current?.scrollToIndex({
          index,
          animated: true,
        });
      }
    },
    [indexMap],
  );

  // Sidebar drag handler

  const responder: PanResponderInstance = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: e => {
        const height = sidebarSize.current;
        const pos = Math.floor(
          e.nativeEvent.locationY / (height / alphabets.length),
        );
        const letter = alphabets[pos];
        if (letter) scrollToLetter(letter);
      },
      onPanResponderRelease: () => setActiveLetter(null),
    }),
  ).current;

  //  Render contact card

  const renderItem = useCallback(({item}: any) => {
    return (
      <ContactCard
        name={item.name}
        image={dummyImg}
        subtitle={item.raw.phoneNumber}
        onPress={() =>
          navigation.navigate('AddOrEditContact', {
            contact: item.raw,
            mode: 'edit',
          })
        }
      />
    );
  }, []);

  useEffect(() => {
    if (!loading) {
    }
  }, [loading]);

  /** -----------------------------------------------
   * 📱 Final UI
   * -----------------------------------------------
   */
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Contacts</Text>

        <Pressable
          style={styles.addButton}
          onPress={() => navigation.navigate('AddOrEditContact')}>
          <AddIcon width={22} height={22} />
        </Pressable>
      </View>

      <TabSelector
        tabs={['Saved', 'Groups', 'Blood Group', 'Old Friend']}
        selectedTab={selectedTab}
        onTabPress={setSelectedTab}
      />

      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search..."
      />

      <View style={{flex: 1, flexDirection: 'row'}}>
        <FlashList
          ref={listRef}
          data={filtered}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          estimatedItemSize={CONTACT_CARD_HEIGHT}
          removeClippedSubviews
          estimatedListSize={{
            height: screenHeight,
            width: screenWidth,
          }}
        />

        {/* A → Z Sidebar */}
        <View
          {...responder.panHandlers}
          style={styles.sidebar}
          onLayout={e => (sidebarSize.current = e.nativeEvent.layout.height)}>
          {alphabets.map(letter => (
            <Pressable
              key={letter}
              onPress={() => scrollToLetter(letter)}
              style={styles.alphaContainer}>
              <Text
                style={[
                  styles.alpha,
                  activeLetter === letter && styles.alphaActive,
                ]}>
                {letter}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Bubble while scrolling */}
        {activeLetter && (
          <View style={styles.bubble}>
            <Text style={styles.bubbleText}>{activeLetter}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default ContactsScreen;

/* ---------------------------------- Styles ---------------------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(2),
  },
  header: {fontSize: hp(3), fontWeight: '700'},

  addButton: {
    height: 40,
    width: 40,
    backgroundColor: Colors.f5,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sidebar: {
    position: 'absolute',
    right: 0,
    top: hp(6),
    bottom: hp(2),
    width: wp(8),
    justifyContent: 'center',
    alignItems: 'center',
  },

  alphaContainer: {paddingVertical: 2},
  alpha: {fontSize: hp(1.6), color: Colors.hex_777},
  alphaActive: {fontWeight: 'bold', color: Colors.hex_000},

  bubble: {
    position: 'absolute',
    left: screenWidth / 2 - 35,
    top: screenHeight / 2 - 35,
    width: 70,
    height: 70,
    backgroundColor: Colors.rgba_0_0_0_07,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubbleText: {
    color: Colors.hex_fff,
    fontSize: hp(2.8),
    fontWeight: '700',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {marginTop: 10, fontSize: hp(1.6), opacity: 0.6},
});
