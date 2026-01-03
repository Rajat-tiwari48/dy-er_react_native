package com.dylr.app.CallingScreen;

import android.annotation.SuppressLint;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Person;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.IBinder;
import android.util.Log;
import android.view.View;
import android.widget.RemoteViews;

import androidx.annotation.RequiresApi;
import androidx.core.app.NotificationCompat;

import com.dylr.app.CallingScreen.broadcast.CallControlReceiver;
import com.dylr.app.CallingScreen.broadcast.HangUpCallReceiver;
import com.dylr.app.R;

import java.util.Objects;

public class CallingForgroundService extends Service {

    String state = "", phone_number = "", contact_name = "", action = "";
    private static final int NOTIFICATION_ID = 1111; // You can use any integer value
    private static final String CHANNEL_ID = "INCOMING_CALL_CHANNEL";

    @RequiresApi(api = Build.VERSION_CODES.O)
    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        // Start your call handling here

        if (intent != null) {
            state = intent.getStringExtra("state");
            phone_number = intent.getStringExtra("phone_number");
            contact_name = intent.getStringExtra("contact_name");
            Log.e("onStartCommand: ","state   "+state );
        }

        createNotificationChannel();


        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);



        // notificationManager.notify(NOTIFICATION_ID, getMyActivityNotification("Call in progress..."));

        return START_NOT_STICKY;
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @RequiresApi(api = Build.VERSION_CODES.O)
    private Notification getMyActivityNotification(String text) {
        Intent notificationIntent = new Intent(this, CallActivity.class);
        notificationIntent.putExtra("phone_number", phone_number);
        notificationIntent.putExtra("state", "-1");
        notificationIntent.putExtra("action", "donothing");
        notificationIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        notificationIntent.putExtra("contact_name", Objects.requireNonNullElse(contact_name, phone_number));

        PendingIntent pendingIntent = PendingIntent.getActivity(this, 0, notificationIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Intent acceptIntent = new Intent(this, CallActivity.class);
        acceptIntent.putExtra("phone_number", phone_number);
        acceptIntent.putExtra("action", "accept");
        acceptIntent.putExtra("state", "-1");
        acceptIntent.putExtra("contact_name", Objects.requireNonNullElse(contact_name, phone_number));

        acceptIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);

// Intent for Reject Action
        Intent rejectIntent = new Intent(this, CallActivity.class);
        rejectIntent.putExtra("phone_number", phone_number);
        rejectIntent.putExtra("action", "reject");
        rejectIntent .putExtra("state", "-1");
        rejectIntent.putExtra("contact_name", Objects.requireNonNullElse(contact_name, phone_number));
        rejectIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);

// PendingIntents for Accept and Reject
        PendingIntent acceptPendingIntent = PendingIntent.getActivity(this, 1, acceptIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        PendingIntent rejectPendingIntent = PendingIntent.getActivity(this, 2, rejectIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

// Notification with Actions
        String name = Objects.requireNonNullElse(contact_name, phone_number);

        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.S) {
            Person incomingCaller = new Person.Builder()
                    .setName(name)
                    .setImportant(true)
                    .build();

            NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

            Notification notification =  new Notification.Builder(this, CHANNEL_ID)
                    .setContentIntent(pendingIntent)
                    .setSmallIcon(R.drawable.phone) // Replace with your call icon
                    .setStyle(Notification.CallStyle.forIncomingCall(incomingCaller, rejectPendingIntent, acceptPendingIntent))
                    .setCategory(Notification.CATEGORY_CALL)
                    .setAutoCancel(true)
                    .setFullScreenIntent(pendingIntent, true)
                    .setPriority(Notification.PRIORITY_HIGH)
                    .setOngoing(true)
                    .build();

//
            return notification;
        }

// For older Android versions, add custom buttons for Accept and Reject
        return new NotificationCompat.Builder(this, CHANNEL_ID)
                .setContentIntent(pendingIntent)
                .setSmallIcon(R.drawable.phone)
                .setPriority(NotificationCompat.PRIORITY_MAX)

                .setCategory(NotificationCompat.CATEGORY_CALL)
                .setAutoCancel(false)
                .setOngoing(true)
                .build();

    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel serviceChannel = new NotificationChannel(
                    CHANNEL_ID,
                    "Foreground Service Channel",
                    NotificationManager.IMPORTANCE_LOW
            );
            serviceChannel.setDescription("Channel for incoming call notifications");
            serviceChannel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            NotificationManager manager = getSystemService(NotificationManager.class);
            manager.createNotificationChannel(serviceChannel);
        }
    }

    @SuppressLint("MutableImplicitPendingIntent")
    @RequiresApi(api = Build.VERSION_CODES.O)
    private RemoteViews getIncomingCallNotificationView() {
        final RemoteViews incomingCallNotificationView = new RemoteViews(getPackageName(), R.layout.call_notification_ans);
        if (contact_name != null) {
            incomingCallNotificationView.setTextViewText(R.id.callerName, contact_name);
        } else {
            incomingCallNotificationView.setViewVisibility(R.id.callerName, View.GONE);
        }
        incomingCallNotificationView.setTextViewText(R.id.callerNum, phone_number);

        Intent intent = new Intent(this, HangUpCallReceiver.class);
        PendingIntent pendingIntent = PendingIntent.getBroadcast(this, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Intent muteIntent = new Intent(this, CallControlReceiver.class);
        muteIntent.setAction("ACTION_MUTE_CALL");
        PendingIntent mutePendingIntent = PendingIntent.getBroadcast(this, 1, muteIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Intent speakerIntent = new Intent(this, CallControlReceiver.class);
        speakerIntent.setAction("ACTION_LOUD_SPEAKER");
        PendingIntent speakerPendingIntent = PendingIntent.getBroadcast(this, 2, speakerIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        incomingCallNotificationView.setOnClickPendingIntent(R.id.callEnd, pendingIntent);
        incomingCallNotificationView.setOnClickPendingIntent(R.id.LvSpeakeer, speakerPendingIntent);
        incomingCallNotificationView.setOnClickPendingIntent(R.id.LvMute, mutePendingIntent);

        return incomingCallNotificationView;
    }
}
