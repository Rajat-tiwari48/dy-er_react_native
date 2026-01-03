import {Text, View, Pressable} from 'react-native';
import {CustomImage} from '../../../Component';
import styles from './styles';
import {Icons, colors} from '../../../Theme';
import DialCallButton from '../../Dialer/DialCallButton';
import CallButton from './CallButton';
const CallNoteView = (props: any) => {
  const {comingFrom, CallNumber, onPress, callingSim,simInfo, onChangeSim, onCall} =
    props;

  return comingFrom !== 'myContact' ? (
    <View style={styles.callOptionTabView}>
      <CallButton
        onCall={onCall}
        simInfo={simInfo}
        callingSim={callingSim}
        onChangeSim={onChangeSim}
      />
      {/* <Pressable style={styles.callTabView} onPress={CallNumber}>
        <CustomImage source={Icons.callIcon} style={styles.tabIcon} />
        <Text style={styles.callCount}>2</Text>
        <Text style={styles.tabLabel}>Call</Text>
      </Pressable> */}
      <Pressable style={styles.callTabView} 
             onPress={() => onPress('callnote')}>
        <CustomImage
          source={Icons.resend}
          style={styles.tabIcon}
          tintColor={colors.white}
        />
        <Text style={styles.tabLabel}>Brief</Text>
      </Pressable>
      <Pressable style={styles.callTabView} onPress={() => onPress('remindme')}>
        <CustomImage source={Icons.clock} style={styles.tabIcon} />
        <Text style={styles.tabLabel}>Remind me</Text>
      </Pressable>
      <Pressable style={styles.callTabView} onPress={() => onPress('location')}>
        <CustomImage source={Icons.location} style={styles.locationIcon} />
        <Text style={styles.tabLabel}>Location</Text>
      </Pressable>
    </View>
  ) : null;
};

export default CallNoteView;
