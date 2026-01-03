import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { colors } from '../Theme';

const LoadingView = React.memo(() => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={"large"} color={colors.baseBlack} />
    </View>
  )
});

export default LoadingView

const styles = StyleSheet.create({

    container:
    {
        flex: 1, 
        justifyContent: "center",
        alignItems:"center"
    }
})