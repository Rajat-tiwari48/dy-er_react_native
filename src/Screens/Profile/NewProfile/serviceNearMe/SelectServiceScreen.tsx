import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import HeaderBack from '../components/HeaderBack';

interface Provider {
  id: number;
  name: string;
  type: string;
  distance: string;
  image: string;
}

interface Props {
  route: {params: {category: string; providers: Provider[]}};
  navigation: any;
}

const SelectServiceScreen: React.FC<Props> = ({route, navigation}) => {
  const {category, providers} = route.params;
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.overlay}>
      {/* Center Floating Box */}
      <View style={styles.box}>
        <Text style={styles.title}>
          You last called following businesses for{' '}
          <Text style={styles.highlight}>"{category}"</Text>
        </Text>

        <Text style={styles.subTitle}>Select whose services you availed:</Text>

        {/* Scrollable Provider List */}
        <FlatList
          data={providers}
          style={{maxHeight: 220}} // Limit height so UI stays modal-like
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => (
            <TouchableOpacity
              style={[
                styles.card,
                selected === item.id && {borderColor: '#000'},
              ]}
              onPress={() => setSelected(item.id)}>
              {/* Custom Radio */}
              <View
                style={[
                  styles.radioOuter,
                  selected === item.id && styles.radioOuterActive,
                ]}>
                {selected === item.id && <View style={styles.radioInner} />}
              </View>

              <Image source={{uri: item.image}} style={styles.image} />

              <View style={{flex: 1}}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.detail}>
                  {item.type} • {item.distance} away
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Missing option */}
        <TouchableOpacity
          style={styles.notFoundBtn}
          onPress={() =>
            navigation.navigate('RateService', {provider: null, category})
          }>
          <Text style={styles.notFoundText}>Desired service not found!</Text>
        </TouchableOpacity>

        {/* Footer buttons */}
        <View style={styles.footer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.later}>Ask me later</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.nextBtn, !selected && {opacity: 0.4}]}
            disabled={!selected}
            onPress={() =>
              navigation.navigate('RateService', {
                provider: providers.find(p => p.id === selected),
                category,
              })
            }>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SelectServiceScreen;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)', // Semi blur background
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  box: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    elevation: 10,
  },

  title: {
    fontFamily: 'Manrope',
    fontSize: 15,
    color: '#3D3D3D',
    marginBottom: 6,
  },

  highlight: {
    fontFamily: 'Manrope',
    fontWeight: '700',
    color: '#000',
  },

  subTitle: {
    fontFamily: 'Manrope',
    fontSize: 14,
    color: '#6D6D6D',
    marginBottom: 14,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#FAFAFA',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginBottom: 10,
  },

  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#B8B8B8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  radioOuterActive: {
    borderColor: '#000',
  },

  radioInner: {
    width: 10,
    height: 10,
    backgroundColor: '#000',
    borderRadius: 5,
  },

  image: {
    width: 46,
    height: 46,
    borderRadius: 10,
    marginRight: 10,
  },

  name: {
    fontFamily: 'Manrope',
    fontWeight: '600',
    fontSize: 14,
    color: '#333',
  },

  detail: {
    fontFamily: 'Manrope',
    fontSize: 12,
    color: '#7B7B7B',
    marginTop: 2,
  },

  notFoundBtn: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginVertical: 14,
  },

  notFoundText: {
    fontFamily: 'Manrope',
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  later: {
    fontFamily: 'Manrope',
    fontSize: 14,
    color: '#6D6D6D',
    textDecorationLine: 'underline',
  },

  nextBtn: {
    backgroundColor: '#292929',
    paddingVertical: 12,
    paddingHorizontal: 70,
    borderRadius: 16,
  },

  nextText: {
    fontFamily: 'Manrope',
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
