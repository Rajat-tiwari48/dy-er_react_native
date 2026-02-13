import {contentArray} from '../StatusUtils/Utils';

import {
  CLEAR_STATUS_MEDIA,
  CROP_STATUS_IMAGE,
  DOWNLOAD_STATUS_FAILED,
  DOWNLOAD_STATUS_REQUEST,
  DOWNLOAD_STATUS_SUCCESS,
  GET_STATUS_DATA,
  GET_STATUS_MEDIA,
  GET_STATUS_VIEW_COUNT,
  REPOST_USER_STATUS,
  RESET_STATUS_TEXT,
  SET_STATUS_DATA,
  SET_STATUS_MEDIA,
  SET_STATUS_TEXT,
  SET_STATUS_VIEW_COUNT,
  UPDATE_STATUS_GROUPS,
  UPDATE_STATUS_MEDIA,
  UPDATE_VIDEO_PATH,
  UPLOADING_STATUS,
  UPLOAD_STATUS_SUCCESS,
} from '../StatusRedux/StatusContants';
import { navigationRef } from '../../../../Navigation/NavigationService';
import { fontType } from "../../../../Theme/Fonts";

const initialState = {
  statusData: [],
  statusTextData: {
    text: '',
    color: '',
    fontFamily: fontType.Default,
  },
  viewedStatusData: [],
  myStatusData: [],
  statusDataLoading: false,
  selectedMedia: [],
  selectedGroups : [],
  isSelecting: false,
  uploadingStatus: false,
  viewCountLoading: false,
  viewCountData: [],
  totalViews:0,
  totalUserStatus:0
};

const StatusReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case GET_STATUS_DATA: 

    return {
        ...state,
        statusDataLoading: action.data?.type === 'hide' ? false : true,
      };

    case SET_STATUS_DATA: 
    console.log("totalUserStatus",action.totalUserStatus);
    
      return {
        ...state,
        statusDataLoading: false,
        statusData: action.data,
        myStatusData: action.myStatusData,
        viewedStatusData:action.viewedStatusData,
        totalViews:action.totalViews,
        totalUserStatus:action.totalUserStatus
      };

      case SET_STATUS_TEXT:
      return {
        ...state,
       statusTextData : action.data
      };

      case RESET_STATUS_TEXT:
        return {
          ...state,
          statusTextData: initialState.statusTextData,
        };

    case GET_STATUS_MEDIA:
      return {
        ...state,
        isSelecting: true,
      };

      case CROP_STATUS_IMAGE:
      return {
        ...state,
        isSelecting: true,
      };

    case SET_STATUS_MEDIA:
      console.log("selected media set",state.selectedMedia.length);
      
      return {
        ...state,
        selectedMedia: action.data,
        isSelecting: false,
      };

      case UPDATE_STATUS_GROUPS:
      return {
        ...state,
       selectedGroups : action.data
      };

    case UPDATE_STATUS_MEDIA:
      console.log("UPDATE_STATUS_MEDIA",state.selectedMedia.length);
      
      let arr = [...state.selectedMedia];
      let currentIndex = action.data.index;
      let currentItem = arr[currentIndex];
      if(action.data.type === 'description') 
      {
        currentItem.description = action.data.text;
        arr[currentIndex] = currentItem;

      }
      else if(action.data.type === 'delete')
      {
         if(arr.length!==1)
         arr.splice(currentIndex, 1);
         else
         {
             navigationRef.goBack()
             arr=[]
         }
      }

      return {
        ...state,
        selectedMedia: arr,
      };

    case UPLOADING_STATUS:
      return {
        ...state,
        uploadingStatus: true,
      };

    case UPLOAD_STATUS_SUCCESS:
      return {
        ...state,
        uploadingStatus: false,
      };

    case UPDATE_VIDEO_PATH: ///console.log("UPDATE_VIDEO_PATH : ",action);
      let currentArray1 = [...state.selectedMedia];
      let currentIndex1 = action.data.currentIndex;
      currentArray1[currentIndex1].startDuration = action.data.startDuration;
      currentArray1[currentIndex1].endDuration = action.data.endDuration;

      return {
        ...state,
        selectedMedia: currentArray1,
      };

    case DOWNLOAD_STATUS_REQUEST:
      console.log('DOWNLOAD_STATUS_REQUEST :======== ', JSON.stringify(action));
      return {
        ...state,
        downloadingStatus: true,
      };

    case DOWNLOAD_STATUS_SUCCESS:
      console.log('DOWNLOAD_STATUS_SUCCESS : ', action);
      let tempArray = [...state.statusData]
      const { currentStatus , currentStatusIndex , mainArrayIndex , filePath , isLoginUser } = action.data
      let currentMainItem 
      if(action.data.isLoginUser)
      {
        console.log("in if");

          currentMainItem  = state.myStatusData
          let tempItem = currentStatus
          tempItem.isDownloaded = true
          tempItem.filePath = filePath
          currentMainItem.stories[currentStatusIndex] = tempItem
      }
      else
      {
          console.log("in else=======");
          
          currentMainItem  = tempArray[mainArrayIndex]
          let tempItem = currentStatus
          tempItem.isDownloaded = true
          tempItem.filePath = filePath
          currentMainItem.stories[currentStatusIndex] = tempItem
          tempArray[mainArrayIndex] = currentMainItem
      }

      console.log("tempArray  : "+JSON.stringify(tempArray));
      console.log("isLoginUser  : "+JSON.stringify(isLoginUser));

      return {
        ...state,
        downloadingStatus: false,
        statusData : tempArray,
        myStatusData : isLoginUser?currentMainItem : {...state.myStatusData}
      };

    case DOWNLOAD_STATUS_FAILED:
      console.log('DOWNLOAD_STATUS_FAILED : ', action);
      return {
        ...state,
        downloadingStatus: false,
      };

      case GET_STATUS_VIEW_COUNT: //console.log("GET_STATUS_VIEW_COUNT ", action);      
        return {
          ...state,
          viewCountLoading : true
        };

        case REPOST_USER_STATUS: console.log("REPOST_USER_STATUS ", action);      
        return {
          ...state,
          // viewCountLoading : true
        };

        case SET_STATUS_VIEW_COUNT: //console.log("SET_STATUS_VIEW_COUNT "+JSON.stringify(action)); 
        return {
          ...state,
          viewCountLoading : false,
          myStatusData : action.data
        };

        case CLEAR_STATUS_MEDIA:
          return {
            ...state,
            selectedMedia: [],
          };

    default:
      return {
        ...state,
      };
  }
};

export default StatusReducer;
