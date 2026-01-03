// networkReducer.js
const initialState = {
    isConnected: true, // default is connected
  };
  
  const NetworkReducer = (state = initialState, action:any) => {
    switch (action.type) {
      case 'SET_NETWORK_STATUS':
        return {
          ...state,
          isConnected: action.payload,
        };
      default:
        return state;
    }
  };
  
  export default NetworkReducer;
  