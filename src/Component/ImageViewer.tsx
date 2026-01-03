import React from 'react';
import { View , StyleSheet , Text, Pressable } from 'react-native';
import ImageViewer from 'react-native-image-zoom-viewer';
import { Icons } from '../Theme';
import CustomImage from './CustomImage';
import { useNavigation } from '@react-navigation/native';

interface ImageViewer1Props {
  route : any
}

const ImageViewer1: React.FC<ImageViewer1Props> = (props) => 
{
  const { route } = props;

  const navigation = useNavigation()

  const { data } = route.params

  const url = `${data}`;

  const images = [
    {
      url: url,
      props: {},
    },
  ];

  const onPress = () =>
  {
    navigation.goBack()
  }

  const _renderHeader = () => {
    return (
      <Pressable onPress={onPress} style={styles.iconView}>
        <CustomImage source={Icons.close} style={styles.iconStyle} tintColor="white"/>
      </Pressable>
    );
  };

  return(
    <View style={styles.containerStyle}>
     <ImageViewer
      imageUrls={images}
      renderIndicator={() => <Text></Text>}
      renderHeader={_renderHeader} />
    </View>
  )
}

export default ImageViewer1;

const styles = StyleSheet.create({

  containerStyle: {
    flex: 1,
    backgroundColor: "black",
  },
  loaderView: {
    position: 'absolute',
    left: 0, right: 0, top: 0,
    bottom: 0,
    height: "100%",
    width: "100%",
  },
  iconView: {
    position: "absolute",
    top: 20,
    right: 20,
    elevation: 2,
    zIndex: 299,
  },
  iconStyle: {
    height:30,
    width:30
  },

});

