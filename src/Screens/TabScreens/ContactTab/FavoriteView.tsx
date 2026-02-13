import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { colors, fontSize, fontType, matrics } from '../../../Theme';
import { useDispatch, useSelector } from 'react-redux';
import { FavouriteList } from '../../../Component';
import { UPDATE_FREQUENT_STATUS } from '../../../Redux/Constants';
import {checkContactInLocalDBNum, getContactInLocalDB, getContactInLocalDBWithNumber} from '../../../LocalDB/ContactDB';
import Frequent from '../../../Component/Frequent';
import { normalizePhoneNumber } from '../../../Utils';


const FavoriteView = React.memo(() => {

    const dispatch = useDispatch()
    const favouriteContact = useSelector((state: any) => state.deviceData.favouriteContact)
    const frequentContacts = useSelector((state: any) => state.deviceData.frequentContacts)
    const contactData = useSelector((state: any) => state.deviceData.contactData)

    // console.log("frequentContacts",JSON.stringify(frequentContacts));
    
    const checkAllNumbersInDB = (data: any) => {
        const normalizedNumber = normalizePhoneNumber(data);
        // console.log('nor num', normalizedNumber);
    
        if (checkContactInLocalDBNum(normalizedNumber)) {
            // alert("normal");
            
          return normalizedNumber;
        }
        if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
            // alert("+91");
          return `+91${normalizedNumber}`;
        }
        if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
            // alert("0");
          return `0${normalizedNumber}`;
        }
        return false;
      };

    for (var frequentContact of frequentContacts) {

        let numbr = checkAllNumbersInDB(frequentContact.phoneNumber);

             
        let data = getContactInLocalDBWithNumber(numbr);

        if(data != null && data.profile != null)
          frequentContact.profile= data.profile;
          frequentContact.firstName= data?.firstName;
          frequentContact.lastName= data?.lastName;
    }
    

    // console.log("freq",JSON.stringify(frequentContacts));
    const status = useSelector((state: any) => state.deviceData.isFrequentSelected)

    const onUpdateStatus = (bool: boolean) => {
        if (bool !== status)
            dispatch({ type: UPDATE_FREQUENT_STATUS, data: bool })
    }

    return (
        <>
            <View style={styles.contentView}>
                <Text style={!status ? styles.unselectedFav : styles.selectedFav} onPress={() => onUpdateStatus(true)}>
                    Frequent
                </Text>
                <Text style={!status ? styles.selectedFav : styles.unselectedFav} onPress={() => onUpdateStatus(false)}>
                    Favorites
                </Text>
            </View>
            {!status ? 
            <FavouriteList
             data={ favouriteContact }
             status={status}
            />
            :
            <Frequent
             data={ frequentContacts}
             status={status}
            />
            }
        </>
    )
});

export default FavoriteView

const styles = StyleSheet.create({

    contentView:
    {
        flexDirection: "row",
        marginBottom: matrics.screenWidth * 0.5 / 100,
        marginTop: matrics.screenWidth * 1 / 100,
        justifyContent: "flex-end",
        marginRight: matrics.screenWidth * 10 / 100,
        
    },

    selectedFav: {
        color: colors.baseBlack,
        fontSize: fontSize.font12,
        fontFamily: fontType.manrope_bold,
        marginLeft: matrics.screenWidth * 2 / 100,
        paddingTop:'3%',
        paddingBottom:'3%',
        paddingLeft:'5%',
        paddingRight:'5%',
      
      
    },

    unselectedFav: {
        color: colors.dimBlack,
        fontSize: fontSize.font12,
        fontFamily: fontType.NunitoRegular,
        marginLeft: matrics.screenWidth * 2 / 100,
        paddingTop:'3%',
        paddingBottom:'3%',
        paddingLeft:'5%',
        paddingRight:'5%',
       
       
    }
})