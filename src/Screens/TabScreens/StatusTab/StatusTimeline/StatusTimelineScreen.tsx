import { BackHandler, StyleSheet, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import PagerView from 'react-native-pager-view'
import StatusTimelineItem from './StatusTimelineItem'
import StatusTimelineHeader from './StatusTimelineHeader'
import StatusTimelineBottom from './StatusTimelineBottom'
import { Loader } from '../../../../Component'
import { navigationRef } from '../../../../Navigation/NavigationService'
import { CLEAR_STATUS_MEDIA } from '../StatusRedux/StatusContants'

const StatusTimelineScreen = () => {

  const dispatch = useDispatch()
  const loading = useSelector((state: any) => state.StatusReducer.isSelecting)
  const data = useSelector((state: any) => state.StatusReducer.selectedMedia)

  console.log("status media",data.length);
  
  const pagerView = useRef()
  const currentIndex = 0
  const [mainIndex, setMainIndex] = useState(currentIndex)

  function onPageSelected(event: any) {
    let index = event.nativeEvent.position
    setMainIndex(index)
  }

  const onChangeIndex = (index: any) => {
    pagerView.current.setPage(index)
    setMainIndex(index)
  }

  useEffect(() => {
    const backHandler = BackHandler.addEventListener("hardwareBackPress", () => {
      console.log("Back button pressed!");
      navigationRef.current?.goBack()
      dispatch({ type: CLEAR_STATUS_MEDIA });

      return true;
    });
  
    return () => backHandler.remove();
  }, [dispatch]); // Added dispatch as a dependency

  return (
    <View style={styles.container}>
      <StatusTimelineHeader 
       currentIndex={mainIndex}
       currentItem={data[mainIndex]}/>
      {!loading ?
        <PagerView style={styles.pagerView}
          orientation={"horizontal"}
          ref={pagerView}
          initialPage={mainIndex}
          offscreenPageLimit={1}
          onPageSelected={(e) => onPageSelected(e)}>
          {data.map((item: any, index: any) => {
            return (
              <StatusTimelineItem
                paused={mainIndex === index ? false : true}
                currentIndex={index}
                currentItem={item}
                onChangeIndex={onChangeIndex} />
            )
          })}
        </PagerView>:
        <Loader />}
      <StatusTimelineBottom currentIndex = {mainIndex} />
    </View>
  )
}

export default StatusTimelineScreen

const styles = StyleSheet.create({
  
  container:
  {
    flex: 1
  },

  pagerView:
  {
    flex: 1,
    backgroundColor: "black"
  },

})