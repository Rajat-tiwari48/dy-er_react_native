package com.dylr.app.Modules;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.dylr.app.MainApplication;

public class LocationModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;

    public LocationModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        ((MainApplication) reactContext.getApplicationContext()).setLocationModule(this);

    }


    @NonNull
    @Override
    public String getName() {
        return "LocationModule";
    }

    private void sendEvent(String eventName, @Nullable WritableMap params) {
        this.reactContext
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                .emit(eventName, params);
    }

    // This method will be called from BroadcastReceiver when a new call is detected
    public void sendLocation() {
        WritableMap params = Arguments.createMap(); // Create an empty map
        params.putString("message", "Location"); // Add some data
        sendEvent("LocationEvent", params);
    }

}
