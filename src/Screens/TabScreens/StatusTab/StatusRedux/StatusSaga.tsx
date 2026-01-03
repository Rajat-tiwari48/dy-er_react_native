import {call, put, takeLatest , take , all} from 'redux-saga/effects';
import {FilePicker, ImageCropper, checkForDownloads} from './StatusUtils';
import {
  CROP_STATUS_IMAGE,
  DOWNLOAD_STATUS_FAILED,
  DOWNLOAD_STATUS_REQUEST,
  DOWNLOAD_STATUS_SUCCESS,
  GET_STATUS_DATA,
  GET_STATUS_MEDIA,
  GET_STATUS_VIEW_COUNT,
  REPOST_USER_STATUS,
  SET_STATUS_DATA,
  SET_STATUS_MEDIA,
  SET_STATUS_VIEW_COUNT,
  UPDATE_STATUS_MEDIA,
  UPLOADING_STATUS,
  UPLOAD_STATUS_SUCCESS,
} from './StatusContants';
import socket from '../../../../Utils/socket';
import * as NavigationService from '../../../../Navigation/NavigationService';
// import VideoUtils from '../StatusUtils/VideoUtils';
import {callApi, callApiFormdata} from '../../../../Utils/ApiConfig';
import {showMessage} from '../../../../Utils';
import store from '../../../../Redux/Store';
import {url} from '../../../../Theme';
import {END, eventChannel} from 'redux-saga';
import RNFS , {} from 'react-native-fs';

////// watcher actions

function* getStatusMediaAction(action:any) {
  // try {
  //   const state = store.getState();
  //   let prevArray = state.StatusReducer.selectedMedia
  //   console.log("getStatusMediaAction",prevArray.length);
    
  //   let response = yield call(FilePicker,action.data);    

  //   if (response.status === 'true') {
  //     console.log("dddd");
      
  //     NavigationService.navigate('StatusTimelineScreen');
  //     let newArray = yield Promise.all(
  //       response.data.map(async item => {
  //         const fps = 0.5;
  //         const type = item.mime.startsWith('video') ? 'video' : 'image';
  //         if (type === 'image') {
  //           return {
  //             ...item, 
  //             type, 
  //             description: '',
  //           };
  //         } else {
  //           const clippedDuration = item.duration / 1000 > 30 ? 30 : item.duration / 1000;
  //           const framesPath = await VideoUtils.createFrames(item.path, fps); // fps = 3
  //           const totalFrames = Math.round((item.duration / 1000) * fps);
  //           return {
  //             ...item,
  //             type,
  //             framesPath,
  //             totalFrames,
  //             description: '',
  //             trimPath: '',
  //             startDuration: 0,
  //             clippedDuration: clippedDuration,
  //             endDuration: clippedDuration,
  //           };
  //         }
  //       }),
  //     );
  //     if(prevArray.length>0){
  //       const combinedArray = [...prevArray, ...newArray];
        
  //       yield put({type: SET_STATUS_MEDIA, data: combinedArray});
  //     }else{
  //       yield put({type: SET_STATUS_MEDIA, data: newArray});
  //     }
     
  //   }
  // } catch (error) {
  //   console.log('error in  nininj ========', error);
  // }
}

function* cropImageAction(action: any) {
  // try {
  //   let response = yield call(ImageCropper, action.data);
  //   if (response.status === 'true') 
  //   {
  //     const state = store.getState();
  //     let newArray = state.StatusReducer.selectedMedia
  //     let tempItem = action.data.item , mainIndex = action.data.index 
  //     tempItem.path = response.data.path
  //     newArray[mainIndex] = tempItem      
  //     yield put({type: SET_STATUS_MEDIA, data: newArray});
  //   }
  // } catch (error) 
  // {
  //   console.log('error in  nininj ========', error);
  // }
}

import AsyncStorage from '@react-native-async-storage/async-storage'; // Import AsyncStorage

function* getStatusDataAction(action: any) {
  // console.log("action getStatusDataAction",JSON.stringify(action));
  
  // try {
  //   let response = yield call(callApi, 'getAllUserStatus', 'GET', '');

  //   console.log("resss",JSON.stringify(response));
    
  //   if (response.status === 'success') {
  //     console.log("status",JSON.stringify(response));
      
  //     const state = store.getState();
  //     let user = state.user.userData;
  //     const { friendStatus, ownStatus,totalUserStatus,totalViews } = response.data;

  //     const updatedOwnStatus = yield all(
  //       ownStatus.map((item) => {
  //         item.countList = [];
  //         return call(checkForDownloads, item);
  //       })
  //     );

  //     const updatedFriendStatus = yield all(
  //       friendStatus.map((friend) => call(processStories, friend))
  //     );

  //     const viewedArray = updatedFriendStatus.filter(
  //       (friend) => friend.allDownloaded
  //     );
  //     const unviewedArray = updatedFriendStatus.filter(
  //       (friend) => !friend.allDownloaded
  //     );
  //     const updatedResponse = {
  //       ...response,
  //       data: {
  //         viewedStatus: viewedArray,
  //         unviewedStatus: unviewedArray,
  //         ownStatus: updatedOwnStatus,
  //       },
  //     };

  //     let ownStatusProfile = {
  //       user_name: 'My Hypes',
  //       user_image: user.profile,
  //       stories: updatedOwnStatus,
  //     };

  //     // Save API response to AsyncStorage
  //     yield call(AsyncStorage.setItem, 'statusData', JSON.stringify(updatedResponse.data));

  //     yield put({
  //       type: SET_STATUS_DATA,
  //       data: updatedResponse.data.unviewedStatus,
  //       myStatusData: ownStatusProfile,
  //       viewedStatusData: updatedResponse.data.viewedStatus,
  //       totalUserStatus:totalUserStatus,
  //       totalViews:totalViews
  //     });
  //   } else {
  //     // API call failed, load data from AsyncStorage
  //     const cachedData = yield call(AsyncStorage.getItem, 'statusData');
  //     console.log("cachedData",JSON.stringify(cachedData));
      
  //     if (cachedData) {
  //       const parsedData = JSON.parse(cachedData);
  //       yield put({
  //         type: SET_STATUS_DATA,
  //         data: parsedData.unviewedStatus || [],
  //         myStatusData: parsedData.ownStatus || [],
  //         viewedStatusData: parsedData.viewedStatus || [],
  //       });
  //     } else {
  //       yield put({
  //         type: SET_STATUS_DATA,
  //         data: [],
  //         myStatus: [],
  //       });
  //     }
  //   }
  // } catch (error) {
  //   console.log('Error in getStatusDataAction:', error);

  //   // In case of error, load data from AsyncStorage
  //   const cachedData = yield call(AsyncStorage.getItem, 'statusData');
  //   if (cachedData) {
  //     const parsedData = JSON.parse(cachedData);
  //     yield put({
  //       type: SET_STATUS_DATA,
  //       data: parsedData.unviewedStatus || [],
  //       myStatusData: parsedData.ownStatus || [],
  //       viewedStatusData: parsedData.viewedStatus || [],
  //     });
  //   } else {
  //     yield put({
  //       type: SET_STATUS_DATA,
  //       data: [],
  //       myStatus: [],
  //     });
  //   }
  // }
}


function* processStories(friend:any) {
  // const updatedStories = yield all(friend.stories.map(story => call(checkForDownloads, story)));
  // const allDownloaded = updatedStories.every(story => story.isDownloaded);
  // return { ...friend, stories: updatedStories, allDownloaded };
}

function* uploadStatusAction(action: any) {
  // try {
  //   NavigationService.goBack();
  //   const {type, data} = action.data;
  //   const state = store.getState();
  //   const token = state.user.userData?.token;

  //   if (type === 'text') {
  //     let payload = {
  //       types: type,
  //       statusTexts: data.text,
  //       color: data.color,
  //       fontFamily: data.fontFamily,
  //     };

  //     // console.log("payload : ",payload);

  //     let response = yield call(
  //       callApiFormdata,
  //       'createStatus',
  //       'POST',
  //       payload,
  //     );
  //     if (response.status === 'success') {
  //       showMessage(response.message);
  //       yield put({type: UPLOAD_STATUS_SUCCESS});
  //       yield put({type: GET_STATUS_DATA, data: {type: 'hide'}});
  //       const eventResponse = yield call(
  //         [socket, socket.emit],
  //         'statusUploadedSuccessfully',
  //         {token: token},
  //         eventCallBack1,
  //       );
  //     } else {
  //       yield put({type: UPLOAD_STATUS_SUCCESS});
  //     }
  //   } 
  //   else 
  //   {
  //     let newArray = yield Promise.all(
  //       data.map(async (item:any) => {
  //         const fps = 0.5;
  //         const type = item.mime.startsWith('video') ? 'video' : 'image';
  //         if (type === 'image') {
  //           return item;
  //         } else {
  //           const trimPath = await VideoUtils.trimVideo(
  //             item.path,
  //             item.startDuration,
  //             item.clippedDuration,
  //           );
  //           // console.log("trimPath : ",trimPath);
  //           return {
  //             ...item,
  //             trimPath: trimPath,
  //           };
  //         }
  //       }),
  //     );
  //     let formData = new FormData();
  //     newArray.forEach((item:any) => {
  //       // console.log("item : ",item);
  //       formData.append('types', item.type);
  //       let img:any = {
  //         name: item.type === 'image' ? 'image.jpg' : 'video.mp4',
  //         type: item.mime,
  //         uri: item.type === 'image' ? item.path : item.trimPath,
  //       };
  //       formData.append('statusMedia', img);
  //       formData.append('statusTexts', item.description);
  //     });
  //       console.log("formdata",JSON.stringify(formData));

  //     let response = yield call(
  //       callApiFormdata,
  //       'createStatus',
  //       'POST',
  //       formData,
  //     );

  //     if (response.status === 'success') {
  //       showMessage(response.message);
  //       // do some working for after upload status
  //       yield put({type: UPLOAD_STATUS_SUCCESS});
  //       yield put({type: GET_STATUS_DATA, data: {type: 'hide'}});
  //       const eventResponse = yield call(
  //         [socket, socket.emit],
  //         'statusUploadedSuccessfully',
  //         {token: token},
  //         eventCallBack1,
  //       );
  //     } 
  //     else 
  //     {
  //       yield put({type: UPLOAD_STATUS_SUCCESS});
  //     }
  //   }
  // } catch (error) {
  //   showMessage('error : ' + error.message);
  //   yield put({type: UPLOAD_STATUS_SUCCESS});
  // }
}

function* downloadStatusAction(action: any) {
  // try {

  //   console.log("action before : ",action);
    
  //   const channel = yield call(fileDownloader, action);
  //   const state = store.getState()
  //   const token = state.user.userData?.token  
  //   try 
  //   {
  //     while (true) 
  //     {
      
        
  //       const action = yield take(channel);  
        
        
  //       console.log("action  ==========",action);
        

  //       console.log("DOWNLOAD_STATUS_SUCCESS",action.type); 
        
  //       if(action.type === "DOWNLOAD_STATUS_SUCCESS" && action.data.isLoginUser===false)
  //         {
  //             console.log("call for evnt calll==== in if ");
  //             const eventResponse = yield call([socket, socket.emit], 'updatestatusCount', 
  //                { token:token, statusId: action.data.currentStatus._id } , eventCallBack);

  //               //  alert(JSON.stringify(eventResponse))
  //         }
  //       yield put(action);
  //     }
  //   }
  //   catch (error){}
  //   finally {}


  // } catch (error) {console.log("in downloadStatusAction error : ",error);}
}


const eventCallBack = (response: any) => {
  console.log("response event :========================= ",response);
};


const eventCallBack1 = (response: any) => {
  console.log("response event eventCallBack1 :========================= ",response);
  
};


const fileDownloader =( action : any ) =>{
  return eventChannel(emitter => {
    const { currentStatus } = action.data;

    try {
       if(currentStatus.type==="text")
        {
          console.log("action.data :in if  "+JSON.stringify(action.data));
          const fileName = currentStatus._id+".txt"
          const destination = `${RNFS.DocumentDirectoryPath}/${fileName}`;
          const content = currentStatus.description
          RNFS.writeFile(destination, content, 'utf8')
          .then(() => 
          {
            console.log('Text file created at:', destination);
            let payload = action.data
            let filePath = "file://"+destination
            payload.filePath = filePath
            emitter({
             type : DOWNLOAD_STATUS_SUCCESS,
             data : payload,
             });
             emitter(END);
          })
          .catch((error) => {
            console.error('Error creating text file:', error);
            emitter({ error: error.message });
            emitter(END);
          });
        }
        else
        {
          const fileName = currentStatus.content
          const downloadDestination = `${RNFS.DocumentDirectoryPath}/${fileName}`;
          const uri = url.ImageURL + fileName;
          const ret = RNFS.downloadFile({ fromUrl: uri, toFile: downloadDestination });
          ret.promise
          .then(result => 
          {
            console.log('================fille loaed successfully : ',JSON.stringify(result));
            if (result.statusCode === 200) 
            {
              let filePath = "file://"+downloadDestination
              let payload = action.data

              
              payload.filePath = filePath

              console.log("payload action : ",payload);
              
              emitter({
                type : DOWNLOAD_STATUS_SUCCESS,
                data : payload,
                });
            } else 
            {
              emitter({
                type : DOWNLOAD_STATUS_FAILED,
                data : action.data,
                });
            }
            emitter(END);
          })
          .catch(err => 
          {
              emitter({ error: err.message });
              emitter(END);
          });
        }

    } catch (err) 
    {
      console.error('Download failed with error: ', err);
      emitter({
        type : DOWNLOAD_STATUS_FAILED,
        data : action.data,
      });
    }
    return () => {};
  });
};

function* getViewCountAction(action: any) {
  // try {
  //   let response = yield call(callApi, 'viewersList', 'POST', action.data);
  //   if (response.status === 'success') 
  //   {
  //       const state = store.getState();
  //       let myStatusData = {...state.StatusReducer.myStatusData}
  //       let stories = [...myStatusData.stories]
  //       let currentStory = stories[action.data.index]
  //       currentStory.countList = response.data
  //       stories[action.data.index] = currentStory
  //       myStatusData.stories = stories

  //       yield put({
  //       type: SET_STATUS_VIEW_COUNT ,
  //       data: myStatusData,
  //       });
  //   } else 
  //   {
  //       // yield put({
  //       // type: SET_STATUS_VIEW_COUNT ,
  //       // data: response.data,
  //       // });
  //   }
  // } catch (error) {
  //   console.log('error in  getview count action  ========', error.response);
  // }
}

function* respostStatusAction(action: any) {
  // try {

  //     const state = store.getState();
  //     const token = state.user.userData?.token;
       
  //   let response = yield call(callApi, 'repostStatus', 'POST', action.data);
  //   console.log("response",JSON.stringify(response));
    
  //   if(response.status === 'success') 
  //   {
  //      console.log("response : ",response.data);
  //      showMessage("Reposted")
  //      const eventResponse = yield call(
  //       [socket, socket.emit],
  //       'statusUploadedSuccessfully',
  //       {token: token},
  //       eventCallBack1,
  //     );
  //   }else 
  //   {
  //     showMessage(response.message)
  //      console.log("repost status cancel");
  //   }
  // } catch (error) {
  //   console.log('error in  repost status action  ========', error.response);
  // }
}

/////// watcher functions

export function* watchGetStatusData() {
  yield takeLatest(GET_STATUS_DATA, getStatusDataAction);
}

export function* watchGetStatusMedia() {
  yield takeLatest(GET_STATUS_MEDIA, getStatusMediaAction);
}

export function* watchUploadStatus() {
  yield takeLatest(UPLOADING_STATUS, uploadStatusAction);
}

export function* watchDownloadStatus() {
  yield takeLatest(DOWNLOAD_STATUS_REQUEST, downloadStatusAction);
}

export function* watchCropImage() {
  yield takeLatest(CROP_STATUS_IMAGE, cropImageAction);
}


export function* watchGetViewCount() {
  yield takeLatest(GET_STATUS_VIEW_COUNT, getViewCountAction);
}

export function* watchRepostStatus() {
  yield takeLatest(REPOST_USER_STATUS, respostStatusAction);
}
