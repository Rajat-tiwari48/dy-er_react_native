package com.dylr.app.Modules;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.pm.PackageManager;
import android.provider.CallLog;
import android.util.Log;
import android.Manifest;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import androidx.annotation.Nullable;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.dylr.app.MainApplication;


public class CallLogModule extends ReactContextBaseJavaModule {

    private final ReactApplicationContext reactContext;
    private static final int REQUEST_CODE = 1;

    public CallLogModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        ((MainApplication) reactContext.getApplicationContext()).setCallLogModule(this);
        // Assuming MainApplication is correctly set up as before
    }

    @Override
    public String getName() {
        return "CallLogModule";
    }

    private void sendEvent(String eventName, @Nullable WritableMap params) {
        this.reactContext
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                .emit(eventName, params);
    }

    // This method will be called from BroadcastReceiver when a new call is detected
    public void newCallDetected() {
        Log.e("newCallDetected: ","Call check" );
        WritableMap params = Arguments.createMap(); // Create an empty map
        params.putString("message", "A new call was detected"); // Add some data
        sendEvent("onNewCallLog", params);
    }

    public void notifyContactsChanged() {
        reactContext
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                .emit("onContactsChange", null);
    }

    // New method to delete all call history
    @ReactMethod
    public void deleteAllCallHistory(Promise promise) {
        try {
            int deletedRows = reactContext.getContentResolver().delete(CallLog.Calls.CONTENT_URI, null, null);
            promise.resolve("Deleted " + deletedRows + " call log entries.");
        } catch (SecurityException e) {
            promise.reject("SecurityException", "Failed to delete call log entries due to insufficient permissions.");
        }

//        promise.resolve("Deleted " + "12" + " call log entries.");
    }

    // New method to delete call history by number

    @ReactMethod
    public void deleteCallHistoryByNumber(String number, Promise promise) {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity == null) {
            promise.reject("Activity Error", "Current activity is null");
            return;
        }

        if (ContextCompat.checkSelfPermission(reactContext, Manifest.permission.WRITE_CALL_LOG) != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(currentActivity, new String[]{Manifest.permission.WRITE_CALL_LOG}, REQUEST_CODE);
            promise.reject("Permission Denied", "WRITE_CALL_LOG permission not granted");
            return;
        }

        try {
            if (number == null || number.isEmpty()) {
                promise.reject("Invalid input", "Number is null or empty");
                return;
            }

            Log.e("deleteCallHistoryByNumber", "Number: " + number);

            String selection = CallLog.Calls.NUMBER + " = ?";
            String[] selectionArgs = new String[]{number};

            ContentResolver contentResolver = reactContext.getContentResolver();
            if (contentResolver == null) {
                promise.reject("Content Resolver Error", "Content Resolver is null");
                return;
            }

            int deletedRows = contentResolver.delete(CallLog.Calls.CONTENT_URI, selection, selectionArgs);
            WritableMap response = Arguments.createMap();

            if (deletedRows > 0) {
                response.putString("status", "true");
                response.putString("message", "Successfully deleted " + deletedRows + " entries for number: " + number);
            } else {
                response.putString("status", "false");
                response.putString("message", "No entries found or deleted for the given number: " + number);
            }

            promise.resolve(response);
        } catch (SecurityException e) {
            Log.e("deleteCallHistoryByNumber", "SecurityException: " + e.getMessage());
            promise.reject("SecurityException", e.getMessage());
        } catch (Exception e) {
            Log.e("deleteCallHistoryByNumber", "Exception: " + e.getMessage());
            promise.reject("Exception", e.getMessage());
        }
    }


    @ReactMethod
    public void deleteCallHistoryByNumbersAndTimes(ReadableArray numbers, ReadableArray timestamps, Promise promise) {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity == null) {
            promise.reject("Activity Error", "Current activity is null");
            return;
        }

        if (ContextCompat.checkSelfPermission(reactContext, Manifest.permission.WRITE_CALL_LOG) != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(currentActivity, new String[]{Manifest.permission.WRITE_CALL_LOG}, REQUEST_CODE);
            promise.reject("Permission Denied", "WRITE_CALL_LOG permission not granted");
            return;
        }

        try {
            if (numbers == null || timestamps == null || numbers.size() != timestamps.size() || numbers.size() == 0) {
                promise.reject("Invalid input", "Numbers and timestamps are null, empty, or not of equal length");
                return;
            }

            StringBuilder selection = new StringBuilder();
            String[] selectionArgs = new String[numbers.size() * 2];

            for (int i = 0; i < numbers.size(); i++) {
                if (i > 0) {
                    selection.append(" OR ");
                }
                selection.append("(").append(CallLog.Calls.NUMBER).append(" = ? AND ").append(CallLog.Calls.DATE).append(" = ?)");
                selectionArgs[i * 2] = numbers.getString(i);
                selectionArgs[i * 2 + 1] = timestamps.getString(i);
            }

            Log.e("deleteCallHistoryByNumbersAndTimes", "Selection: " + selection.toString());

            ContentResolver contentResolver = reactContext.getContentResolver();
            if (contentResolver == null) {
                promise.reject("Content Resolver Error", "Content Resolver is null");
                return;
            }

            int deletedRows = contentResolver.delete(CallLog.Calls.CONTENT_URI, selection.toString(), selectionArgs);
            WritableMap response = Arguments.createMap();

            if (deletedRows > 0) {
                response.putString("status", "true");
                response.putString("message", "Successfully deleted " + deletedRows + " entries");
            } else {
                response.putString("status", "false");
                response.putString("message", "No entries found or deleted for the given numbers and timestamps");
            }

            promise.resolve(response);
        } catch (SecurityException e) {
            Log.e("deleteCallHistoryByNumbersAndTimes", "SecurityException: " + e.getMessage());
            promise.reject("SecurityException", e.getMessage());
        } catch (Exception e) {
            Log.e("deleteCallHistoryByNumbersAndTimes", "Exception: " + e.getMessage());
            promise.reject("Exception", e.getMessage());
        }
    }

}


