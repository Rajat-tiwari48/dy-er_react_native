import {
    DIALER_BUTTON_PRESS,
  } from '../Constants';
  
  export const dialerButtonPress = (data: any)=>{    
    return{
      type: DIALER_BUTTON_PRESS,
      data
    }
  }
