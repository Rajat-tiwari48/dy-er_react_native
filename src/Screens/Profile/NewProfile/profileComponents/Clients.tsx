import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import SavedIcon from '../../../../Assets/icn/SavedIcon.svg';
import ClicksIcon from '../../../../Assets/icn/ClicksIcon.svg';
import ScanIcon from '../../../../Assets/icn/ScanIcon.svg';
import InfoIcon from '../../../../Assets/icn/InfoIcon.svg';
import CallIcon from '../../../../Assets/icn/caller.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

export interface Client {
  id: string;
  name: string;
  location: string;
  image?: string;
}

interface ClientsSectionProps {
  clients: Client[];
}

const ClientsSection: React.FC<ClientsSectionProps> = ({clients}) => {
  const handlePress = (client: Client) => {
    console.log('Client Profile:', client.name);
  };

  const renderClient = ({item}: {item: Client}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handlePress(item)}
      activeOpacity={0.8}>
      <Image
        source={
          item.image
            ? {uri: item.image}
            : require('../../../../Assets/Images/photo1.png') // fallback image
        }
        style={styles.avatar}
      />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>{item.location}</Text>
      </View>

      <Icon name="chevron-forward-outline" size={24} color={Colors.hex_3D3D3D} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={clients}
        renderItem={renderClient}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

export default ClientsSection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
  },
  listContainer: {
    paddingVertical: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.f5,
    borderRadius: 24,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  avatar: {
    width: 37,
    height: 37,
    borderRadius: 12,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: fontSize.font16,
    fontWeight: '600',
    color: Colors.hex_3D3D3D,
    fontFamily: fontType.Manrope,
  },
  location: {
    fontSize: fontSize.font12,
    color: Colors.hex_3D3D3D,
    fontFamily: fontType.Manrope,
  },
});
