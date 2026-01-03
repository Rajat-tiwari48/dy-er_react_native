import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import mainStyle from '../../../Theme/Styles';
import { Icons, colors, fontSize, fontType, matrics } from '../../../Theme';
import { useNavigation } from '@react-navigation/native';
import { CustomImage } from '../../../Component';

const TimelineSearch = React.memo(() => {


    // console.log("=========== TimelineSearch ===============");
    
    const navigation:any = useNavigation()

    return (
        <View
            style={mainStyle.topBlankView}>
            <Pressable style={styles.searchView} onPress={() => navigation.navigate("MasterSearch")}>
                <TextInput
                    placeholder="Search Nearby Services, Old Friends Magically"
                    placeholderTextColor={colors.baseBlack}
                    style={styles.searchInputStyle}
                    editable={false}
                />
                <CustomImage
                    source={Icons.search}
                    style={styles.searchIcon}
                    tintColor={colors.baseBlack}
                />
            </Pressable>
        </View>
    )
});

export default TimelineSearch

const styles = StyleSheet.create({
    searchView: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1.8,
        borderRadius: 20,
        borderColor: colors.baseBlack,
        marginHorizontal: matrics.screenAverage * 4 / 100,
        paddingHorizontal: matrics.screenAverage * 2 / 100,
        paddingVertical: matrics.screenAverage * 0.5 / 100
    },
    searchInputStyle: {
        flex: 1,
        paddingVertical: 0,
        color: colors.baseBlack,
        fontSize: fontSize.font14,
        fontFamily: fontType.NunitoRegular
    },
    searchIcon: {
        width: matrics.screenAverage * 4 / 100,
        aspectRatio: 1 / 1
    }
})