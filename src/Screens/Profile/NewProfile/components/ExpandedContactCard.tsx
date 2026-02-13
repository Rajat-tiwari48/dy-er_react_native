// import React from "react";
// import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// import { widthPercentageToDP as wp } from "react-native-responsive-screen";

// import CommentIcon from "../../../../Assets/icn/comment.svg";
// import ClockIcon from "../../../../Assets/icn/history.svg";
// import GalleryIcon from "../../../../Assets/icn/contact_recent.svg";
// import AddUserIcon from "../../../../Assets/icn/addContact.svg";
// import ContactCardIcon from "../../../../Assets/icn/addContact.svg";
// import PlusIcon from "../../../../Assets/icn/add.svg";

// export default function ExpandedContactCard({ item }: any) {
//   const isUser = item.isUser;

//   return (
//     <View style={styles.container}>
      
//       {/* 📞 Number */}
//       <Text style={styles.number}>{item.number}</Text>

//       {/* 🧾 Status Row */}
//       {isUser ? (
//         <Text style={styles.statusUser}>
//           Hey there!, I am using DyLR App, and this is a long...
//         </Text>
//       ) : (
//         <View style={styles.statusBox}>
//           <Text style={styles.statusText}>Not using DyLR App</Text>

//           {/* Invite CTA inside SAME box */}
//           <TouchableOpacity style={styles.inviteWrap}>
//             <PlusIcon width={15} height={15} />
//             <Text style={styles.inviteText}>Invite</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* 🎛 Action Buttons */}
//       <View style={styles.actionRow}>
//         <Action icon={<CommentIcon width={18} height={18} />} />
//         <Action icon={<ClockIcon width={18} height={18} />} />
//         <Action icon={<GalleryIcon width={18} height={18} />} />

//         {isUser ? (
//           <Action icon={<ContactCardIcon width={18} height={18} />} highlight />
//         ) : (
//           <Action icon={<AddUserIcon width={18} height={18} />} />
//         )}
//       </View>
//     </View>
//   );
// }

// const Action = ({ icon, highlight }: any) => (
//   <TouchableOpacity style={[styles.actionBtn, highlight && styles.actionHighlight]}>
//     {icon}
//   </TouchableOpacity>
// );

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: Colors.hex_fff,
//     paddingHorizontal: 6,
//     paddingBottom: 10,
//     borderRadius: 14,
//     marginTop: -6,
//   },

//   number: {
//     fontSize: wp("4%"),
//     fontWeight: "600",
//     color: Colors.hex_292929,
//     marginBottom: 6,
//   },

//   /* ---------------- USER CASE (NO BOX) ---------------- */
//   statusUser: {
//     fontSize: wp("3.2%"),
//     color: Colors.hex_616161,
//     fontFamily: fontType.Manrope,
//     marginBottom: 6,
//     marginTop: -2,
//   },

//   /* ---------------- NON USER BOX ---------------- */
//   statusBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     backgroundColor: Colors.hex_fff,
//     borderRadius: 14,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     borderWidth: 1,
//     borderColor: Colors.hex_E6E6E6,
//     marginBottom: 8,
//   },

//   statusText: {
//     fontSize: wp("3.2%"),
//     color: Colors.hex_616161,
//     fontFamily: fontType.Manrope,
//     flex: 1,
//   },

//   inviteWrap: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 6,
//     backgroundColor: Colors.hex_fff,
//     paddingVertical: 6,
//     paddingHorizontal: 14,
//   },

//   inviteText: {
//     fontSize: wp("3.1%"),
//     fontWeight: "600",
//     color: Colors.hex_3D3D3D,
//     fontFamily: fontType.Manrope,
//   },

//   /* ---------------- ACTION BUTTONS ---------------- */
//   actionRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 12,
//   },

//   actionBtn: {
//     width: wp("20%"),
//     height: wp("13%"),
//     borderRadius: wp("4%"),
//     backgroundColor: Colors.f5,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   actionHighlight: {
//     backgroundColor: Colors.hex_C4F933,
//   },
// });

import React, {useState, useMemo, useCallback} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Share,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
import moment from 'moment';

import {
  getContactInLocalDB,
  getContactInLocalDBWithNumber,
} from '../../../../LocalDB/ContactDB';
import {
  normalizePhoneNumber,
  isEmpty,
  showMessage,
} from '../../../../Utils';

import CallNote from '../../../../Component/CallNote';
import ReminderModal from '../../../../Component/ReminderModal';

import CommentIcon from '../../../../Assets/icn/comment.svg';
import ClockIcon from '../../../../Assets/icn/history.svg';
import GalleryIcon from '../../../../Assets/icn/contact_recent.svg';
import AddUserIcon from '../../../../Assets/icn/addContact.svg';
import ContactCardIcon from '../../../../Assets/icn/addContact.svg';
import PlusIcon from '../../../../Assets/icn/add.svg';
import Colors from "../../../../Theme/Colors";
import { fontType } from "../../../../Theme/Fonts";

interface Props {
  item: {
    name: string;
    number: string;
    phoneNumber?: string;
  };
  navigation: any;
}

export default function ExpandedContactCard({item, navigation}: Props) {
  const phoneNumber = item.phoneNumber || item.number;

  // Redux State
  const statusResponse = useSelector(
    (state: any) => state.deviceData.statusResponse,
  );

  // Local State
  const [callNotePop, setCallnotePop] = useState(false);
  const [remindPop, setRemindPop] = useState(false);

  /* =========================================================
     CHECK IF USER IS REGISTERED ON DYLR
  ========================================================= */

  const isDylrUser = useMemo(() => {
    return statusResponse && statusResponse !== 'fail';
  }, [statusResponse]);

  /* =========================================================
     GET SAVED CONTACT INFO
  ========================================================= */

  const savedContact = useMemo(() => {
    if (!phoneNumber) return null;
    const normalized = normalizePhoneNumber(phoneNumber);
    return getContactInLocalDBWithNumber(normalized);
  }, [phoneNumber]);

  const isContactSaved = !!savedContact?.firstName;

  /* =========================================================
     GET USER STATUS TEXT
  ========================================================= */

  const statusText = useMemo(() => {
    if (!statusResponse) return '';
    if (!isEmpty(statusResponse.availabilityStatus)) {
      const date = statusResponse.availabilityStatus.time;
      return `${statusResponse.availabilityStatus.reason} till ${moment
        .utc(date)
        .format('hh:mm A')}`;
    }
    return statusResponse.userStatus || '';
  }, [statusResponse]);

  /* =========================================================
     NAVIGATION HANDLERS
  ========================================================= */

  const openProfileTimeline = useCallback(() => {
    const data = getContactInLocalDB(phoneNumber);
    navigation.navigate('CompleteProfile', {
      data: data || {
        phoneNumber,
        firstName: item?.name || '',
      },
      comingFrom: data ? 'savedContact' : 'recentscreen',
      timeline: false,
    });
  }, [navigation, phoneNumber, item?.name]);

  const openContactForm = useCallback(() => {
    if (isDylrUser) {
      // If user is on DyLR, save with their profile
      navigation.navigate('CompleteProfile', {
        data: statusResponse,
        comingFrom: 'CallHistory',
        timeline: false,
      });
    } else {
      // If not on DyLR, create new contact
      navigation.navigate('CompleteProfile', {
        data: {
          phoneNumber,
          firstName: item?.name || '',
        },
        comingFrom: 'recentscreen',
        timeline: false,
      });
    }
  }, [navigation, isDylrUser, statusResponse, phoneNumber, item?.name]);

  /* =========================================================
     SHARE HANDLER
  ========================================================= */

  const openShare = useCallback(async () => {
    try {
      await Share.share({
        message: `Here is the shared contact number: ${phoneNumber}`,
      });
    } catch {
      showMessage('Unable to share contact');
    }
  }, [phoneNumber]);

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <View style={styles.container}>
      {/* 📞 Number */}
      <Text style={styles.number}>{phoneNumber}</Text>

      {/* 🧾 Status Row */}
      {isDylrUser ? (
        <Text style={styles.statusUser}>
          {statusText || 'Hey there!, I am using DyLR App'}
        </Text>
      ) : (
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>Not using DyLR App</Text>

          {/* Invite CTA inside SAME box */}
          <TouchableOpacity style={styles.inviteWrap} onPress={openShare}>
            <PlusIcon width={15} height={15} />
            <Text style={styles.inviteText}>Invite</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 🎛 Action Buttons */}
      <View style={styles.actionRow}>
        {/* Call Note */}
        <Action
          icon={<CommentIcon width={18} height={18} />}
          onPress={() => setCallnotePop(true)}
        />

        {/* Reminder */}
        <Action
          icon={<ClockIcon width={18} height={18} />}
          onPress={() => setRemindPop(true)}
        />

        {/* Timeline/Gallery */}
        <Action
          icon={<GalleryIcon width={18} height={18} />}
          onPress={openProfileTimeline}
        />

        {/* Add/View Contact */}
        {isDylrUser && isContactSaved ? (
          <Action
            icon={<ContactCardIcon width={18} height={18} />}
            highlight
            onPress={openProfileTimeline}
          />
        ) : (
          <Action
            icon={<AddUserIcon width={18} height={18} />}
            highlight={isDylrUser}
            onPress={openContactForm}
          />
        )}
      </View>

      {/* Modals */}
      <CallNote
        isOpen={callNotePop}
        onClosed={() => setCallnotePop(false)}
        onPress={() => {}}
      />

      <ReminderModal
        isOpen={remindPop}
        onClosed={() => setRemindPop(false)}
        onPress={() => {}}
      />
    </View>
  );
}

const Action = ({icon, highlight, onPress}: any) => (
  <TouchableOpacity
    style={[styles.actionBtn, highlight && styles.actionHighlight]}
    onPress={onPress}>
    {icon}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.hex_fff,
    paddingHorizontal: 6,
    paddingBottom: 10,
    borderRadius: 14,
    marginTop: -6,
  },

  number: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: Colors.hex_292929,
    marginBottom: 6,
  },

  /* ---------------- USER CASE (NO BOX) ---------------- */
  statusUser: {
    fontSize: wp('3.2%'),
    color: Colors.hex_616161,
    fontFamily: fontType.Manrope,
    marginBottom: 6,
    marginTop: -2,
  },

  /* ---------------- NON USER BOX ---------------- */
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.hex_fff,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.hex_E6E6E6,
    marginBottom: 8,
  },

  statusText: {
    fontSize: wp('3.2%'),
    color: Colors.hex_616161,
    fontFamily: fontType.Manrope,
    flex: 1,
  },

  inviteWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.hex_fff,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },

  inviteText: {
    fontSize: wp('3.1%'),
    fontWeight: '600',
    color: Colors.hex_3D3D3D,
    fontFamily: fontType.Manrope,
  },

  /* ---------------- ACTION BUTTONS ---------------- */
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  actionBtn: {
    width: wp('20%'),
    height: wp('13%'),
    borderRadius: wp('4%'),
    backgroundColor: Colors.f5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionHighlight: {
    backgroundColor: Colors.hex_C4F933,
  },
});