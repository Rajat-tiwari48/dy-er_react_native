import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import InfoIcon from '../../../../Assets/icn/InfoIcon.svg';
import ScanIcon from '../../../../Assets/icn/ScanProfileIcon.svg';

interface InvitesProps {
  invitesCount: number;
  neededInvites: number;
  onInvitePress: () => void;
}

const Invites: React.FC<InvitesProps> = ({
  invitesCount,
  neededInvites,
  onInvitePress,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Invites</Text>

      <View style={styles.card}>
        {/* Header row */}
        <View style={styles.headerRow}>
          <View style={styles.leftSection}>
            <ScanIcon
              width={22}
              height={22}
              style={{alignSelf: 'flex-start'}}
            />
            <Text style={styles.subtitle}>Invites via QR Code</Text>
          </View>
          <Text style={styles.count}>{invitesCount}</Text>
        </View>

        {/* Info row */}
        <View style={styles.infoRow}>
          <InfoIcon width={16} height={16} />
          <Text style={styles.infoText}>
            <Text style={styles.highlight}>{neededInvites} more invites</Text>{' '}
            and you get another <Text style={styles.highlight}>2 weeks</Text> of{' '}
            <Text style={styles.highlight}>free advertisement</Text>
          </Text>
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button} onPress={onInvitePress}>
          <Text style={styles.buttonText}>Invite</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Invites;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 5,
    marginBottom: 12,
  },
  title: {
    fontFamily: 'Manrope-SemiBold',
    color: '#666666',
    fontSize: 16,
    marginBottom: 10,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
  },
  subtitle: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 14,
    color: '#3D3D3D',
    fontWeight: '700',
  },
  count: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 20,
    color: '#3D3D3D',
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 10,
    gap: 6,
  },
  infoText: {
    flex: 1,
    fontFamily: 'Manrope',
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
  },
  highlight: {
    fontFamily: 'Manrope',
    color: '#666666',
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#3D3D3D',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  buttonText: {
    fontFamily: 'Manrope',
    color: '#fff',
    fontSize: 15,
  },
});
