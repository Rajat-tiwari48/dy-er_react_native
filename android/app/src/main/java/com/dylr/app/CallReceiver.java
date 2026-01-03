package com.dylr.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.NotificationManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.telecom.TelecomManager;
import android.telephony.TelephonyManager;
import android.util.Log;

import androidx.annotation.RequiresApi;
import androidx.core.app.ActivityCompat;

import com.dylr.app.Modules.CallLogModule;

import java.util.Objects;


public class CallReceiver extends BroadcastReceiver {

    private static final String PATH = "com.telephone.action.";

    private static final int INCOMING_CALL_HANG_UP_REQUEST_ID = 1100;

    public static final int ANSWER_CALL_REQUEST_ID = 22;
    int notificationId = 1;

    @SuppressLint("UnsafeProtectedBroadcastReceiver")
    @RequiresApi(api = Build.VERSION_CODES.O)
    @Override
    public void onReceive(Context context, Intent intent) {

        String state = intent.getStringExtra(TelephonyManager.EXTRA_STATE);



        if (Objects.equals(state, TelephonyManager.EXTRA_STATE_RINGING)) {
            String phoneNumber = intent.getStringExtra(TelephonyManager.EXTRA_INCOMING_NUMBER);

            Log.e("CallReceiver ", "Incoming call from: " + phoneNumber);

        }
        if (TelephonyManager.EXTRA_STATE_IDLE.equals(state)) {
            // Call has ended - either rejected, missed, or disconnected
            NotificationManager notificationManager = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            notificationManager.cancel(notificationId); // Use the same ID as when you posted the notification
        }


        if (TelephonyManager.EXTRA_STATE_IDLE.equals(state)) {
            // Call has ended; check the call log for the last entry
            CallLogModule callLogModule = ((MainApplication) context.getApplicationContext()).getCallLogModule();

            if (callLogModule != null) {
                callLogModule.newCallDetected();
            } else {
                Log.e("CallReceiver", "CallLogModule is null. Cannot invoke newCallDetected().");
            }
        }


    }

    private void EndCall(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            TelecomManager telecomManager = (TelecomManager) context.getSystemService(Context.TELECOM_SERVICE);
            if (telecomManager != null) {
                if (ActivityCompat.checkSelfPermission(context, Manifest.permission.ANSWER_PHONE_CALLS) != PackageManager.PERMISSION_GRANTED) {

                    return;
                }
                telecomManager.endCall();

            }
        } else {
            // For older versions before Android P
            // You may need to use reflection to end the call
            // Note: This approach may not work on all devices due to security restrictions
            try {
                TelephonyManager telephonyManager = (TelephonyManager) context.getSystemService(Context.TELEPHONY_SERVICE);
                if (telephonyManager != null) {
                    Class<?> telephonyClass = Class.forName(telephonyManager.getClass().getName());
                    java.lang.reflect.Method getITelephony = telephonyClass.getDeclaredMethod("getITelephony");
                    getITelephony.setAccessible(true);
                    Object iTelephony = getITelephony.invoke(telephonyManager);

                    Class<?> iTelephonyClass = Class.forName(iTelephony.getClass().getName());
                    java.lang.reflect.Method endCallMethod = iTelephonyClass.getDeclaredMethod("endCall");
                    endCallMethod.invoke(iTelephony);

                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }

    }

}



