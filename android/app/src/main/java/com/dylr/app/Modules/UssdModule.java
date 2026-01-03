package com.dylr.app.Modules;
import android.Manifest;
import android.content.pm.PackageManager;
import android.os.Build;
import android.telephony.TelephonyManager;
import android.telephony.SubscriptionManager;
import android.os.Handler;
import android.util.Log;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.util.Map;
import java.util.HashMap;


import android.content.Context;

import androidx.annotation.RequiresApi;
import androidx.core.app.ActivityCompat;

import javax.annotation.Nullable;

import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;


public class UssdModule extends ReactContextBaseJavaModule {
    private static ReactApplicationContext reactContext;

    public static String TAG = UssdModule.class.getName();

    public UssdModule(ReactApplicationContext context) {
        super(context);
        reactContext = context;
    }

    @Override
    public String getName() {
        return "Ussd";
    }

    @Override
    public Map<String, Object> getConstants() {
        final Map<String, Object> constants = new HashMap<>();
        return constants;
    }


    private static class RequestExecutionException extends Exception {

        /**
         *
         */
        private static final long serialVersionUID = 1L;
        static String type = "ussd_plugin_ussd_execution_failure";
        String message;

        RequestExecutionException(String message) {
            this.message = message;
        }
    }

    @RequiresApi(api = Build.VERSION_CODES.O)
    @ReactMethod
    public void dial(String code) {
        Log.d(TAG, "Dialing code");
        TelephonyManager.UssdResponseCallback callback =
                new TelephonyManager.UssdResponseCallback() {
                    @Override
                    public void onReceiveUssdResponse(
                            TelephonyManager telephonyManager, String request, CharSequence response) {
                        Log.d(TAG, response.toString());
                        String someData = response.toString();
                        WritableMap params = Arguments.createMap();
                        params.putString("ussdReply", someData);
                        sendEvent(reactContext, "ussdEvent", params);
                    }

                    @Override
                    public void onReceiveUssdResponseFailed(
                            TelephonyManager telephonyManager, String request, int failureCode) {
                        Log.e(TAG, "Code Dialing error");
                    }
                };
        Log.d(TAG, "calling Dialing code");
        TelephonyManager manager = (TelephonyManager) reactContext.getSystemService(Context.TELEPHONY_SERVICE);
        TelephonyManager simManager = manager.createForSubscriptionId(SubscriptionManager.getDefaultSubscriptionId());
        if (ActivityCompat.checkSelfPermission(reactContext, Manifest.permission.CALL_PHONE) != PackageManager.PERMISSION_GRANTED) {
            // TODO: Consider calling
            //    ActivityCompat#requestPermissions
            // here to request the missing permissions, and then overriding
            //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
            //                                          int[] grantResults)
            // to handle the case where the user grants the permission. See the documentation
            // for ActivityCompat#requestPermissions for more details.
            return;
        }
        simManager.sendUssdRequest(code, callback, new Handler());

  }

  private void sendEvent(ReactContext reactContext,
                       String eventName,
                       @Nullable WritableMap params) {
  reactContext
      .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
      .emit(eventName, params);
}


}