import React from 'react';
import {View, Text, ScrollView, StyleSheet, Alert} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics} from '../../Theme';
import {Ripple} from '../../MiniLibs';
import {CommonActions} from '@react-navigation/native';
import {Button, Container} from '../../Component';
import mainStyle from '../../Theme/Styles';
import Image from '../../Component/Image';

const CongratsBusScreen = (props: any) => {
  const {navigation} = props;

  const onNext = () => {
    // Alert.alert("We are working on next module !")
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'BottomTabNavigator'}],
      }),
    );
    // setOpen(true)
  };
  return (
    <Container>
      <Text style={styles.congText}>Congratulations!</Text>
      <Text style={styles.adsFree}>
        Now Sky is the Limit for your Business to Shine.
      </Text>
      <Text style={styles.para}>
        You are now One Click Away from Customers around you.... no matter
        whether you are in their contact list or not.
      </Text>
      <Text style={styles.para}>
        Upload Offers and Announcements in your Status, we will help you to grow
        your Business with better Customer Reach than ever.
      </Text>
      <Text style={styles.para}>
        Enjoy Collaboration with new Customers and get better opportunities in
        your Profession.
      </Text>
      {/* <Text style={styles.para}>Let’s enter a new journey of impressive experience.</Text> */}
      <View style={{flex: 1, justifyContent: 'flex-end'}}>
        <Button
          title="Go"
          buttonExtStyle={{marginVertical: (matrics.screenWidth * 8) / 100}}
          onPress={onNext}
        />
      </View>
    </Container>
  );
};

export default CongratsBusScreen;

const styles = StyleSheet.create({
  container: {
    minHeight: matrics.screenHeight,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  h2: {
    fontSize: fontSize.font22,
    fontWeight: '700',
    color: colors.pureBlack,
  },
  h1: {
    fontSize: fontSize.font26,
    fontWeight: '800',
    color: colors.pureBlack,
  },
  congText: {
    fontSize: fontSize.font26,
    fontFamily: fontType.NunitoBold,
    color: colors.baseBlack,
    marginBottom: (matrics.screenWidth * 6) / 100,
    marginTop: (matrics.screenWidth * 15) / 100,
  },
  adsFree: {
    fontSize: fontSize.font20,
    marginTop:'15%',
    fontFamily: fontType.NunitoBold,
    color: colors.lightBlack,
    width: (matrics.screenWidth * 74) / 100,
    marginVertical: (matrics.screenWidth * 4) / 100,
  },
  para: {
    fontSize: fontSize.font16,
    color: colors.gray,
    fontFamily: fontType.NunitoLight,
    width: (matrics.screenWidth * 74) / 100,
    marginVertical: (matrics.screenWidth * 4) / 100,
    textAlign: 'justify',
  },
});
