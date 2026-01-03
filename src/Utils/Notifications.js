// import PushNotification from 'react-native-push-notification';
// import PushNotificationIOS from '@react-native-community/push-notification-ios';
// import { Alert, Platform } from 'react-native';
// class Notifications {
  
//   constructor() {


//     PushNotification.configure({
//       // (optional) Called when Token is generated (iOS and Android)
//       onRegister: function (token) {
//         // console.log('TOKEN:', token);
//       },
//       onNotification: function (notification) {
//         // console.log('NOTIFICATION:', notification);
//         notification.finish(PushNotificationIOS.FetchResult.NoData);
//       },
//       popInitialNotification: true,
//       requestPermissions: Platform.OS === 'ios',
//       // IOS ONLY (optional): default: all - Permissions to register.
//       permissions: {
//         alert: true,
//         badge: false,
//         sound: false,
//       },
//     });

//     PushNotification.createChannel(
//       {
//         channelId: "reminders", // (required)
//         channelName: "My channel", // (required)
//         channelDescription: "A channel to categorise your notifications", // (optional) default: undefined.
//         playSound: false, // (optional) default: true
//         soundName: "default", // (optional) See `soundName` parameter of `localNotification` function
//         importance: 4, // (optional) default: 4. Int value of the Android notification importance
//         vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
//       },
//       (created) => console.log(`createChannel returned '${created}'`) // (optional) callback returns whether the channel was created, false means it already existed.
//     );

//     PushNotification.getScheduledLocalNotifications(rn => {

//       const isScheduled = rn.some(notification => notification.id === "12345");

//       if (isScheduled) {
//         console.log('Notification is scheduled');
//       } else {
//         console.log('Notification is not scheduled');
//       }
//     });
//   }

//   schduleNotification(date) {
//     PushNotification.localNotificationSchedule({
//       id: "12345",
//       channelId: "reminders",
//       title: "Reminder",
//       message: "Don't forget to check your app!", // (required)
//       date: new Date(Date.now() + 5 * 1000), // in 60 secs
//       allowWhileIdle: true, // (optional) set notification to work while on doze, default: false
//       repeatType: 'time', // or 'time', you can choose to repeat in minutes, hours, etc.
//       repeatTime: 60000, // repeat every 60 seconds
//     });
//   }
// }

// export default new Notifications();