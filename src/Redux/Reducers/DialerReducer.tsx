import { filterDialerContacts } from "../../Utils";
import { DIALER_BUTTON_PRESS, SET_CONTACTS } from "../Constants"

const initialState = 
{
    callingNumber : "",
    isNumberSelected:"",
    callingSim:true,
    sliderValue:0,
    searchedContacts : [],
    contacts : [],
    keyArray:[
      {id: 'key0', num: '1', alpha: ['']},
      {id: 'key1', num: '2', alpha: ['A','B','C']},
      {id: 'key2', num: '3', alpha: ['D','E','F']},
      {id: 'key3', num: '4', alpha: ['G','H','I']},
      {id: 'key4', num: '5', alpha: ['J','K','L']},
      {id: 'key5', num: '6', alpha: ['M','N','O']},
      {id: 'key6', num: '7', alpha: ['P','Q','R','S']},
      {id: 'key7', num: '8', alpha: ['T','U','V']},
      {id: 'key8', num: '9', alpha: ['W','X','Y','Z']},
      {id: 'key9', num: '*', alpha: ['']},
      {id: 'key10', num: '0', alpha: ['+']},
      {id: 'key11', num: '#', alpha: ['']},
    ]
}

const DialerReducer=(state=initialState, action: any)=>{

  switch(action.type)
  {

    case SET_CONTACTS: //
      return {
        ...state,
        contacts: action.data,
      }

    case DIALER_BUTTON_PRESS: //
    let num = action.data
    let contacts = [...state.contacts]
    const filteredContacts = filterDialerContacts(contacts, num);

    
    // 


      return{
        ...state,
        // searchContacts : filteredContacts,
        // callingNumber : num
      }


    default: 
      return{
        ...state,
      }
  }

}

export default DialerReducer