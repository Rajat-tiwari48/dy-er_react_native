import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga"
import rootReducer from "../Reducers/RootReducer";
import rootSaga from "../Saga/RootSaga";


const sagaMiddleware = createSagaMiddleware()

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware)=>{
    return [sagaMiddleware]
  },
})
sagaMiddleware.run(rootSaga)

export default store