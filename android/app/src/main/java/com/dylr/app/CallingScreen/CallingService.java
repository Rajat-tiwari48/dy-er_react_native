//package com.telephone.CallingScreen;
//
//import android.Manifest;
//import android.app.ActivityManager;
//import android.app.KeyguardManager;
//import android.app.Notification;
//import android.app.NotificationChannel;
//import android.app.NotificationManager;
//import android.app.PendingIntent;
//import android.app.Person;
//import android.content.Context;
//import android.content.Intent;
//import android.content.SharedPreferences;
//import android.content.pm.PackageManager;
//import android.database.Cursor;
//import android.os.Build;
//import android.os.Bundle;
//import android.provider.ContactsContract;
//import android.telecom.Call;
//import android.telecom.InCallService;
//import android.telecom.TelecomManager;
//import android.telephony.TelephonyManager;
//import android.util.Log;
//
//import androidx.annotation.RequiresApi;
//import androidx.core.app.ActivityCompat;
//import androidx.core.app.NotificationCompat;
//import androidx.localbroadcastmanager.content.LocalBroadcastManager;
//
//import com.telephone.R;
//
//import java.util.ArrayList;
//import java.util.List;
//import java.util.Objects;
//
//@RequiresApi(api = Build.VERSION_CODES.M)
//public class CallingService extends InCallService {
//
//    private static final String PREFERENCES_NAME = "com.telephone.PREFERENCE_FILE_KEY";
//    public static final String BROADCAST_ACTION_FINISH_ACTIVITY = "com.telephone.FINISH_ACTIVITY";
//    public static final String BROADCAST_ACTION_NEW_CALL = "com.telephone.NEW_CALL";
//    public static final int NOTIFICATION_ID = 1001;
//
//    public static CallingService currentInstance = null;
//    public static  final List<Call> activeCalls = new ArrayList<>();
//
//    private static final String UNSAVED_BLOCK = "UNSAVED_BLOCK";
//
//    @Override
//    public void onCreate() {
//        super.onCreate();
//        currentInstance = this;
//    }
//
//    @Override
//    public void onDestroy() {
//        super.onDestroy();
//        currentInstance = null;
//        activeCalls.clear();
//    }
//
//    @Override
//    public void onCallAdded(Call call) {
//        activeCalls.add(call);
//        handleCall(call);
//        super.onCallAdded(call);
//    }
//
//    @Override
//    public void onCallRemoved(Call call) {
//        activeCalls.remove(call);
//        handleCallRemoved(call);
//        super.onCallRemoved(call);
//    }
//
//    private void handleCall(Call call) {
//        Call.Details details = call.getDetails();
//
//        if (details != null) {
//            String phoneNumber = details.getHandle().getSchemeSpecificPart();
//            String contactName = null;
//            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.R) {
//                contactName = details.getContactDisplayName();
//            }
//            int callDirection = 0;
//            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.Q) {
//                callDirection = details.getCallDirection();
//            }
//            boolean isIncoming = callDirection == Call.Details.DIRECTION_INCOMING;
//
//            Intent callIntent = new Intent(this, CallActivity.class);
//            callIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
//            callIntent.putExtra("phone_number", phoneNumber);
//            callIntent.putExtra("contact_name", contactName);
//            callIntent.putExtra("is_incoming", isIncoming);
//
//            if (isIncoming) {
//                if (isUnsavedNumberBlocked(phoneNumber)) {
//                    endCall(call);
//                    return;
//                }
//                if (activeCalls.size() > 1) {
//                    sendNewCallBroadcast(phoneNumber, contactName);
//                } else {
//                    boolean locked = isDeviceLocked();
//                    if (locked || !isAppInForeground()) {
//                        showIncomingCallNotification(phoneNumber, contactName);
//                    } else {
//                        startActivity(callIntent);
//                    }
//                }
//            } else {
//                startActivity(callIntent);
//            }
//        }
//    }
//
//    private void handleCallRemoved(Call call) {
//        if (activeCalls.isEmpty()) {
//            clearNotification();
//        }
//    }
//
//    private boolean isUnsavedNumberBlocked(String phoneNumber) {
//        SharedPreferences sharedPreferences = getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE);
//        boolean blockUnsaved = sharedPreferences.getBoolean(UNSAVED_BLOCK, false);
//
//        if (blockUnsaved) {
//            return !isContactExists(this, phoneNumber);
//        }
//        return false;
//    }
//
//    private boolean isContactExists(Context context, String phoneNumber) {
//        try (Cursor cursor = context.getContentResolver().query(
//                ContactsContract.CommonDataKinds.Phone.CONTENT_URI,
//                new String[]{ContactsContract.CommonDataKinds.Phone.NUMBER},
//                ContactsContract.CommonDataKinds.Phone.NUMBER + " = ?",
//                new String[]{phoneNumber},
//                null
//        )) {
//            return cursor != null && cursor.moveToFirst();
//        }
//    }
//
//    private void showIncomingCallNotification(String phoneNumber, String contactName) {
//        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
//        String channelId = "call_notification_channel";
//        String channelName = "Call Notifications";
//
//        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
//            NotificationChannel channel = new NotificationChannel(
//                    channelId,
//                    channelName,
//                    NotificationManager.IMPORTANCE_HIGH
//            );
//            channel.setDescription("Notifications for incoming calls");
//            channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
//            notificationManager.createNotificationChannel(channel);
//        }
//
//        Intent intent = new Intent(this, CallActivity.class);
//        intent.putExtra("phone_number", phoneNumber);
//        intent.putExtra("contact_name", contactName);
//        PendingIntent pendingIntent = PendingIntent.getActivity(
//                this,
//                0,
//                intent,
//                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
//        );
//
//        Notification notification = new NotificationCompat.Builder(this, channelId)
//                .setSmallIcon(R.drawable.phone)
//                .setContentTitle("Incoming Call")
//                .setContentText(contactName != null ? contactName : phoneNumber)
//                .setContentIntent(pendingIntent)
//                .setAutoCancel(true)
//                .setPriority(NotificationCompat.PRIORITY_HIGH)
//                .build();
//
//        notificationManager.notify(NOTIFICATION_ID, notification);
//    }
//
//    private void clearNotification() {
//        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
//        if (notificationManager != null) {
//            notificationManager.cancel(NOTIFICATION_ID);
//        }
//    }
//
//    private void sendNewCallBroadcast(String phoneNumber, String contactName) {
//        Intent intent = new Intent(BROADCAST_ACTION_NEW_CALL);
//        intent.putExtra("phone_number", phoneNumber);
//        intent.putExtra("contact_name", contactName);
//        LocalBroadcastManager.getInstance(this).sendBroadcast(intent);
//    }
//
//    private void endCall(Call call) {
//        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
//            call.disconnect();
//        } else {
//            try {
//                TelephonyManager telephonyManager = (TelephonyManager) getSystemService(Context.TELEPHONY_SERVICE);
//                if (telephonyManager != null) {
//                    Class<?> telephonyClass = Class.forName(telephonyManager.getClass().getName());
//                    java.lang.reflect.Method getITelephony = telephonyClass.getDeclaredMethod("getITelephony");
//                    getITelephony.setAccessible(true);
//                    Object iTelephony = getITelephony.invoke(telephonyManager);
//
//                    Class<?> iTelephonyClass = Class.forName(iTelephony.getClass().getName());
//                    java.lang.reflect.Method endCallMethod = iTelephonyClass.getDeclaredMethod("endCall");
//                    endCallMethod.invoke(iTelephony);
//                }
//            } catch (Exception e) {
//                e.printStackTrace();
//            }
//        }
//    }
//
//    private boolean isDeviceLocked() {
//        KeyguardManager keyguardManager = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
//        return keyguardManager.isKeyguardLocked();
//    }
//
//    private boolean isAppInForeground() {
//        ActivityManager activityManager = (ActivityManager) getSystemService(Context.ACTIVITY_SERVICE);
//        List<ActivityManager.RunningAppProcessInfo> appProcesses = activityManager.getRunningAppProcesses();
//        if (appProcesses == null) {
//            return false;
//        }
//        final String packageName = getPackageName();
//        for (ActivityManager.RunningAppProcessInfo appProcess : appProcesses) {
//            if (appProcess.importance == ActivityManager.RunningAppProcessInfo.IMPORTANCE_FOREGROUND && appProcess.processName.equals(packageName)) {
//                return true;
//            }
//        }
//        return false;
//    }
//}


package com.dylr.app.CallingScreen;


import static com.dylr.app.CallingScreen.CallActivity.getName;

import android.Manifest;
import android.app.ActivityManager;
import android.app.KeyguardManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Person;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.ContactsContract;
import android.telecom.Call;
import android.telecom.CallAudioState;
import android.telecom.CallEndpoint;
import android.telecom.InCallService;
import android.telecom.PhoneAccountHandle;
import android.telecom.TelecomManager;
import android.telephony.SubscriptionInfo;
import android.telephony.SubscriptionManager;
import android.telephony.TelephonyManager;
import android.text.TextUtils;
import android.util.Log;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.RequiresApi;
import androidx.core.app.ActivityCompat;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.localbroadcastmanager.content.LocalBroadcastManager;

import com.dylr.app.MainActivity;
import com.dylr.app.Modules.CallObj;
import com.dylr.app.Utils.ActivityHelper;
import com.dylr.app.R;

import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

// This is needed in order to allow choosing <my app> as default Phone app

public class CallingService extends InCallService {
    private static final String PREFERENCES_NAME = "com.telephone.PREFERENCE_FILE_KEY";
    public static final String BROADCAST_ACTION_NEW_CALL = "com.telephone.NEW_CALL";
    private static final String CHANNEL_ID = "missed_call_channel";
    private static final String CHANNEL_ID_INCOMING = "INCOMING_CALL_CHANNEL";
    public static final String AUDIO_STATE_ACTION = "com.example.CALL_AUDIO_STATE";
    public static final String EXTRA_MUTE_STATE = "MUTE_STATE";
    public static final String EXTRA_SPEAKER_STATE = "SPEAKER_STATE";
    public static final String EXTRA_HOLD_STATE = "EXTRA_HOLD_STATE";

    public static final String EXTRA_HOLD_TYPE = "EXTRA_HOLD_TYPE";
    private static final String CHANNEL_ID_ONGOING = "ONGOING_CALL_CHANNEL";

    public static final String BROADCAST_ACTION_FINISH_ACTIVITY = "com.telephone.FINISH_ACTIVITY";
    public static final String ACTION_CALL_REMOVED = "com.telephone.CALL_REMOVED";

    public static Call callObj;
    private static final int INCOMING_CALL_HANG_UP_REQUEST_ID = 1100;
    private IncomingCallNotificationBuilder incomingCallNotificationBuilder;
    public static final List<CallObj> activeCalls = new ArrayList<>();
    public static CallingService currentInstance = null;
    public static final int INCOMING_CALL_REQUEST_ID = 11;
    public static final int ANSWER_CALL_REQUEST_ID = 22;
    String isUnsaved = "";

    private static final String UNSAVED_BLOCK = "UNSAVED_BLOCK";

    public String getUnsavedBlock(Context context) {
        String data = "";
        SharedPreferences sharedPreferences = context.getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE);
        data = sharedPreferences.getString(UNSAVED_BLOCK, "false");
        return data;

    }


    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID,
                    "Missed Call Notifications",
                    NotificationManager.IMPORTANCE_DEFAULT
            );
            channel.setDescription("Notifications for missed calls");
            NotificationManager manager = getSystemService(NotificationManager.class);
            manager.createNotificationChannel(channel);
        }
    }


    @Override
    public void onCreate() {
        super.onCreate();
        currentInstance = this;
        createNotificationChannel();
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        currentInstance = null;
    }

    private void showMissedCallNotifications(String phoneNumber) {

        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        notificationManager.cancelAll(); // Remove all existing notifications including system's

        // Intent to open your activity when the notification is clicked
        Intent intent = new Intent(this, MainActivity.class);
        intent.putExtra("phone_number", phoneNumber); // Pass phone number to the activity

        // Create a PendingIntent
        PendingIntent pendingIntent = PendingIntent.getActivity(
                this,
                0,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );


        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)

                .setSmallIcon(android.R.drawable.sym_call_missed)
                .setContentTitle("Missed Call")
                .setContentText("You have a missed call from Dialler app: " + phoneNumber)
                .setCategory(NotificationCompat.CATEGORY_MISSED_CALL)
                .setPriority(NotificationCompat.PRIORITY_HIGH) // Override system notification
                .setContentIntent(pendingIntent) // Set the PendingIntent for the notification click action
                .setAutoCancel(true);

        notificationManager.notify(1111, builder.build());

        stopSelf();
    }


    String phoneNumber = "", contactName = "", callDirectionS = "";

    public void merge() {

    }

    private boolean isContactExists(Context context, String phoneNumber) {
        try (Cursor cursor = context.getContentResolver().query(
                ContactsContract.CommonDataKinds.Phone.CONTENT_URI,
                new String[]{ContactsContract.CommonDataKinds.Phone.NUMBER},
                ContactsContract.CommonDataKinds.Phone.NUMBER + " = ?",
                new String[]{phoneNumber},
                null
        )) {

            if (cursor != null && cursor.moveToFirst()) {
                return true;
            }
        }
        return false;
    }


    private void sendNewCallBroadcast(String phoneNumber, String contactName, String action) {
        Log.e("sendNewCallBroadcast action ", action);
        Intent intent = new Intent(action);
        intent.putExtra("phone_number", phoneNumber);
        intent.putExtra("contact_name", contactName);
        LocalBroadcastManager.getInstance(this).sendBroadcast(intent);
    }


    private void sendAudioBroadcast(boolean isMuted, boolean isOnSpeaker, boolean isHold, int type, boolean outgoing, String phoneNumber) {

        Log.e("sendAudioBroadcast", "sendAudioBroadcast");

        // Send broadcast to Activity
        Intent intent = new Intent(AUDIO_STATE_ACTION);
        intent.putExtra(EXTRA_MUTE_STATE, isMuted);
        intent.putExtra(EXTRA_SPEAKER_STATE, isOnSpeaker);
        intent.putExtra(EXTRA_HOLD_STATE, isHold);
        intent.putExtra(EXTRA_HOLD_STATE, isHold);
        intent.putExtra(EXTRA_HOLD_TYPE, type);
        intent.putExtra("outgoing", outgoing);

        intent.putExtra("phonenumber", phoneNumber);


        LocalBroadcastManager.getInstance(this).sendBroadcast(intent);
    }


    @Override
    public void onCallAudioStateChanged(CallAudioState audioState) {


        boolean isMuted = audioState.isMuted();


        boolean isOnSpeaker = (audioState.getRoute() == CallAudioState.ROUTE_SPEAKER);


        Log.e("CALL_AUDIO", "Mute: " + isMuted + ", Speaker: " + isOnSpeaker);

        // Send broadcast to Activity


        sendAudioBroadcast(isMuted, isOnSpeaker, false, 1, false, "");


        super.onCallAudioStateChanged(audioState);
    }


    @Override
    public void onCallEndpointChanged(@NonNull CallEndpoint callEndpoint) {
        super.onCallEndpointChanged(callEndpoint);
        Log.e("onCallEndpointChanged: ", "ddddd");
    }

    @Override
    public void onMuteStateChanged(boolean isMuted) {
        super.onMuteStateChanged(isMuted);
//        Log.e("onMuteStateChanged: ", "ppppppp");
    }

    private static final String TAG = "CallingService";
    private boolean wasRinging = false;
    private String incomingNumber = null;


    private String getSimSlotInfo(Context context, PhoneAccountHandle phoneAccountHandle) {
        SubscriptionManager subscriptionManager = (SubscriptionManager) context.getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE);
        if (subscriptionManager != null) {
            if (ActivityCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
                // TODO: Consider calling
                //    ActivityCompat#requestPermissions
                // here to request the missing permissions, and then overriding
                //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
                //                                          int[] grantResults)
                // to handle the case where the user grants the permission. See the documentation
                // for ActivityCompat#requestPermissions for more details.
                return "";
            }
            List<SubscriptionInfo> subscriptionInfoList = subscriptionManager.getActiveSubscriptionInfoList();
            if (subscriptionInfoList != null) {
                for (SubscriptionInfo info : subscriptionInfoList) {
                    String subscriptionId = String.valueOf(info.getSubscriptionId());
                    // Match SubscriptionId with PhoneAccountHandle ID to get the correct SIM slot
                    if (phoneAccountHandle.getId().contains(subscriptionId)) {
                        // Return SIM 1 or SIM 2 based on the subscription
                        if (info.getSimSlotIndex() == 0) {
                            return "SIM 1"; // SIM 1 (Slot 0)
                        } else if (info.getSimSlotIndex() == 1) {
                            return "SIM 2"; // SIM 2 (Slot 1)
                        }
                    }
                }
            }
        }
        return "Unknown SIM"; // If the SIM slot cannot be identified
    }


    @RequiresApi(api = Build.VERSION_CODES.R)

    @Override
    public void onCallAdded(Call call) {

        Log.e("call added", "DDED");
        callObj = call;


        String simSlot = "";

        PhoneAccountHandle phoneAccountHandle = call.getDetails().getAccountHandle();
        if (phoneAccountHandle != null) {
            simSlot = getSimSlotInfo(this, phoneAccountHandle);
            Log.d(TAG, "Incoming call on SIM Slot: " + simSlot);

            Toast.makeText(getApplicationContext(), simSlot, Toast.LENGTH_LONG).show();
        }

        if (call.getDetails() != null) {
            incomingNumber = call.getDetails().getHandle().getSchemeSpecificPart();
            Log.e(TAG, "Incoming number: " + incomingNumber);
        }


        if (call.getState() == Call.STATE_RINGING) {
            wasRinging = true;
        }

        call.registerCallback(new Call.Callback() {
            @Override
            public void onStateChanged(Call call, int state) {


                boolean outgoing = false;


                if (call.getDetails().getCallDirection() == Call.Details.DIRECTION_OUTGOING)

                    outgoing = true;

                Log.e("call_State from service", call.getDetails().getContactDisplayName() + "," + state);
                if (state == Call.STATE_HOLDING) {


                    sendAudioBroadcast(false, false, true, 2, false, "");
                } else if (state == Call.STATE_ACTIVE) {


                    NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                    if (notificationManager != null) {
                        if (notificationManager != null) {
                            notificationManager.cancel(2);
                        }
                    }
                    notificationManager.notify(2, getMyActivityNotification(call.getDetails().getContactDisplayName(), call.getDetails().getHandle().getSchemeSpecificPart()));


                    sendAudioBroadcast(false, false, false, 2, outgoing, call.getDetails().getHandle().getSchemeSpecificPart());
                    wasRinging = false;
                } else if (state == Call.STATE_DISCONNECTED || state == Call.STATE_DISCONNECTING) {
                    if (wasRinging) {
                        Log.e(TAG, "Missed call detected from: " + incomingNumber);
                        if (call.getDetails().getContactDisplayName() == null || call.getDetails().getContactDisplayName().equals(""))
                            showMissedCallNotifications(call.getDetails().getHandle().getSchemeSpecificPart());
                        else
                            showMissedCallNotifications(call.getDetails().getContactDisplayName());


                    }
                    wasRinging = false;
                }
                super.onStateChanged(call, state);
            }
        });


        Log.e("is confrence", isConferenceCall(call) + "");


        Call.Details details = call.getDetails();


        int properties = call.getDetails().getCallProperties();

        // Check if the PROPERTY_CONFERENCE flag is set
        boolean isConference = (properties & Call.Details.PROPERTY_CONFERENCE) != 0;


        Log.e("call properties", "det_" + call.getDetails().toString());
        if (call.getParent() != null) {
            Call parentCall = call.getParent(); // Get the parent (conference) call

            // Retrieve the list of calls in the conference
            List<Call> childCalls = parentCall.getChildren();

            // Log or process the child calls
            for (Call childCall : childCalls) {
                String phoneNumber = childCall.getDetails().getHandle().getSchemeSpecificPart();
                Log.e("ConferenceCall", "Child Call: " + phoneNumber);
            }
        } else if (isConference) {
            Log.e("CallType", "This is a conference call.");
        } else {


            // If the call is not part of a conference, handle it as a regular call
//            String phoneNumber = call.getDetails().getHandle().getSchemeSpecificPart();
            Log.e("RegularCall", "New Active Call: ");
        }

        if (details != null) {


//            Log.e("CallingService", details);
            int callDirection = 0;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                callDirection = details.getCallDirection();
            }
            isUnsaved = getUnsavedBlock(this);

            if (callDirection == Call.Details.DIRECTION_INCOMING) {
                Log.e("CallingService", "Incoming call");
            } else if (callDirection == Call.Details.DIRECTION_OUTGOING) {
                // Outgoing call
                Log.e("CallingService", "Outgoing call");
            }

            contactName = details.getContactDisplayName();
            // Other call details, such as phone number and contact name
            Uri handle = details.getHandle();
            if (handle != null) {
                phoneNumber = handle.getSchemeSpecificPart();
                Log.e("CallType", phoneNumber);
                contactName = details.getContactDisplayName();


            } else {
                Log.e("CallingService", "Call handle is null. Cannot retrieve phone number.");
                phoneNumber = "Conference Call"; // Default or fallback value
                contactName = "Conference Call";
            }


            if ((details.getCallCapabilities() & Call.Details.CAPABILITY_MANAGE_CONFERENCE) != 0) {
                Log.e("CallType", "This call can manage a conference.");

                activeCalls.add(new CallObj(contactName, phoneNumber, simSlot, call));


                return;
            }


            if ((details.getCallCapabilities() & Call.Details.CAPABILITY_HOLD) != 0) {
                Log.e("CallType", "This call supports HOLD.");
            }

            if ((details.getCallCapabilities() & Call.Details.CAPABILITY_MUTE) != 0) {
                Log.e("CallType", "This call supports MUTE.");
            }


            Log.e("CallDetails", "Capabilities: " + details.getCallCapabilities() + "," + Call.Details.CAPABILITY_DISCONNECT_FROM_CONFERENCE);
            Log.e("CallDetails", "Properties: " + details.getCallProperties());


            if (isConferenceCall(call))
                return;
            Log.e("onCallAdded: ", details.getIntentExtras().toString());

            for (String key : details.getExtras().keySet()) {
                Log.e("myApplication", key + " is a key in the bundle");
            }
            callDirectionS = String.valueOf(callDirection);
            // Handle the call as needed, for example, start an activity
            Intent callIntent = new Intent(this, CallActivity.class);

            callIntent.addFlags(Intent.FLAG_ACTIVITY_REORDER_TO_FRONT | Intent.FLAG_ACTIVITY_NEW_TASK);

            callIntent.putExtra("phone_number", phoneNumber);
            callIntent.putExtra("state", callDirectionS);
            callIntent.putExtra("action", "incoming");
            callIntent.putExtra("type", "silent");
            if (contactName != null) {
                callIntent.putExtra("contact_name", contactName);
            }


//            Log.e("isUNsaved",isUnsaved);

            if (isUnsaved.equalsIgnoreCase("true")) {
                if (isContactExists(this, phoneNumber)) {
                    EndCall(this);
                } else {
//                    Toast.makeText(this, "Number is not saved in contacts: " + phoneNumber, Toast.LENGTH_SHORT).show();
                }
            }


            if (phoneNumber.equalsIgnoreCase("+9189507852")) {
                EndCall(this);

            } else {


                boolean locked = isDeviceLocked();
                boolean foreground = isAppInForeground();

                Log.e("activcallsize", activeCalls.size() + "");
                Log.e("phoneNumber phoneNumber", phoneNumber);
                if (activeCalls.size() > 0) {


                    boolean isAlreadyInList = false;
                    for (CallObj callObj : activeCalls) {
                        if (callObj.getPhoneNumber().equals(phoneNumber)) {
                            isAlreadyInList = true;
                            break;
                        }
                    }

                    if (!isAlreadyInList || !phoneNumber.equals("Unknown")) {
                        activeCalls.add(new CallObj(contactName, phoneNumber, simSlot, call));

                        if (callDirection == Call.Details.DIRECTION_OUTGOING) {
                            Toast.makeText(getApplicationContext(), "1 condition for outgoing", Toast.LENGTH_LONG).show();
                            ActivityHelper.bringActivityToFrontOrStart(this, callIntent);
                        } else {
                            sendNewCallBroadcast(phoneNumber, contactName, BROADCAST_ACTION_NEW_CALL);
                            NotificationMethod(contactName, phoneNumber);
                        }
                        Log.e("ActiveCalls", "Added new call: " + phoneNumber);
                    } else {
                        Log.e("ActiveCalls", "Call with this phone number already exists: " + phoneNumber);
                    }

                } else {

                    activeCalls.add(new CallObj(contactName, phoneNumber, simSlot, call));
                    if (callDirection == Call.Details.DIRECTION_OUTGOING) {
                        // Outgoing call
                        Log.e("CallingService", "Outgoing call");
                        Toast.makeText(getApplicationContext(), "2 condition for outgoing", Toast.LENGTH_LONG).show();

                        ActivityHelper.bringActivityToFrontOrStart(this, callIntent);
                        //this.startActivity(callIntent);
                    } else {

                        if (locked) {
                            // Most likely to show full-screen activity for the call
                            // Handle accordingly (e.g., prepare your app's UI if your app is managing the call)
                            Toast.makeText(this, "locked", Toast.LENGTH_SHORT).show();

                            Toast.makeText(getApplicationContext(), "3 condition for outgoing", Toast.LENGTH_LONG).show();

                            this.startActivity(callIntent);

                        } else if (foreground) {
                            // Your app is in the foreground; decide how you want to display the call
                            // Could be a notification or a custom full-screen UI
                            Toast.makeText(this, "forground", Toast.LENGTH_SHORT).show();
                            Toast.makeText(getApplicationContext(), "4 condition for outgoing", Toast.LENGTH_LONG).show();
//                            NotificationMethod(contactName, phoneNumber);

                            ActivityHelper.bringActivityToFrontOrStart(this, callIntent);

//                            this.startActivity(callIntent);

                        } else {
                            // Device is unlocked and your app is not in the foreground
                            // System will likely handle the call display, possibly as a notification
                            Toast.makeText(this, "in else", Toast.LENGTH_SHORT).show();
                            NotificationMethod(contactName, phoneNumber);
                            Toast.makeText(getApplicationContext(), "5 condition for outgoing", Toast.LENGTH_LONG).show();

//                            this.startActivity(callIntent);
                        }
                    }

//            if (!isAppInForeground(this)){
//                this.startActivity(callIntent);
//
//            }else {
//
//                 }
                }

            }
        }

        super.onCallAdded(call);
    }


    private boolean isConferenceCall(Call call) {
        // If the call has children, it's part of a conference
        return call.getChildren() != null && !call.getChildren().isEmpty();
    }

    private void EndCall(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            TelecomManager telecomManager = (TelecomManager) context.getSystemService(Context.TELECOM_SERVICE);
            if (telecomManager != null) {
                if (ActivityCompat.checkSelfPermission(context, Manifest.permission.ANSWER_PHONE_CALLS) != PackageManager.PERMISSION_GRANTED) {

                    return;
                }
                telecomManager.endCall();

                NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (notificationManager != null) {
                    if (notificationManager != null) {

                        notificationManager.cancel(2);
                    }
                }

            }
        } else {
            // For older versions before Android P
            // You may need to use reflection to end the call
            // Note: This approach may not work on all devices due to security restrictions
            try {
                TelephonyManager telephonyManager = (TelephonyManager) context.getSystemService(Context.TELEPHONY_SERVICE);
                if (telephonyManager != null) {
                    Class<?> telephonyClass = Class.forName(telephonyManager.getClass().getName());
                    Method getITelephony = telephonyClass.getDeclaredMethod("getITelephony");
                    getITelephony.setAccessible(true);
                    Object iTelephony = getITelephony.invoke(telephonyManager);

                    Class<?> iTelephonyClass = Class.forName(iTelephony.getClass().getName());
                    Method endCallMethod = iTelephonyClass.getDeclaredMethod("endCall");
                    endCallMethod.invoke(iTelephony);

                    NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                    if (notificationManager != null) {
                        if (notificationManager != null) {

                            notificationManager.cancel(2);
                        }
                    }

                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }

    }


    private Notification getMyActivityNotification(String name, String phone) {
//        Log.e("getMyActivityNotification:phone ",phone );
        name = getName(phone, "name");
        Intent notificationIntent = new Intent(this, CallActivity.class);
        notificationIntent.putExtra("phone_number", phone);
        notificationIntent.putExtra("state", "1");
        notificationIntent.putExtra("action", "nothing");
        notificationIntent.putExtra("type", "ongoing");

        notificationIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        notificationIntent.putExtra("contact_name", Objects.requireNonNullElse(name, phone));

        PendingIntent pendingIntent = PendingIntent.getActivity(this, 0, notificationIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Intent rejectIntent = new Intent(this, CallActivity.class);
        rejectIntent.putExtra("phone_number", phone);
        rejectIntent.putExtra("action", "reject");
        rejectIntent.putExtra("state", "-1");
        rejectIntent.putExtra("type", "");
        rejectIntent.putExtra("contact_name", Objects.requireNonNullElse(name, phone));
        rejectIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);

        PendingIntent rejectPendingIntent = PendingIntent.getActivity(this, 2, rejectIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        String names = "";

        if (!TextUtils.isEmpty(name)) {
            names = name.trim(); // Ensure no spaces-only name
        } else if (!TextUtils.isEmpty(name)) {
            names = phone; // Use phone number if name is empty
        } else {
            names = "Unknown Caller"; // Fallback in case both are empty
        }
        long connectTimeMillis = 0;
        for (CallObj call : CallingService.activeCalls) {
            if (call.getPhoneNumber().equalsIgnoreCase(phone)) {
                Call callobj = call.getAndroidCall();
                connectTimeMillis = callobj.getDetails().getConnectTimeMillis();
            }

        }


        long durationMillis = 0;


        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.S) {
            Person incomingCaller = new Person.Builder()
                    .setName(names)
                    .setImportant(true)
                    .build();

            return new Notification.Builder(this, CHANNEL_ID_ONGOING)
                    .setContentIntent(pendingIntent)
                    .setSmallIcon(R.drawable.phone) // Replace with your call icon
                    .setStyle(Notification.CallStyle.forOngoingCall(incomingCaller, rejectPendingIntent))
                    .setCategory(Notification.CATEGORY_CALL)
                    .setAutoCancel(false)
                    .setUsesChronometer(true)
                    .setWhen(connectTimeMillis)
                    .setPriority(Notification.PRIORITY_HIGH) // Show at top of notifications
                    .setVisibility(Notification.VISIBILITY_PUBLIC) // Show on lock screen
                    .setFullScreenIntent(pendingIntent, true) // This shows the call UI immediately
                    .setOngoing(true)

                    .build();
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

    @RequiresApi(api = Build.VERSION_CODES.O)
    public void NotificationOngoingMethod(String name, String number) {


        NotificationManager notificationManager = (NotificationManager) this.getSystemService(Context.NOTIFICATION_SERVICE);
        String channelId = CHANNEL_ID_ONGOING;
        String channelName = "Call Notifications";
        int notificationId = 1;

        // Create a NotificationChannel for API 26+
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel serviceChannel = new NotificationChannel(
                    channelId,
                    channelName,
                    NotificationManager.IMPORTANCE_HIGH // Importance should be HIGH for full-screen notifications
            );
            serviceChannel.setDescription("Channel for incoming call notifications");
            serviceChannel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            notificationManager.createNotificationChannel(serviceChannel);
        }

        // Accept call intent
        Intent acceptIntent = new Intent(this, CallActivity.class);
        acceptIntent.setAction("ACCEPT_CALL");
        acceptIntent.putExtra("phone_number", number);
        acceptIntent.putExtra("action", "accept");
        acceptIntent.putExtra("type", "incoming");
        acceptIntent.putExtra("state", "-1");
        acceptIntent.putExtra("contact_name", Objects.requireNonNullElse(name, number));

        PendingIntent acceptPendingIntent;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            acceptPendingIntent = PendingIntent.getActivity(this, 0, acceptIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
        } else {
            acceptPendingIntent = PendingIntent.getActivity(this, 0, acceptIntent, PendingIntent.FLAG_UPDATE_CURRENT);
        }

        // Decline call intent
        Intent declineIntent = new Intent(this, CallActivity.class);
        declineIntent.setAction("DECLINE_CALL");
        declineIntent.putExtra("phone_number", number);
        declineIntent.putExtra("action", "reject");
        declineIntent.putExtra("state", "-1");
        declineIntent.putExtra("type", "");
        declineIntent.putExtra("contact_name", Objects.requireNonNullElse(name, number));

        PendingIntent declinePendingIntent;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            declinePendingIntent = PendingIntent.getActivity(this, 0, declineIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
        } else {
            declinePendingIntent = PendingIntent.getActivity(this, 0, declineIntent, PendingIntent.FLAG_UPDATE_CURRENT);
        }

        // Default intent when tapping the notification
        Intent intent = new Intent(this, CallActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        intent.putExtra("phone_number", number);
        intent.putExtra("contact_name", Objects.requireNonNullElse(name, number));
        intent.putExtra("action", "nothing");
        intent.putExtra("type", "incoming");
        intent.putExtra("state", "-1");

        PendingIntent pendingIntent = PendingIntent.getActivity(this, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        String name2 = Objects.requireNonNullElse(name, number);

        // Building the notification
        Notification.Builder notificationBuilder = null;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            Person incomingCaller = new Person.Builder()
                    .setName(name2)
                    .setImportant(true)
                    .build();

            notificationBuilder = new Notification.Builder(this, channelId)
                    .setSmallIcon(R.drawable.phone) // Replace with your call icon
                    .setStyle(Notification.CallStyle.forIncomingCall(incomingCaller, declinePendingIntent, acceptPendingIntent))
                    .setCategory(NotificationCompat.CATEGORY_CALL)
                    .setAutoCancel(false)
                    .setFullScreenIntent(pendingIntent, true)
//                    .setFullScreenIntent(null, false)
                    .setOngoing(true); // Notification remains until the call is accepted/declined
        }

        // Ensure the notification builder is not null
        assert notificationBuilder != null;
        notificationManager.notify(notificationId, notificationBuilder.build());
    }

    @RequiresApi(api = Build.VERSION_CODES.O)
    public void NotificationMethod(String name, String number) {


        NotificationChannel serviceChannel = new NotificationChannel(
                CHANNEL_ID_INCOMING,
                "Foreground Service Channel",
                NotificationManager.IMPORTANCE_HIGH
        );
        serviceChannel.setDescription("Channel for incoming call notifications");
        serviceChannel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        NotificationManager manager = getSystemService(NotificationManager.class);
        manager.createNotificationChannel(serviceChannel);


        NotificationManager notificationManager = (NotificationManager) this.getSystemService(Context.NOTIFICATION_SERVICE);
        String channelId = CHANNEL_ID_INCOMING;
        String channelName = "Call Notifications";
        int notificationId = 2;


        // Accept call intent
        Intent acceptIntent = new Intent(this, CallActivity.class);
        acceptIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);

        acceptIntent.setAction("ACCEPT_CALL");
        acceptIntent.putExtra("phone_number", number);
        acceptIntent.putExtra("action", "accept");
        acceptIntent.putExtra("type", "incoming");
        acceptIntent.putExtra("state", "-1");
        acceptIntent.putExtra("contact_name", Objects.requireNonNullElse(name, number));

        PendingIntent acceptPendingIntent;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            acceptPendingIntent = PendingIntent.getActivity(this, 0, acceptIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
        } else {
            acceptPendingIntent = PendingIntent.getActivity(this, 0, acceptIntent, PendingIntent.FLAG_UPDATE_CURRENT);
        }

        // Decline call intent
        Intent declineIntent = new Intent(this, CallActivity.class);
        declineIntent.setAction("DECLINE_CALL");
        declineIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);

        declineIntent.putExtra("phone_number", number);
        declineIntent.putExtra("action", "reject");
        declineIntent.putExtra("state", "-1");
        declineIntent.putExtra("type", "");
        declineIntent.putExtra("contact_name", Objects.requireNonNullElse(name, number));

        PendingIntent declinePendingIntent;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            declinePendingIntent = PendingIntent.getActivity(this, 0, declineIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
        } else {
            declinePendingIntent = PendingIntent.getActivity(this, 0, declineIntent, PendingIntent.FLAG_UPDATE_CURRENT);
        }

        // Default intent when tapping the notification
        Intent intent = new Intent(this, CallActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        intent.putExtra("phone_number", number);
        intent.putExtra("contact_name", Objects.requireNonNullElse(name, number));
        intent.putExtra("action", "nothing");
        intent.putExtra("type", "incoming");
        intent.putExtra("state", "-1");

        PendingIntent pendingIntent = PendingIntent.getActivity(this, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        String name2 = Objects.requireNonNullElse(name, number);

        // Building the notification
        Notification.Builder notificationBuilder = null;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            Person incomingCaller = new Person.Builder()
                    .setName(name2)
                    .setImportant(true)
                    .build();


            notificationBuilder = new Notification.Builder(this, channelId)
                    .setSmallIcon(R.drawable.phone) // Replace with your call icon
                    .setStyle(Notification.CallStyle.forIncomingCall(incomingCaller, declinePendingIntent, acceptPendingIntent))
                    .setCategory(NotificationCompat.CATEGORY_CALL)
                    .setAutoCancel(false)
                    .setPriority(Notification.PRIORITY_MAX)
                    .setFullScreenIntent(pendingIntent, true)
//                    .setFullScreenIntent(null, false)
                    .setOngoing(true); // Notification remains until the call is accepted/declined
        } else {
            // Fallback for Android < 12 (S)
            notificationBuilder = new Notification.Builder(this, channelId)
                    .setSmallIcon(R.drawable.phone) // Replace with your call icon
                    .setContentTitle("Incoming Call")
                    .setContentText(name2)
                    .setPriority(Notification.PRIORITY_MAX)
                    .setCategory(Notification.CATEGORY_CALL)
                    .setAutoCancel(false)
                    .setFullScreenIntent(pendingIntent, true)
                    .setOngoing(true); // Ensure it remains until the call is answered
        }

        // Ensure the notification builder is not null
        assert notificationBuilder != null;
        notificationManager.notify(notificationId, notificationBuilder.build());
    }

    public static int findCallIndexByPhoneNumber(List<CallObj> callList, String phoneNumber) {
        for (int i = 0; i < callList.size(); i++) {
            if (callList.get(i).getPhoneNumber().equals(phoneNumber)) {
                return i; // Return the index when a match is found
            }
        }
        return -1; // Return -1 if not found
    }

    private boolean isAnyCallActiveOrOnHold() {
        List<Call> calls = getCalls(); // Ã¢Å“â€¦ getCalls() is available inside InCallService

        if (calls == null || calls.isEmpty()) {
            return false; // No active calls left
        }

        for (Call call : calls) {
            int state = call.getState();
            if (state == Call.STATE_ACTIVE || state == Call.STATE_HOLDING) {
                Log.e("Call Check", "Active or on-hold call found.");
                return true;
            }
        }
        return false;
    }


    @RequiresApi(api = Build.VERSION_CODES.S)
    @Override
    public void onCallRemoved(Call call) {


        if (call.getDetails() != null && call.getDetails().getHandle() != null) {

            String phone_num = call.getDetails().getHandle().getSchemeSpecificPart();
            Log.e("CallType", "oncallremoved_ " + phone_num);
            if (findCallIndexByPhoneNumber(activeCalls, phone_num) != -1) {
                Log.e("call removed form array", activeCalls.size() + "");
                activeCalls.remove(findCallIndexByPhoneNumber(activeCalls, phone_num));
            }
            Log.e("activcallsize", activeCalls.size() + "");


            Call.Details details = call.getDetails();

            if (details != null && activeCalls.size() == 0) {

                if (!isAnyCallActiveOrOnHold()) {
                    Log.e("Call Check", "No active or on-hold calls remaining. Finishing activity.");

                    Intent intent = new Intent(BROADCAST_ACTION_FINISH_ACTIVITY);
                    LocalBroadcastManager.getInstance(this).sendBroadcast(intent);
                    Log.e("state of call", String.valueOf(details));

                    NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                    if (notificationManager != null) {
                        if (notificationManager != null) {

                            notificationManager.cancel(2);
                        }
                    }
                } else {
                    Log.e("onCallRemoved: ", "call left in background");
                }


            } else {
                sendNewCallBroadcast(phone_num, "", ACTION_CALL_REMOVED);
            }
            if (wasRinging) {
                Log.e(TAG, "Missed call detected from: " + incomingNumber);
                // showMissedCallNotification(incomingNumber);
            }
            wasRinging = false;


        }


        if (activeCalls.size() == 1) {


            if (activeCalls.get(0).getAndroidCall().getState() == Call.STATE_RINGING) {

                NotificationMethod(activeCalls.get(0).getName(), activeCalls.get(0).getPhoneNumber());
            } else {
                NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (notificationManager != null) {
                    if (notificationManager != null) {
                        notificationManager.cancel(2);
                    }
                }
                notificationManager.notify(2, getMyActivityNotification(activeCalls.get(0).getName(), activeCalls.get(0).getPhoneNumber()));

            }
        }

        super.onCallRemoved(call);


    }

    public boolean isDeviceLocked() {
        KeyguardManager keyguardManager = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
        return keyguardManager.isKeyguardLocked();
    }

    public boolean isAppInForeground() {
        ActivityManager activityManager = (ActivityManager) getSystemService(Context.ACTIVITY_SERVICE);
        List<ActivityManager.RunningAppProcessInfo> appProcesses = activityManager.getRunningAppProcesses();
        if (appProcesses == null) {
            return false;
        }
        final String packageName = getPackageName();
        for (ActivityManager.RunningAppProcessInfo appProcess : appProcesses) {
            if (appProcess.importance == ActivityManager.RunningAppProcessInfo.IMPORTANCE_FOREGROUND && appProcess.processName.equals(packageName)) {
                return true;
            }
        }
        return false;
    }

//    @SuppressLint("MutableImplicitPendingIntent")
//    @RequiresApi(api = Build.VERSION_CODES.M)
//    private RemoteViews getIncomingCallNotificationView(){
//        final RemoteViews incomingCallNotificationView = new RemoteViews(getPackageName(), R.layout.call_notification_recv);
//
//        final Intent answerCallIntent = new Intent(this, CallActivity.class);
//        answerCallIntent.putExtra("phone_number", phoneNumber);
//        answerCallIntent.putExtra("state",callDirectionS);
//        answerCallIntent.putExtra("action","accept");
//        if (contactName != null) {
//            answerCallIntent.putExtra("contact_name", contactName);
//            incomingCallNotificationView.setTextViewText(R.id.callerName, contactName);
//
//        }else{
//            incomingCallNotificationView.setViewVisibility(R.id.callerName, View.GONE);
//        }
//        incomingCallNotificationView.setTextViewText(R.id.callerNum, phoneNumber);
//
//        Intent hangUpIntent = new Intent(this, CallActivity.class);
//        hangUpIntent.putExtra("phone_number", phoneNumber);
//        hangUpIntent.putExtra("state",callDirectionS);
//        hangUpIntent.putExtra("action","reject");
//        if (contactName != null) {
//            hangUpIntent.putExtra("contact_name", contactName);
//        }
//        hangUpIntent.setAction("DECLINE_CALL");
//
//        PendingIntent hangUpPendingIntent ;
//        PendingIntent answerCallPendingIntent;
//        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S)
//            hangUpPendingIntent = PendingIntent.getActivity(this,
//                    0, hangUpIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
//        else {
//            hangUpPendingIntent = PendingIntent.getActivity(this,
//                    0, hangUpIntent, PendingIntent.FLAG_UPDATE_CURRENT);
//
//        }
//
//        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S)
//            answerCallPendingIntent = PendingIntent.getActivity(this,
//                    ANSWER_CALL_REQUEST_ID, answerCallIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
//        else {
//            answerCallPendingIntent = PendingIntent.getActivity(this,
//                    ANSWER_CALL_REQUEST_ID, answerCallIntent, PendingIntent.FLAG_UPDATE_CURRENT);
//
//        }
//
//        hangUpIntent.setAction("ACTION_HANG_UP_INCOMING_CALL");
//        incomingCallNotificationView.setOnClickPendingIntent(R.id.callAccept, answerCallPendingIntent);
//        incomingCallNotificationView.setOnClickPendingIntent(R.id.notification_decline_call, hangUpPendingIntent);
//
//        return incomingCallNotificationView;
//    }
//



}