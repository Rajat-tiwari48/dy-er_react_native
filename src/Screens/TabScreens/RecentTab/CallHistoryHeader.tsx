import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Image from '../../../Component/Image';
import { Icons, colors, fontSize, fontType, matrics } from '../../../Theme';
import { useNavigation } from '@react-navigation/native';
import { CustomImage } from '../../../Component';

// Define a type for the component's props
type AppHeaderProps = {
  title: string;
  titleStyle:any;
  style:any
  onPressBack:()=>void
  onPressRight:()=>void
  rightIcon:any,
  image:string
};

const CallHistoryHeader: React.FC<AppHeaderProps> = ({ image , title , style , titleStyle , onPressBack , onPressRight,rightIcon }) => {
  return (
    <View style={[styles.container,style]}>
      <Pressable onPress={onPressBack}>
        <CustomImage source={Icons.greyHeart} style={styles.optionIcon} />
      </Pressable>
      <Text style={[styles.titleStyle,titleStyle]}>{title}</Text> 
      {rightIcon &&
      <Pressable onPress={onPressRight}>
       <Image source={rightIcon} style={styles.rightIcon} type="1" tintColor={colors.baseBlack}/>
      </Pressable>}
    </View>
  );
};

export default CallHistoryHeader;

const styles = StyleSheet.create({
  container: {
    height: 55,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center', // Center the text vertically
    paddingHorizontal:"5%",
  },


  backButton : 
  {
       height:30,
       width:30,
  },


  rightIcon : 
  {
       height:20,
       width:20,
       marginHorizontal:10
  },

  titleStyle:
  {
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoMedium,
    marginLeft: matrics.screenAverage * 4 / 100,
    flex:1
  },

  rightView:
  {
     flex:0.5,
     backgroundColor:"red",
     height:"100%"
  }
});
