import { combineReducers } from "@reduxjs/toolkit";
import userReducer from "./UserReducer";
import DeviceDataReducer from "./DeviceDataReducer";
import StatusReducer from "../../Screens/TabScreens/StatusTab/StatusRedux/StatusReducer";
import DialerReducer from "./DialerReducer";
import NetworkReducer from "./NetworkReducer";


const rootReducer= combineReducers({
  user: userReducer,
  deviceData: DeviceDataReducer,
  StatusReducer:StatusReducer,
  DialerReducer:DialerReducer,
  NetworkReducer:NetworkReducer
})

export default rootReducer