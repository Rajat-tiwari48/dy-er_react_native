import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Colors from "../Theme/Colors";
import FocusAwareStatusBar from "./FocusAwareStatusBar";

const Container = ({ children, backgroundColor = Colors.hex_fff }: any) => {
  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top', 'bottom']}>
        <FocusAwareStatusBar backgroundColor={backgroundColor} barStyle={"dark-content"} />
        <ScrollView keyboardShouldPersistTaps="handled"
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}>
          <View style={styles.contentStyle}>
            {children}
          </View>
        </ScrollView>
    </SafeAreaView>
  );
};

export default Container;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
  },
  contentStyle: {
    flex: 1,
  },
});