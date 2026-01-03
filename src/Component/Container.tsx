import React from "react";
import { View, ScrollView, StyleSheet, StatusBar, Text, TextInput, KeyboardAvoidingView, Platform } from "react-native"
import { colors, matrics } from "../Theme";
import { SafeAreaView } from "react-native-safe-area-context";


const Container = (props: any) => {

  const {
    children
  } = props


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <StatusBar backgroundColor={colors.inputBg} barStyle={"dark-content"} />
        <ScrollView keyboardShouldPersistTaps="handled" 
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}>
          <View style={styles.contentStyle}>
            {children}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  )

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.inputBg, }}>
      <KeyboardAvoidingView
        behavior="padding"
        style={{ flex: 1, backgroundColor: colors.inputBg, }}>
        <StatusBar backgroundColor={colors.inputBg} barStyle={"dark-content"} />
        <ScrollView keyboardShouldPersistTaps="handled">
          <View style={styles.container}>
            {children}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default Container

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0000007A",
  },

  contentStyle: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: (matrics.screenWidth * 5) / 100,
    marginVertical: (matrics.screenWidth * 5) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
  },
});