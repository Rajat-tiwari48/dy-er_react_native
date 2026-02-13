import { Alert, Linking, StyleSheet, Text } from "react-native";
import { View } from "react-native";
import { colors, fontSize, fontType, matrics } from "../../Theme";
import Colors from "../../Theme/Colors";

const TextWithLinks = ({ text,ifsender}:any) => {
    // Split text into parts where URLs are made clickable
    // console.log("ifsender",ifsender);
    
    const parts = text.split(/(https?:\/\/[^\s]+)/g).filter((part:any) => part);

    const openURL = (url:any) => {
        Linking.canOpenURL(url)
          .then((supported) => {
            if (supported) {
              Linking.openURL(url);
            } else {
              Alert.alert("Error", `Unable to open URL: ${url}`);
            }
          })
          .catch(err => console.error('An error occurred', err));
      };
      
  
    return (
      <View style={styles.container}>
      {parts.map((part: any, index: any) => {
        // Regex to find URLs but also allow splitting without losing text
        const splitParts = part.split(/(\bhttps?:\/\/[^\s]+|\bwww\.[^\s]+)/gi);
    
        return splitParts.map((splitPart:any, i:any) => {
          if (splitPart.match(/^\b(https?:\/\/[^\s]+|www\.[^\s]+)\b$/gi)) {
            return (
              <Text
                key={`${index}-${i}`}
                style={[styles.link, { color: ifsender ? colors.pureBlack : Colors.hex_cccccc }]}
                onPress={() => openURL(splitPart.startsWith("www.") ? `https://${splitPart}` : splitPart)}
              >
                {splitPart}
              </Text>
            );
          } else {
            return (
              <Text key={`${index}-${i}`} style={[styles.text, { color: ifsender ? colors.pureBlack : Colors.hex_cccccc }]}>
                {splitPart}
              </Text>
            );
          }
        });
      })}
    </View>
    
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      marginHorizontal: (matrics.screenAverage * 2) / 100,
    },
    text: {
        color: colors.green,
        fontSize:fontSize.font15,
        fontFamily:fontType.NunitoRegular,

    },
    link: {
      color: colors.lightBlue,
      fontSize:fontSize.font15,
      fontFamily:fontType.NunitoRegular,
      flexDirection:'row',
      textDecorationLine: 'underline',
    },
  });
  
  export default TextWithLinks;
  