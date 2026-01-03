import React from "react";
import { Text, View } from "react-native";
import styles from "./Styles";



const EmptyListView=(props: any)=>{
  const {
    title,
  } = props
  
    return(
      <View style={styles.emptyListView}>
        <Text style={styles.noContactMatch}>{title}</Text>
      </View>
    )
  }

export default EmptyListView