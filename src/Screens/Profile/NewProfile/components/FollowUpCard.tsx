import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { useNavigation } from '@react-navigation/native';


interface FollowUpCardProps {
  name: string;
  profilePic: string;
  status: "Passed" | "Pending";
  date: string;
  time: string;
  message: string;
  followUpSetOn: string;
}

const FollowUpCard: React.FC<FollowUpCardProps> = ({
  name,
  profilePic,
  status,
  date,
  time,
  message,
  followUpSetOn,
}) => {
  const statusColor = status === "Passed" ? "#D1FADF" : "#FEE4E2";
  const statusTextColor = status === "Passed" ? "#027A48" : "#B42318";
    const navigation = useNavigation<any>();
  

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.profileRow}>
          <Image source={{ uri: profilePic }} style={styles.profilePic} />
          <Text style={styles.name}>{name}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={[styles.statusText, { color: statusTextColor }]}>
            {status}
          </Text>
        </View>
      </View>

      <Text style={styles.dateText}>
        on <Text style={styles.bold}>{date}</Text> at{" "}
        <Text style={styles.bold}>{time}</Text>
      </Text>

      <Text style={styles.messageText}>{message}</Text>

      <Text style={styles.followUpSet}>
        Follow-up set on <Text style={styles.bold}>{followUpSetOn}</Text>
      </Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>📞 Call</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {navigation.navigate('ChatUI')}} style={styles.btn}>
          <Text style={styles.btnText}>💬 Message</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreBtn}>
          <Text style={styles.moreText}>⋯</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  profilePic: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  name: {
    fontWeight: "600",
    fontSize: 15,
    color: "#111",
  },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  dateText: {
    marginTop: 8,
    color: "#444",
    fontSize: 13,
  },
  bold: {
    fontWeight: "600",
  },
  messageText: {
    marginTop: 8,
    color: "#555",
    lineHeight: 18,
  },
  followUpSet: {
    marginTop: 8,
    color: "#777",
    fontSize: 12,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  btn: {
    flex: 1,
    backgroundColor: "#F2F4F7",
    marginRight: 8,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  btnText: {
    color: "#000",
    fontWeight: "500",
  },
  moreBtn: {
    width: wp("10%"),
    alignItems: "center",
    justifyContent: "center",
  },
  moreText: {
    fontSize: 24,
    color: "#666",
  },
});

export default FollowUpCard;
