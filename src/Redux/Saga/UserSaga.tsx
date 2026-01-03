import { call, put, takeLatest } from "redux-saga/effects";
import { ADD_FAVOURITE_REQUEST, ADD_FAVOURITE_SUCCESS, EDIT_PROFILE_REQUEST, EDIT_PROFILE_SUCCESS, GET_USER_DETAIL_REQUEST, GET_USER_DETAIL_SUCCESS, SET_CONTACTS } from "../Constants";
import { callApi, callApiFormdata } from "../../Utils/ApiConfig";
import { showMessage } from "../../Utils";
import { updateDBContact } from "../../LocalDB/ContactDB";
import store from "../Store";

////// watcher actions

function* getProfileDetailAction(action: any){
  try{
    let body = {
      id: action.data.id
    }

    let response = yield call(callApi, "getUserById", "POST", body)
    
    if(response.status==="success"){
        yield put({type: GET_USER_DETAIL_SUCCESS, data: response.data})
    }
  }
  catch(error){

  }
}

function* editProfileAction(action: any){
  try{
    let response = yield call(callApiFormdata, "updateProfile", "PUT", action.data)
    // 
    yield put({type: EDIT_PROFILE_SUCCESS, data: response.data})
  }
  catch(error){

  }
}

function* addFavouriteAction(action: any){
  const state = store.getState()

  try{
      let newData = {
        ...action.data,
        "isFavourite": !action.data.isFavourite
      }

      yield put({type: GET_USER_DETAIL_SUCCESS, data: newData})
    if(action.data.isAlreadyRegistered){
      const body = {
        "favouriteUserId" : action.data.userId
      }
  
      let response = yield call(callApi, "addFavouriteUser", "POST", body)
      console.log("ress fav",JSON.stringify(response));
      
      if(response.status==="success"){
        
        updateDBContact(newData)

        let contactArray = [...state.deviceData.contactData]
        const index = contactArray.findIndex((v, i)=>{
          return v.id === action.data.id
        })

        contactArray[index] = newData
        console.log("contactArray{index}",contactArray[index]);
        
        yield put({type: SET_CONTACTS, data: contactArray})

        // let favouriteArray = [...state.deviceData.favouriteContact]
        // if(newData.isFavourite){
        //   favouriteArray.unshift(newData)
        //   yield put({type: GET_USER_DETAIL_SUCCESS, data: favouriteArray})
        // }else{
        //   const index = favouriteArray.findIndex((v, i)=>{
        //     return v.id === newData.id
        //   })

        //   favouriteArray.splice(index, 1)
        //   yield put({type: GET_USER_DETAIL_SUCCESS, data: favouriteArray})
        // }
        

      }else{
        yield put({type: GET_USER_DETAIL_SUCCESS, data: action.data})
        showMessage("Oops!, "+response.message)
      }

    }else{
      updateDBContact(newData)

      let contactArray = [...state.deviceData.contactData]
      const index = contactArray.findIndex((v, i)=>{
        return v.phoneNumber === action.data.phoneNumber
      })

      contactArray[index] = newData
      yield put({type: SET_CONTACTS, data: contactArray})

      //Update favourite contact list
      // let favouriteArray = [...state.deviceData.favouriteContact]
      // if(newData.isFavourite){
      //   //When add new contact in favourite list
      //   favouriteArray.unshift(newData)
      //   yield put({type: GET_USER_DETAIL_SUCCESS, data: favouriteArray})
      // }else{
      //   //When remove contact from favourite list
      //   const index = favouriteArray.findIndex((v, i)=>{
      //     return v.id === newData.id
      //   })

      //   favouriteArray.splice(index, 1)
      //   yield put({type: GET_USER_DETAIL_SUCCESS, data: favouriteArray})
      // }
    }
    
  }
  catch(error){
    showMessage("Oops!, "+error)
  }
}



/////// watcher functions

export function* watchAddFavourite(){
  yield takeLatest(ADD_FAVOURITE_REQUEST, addFavouriteAction)
}

export function* watchEditProfile(){
  yield takeLatest(EDIT_PROFILE_REQUEST, editProfileAction)
}

export function* watchGetProfileDetail(){
  yield takeLatest(GET_USER_DETAIL_REQUEST, getProfileDetailAction)
}

