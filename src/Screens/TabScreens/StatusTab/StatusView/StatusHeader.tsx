import {Alert, Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Icons, colors, fontSize, fontType, url} from '../../../../Theme';
import {CustomImage} from '../../../../Component';
import Image from '../../../../Component/Image';
import {formatStatusDate} from '../StatusRedux/StatusUtils';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
  MenuProvider,
} from 'react-native-popup-menu';

const StatusHeader = ({
  onBack,
  image,
  name,
  date,
  type,
  onOpenMenu,
  onCloseMenu,
  onSelectOption
}: any) => {
  
  return (
    <MenuProvider>
     
      <View style={[styles.header]}>
        <Pressable onPress={onBack}>
          <CustomImage
            source={Icons.backIcon}
            style={styles.backIcon}
            tintColor={colors.white}
            resizeMode="contain"
          />
        </Pressable>
        <Image
          style={styles.headerImage}
          source={{uri: url.ImageURL + image}}
        />
        <View style={styles.titleView}>
          <Text style={styles.headerTitle}>{name}</Text>
          <Text style={styles.lastSeenTitle}>{formatStatusDate(date)}</Text>
        </View>
         <Menu onOpen={onOpenMenu} onClose={onCloseMenu}>
        <MenuTrigger>
          <CustomImage
            source={Icons.dot}
            style={styles.moreIcon}
            tintColor={colors.white}
          />
        </MenuTrigger>
        {type === "owner" ?
         <MenuOptions  customStyles={optionsStyles}>
         {/* <MenuOption onSelect={()=>onSelectOption("edit")}>
           <Text
             style={styles.menu_text}>
             Edit
           </Text>
         </MenuOption> */}
         <MenuOption onSelect={()=>onSelectOption("share")}>
           <Text
             style={styles.menu_text}>
             Share
           </Text>
         </MenuOption>
         <MenuOption onSelect={()=>onSelectOption("delete")}>
           <Text
             style={styles.menu_text}>
             Delete
           </Text>
         </MenuOption>
        
       </MenuOptions>:
        <MenuOptions  customStyles={optionsStyles}>
        {/* <MenuOption onSelect={()=>onSelectOption("mute")}>
          <Text
            style={styles.menu_text}>
            Mute
          </Text>
        </MenuOption> */}
        <MenuOption onSelect={()=>onSelectOption("share")} >
          <Text
            style={styles.menu_text}>
            Share
          </Text>
        </MenuOption>
        <MenuOption onSelect={()=>onSelectOption("profile")}>
          <Text
            style={styles.menu_text}>
            View Profile
          </Text>
        </MenuOption>
      </MenuOptions>
      }
      </Menu>
      </View>
    </MenuProvider>
  );
};

export default StatusHeader;

const optionsStyles = {
  optionsContainer: {
    borderRadius: 10,
    marginTop: 30,
    padding: 5,
  },
  optionWrapper: {
  
  },
  optionTouchable: {
    underlayColor: 'gold',
    activeOpacity: 70,
  },
  optionText: {
    color: 'brown',
  },
};

const styles = StyleSheet.create({
  header: {
    height: 55,
    flexDirection: 'row',
    paddingHorizontal: 15,
    alignItems: 'center',
    // backgroundColor:"black"
  },
  eyeIcon: {
    height: 25,
    width: 25,
    marginRight: 3,
    position: 'absolute',
    right: 20,
    top: 10,
    zIndex:999,
  },
  menu_text:{
    padding: 5,
    color: colors.pureBlack,
  },
  headerImage: {
    height: 40,
    width: 40,
    borderRadius: 40 / 2,
    marginHorizontal: 15,
  },

  headerTitle: {
    color: colors.white,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },

  lastSeenTitle: {
    color: colors.white,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoSemiBold,
  },

  moreIcon: {
    height: 20,
    width: 20,
  },

  backIcon: {
    height: 18,
    width: 18,
  },

  titleView: {
    flex: 1,
  },
});
