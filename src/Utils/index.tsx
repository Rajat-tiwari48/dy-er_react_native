import {formatContactData} from './formatContactData';
import countryCodes from './CountryCodes';
import bloodGroups from './BloodGroup';
import ServicesData from './Services';
import * as FlashMessage from 'react-native-flash-message';
import CallLogs from 'react-native-call-log';
import { Alert, NativeModules } from 'react-native';
const { ContactsModule } = NativeModules;

import Contacts from 'react-native-contacts';
import {
  addAllContactToDB,
  addContactToDB,
  removeContactFromDB,
  deleteAllRecords
} from '../LocalDB/ContactDB';
import {Platform} from 'react-native';
import {PERMISSIONS, RESULTS, check, request} from 'react-native-permissions';

import {matrics} from '../Theme';
import branch from 'react-native-branch';
import moment from 'moment';
import mainStyle from '../Theme/Styles';

const SLIDER_WIDTH = (matrics.screenWidth * 15) / 100;
const TRANSLATE_VALUE = Math.round((SLIDER_WIDTH * 0.3) / 4);
const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const reg =
  /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const T9_MAPPING: any = {
  0: ['+'],
  1: [],
  2: ['a', 'b', 'c'],
  3: ['d', 'e', 'f'],
  4: ['g', 'h', 'i'],
  5: ['j', 'k', 'l'],
  6: ['m', 'n', 'o'],
  7: ['p', 'q', 'r', 's'],
  8: ['t', 'u', 'v'],
  9: ['w', 'x', 'y', 'z'],
};

const checkEmail = (email: string) => {
  return reg.test(email);
};

//mobile number must have 10 digits & first digit should be > 4
const validateMobile = (mobile: string) => {
  const regex = /^[5-9]{1}[0-9]{9}$/;
  return regex.test(mobile);
};
// Show Message
const showMessage = (message: string, iscolor?: boolean) => {
  FlashMessage.showMessage({
    message: message,
    style: mainStyle.flashMessage,
    titleStyle: mainStyle.flashTitle,
    textStyle: mainStyle.flashDescription,
    icon:"success"
  });
};

const getCallLogs = (data: any) => {
  return new Promise((resolve, reject) => {
    console.log(' getCallLogs data', data);

    CallLogs.load(data.limit,data.filter)
      .then((response: any) => {
        // console.log("data.lilengthmit",JSON.stringify(response));
          // alert(response.length)
        resolve(response);
      })
      .catch((error: Error) => {
        reject(error);
      });
  });
};
const getLast6Months = () => {
  const months = [];
  for (let i = 0; i < 6; i++) {
    const monthName = moment().subtract(i, 'months').format('MMMM YYYY');
    months.push(monthName);
  }
  return months; // Reverse to have them in chronological order
};

const isValidUrl = (url: any) => {
  const regex =
    /^(https?:\/\/)?(www\.)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
  return regex.test(url);
};

const getCallLogs1 = (limit: Number, filter: any) => {
  return new Promise((resolve, reject) => {
    CallLogs.load()
      .then((response: any) => {
        //
        console.log("call logs resp"+response);
        resolve(response);
      })
      .catch((error: Error) => {
        reject(error);
      });
  });
};

const getDistanceFromLatLonInKm = (
  lat1: any,
  lon1: any,
  lat2: any,
  lon2: any,
) => {
  const R = 6371; // Radius of the earth in kilometers
  const dLat = deg2rad(lat2 - lat1); // deg2rad below
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in kilometers
  return distance;
};

const deg2rad = (deg: any) => {
  return deg * (Math.PI / 180);
};


// const getContacts = async () => {
//   const startTime = Date.now(); // Start time in milliseconds

//   return new Promise((resolve, reject) => {
//     console.log("checck");
    
//     ContactsModule.getContacts((contactsData: any) => {
       

//       console.log("cdata"+contactsData);
      

//         resolve(contactsData);
//       })
//       .catch((error: Error) => {

//         console.log("deeps"+error);

//         reject(error);
//       });
//   });
// };


const getContacts = async () => {
  const startTime = Date.now(); // Start time in milliseconds

  return new Promise((resolve, reject) => {
    console.log("Check");

    try {
      ContactsModule.getContacts((contactsData: any) => {
          // console.log("Contact Data:", contactsData);
          resolve(contactsData); // Pass the data to the promise's resolve function
        
      });
    } catch (err) {
      console.log("Caught Error:", err);
      reject(err); // Handle any synchronous errors
    }
  });
};


const processAlternateNumber = (alternateNumber:any) => {
  let numbersArray = [];
  if (Array.isArray(alternateNumber)) {
    numbersArray = alternateNumber;
  } else if (typeof alternateNumber === 'string') {
    numbersArray = alternateNumber.split(',').map(num => num.trim());
  }

  // Remove duplicate numbers
  numbersArray = [...new Set(numbersArray)];

  return numbersArray;
};

// Function to preprocess data and add headers
const addHeadersToTimelineData = (data:any) => {
  let processedData = [];
  let lastDate = null;

  data.forEach((item, index) => {
    const itemDate = moment(item.createdAt).format('YYYY-MM-DD'); // Group by date
    // Add the current item
    processedData.push(item);

    // Add the footer if it's the last item of the current date or the last item overall
    const isLastItem = index === data.length - 1;
    const isNextDateDifferent = !isLastItem && moment(data[index + 1].createdAt).format('YYYY-MM-DD') !== itemDate;

    if (isLastItem || isNextDateDifferent) {
      processedData.push({
        _id: `footer-${itemDate}-${index}`,
        type: 'footer',
        footer: moment(itemDate).calendar(null, {
          sameDay: '[Today]',
          lastDay: '[Yesterday]',
          sameElse: 'MMMM D, YYYY',
        }),
      });
    }
  });

  // Reverse the processed data for the inverted list
  return processedData;
};


const deleteContact = async (data: any) => {
  return new Promise<void>((resolve, reject) => {
    let isDeleted = removeContactFromDB(data);
    //

    Contacts.deleteContact(data)
      .then(res => {
        //

        resolve(res);
      })
      .catch(error => {
        //
        reject(error);
      });
  });
};

const openContactForm = (data: any) => {
  // Contacts.openContactForm(data)
  // .then((contact)=>{
  //   showMessage("Contact Saved.")
  //     // deleteAllRecords()
  //     let array = [{
  //       "firstName": contact.prefix ? contact.prefix+" "+contact.givenName : contact.givenName,
  //             "lastName": contact.middleName ? contact.middleName+" "+contact.familyName : contact.familyName,
  //             "phoneNumber": contact.phoneNumbers[0].number.replace(/\s/g, ''),
  //             "alternateNumber" : contact.phoneNumbers?.length > 1 ? contact.phoneNumbers[1].number.replace(/\s/g, '') : "",
  //             "userId": "",
  //             "profile": "",
  //             "userStatus": "",
  //             "currentCity": "",
  //             "isAlreadyRegistered": false,
  //             "homeCity": "",
  //             "designation": "",
  //             "company": "",
  //             "emailId": "",
  //             "upiId": "",
  //             "bloodGroup": "",
  //             "userQr": "",
  //             "recordID": contact.recordID,
  //             "isFavourite": false
  //     }]
  //     const obj = addContactToDB(array)
  //     const sortedArray = [...contactData, obj].sort((a,b)=>(a.firstName || "").localeCompare(b.firstName || ""))
  //     dispatch({type: SET_CONTACTS, data: sortedArray})
  //     dispatch(updateLoaderStatus(false))
  // })
};

const { CallModule } = NativeModules;

interface SIMInfo {
  carrierName: string;
  simSlotIndex: string;
 
}


const getSIMInfo = (): Promise<SIMInfo> => {
  return new Promise((resolve, reject) => {
    CallModule.checkSIMAvailability(
      (result: string) => {
        try {
          const simInfo: SIMInfo = JSON.parse(result); // Parse JSON response
          // console.log('SIM Info:', simInfo);
          resolve(simInfo);
        } catch (e) {
          console.error('Error parsing SIM info:', e);
          Alert.alert('Error', 'Failed to process SIM information.');
          reject('Failed to parse SIM information');
        }
      },
      (error: string) => {
        console.error('Error from Native Module:', error);
        // Alert.alert('Error', error);
        reject(error);
      }
    );
  });
};

const normalizePhoneNumber = (phoneNumber: string) => {
  if (!phoneNumber) return ""; // Handle null or undefined phoneNumber
  
  const cleanedNumber = phoneNumber.replace(/[^\d+]/g, ''); // Keep only digits and '+'
  
  if (cleanedNumber.startsWith('+91')) {
      return cleanedNumber.slice(3); // Remove '+91' prefix
  } else if (cleanedNumber.startsWith('0')) {
      return cleanedNumber.slice(1); // Remove leading '0'
  }

  return cleanedNumber;
};

  const formatDateTimeline = (createdAt: string) => {
  const date = moment(createdAt);
  
  if (date.isSame(moment(), 'day')) {
    // If the date is today, show only the time
    return date.format('HH:mm');
  } else if (date.isSame(moment().subtract(1, 'day'), 'day')) {
    // If the date is yesterday, show "Yesterday"
    return 'Yesterday';
  } else {
    // For older dates, show just the date
    return date.format('DD MMM yyyy');
  }
}

const formatTimestamp2 = (timestamp:any) => {
  const date = moment(timestamp);
  const now = moment();

  if (date.isSame(now, 'day')) {
      return 'Today';
  } else if (date.isSame(now.subtract(1, 'day'), 'day')) {
      return 'Yesterday';
  } else {
      return date.format('MMMM DD, YYYY'); // e.g., December 08, 2024
  }
};

const formatTimestamp = (timestamp: any) => {
  const date = moment(timestamp);
  const today = moment().startOf('day');

  if (date.isSame(today, 'd')) {
    return date.format('hh:mm A');
  } else {
    return date.format('DD MMM YYYY [at] hh:mm A');
  }
};

const formatDate = (date: string | number | Date, type: string) => {
  //
  const d = new Date(date);
  const year = d.getFullYear();
  let mm = d.getMonth();
  let dd: any = d.getDate();
  if (dd < 10) dd = '0' + dd;
  let hours: any = d.getHours();
  var ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  if (hours < 10) hours = '0' + hours;
  let minutes: any = d.getMinutes();
  if (minutes < 10) minutes = '0' + minutes;

  let formattedToday =
    type === 'time'
      ? hours + ':' + minutes + ' ' + ampm
      : type === 'date'
      ? dd + ' ' + months[mm] + ', ' + year
      : dd +
        ' ' +
        months[mm] +
        ', ' +
        year +
        ', ' +
        hours +
        ':' +
        minutes +
        ' ' +
        ampm;

  return date !== '' ? formattedToday : '';
  // return "5"
};

const formatCallData = (data: any, type: string) => {
  let array: any = [];

  data.map((item: any) => {
    if (
      type === 'ALL' ||
      (type === 'MISSED' && item.type === type) ||
      (type === 'INCOMING' && item.type === type) ||
      (type === 'OUTGOING' && item.type === type && item.duration !== 0) ||
      ((type === 'UNKNOWN' || type === 'REJECTED') && 
        (item.type === 'UNKNOWN' || item.type === 'REJECTED')) ||
      (type === 'UNCONNECTED' && 
        item.duration === 0 &&
        item.type === 'OUTGOING')
    ) {
      array.push(item);
    }
  });

  let newArray = preprocessData(array);

  return newArray;
};

const parseContactFields = (contact: any) => {
  return {
    ...contact,
    groups: JSON.parse(contact.groups),
    alternateNumber: JSON.parse(contact.alternateNumber),
  };
};

function filterContactsBy(contacts: any, searchText: any, type: string) {
  console.log("type",type);
  
  if (type === 'blood') {
    const normalizedSearchText =
      searchText.length > 0 ? searchText.replace(/\s+/g, '').toLowerCase() : '';
    // console.log('contacts ', JSON.stringify(contacts));

    return contacts.filter((item: any) => {
      const normalizedBloodGroup = item.bloodGroup
        .replace(/\s+/g, '')
        .toLowerCase();
      return normalizedBloodGroup === normalizedSearchText;
    });
  } else if (type === 'group') {
    return contacts.filter((contact: any) => {
      // console.log("contact group",contact.groups);

      const groups = JSON.parse(contact.groups);
      return groups.some((group: any) => group.id === searchText);
    });
  } else {
    // console.log("contacts ",JSON.stringify(contacts));
    // console.log("searchText ",searchText);

    const normalizedSearchText = searchText.toLowerCase().trim();
    const searchWords = normalizedSearchText.split(/\s+/);

    const filteredContacts = contacts.filter((contact: any) => {
      console.log('contacct in filter',JSON.stringify(contact));
      


      const firstName = contact.firstName ? contact.firstName.toLowerCase() : '';
      const lastName = contact.lastName ? contact.lastName.toLowerCase() : '';
      const fullName = `${firstName} ${lastName}`;
      console.log(contact.phoneNumber+",");
      const phoneNumber = contact.phoneNumber.replace(/\s+/g, '').toLowerCase();

      // Check if search text starts with the beginning of first name, last name, or phone number
      const startsWithMatch = searchWords.every(
        word =>
          firstName.startsWith(word) ||
          lastName.startsWith(word) ||
          phoneNumber.startsWith(word),
      );

      if (startsWithMatch) {
        return true;
      }

      // If no start with match, check for match within the name
      const includesMatch = searchWords.every(
        word => fullName.includes(word) || phoneNumber.includes(word),
      );

      return includesMatch;
    });

    // Sort the filtered contacts: prioritize by first name, then last name, then other parts
    const sortedContacts = filteredContacts.sort((a: any, b: any) => {
      const firstNameA = a.firstName?a.firstName.toLowerCase():'';
      const firstNameB = b.firstName? b.firstName.toLowerCase():'';

      const lastNameA = a.lastName? a.lastName.toLowerCase():'';
      const lastNameB = b.lastName? b.lastName.toLowerCase():'';

      
      const fullNameA = `${firstNameA} ${lastNameA}`;
      const fullNameB = `${firstNameB} ${lastNameB}`;
      const phoneNumberA = a.phoneNumber.replace(/\s+/g, '').toLowerCase();
      const phoneNumberB = b.phoneNumber.replace(/\s+/g, '').toLowerCase();

      // Helper function to check if a contact starts with search words
      const startsWith = (name: string, words: string[]) =>
        words.some(word => name.startsWith(word));

      // Helper function to check if a contact includes search words
      const includes = (name: string, words: string[]) =>
        words.some(word => name.includes(word));

      const aStartsWithFirstName = startsWith(firstNameA, searchWords);
      const bStartsWithFirstName = startsWith(firstNameB, searchWords);

      const aStartsWithLastName = startsWith(lastNameA, searchWords);
      const bStartsWithLastName = startsWith(lastNameB, searchWords);

      const aIncludesFullName = includes(fullNameA, searchWords);
      const bIncludesFullName = includes(fullNameB, searchWords);

      const aIncludesPhoneNumber = includes(phoneNumberA, searchWords);
      const bIncludesPhoneNumber = includes(phoneNumberB, searchWords);

      if (aStartsWithFirstName && !bStartsWithFirstName) {
        return -1;
      } else if (!aStartsWithFirstName && bStartsWithFirstName) {
        return 1;
      } else if (aStartsWithLastName && !bStartsWithLastName) {
        return -1;
      } else if (!aStartsWithLastName && bStartsWithLastName) {
        return 1;
      } else if (aIncludesFullName && !bIncludesFullName) {
        return -1;
      } else if (!aIncludesFullName && bIncludesFullName) {
        return 1;
      } else if (aIncludesPhoneNumber && !bIncludesPhoneNumber) {
        return -1;
      } else if (!aIncludesPhoneNumber && bIncludesPhoneNumber) {
        return 1;
      } else {
        // If all criteria are the same, sort alphabetically by first name then last name
        if (firstNameA < firstNameB) {
          return -1;
        } else if (firstNameA > firstNameB) {
          return 1;
        } else {
          if (lastNameA < lastNameB) {
            return -1;
          } else if (lastNameA > lastNameB) {
            return 1;
          } else {
            return 0;
          }
        }
      }
    });

    return sortedContacts;
  }
}

function getCombinations1(numbers: any) {
  if (numbers.length === 0) return [];
  if (numbers.length === 1) return T9_MAPPING[numbers[0]] || [];

  const firstDigitLetters = T9_MAPPING[numbers[0]] || [];
  if (firstDigitLetters.length === 0) return getCombinations(numbers.slice(1)); // Skip digits that don't map to letters

  const combinationsForRest = getCombinations(numbers.slice(1));
  if (combinationsForRest.length === 0) return firstDigitLetters; // If no more combinations, return current letters

  const combinations = [];
  for (let letter of firstDigitLetters) {
    for (let combination of combinationsForRest) {
      combinations.push(letter + combination);
    }
  }
  return combinations;
}

function filterDialerContacts1(contacts: any, input: any) {
  const includesPlus = input.includes('+');
  // If input includes '+', filter by phone numbers that contain '+'
  if (includesPlus) {
    return contacts.filter((contact: any) => {
      const phoneNumber = contact.phoneNumber.replace(/[^0-9+]/g, ''); // Keep '+' for comparison
      return phoneNumber.includes(input);
    });
  }
  // For other cases, continue with T9 combinations
  const combinations = getCombinations(input.split(''));
  let results = contacts.filter((contact: any) => {
    const fullName = (contact.firstName + contact.lastName).toLowerCase();
    const phoneNumber = contact.phoneNumber.replace(/[^0-9]/g, '');
    return (
      combinations.some((combination: any) => fullName.includes(combination)) ||
      phoneNumber.includes(input)
    );
  });
  return results;
}

////////// new version

function filterDialerContacts(contacts: any, input: any) {
  console.log("filter"+contacts.length);

  if(contacts.length == 0 )
    return [];
  const includesPlus = input.includes('+');
  if (includesPlus) {
    return contacts.filter((contact: any) => {
      const phoneNumber = contact.phoneNumber.replace(/[^0-9+]/g, '');
      return phoneNumber.includes(input);
    });
  }



  // Limit depth for T9 combinations
  const combinations = getCombinations(
    input.split(''),
    input.length > 15 ? 5 : input.length,
  );
  // console.log("combination",combinations);
  
  return contacts.filter((contact: any) => {
  // console.log(contact.phoneNumber+",");
    const fullName = (contact.firstName + contact.lastName).toLowerCase();
  
    const phoneNumber = contact.phoneNumber.replace(/[^0-9]/g, '');
      // console.log("fullname ",fullName);
      
    return (
      combinations.some((combination: any) => fullName.includes(combination)) ||
      phoneNumber.includes(input)


    );
  });
}

function getCombinations(numbers: any, maxDepth = 5): any {
  if (numbers.length === 0 || maxDepth === 0) return [];
  if (numbers.length === 1 || maxDepth === 1)
    return T9_MAPPING[numbers[0]] || [];

  const firstDigitLetters = T9_MAPPING[numbers[0]] || [];
  if (firstDigitLetters.length === 0)
    return getCombinations(numbers.slice(1), maxDepth - 1);

  const combinationsForRest = getCombinations(numbers.slice(1), maxDepth - 1);
  if (combinationsForRest.length === 0) return firstDigitLetters;

  const combinations = [];
  for (let letter of firstDigitLetters) {
    for (let combination of combinationsForRest) {
      combinations.push(letter + combination);
    }
  }
  return combinations;
}
///////////new version

const preprocessData = (data: any) => {
  const todayDate = moment().startOf('day');
  const yesterdayDate = moment().subtract(1, 'days').startOf('day');
  const startOfWeek = moment().startOf('isoWeek');
  const startOfMonth = moment().startOf('month');

  const dataWithHeaders: any = [];

  data.forEach((item: any) => {
    const itemDate = moment(Number(item.timestamp)).startOf('day');
    let header = '';
    let dateFormat = 'MM-DD-YYYY hh:mm A';

    if (itemDate.isSame(todayDate, 'day')) {
      header = 'Today';
      dateFormat = 'hh:mm A';
    } else if (itemDate.isSame(yesterdayDate, 'day')) {
      header = 'Yesterday';
      dateFormat = 'hh:mm A';
    } else if (itemDate.isSameOrAfter(startOfWeek, 'day')) {
      header = 'This Week';
    } else if (itemDate.isSame(startOfMonth, 'month')) {
      header = 'This Month';
    } else {
      header = itemDate.format('MMMM YYYY');
    }

    item.dateTime = moment(Number(item.timestamp)).format(dateFormat);

    if (!dataWithHeaders.find((i: any) => i.isHeader && i.title === header)) {
      dataWithHeaders.push({ isHeader: true, title: header });
    }

    dataWithHeaders.push({ ...item, isHeader: false });
  });

  return dataWithHeaders;
};

export default preprocessData;

// const preprocessData = (data :any) => {

//   let todayDate = new Date().setHours(0, 0, 0, 0);

//   let yesterDate = todayDate - 864e5

//   let header : any = null ;

//   const dataWithHeaders : any = [];

//   data.map((item:any) =>
//   {
//     let day = new Date(Number(item.timestamp)).setHours(0, 0, 0, 0);

//       if(day == todayDate)
//       {
//         header = 'Today';
//         item.dateTime = formatDate(Number(item.timestamp), "time")

//       }
//       else if(day == yesterDate)
//       {
//         header = 'Yesterday';
//         item.dateTime = formatDate(Number(item.timestamp), "time")

//       }
//       else
//       {
//         header = 'Old';
//         item.dateTime = formatDate(Number(item.timestamp), "date")

//       }

//     let headerExists = dataWithHeaders.find((item:any) => item.isHeader && item.title === header);

//     if (!headerExists)
//     {
//       dataWithHeaders.push({ isHeader: true, title: header });
//     }

//     dataWithHeaders.push({ ...item, isHeader: false });
//   });
//   return dataWithHeaders;
// };

interface CallLogEntry {
  phoneNumber: string;
  dateTime:string;
  timestamp:string;
  name?: string; // Optional name field
}

// function processedContacts(callLogs: CallLogEntry[]): {
//   uniqueContacts: CallLogEntry[];
//   topFiveNumbersWithNames: {phoneNumber: string; name?: string}[];
// } {
//   const frequencyMap: Record<string, number> = {};
//   const uniqueContactsMap: Map<string, CallLogEntry> = new Map();
//   for (const log of callLogs) {
//     frequencyMap[log.phoneNumber] = (frequencyMap[log.phoneNumber] || 0) + 1;
//     if (!uniqueContactsMap.has(log.phoneNumber)) {
//       uniqueContactsMap.set(log.phoneNumber, log);
//     }
//   }
//   const topFiveNumbersWithNames = Object.entries(frequencyMap)
//     .sort((a, b) => b[1] - a[1])
//     .slice(0, 5)
//     .map(([phoneNumber]) => {
//       const contact = uniqueContactsMap.get(phoneNumber);
//       return {
//         phoneNumber,
//         firstName: contact?.name,
//       };
//     });

//   const uniqueContacts = Array.from(uniqueContactsMap.values());
//   return {
//     uniqueContacts,
//     topFiveNumbersWithNames,
//   };
// }

function processedContacts(callLogs: CallLogEntry[]): {
  uniqueContacts: CallLogEntry[];
  topFiveNumbersWithNames: { phoneNumber: string; name?: string }[];
} {
  const sevenDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000; // Timestamp for 7 days ago

  // Helper function to normalize phone numbers
  const normalizePhoneNumber = (phoneNumber: string): string => {
    // Remove all non-numeric characters except "+"
    let normalized = phoneNumber.replace(/[^+\d]/g, "");

    // Add country code if missing
    if (!normalized.startsWith("+")) {
      normalized = "+91" + normalized; // Default to +91 if no country code
    }
    return normalized;
  };

  // Frequency map and unique contacts map
  const frequencyMap: Record<string, number> = {};
  const uniqueContactsMap: Map<string, CallLogEntry> = new Map();

  // Normalize numbers and populate uniqueContactsMap and frequencyMap
  for (const log of callLogs) {
    const normalizedNumber = normalizePhoneNumber(log.phoneNumber);

    // Update frequency map
    frequencyMap[normalizedNumber] = (frequencyMap[normalizedNumber] || 0) + 1;

    // Update unique contacts map
    if (!uniqueContactsMap.has(normalizedNumber)) {
      uniqueContactsMap.set(normalizedNumber, { ...log, phoneNumber: normalizedNumber });
    }
  }

  // Filter logs for outgoing calls within the last 7 days
  const filteredLogs = callLogs.filter(
    (log) => log.timestamp > sevenDaysAgo && log.type === "OUTGOING"
  );

  // Update frequency map based on filtered logs
  const filteredFrequencyMap = filteredLogs.reduce<Record<string, number>>((acc, log) => {
    const normalizedNumber = normalizePhoneNumber(log.phoneNumber);
    acc[normalizedNumber] = (acc[normalizedNumber] || 0) + 1;
    return acc;
  }, {});

  // Process the top 5 most frequent phone numbers
  const topFiveNumbersWithNames = Object.entries(filteredFrequencyMap)
    .sort(([, countA], [, countB]) => countB - countA) // Sort by frequency in descending order
    .slice(0, 10) // Take the top 5
    .map(([phoneNumber]) => {
      const contact = uniqueContactsMap.get(phoneNumber);
      // console.log("uniqueContactsMap ",JSON.stringify(contact));
      return {
        phoneNumber,
        firstName: contact?.name, // Include name if available
      };
    });

  // Extract unique contacts
  const uniqueContacts = Array.from(uniqueContactsMap.values());
    // console.log("topFiveNumbersWithNames",);
    
  return {
    uniqueContacts,
    topFiveNumbersWithNames,
  };
}


const convertJsonToCsv = (jsonArray: any[]) => {
  // Extracting header from the first element of the JSON array
  const headers = Object.keys(jsonArray[0]);

  // Creating CSV content
  const csvContent = [
    headers.join(';'),
    ...jsonArray.map(obj => headers.map(header => obj[header]).join(';')),
  ].join('\n');

  return csvContent;
};

const convertToTimestamp = (dateString: any) => {
  // Parse the date string with moment
  const date = moment(dateString);

  // Get the timestamp in milliseconds
  const timestamp = date.valueOf();

  return timestamp;
};

const hasLocationPermission = async () => {
  if (Platform.OS === 'android') {
    const result = await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
    if (result === RESULTS.GRANTED) {
      return true;
    } else {
      const result1 = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
      return result1 === RESULTS.GRANTED;
    }
  } else {
    const result = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
    if (result === RESULTS.GRANTED) {
      return true;
    } else {
      const result1 = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      return result1 === RESULTS.GRANTED;
    }
  }
};

const filterGlobalTimeline = (data: any, type: string) => {
  return data.filter((v: any, i: any) => {
    return v.type === type;
  });
};

function scrollInterpolator(index: any, carouselProps: any) {
  const range = [1, 0, -1];
  const inputRange = 1;
  const outputRange = range;

  return {inputRange, outputRange};
}

function animatedStyles(index: any, animatedValue: any, carouselProps: any) {
  const translateProp = carouselProps.vertical ? 'translateY' : 'translateX';
  let animatedOpacity = {};
  let animatedTransform = {};

  if (carouselProps.inactiveSlideOpacity < 1) {
    animatedOpacity = {
      opacity: animatedValue.interpolate({
        inputRange: [-1, 0, 1],
        outputRange: [
          carouselProps.inactiveSlideOpacity,
          1,
          carouselProps.inactiveSlideOpacity,
        ],
      }),
    };
  }

  if (carouselProps.inactiveSlideScale < 1) {
    animatedTransform = {
      transform: [
        {
          scale: animatedValue.interpolate({
            inputRange: [-1, 0, 1],
            outputRange: [
              carouselProps.inactiveSlideScale,
              1,
              carouselProps.inactiveSlideScale,
            ],
          }),
        },
        {
          [translateProp]: animatedValue.interpolate({
            inputRange: [-1, 0, 1],
            outputRange: [
              TRANSLATE_VALUE * carouselProps.inactiveSlideScale,
              0,
              -TRANSLATE_VALUE * carouselProps.inactiveSlideScale,
            ],
          }),
        },
      ],
    };
  }

  return {
    ...animatedOpacity,
    ...animatedTransform,
  };
}

const _createAlterLinks = (data: any): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    let buo = await branch.createBranchUniversalObject('canonicalIdentifier', {
      title: 'Telephone App',
      contentDescription: 'This is the link for telephone app',
      contentMetadata: {
        customMetadata: {
          key1: 'telephone',
        },
      },
    });

    let linkProperties = {
      feature: 'sharing',
      channel: '',
    };

    let res = {
      useralterLink: '',
     
    };

    
    let userlinkData = {
      metaData: data,
      isShowBussiness: 'false',
    };
    let controlParams = {
      $desktop_url: 'alphadialer.app.link',
      custom: JSON.stringify(userlinkData),
    };

    let response = await buo.generateShortUrl(linkProperties, controlParams);
    // console.log("response",JSON.stringify(response));
    res.useralterLink = response.url;
    resolve(res);
  });
};

const _createLinks = (data: any): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    let buo = await branch.createBranchUniversalObject('canonicalIdentifier', {
      title: 'Telephone App',
      contentDescription: 'This is the link for telephone app',
      contentMetadata: {
        customMetadata: {
          key1: 'telephone',
        },
      },
    });

    let linkProperties = {
      feature: 'sharing',
      channel: '',
    };

    let res = {
      userLink: '',
      busLink: '',
    };
    // console.log("data controlParams: ",data);

    if (data.isBusinessUser) {
      let linkData = {
        metaData: data,
        isShowBussiness: 'true',
      };
      let controlParams = {
        $desktop_url: 'alphadialer.app.link',
        custom: JSON.stringify(linkData),
      };

      let response = await buo.generateShortUrl(linkProperties, controlParams);
      res.busLink = response.url;
    }

    let userlinkData = {
      metaData: data,
      isShowBussiness: 'false',
    };
    let controlParams = {
      $desktop_url: 'alphadialer.app.link',
      custom: JSON.stringify(userlinkData),
    };

    let response = await buo.generateShortUrl(linkProperties, controlParams);
    res.userLink = response.url;
    resolve(res);
  });
};

const _readLinks = (): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    branch.subscribe({
      onOpenStart: ({uri, cachedInitialEvent}: any) => {},
      onOpenComplete: ({error, params, uri}: any) => {
        if (params) {
          //
          if (params['custom']) {
            let parseData = JSON.parse(params.custom);
            let data = parseData.metaData;
            let response = {data: data, status: 'true'};
            resolve(response);
          }
        } else {
          let response = {data: '', status: 'false'};
          reject(response);
        }
      },
    });
  });
};

const simplifyArray = input => {
  let arr = [];

  // Function to flatten nested arrays
  const flattenArray = arr => {
    return arr.reduce(
      (acc, val) =>
        Array.isArray(val) ? acc.concat(flattenArray(val)) : acc.concat(val),
      [],
    );
  };

  // Parse the input if it's a string
  if (typeof input === 'string') {
    try {
      arr = JSON.parse(input);
      // Check if the first element starts with ["[
      if (
        arr.length > 0 &&
        typeof arr[0] === 'string' &&
        arr[0].startsWith('["')
      ) {
        arr = JSON.parse(arr[0]);
      }
    } catch (e) {
      console.error('Invalid JSON string', e);
      return [];
    }
  } else if (Array.isArray(input)) {
    arr = input;
  } else {
    return [];
  }

  // Flatten the array
  arr = flattenArray(arr);

  // Filter out empty strings and invalid entries
  arr = arr.filter((item:any) => typeof item === 'string' && item.trim() !== '');

  return arr;
};

const isEmpty = (obj: any) => {
  if (obj !== undefined && obj !== null) {
    return Object.keys(obj).length === 0;
  } else {
    return true;
  }
};

const getDisplayName = (user:any) => {
  if (!user || typeof user !== "object") {
    return ""; // ✅ Return empty if user is undefined or not an object
  }

  const { firstName, lastName, phoneNumber } = user;

  if (!firstName || firstName.trim() === "") {
    return phoneNumber ? "" : ""; // ✅ Fallback to phoneNumber if available
  }

  return `${firstName.trim()} ${lastName ? lastName.trim() : ""}`.trim(); // ✅ Prevents extra spaces
};

const processPhoneNumber = (phoneNumber: any) => {
  const cleanedNumber = phoneNumber.replace(/[^0-9]/g, '');
  const numberLength = cleanedNumber.length;

  if (numberLength === 10) {
    return cleanedNumber;
  } else if (numberLength > 10) {
    return cleanedNumber.slice(-10);
  } else {
    return cleanedNumber;
  }
};

export {
  checkEmail,
  validateMobile,
  showMessage,
  countryCodes,
  bloodGroups,
  ServicesData,
  getCallLogs,
  getSIMInfo,
  processPhoneNumber,
  formatDate,
  formatTimestamp,
  formatTimestamp2,
  processAlternateNumber,
  normalizePhoneNumber,
  getDisplayName,
  formatCallData,
  getContacts,
  formatContactData,
  convertJsonToCsv,
  convertToTimestamp,
  addHeadersToTimelineData,
  deleteContact,
  openContactForm,
  hasLocationPermission,
  filterGlobalTimeline,
  preprocessData,
  getDistanceFromLatLonInKm,
  processedContacts,
  scrollInterpolator,
  animatedStyles,
  filterContactsBy,
  filterDialerContacts,
  formatDateTimeline,
  _createLinks,
  _readLinks,
  getLast6Months,
  _createAlterLinks,
  isValidUrl,
  simplifyArray,
  isEmpty,
};