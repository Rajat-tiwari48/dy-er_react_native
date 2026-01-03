import ImagePicker from 'react-native-image-crop-picker';
// import VideoUtils from '../StatusUtils/VideoUtils';
import RNFS, {moveFile} from 'react-native-fs';

export const FilePicker = (action: any) => {
  let options = {
    multiple: true,
    quality: 1,
    type: 'image',
    freeStyleCropEnabled: true,
  };

  return new Promise(async (resolve, reject) => {
    let errObj = {
      status: 'false',
      message: 'Failed to upload file , try again ',
      data: null,
    };
    let res = {status: 'true', message: 'success', data: ''};
    if (action.type === '') {
      ImagePicker.openPicker(options)
        .then(response => {
          res.data = response;
          resolve(res);
        })
        .catch(function (error) {
          console.log('error : openPicker ', error);

          if (error.message === 'User cancelled image selection')
            errObj.message = 'Cancelled';
          reject(errObj);
        });
    } else {
      let data = action.data;
      if (action.type === 'fromCamera') 
      {
        let resData = [
          {
            height: 0,
            mime: 'image/jpeg',
            modificationDate: '',
            path: data.uri,
            size: 0,
            width: 0,
          },
        ];
        res.data = resData;
        resolve(res);
      } 
      else 
      {
        let media = data.node;
        if(media.type==="video/mp4")
        {
          const originalFilePath = media.image.uri
          const cacheDir = `${RNFS.DocumentDirectoryPath}/cache/cameraroll`;
          const newFileName = media.timestamp+".mp4";
          const newFilePath = "file://"+`${cacheDir}/${newFileName}`;
          RNFS.mkdir(cacheDir);
          moveFile(originalFilePath, newFilePath)
            .then(() => 
            {
              let resData =
              [{
                "duration":media.image.playableDuration*1000,
                "height": media.image.width  ,
                "mime": media.type,
                "modificationDate": media.timestamp,
                "path": newFilePath,
                "size": media.image.fileSize,
                "width": media.image.width
               }]
             res.data = resData
             resolve(res);
            })
            .catch(error => {
              console.error(`Error copying file: ${error}`);
            });
  
        }
        else
        {
            let resData =
            [{
              "height": media.image.width  ,
              "mime": media.type,
              "modificationDate": media.timestamp,
              "path": media.image.uri,
              "size": media.image.fileSize,
              "width": media.image.width
            }]
            res.data = resData
            resolve(res);
        }
      }
    }
  });
};

export const ImageCropper = (payload: any) => {
  return new Promise(async (resolve, reject) => {
    let options = {
      path: payload.item.path,
      freeStyleCropEnabled: true,
    };

    let errObj = {
      status: 'false',
      message: 'Failed to crop file , try again ',
      data: null,
    };
    let res = {status: 'true', message: 'success', data: ''};

    ImagePicker.openCropper(options)
      .then(response => {
        res.data = response;
        resolve(res);
      })
      .catch(function (error) {
        console.log('error : openCropper ', error);
        if (error.message === 'User cancelled image selection')
          errObj.message = 'Cancelled';
        reject(errObj);
      });
  });
};

export const checkForDownloads = (data: any) => {
  return new Promise(async (resolve, reject) => {
    const fileName = data.type === 'text' ? data._id + '.txt' : data.content;
    const findDestination = `${RNFS.DocumentDirectoryPath}/${fileName}`;

    try {
      const fileExists = await RNFS.exists(findDestination);
      if (fileExists) {
        let payload = {
          ...data,
          isDownloaded: true,
          filePath: 'file://' + findDestination,
        };
        resolve(payload);
      } else {
        resolve(data);
      }
    } catch (error) {
      resolve(data);
      // console.error('Error checking story file path: ', error);
    }
  });
};

export const trimVideoFile = (
  path: string,
  startDuration: any,
  clippedDuration: any,
) => {
  // return new Promise(async (resolve, reject) => {
  //   let trimPath = await VideoUtils.trimVideo(
  //     path,
  //     startDuration,
  //     clippedDuration,
  //   );
  //   resolve(trimPath);
  // });
};

export const formatStatusDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = (now - date) / 1000;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInSeconds < 60) {
    return 'Just Now';
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes} minutes ago`;
  }
  const isToday = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();
  const options = {hour: '2-digit', minute: '2-digit', hour12: true};
  const timeString = date.toLocaleTimeString('en-US', options);
  if (isToday) {
    return `Today, ${timeString}`;
  } else if (isYesterday) {
    return `Yesterday, ${timeString}`;
  } else {
    return dateString;
  }
};

export const filterStatus = (contacts: any, searchText: any) => {
  const searchWords = searchText.toLowerCase().split(/\s+/);
  return contacts.filter((contact: any) => {
    const contactText = [contact.user_name].join(' ').toLowerCase();
    return searchWords.every((word: any) => contactText.includes(word));
  });
};
