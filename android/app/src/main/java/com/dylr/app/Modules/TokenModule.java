package com.dylr.app.Modules;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Log;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class TokenModule extends ReactContextBaseJavaModule {

    private static ReactApplicationContext reactContext;
    private static final String PREFERENCES_NAME = "com.telephone.PREFERENCE_FILE_KEY";
    private static final String TOKEN_KEY = "TOKEN_KEY";
    private static final String UNSAVED_BLOCK = "UNSAVED_BLOCK";

    TokenModule(ReactApplicationContext reactApplicationContext) {
        super(reactApplicationContext);
        reactContext = reactApplicationContext;
    }

    public static void setReactContext(ReactApplicationContext context) {
        reactContext = context;
    }

    @NonNull
    @Override
    public String getName() {
        return "TokenModule";
    }

    @ReactMethod
    public void setTokenData(String token) {
        Log.e("setTokenData: ", token);
        if (reactContext != null) {
            SharedPreferences sharedPreferences = reactContext.getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE);
            SharedPreferences.Editor editor = sharedPreferences.edit();
            editor.putString(TOKEN_KEY, token);
            editor.apply();
        }
    }

    public static String getTokenData() {
        if (reactContext != null) {
            SharedPreferences sharedPreferences = reactContext.getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE);
            return sharedPreferences.getString(TOKEN_KEY, null);
        }else {
            Log.e("getUnsavedBlock", "React context is null");
            return null;
        }
    }

    public void setUnsavedBLock(String status) {
        Log.e("setUnsavedBLock: ", status);
        if (reactContext != null) {
            SharedPreferences sharedPreferences = reactContext.getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE);
            SharedPreferences.Editor editor = sharedPreferences.edit();
            editor.putString(UNSAVED_BLOCK, status);
            editor.apply();
        } else {
            Log.e("setUnsavedBLock", "React context is null");
        }
    }


}
