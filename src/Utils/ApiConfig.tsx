import axios, {AxiosRequestConfig, AxiosResponse} from 'axios';
import store from '../Redux/Store';
// import store from '../Redux/Store';

export const BASE_URL: string = 'https://telephoneapi.testenvapp.com/user/';
// export const BASE_URL: string = "https://0989-2405-201-5800-81af-9d30-8a00-41d1-7e41.ngrok-free.app/user/"

export const APIName: Record<string, any> = {
  registration: 'registration',
  verifyOTP: 'verifyOTP',
  resendOTP: 'resendOTP',
  createUser: 'createUser',
  getFollowers: 'getFollowers',

};

global.isfollow = "";

export const callApi = (
  url: string,
  method: string,
  data: any,
): Promise<any> => {

  const state = store.getState()
  
  // console.log('url', url, method, data);
    // console.log("state.user.userData?.token",JSON.stringify(state.user.userData));
    

  return new Promise(async (resolve, reject) => {
    let config: AxiosRequestConfig = {
      url: url,
      method: method,
      baseURL: BASE_URL,
      headers: {
        "Accept": 'application/json',
        "Content-Type": 'application/json',
        "bearer-token": state.user.userData?.token
      },
      data: JSON.stringify(data)
    };
    if(method === 'GET')
    { 
      delete config.data 
    }

    // console.log("config : ",config);
    

 try {
      const response: AxiosResponse = await axios(config);
      // console.log('=>>>>>>', JSON.stringify(response.data));
      if (response.status === 200) {
        resolve(response.data);
      } else {
        reject({
          status: false,
          message: 'Network issue, Go back and try again.',
        });
      }
    } catch (err) {
      // console.log("error==>",JSON.stringify(err));
      
      //   let message = typeof err.response !== 'undefined' ? err.response.data.message : err.message;
      // console.warn('error2', err);
      reject(err);
    }
  });
};

export const callApiFormdata = (
  url: string,
  method: string,
  data: any
): Promise<any> => {
  const state = store.getState()
  // console.log('url=>', url, method);
  
  return new Promise(async (resolve, reject) => {
    let config: AxiosRequestConfig = {
      url: url,
      method: method,
      baseURL: BASE_URL,
      headers: {
        "Accept": 'application/json',
        'Content-Type': 'multipart/form-data',
        "bearer-token": state.user.userData?.token
      },
      data: data
    };

    try {
      const response: AxiosResponse = await axios(config);
      // console.log('=>>>>>>ress', response);
      if (response.status === 200 || response.status === 201) {
        resolve(response.data);
      } else {
        reject({
          status: false,
          message: 'Network issue, Go back and try again.',
        });
      }
    } catch (err:any) {
      console.log("error "+url+"  s "+err)
        let message = typeof err.response !== 'undefined' ? err.response.data.message : err.message;
      console.warn('error1', message);
      reject({
        status: false,
        message: 'Network issue, Go back and try again.',
      });
      // reject(err);
    }
  });
};
