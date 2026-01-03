import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import PagerView from 'react-native-pager-view'
import { useDispatch, useSelector } from 'react-redux'
import StatusDashboard from './StatusDashboard'
import { useNavigation } from '@react-navigation/native'
import MyStatusDashboard from './MyStatusDashboard'
import { GET_STATUS_DATA } from '../StatusRedux/StatusContants'
import { useAndroidBackHandler } from 'react-navigation-backhandler';
import socket from '../../../../Utils/socket'


const StatusPagerView = (props:any) => {

    const pagerView = useRef()

    const { currentIndex , type , isViewed } = props.route.params

    const [mainIndex , setMainIndex ] = useState(currentIndex)

    const navigation = useNavigation()

    const dispatch = useDispatch()

    const statusData = isViewed? useSelector((state: any)=> state.StatusReducer.viewedStatusData):useSelector((state: any)=> state.StatusReducer.statusData)
    const userData = useSelector((state: any)=> state.user.userData)
   

    console.log("statusData  statusData",JSON.stringify(statusData));
    
    useAndroidBackHandler(() => 
        {
          if (true) 
          {
            dispatch({type : GET_STATUS_DATA, data : {type : "hide"}})
          }
          return false;
        });
    
    
    function onPageSelected(event:any) {
        let index = event.nativeEvent.position
        setMainIndex(index)
    }

    const onBack = () => 
    {
        navigation.goBack()
        dispatch({type : GET_STATUS_DATA, data : {type : "hide"}})
     }

     const onChangeIndex = (index : any )=>
     {
        pagerView.current.setPage(index)
        setMainIndex(index)        
     }

    return (type==="owner"?
        <View style={styles.container}>
           <MyStatusDashboard
            currentIndex = {currentIndex}
            onBack={onBack} 
            type = {type}
            />
        </View>
        :
        <View style={styles.container}>
            <PagerView style={styles.pagerView}
                orientation={"horizontal"}
                ref={pagerView}
                initialPage={mainIndex}
                offscreenPageLimit={1}
                onPageSelected={(e) => onPageSelected(e)}>
                {statusData.map((item:any, index:any) => {
                    return (
                    <StatusDashboard
                        paused = {mainIndex===index?false:true}
                        currentIndex = {index}
                        onBack={onBack} 
                        type = {type}
                        onChangeIndex={onChangeIndex}
                        isViewed={isViewed}/>
                    )
                })}
            </PagerView>
        </View>
    )
}

export default StatusPagerView

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        // backgroundColor: "black"
    },

    pagerView:
    {
        flex: 1,
        // backgroundColor: "black"
    },
})