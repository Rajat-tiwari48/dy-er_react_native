import React from "react";
import { View, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import FollowUpCard from "./components/FollowUpCard";
import Colors from "../../../Theme/Colors";
import { fontSize } from "../../../Theme/Fonts";

const FollowUpScreen = () => {
  const followUps: {
    name: string;
    profilePic: string;
    status: "Passed" | "Pending";
    date: string;
    time: string;
    message: string;
    followUpSetOn: string;
  }[] = [
    {
      name: "Anshul Bansal",
      profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
      status: "Passed",
      date: "01-10-2025",
      time: "09:45 am",
      message:
        "Follow up message for the user, Follow up message for the user, Follow up message for the user",
      followUpSetOn: "01-08-2025 at 10:15 am",
    },
    {
      name: "Tom Gerald",
      profilePic: "https://randomuser.me/api/portraits/men/45.jpg",
      status: "Passed",
      date: "01-10-2025",
      time: "09:45 am",
      message: "Follow up message for the user",
      followUpSetOn: "01-08-2025 at 10:15 am",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Follow-ups</Text>

      <TextInput
        placeholder="Search follow-ups"
        style={styles.searchInput}
        placeholderTextColor={Colors.hex_999}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {followUps.map((item, index) => (
          <FollowUpCard key={index} {...item} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_F9FAFB,
    padding: 16,
  },
  header: {
    fontSize: fontSize.font18,
    fontWeight: "700",
    marginBottom: 8,
  },
  searchInput: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.hex_E5E7EB,
  },
});

export default FollowUpScreen;
