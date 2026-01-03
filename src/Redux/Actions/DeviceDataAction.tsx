import { DELETE_CONTACT, GET_CALL_LOGS, GET_CONTACTS, GET_CONTACTS_SHORT, GET_FAVOURITE_REQUEST, GET_MINI_STATUS, GET_MINI_STATUS_FAILURE, GET_MINI_STATUS_SUCCESS, RESET_CALL_HISTORY, SET_CALL_LOGS, SET_CONTACTS_LOADED, SET_CONTACTS_SHORT, SET_CONTACTS_SHORT_FAILURE, UPDATE_BLOCK_STATUS, UPDATE_CALL_LOGS, UPDATE_FILTERED_CONTACTS, UPDATE_GROUP_BY_CONTACT, UPDATE_GROUP_NAMES, UPDATE_SPAM_STATUS } from "../Constants"

export const getCallLogs=(data: any)=>{
  return {
    type: GET_CALL_LOGS,
    data
  }
}

export const resetCallHistory=()=>{
  return {
    type: RESET_CALL_HISTORY,
  }
}

export const setCallLogs=(data: any)=>{
  return{
    type: SET_CALL_LOGS,
    data
  }
}

export const getContactsAction=(data:any)=>{
  return{
    type: GET_CONTACTS,
    data
  }
}

export const setContactsLoaded = (isLoaded:any) => {
  console.log("setContactsLoaded",isLoaded);
  
  return{
  type: SET_CONTACTS_LOADED,
  payload: isLoaded
  }
};

export const getContactsShort = () => ({
  type: GET_CONTACTS_SHORT,
});

export const setContactsShort = (data, isRegisteredUserChecked = null) => ({
  type: SET_CONTACTS_SHORT,
  data,
  isRegisteredUserChecked,
});

export const setContactsShortFailure = (error) => ({
  type: SET_CONTACTS_SHORT_FAILURE,
  payload: error,
});


export const updateFilteredContacts=(data: any)=>{
  return{
    type: UPDATE_FILTERED_CONTACTS,
    data
  }
}

export const deleteContactAction=(data: any)=>{
  return{
    type: DELETE_CONTACT,
    data
  }
}

export const getFavourite=()=>{
  return{
    type: GET_FAVOURITE_REQUEST
  }
}

export const updateCallLogs=(data)=>{
  return{
    type: UPDATE_CALL_LOGS,
    data:data
  }
}

export const updateGroupByContact=(data)=>{

  return{
    type: UPDATE_GROUP_BY_CONTACT,
    data:data
  }
}

export const updateSpamStatus=(data)=>{

  return{
    type: UPDATE_SPAM_STATUS,
    data:data
  }
}


export const updateBlockStatus=(data)=>{

  return{
    type: UPDATE_BLOCK_STATUS,
    data:data
  }
}

export const updateGroupNames=(data)=>{
  return{
    type: UPDATE_GROUP_NAMES,
    data:data
  }
}


export const getMiniStatus = (phoneNumber:any) => {
  // console.log("phone num=>",phoneNumber);
  
  return{
    type: GET_MINI_STATUS,
    phoneNumber
  }
}

export const getMiniStatusSuccess = (data:any) => {
  console.log("getMiniStatusSuccess");
  
  return {
  type: GET_MINI_STATUS_SUCCESS,
  data,
}
}

export const getMiniStatusFailure = (error:any) => ({
  type: GET_MINI_STATUS_FAILURE,
  error,
});