package com.dylr.app.CallingScreen;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.content.Intent;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.util.Log;

import androidx.core.app.NotificationCompat;

import com.facebook.react.bridge.ReadableArray;
import com.dylr.app.CallingScreen.broadcast.ReceiverBlockOutgoingCall;
import com.dylr.app.R;

public class AppForgroundService extends Service {


    public static ReadableArray contact = null;
    public static long start_time;
    public static long end_time;
    public static boolean drunk_Mood;


    private static final String CHANNEL_ID = "ForegroundServiceChannel";
    private static final int NOTIFICATION_ID = 1;

    private final long INTERVAL = 1000; // Check every second

    ReceiverBlockOutgoingCall receiver;

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        final Handler handler = new Handler();


        Notification notification = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setContentTitle("Foreground Service")
                .setContentText("This service is running in foreground...")
                .setSmallIcon(R.mipmap.ic_launcher)
                .build();

        startForeground(NOTIFICATION_ID, notification);

        Runnable runnableCode = new Runnable() {
            @Override
            public void run() {

                Log.e("inside","handler");
                // Check the foreground app and show lock screen if necessary
                handler.postDelayed(this, INTERVAL);
            }
        };
        handler.post(runnableCode);
        return START_STICKY;
    }


    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
//        receiver = new ReceiverBlockOutgoingCall();
//        IntentFilter filter = new IntentFilter();
//        filter.addAction(Intent.ACTION_NEW_OUTGOING_CALL);
//        filter.addAction(TelephonyManager.ACTION_PHONE_STATE_CHANGED);
//        registerReceiver(receiver,filter);


    }

    @Override
    public void onDestroy() {
        if (receiver != null) {
            unregisterReceiver(receiver);
            receiver = null;
        }
        super.onDestroy();
    }
    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            CharSequence name = "Foreground Service Channel";
            String description = "Channel for Foreground Service";
            int importance = NotificationManager.IMPORTANCE_DEFAULT;
            NotificationChannel channel = new NotificationChannel(CHANNEL_ID, name, importance);
            channel.setDescription(description);
            NotificationManager notificationManager = getSystemService(NotificationManager.class);
            notificationManager.createNotificationChannel(channel);
        }
    }


    private String getCurrentForegroundApp() {
        // Use UsageStatsManager to determine the current foreground app
        // This method needs to be implemented
        return null;
    }




    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}

