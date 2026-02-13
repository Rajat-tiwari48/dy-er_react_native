import React, { } from 'react';
import { View, Text, Pressable, StyleSheet, Platform, NativeModules } from 'react-native';
import { fontSize, fontType, matrics, url } from '../Theme';
import CustomImage from './CustomImage';
import mainStyle from '../Theme/Styles';
import CustomButton from './CustomButton';
import Colors from "../Theme/Colors";

const profilePic = (item: any) => {
    // Check if the item has a profile picture
    if (item.profile && item.profile.length > 0) {
      // Further check if the profile should be taken from the business user
      if (item.fromBusinessUser && item.businessUser && item.businessUser.profile) {
        return { uri: url.ImageURL + item.businessUser.profile };
      } else {
        return { uri: url.ImageURL +item.profile};
      }
    } else {
      // If no profile, return the first letter of the firstName or a placeholder
      return (item.firstName || ' ')[0];
    }
  };


  const onSwipeLeft = (item:any) => {

    console.log("left",item)

    if (Platform.OS === 'android') {
      console.log("num",item.primaryPhoneNumber);
      
      NativeModules.DemoClass.MakeACall(item.primaryPhoneNumber, '0');
    }
  };

const ContactItem = React.memo(({ item, isFirst, isLast, openProfile , isFirstIndex , openProfileImage,status } : any) => {        


  const leftContent = (
    <View style={styles.leftView}>
      <Text style={styles.leftText}>
        Calling from
      </Text>
      <Text style={styles.simText}>
        Sim1
      </Text>
    </View>
  );


  const rightContent = (
    <View style={[styles.leftView,{ alignItems: 'flex-start'}]}>
      <Text style={[styles.leftText,{textAlign: 'left',marginLeft:'5%'}]}>
        Calling from
      </Text>
      <Text style={[styles.simText,{ marginLeft:'10%'}]}>
        Sim2
      </Text>
    </View>
  );

   return (
    <View>
        {isFirst && (
            <Text style={[mainStyle.favorites,isFirstIndex &&styles.itemFirstIndex]}>{(item.name || ' ')[0]}</Text>
        )}
         {/* <Swipeable   
            leftContent={leftContent}
            rightContent={rightContent}
            onLeftActionRelease={() => onSwipeLeft(item)}
            onRightActionRelease={() => onSwipeLeft(item)}> */}
        <CustomButton
            style={[
                styles.itemContainer,
                isFirst && styles.itemFirst,
                isLast && styles.itemLast,
            ]}
            onPress={() => openProfile(item)} >
                 
            <View style={mainStyle.contactListView}>
                <Pressable style={mainStyle.profileImageView} onPress={() => openProfileImage(item)} >
                <CustomImage
                        type={ "letter"}
                        source={profilePic(item)}  // Directly use the profilePic function return value
                        style={item.isStatus ? mainStyle.profileTextWithStatus : mainStyle.profileText}
                        title={(item.firstName || '')[0]}/>
                </Pressable>
                {item.name &&
                    <View style={mainStyle.centerView}>
                        <Text style={mainStyle.contactName}>{item.name || ''} {item.lastName || ''}</Text>
                        {/* <Text style={mainStyle.contactName}>{"profileType "}{item.profileType}</Text> */}

                        <Text style={mainStyle.myStatusText}>{status}</Text>
                    </View>
                }
            </View>
            
        </CustomButton>
        {/* </Swipeable> */}
    </View>
)});

export default ContactItem

const styles = StyleSheet.create(
    {
        itemContainer: {
            width: '90%',
            backgroundColor: 'white',
            alignSelf: 'center',
            flexDirection: 'row',
        },
        itemFirst: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
        },
        itemLast: {
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
        },

        itemFirstIndex : 
        {
            marginTop:0,
            marginBottom: (matrics.screenWidth * 1) / 100,
        },
        leftView: {
          backgroundColor: Colors.rgba_0_119_12_03, // Set background color with opacity
          flex: 1,
          justifyContent: 'center', // Centers content vertically
          alignItems: 'flex-end', // Aligns content to the right
          paddingRight: '10%', // Adds some right padding to keep the text away from the edge
        },
        leftText: {
          color: 'black',
          textAlign: 'right',
          fontFamily: fontType.NunitoRegular,
          fontSize: fontSize.font16,
          fontWeight:'500',
          lineHeight: 24, // Space between lines
        },
        simText: {
          color: 'black',
          textAlign: 'center', // Centers Sim1 text horizontally
          fontFamily: fontType.NunitoRegular,
          fontWeight:'800',
          fontSize: fontSize.font16,
          marginRight:'5%'
        },
    }
)