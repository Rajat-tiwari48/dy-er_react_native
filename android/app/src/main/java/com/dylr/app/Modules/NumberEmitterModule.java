package com.dylr.app.Modules;

import android.util.Log;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class NumberEmitterModule extends ReactContextBaseJavaModule {

    private static ReactApplicationContext reactContext;

    public NumberEmitterModule(ReactApplicationContext context) {
        super(context);
        reactContext = context;
    }

    @Override
    public String getName() {
        return "NumberEmitterModule";
    }

    // Method to emit event to React Native
    private void sendEvent(String eventName, WritableMap params) {
        Log.e( "sendEvent: ",eventName );
        reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                .emit(eventName, params);
    }

    // Public method to trigger the event
    public void triggerEvent(String eventName, String message) {
        WritableMap params = Arguments.createMap();
        params.putString("message", message);
        sendEvent(eventName, params);
    }
}
