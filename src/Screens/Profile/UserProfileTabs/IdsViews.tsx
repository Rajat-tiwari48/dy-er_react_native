import {Text, TextInput, View} from 'react-native';
import styles from './styles';
import {CustomButton, CustomImage} from '../../../Component';
import {Icons} from '../../../Theme';

const IdsView = (props: any) => {
  const {editable, localData, profileData, changeProfileData, onCopyText} =
    props;

  const isTextDefined = (text: any) => {
    return (
      text !== undefined &&
      text !== null &&
      text !== 'undefined' &&
      text.length > 0
    );
  };

  return localData.profile ? (
    <>
      <Text style={styles.bioLabel}></Text>

      <Text style={[styles.bioDetailTitle3, {marginTop: '2%'}]}>E-mail ID</Text>
      <View
        style={[
          styles.bioDetailContainer,
          {
            marginBottom: '5%',
            alignItems: 'center',
            paddingHorizontal: '7%',
            flexDirection: 'row',
          },
        ]}>
        <TextInput
          style={styles.mobileText}
          editable={editable}
          multiline
          onChangeText={text => changeProfileData('emailId', text)}
          value={profileData?.emailId}
        />

        {isTextDefined(profileData?.emailId) && (
          <CustomButton
            style={[styles.copyIconView]}
            onPress={() => onCopyText(profileData.emailId)}>
            <CustomImage source={Icons.copyText} style={styles.copyIcon} />
          </CustomButton>
        )}
      </View>

      <Text style={[styles.bioDetailTitle3, {marginTop: '2%'}]}>UPI Id</Text>
      <View
        style={[
          styles.bioDetailContainer,
          {
            marginBottom: '5%',
            alignItems: 'center',
            paddingHorizontal: '7%',
            flexDirection: 'row',
          },
        ]}>
        <TextInput
          style={styles.mobileText}
          editable={editable}
          multiline
          onChangeText={text => changeProfileData('upiId', text)}
          value={
            profileData?.upiId
              ? profileData?.upiId
              : '--------------------------'
          }
        />

        {isTextDefined(profileData?.upiId) && (
          <CustomButton
            style={[styles.copyIconView]}
            onPress={() => onCopyText(profileData.upiId)}>
            <CustomImage source={Icons.copyText} style={styles.copyIcon} />
          </CustomButton>
        )}
      </View>

      {/* <View style={[styles.bioDetailContainer]}>
          <View style={styles.bioDetail}>
            <Text style={[styles.bioDetailTitle3, { flex: 0 }]}>UPI Id</Text>
            <TextInput
              style={[styles.bioDetailValue, { textAlign: "right", marginLeft: 10 }]}
              editable={editable}
              multiline
              onChangeText={text => changeProfileData("emailId", text)}
              value={profileData?.emailId} />
            <CustomButton
              style={styles.copyIconView}
              onPress={() => onCopyText(localData.emailId)}>
              <CustomImage
                source={Icons.copyText}
                style={styles.copyIcon}
              />
            </CustomButton>
          </View>
    
            <View style={styles.bioDetail}>
              <Text style={[styles.bioDetailTitle, { flex: 0 }]}>UPI Id</Text>
              <TextInput
                style={[styles.bioDetailValue, { textAlign: "right", marginLeft: 10 }]}
                editable={editable}
                onChangeText={text => changeProfileData("upiId", text)}
                value={profileData?.upiId}
              />
              <CustomButton
                style={styles.copyIconView}
                onPress={() => onCopyText(profileData.upiId)}>
                <CustomImage
                  source={Icons.copyText}
                  style={styles.copyIcon}
                />
              </CustomButton>
            </View> */}

      {/* </View> */}
    </>
  ) : null;
};

export default IdsView;
