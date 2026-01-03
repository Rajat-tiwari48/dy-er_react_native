import AsyncStorage from '@react-native-async-storage/async-storage';
import Vasern from 'vasern';
import { NativeModules } from 'react-native';
import { useSelector } from 'react-redux';
import store from '../Redux/Store';
const { ContactsModule } = NativeModules;

let ContactSchema = {
  name: 'Contacts',
  props: {
    fn: 'string',
    ln: 'string',
    pn: 'string',
    uid: '?string',
    pr: '?string',
    us: '?string',
    cc: '?object',
    ar: '?boolean',
    hc: '?object',
    dz: '?string',
    co: '?string',
    em: '?string',
    upi: '?string',
    bg: '?string',
    uq: '?string',
    rid: '?string',
    fav: '?boolean',
    spam: '?boolean',
    blk: '?boolean',
    dn: '?string',
    as: '?object',
    bu: '?object',
    an: '?array',
    isB: '?boolean',
    fromB: '?boolean',
    pt: '?string',
    buNum: '?string',
    g: '?array',
  },
};

const VasernDB = new Vasern({
  schemas: [ContactSchema],
  version: 1,
});

const {Contacts} = VasernDB;


const getAllDBContacts = () => {
  return new Promise((resolve, reject) => {
    try {
      const firstTime = new Date();
      // console.log('deeps11111111', firstTime);
      //   console.log('22222222222');

          ContactsModule.readJsonFile(
            'contacts.json',
            (jsonContent:any) => {
              // On success, resolve the promise with the file content
              try {
                // alert('33333333');
                const jsonObject = JSON.parse(jsonContent);
                // console.log('aaaaa');
                resolve(jsonObject);  // Resolve with the parsed JSON object
              } catch (error) {
                console.error("Error parsing JSON:", error);
                reject([]);  // Reject if JSON parsing fails
              }
            },
            (error:any) => {
              // On failure, reject the promise with the error
              // alert("Error reading file:"+error);
              resolve([]);
            }
          );
       
    } catch (err) {
      reject(err);
    }
  });
};

// const getAllDBContacts = () => {
//   return new Promise(async (resolve, reject) => {
//     try {
//       const firstTime = new Date();
//       console.log("11111111", firstTime);
//       console.log("22222222222");

//       // Check if file exists first
//       // await checkFileExists("contacts.json");

//       // If file exists, read it
//       ContactsModule.readJsonFile(
//         "contacts.json",
//         (jsonContent: any) => {
//           try {
//             const jsonObject = JSON.parse(jsonContent);
//             resolve(jsonObject); // Resolve with the parsed JSON object
//           } catch (error) {
//             console.log("Error parsing JSON:", error);
//             reject(error); // Reject if JSON parsing fails
//           }
//         },
//         (error: any) => {
//           console.log("Error reading file:", error);
//           reject(error);
//         }
//       );
//     } catch (err) {
//       console.error("Error:", err);
//       reject(err);
//     }
//   });
// };

const addContactToDB = (data: any) => {
  // return Contacts.insert(data, (save = true))[0];
};

const addAllContactToDB = (data: any) => {
  // console.log("data addall==>",JSON.stringify(data));

  // return Contacts.insert(data, (save = true));
};

const updateDBContact = (data: any) => {
  //
  //  console.log("updateDBContact==>",data);

  console.log(data.id);
  return Contacts.update(data.id, data);
};

const updateDBContactbyPhone = (data: any) => {
  //
  //  console.log("updateDBContact==>",data);

  console.log(data.id);
  return Contacts.update(data.phoneNumber, data);
};

const updateDBContactLocal = (data: any) => {
  //
  return Contacts.update(data.userId, data);
};

const checkContactInLocalDB = (data: any) => {
  console.log('data.phoneNumber', data.phoneNumber);

  return Contacts.get({phoneNumber: data.phoneNumber}) ? true : false;
};

const checkContactInLocalDBNum = (number: any) => {
  // console.log('phoneNumber local db', number);
  const state = store.getState()
  let contactData = state.deviceData?.contactData || []; // Fallback to an empty array if undefined
 
//  console.log("contactData",JSON.stringify(contactData));
 
if (typeof contactData === "string") {

  
  try {
    contactData = JSON.parse(contactData);
  } catch (error) {
  //  console.error("❌ Error parsing contactData JSON:", error);
    contactData = []; // Fallback to an empty array
  }
  // console.log("contact lenght",contactData.length);
  
}

if (!Array.isArray(contactData)) {
  console.error("contactData is not an array: DBNum", contactData);
  return false; // Early return to avoid further issues
}

// console.log("contact lenght",JSON.stringify(contactData));


// Check if the number exists in contactData
const index = contactData.findIndex((item: any) => {
  // Normalize the phone number and alternate numbers for exact match
  const normalizedPhone = item.phoneNumber?.toString().trim();
  let normalizedAlternateNumbers: any = [];
  // console.log("alternateNumber before",item.alternateNumber);

  try {
    // Parse alternateNumber string into an array
    if (typeof item.alternateNumber === 'string') {
      normalizedAlternateNumbers =  JSON.parse(item.alternateNumber);

      // console.log("alternateNumber iffff",normalizedAlternateNumbers);
      
    } else {
      normalizedAlternateNumbers =  item.alternateNumber;
      // console.log("alternateNumber else",normalizedAlternateNumbers);

    }
    // normalizedAlternateNumbers =  JSON.parse(item.alternateNumber);
  } catch (error) {
    console.error("Error parsing alternateNumber for contact:", item);
  }

  // console.log("normalizedPhone",normalizedAlternateNumbers);
  
  // Ensure to check for exact matches, not partial matches
  return normalizedPhone === number || normalizedAlternateNumbers.some((alt: string) => alt.trim() === number);
});
  //  console.log("contatdata len",index);
  
  return index !=-1 ? true : false;
};

const getContactInLocalDB = (number: any) => {
  const state = store.getState();
  let contactData = state.deviceData.contactData;
  
  if (!Array.isArray(contactData)) {
    console.warn('contactData is not an array or is undefined: localDB', contactData);
    return null; // Return null if the data is not valid
  }
  
  const index = contactData.findIndex((item: any) => {
    return item.phoneNumber === number ;
  });

  return index !== -1 ? contactData[index] : null;
};



const getContactInLocalDBWithNumber = (number: any) => {

  // console.log("phoneNumber",number);
  
  const state = store.getState()
 let contactData = state.deviceData.contactData;
//  console.log("contactData getContactInLocalDBWithNumber",JSON.stringify(contactData.length));

//  alert(contactData.length)
if (contactData && Array.isArray(contactData) && contactData.length > 0) {
  // const index = contactData.findIndex((item: any) => item.phoneNumber === number || (item.alternateNumber && item.alternateNumber.includes(number)));
  const index = contactData.findIndex((item: any) => {
    // Normalize the phone number and alternate numbers for exact match
    const normalizedPhone = item.phoneNumber?.toString().trim();
    let normalizedAlternateNumbers: string[] = [];
  
    try {
      // Parse alternateNumber string into an array
      if (typeof item.alternateNumber === 'string') {
        normalizedAlternateNumbers =  JSON.parse(item.alternateNumber);
  
        // console.log("alternateNumber iffff",normalizedAlternateNumbers);
        
      } else {
        normalizedAlternateNumbers =  item.alternateNumber;
        // console.log("alternateNumber else",normalizedAlternateNumbers);
  
      }
      // normalizedAlternateNumbers =  JSON.parse(item.alternateNumber);
    } catch (error) {
      console.error("Error parsing alternateNumber for contact:", item);
    }
  
  
    // Ensure to check for exact matches, not partial matches
    return normalizedPhone === number || normalizedAlternateNumbers.some((alt: string) => alt.trim() === number);
  });

  
  let data = contactData[index];
  return data;
} else {
  console.warn("contactData is not available or not an array.");
  return null;
}

};

const getlocalDataDetails = async (data: any) => {
  // Check if the phone number starts with +91
  const phoneNumber = data.phoneNumber;
  let contact = null;

  // Step 1: Check the number as is
  try {
    contact = await Contacts.get({phoneNumber: phoneNumber});
    if (contact.length > 0) {
      return contact;
    }
  } catch (error) {
    console.error('Error fetching contact with original number:', error);
  }

  // Step 2: If not found and number doesn't start with +91, prepend +91 and check again
  if (!phoneNumber.startsWith('+91')) {
    const formattedPhoneNumber = `+91${phoneNumber}`;
    try {
      contact = await Contacts.get({phoneNumber: formattedPhoneNumber});
      if (contact.length > 0) {
        return contact;
      }
    } catch (error) {
      console.error('Error fetching contact with +91 prefixed number:', error);
    }
  }

  // If contact is not found in both checks, return null
  return null;
};

const checkContactInLocalDBOldFriend = (data: any) => {
  return Contacts.get({userId: data._id}) ? true : false;
};

const removeContactFromDB = (data: any) => {
  return Contacts.remove(data);
};

const deleteAllRecords = () => {
  AsyncStorage.setItem('isChecked', JSON.stringify(false));

  Contacts.removeAllRecords();
};

const updateContactInDB = (data: any) => {
  // Find contact by uid and update
  const contact = Contacts.get({ uid: data.uid });
  if (contact && contact.length > 0) {
    return Contacts.update(contact[0].id, data);
  }
  return null;
};

export {
  getAllDBContacts,
  addContactToDB,
  deleteAllRecords,
  updateDBContact,
  checkContactInLocalDB,
  updateDBContactbyPhone,
  getContactInLocalDBWithNumber,
  addAllContactToDB,
  checkContactInLocalDBNum,
  removeContactFromDB,
  updateDBContactLocal,
  checkContactInLocalDBOldFriend,
  getContactInLocalDB,
  getlocalDataDetails,
  updateContactInDB,
};
