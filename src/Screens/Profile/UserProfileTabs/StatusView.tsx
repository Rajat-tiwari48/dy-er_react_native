import {Share, Text, View} from 'react-native';
import styles from './styles';
import {Button} from '../../../Component';
import {colors, fontSize, matrics} from '../../../Theme';
import {getDisplayName, isEmpty} from '../../../Utils';
import moment from 'moment';

const StatusView = (props: any) => {
  const {localData} = props;

  const getStatus = (item: any) => {
    if (!isEmpty(item.availabilityStatus)) {
      let date = item.availabilityStatus.time;
      const currentDateTime = moment.tz('Asia/Kolkata');
      const inputDateTime = moment.tz(
        date,
        'YYYY-MM-DD HH:mm:ss',
        'Asia/Kolkata',
      );
      const localTime = moment.utc(date).format('hh:mm A');
      const daysDiff = inputDateTime.diff(currentDateTime, 'days');

      let dayIndicator = '';
      if (daysDiff === 0) {
        dayIndicator = 'today';
      } else if (daysDiff === 1) {
        dayIndicator = 'tomorrow';
      }

      if (inputDateTime.isAfter(currentDateTime)) {
        return item.availabilityStatus.reason
          ? `${item.availabilityStatus.reason} till ${dayIndicator} ${localTime}`
          : '';
      } else {
        return item.userStatus ? item.userStatus : '';
      }
    } else {
      return item.userStatus ? item.userStatus : '';
    }
  };

  const onShare = async () => {
    try {
      const result = await Share.share({
        title: 'Checkout DialerApp : ',
        message:
          'I’m using DialerApp for smart dialing, finding nearby services, call follow-ups, easy location sharing, and more. You’ll love it too! Try it here: https://play.google.com/store/apps/details?id=com.telephone&hl=en_IN',
      });

      if (result.action === Share.sharedAction) {
        console.log('Shared successfully');
      } else if (result.action === Share.dismissedAction) {
        console.log('Share dismissed');
      }
    } catch (error: any) {
      console.error('Error sharing content:', error.message);
    }
  };

  const status = getStatus(localData);
  const displayName = getDisplayName(localData) || '';

  return status && status.length > 0 ? (
    <View>
      <Text style={styles.bioLabel}>Status </Text>
      <View
        style={[
          styles.bioDetailContainer,
          {
            paddingLeft: '10%',
            alignItems: 'flex-start',
            backgroundColor: 'transparent',
            borderWidth: 0.5,
            borderColor: colors.lightGray,
          },
        ]}>
        {status.length > 0 && (
          <Text style={[styles.bioDetailTitle2, {flex: 0,paddingVertical:'2%'}]}>{status}</Text>
        )}
      </View>
    </View>
  ) : (
    <View
      style={[
        styles.bioDetailContainer,
        {
          marginTop: '7%',
          padding: '5%',
          backgroundColor: 'transparent',
          borderWidth: 0.5,
          borderColor: colors.lightGray,
          marginHorizontal: (matrics.screenAverage * 5) / 100,
        },
      ]}>
      <Text
        style={[
          styles.bioDetailTitle,
          {flex: 1, fontSize: fontSize.font16, color: colors.baseBlack},
        ]}>
        {displayName.length > 0 ? displayName : localData.phoneNumber}{' '}
        {"don't know about DialerApp yet. Let's tell him to try it once."}
      </Text>
      <Button
        title={'Invite Now'}
        buttonExtStyle={[
          styles.saveButton,
          {
            paddingHorizontal: '2%',
            marginBottom: 2,
            width: (matrics.screenAverage * 15) / 100,
          },
        ]}
        titleExtStyle={[styles.saveTitle]}
        onPress={() => onShare()}
      />
    </View>
  );
};

export default StatusView;
