import { call, put, takeLatest } from "redux-saga/effects";
import { CLEAR_PROFILE_TIMELINE, GET_GLOBAL_TIMELINE_REMINDER_REQUEST, GET_GLOBAL_TIMELINE_REMINDER_SUCCESS, GET_GLOBAL_TIMELINE_REQUEST, GET_GLOBAL_TIMELINE_SUCCESS, GET_PROFILE_TIMELINE_REQUEST, GET_PROFILE_TIMELINE_SUCCESS, GET_USER_DETAIL_REQUEST, GET_USER_DETAIL_SUCCESS } from "../Constants";
import { callApi } from "../../Utils/ApiConfig";
import { showMessage } from "../../Utils";
import AsyncStorage from '@react-native-async-storage/async-storage'; // Import AsyncStorage
import NetInfo from "@react-native-community/netinfo"; // Import NetInfo


/// watcher actions

function* getProfileDetailAction(action: any){
  try{

    const networkState = yield NetInfo.fetch();
    if (!networkState.isConnected) {
      showMessage("No internet connection");
      return; // Don't proceed with the API call if no internet
    }
    
    let body = {
      id: action.data.id
    }

    let response = yield call(callApi, "getUserById", "POST", body)

    if(response.status==="success"){
        yield put({type: GET_USER_DETAIL_SUCCESS, data: response.data})
    }else{
      showMessage("Oops!, "+response.message)
    }
  }
  catch(error){
    showMessage("Oops!, "+error)
  }
}

function* getProfileTimelineAction(action: any){

  const networkState = yield NetInfo.fetch();
  if (!networkState.isConnected) {
    showMessage("No internet connection");
    return; // Don't proceed with the API call if no internet
  }

  try{
    const body = {
      userID: action.data.userId
    }

    // console.log("userID body",JSON.stringify(body));
    
    let response = yield call(callApi, "getConversation", "POST", body)
    // 
    console.log("response getConversation",JSON.stringify(response));
    
    if(response.status==="success"){
      // console.log(" getConversation response",JSON.stringify(response.data));
        if(response.data.allConversation.length>0){
          yield put({type: GET_PROFILE_TIMELINE_SUCCESS, data: response.data})
        }else{
          yield put({type: CLEAR_PROFILE_TIMELINE})
        }
   
    }else{
      yield put({type: CLEAR_PROFILE_TIMELINE})
    }
  }
  catch(error){
    // 
    showMessage("Oops!, "+error)
  }
}

function* getGlobalTimelineAction(action: any) {
  const localKey = `globalTimeline_page_${action.data.type}`;

  try {
    // console.log("Fetching Global Timeline...");
    // const networkState = yield NetInfo.fetch();
    //   if (!networkState.isConnected) {
    //     showMessage("No internet connection");
    //     return; // Don't proceed with the API call if no internet
    //   }

    // ✅ Step 1: Immediately Load Cached Data (Fast UI Response)
    const cachedData = yield AsyncStorage.getItem(localKey);
    if (cachedData) {
      console.log("Showing Cached Data Instantly");
      yield put({
        type: GET_GLOBAL_TIMELINE_SUCCESS,
        data: JSON.parse(cachedData),
        actionType: action.data.type,
      });
    }

    // ✅ Step 2: Fetch Fresh Data in the Background
    let response = yield call(callApi, "getAllRecievedTimelines?page="+action.data.page+"&limit=10", "POST", action.data);

    if (response.status === "success") {
      // ✅ Step 3: Store fresh data in AsyncStorage
      yield AsyncStorage.setItem(localKey, JSON.stringify(response.data));
        console.log("GET_GLOBAL_TIMELINE_SUCCESS",JSON.stringify(response));
        
      // ✅ Step 4: Update UI with fresh data
      yield put({
        type: GET_GLOBAL_TIMELINE_SUCCESS,
        data: response.data,
        actionType: action.data.type,
      });
      console.log("Updated with Fresh Data");
    } else {
      showMessage("Oops!, " + response.message);
    }

  } catch (networkError) {
    console.warn("Network error:", networkError);

    // If no cached data, notify the user
    const cachedData = yield AsyncStorage.getItem(localKey);
    if (!cachedData) {
      showMessage("Network error and no cached data available.");
    }
  }
}


function* getGlobalTimelineActionReminder(action: any) {
  try {
    console.log("Fetching Global Timeline Reminders...");
    // const networkState = yield NetInfo.fetch();
    // if (!networkState.isConnected) {
    //   showMessage("No internet connection");
    //   return; // Don't proceed with the API call if no internet
    // }
    // ✅ Step 1: Load Cached Data Instantly
    const cachedData = yield call(AsyncStorage.getItem, 'getReminderData');
    if (cachedData) {
      console.log("Showing Cached Data Instantly");
      yield put({
        type: GET_GLOBAL_TIMELINE_REMINDER_SUCCESS,
        data: JSON.parse(cachedData),
      });
    }

    // ✅ Step 2: Fetch Fresh Data in Background
    let response = yield call(
      callApi,
      "getReminder?page=" + action.data.page + "&limit=10",
      "POST",
      action.data
    );

    if (response.status === "success") {
      // ✅ Step 3: Store fresh data in AsyncStorage
      yield call(AsyncStorage.setItem, 'getReminderData', JSON.stringify(response.data));

      // ✅ Step 4: Update UI with fresh data
      yield put({ type: GET_GLOBAL_TIMELINE_REMINDER_SUCCESS, data: response.data });

      console.log("Updated with Fresh Data");
    } else {
      showMessage("Oops!, " + response.message);
    }
  } catch (networkError) {
    console.warn("Network error:", networkError);

    // If no cached data, notify the user
    const cachedData = yield call(AsyncStorage.getItem, 'getReminderData');
    if (!cachedData) {
      showMessage("Network error and no cached data available.");
    }
  }
}


/////// watcher functions

export function* watchGetGlobalTimeline(){
  yield takeLatest(GET_GLOBAL_TIMELINE_REQUEST, getGlobalTimelineAction)
}

export function* watchGetGlobalTimelineReminder(){
  yield takeLatest(GET_GLOBAL_TIMELINE_REMINDER_REQUEST, getGlobalTimelineActionReminder)
}

export function* watchGetProfileTimeline(){
  yield takeLatest(GET_PROFILE_TIMELINE_REQUEST, getProfileTimelineAction)
}

export function* watchGetProfileDetail(){
  yield takeLatest(GET_USER_DETAIL_REQUEST, getProfileDetailAction)
}

