// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   Modal,
//   Dimensions,
// } from "react-native";
// import { widthPercentageToDP as wp } from "react-native-responsive-screen";

// import HypeCard from "./components/HypeCard";
// import MultiRingAvatar from "./components/MultiRingAvatar";
// import FloatingActionMenu from "./components/FloatingActionMenu";

// import { initialHypes, myHype } from "./data/hypesData";

// // Define type locally instead of importing
// type HypeItem = {
//   name: string;
//   image: string;
//   time: string;
//   total: number;
//   viewed: number;
// };

// const HypesScreen: React.FC<{ navigation?: any }> = ({ navigation }) => {
//   const [hypes, setHypes] = useState<HypeItem[]>(initialHypes);
//   const [selectedHype, setSelectedHype] = useState<HypeItem | null>(null);

//   // Function to handle hype press
//   const handlePressHype = (index: number) => {
//     setHypes((prev) => {
//       const updated = [...prev];
//       const hype = { ...updated[index] };

//       if (hype.viewed < hype.total) {
//         hype.viewed += 1; // increment viewed count
//         updated[index] = hype;
//         setSelectedHype(hype); // show modal
//       } else {
//         setSelectedHype(hype); // still show modal for info
//       }
//       return updated;
//     });
//   };

//   const onNext = () => {
//     navigation.navigate("MyHypesScreen");
//   };

//   const latest = hypes.filter((h) => h.viewed < h.total);
//   const viewed = hypes.filter((h) => h.viewed >= h.total);

//   return (
//     <View style={styles.container}>
//       <ScrollView showsVerticalScrollIndicator={false}>
//         <Text style={styles.header}>Hypes</Text>

//         {/* My Hype */}
//         <View style={styles.myHypeContainer}>
//           <TouchableOpacity onPress={onNext}>
//             <View>
//               <MultiRingAvatar
//                 image={myHype.image}
//                 total={myHype.total}
//                 viewed={myHype.viewed}
//               />
//               <View style={styles.addIcon}>
//                 <Image
//                   source={require("../../../Assets/icn/addHypes.png")}
//                   style={{ width: 22, height: 22 }}
//                 />
//               </View>
//             </View>
//           </TouchableOpacity>
//           <Text
//             style={styles.nameText}
//             numberOfLines={1}
//             ellipsizeMode="tail"
//           >
//             {myHype.name}
//           </Text>
//         </View>

//         {/* Latest Hypes */}
//         <Text style={styles.sectionTitle}>Latest Hypes</Text>
//         {latest.map((item, i) => (
//           <HypeCard key={i} {...item} onPress={() => handlePressHype(i)} />
//         ))}

//         {/* Viewed Hypes */}
//         <Text style={styles.sectionTitle}>Viewed Hypes</Text>
//         {viewed.map((item, i) => (
//           <HypeCard key={i} {...item} onPress={() => handlePressHype(i)} />
//         ))}
//       </ScrollView>

//       {/* Floating Buttons */}
//       <FloatingActionMenu
//         mainIcon={require("../../../Assets/icn/add.png")}
//         buttons={[
//           {
//             icon: require("../../../Assets/icn/hypesText.png"),
//             onPress: () => console.log("Text Hype"),
//           },
//           {
//             icon: require("../../../Assets/icn/hypesImg.png"),
//             onPress: () => console.log("Image Hype"),
//           },
//         ]}
//       />

//       {/* Hype Info Modal */}
//       <Modal transparent visible={!!selectedHype} animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalBox}>
//             <Text style={styles.modalName}>{selectedHype?.name}</Text>
//             <Text style={styles.modalInfo}>
//               {selectedHype
//                 ? selectedHype.viewed < selectedHype.total
//                   ? `Remaining hypes: ${
//                       selectedHype.total - selectedHype.viewed
//                     }`
//                   : "All hypes viewed!"
//                 : ""}
//             </Text>
//             <TouchableOpacity
//               onPress={() => setSelectedHype(null)}
//               style={styles.closeBtn}
//             >
//               <Text style={{ color: Colors.hex_fff, fontWeight: "600" }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.hex_fff,
//     padding: wp("5%"),
//     paddingTop: wp("6%"),
//   },
//   header: {
//     fontFamily: fontType.Manrope,
//     fontSize: wp("6%"),
//     fontWeight: "700",
//     color: Colors.hex_3D3D3D,
//     marginBottom: wp("3%"),
//   },
//   myHypeContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: wp("1.5%"),
//     paddingTop: wp("1.5%"),
//   },
//   addIcon: {
//     position: "absolute",
//     bottom: 0,
//     right: 0,
//     backgroundColor: Colors.hex_000000ff,
//     borderRadius: 50,
//     borderColor: Colors.hex_fff,
//     borderWidth: 2,
//     width: 25,
//     height: 25,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   nameText: {
//     flexShrink: 1,
//     maxWidth: wp("60%"),
//     fontSize: wp("4.2%"),
//     marginLeft: wp("3%"),
//     fontWeight: "500",
//     color: Colors.hex_222,
//   },
//   sectionTitle: {
//     fontSize: wp("5%"),
//     fontWeight: "500",
//     color: Colors.hex_292929,
//     marginTop: wp("2%"),
//     marginBottom: wp("2%"),
//     fontFamily: fontType.Manrope,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: Colors.rgba_0_0_0_04,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   modalBox: {
//     width: Dimensions.get("window").width * 0.8,
//     backgroundColor: Colors.hex_fff,
//     padding: 20,
//     borderRadius: 16,
//     alignItems: "center",
//   },
//   modalName: {
//     fontSize: wp("5%"),
//     fontWeight: "600",
//     marginBottom: 10,
//     textAlign: "center",
//   },
//   modalInfo: { fontSize: wp("4%"), color: Colors.hex_444, textAlign: "center" },
//   closeBtn: {
//     marginTop: 20,
//     backgroundColor: Colors.hex_25D366,
//     paddingVertical: 10,
//     paddingHorizontal: 25,
//     borderRadius: 10,
//   },
// });

// export default HypesScreen;


import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Dimensions,
} from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

import MultiRingAvatar from "./components/MultiRingAvatar";
import FloatingActionMenu from "./components/FloatingActionMenu";
import { initialHypes, myHype } from "./data/hypesData";
import { useNavigation } from "@react-navigation/native";
import Colors from "../../../Theme/Colors";
import { fontType } from "../../../Theme/Fonts";
// const navigation: any = useNavigation();

type HypeItem = {
  name: string;
  image: string;
  time: string;
  total: number;
  viewed: number;
  hypeImage?: string;
};

const HypesScreen = ({ navigation }: { navigation: any }) => {
  const [hypes, setHypes] = useState<HypeItem[]>(initialHypes);
  const [selectedHype, setSelectedHype] = useState<HypeItem | null>(null);

  const handlePressHype = (item: HypeItem) => {
    setHypes((prev) =>
      prev.map((h) =>
        h.name === item.name
          ? { ...h, viewed: Math.min(h.total, h.viewed + 1) }
          : h
      )
    );
    setSelectedHype(item);
  };

  const myHypes = hypes.filter((h) => h.viewed < h.total);
  const allHypes = hypes.filter((h) => h.viewed >= h.total);

  // --- CARD RENDER ---
  const renderCard = (item: HypeItem, isLong: boolean, index: number) => (
    <TouchableOpacity
      key={index}
      onPress={() => handlePressHype(item)}
      style={[isLong ? styles.rectCard : styles.squareCard, { marginBottom: wp("3%") }]}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: item.hypeImage || item.image }}
        style={styles.cardImage}
      />
      <View style={styles.overlay} />
      
      <View style={styles.infoBox}>
        <MultiRingAvatar
          image={item.image}
          total={item.total}
          viewed={item.viewed}
          size={wp("9%")}
        />

        <View style={{ marginLeft: wp("2%"), maxWidth: wp("25%") }}>
          <Text numberOfLines={1} ellipsizeMode="tail" style={styles.cardName}>
            {item.name}
          </Text>
          <Text style={styles.cardTime}>{item.time}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderMasonrySection = (data: HypeItem[], showAdd = false) => {
    const left: HypeItem[] = [];
    const right: HypeItem[] = [];

    data.forEach((item, i) => (i % 2 === 0 ? left : right).push(item));

    return (
      <View style={styles.masonryContainer}>
        {/* LEFT COLUMN */}
        <View style={styles.column}>

          {/* ADD HYPE BOX */}
          {showAdd && (
            <TouchableOpacity
              onPress={() => navigation.navigate("MyHypesScreen")}
              style={[styles.squareCard, { marginBottom: wp("3%") }]}
              activeOpacity={0.9}
            >
              <View style={styles.addBox}>
                <View
                  style={{
                    width: wp("11%"),
                    height: wp("11%"),
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={{ uri: myHype.image }}
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: wp("11%") / 2,
                    }}
                  />
                  <View style={styles.plusBadge}>
                    <Text style={styles.plusText}>+</Text>
                  </View>
                </View>

                <Text style={styles.addText}>Add Hype</Text>
              </View>
            </TouchableOpacity>
          )}

          {left.map((item, i) => renderCard(item, showAdd ? i % 2 === 0 : i % 2 !== 0, i))}
        </View>

        {/* RIGHT COLUMN */}
        <View style={styles.column}>
          {right.map((item, i) => renderCard(item, i % 2 === 0, i))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Hypes</Text>

        <Text style={styles.sectionTitle}>My Hypes</Text>
        {renderMasonrySection(myHypes, true)}

        {allHypes.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>All Hypes</Text>
            {renderMasonrySection(allHypes, false)}
          </>
        )}

        <View style={{ height: wp("18%") }} />
      </ScrollView>

      {/* FLOATING MENU */}
      <FloatingActionMenu
        mainIcon={require("../../../Assets/icn/add.png")}
        bottomOffset={hp("10%")}  
        buttons={[
          { icon: require("../../../Assets/icn/hypesText.png"), onPress: () => {} },
          { icon: require("../../../Assets/icn/hypesImg.png"), onPress: () => {} },
        ]}
      />

      <Modal transparent visible={!!selectedHype}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalName}>{selectedHype?.name}</Text>
            <Text style={styles.modalInfo}>
              Viewed {selectedHype?.viewed}/{selectedHype?.total}
            </Text>

            <TouchableOpacity
              onPress={() => setSelectedHype(null)}
              style={styles.closeBtn}
            >
              <Text style={{ color: Colors.hex_fff, fontWeight: "700" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default HypesScreen;

/* ------------ STYLES ------------ */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    paddingHorizontal: wp("5%"),
    paddingTop: wp("6%"),
  },

  header: {
    fontSize: wp("6%"),
    fontWeight: "700",
  },

  sectionTitle: {
    marginVertical: wp("3%"),
    fontSize: wp("4%"),
    fontWeight: "600",
  },

  masonryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  column: {
    width: wp("43%"),
  },

  squareCard: {
    width: "100%",
    height: wp("40%"),
    borderRadius: wp("4%"),
    overflow: "hidden",
  },

  rectCard: {
    width: "100%",
    height: wp("60%"),
    borderRadius: wp("4%"),
    overflow: "hidden",
  },

  cardImage: {
    width: "100%",
    height: "100%",
    borderRadius: wp("4%"),
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.rgba_0_0_0_025,
  },

  infoBox: {
    position: "absolute",
    bottom: wp("1%"),
    left: wp("1%"),
    flexDirection: "row",
    alignItems: "center",
  },

  cardName: {
    color: Colors.hex_fff,
    fontWeight: "600",
    fontSize: wp("3.3%"),
  },

  cardTime: {
    color: Colors.hex_ededed,
    fontSize: wp("2.8%"),
  },

  /* ADD HYPE */
  addBox: {
    flex: 1,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: Colors.hex_3D3D3D,
    borderRadius: wp("4%"),
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  addText: {
    marginTop: wp("2%"),
    fontSize: wp("4%"),
    color: Colors.hex_3D3D3D,
    fontWeight: "600",
  },

  plusBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: Colors.hex_000,
    width: wp("4.5%"),
    height: wp("4.5%"),
    borderRadius: wp("2.2%"),
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.hex_fff,
    borderWidth: 1.3,
  },

  plusText: {
    color: Colors.hex_fff,
    fontSize: wp("3%"),
    fontWeight: "600",
    marginTop: -1,
  },

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.rgba_0_0_0_05,
  },

  modalBox: {
    width: Dimensions.get("window").width * 0.75,
    padding: 20,
    backgroundColor: Colors.hex_fff,
    borderRadius: 12,
    alignItems: "center",
  },

  modalName: {
    fontSize: wp("5%"),
    fontWeight: "700",
  },

  modalInfo: {
    fontSize: wp("4%"),
    marginVertical: 10,
  },

  closeBtn: {
    backgroundColor: Colors.hex_25D366,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
  },
});
