import React from "react";
import { View, Modal } from "react-native"
import styles from "./Styles";


const PopupContainer=(props: any)=>{

  const {
    isOpen,
    onClosed,
    children
  } = props


  return(
    <Modal
      visible={isOpen}
      onRequestClose={onClosed}
      transparent={true}
    >
      <View style={styles.mainView}>
        <View style={styles.subView}>
          {children}
        </View>
      </View>
    </Modal>
  )
}

export default PopupContainer