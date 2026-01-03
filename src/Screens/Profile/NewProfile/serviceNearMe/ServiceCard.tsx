import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {SERVICE_PROVIDERS} from '../data/serviceProviders';

interface Props {
  item: {
    name: string;
    type: string;
    distance: string;
    rating: number;
    reviews: number;
    description: string;
    image: string;
  };
}

const ServiceCard: React.FC<Props> = ({item}) => {
  const navigation = useNavigation<any>();

  const filteredProviders = SERVICE_PROVIDERS.filter(
    provider => provider.type.toLowerCase() === item.type.toLowerCase(),
  );

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('SelectService', {
          category: item.type,
          providers: filteredProviders,
        })
      }
      activeOpacity={0.8}
      style={styles.card}>
      {/* Image */}
      <Image source={{uri: item.image}} style={styles.icon} />

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.title}>{item.name}</Text>

          {/* ⭐ Rating pill */}
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingValue}>{item.rating.toFixed(1)}</Text>
            <Icon name="star" size={12} color="#fff" style={{marginLeft: 3}} />
          </View>

          <Text style={styles.reviewCount}>({item.reviews})</Text>
        </View>

        <Text style={styles.sub}>
          {item.type} • {item.distance} away
        </Text>

        <Text style={styles.desc} numberOfLines={1}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ServiceCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FAFAFA',
    padding: 14, // Original padding
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },

  icon: {
    width: 48,
    height: 48,
    borderRadius: 10,
    marginRight: 12,
  },

  content: {
    flex: 1,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    fontFamily: 'Manrope',
    fontWeight: '700',
    fontSize: 15,
    flex: 1,
    color: '#3D3D3D',
  },

  ratingBadge: {
    flexDirection: 'row',
    backgroundColor: '#3D3D3D',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  ratingValue: {
    color: '#fff',
    fontFamily: 'Manrope',
    fontSize: 11,
    fontWeight: '700',
  },

  reviewCount: {
    fontFamily: 'Manrope',
    fontSize: 11,
    color: '#3D3D3D',
    marginLeft: 6,
  },

  sub: {
    fontFamily: 'Manrope',
    fontSize: 12,
    color: '#292929',
    marginTop: 4,
  },

  desc: {
    fontFamily: 'Manrope',
    fontSize: 12,
    color: '#292929',
    marginTop: 2,
  },
});
