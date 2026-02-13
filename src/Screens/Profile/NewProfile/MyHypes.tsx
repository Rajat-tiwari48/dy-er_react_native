import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import MultiRingAvatar from "./components/MultiRingAvatar";
import FloatingActionMenu from "./components/FloatingActionMenu";
import Colors from "../../../Theme/Colors";

const hypesData = [
  {
    id: 1,
    name: "0 Views",
    time: "Today • 5:47 am",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    total: 4,
    viewed: 0,
  },
  {
    id: 2,
    name: "3 Views",
    time: "Today • 2:51 am",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    total: 4,
    viewed: 3,
  },
];

const MyHypesScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Hypes</Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp("10%") }}
      >
        {hypesData.map((item) => (
          <View key={item.id} style={styles.card}>
            <MultiRingAvatar
              image={item.image}
              total={item.total}
              viewed={item.viewed}
              size={wp("13%")}
            />

            <View style={{ marginLeft: wp("3%"), flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>

            <TouchableOpacity style={styles.moreBtn}>
              <Image 
                source={require("../../../Assets/icn/3dots.png")} 
                style={{ width: 25, height: 25 }} 
              />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Floating Action Menu with Animation */}
      <FloatingActionMenu
        mainIcon={require("../../../Assets/icn/add.png")}
        color={Colors.hex_3D3D3D}
        bottomOffset={hp("10%")}  
        buttons={[
          {
            icon: require("../../../Assets/icn/hypesImg.png"),
            onPress: () => console.log("Image Hype"),
          },
          {
            icon: require("../../../Assets/icn/hypesText.png"),
            onPress: () => console.log("Text Hype"),
          },
        ]}
      />
    </View>
  );
};

export default MyHypesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    paddingHorizontal: wp("5%"),
    paddingTop: hp("3%"),
  },
  header: {
    fontSize: wp("5%"),
    fontWeight: "600",
    marginBottom: hp("2%"),
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp("2%"),
    backgroundColor: Colors.hex_fff,
  },
  name: {
    fontSize: wp("4%"),
    fontWeight: "500",
    color: Colors.hex_000,
  },
  time: {
    fontSize: wp("3.3%"),
    color: Colors.hex_888,
    marginTop: 2,
  },
  moreBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    justifyContent: "center",
    alignItems: "center",
  },
});