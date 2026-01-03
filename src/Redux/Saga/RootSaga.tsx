import { all } from "redux-saga/effects"
import { watchDeleteContact, watchGetCallLogs, watchGetContact, watchGetContactsShort, watchGetFavourite, watchGetMiniStatus, watchGetRegisteredContact } from "./DeviceDataSaga"
import { watchAddFavourite, watchEditProfile, watchGetProfileDetail } from "./UserSaga"
import { watchGetGlobalTimeline, watchGetGlobalTimelineReminder, watchGetProfileTimeline } from "./ProfileDetailSaga"
import { watchDownloadStatus, watchGetStatusData, watchGetStatusMedia, watchUploadStatus , watchCropImage, watchGetViewCount, watchRepostStatus } from "../../Screens/TabScreens/StatusTab/StatusRedux/StatusSaga"

export default function* rootSaga(){
  yield all([
    watchGetCallLogs(),
    watchGetContact(),
    watchGetProfileDetail(),
    watchGetContactsShort(),
    watchGetMiniStatus(),
    watchEditProfile(),
    watchGetRegisteredContact(),
    watchDeleteContact(),
    watchAddFavourite(),
    watchGetFavourite(),
    watchGetProfileTimeline(),
    watchGetGlobalTimeline(),
    watchGetGlobalTimelineReminder(),
    watchGetStatusData(),
    watchGetStatusMedia(),
    watchUploadStatus(),
    watchDownloadStatus(),
    watchCropImage(),
    watchGetViewCount(),
    watchRepostStatus()
  ])
}