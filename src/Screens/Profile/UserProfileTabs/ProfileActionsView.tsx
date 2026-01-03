
import { Text, TextInput, View } from "react-native"
import styles from "./styles"
import { Button, CustomButton, CustomImage } from "../../../Component"
import { colors, Icons } from "../../../Theme"


const ProfileActionsView = (props: any) => {
    const {
      comingFrom,
      confirmDeleteContact,
      editable,
      onSaveChanges,
      onPressBlock,
      onPressSpam,
      data,
      isSaved
  
    } = props


    return comingFrom !== 'myContact' ? (
      <View>
        <View style={styles.blockOptionContainer}>
          {!data?.isSpam ? (
            <CustomButton style={styles.blockOptionView} onPress={()=>onPressSpam("spam")}>
              <CustomImage source={Icons.spam} style={styles.blockIcon} tintColor={colors.baseBlack} />
              <Text style={styles.blockOptionLabel}>Spam</Text>
            </CustomButton>
          ) : (
            <CustomButton style={styles.blockOptionView} onPress={()=>onPressSpam("unspam")}>
              <CustomImage source={Icons.spam} style={styles.blockIcon} tintColor={colors.baseBlack} />
              <Text style={styles.blockOptionLabel}>Remove Spam</Text>
            </CustomButton>
          )}
            <CustomButton style={styles.blockOptionView} onPress={()=>onPressBlock(!data.isBlock?"block":"unblock")}>
            <CustomImage source={Icons.block} style={styles.blockIcon}tintColor={colors.baseBlack} />
               <Text style={styles.blockOptionLabel}>{data?.isBlock?"Unblock":"Block"}</Text>
          </CustomButton>
          {isSaved && 
          <CustomButton 
            style={styles.blockOptionView}
            onPress={confirmDeleteContact}>
            <CustomImage source={Icons.delete} style={styles.blockIcon} tintColor={colors.baseBlack} />
            <Text style={styles.blockOptionLabel}>Delete</Text>
          </CustomButton>
          }
        </View>

        <View style={{flex: 1, justifyContent: 'flex-end'}}>
          <Button
            title={editable ? 'Save Changes' : 'Call History'}
            buttonExtStyle={styles.callHistoryBtn}
            titleExtStyle={styles.callHistoryLabel}
            onPress={onSaveChanges}
          />
        </View>
      </View>
    ) : comingFrom === 'myContact' && editable ? (
      <View style={{flex: 1, justifyContent: 'flex-end'}}>
        <Button
          title={'Save Changes'}
          buttonExtStyle={styles.callHistoryBtn}
          titleExtStyle={styles.callHistoryLabel}
          onPress={onSaveChanges}
        />
      </View>
    ) : null;
  }


  export default ProfileActionsView