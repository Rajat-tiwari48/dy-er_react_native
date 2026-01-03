
import { Text, View } from "react-native"
import styles from "./styles"

const BioDetailsView = (props: any) => {
    const {
      editable,
      localData,
      profileData,
      setBloodModal,
      changeCity,
      comingFrom
  
    } = props
  
 
    console.log("comingFrom",comingFrom);
    
    return (localData.profile ?
      <>
        <Text style={styles.bioLabel}></Text>
        <View style={[styles.bioDetailContainer]}>
          {((comingFrom === "myContact"  || comingFrom === "savedContact")|| localData.bloodGroupVisibility === "0") && 
          <View style={styles.bioDetail}>
            <Text style={styles.bioDetailTitle}>Blood Group</Text>
            <Text
              style={styles.bioDetailValue}
              onPress={() => (editable ? setBloodModal(true) : {})}>
              {profileData?.bloodGroup}
            </Text>
          </View>
          }
          <View style={styles.bioDetail}>
            <Text style={styles.bioDetailTitle}>Lives In</Text>
            <Text
              style={styles.bioDetailValue}
              onPress={() => changeCity('current')}>
              {profileData?.currentCity?.cityName}
            </Text>
          </View>
          <View style={styles.bioDetail}>
            <Text style={styles.bioDetailTitle}>Home City</Text>
            <Text
              style={styles.bioDetailValue}
              onPress={() => changeCity('home')}>
              {profileData?.homeCity?.cityName}
            </Text>
          </View>
        </View>
      </> :
      null)
  }


  export default BioDetailsView