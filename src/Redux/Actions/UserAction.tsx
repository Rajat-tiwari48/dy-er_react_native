import {
  ADD_FAVOURITE_REQUEST,
  CLEAR_PROFILE_DETAIL,
  CLEAR_PROFILE_TIMELINE,
  EDIT_PROFILE_REQUEST,
  GET_GLOBAL_TIMELINE_REMINDER_REQUEST,
  GET_GLOBAL_TIMELINE_REQUEST,
  GET_PROFILE_TIMELINE_REQUEST,
  GET_USER_DETAIL_REQUEST,
  SWITCH_USER_PROFILE,
  UPDATE_AVAILABILITY_STATUS,
  UPDATE_LINK_DATA,
  UPDATE_LOADER_STATUS,
  UPDATE_OTP_VALUE,
  UPDATE_PROFILE_TIMELINE,
  UPDATE_QR_LINK,
  UPDATE_RADIUS,
  UPDATE_USER_DATA,
  UPDATE_USER_STATUS,
} from '../Constants';

export const updateUserData=(data: any)=>{
  return{
    type: UPDATE_USER_DATA,
    data
  }
}

export const updateLinkData=(data: any)=>{
  return{
    type: UPDATE_LINK_DATA,
    data
  }
}

export const updateOtpValue=(data: any)=>{
  return {
    type: UPDATE_OTP_VALUE,
    data
  }
}

export const updateSwitchProfile=(data: any)=>{

  
  
  return {
    type: SWITCH_USER_PROFILE,
    data
  }
}

export const updateLoaderStatus=(data: any)=>{
  return {
    type: UPDATE_LOADER_STATUS,
    data
  }
}

export const getProfileDetail=(data: any)=>{
  return{
    type: GET_USER_DETAIL_REQUEST,
    data
  }
}

export const clearProfileDetail=()=>{
  return{
    type: CLEAR_PROFILE_DETAIL
  }
}

export const editProfile=(data: any)=>{
  return{
    type: EDIT_PROFILE_REQUEST,
    data
  }
}

export const updateProfileQR=(data: any)=>{
  return{
    type: UPDATE_QR_LINK,
    data
  }
}

export const updateUserStatus = (status:any) => ({
  type: UPDATE_USER_STATUS,
  payload: status,
});

export const updateAvailabilityStatus = (availabilityStatus:any) => ({
  type: UPDATE_AVAILABILITY_STATUS,
  payload: availabilityStatus,
});

export const updateRadius = (radius:any) => ({
  type: 'UPDATE_RADIUS',
  payload: radius,
});


export const addFavourite=(data: any)=>{
  console.log("addFavourite",JSON.stringify(data));
  
  return{
    type: ADD_FAVOURITE_REQUEST,
    data
  }
}

export const getProfileTimeline=(data: any)=>{
  // console.log("getProfileTimeline");
  
  return{
    type: GET_PROFILE_TIMELINE_REQUEST,
    data
  }
}

export const updateProfileTimeline=(data: any)=>{
  return{
    type: UPDATE_PROFILE_TIMELINE,
    data
  }
}

export const clearProfileTimeline=()=>{
  return{
    type: CLEAR_PROFILE_TIMELINE
  }
}

export const getGlobalTimeline=(data: any)=>{
  // console.log("global timeline payload  ==== > " , data)
  // console.log("3");
  return{
    type: GET_GLOBAL_TIMELINE_REQUEST,
    data
  }
  
}

export const getGlobalTimelineReminder=(data: any)=>{
  // console.log("global timeline payload reminder ==== > " , data)
  return{
    type: GET_GLOBAL_TIMELINE_REMINDER_REQUEST,
    data
  }
  
}