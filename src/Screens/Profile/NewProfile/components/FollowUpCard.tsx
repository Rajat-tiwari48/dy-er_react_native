import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { useNavigation } from '@react-navigation/native';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";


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
  const statusColor = status === "Passed" ? Colors.hex_D1FADF : Colors.hex_FEE4E2;
  const statusTextColor = status === "Passed" ? Colors.hex_027A48 : Colors.hex_B42318;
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
    backgroundColor: Colors.hex_fff,
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    shadowColor: Colors.hex_000,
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
    fontSize: fontSize.font15,
    color: Colors.hex_111,
  },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: fontSize.font12,
    fontWeight: "500",
  },
  dateText: {
    marginTop: 8,
    color: Colors.hex_444,
    fontSize: fontSize.font13,
  },
  bold: {
    fontWeight: "600",
  },
  messageText: {
    marginTop: 8,
    color: Colors.hex_555,
    lineHeight: 18,
  },
  followUpSet: {
    marginTop: 8,
    color: Colors.hex_777,
    fontSize: fontSize.font12,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  btn: {
    flex: 1,
    backgroundColor: Colors.hex_F2F4F7,
    marginRight: 8,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  btnText: {
    color: Colors.hex_000,
    fontWeight: "500",
  },
  moreBtn: {
    width: wp("10%"),
    alignItems: "center",
    justifyContent: "center",
  },
  moreText: {
    fontSize: fontSize.font24,
    color: Colors.hex_666,
  },
});

export default FollowUpCard;
