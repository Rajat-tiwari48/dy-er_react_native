import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet, Text} from 'react-native';
import HeaderBack from '../components/HeaderBack';
import SearchBar from '../components/SearchBar';
import ServiceCard from './ServiceCard';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

interface Provider {
  id: number;
  name: string;
  type: string;
  distance: string;
  rating: number;
  reviews: number;
  description: string;
  image: string;
}

interface Props {
  route: any;
}

const ServicesListingScreen: React.FC<Props> = ({route}) => {
  const {category, providers}: {category: string; providers: Provider[]} =
    route.params;

  const [searchText, setSearchText] = useState(category);
  const [filteredData, setFilteredData] = useState<Provider[]>(providers);

  useEffect(() => {
    filterProviders();
  }, [searchText]);

  const filterProviders = () => {
    const result = providers.filter(
      item =>
        item.type.toLowerCase().includes(searchText.toLowerCase()) ||
        item.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredData(result);
  };

  return (
    <View style={styles.container}>
      <HeaderBack title="Services Near me" />

      <View style={styles.searchWrapper}>
        <SearchBar
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search services"
        />
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({item}) => <ServiceCard item={item} />}
        ListEmptyComponent={
          <Text style={styles.noData}>No providers found</Text>
        }
      />
    </View>
  );
};

export default ServicesListingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  searchWrapper: {
    paddingHorizontal: 15,
    marginTop: 8,
    marginBottom: 10,
  },
  noData: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: fontSize.font14,
    color: Colors.hex_949494,
  },
});
