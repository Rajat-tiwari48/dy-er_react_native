package com.dylr.app.CallingScreen.broadcast;



import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import androidx.core.app.NotificationCompat;
import com.dylr.app.R;


public class ReceiverBlockOutgoingCall extends BroadcastReceiver {

    static private String TAG = ReceiverBlockOutgoingCall.class.getSimpleName();
    Context _context;
    private final String CHANNEL_ID = "ReceiverCHannel";

    @Override
    public void onReceive(Context context, Intent intent) {
        _context = context;
//        Log.e(TAG, "inside boradcast");

//        String action = intent.getAction();
//        String outgoingNumber = intent.getStringExtra(Intent.EXTRA_PHONE_NUMBER);
//        Log.e(TAG, "Outgoing numbercomming: " + outgoingNumber);
//        ArrayList<String> numbers = new ArrayList<>();
//        numbers.add("8950177852");



                // Implement your method to show a custom lock screen

//                if (numbers.contains(outgoingNumber)) {
//                    Log.e(TAG, "Found outgoing number: " + outgoingNumber);
//
//                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
//
//                        try {
//                            TelecomManager telecomManager = (TelecomManager) context.getSystemService(Context.TELECOM_SERVICE);
//                            if (telecomManager != null) {
//
//                                if (ActivityCompat.checkSelfPermission(context, android.Manifest.permission.ANSWER_PHONE_CALLS) != PackageManager.PERMISSION_GRANTED) {
//                                    // TODO: Consider calling
//                                    //    ActivityCompat#requestPermissions
//                                    // here to request the missing permissions, and then overriding
//                                    //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
//                                    //                                          int[] grantResults)
//                                    // to handle the case where the user grants the permission. See the documentation
//                                    // for ActivityCompat#requestPermissions for more details.
//                                    Log.e("permisson not grsnted", "not");
//                                    return;
//                                }
//                                Log.e("permisson not grsnted", "yes");
//
//                                telecomManager.endCall();
//                                createNotificationChannel();
//                                Log.e("show", "lockscreen");
//
//                            }
//                        } catch(Exception e){
//                            Log.e("exc", "ex", e);
//                        }
//
//
//                    }
//                }

    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            CharSequence name = "BlockNotificationChannel";
            String description = "Block Notification";
            int importance = NotificationManager.IMPORTANCE_DEFAULT;
            NotificationChannel channel = new NotificationChannel(CHANNEL_ID, name, importance);
            channel.setDescription(description);
            NotificationManager notificationManager = _context.getSystemService(NotificationManager.class);
            notificationManager.createNotificationChannel(channel);
            callNotification();
        }
    }

    public void callNotification() {
        NotificationManager notificationManager =
                (NotificationManager)_context.getSystemService(Context.NOTIFICATION_SERVICE);
        Notification notification = new NotificationCompat.Builder(_context, CHANNEL_ID)
                .setContentTitle("Block Number")
                .setContentText("This number is blocked by Drunkmates App")
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setDefaults(Notification.DEFAULT_SOUND | Notification.DEFAULT_VIBRATE)
                .setSmallIcon(R.mipmap.ic_launcher)
                .build();
        notificationManager.notify(1223,notification);
    }

}