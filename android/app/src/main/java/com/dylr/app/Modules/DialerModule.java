package com.dylr.app.Modules;

import android.content.Intent;
import android.app.Activity;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.dylr.app.DialerActivity;

public class DialerModule extends ReactContextBaseJavaModule {

    public DialerModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @NonNull
    @Override
    public String getName() {
        return "DialerModule"; // Module name to be used in JS
    }

    @ReactMethod
    public void openDialer() {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity != null) {
            Intent intent = new Intent(currentActivity, DialerActivity.class);
            currentActivity.startActivity(intent);
        } else {
//            Toast.makeText(getReactApplicationContext(), "Activity not found", Toast.LENGTH_SHORT).show();
        }
    }
}
