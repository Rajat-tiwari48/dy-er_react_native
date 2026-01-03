import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import Image from '../../Component/Image';
import { Icons, Images } from '../../Theme';

const SettingListView = () => {
  return (
    <View style={styles.container}>
      <View style={styles.box1}>
        <View>
          <Image
            source={Images.dummy1}
            style={styles.dummy}
            type="1"
            resizeMode="contain"
          />
        </View>
        <View>
            <Text>783476342</Text>
            <Text>84u3289723</Text>
        </View>
      </View>
      <View style={styles.box2}>
      <Image
            source={Icons.saved}
            style={styles.saved}
            type="1"
            resizeMode="contain"
          />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '15%',
    width: '80%',
    backgroundColor: 'white',
    flexDirection:'row'
  },
  dummy:{
    width:50,
    height:50
    
  },
  saved:{
    width:30,
    height:30
  },
  box1:{
    flexDirection:'row'
  },
  box2:{
   
  }

});

export default SettingListView;
