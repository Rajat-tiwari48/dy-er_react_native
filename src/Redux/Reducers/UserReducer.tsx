import AsyncStorage from "@react-native-async-storage/async-storage"
import { ADD_FAVOURITE_REQUEST, ADD_FAVOURITE_SUCCESS, CLEAR_PROFILE_DETAIL, CLEAR_PROFILE_TIMELINE, EDIT_PROFILE_REQUEST, EDIT_PROFILE_SUCCESS, GET_GLOBAL_TIMELINE_REMINDER_REQUEST, GET_GLOBAL_TIMELINE_REMINDER_SUCCESS, GET_GLOBAL_TIMELINE_REQUEST, GET_GLOBAL_TIMELINE_SUCCESS, GET_MINI_STATUS, GET_MINI_STATUS_FAILURE, GET_MINI_STATUS_SUCCESS, GET_PROFILE_TIMELINE_REQUEST, GET_PROFILE_TIMELINE_SUCCESS, GET_USER_DETAIL_REQUEST, GET_USER_DETAIL_SUCCESS, SWITCH_USER_PROFILE, UPDATE_AVAILABILITY_STATUS, UPDATE_LINK_DATA, UPDATE_LOADER_STATUS, UPDATE_OTP_VALUE, UPDATE_PROFILE_TIMELINE, UPDATE_QR_LINK, UPDATE_RADIUS, UPDATE_USER_DATA, UPDATE_USER_STATUS } from "../Constants"
import { addHeadersToTimelineData } from "../../Utils"


const initialState = {
  userData: {},
  otpValue: ["", "", "", ""],
  isLoading: false,
  profileDetail: null,
  isProfileDetailLoading: false,
  profileTimelineData: [],
  checkProfile: "",
  conversationID: "",
  isProfileTimelineLoading: false,
  globalTimelineData: [],
  suggestions:[],
  globalTimelineCallNote: [],
  globalTimelineLocation: [],
  globalTimelineReminder:[],
  globalTimelineContacts: [],
  globalTimelineReminders: [],
  briefTimeline:[],
  reminderTimeline:[],
  friendTimeline:[],
  locationTimeline:[],
  locationSuggestion:{},
  suggestion:{},
  totalFriendRequest:0,
  location:{},
  globalTimelineLoading: false,
  globalTimelineCurrentPage: 0,
  isGlobalTimelineListEnd: false,
  linkData : null
}

const userReducer=(state=initialState, action: any)=>{

  switch(action.type){
    case UPDATE_USER_DATA:
      return{
        ...state,
        userData: action.data,
      }


      case UPDATE_LINK_DATA:   
      
        return{
          ...state,
          linkData: action.data,
        }

    case UPDATE_OTP_VALUE:
      let otp = [...state.otpValue]
      //index > 3 means clear OTP
      if(action.data.index > 3){
        otp = ["", "", "", ""]
      }else{
        otp[action.data.index] = action.data.value
      }
      return{
        ...state,
        otpValue: otp
      }

    case SWITCH_USER_PROFILE:

        
        
          AsyncStorage.setItem("profile",action.data)
          return{
            ...state,
            checkProfile: action.data
          }

    case UPDATE_LOADER_STATUS:
      return{
        ...state,
        isLoading: action.data
      }

  

    case GET_USER_DETAIL_REQUEST:
      return{
        ...state,
        isProfileDetailLoading: true
      }

    case GET_USER_DETAIL_SUCCESS:
      return{
        ...state,
        profileDetail: action.data,
        isProfileDetailLoading: false
      }

    case CLEAR_PROFILE_DETAIL:
      return{
        ...state,
        profileDetail: null
      }

    case EDIT_PROFILE_REQUEST:
      return{
        ...state,
        isLoading: true
      }

      case UPDATE_QR_LINK: //

        let actionData = action.data
        let newDataQR = {...state.userData}
        newDataQR.userQr = actionData.userQr
        if(newDataQR.isBusinessUser)
        {
           newDataQR.businessUser.qrCode = actionData.busQr
        }        
        return{
          ...state,
          userData : newDataQR
        }

    case EDIT_PROFILE_SUCCESS:
      let newData = {
        ...state.userData,
        ...action.data
      }      
      let newDataProfile =  {
        ...state.profileDetail, 
        ...action.data
      }
      AsyncStorage.setItem("userData", JSON.stringify(newData))
      return{
        ...state,
        profileDetail:newDataProfile,
        userData: newData,
        isLoading: false
      }

    case ADD_FAVOURITE_REQUEST:
      return{
        ...state,
        // isLoading: true
      }

    case ADD_FAVOURITE_SUCCESS:
      return{
        ...state,
        profileDetail: action.data,
        isLoading: false
      }

    case GET_PROFILE_TIMELINE_REQUEST:
      return{
        ...state,
        isProfileTimelineLoading: true
      }

    case GET_PROFILE_TIMELINE_SUCCESS:
      return{
        ...state,
        profileTimelineData: addHeadersToTimelineData(action.data.allConversation),
        conversationID: action.data.conversationID,
        isProfileTimelineLoading: false
      }

      case UPDATE_USER_STATUS:
        let newData2 = {
          ...state.userData,
          userStatus: action.payload,
        } 
      AsyncStorage.setItem("userData", JSON.stringify(newData2))
      return {
        ...state,
        userData: {
          ...state.userData,
          userStatus: action.payload,
        },
        
      };
      case UPDATE_AVAILABILITY_STATUS:
        let newData3 = {
          ...state.userData,
          availabilityStatus: action.payload,
        } 
      AsyncStorage.setItem("userData", JSON.stringify(newData3))

        return {
          ...state,
          userData: {
            ...state.userData,
            availabilityStatus: action.payload,
          },
        };

        case UPDATE_RADIUS:
      return {
        ...state,
        radius: action.payload,
        userData: {
          ...state.userData,
          businessUser: {
            ...state.userData.businessUser,
            serviceAreaRadius: action.payload,
          },
        },
      };

    case UPDATE_PROFILE_TIMELINE:
      let newEvent: any = [...state.profileTimelineData]
      newEvent.unshift(action.data)
      // console.log("newEvent",JSON.stringify(newEvent));
      
      return{
        ...state,
        profileTimelineData: newEvent
      }

    case CLEAR_PROFILE_TIMELINE:
      return{
        ...state,
        profileTimelineData: [],
        conversationID: "",
      }

    case GET_GLOBAL_TIMELINE_REQUEST:
      return{
        ...state,
        globalTimelineLoading: true,
        // isLoading: true
      }

      case GET_GLOBAL_TIMELINE_SUCCESS:
        // console.log("action.data.suggestions", JSON.stringify(action));
        // console.log("6");
        if (action.actionType === "global") {
          return {
            ...state,
            globalTimelineLoading: false,
            briefTimeline: action.data.currentPage == 1 ? action.data.timelines : state.briefTimeline.concat(action.data.timelines),
            globalTimelineCurrentPage: action.data.currentPage,
            isGlobalTimelineListEnd: action.data.currentPage === action.data.totalPages || action.data.totalPages === 0,
            totalFriendRequest:action.data.totalFriendRequest

          };
        } else if (action.actionType === "reminder") {
          // Separate handling for "reminder" or other types if needed
          return {
            ...state,
            globalTimelineLoading: false,
            reminderTimeline: action.data.reminders,
          };
        }  else if (action.actionType === "friendRequest") {
          // Separate handling for "friendRequest" or other types if needed
          return {
            ...state,
            globalTimelineLoading: false,
            friendTimeline: action.data.frinedRequests,
          };
        } else if (action.actionType === "locationNotification") {
          // Separate handling for "friendRequest" or other types if needed
          return {
            ...state,
            globalTimelineLoading: false,
            locationTimeline: action.data.locations,
          };
        }
        else if (action.actionType === "locationSuggestion") {
          // Separate handling for "friendRequest" or other types if needed
          // console.log(action.actionType,JSON.stringify(action.data));
          
          return {
            ...state,
            globalTimelineLoading: false,
            locationSuggestion: action.data.location,
            suggestion:action.data.suggestions,
          };
        }
        return state;

    // case GET_GLOBAL_TIMELINE_SUCCESS:
    //   console.log("action.data.suggestions",JSON.stringify(action));
      
    //   return{
    //     ...state,
    //     globalTimelineLoading: false,
    //     suggestions:action.data.suggestions,
    //     globalTimelineData: action.data.currentPage == 1 ? action.data.timelines : state.globalTimelineData.concat(action.data.timelines),
    //     globalTimelineCallNote: action.data.currentPage == 1 ? filterGlobalTimeline(action.data.timelines, "callnote") : state.globalTimelineCallNote.concat(filterGlobalTimeline(action.data.timelines, "callnote")),
    //     globalTimelineLocation: action.data.currentPage == 1 ? filterGlobalTimeline(action.data.timelines, "location") : state.globalTimelineLocation.concat(filterGlobalTimeline(action.data.timelines, "location")),
    //     globalTimelineContacts: action.data.currentPage == 1 ? filterGlobalTimeline(action.data.timelines, "contact") : state.globalTimelineContacts.concat(filterGlobalTimeline(action.data.timelines, "contact")),
    //     globalTimelineCurrentPage: action.data.currentPage,
    //     isGlobalTimelineListEnd:  action.data.currentPage === action.data.totalPages || action.data.totalPages === 0,
    //     globalTimelineReminders: action.data.currentPage == 1 ? filterGlobalTimeline(action.data.timelines, "reminder") : state.globalTimelineReminders.concat(filterGlobalTimeline(action.data.timelines, "reminder")),

    //   }
    
      case GET_GLOBAL_TIMELINE_REMINDER_REQUEST:
        return{
          ...state,
          globalTimelineLoading: true,
          // isLoading: true
        }
  
      case GET_GLOBAL_TIMELINE_REMINDER_SUCCESS:
        // console.log("action.data.suggestions",JSON.stringify(action.data.reminders));
        
        return{
          ...state,
          globalTimelineLoading: false,
          globalTimelineReminder:action.data.reminders
          // isLoading: false,
          // globalTimelineData: action.data.currentPage == 1 ? action.data.timelines : state.globalTimelineData.concat(action.data.timelines),
          // globalTimelineCallNote: action.data.currentPage == 1 ? filterGlobalTimeline(action.data.timelines, "callnote") : state.globalTimelineCallNote.concat(filterGlobalTimeline(action.data.timelines, "callnote")),
          // globalTimelineLocation: action.data.currentPage == 1 ? filterGlobalTimeline(action.data.timelines, "location") : state.globalTimelineLocation.concat(filterGlobalTimeline(action.data.timelines, "location")),
          // globalTimelineContacts: action.data.currentPage == 1 ? filterGlobalTimeline(action.data.timelines, "contact") : state.globalTimelineContacts.concat(filterGlobalTimeline(action.data.timelines, "contact")),
          // globalTimelineCurrentPage: action.data.currentPage,
          // isGlobalTimelineListEnd:  action.data.currentPage === action.data.totalPages || action.data.totalPages === 0,
          // globalTimelineReminders: action.data.currentPage == 1 ? filterGlobalTimeline(action.data.timelines, "reminder") : state.globalTimelineReminders.concat(filterGlobalTimeline(action.data.timelines, "reminder")),
  
        }
      
      
    default: 
      return{
        ...state
      }
  }

}

export default userReducer