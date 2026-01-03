// import React, { useState } from "react";


// const useTimer=()=>{

//   const [id, setId] = useState(null)
//   const [status, setStatus] = useState("OFF")
//   const [countdown, setCountdown] = useState({
//     hrs: "00",
//     mins: "00",
//     secs: "00"
//   })

  
//   const start=(durationInSec: string | Number)=>{
//     if(status === "ON" || id !== null){
//       throw new Error("Another timer already running.")
//     }

//     if(!durationInSec){
//       throw new Error("Invalid dureation.")
//     }

//     try{
//       let timer = durationInSec

//       const thisId = setInterval(()=>{
//         const hrs = parseInt(timer / 3600, 10)
//         const mins = parseInt(timer / 60, 10)
//         const secs = parseInt(timer % 60, 10)

//         setCountdown({hrs, mins, secs})
//         
//         if(--timer < 0){
            
//           clear()
//         }
//       }, 1000)

//       
      

//       setId(thisId)
//       setStatus("ON")
//       return { ok : true}
//     }
//     catch(err){
//       return { ok: false}
//     }
//   }

//   const clear=()=>{
//     
//     if(id === null || status === "OFF"){
//       return
//     }

//     clearInterval(id)
//     setStatus("OFF")
//     setId(null)
//     setCountdown({ hrs: "00", mins: "00", secs: "00"})
//     return { ok : true }

//   }

//   return { start, clear, countdown}
// }

// export default useTimer

import React, {useEffect, useRef, useState} from "react";
import {View, Text} from "react-native"
import mainStyle from "../Theme/Styles";


const Timer=(props: any)=>{

  const {
    duration=0, //value in seconds
    onTimeEnd,
    isTimerRunning
  } = props

  const [timer, setTimer]= useState({min: parseInt(duration/60), sec: duration%60})
  const [isRunning, setIsRunning] = useState(isTimerRunning);

  useEffect(()=>{
    
    setIsRunning(isTimerRunning)
    isTimerRunning ? setTimer({min: parseInt(duration/60), sec: duration%60}) : null
  },[isTimerRunning])

  useInterval(() => {
    if(timer.sec > 0){
      setTimer((prev)=> ({min: prev.min, sec: prev.sec-1}))
    }else if(timer.min > 0){
      setTimer((prev)=> ({min: prev.min-1, sec: 59}))
    }else{
      setIsRunning(false)
      onTimeEnd()
    }

  }, isRunning ? 1000 : null);

  function useInterval(callback, delay) {
    const savedCallback = useRef();
  
    // Remember the latest callback.
    useEffect(() => {
      savedCallback.current = callback;
    }, [callback]);
  
    // Set up the interval.
    useEffect(() => {
      function tick() {
        savedCallback.current();
      }
      if (delay !== null) {
        let id = setInterval(tick, delay);
        return () => clearInterval(id);
      }
    }, [delay]);
  }

  return(
    <Text style={mainStyle.h6}>{timer.min.toString().length==1 ? "0"+timer.min : timer.min} : {timer.sec.toString().length==1 ? "0"+timer.sec : timer.sec}</Text>
  )
}

export default Timer