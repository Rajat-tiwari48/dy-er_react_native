package com.dylr.app.CallingScreen.broadcast;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Color;
import android.os.Build;
import android.os.Handler;
import android.provider.CallLog;
import android.telephony.TelephonyManager;
import android.view.View;
import android.widget.RemoteViews;

import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;

import com.dylr.app.R;

import java.util.Objects;

public class MissedCallReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (Objects.equals(intent.getAction(), TelephonyManager.ACTION_PHONE_STATE_CHANGED)) {
            String state = intent.getStringExtra(TelephonyManager.EXTRA_STATE);
            if (TelephonyManager.EXTRA_STATE_IDLE.equals(state)) {
                // Check the call log for a missed call entry after a short delay
                new Handler().postDelayed(() -> {
                    if (wasMissedCall(context)) {
                        showMissedCallNotification(context);
                    }
                }, 2000); // Delay to ensure the call log is updated
            }
        }
    }

    private void showMissedCallNotification(Context context) {
        NotificationManager notificationManager = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        String channelId = "missed_calls_channel_id";
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            CharSequence channelName = "Missed Calls";
            int importance = NotificationManager.IMPORTANCE_HIGH;
            NotificationChannel channel = new NotificationChannel(channelId, channelName, importance);
            channel.enableLights(true);
            channel.setLightColor(Color.RED);
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[]{0, 250, 250, 250});
            notificationManager.createNotificationChannel(channel);
        }

        RemoteViews remoteViews = new RemoteViews(context.getPackageName(), R.layout.call_notification_missed);
        if (callerName != null) {
            remoteViews.setTextViewText(R.id.callerName, callerName);
        }else{
            remoteViews.setViewVisibility(R.id.callerName, View.GONE);
        }

        remoteViews.setTextViewText(R.id.callerNum, phoneNumber);


        Notification notification = new NotificationCompat.Builder(context, channelId)
                .setSmallIcon(R.drawable.missed)
                .setCustomContentView(remoteViews)
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .build();

        notificationManager.notify(1, notification);


    }
    String phoneNumber="";
    String callerName="";
    long callDate;
    private boolean wasMissedCall(Context context) {
        if (ContextCompat.checkSelfPermission(context, Manifest.permission.READ_CALL_LOG) != PackageManager.PERMISSION_GRANTED) {
            // Permission is not granted
            return false;
        }

        Cursor cursor = null;
        try {
            String[] projection = new String[]{
                    CallLog.Calls.TYPE,
                    CallLog.Calls.NEW,
                    CallLog.Calls.NUMBER,
                    CallLog.Calls.CACHED_NAME,
                    CallLog.Calls.DATE  // Indicates whether the user has acknowledged the call or not
            };
            String selection = CallLog.Calls.TYPE + " = ? AND " + CallLog.Calls.NEW + " = ?";
            String[] selectionArgs = new String[]{Integer.toString(CallLog.Calls.MISSED_TYPE), "1"};
            cursor = context.getContentResolver().query(CallLog.Calls.CONTENT_URI, projection, selection, selectionArgs, CallLog.Calls.DATE + " DESC");

            int number = cursor.getColumnIndex(CallLog.Calls.NUMBER);
            int name = cursor.getColumnIndex(CallLog.Calls.CACHED_NAME); // Caller's name (might not always be available)
            int date = cursor.getColumnIndex(CallLog.Calls.DATE);
            int count = cursor.getCount(); //

            if (cursor != null && cursor.moveToFirst()) {
                // There is at least one missed call that hasn't been acknowledged by the user
                 phoneNumber = cursor.getString(number);
                 callerName = cursor.getString(name);
                 callDate = cursor.getLong(date);
                return true;
            }
        } catch (SecurityException e) {
            // SecurityException can occur if the permission was revoked and the app didn't handle it properly
            e.printStackTrace();
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
        return false;
    }
}