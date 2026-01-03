import React from "react";
import { ActivityIndicator, View } from "react-native";
import mainStyle from "../Theme/Styles";
import { colors } from "../Theme";
const Loader=(props: any)=>{

  return(
      <View style={[mainStyle.container, {backgroundColor: "#00000020"}]}>
        <ActivityIndicator size={"large"} color={colors.baseBlack}/>
      </View>
  )
}
export default Loader