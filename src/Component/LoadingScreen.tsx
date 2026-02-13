import React, { useEffect, useState } from 'react';
import { View, Text,  StyleSheet, Modal } from 'react-native';
import { Gifs } from '../Theme/Constants'; // Assuming Gifs contains your GIFs
import { useDispatch, useSelector } from 'react-redux';
import Image from './Image';
import { colors, fontSize, fontType } from '../Theme';
import Colors from "../Theme/Colors";

const LoadingScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true); // Modal loading state
  const [showModal, setShowModal] = useState(false); // Control when to show modal
  const dispatch = useDispatch();



//   return (
//     <View style={styles.container}>
//       {/* Modal for loading */}
//       <Modal
//         transparent={true} // Makes the background semi-transparent
//         visible={showModal} // Control visibility based on `showModal` state
//         animationType="fade" // Fade animation for the modal
//         onRequestClose={() => setShowModal(false)} // Handle modal close
//       >
//         <View style={styles.modalContainer}>
//           <View style={styles.modalContent}>
//             {/* GIF Loader */}
//             <Image
//                          source= {Gifs.sync} // Use the GIF or static icon
//                          type="1"
//                          style={styles.loader}
//                          resizeMode="contain"
//                        />
//             <Text style={styles.loadingText}>Loading...</Text>
//           </View>
//         </View>
//       </Modal>

//       {/* Content after loading */}
//       {/* {!showModal && (
//         <View style={styles.contentContainer}>
//           <Text style={styles.contentText}>The content has successfully loaded!</Text>
//         </View>
//       )} */}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: Colors.hex_fff,
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
    
//     backgroundColor: Colors.rgba_0_0_0_05, // Semi-transparent background to dim the content
//   },
//   modalContent: {
//   flex:1,
//     backgroundColor: 'white',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 10,
//     height:'100%',
//     padding: 20,
//   },
//   loader: {
//     width: "100%",
//     height: "100%",
//   },
//   loadingText: {
//     fontSize: fontSize.font18,
//     color: Colors.hex_333,
//     marginTop: 10,
//   },
//   contentContainer: {
//     padding: 20,
//     backgroundColor: 'lightblue',
//     borderRadius: 10,
//   },
//   contentText: {
//     fontSize: fontSize.font20,
//     color: 'black',
//   },
// });

return (
    <Modal
      animationType="none"
      transparent={true}
      visible={true}
            onRequestClose={() => setShowModal(false)} // Handle modal close
      >
      <View style={styles.overlay}>
        <View style={styles.popup}>
                    <Image
                         source= {Gifs.sync} // Use the GIF or static icon
                         type="1"
                         style={styles.loader}
                         resizeMode="contain"
                       />
            <Text style={styles.pickerItem}>Sync Contact...</Text>
        </View>
      </View>
    </Modal>
  );
};


const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: Colors.rgba_0_0_0_05,
  },
    loader: {
    width: 100,
    height: 100,
    alignItems:'center',
    alignSelf:"center"
  },
  popup: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 10,
    width: '80%',
    maxHeight: '80%',
    padding: 20,
    shadowColor: Colors.hex_000,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 20,
  },
  button: {
    padding: 10,
    backgroundColor:colors.baseBlack,
    borderRadius:20,
    overflow:'hidden',
  },
  buttonText: {
    color: colors.baseBlack,
    fontWeight: '800',
    textAlign:'center',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font18,
  },
  saveButton:{
    color: colors.white,
    fontWeight: '800',
    textAlign:'center',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font16,
    paddingHorizontal:'2%',
  },
  pickerItem: {
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'center',
    paddingVertical:'6%',
    fontWeight:'600',
    paddingHorizontal:'4%',
    color: Colors.hex_000,
    marginVertical:'5%'

  },
 
});


export default LoadingScreen;
