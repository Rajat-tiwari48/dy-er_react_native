import {call, put, takeLatest} from 'redux-saga/effects';
import {
  DELETE_CONTACT,
  GET_CALL_LOGS,
  GET_CONTACTS,
  GET_CONTACTS_SHORT,
  GET_FAVOURITE_REQUEST,
  GET_FAVOURITE_SUCCESS,
  GET_MINI_STATUS,
  GET_MINI_STATUS_FAILURE,
  GET_MINI_STATUS_SUCCESS,
  GET_REGISTERED_CONTACT,
  SET_CALL_HISTORY,
  SET_CALL_LOGS,
  SET_CONTACTS,
  SET_FREQUENT_CONTACTS,
  SET_REGISTERED_CONTACT,
} from '../Constants';
import {
  convertJsonToCsv,
  deleteContact,
  formatCallData,
  getCallLogs,
  getContacts,
  processedContacts,
  showMessage,
} from '../../Utils';
import {callApi, callApiFormdata} from '../../Utils/ApiConfig';
import {getAllDBContacts, updateDBContact} from '../../LocalDB/ContactDB';
import store from '../Store';
import socket from '../../Utils/socket';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeModules } from 'react-native';
import { setContactsLoaded, setContactsShort, setContactsShortFailure } from '../Actions/DeviceDataAction';
const { ContactsModule } = NativeModules;
import RNFS from 'react-native-fs';

/////// watcher actions

function* getCallLogsAction(action: any) {
  try {
    let response = yield call(getCallLogs, action.data);

    // console.log("response  logs:",response);

    let callHistory = [];

    if (action.data?.type === 'history') {
      callHistory = yield call(formatCallData, response, 'ALL');
      yield put({type: SET_CALL_HISTORY, data: callHistory});
    } else {
      const resData = yield call(processedContacts, response);
      const {uniqueContacts, topFiveNumbersWithNames} = resData;
      yield put({type: SET_FREQUENT_CONTACTS, data: topFiveNumbersWithNames});
      let responseData = {
        ALL: [],
        MISSED: [],
        INCOMING: [],
        OUTGOING: [],
        UNKNOWN: [],
        UNCONNECTED: [],
      };
      responseData.ALL = yield call(formatCallData, uniqueContacts, 'ALL');
      responseData.MISSED = yield call(
        formatCallData,
        uniqueContacts,
        'MISSED',
      );
      responseData.INCOMING = yield call(
        formatCallData,
        uniqueContacts,
        'INCOMING',
      );
      responseData.OUTGOING = yield call(
        formatCallData,
        uniqueContacts,
        'OUTGOING',
      );
      responseData.UNKNOWN = yield call(
        formatCallData,
        uniqueContacts,
        'UNKNOWN',
      );
      responseData.UNCONNECTED = yield call(
        formatCallData,
        uniqueContacts,
        'UNCONNECTED',
      );
      // console.log("SET_CALL_LOGS","SET_CALL_LOGS");
      
      yield put({type: SET_CALL_LOGS, data: responseData});
    }
  } catch (error) {
    console.log('error : ', error);
  }
}
const checkFileExists = (fileName: string) => {
  return new Promise((resolve, reject) => {
    try {
      ContactsModule.checkFileExists(
        fileName,
        (exists: boolean) => {
          if (exists) {
            resolve(true); // File exists
          } else {
            reject("File does not exist");
          }
        },
        (error: any) => {
          console.error("Error checking file existence:", error);
          reject(error);
        }
      );
    } catch (err) {
      reject(err);
    }
  });
};

function* getContactsAction(action: any) {
  // alert("hiii");
  console.log("action log",JSON.stringify(action.data.type));
  // showMessage("start processing")
  try {
    let response = yield call(getAllDBContacts);
    // alert("res : from db "+response);
      // console.log('res db lenght',response);
        if(response.length == 0)
        {
         response = yield call(getContacts);

      }
      if(action.data.type === "RESET"){

        yield put(setContactsLoaded(false));

        AsyncStorage.setItem('isChecked', JSON.stringify(false));
        response = yield call(getContacts);
        console.log(" alert(contactData.length)",response);
        
        // showMessage("getting response processing")
      }
    
    const state = store.getState();
    const isLogin = state.user?.userData?.token !== undefined;
    // console.log("state",JSON.stringify(state));
    
    console.log(" a122222",isLogin);

    if (isLogin) {
      AsyncStorage.setItem('isChecked', JSON.stringify(true));
      // alert("check registred")
      console.log(" a333333");
      yield put({type: SET_CONTACTS, data: response});

       yield put({type: GET_REGISTERED_CONTACT, data: response,isRegisteredUserChecked: true,});

      yield put(setContactsLoaded(true));
      console.log(" a44444444");


      // showMessage("loading done data set")

    } else {
      console.log(" a5555555");

      yield put({
        type: SET_CONTACTS,
        data: response,
        isRegisteredUserChecked: false,
      });
    }

  } catch (error) {
    console.log("error ",error);
    
    // Handle error
  }
}

function normalizePhoneNumber(phoneNumber:any) {
  if (!phoneNumber) return '';

  // Remove all non-numeric characters except leading '+'
  const cleanedNumber = phoneNumber.replace(/[^\d]/g, '');

  // Always return the last 10 digits of the number
  return cleanedNumber.slice(-10);
}

function* getRegisteredContactAction(action: any) {
  console.log("getRegisteredContactAction");
  
  const filePath = RNFS.DocumentDirectoryPath + '/contacts.json'; // Path to contacts.json in the downloads folder

  console.log("filePath",filePath);
  
  const formData = new FormData();
  formData.append('contactFile', {
    uri: `file://${filePath}`, // File URI
    name: 'contacts.json', // File name
    type: 'application/json', // File MIME type
  });

  console.log("bodyyyy=>> ", JSON.stringify(formData));
  console.log("filepath=>> ", JSON.stringify(filePath));


  try {
    // Call the API to get registered contacts
    let response = yield call(callApiFormdata, 'storeContacts', 'POST', formData);
    console.log("res : =========>", JSON.stringify(response));

    if (response.status === 'success') {
      // Get registered contacts from the server response
      const registeredContacts = response.data;

      // Fetch local contacts from the database
      const localContacts = yield call(getAllDBContacts);
      
      const registeredContactsMap = new Map();
      registeredContacts.forEach((regContact:any) => {
        const normalizedNumber = normalizePhoneNumber(regContact.phoneNumber);
        registeredContactsMap.set(normalizedNumber, regContact);
      });
      
      const mergedContacts = localContacts.map((localContact:any) => {
        const normalizedLocalNumber = normalizePhoneNumber(localContact.phoneNumber);
        const matchedContact = registeredContactsMap.get(normalizedLocalNumber);
      
        if (matchedContact) {
          // console.log("matchContact   == > ",JSON.stringify(matchedContact));
          // if(localContact.phoneNumber === "+918950177852"){
          //   console.log("localContact.phoneNumber",localContact.groups);
            
          // }
          // Merge the local contact with the registered contact data
          matchedContact.firstName = localContact.firstName;
          matchedContact.lastName = localContact.lastName;
          matchedContact.alternateNumber = localContact.alternateNumber;
          matchedContact.defaultNumber = localContact.defaultNumber;
          matchedContact.groups = localContact.groups;
          matchedContact.isSpam = localContact.isSpam;

          // // Add user status, availability status, and profile from merged contact
          // matchedContact.userStatus = matchedContact.userStatus || localContact.userStatus;
          // matchedContact.availabilityStatus = matchedContact.availabilityStatus || localContact.availabilityStatus;
          // matchedContact.profile = matchedContact.profile || localContact.profile;

          return {
            ...localContact,
            ...matchedContact, // This will update local contact fields with the registered contact data
          };
        }
        // If no match is found, return the original local contact unchanged
        return localContact;
      });

      // Write the filtered and merged contacts back to contacts.json file
      const mergedContactsJson = JSON.stringify(mergedContacts, null, 2); // Pretty format the JSON
      yield RNFS.writeFile(filePath, mergedContactsJson, 'utf8');

      // console.log('Updated contacts written to contacts.json:',mergedContactsJson);

      // Dispatch updated contacts to the store
      yield put({
        type: SET_CONTACTS,
        data: mergedContacts,
        isRegisteredUserChecked: true,
      });
    }
  } catch (err) {
    console.log('storeContacts err', err);
  }
}



function* getFavouriteAction(action: any) {
  const state = store.getState();
  try {
    let array = [...state.deviceData.contactData];
    array = array.filter((v, i) => {
      return v.isFavourite;
    });
    yield put({type: GET_FAVOURITE_SUCCESS, data: array});
  } catch (error) {}
}

function* deleteContactAction(action: any) {
  yield call(deleteContact, action.data);
}
function* getMiniStatus(action: any){
  try{
    let body = {
      phoneNumber: action.phoneNumber, 
    }
    console.log("phone num =------> ",action);
    
    let response = yield call(callApi, "getUserStatusbyPhoneNumber", "POST", body)
    // 
    console.log("ressssss",JSON.stringify(response));
    
    if (response.status === "success") {
      yield put({ type: GET_MINI_STATUS_SUCCESS, data: response.data });
    } else {
      yield put({ type: GET_MINI_STATUS_FAILURE, error: response.status });
    }
  }
  catch(error){

  }
}

function* getShortContacts() {
  try {
    // Call the async function to get contacts from NativeModules
    const contacts = yield call(() => {
      return new Promise((resolve, reject) => {
        // Only pass one argument (success callback)
        ContactsModule.getPrimaryContacts((result) => {
          if (result) {
            console.log("result in state done");
            
            resolve(result);  // Resolve on success
          } else {
            reject('No contacts found');  // Reject if no result
          }
        });
      });
    });

    // Dispatch success action with the contacts
    yield put(setContactsShort(contacts, false));  // Store contacts in `shortContactList`

  } catch (error) {
    // Dispatch failure action if there was an error
    yield put(setContactsShortFailure(error.toString()));
  }
}

// Watcher saga: spawn a new getShortContacts task on each GET_CONTACTS_SHORT action
export function* watchGetContactsShort() {
  yield takeLatest(GET_CONTACTS_SHORT, getShortContacts);
}


// watcher functions

export function* watchGetCallLogs() {
  yield takeLatest(GET_CALL_LOGS, getCallLogsAction);
}

export function* watchGetRegisteredContact() {
  yield takeLatest(GET_REGISTERED_CONTACT, getRegisteredContactAction);
}

export function* watchGetContact() {
  yield takeLatest(GET_CONTACTS, getContactsAction);
}

export function* watchDeleteContact() {
  yield takeLatest(DELETE_CONTACT, deleteContactAction);
}

export function* watchGetFavourite() {
  yield takeLatest(GET_FAVOURITE_REQUEST, getFavouriteAction);
}

export function* watchGetMiniStatus(){
  yield takeLatest(GET_MINI_STATUS, getMiniStatus)
}