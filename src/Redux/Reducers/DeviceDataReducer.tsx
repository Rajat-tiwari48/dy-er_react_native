import AsyncStorage from '@react-native-async-storage/async-storage';
import {formatCallData} from '../../Utils';
import {
  GET_CALL_HISTORY,
  GET_CALL_LOGS,
  GET_CALL_LOGS_SUCCESS,
  GET_CONTACTS,
  GET_FAVOURITE_SUCCESS,
  GET_MINI_STATUS,
  GET_MINI_STATUS_FAILURE,
  GET_MINI_STATUS_SUCCESS,
  RESET_CALL_HISTORY,
  SET_CALL_HISTORY,
  SET_CALL_LOGS,
  SET_CONTACTS,
  SET_FREQUENT_CONTACTS,
  SET_REGISTERED_CONTACT,
  UPDATE_AVAILABLITY_STATUS_LIVE,
  UPDATE_BLOCK_STATUS,
  UPDATE_CALL_LOGS,
  UPDATE_DEFAULT_NUMBER,
  UPDATE_FILTERED_CONTACTS,
  UPDATE_FREQUENT_STATUS,
  UPDATE_GROUP_BY_CONTACT,
  UPDATE_GROUP_NAMES,
  UPDATE_PROFILE_NUMBER,
  UPDATE_SPAM_STATUS,
  UPDATE_AVAILABLITY_STATUS,
  GET_CONTACTS_SHORT,
  SET_CONTACTS_SHORT,
  SET_CONTACTS_SHORT_FAILURE,
  SET_CONTACTS_LOADED
} from '../Constants';
import {updateDBContact, updateDBContactbyPhone} from '../../LocalDB/ContactDB';

const initialState = {
  fullCallsLogs: [],
  allCalls: [],
  missedCalls: [],
  receivedCalls: [],
  outgoingCalls: [],
  disconnectedCalls: [],
  rejectedCalls: [],
  callLogsLoading: true,
  contactData: [],
  registeredContacts: [],
  contactAppReg: [],
  isContactLoading: false,
  filteredContacts: [],
  isFrequentSelected: true,
  favouriteContact: [],
  frequentContacts: [],
  isContactsLoaded: false,
  isRegisteredUserChecked: null,
  callHistory: [],
  statusResponse: {},
  shortContactList:[],
  callHistoryLoading: true,
  groups: [
    {
      id: 1,
      name: 'Public',
      isSelected: false,
    },
    {
      id: 2,
      name: 'Friends',
      isSelected: false,
    },
    {
      id: 3,
      name: 'Family',
      isSelected: false,
    },
    {
      id: 4,
      name: 'Office',
      isSelected: false,
    },
    {
      id: 5,
      name: 'Group-1',
      isSelected: false,
    },
    {
      id: 6,
      name: 'Group-2',
      isSelected: false,
    },
    {
      id: 7,
      name: 'Group-3',
      isSelected: false,
    },
    {
      id: 8,
      name: 'Group-4',
      isSelected: false,
    },
  ],
    searchGroups: [
      {
        id: 9,
        name: 'Saved Contacts',
        isSelected: false,
      },
      {
        id: 10,
        name: 'Services Near Me',
        isSelected: false,
      },
      {
        id: 11,
        name: 'By Blood Group',
        isSelected: false,
      },
      {
        id: 12,
        name: 'Old Friend',
        isSelected: false,
      },
    ],
};

const DeviceDataReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case GET_CALL_LOGS:
      return {
        ...state,
        callLogsLoading: true,
      };

    case GET_CALL_LOGS_SUCCESS:
      return {
        ...state,
        fullCallsLogs: action.data,
        callLogsLoading: false,
      };

    case SET_CALL_LOGS:
      return {
        ...state,
        allCalls: action.data.ALL,
        missedCalls: action.data.MISSED,
        receivedCalls: action.data.INCOMING,
        outgoingCalls: action.data.OUTGOING,
        disconnectedCalls: action.data.UNCONNECTED,
        rejectedCalls: action.data.UNKNOWN,
        callLogsLoading: false,
      };

    case UPDATE_CALL_LOGS:
      let selectedIndex = action.data.index;

      let allCalls = [...state.allCalls],
        missedCalls = [...state.missedCalls],
        receivedCalls = [...state.receivedCalls],
        outgoingCalls = [...state.outgoingCalls],
        disconnectedCalls = [...state.disconnectedCalls],
        rejectedCalls = [...state.rejectedCalls];

      let currentArray: any = [];

      if (action.data.selectedTab === 'ALL') currentArray = [...state.allCalls];
      else if (action.data.selectedTab === 'MISSED')
        currentArray = [...state.missedCalls];
      else if (action.data.selectedTab === 'INCOMING')
        currentArray = [...state.receivedCalls];
      else if (action.data.selectedTab === 'OUTGOING')
        currentArray = [...state.outgoingCalls];
      else if (action.data.selectedTab === 'UNCONNECTED')
        currentArray = [...state.disconnectedCalls];
      else if (action.data.selectedTab === 'UNKNOWN')
        currentArray = [...state.rejectedCalls];
      else [...state.allCalls];

      let selectedItem = currentArray[selectedIndex];
      if (action.data.type === 'expand') {
        let isExpand = selectedItem.isExpand ? false : true;
        selectedItem.isExpand = isExpand;
        currentArray[selectedIndex] = selectedItem;
      }
      currentArray.map((item, index) => {
        if (index !== selectedIndex) item.isExpand = false;
      });

      if (action.data.selectedTab === 'ALL') allCalls = currentArray;
      else if (action.data.selectedTab === 'MISSED') missedCalls = currentArray;
      else if (action.data.selectedTab === 'INCOMING')
        receivedCalls = currentArray;
      else if (action.data.selectedTab === 'OUTGOING')
        outgoingCalls = currentArray;
      else if (action.data.selectedTab === 'UNKNOWN')
        rejectedCalls = currentArray;
      else if (action.data.selectedTab === 'UNCONNECTED')
        disconnectedCalls = currentArray;
      else allCalls = currentArray;

      return {
        ...state,
        allCalls: allCalls,
        missedCalls: missedCalls,
        receivedCalls: receivedCalls,
        outgoingCalls: outgoingCalls,
        disconnectedCalls: disconnectedCalls,
        rejectedCalls: rejectedCalls,
      };

    case GET_CONTACTS:
      console.log("get contacct");
      // alert('get contact')

      return {
        ...state,
        isContactLoading: true,
      };

      
    case SET_CONTACTS: //
    // console.log("set ccontaccts ");
    // alert('set contact'+action.data.length)
      return {
        ...state,
        contactData: action.data,
        isContactLoading: false,
        isRegisteredUserChecked:
          action?.isRegisteredUserChecked === undefined
            ? null
            : action?.isRegisteredUserChecked,
      };
      case SET_CONTACTS_LOADED:
      return {
        ...state,
        isContactsLoaded: action.payload,
      };

    case SET_REGISTERED_CONTACT: //
      return {
        ...state,
        registeredContacts: action.data,
        isRegisteredUserChecked:
          action?.isRegisteredUserChecked === undefined
            ? null
            : action?.isRegisteredUserChecked,
      };

      case GET_CONTACTS_SHORT:
        
      return {
        ...state,
        isContactLoading: true,
        error: null,
      };

    case SET_CONTACTS_SHORT:
      console.log("set","set");
      
      return {
        ...state,
        shortContactList: action.data, // Set contacts data
        isContactLoading: false,
        error: null,
        isRegisteredUserChecked:
          action.isRegisteredUserChecked === undefined
            ? null
            : action.isRegisteredUserChecked, // Handle isRegisteredUserChecked
      };

    case SET_CONTACTS_SHORT_FAILURE:
      return {
        ...state,
        isContactLoading: false,
        error: action.payload, // Set error message
      };

    case SET_FREQUENT_CONTACTS:
      return {
        ...state,
        frequentContacts: action.data,
      };

    case UPDATE_FILTERED_CONTACTS:
      return {
        ...state,
        filteredContacts: action.data,
      };

    case GET_FAVOURITE_SUCCESS:
      return {
        ...state,
        favouriteContact: action.data,
      };

    case GET_CALL_HISTORY:
      return {
        ...state,
        callHistory: [],
        callHistoryLoading: true,
      };

    case SET_CALL_HISTORY:
      return {
        ...state,
        callHistory: action.data,
        callHistoryLoading: false,
      };

    case RESET_CALL_HISTORY:
      return {
        ...state,
        callHistory: [],
        callHistoryLoading: true,
      };

    case UPDATE_FREQUENT_STATUS:
      AsyncStorage.setItem('frequentStatus', action.data ? 'true' : 'false');
      return {
        ...state,
        isFrequentSelected: action.data,
      };

    case UPDATE_GROUP_NAMES: //console.log("UPDATE_GROUP_NAMES : ",action.data);
      AsyncStorage.setItem('groupNames', JSON.stringify(action.data));
      return {
        ...state,
        groups: action.data,
      };

    case UPDATE_GROUP_BY_CONTACT: //console.log("DATA IN REDUCER : ",action);
    console.log("UPDATE_GROUP_BY_CONTACT",JSON.stringify(action.data));
    
      let contactItem = action.data.contactItem;

      console.log("groups",JSON.stringify(contactItem));


      let contactData: any = [...state.contactData];
      let groups = action.data.groups;

      console.log("groups",JSON.stringify(groups));
      let selectedGroups: any = [];
      groups.map((item: any) => {
        if (item.isSelected) {
          selectedGroups.push(item);
        }
      });
      contactItem.groups =
        selectedGroups.length > 0 ? JSON.stringify(selectedGroups) : '';
      const index = contactData.findIndex(item => item.id === contactItem.id);

      console.log("index of deep"+index)

      if (index !== -1) {
        contactData[index] = contactItem;
      }
      console.log("contact item",JSON.stringify(contactItem));
      
      updateDBContactbyPhone(contactItem);
      return {
        ...state,
        contactData: contactData,
        // isFrequentSelected:action.data
      };


    case UPDATE_SPAM_STATUS:
      console.log('DATA IN REDUCER : ', action.data);
      let contact_Item = action.data;
      let contact_Data: any = [...state.contactData];

      console.log('contact_Item : ', contact_Item.id);

      // contactItem.groups = selectedGroups.length>0?JSON.stringify(selectedGroups):""
      const tempIndex = contact_Data.findIndex(
        item => item.phoneNumber === contact_Item.phoneNumber,
      );

      if (tempIndex !== -1) {
        console.log('DATA before : ', contact_Data[tempIndex]);
        contact_Data[tempIndex] = contact_Item;
        console.log('DATA after : ', contact_Data[tempIndex]);
      }
      updateDBContact(contact_Item);
      return {
        ...state,
        contactData: contact_Data,
      };

    case UPDATE_BLOCK_STATUS:
      console.log('UPDATE_BLOCK_STATUS CALL : ', action.data);
      let blockItem = action.data;
      let blockData: any = [...state.contactData];

      console.log('blockItem : ', blockItem);

      // contactItem.groups = selectedGroups.length>0?JSON.stringify(selectedGroups):""
      const blockIndex = blockData.findIndex(item => item.phoneNumber === blockItem.phoneNumber);

      if (blockIndex !== -1) {
        console.log('DATA before : ', blockData[blockIndex]);
        blockData[blockIndex] = blockItem;
        console.log('DATA after : ', blockData[blockIndex]);
      }
      updateDBContact(blockItem);
      return {
        ...state,
        contactData: blockData,
      };

    case UPDATE_PROFILE_NUMBER:
      console.log('UPDATE_PROFILE_NUMBER CALL : ', action.data);
      let editedData = action.data;
      let contactArray: any = [...state.contactData];

      // contactItem.groups = selectedGroups.length>0?JSON.stringify(selectedGroups):""
      const profileIndex = contactArray.findIndex(
        (item:any) => item.phoneNumber === editedData.phoneNumber,
      );

      if (profileIndex !== -1) {
        console.log('DATA before : ', contactArray[profileIndex]);
        contactArray[profileIndex] = editedData;
        console.log('DATA after : ', contactArray[profileIndex]);
      }
      updateDBContact(editedData);
      return {
        ...state,
        contactData: contactArray,
      };
    case UPDATE_DEFAULT_NUMBER:
      console.log('UPDATE_PROFILE_NUMBER CALL : ', action.data);
      let UpdatedData = action.data;
      let oldArray: any = [...state.contactData];

      // contactItem.groups = selectedGroups.length>0?JSON.stringify(selectedGroups):""
      const proIndex = oldArray.findIndex(
        (item: any) => item.id === UpdatedData.id,
      );

      if (proIndex !== -1) {
        console.log('DATA before : ', oldArray[proIndex]);
        oldArray[proIndex] = UpdatedData;
        console.log('DATA after : ', oldArray[proIndex]);
      }
      updateDBContact(UpdatedData);
      return {
        ...state,
        contactData: oldArray,
      };

    case GET_MINI_STATUS:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case GET_MINI_STATUS_SUCCESS:
      console.log('GET_MINI_STATUS_SUCCESS', action.data);

      return {
        ...state,
        loading: false,
        statusResponse: action.data,
      };
    case GET_MINI_STATUS_FAILURE:
      console.log('GET_MINI_STATUS_FAILURE', action.error);
      return {
        ...state,
        loading: false,
        statusResponse: action.error,
      };

      case UPDATE_AVAILABLITY_STATUS_LIVE:
        // console.log('UPDATE_AVAILABLITY_STATUS_LIVE CALL : ', action.data);

        // console.log('UPDATE_AVAILABLITY_STATUS_LIVE CALL : ', action.data);
        let userId = action.data.userId;
        let contactsArray: any = [...state.contactData];
        let avstatus=action.data.availabilityStatus
        let userstatus=action.data.userStatus
      
        const indexofUser = contactsArray.findIndex(
          (item: any) => item.userId === userId,
        );

        console.log("index",indexofUser);
        console.log("avstatus",avstatus);
        
        if (indexofUser !== -1) {
          console.log('DATA before : ', contactsArray[indexofUser]);
          let oldData=contactsArray[indexofUser]
          oldData.availabilityStatus= avstatus
          oldData.userstatus= userstatus
          contactsArray[indexofUser] = oldData;
          console.log('DATA after : ', contactsArray[indexofUser]);
        }
        let updatedUserData=contactsArray[indexofUser]
        console.log("updatedUserData",updatedUserData);
        
        updateDBContact(updatedUserData);
        return {
          ...state,
          contactData: contactsArray,
        };

        case UPDATE_AVAILABLITY_STATUS:
          // console.log('UPDATE_AVAILABLITY_STATUS : ', action.data);
          let statusArray = action.data;
          let allContacts: any = [...state.contactData];
          statusArray.map((itemS:any, index:any) => {

            let avstatus=itemS.availabilityStatus
            let userStatus=itemS.userStatus
            const indexofU = allContacts.findIndex(
              (item: any) => item.userId === itemS._id,
            );
            
            // console.log("index",indexofU);
            //  console.log("avstatus",avstatus);
            
            if (indexofU !== -1) {
              // console.log('DATA before ss : ', allContacts[indexofU]);
              let oldData=allContacts[indexofU]
              oldData.availabilityStatus= avstatus
              oldData.userStatus= userStatus
              allContacts[indexofU] = oldData;
              // console.log('DATA after : ss', allContacts[indexofU]);
            }
            let updatedUserData=allContacts[indexofU]
            // console.log("updatedUserData ss",updatedUserData);
            
            updateDBContact(updatedUserData);
           
          });

          return {
            ...state,
            contactData: allContacts,
          };

    default:
      return {
        ...state,
      };
  }
};

export default DeviceDataReducer;
