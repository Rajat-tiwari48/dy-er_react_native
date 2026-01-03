package com.dylr.app.CallingScreen;

import static com.dylr.app.CallingScreen.CallingService.AUDIO_STATE_ACTION;

import android.Manifest;
import android.app.Dialog;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Person;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothHeadset;
import android.bluetooth.BluetoothProfile;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Color;
import android.graphics.PorterDuff;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.Drawable;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.media.AudioManager;
import android.net.Uri;
import android.os.AsyncTask;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.provider.CallLog;
import android.telecom.Call;
import android.telecom.CallAudioState;
import android.telecom.PhoneAccountHandle;
import android.telecom.TelecomManager;
import android.telephony.PhoneStateListener;
import android.telephony.SmsManager;
import android.telephony.TelephonyManager;
import android.text.TextUtils;
import android.util.Log;
import android.view.Gravity;
import android.view.LayoutInflater;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.widget.AdapterView;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.RelativeLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.RequiresApi;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.cardview.widget.CardView;
import androidx.core.app.ActivityCompat;
import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;
import androidx.localbroadcastmanager.content.LocalBroadcastManager;

import com.android.volley.AuthFailureError;
import com.android.volley.DefaultRetryPolicy;
import com.android.volley.Request;
import com.android.volley.RequestQueue;
import com.android.volley.toolbox.StringRequest;
import com.android.volley.toolbox.Volley;
import com.bumptech.glide.Glide;
import com.bumptech.glide.load.engine.DiskCacheStrategy;
import com.dylr.app.DialerActivity;
import com.dylr.app.R;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.github.florent37.singledateandtimepicker.SingleDateAndTimePicker;
import com.github.florent37.singledateandtimepicker.dialog.SingleDateAndTimePickerDialog;
import com.google.android.gms.location.FusedLocationProviderClient;
import com.google.android.gms.location.LocationServices;
import com.google.android.material.bottomsheet.BottomSheetDialog;
import com.squareup.picasso.Picasso;
import com.dylr.app.Adapter.BannerAdapter;
import com.dylr.app.Adapter.BottomSheetAdapter;
import com.dylr.app.MainActivity;
import com.dylr.app.Modules.CallObj;
import com.dylr.app.Modules.LocationModule;
import com.dylr.app.MainApplication;
import com.dylr.app.Modules.TokenModule;
import com.dylr.app.Utils.Constant;
import com.dylr.app.Utils.SocketManager;
import com.dylr.app.customlist.sectionpickersample.Utils;
import com.dylr.app.getset.BottomSheetGetSet;
import com.zhpan.bannerview.BannerViewPager;
import com.zhpan.bannerview.constants.PageStyle;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

import de.hdodenhof.circleimageview.CircleImageView;
import io.socket.client.Ack;

public class CallActivity extends AppCompatActivity implements SensorEventListener {

    private static final String BROADCAST_ACTION_NEW_CALL = "com.telephone.NEW_CALL";
    public static final String ACTION_CALL_REMOVED = "com.telephone.CALL_REMOVED";

    private BroadcastReceiver newCallReceiver;
    BannerViewPager<Call> bannerViewPager;
    private ReactInstanceManager mReactInstanceManager;
    private RelativeLayout holdLayout;
    ReactNativeHost mReactNativeHost;
    private static final String CHANNEL_ID = "INCOMING_CALL_CHANNEL";
    private static final String CHANNEL_ID_ONGOING = "ONGOING_CALL_CHANNEL";
    private ImageView contactImage;
    private TextView callerName, callerName2;
    final String LOG_TAG = "TelephonyAnswer";
    public static Boolean isHold = false;
    private AudioManager audioManager;
    private BroadcastReceiver finishActivityReceiver;
    private Call call;
    EditText edNote;
    RelativeLayout call_layout, mergeCall;
    private LinearLayout aftercall, CallNoteLayout, CallLayout, BackToCall, LvHold, LvMute, LvCallend, LvSpeakeer, lvSendNote, lvSaveNote;
    private CardView muteButton, callswipe, loudspeakerButton, callEnd, callHold, CVRemind, CvCallnote, CVaddCall, CVlocation, CVDialpad ;
    private TextView callDurationTextView, callerNumb, callerNumb2, callDurationTextView2, spinnerText;
    private ImageView send_icon_1,gifImageView;
    private Handler handler;
    Runnable runnable;
    private boolean isCallAnswered = false;
    private int callDurationSeconds = 0;
    TelephonyManager telephonyManager;
    private TelecomManager telecomManager;
    ImageView Imgspeaker, Imgspeaker2;
    CallingService inCallServiceInstance = CallingService.currentInstance;
    CustomPhoneStateListener phoneStateListener;
    String state = "", phone_number = "", contact_name = "", action = "", type = "";
    private LocationModule locationModule;
    private SocketManager socketManager;
    String token = TokenModule.getTokenData();
    LinearLayout profileLayout, PickCall, RejectCall, mute_button;
    JSONObject userData;
    CircleImageView HoldProfileImage;
    TextView HolderCallerName, ReturnToCall, HoldStatus, callerSim;
    String HolderCallerNumber = "";
    Button EndHoldCall;
    public static final String EXTRA_HOLD_STATE = "EXTRA_HOLD_STATE";

    String reminderTime = "";
    Dialog mdialog, mdialog2, CallDialog;
    RelativeLayout spinnermsg;

    private static final int PERMISSIONS_REQUEST_ACCESS_FINE_LOCATION = 1;
    private FusedLocationProviderClient fusedLocationClient;


    @Override
    protected void onNewIntent(Intent intent) {

        Log.e("on resume", "on new intent");


        String act = "", stat = "", phnnumb = "", cntname = "", typ = "";
        if (intent != null) {
            act = intent.getStringExtra("action");
            stat = intent.getStringExtra("state");
            phnnumb = intent.getStringExtra("phone_number");
            cntname = intent.getStringExtra("contact_name");
            typ = intent.getStringExtra("type");

        }

//        if (CallingService.activeCalls.size() > 1){
        action = act;
        state = stat;
        phone_number = phnnumb;
        contact_name = cntname;
        type = typ;
//        }

        isHold = false;


        Log.e("phone number from intent ", phone_number + "," + state + "," + action + "");

        contact_name = getName(phone_number, "name");

        callerNumb.setText(phone_number);
        callerNumb2.setText(phone_number);

        hideHoldButton();
        if (CallingService.activeCalls.size() > 1) {
            callerSim.setText(CallingService.activeCalls.get(1).getSim_no());

        }


        loadContactsFromJson(phone_number);
        callDurationTextView.setText("Calling");
        callDurationTextView2.setText("Calling");


        callerName.setText(getName(phone_number, "name"));
        callerName2.setText(getName(phone_number, "name"));


        Picasso.get()
                .load(Constant.IMAGE_URL + getName(phone_number, "photo"))
                .placeholder(R.drawable.user)
                .into(contactImage);

        checkCallDuration();
        startCallTimer(CallingService.activeCalls.get(1).getAndroidCall());

        checkSpeaker(2);


        if (action.equalsIgnoreCase("accept") && Integer.parseInt(state) != Call.Details.DIRECTION_INCOMING) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {

                if (CallingService.activeCalls.size() > 2) {
//                    Toast.makeText(inCallServiceInstance, "third Call zone", Toast.LENGTH_SHORT).show();

                    for (CallObj call : CallingService.activeCalls) {


                        Log.e("call state new intent", call.getAndroidCall().getState() + "");


                        if (call != null && call.getAndroidCall().getState() == Call.STATE_HOLDING) {


                            Log.e("call state new intent", call.getAndroidCall().getState() + "");
                            call.getAndroidCall().disconnect();
                        }

                    }
                    answerCall(phnnumb);
//                    Toast.makeText(inCallServiceInstance, "third Call in condition", Toast.LENGTH_SHORT).show();
//
//                    ThiredCallpopup(CallingService.activeCalls.get(2).getPhoneNumber());
                } else {
                    answerCall(phnnumb);
                }

            }
        } else if (action.equalsIgnoreCase("reject") && Integer.parseInt(state) != Call.Details.DIRECTION_INCOMING) {
            endCallAndResumeNext(phone_number);
        } else {

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                CheckDirection(phnnumb, cntname, stat, act, typ);
            }
        }


        super.onNewIntent(intent);
    }

    @Override
    protected void onResume() {
        super.onResume();
        Log.e("on resume", "resume");

        if (proximitySensor != null) {
            sensorManager.registerListener(this, proximitySensor, SensorManager.SENSOR_DELAY_NORMAL);
        }
    }


    @Override
    protected void onPause() {
        super.onPause();
        Log.e("onPause", "Unregistering sensor listener");

        if (proximitySensor != null) {
            sensorManager.unregisterListener(this);
        }

        if (wakeLock != null && wakeLock.isHeld()) {
            Log.e("onPause", "Releasing wake lock");
            wakeLock.release();
        }
    }


    private void createNotificationChannelOngoing() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel serviceChannel = new NotificationChannel(
                    CHANNEL_ID_ONGOING,
                    "Foreground Service Channel",
                    NotificationManager.IMPORTANCE_LOW
            );
            serviceChannel.setDescription("Channel for incoming call notifications");
            serviceChannel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            NotificationManager manager = getSystemService(NotificationManager.class);
            manager.createNotificationChannel(serviceChannel);
        }
    }


    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel serviceChannel = new NotificationChannel(
                    CHANNEL_ID,
                    "Foreground Service Channel",
                    NotificationManager.IMPORTANCE_HIGH
            );
            serviceChannel.setDescription("Channel for incoming call notifications");
            serviceChannel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            NotificationManager manager = getSystemService(NotificationManager.class);
            manager.createNotificationChannel(serviceChannel);
        }
    }


    private Notification createincomingCallNotification(String phone_number, String cont_name, boolean silent) {


        Log.e("toast name from activity", contact_name);
        Intent notificationIntent = new Intent(this, CallActivity.class);
        notificationIntent.putExtra("phone_number", phone_number);
        notificationIntent.putExtra("state", "-1");
        notificationIntent.putExtra("action", "nothing");
        notificationIntent.putExtra("type", "incoming");

        notificationIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        notificationIntent.putExtra("contact_name", Objects.requireNonNullElse(contact_name, phone_number));

        PendingIntent pendingIntent = PendingIntent.getActivity(this, 0, notificationIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Intent acceptIntent = new Intent(this, CallActivity.class);
        acceptIntent.putExtra("phone_number", phone_number);
        acceptIntent.putExtra("action", "accept");
        acceptIntent.putExtra("state", "-1");
        acceptIntent.putExtra("type", "incoming");
        acceptIntent.putExtra("contact_name", Objects.requireNonNullElse(cont_name, phone_number));

        acceptIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);

        // Intent for Reject Action
        Intent rejectIntent = new Intent(this, CallActivity.class);
        rejectIntent.putExtra("phone_number", phone_number);
        rejectIntent.putExtra("action", "reject");
        rejectIntent.putExtra("state", "-1");
        rejectIntent.putExtra("type", "incoming");
        rejectIntent.putExtra("contact_name", Objects.requireNonNullElse(contact_name, phone_number));
        rejectIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);

        // PendingIntents for Accept and Reject
        PendingIntent acceptPendingIntent = PendingIntent.getActivity(this, 1, acceptIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        PendingIntent rejectPendingIntent = PendingIntent.getActivity(this, 2, rejectIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);


        String name = "";
        if (!TextUtils.isEmpty(cont_name)) {
            name = Objects.requireNonNullElse(cont_name, phone_number);
        } else {
            name = phone_number;
        }
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.S) {
            Person incomingCaller = new Person.Builder()
                    .setName(name)
                    .setImportant(true)
                    .build();

            NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

            String channel_id = CHANNEL_ID;

            if (!silent)
                channel_id = CHANNEL_ID_ONGOING;

            Notification notification = new Notification.Builder(this, channel_id)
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
//                .setContentIntent(pendingIntent)
                .setSmallIcon(R.drawable.phone)
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_CALL)
                .setAutoCancel(false)
                .setFullScreenIntent(pendingIntent, true) // Full-screen intent for incoming calls
                .setOngoing(true)
                .build();

    }


    private void showIncomingCallPopup(String phoneNumber, String contactName) {
        // Create the Dialog
        CallDialog = new Dialog(this);
        CallDialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
        CallDialog.setCancelable(false);

        // Inflate the custom layout
        LayoutInflater inflater = LayoutInflater.from(this);
        View popupView = inflater.inflate(R.layout.call_notification_recv, null);
        CallDialog.setContentView(popupView);

        // Find views in the layout
        TextView callerNamePop = popupView.findViewById(R.id.callerName);
        TextView callerNum = popupView.findViewById(R.id.callerNum);
        TextView holdSimNo = popupView.findViewById(R.id.holdSimNo);
        ImageView acceptCall = popupView.findViewById(R.id.callAccept);
        ImageView declineCall = popupView.findViewById(R.id.notification_decline_call);

        // Set data
        callerNamePop.setText(getName(phoneNumber, "name") != null ? getName(phoneNumber, "name") : "");
        callerNum.setText(phoneNumber);
        holdSimNo.setText(CallingService.activeCalls.get(0).getSim_no());
        Log.e("showIncomingCallPopup: ", CallingService.activeCalls.get(0).getPhoneNumber());


        // Set window attributes for top gravity and margin
        Window window = CallDialog.getWindow();
        if (window != null) {
            WindowManager.LayoutParams layoutParams = new WindowManager.LayoutParams();
            layoutParams.copyFrom(window.getAttributes());
            layoutParams.width = WindowManager.LayoutParams.MATCH_PARENT; // Match the screen width
            layoutParams.height = WindowManager.LayoutParams.WRAP_CONTENT; // Wrap content height
            layoutParams.gravity = Gravity.TOP; // Align to the top
            layoutParams.y = (int) getResources().getDisplayMetrics().density * 20; // 20dp margin
            window.setAttributes(layoutParams);
            window.setBackgroundDrawableResource(android.R.color.transparent); // Optional: Transparent background
        }

        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
//
//        notificationManager.notify(2, create2ndincomingCallNotification(contactName,phoneNumber));


        // Handle button actions
        acceptCall.setOnClickListener(v -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {

                CallDialog.dismiss();
                holdLayout.setVisibility(View.VISIBLE);
                Log.e("active calls", CallingService.activeCalls.size() + " ");


                if (CallingService.activeCalls.size() > 0) {

                    for (CallObj call : CallingService.activeCalls) {
//                        if (call.getAndroidCall().getParent() != null) {
                        Log.e("after accept in hold ", call.getPhoneNumber());

//                            call.getAndroidCall().getParent().hold();
                        if (call.getAndroidCall().getChildren() != null) {
                            call.getAndroidCall().swapConference();

                            Log.e("object of call ", call.getAndroidCall().getState() + "");

                            call.setIs_call_Hold(true);
//                                Toast.makeText(this, "Call activated for: ", Toast.LENGTH_SHORT).show();

                        }
                        call.setIs_call_Hold(true);
                        if (call.getName() != null && !call.getName().isEmpty()) {
                            HolderCallerName.setText(getName(call.getAndroidCall().getDetails().getHandle().getSchemeSpecificPart(), "name"));

                        } else {
                            HolderCallerName.setText(getName(call.getAndroidCall().getDetails().getHandle().getSchemeSpecificPart(), "name"));
                        }
                    }
                }


                if (CallingService.activeCalls.size() > 2) {
//                    Toast.makeText(inCallServiceInstance, "third Call zone", Toast.LENGTH_SHORT).show();

                    for (CallObj call : CallingService.activeCalls) {


                        if (call != null && call.getAndroidCall().getState() == Call.STATE_HOLDING) {


                            call.getAndroidCall().disconnect();
                        }

                    }


                    CallObj calls = CallingService.activeCalls.get(CallingService.activeCalls.size() - 1);

                    callerNumb.setText(calls.getPhoneNumber());
                    callerName.setText(getName(calls.getPhoneNumber(), "name"));
                    callerNumb2.setText(calls.getPhoneNumber());
                    callerSim.setText(calls.getSim_no());
//
                }


                acceptCall();
                notificationManager.notify(2, getMyActivityNotification("", phoneNumber));

                CallHoldPopup(CallingService.activeCalls.get(0));
                startCallTimer(CallingService.activeCalls.get(1).getAndroidCall());
                ChangeActiveCallParam(CallingService.activeCalls.get(1));
//              mergeCall.setVisibility(View.VISIBLE);
                mergeCall.setVisibility(View.VISIBLE);
                CallDialog.dismiss();

            } else {
//                    Toast.makeText(this, "Call not found for: " + phoneNumber, Toast.LENGTH_SHORT).show();
            }


        });

        declineCall.setOnClickListener(v -> {
            // Decline call logic
            CallDialog.dismiss();
            endCallAndResumeNext(phoneNumber);

        });

        // Show the dialog
        if (CallDialog != null) {
            CallDialog.show();
        }

    }

    private void ChangeActiveCallParam(CallObj obj) {
        if (obj.getName() != null && obj.getName().length() > 0) {
            Log.e("ChangeActiveCallParam: ", obj.getName());
            if (obj.getName().equalsIgnoreCase("Conference Call")) {

                Call parentCall = obj.getAndroidCall();
                List<Call> childrenDetails = getChildrenDetailsAsCallObj(parentCall);

                bannerViewPager.create(childrenDetails);
                mergeCall.setVisibility(View.VISIBLE);
                bannerViewPager.setVisibility(View.VISIBLE);
                profileLayout.setVisibility(View.GONE);

            } else {
                bannerViewPager.setVisibility(View.GONE);
                profileLayout.setVisibility(View.VISIBLE);
            }
            callerName.setText(getName(obj.getPhoneNumber(), "name"));
            callerName2.setText(getName(obj.getPhoneNumber(), "name"));
            Picasso.get()
                    .load(Constant.IMAGE_URL + getName(obj.getPhoneNumber(), "photo"))
                    .placeholder(R.drawable.user)
                    .into(contactImage);

            callerNumb.setText(obj.getPhoneNumber());
            callerNumb2.setText(obj.getPhoneNumber());
        } else {

            if (obj.getPhoneNumber().equalsIgnoreCase("Conference Call")) {

                Call parentCall = obj.getAndroidCall();
                List<Call> childrenDetails = getChildrenDetailsAsCallObj(parentCall);

                bannerViewPager.create(childrenDetails);
                mergeCall.setVisibility(View.VISIBLE);
                bannerViewPager.setVisibility(View.VISIBLE);
                profileLayout.setVisibility(View.GONE);

            } else {
                bannerViewPager.setVisibility(View.GONE);
                profileLayout.setVisibility(View.VISIBLE);
            }

            Log.e("ChangeActiveCallParam: else ", obj.getPhoneNumber());
            callerName.setText(getName(obj.getPhoneNumber(), "name") != null ? getName(obj.getPhoneNumber(), "name") : obj.getPhoneNumber());
            callerName2.setText(getName(obj.getPhoneNumber(), "name") != null ? getName(obj.getPhoneNumber(), "name") : obj.getPhoneNumber());

            Picasso.get()
                    .load(Constant.IMAGE_URL + getName(obj.getPhoneNumber(), "photo"))
                    .placeholder(R.drawable.user)
                    .into(contactImage);

            callerNumb.setText(obj.getPhoneNumber());
            callerNumb2.setText(obj.getPhoneNumber());
        }
    }

    private void CallHoldPopup(CallObj obj) {


        if (obj.getName() != null && obj.getName().length() > 0) {
            Log.e("CallHoldPopup: ", obj.getName());
            HolderCallerName.setText(getName(obj.getPhoneNumber(), "name"));
        } else {
            Log.e("CallHoldPopup: else", obj.getPhoneNumber());

            HolderCallerName.setText(getName(obj.getPhoneNumber(), "name") != null ? getName(obj.getPhoneNumber(), "name") : obj.getPhoneNumber());
        }
        HolderCallerNumber = obj.getPhoneNumber();
    }

    @RequiresApi(api = Build.VERSION_CODES.S)
    public void unholdFirstAndHoldSecond() {

        if (CallingService.activeCalls.size() < 2) {
            Log.e("CallManager", "Not enough calls to perform hold/unhold operation.");
            return;
        }

        CallObj firstCall = CallingService.activeCalls.get(0);
        CallObj secondCall = CallingService.activeCalls.get(1);


        // Determine the current state and toggle accordingly
        if (firstCall.getAndroidCall().getDetails().getState() == Call.STATE_HOLDING) {
            // If the first call is on hold, unhold it and hold the second call
            firstCall.getAndroidCall().unhold();
            firstCall.setIs_call_Hold(false);
            Log.e("CallManager", "Unheld call:if " + firstCall.getPhoneNumber());
            CallHoldPopup(secondCall);
            ChangeActiveCallParam(firstCall);
            secondCall.getAndroidCall().hold();
            secondCall.setIs_call_Hold(true);
            startCallTimer(firstCall.getAndroidCall());

            NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            notificationManager.notify(2, getMyActivityNotification("", firstCall.getPhoneNumber()));

            Log.e("CallManager", "Held call:if " + secondCall.getPhoneNumber());
        } else if (secondCall.getAndroidCall().getDetails().getState() == Call.STATE_HOLDING) {
            // If the second call is on hold, unhold it and hold the first call
            secondCall.getAndroidCall().unhold();
            secondCall.setIs_call_Hold(false);
            Log.e("CallManager", "Unheld call:else if " + secondCall.getPhoneNumber());
            CallHoldPopup(CallingService.activeCalls.get(0));
            ChangeActiveCallParam(CallingService.activeCalls.get(1));
            firstCall.getAndroidCall().hold();
            firstCall.setIs_call_Hold(true);
            startCallTimer(secondCall.getAndroidCall());

            Log.e("CallManager", "Held call: else if" + firstCall.getPhoneNumber());
            NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            notificationManager.notify(2, getMyActivityNotification("", secondCall.getPhoneNumber()));

        } else {
            // If neither call is on hold, default to holding the second call
//            secondCall.getAndroidCall().hold();
//            secondCall.setIs_call_Hold(true);
            Log.e("CallManager", "Held call:else  " + secondCall.getPhoneNumber());
        }
    }

    private SensorManager sensorManager;
    private Sensor proximitySensor;
    private PowerManager powerManager;
    private LinearLayout HoldLayoutContainer;
    private PowerManager.WakeLock wakeLock;

    @RequiresApi(api = Build.VERSION_CODES.S)
    @Override
    protected void onCreate(Bundle savedInstanceState) {

        isHold = false;
        contactMap = new HashMap<>();
        super.onCreate(savedInstanceState);

        setContentView(R.layout.activity_call);
        if (CallingService.activeCalls.size() > 0) {
            call = CallingService.activeCalls.get(0).getAndroidCall();
        }


        sensorManager = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
        if (sensorManager != null) {
            proximitySensor = sensorManager.getDefaultSensor(Sensor.TYPE_PROXIMITY);
        }

        // Initialize PowerManager for Locking Screen
        powerManager = (PowerManager) getSystemService(Context.POWER_SERVICE);
        wakeLock = powerManager.newWakeLock(PowerManager.PROXIMITY_SCREEN_OFF_WAKE_LOCK, "MyApp::ProximityLock");


        if (Build.VERSION.SDK_INT >= 21) {
            Window window = this.getWindow();
            // Add flags to enable system bar background drawing
            window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
            // Remove the flag that would make the status bar translucent
            window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS);

            // Make the status bar transparent
            window.setStatusBarColor(Color.BLACK);
        }

        mdialog = new Dialog(this);
        mdialog2 = new Dialog(this);
        CallDialog = new Dialog(this);

        userData = new JSONObject();
        socketManager = SocketManager.getInstance();
        socketManager.connect();
        fusedLocationClient = LocationServices.getFusedLocationProviderClient(this);
        InitView();
        InitBroadCast();

        createNotificationChannel();
        createNotificationChannelOngoing();


        newCallReceiver = new BroadcastReceiver() {
            @RequiresApi(api = Build.VERSION_CODES.S)
            @Override
            public void onReceive(Context context, Intent intent) {
                if (AUDIO_STATE_ACTION.equals(intent.getAction())) {

                    Boolean hold = intent.getBooleanExtra(EXTRA_HOLD_STATE, false);
                    Boolean speaker = intent.getBooleanExtra(CallingService.EXTRA_SPEAKER_STATE, false);
                    Boolean mute = intent.getBooleanExtra(CallingService.EXTRA_MUTE_STATE, false);
                    int type = intent.getIntExtra(CallingService.EXTRA_HOLD_TYPE, 0);


                    String contactName = intent.getStringExtra("contact_name");

                    String phone_no = intent.getStringExtra("phonenumber");


                    if (type == 2) {
                        isHold = hold;


                        for (int i = 0; i < CallingService.activeCalls.size(); i++) {
                            CallObj callObj = CallingService.activeCalls.get(i);


                            Log.e("ooooo", callObj.getPhoneNumber() + "," + phone_no);

                            if (callObj.getPhoneNumber().equals(phone_no)) {

                                startCallTimer(callObj.getAndroidCall());

                            }


                        }
                    }
                    Log.e("onReceive:holddddd ", hold + "fff");
//                    toggleMute();
//                    toggleLoudspeaker();
                    checkSpeaker(type);


                } else if (BROADCAST_ACTION_NEW_CALL.equals(intent.getAction())) {
                    String phoneNumber = intent.getStringExtra("phone_number");
                    String contactName = intent.getStringExtra("contact_name");
                    assert phoneNumber != null;

                    Log.e("Phone number in popup", phoneNumber);


                    hideHoldButton();


                    for (int i = 0; i < CallingService.activeCalls.size(); i++) {


                        CallObj callObj = CallingService.activeCalls.get(i);
                        Log.e("phoneNumber: ", phoneNumber + "," + callObj.getPhoneNumber());
                        Log.e("phone_direction: ", callObj.getPhoneNumber() + "  " + callObj.getAndroidCall().getDetails().getCallDirection());
                        if ((callObj.getPhoneNumber().trim().equalsIgnoreCase(phoneNumber.trim()))) {
                            Log.e("call_direction", CallingService.activeCalls.size() + "," + callObj.getAndroidCall().getDetails().getCallDirection() + "");

                            if (callObj.getAndroidCall().getDetails().getCallDirection() == Call.Details.DIRECTION_INCOMING) {


                            } else {
//                                Toast.makeText(CallActivity.this, "phoneNumber else part "+phoneNumber, Toast.LENGTH_SHORT).show();

                            }
                        } else {
                            Log.e("in acitivyt ", "popup ");
                        }
                    }


//                    }
                } else if (ACTION_CALL_REMOVED.equals(intent.getAction())) {

                    hideHoldButton();
                    Log.e("call re brdcst size", CallingService.activeCalls.size() + "");
                    if (CallingService.activeCalls.size() > 1) {
                        Log.e("CallingService.activeCalls.size()", CallingService.activeCalls.size() + "");
                        bannerViewPager.setVisibility(View.GONE);
                        Call parentCall = CallingService.activeCalls.get(0).getAndroidCall();

                        // Get the list of child details
                        List<Call> childrenDetails = getChildrenDetailsAsCallObj(parentCall);

                        // Pass it to bannerViewPager.create()
                        bannerViewPager.create(childrenDetails);
                        holdLayout.setVisibility(View.VISIBLE);
                        mergeCall.setVisibility(View.GONE);
                        aftercall.setVisibility(View.VISIBLE);
                        call_layout.setVisibility(View.GONE);
                        profileLayout.setVisibility(View.VISIBLE);


                        CallHoldPopup(CallingService.activeCalls.get(0));


                        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                        notificationManager.notify(2, getMyActivityNotification("Call in progress...", CallingService.activeCalls.get(1).getPhoneNumber()));


                        CallDialog.dismiss();
                    } else if (CallingService.activeCalls.size() == 1 && (CallingService.activeCalls.get(0).getAndroidCall().getDetails().getCallCapabilities() & Call.Details.CAPABILITY_MANAGE_CONFERENCE) != 0) {
                        Log.e("CallingService.activeCalls.size()== 1", CallingService.activeCalls.size() + "");

                        bannerViewPager.setVisibility(View.VISIBLE);
                        Call parentCall = CallingService.activeCalls.get(0).getAndroidCall();

                        // Get the list of child details
                        List<Call> childrenDetails = getChildrenDetailsAsCallObj(parentCall);

                        // Pass it to bannerViewPager.create()
                        bannerViewPager.create(childrenDetails);
                        holdLayout.setVisibility(View.GONE);
                        mergeCall.setVisibility(View.GONE);
                        aftercall.setVisibility(View.VISIBLE);
                        call_layout.setVisibility(View.GONE);
                        profileLayout.setVisibility(View.GONE);
                        CallDialog.dismiss();

                    } else if (CallingService.activeCalls.size() == 1) {

                        Call checkCall = CallingService.activeCalls.get(0).getAndroidCall();


                        if (checkCall.getState() == Call.STATE_HOLDING)
                            checkCall.unhold();


                        startCallTimer(checkCall);
                        phone_number = CallingService.activeCalls.get(0).getPhoneNumber();
                        callerNumb.setText(CallingService.activeCalls.get(0).getPhoneNumber());
                        callerName.setText(getName(CallingService.activeCalls.get(0).getPhoneNumber(), "name"));

                        Picasso.get()
                                .load(Constant.IMAGE_URL + getName(phone_number, "photo"))
                                .placeholder(R.drawable.user)
                                .into(contactImage);


                        if (checkCall.getDetails().getState() == Call.STATE_RINGING) {
                            aftercall.setVisibility(View.GONE);

                            call_layout.setVisibility(View.VISIBLE);
                            callDurationTextView.setText("Incoming");
                            callDurationTextView2.setText("Incoming");
                        } else {
                            call_layout.setVisibility(View.GONE);
                            aftercall.setVisibility(View.VISIBLE);
                        }

                        bannerViewPager.setVisibility(View.GONE);
                        mergeCall.setVisibility(View.GONE);
                        profileLayout.setVisibility(View.VISIBLE);
                        holdLayout.setVisibility(View.GONE);


                        CallDialog.dismiss();
//                        cancelNotification();

                        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                        notificationManager.notify(2, getMyActivityNotification("Call in progress...", CallingService.activeCalls.get(0).getPhoneNumber()));


                    } else {
                        Log.e("onReceive: ", "last else");
                        bannerViewPager.setVisibility(View.GONE);
                        mergeCall.setVisibility(View.GONE);
                        profileLayout.setVisibility(View.VISIBLE);
                        CallDialog.dismiss();

                    }
                }
            }
        };

        IntentFilter intentFilter = new IntentFilter();
        intentFilter.addAction(BROADCAST_ACTION_NEW_CALL);
        intentFilter.addAction(ACTION_CALL_REMOVED);
        intentFilter.addAction(AUDIO_STATE_ACTION);
        LocalBroadcastManager.getInstance(this).registerReceiver(newCallReceiver, intentFilter);

        String act = "", stat = "", phnnumb = "", cntname = "", typ = "";
        Intent intent = getIntent();
        if (intent != null) {
            act = intent.getStringExtra("action");
            stat = intent.getStringExtra("state");
            phnnumb = intent.getStringExtra("phone_number");
            cntname = intent.getStringExtra("contact_name");
            typ = intent.getStringExtra("type");

        }

//        if (CallingService.activeCalls.size() > 1){
        action = act;
        state = stat;
        phone_number = phnnumb;
        contact_name = cntname;
        type = typ;
//        }


        if (act.equalsIgnoreCase("nothing") && typ.equalsIgnoreCase("incoming")) {
            for (CallObj call : CallingService.activeCalls) {
                Log.e("CheckDirection:getohonenumber ", call.getPhoneNumber() + "," + call.getAndroidCall().getDetails().getState());
                if (call.getAndroidCall().getDetails().getState() == Call.STATE_RINGING) {
                    Log.e("CheckDirection:getohonenumber ringing ", call.getPhoneNumber());

                } else {
                    phone_number = call.getPhoneNumber();
                    contact_name = call.getAndroidCall().getDetails().getContactDisplayName();
                }
            }
        }

        loadContactsFromJson(phone_number);

        Log.e("onCreate: ", "state " + state);
        Log.e("onCreate: ", "action " + action);
        Log.e("onCreate: ", "phone " + phone_number);
        Log.e("onCreate: ", "contact_name " + contact_name);
        Log.e("onCreate: ", "activity size " + CallingService.activeCalls.size());
        contact_name = getName(phone_number, "name");


        if (CallingService.activeCalls.size() > 1) {


            if (CallingService.activeCalls.size() > 2) {
                aftercall.setVisibility(View.VISIBLE);
                call_layout.setVisibility(View.VISIBLE);
                callDurationTextView.setText("Incoming");
                callDurationTextView2.setText("Incoming");
                holdLayout.setVisibility(View.VISIBLE);
            }

            CallObj callHOLDObj = CallingService.activeCalls.get(0);
//            Log.e( "onCreate call from notification:2 ",callHOLDObj.getPhoneNumber() );
            if (!(callHOLDObj.getPhoneNumber().trim().equalsIgnoreCase(phone_number.trim()))) {
//                Log.e( "onCreate call from notification:3 ",callHOLDObj.getPhoneNumber() );


                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
//                    if(callHOLDObj.getAndroidCall().getDetails().getCallDirection() == Call.Details.DIRECTION_OUTGOING) {
                    Log.e("callObj if: ", callHOLDObj.getPhoneNumber());
                    callHOLDObj.setIs_call_Hold(true);
                    holdLayout.setVisibility(View.VISIBLE);
                    String sndName = getName(callHOLDObj.getPhoneNumber(), "name");
                    if (sndName != null && !sndName.isEmpty()) {
                        HolderCallerName.setText(sndName);
                    } else {
                        HolderCallerName.setText(callHOLDObj.getPhoneNumber());

                    }

//                    }else {
//                        Log.e("onCreate in acitivyt ","incoming ");
//
//                    }
                }
            } else {
                Log.e("onCreate in acitivyt ", "popup ");
                holdLayout.setVisibility(View.VISIBLE);
            }

        }

        bannerViewPager = findViewById(R.id.banner_view_pager);
        BannerAdapter bannerAdapter = new BannerAdapter();


        bannerViewPager
                .setAdapter(bannerAdapter)
                .setPageMargin(140)
                .setCanLoop(false)
                .setIndicatorVisibility(View.GONE)
                .setRevealWidth(180, 180)
                .setPageStyle(PageStyle.MULTI_PAGE_OVERLAP, 0.85f);
        bannerAdapter.setOnItemClickListener((data, position) -> {

            endCallAndResumeNext(data);
        });

        HoldLayoutContainer.setOnClickListener(new View.OnClickListener() {
            @RequiresApi(api = Build.VERSION_CODES.S)
            @Override
            public void onClick(View v) {

                boolean isAnyCallRinging = false;

// Loop through all active calls and check if any are ringing
                for (CallObj callObj : CallingService.activeCalls) {
                    if (callObj.getAndroidCall().getDetails().getState() == Call.STATE_RINGING) {
                        isAnyCallRinging = true;
                        break; // Stop checking if a ringing call is found
                    }
                }

// If no call is ringing, execute the method
                if (!isAnyCallRinging) {
                    unholdFirstAndHoldSecond();
                } else {
                    Log.e("Call Check", "A call is ringing. Skipping unholdFirstAndHoldSecond().");
                }

            }

        });


        getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED |
                WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD |
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON |
                WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON);

        telephonyManager = (TelephonyManager) getSystemService(Context.TELEPHONY_SERVICE);
        telecomManager = (TelecomManager) getSystemService(Context.TELECOM_SERVICE);
        audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);


        callerNumb.setText(phone_number);
        callerNumb2.setText(phone_number);
        if (CallingService.activeCalls.size() > 0) {
            callerSim.setText(CallingService.activeCalls.get(0).getSim_no());

        }

        if (contact_name != null) {
            callerName.setText(getName(phone_number, "name"));
            callerName2.setText(getName(phone_number, "name"));
        }

        Picasso.get()
                .load(Constant.IMAGE_URL + getName(phone_number, "photo"))
                .placeholder(R.drawable.user)
                .into(contactImage);

        checkCallDuration();


        hideHoldButton();

        phoneStateListener = new CustomPhoneStateListener();

        // Use the constructor with Looper parameter to avoid deprecation
        telephonyManager.listen(phoneStateListener, PhoneStateListener.LISTEN_CALL_STATE);

        spinnermsg = findViewById(R.id.spinner);
        spinnermsg.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                showBottomSheet();
            }
        });

        send_icon_1.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                sendRejectMessage(phone_number, spinnerText.getText().toString());
            }
        });

        PickCall.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                answerCall(phone_number);
            }
        });

        RejectCall.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                EndCall();
            }
        });
        mute_button.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {

                muteRingtone(v.getContext());
            }
        });
        checkSpeaker(2);

        muteButton.setOnClickListener(view -> toggleMute());
        LvMute.setOnClickListener(view -> toggleMute());
        LvSpeakeer.setOnClickListener(view -> toggleLoudspeaker());
        loudspeakerButton.setOnClickListener(view -> toggleLoudspeaker());

        LvCallend.setOnClickListener(view -> endCallAndResumeNext(callerNumb.getText().toString()));
        callEnd.setOnClickListener(view -> endCallAndResumeNext(callerNumb.getText().toString()));

        CVRemind.setOnClickListener(view -> OpenReminderDialog());
        callHold.setOnClickListener(view -> HoldCall());
        callswipe.setOnClickListener(view -> {
            boolean isAnyCallRinging = false;


// Loop through all active calls and check if any are ringing
            for (CallObj callObj : CallingService.activeCalls) {

                Log.e("hide hold", callObj.getAndroidCall().getDetails().getState() + "");

                if (callObj.getAndroidCall().getDetails().getState() == Call.STATE_RINGING) {
                    isAnyCallRinging = true;
                    break;
                }


                if (callObj.getAndroidCall().getDetails().getState() == Call.STATE_DIALING) {


                    isAnyCallRinging = true;
                    break;
                }

            }


// If no call is ringing, execute the method
            if (!isAnyCallRinging) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    unholdFirstAndHoldSecond();
                }
            } else {
                Log.e("Call Check", "A call is ringing. Skipping unholdFirstAndHoldSecond().");
            }

        });
        LvHold.setOnClickListener(view -> HoldCall());

        CvCallnote.setOnClickListener(view -> ChangeLayout());
        BackToCall.setOnClickListener(view -> ChangeBackToCall());
        CVaddCall.setOnClickListener(view -> openMainScreen());
        CVlocation.setOnClickListener(view -> {

                    if (CallingService.activeCalls.size() > 1) {
                        userData = new JSONObject();
                    }
                    if (userData.length() > 0) {
                        LocationPopup();

                    } else {
                        CheckAppNumber("", "location", "");
                    }
                }
        );
        CVDialpad.setOnClickListener(view -> {
                    Intent dialpadIntent = new Intent(this, DialerActivity.class);
                    if (dialpadIntent != null) {
                        dialpadIntent.putExtra("screen", "CallScreen");
//                        dialpadIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(dialpadIntent);
                    }

                }
        );

        lvSendNote.setOnClickListener(view ->
                sendNote("send"));

        lvSaveNote.setOnClickListener(view ->
                sendNote("save")
        );

        SetUpReactContext();
        if (CallingService.activeCalls.size() == 1) {
            startCallTimer(CallingService.activeCalls.get(0).getAndroidCall());
            callerSim.setText(CallingService.activeCalls.get(0).getSim_no());
        }
        if (action.equalsIgnoreCase("accept") && Integer.parseInt(state) != Call.Details.DIRECTION_INCOMING) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {

                if (CallingService.activeCalls.size() > 2) {
//                    Toast.makeText(inCallServiceInstance, "third Call zone", Toast.LENGTH_SHORT).show();

                    for (CallObj call : CallingService.activeCalls) {


//

                        if (call != null && call.getAndroidCall().getState() == Call.STATE_HOLDING) {


                            call.getAndroidCall().disconnect();
                        }

                    }
                    answerCall(phnnumb);
//                    Toast.makeText(inCallServiceInstance, "third Call in condition", Toast.LENGTH_SHORT).show();
//
//                    ThiredCallpopup(CallingService.activeCalls.get(2).getPhoneNumber());
                } else {
                    answerCall(phnnumb);
                }

            }
        } else if (action.equalsIgnoreCase("reject") && Integer.parseInt(state) != Call.Details.DIRECTION_INCOMING) {

            endCallAndResumeNext(phone_number);
        } else {

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                CheckDirection(phnnumb, cntname, stat, act, typ);
            }
        }


//        if(CallingService.activeCalls.size() == 2)
//        {
//            startCallTimer(CallingService.activeCalls.get(1).getAndroidCall());
//        }


    }

    private AlertDialog callPopupDialog;

    private void ThiredCallpopup(String phoneNumber) {


        AlertDialog.Builder builder = new AlertDialog.Builder(this);
        View view = LayoutInflater.from(this).inflate(R.layout.popup_call, null);
        builder.setView(view);

        TextView tvCallerInfo = view.findViewById(R.id.tv_caller_info);
        Button btnEndCall = view.findViewById(R.id.btn_end_call);

        tvCallerInfo.setText("Incoming Call: " + phoneNumber);

        btnEndCall.setOnClickListener(v -> {

        });

        callPopupDialog = builder.create();
        callPopupDialog.setCancelable(false);
        callPopupDialog.show();
    }


    public void hideHoldButton() {

        if (CallingService.activeCalls.size() > 1) {
            callHold.setVisibility(View.GONE);
            callswipe.setVisibility(View.VISIBLE);
            CVaddCall.setEnabled(false);
        } else {
            callHold.setVisibility(View.VISIBLE);
            callswipe.setVisibility(View.GONE);
            CVaddCall.setVisibility(View.VISIBLE);
            CVaddCall.setEnabled(true);

        }

    }

    public void muteRingtone(Context context) {
        TelecomManager telecomManager = (TelecomManager) context.getSystemService(Context.TELECOM_SERVICE);
        if (telecomManager != null) {
            telecomManager.silenceRinger();
        }
    }

    private void openMainScreen() {

        Intent intent = new Intent(this, MainActivity.class);
        startActivity(intent);

    }


    @Override
    public void onBackPressed() {

        finish();
        super.onBackPressed();
    }

    public void LocationPopup() {

        mdialog.setContentView(R.layout.location_popup);
        Window window = mdialog.getWindow();
        if (window != null) {
            WindowManager.LayoutParams layoutParams = new WindowManager.LayoutParams();
            layoutParams.copyFrom(mdialog.getWindow().getAttributes());
            layoutParams.width = WindowManager.LayoutParams.MATCH_PARENT;
            layoutParams.height = WindowManager.LayoutParams.WRAP_CONTENT;
            mdialog.getWindow().setBackgroundDrawable(new ColorDrawable(android.graphics.Color.TRANSPARENT));
            window.setAttributes(layoutParams);
        }

        TextView cancelButton = mdialog.findViewById(R.id.cancelButton);
        Button confirmButton = mdialog.findViewById(R.id.confirmButton);


        confirmButton.setOnClickListener(v -> {
            getLocation();
        });

        cancelButton.setOnClickListener(v -> {
            // Handle the button click
            mdialog.dismiss(); // Close the dialog
        });

        mdialog.show();
    }


    private void checkSpeaker(int type) {

        boolean isLoudspeakerOn = audioManager.isSpeakerphoneOn();
        Log.e("isSpeakerphoneOn_from_check_speaker", isLoudspeakerOn + "");


        Drawable drawable = getResources().getDrawable(R.drawable.speaker_w);
        Drawable drawable2 = getResources().getDrawable(R.drawable.speaker);
//        if (isLoudspeakerOn) {
//
//            Imgspeaker.setImageDrawable(drawable);
//            Imgspeaker2.setImageDrawable(drawable);
//        } else {
//            Imgspeaker.setImageDrawable(drawable2);
//            Imgspeaker2.setImageDrawable(drawable2);
//
//        }

        if (audioManager.isMicrophoneMute()) {
            muteButton.setCardBackgroundColor(Color.parseColor("#6F9690"));
        } else {
            muteButton.setCardBackgroundColor(Color.parseColor("#2E2D2C"));
        }


        if (type == 2) {

            if (isHold) {
                callHold.setCardBackgroundColor(Color.parseColor("#6F9690"));
            } else {
                callHold.setCardBackgroundColor(Color.parseColor("#2E2D2C"));
            }

        }
//        Toast.makeText(this, isHold+"", Toast.LENGTH_SHORT).show();
    }


    public static String getName(String number, String type) {

        JSONObject contact = findContactByPhoneNumber(number);
        String name = number;
        if (contact != null) {
//            Log.e("contact nameeeeeeeeeeeeeeee",contact.optString("firstName"));

            if (type.equalsIgnoreCase("name")) {
                name = contact.optString("firstName", "") + " " + contact.optString("lastName", "");

            } else {
                name = contact.optString("profile", "");

            }

//            Log.e("ContactFound", "Name: " + name + ", profile : " + name);
        } else {
//            Log.e("ContactNotFound", "No contact found for the number: " + number);
        }
        return name;

    }

    public void getImage(String phone_number) {

        Picasso.get()
                .load(Constant.IMAGE_URL + getName(phone_number, "photo"))
                .placeholder(R.drawable.user)
                .into(contactImage);
    }

    static JSONArray jsonArray;

    private final ExecutorService executorService = Executors.newSingleThreadExecutor();
    private final Handler mainThreadHandler = new Handler(Looper.getMainLooper());

    private void loadContactsFromJson(String phone_number) {
        new AsyncTask<Void, Void, JSONArray>() {
            @Override
            protected JSONArray doInBackground(Void... params) {
                try {
                    // Load JSON from assets
                    String jsonStr = readJsonFromDownloads(Utils.FileName);
                    return new JSONArray(jsonStr); // Return the parsed JSON array
                } catch (JSONException | IOException e) {
                    e.printStackTrace();
                }
                return null;
            }


            @Override
            protected void onPostExecute(JSONArray jsarray) {
                super.onPostExecute(jsarray);
                if (jsarray != null) {

                    jsonArray = jsarray;


                    String name = getName(phone_number, "name");
                    callerName.setText(name != null ? name : "Unknown");


                    Picasso.get()
                            .load(Constant.IMAGE_URL + getName(phone_number, "photo"))
                            .placeholder(R.drawable.user)
                            .into(contactImage);


                }
            }
        }.execute();


    }


    private void updateCallerName(String incomingNumber) {
        Log.e("updateCallerNumber: ", incomingNumber);
        String caller = getName(incomingNumber, "name"); // Fetch name from JSON

        Picasso.get()
                .load(Constant.IMAGE_URL + getName(incomingNumber, "photo"))
                .placeholder(R.drawable.user)
                .into(contactImage);

        callerName.setText(caller);

    }

    public static HashMap<String, JSONObject> contactMap = new HashMap<>();


//    private static JSONObject findContactByPhoneNumber(String phoneNumber) {
//
//
//
//
//        Log.e("find contact number",phoneNumber);
//
//        String normalizedNumber = normalizePhoneNumber(phoneNumber);
//
//
//        if(contactMap.containsKey(normalizedNumber))
//        {
//
//            Log.e("return from hashmap","op");
//          return   contactMap.get(normalizedNumber);
//
//        }
//
//        if (jsonArray == null) {
//            Log.e("findContactByPhoneNumber", "Contact array is null");
//            return null;
//        }
//
//
//
//
//        try {
//            for (int i = 0; i < jsonArray.length(); i++) {
//                JSONObject contact = jsonArray.getJSONObject(i);
//
//
//
//                if (contact.has("alternateNumber")) {
//
//
//                    JSONArray alternateNumbers = contact.optJSONArray("alternateNumber");
//
//                    if(alternateNumbers == null)
//                        alternateNumbers = new JSONArray(contact.getString("alternateNumber"));
//                    if (alternateNumbers != null) {
//                        for (int j = 0; j < alternateNumbers.length(); j++) {
//                            String altNumber = alternateNumbers.optString(j);
//                            if (!altNumber.isEmpty()) {
//                                String normalizedAltNumber = normalizePhoneNumber(altNumber);
//                                if (normalizedNumber.equals(normalizedAltNumber)) {
//
//                                    contactMap.put(normalizedNumber,contact);
//                                    return contact;
//
//
//
//                                }
//                            }
//                        }
//                    }
//                }
////                // Check if the numbers match
////                if (normalizedNumber.equals(normalizedContactNumber)) {
////                    return contact; // Return the contact if found
////                }
//            }
//        } catch (JSONException e) {
//            Log.e("findContactByPhoneNumber: ee ",e.getMessage() );
//            e.printStackTrace();
//        }
//
//        return null;
//    }


    private static JSONObject findContactByPhoneNumber(String phoneNumber) {
        Log.e("find contact number", phoneNumber + "");

        // Normalize the phone number
        String normalizedNumber = normalizePhoneNumber(phoneNumber);

        // Check if the contact is already in the map
        if (contactMap.containsKey(normalizedNumber)) {
            Log.e("return from hashmap", "op");
            return contactMap.get(normalizedNumber);
        }

        // If jsonArray is null, return early
        if (jsonArray == null) {
            Log.e("findContactByPhoneNumber", "Contact array is null");
            return null;
        }

        try {
            // Iterate through the jsonArray
            for (int i = 0; i < jsonArray.length(); i++) {
                JSONObject contact = jsonArray.getJSONObject(i);

                // Check alternate numbers
                if (contact.has("alternateNumber")) {
                    JSONArray alternateNumbers = contact.optJSONArray("alternateNumber");

                    // Handle case where alternateNumber is a string instead of an array
                    if (alternateNumbers == null) {
                        String alternateNumberStr = contact.optString("alternateNumber", "");
                        alternateNumbers = new JSONArray(alternateNumberStr);
                    }

                    // Iterate through alternate numbers
                    for (int j = 0; j < alternateNumbers.length(); j++) {
                        String altNumber = alternateNumbers.optString(j, "");
                        if (!altNumber.isEmpty()) {
                            String normalizedAltNumber = normalizePhoneNumber(altNumber);

                            // If a match is found, add to contactMap and return the contact
                            if (normalizedNumber.equals(normalizedAltNumber)) {
                                contactMap.put(normalizedNumber, contact);
                                return contact;
                            }
                        }
                    }
                }
            }
        } catch (JSONException e) {
            Log.e("findContactByPhoneNumber: ee ", e.getMessage());
            e.printStackTrace();
        }

        // If no match is found, return null
        return null;
    }


    private static String normalizePhoneNumber(String phoneNumber) {
        if (phoneNumber == null) return "";
        // Remove spaces, dashes, and parentheses
        phoneNumber = phoneNumber.replaceAll("[\\s\\-()]", "");

        // Remove country code or leading zeros
        if (phoneNumber.startsWith("+91")) {
            phoneNumber = phoneNumber.substring(3);
        } else if (phoneNumber.startsWith("0")) {
            phoneNumber = phoneNumber.substring(1);
        }

        return phoneNumber;
    }

    private String readJsonFromDownloads(String fileName) throws IOException {
        File jsonFile = new File(getFilesDir(), fileName);
        if (!jsonFile.exists()) {
            throw new IOException("File does not exist in Downloads folder.");
        }

        StringBuilder stringBuilder = new StringBuilder();
        try (BufferedReader reader = new BufferedReader(new FileReader(jsonFile))) {
            String line;
            while ((line = reader.readLine()) != null) {
                stringBuilder.append(line);
            }
        }
        return stringBuilder.toString();
    }

    private File getDownloadDir() {
        return Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
    }


    private void showBottomSheet() {
        BottomSheetDialog bottomSheetDialog = new BottomSheetDialog(CallActivity.this);
        View bottomSheetView = getLayoutInflater().inflate(R.layout.bottom_sheet_layout, null);
        bottomSheetDialog.setContentView(bottomSheetView);

        ListView listView = bottomSheetView.findViewById(R.id.bottom_sheet_list);
        List<BottomSheetGetSet> items = Arrays.asList(
                new BottomSheetGetSet("Driving right now.", R.drawable.driving),
                new BottomSheetGetSet("Busy or In Silence Zone", R.drawable.silence),
                new BottomSheetGetSet("Engaged in an Online Call.", R.drawable.engaged),
                new BottomSheetGetSet("Need Rest or Sleeping.", R.drawable.sleep),
                new BottomSheetGetSet("Forward Availability Status", R.drawable.stat)

        );
        BottomSheetAdapter adapter = new BottomSheetAdapter(this, items);
        listView.setAdapter(adapter);
        listView.setOnItemClickListener(new AdapterView.OnItemClickListener() {
            @Override
            public void onItemClick(AdapterView<?> parent, View view, int position, long id) {
                BottomSheetGetSet selectedItem = items.get(position);
                bottomSheetDialog.dismiss();
                spinnerText.setText(selectedItem.getText());
//                Toast.makeText(CallActivity.this, "Clicked: " + selectedItem.getText(), Toast.LENGTH_SHORT).show();
                // Handle the item click action here
            }
        });
        bottomSheetDialog.show();
    }

    private void SetUpReactContext() {


        mReactNativeHost = ((MainApplication) getApplication()).getReactNativeHost();
        mReactInstanceManager = mReactNativeHost.getReactInstanceManager();


        // Ensure the React context is initialized
        mReactInstanceManager.addReactInstanceEventListener(new ReactInstanceManager.ReactInstanceEventListener() {


            @Override
            public void onReactContextInitialized(ReactContext reactContext) {

//                Log.e("react context ", "initalized1");
                reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("openReactCallScreen", null);


            }


        });

        if (mReactInstanceManager.hasStartedCreatingInitialContext()) {
            // If React context is already initialized, trigger the event immediately
            ReactApplicationContext context = (ReactApplicationContext) mReactInstanceManager.getCurrentReactContext();
            if (context != null) {
//                Log.e("react context ", "initalized2");
                context.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("openReactCallScreen", null);

            }
        } else {
//            Log.e("react context ", "not initalized");
            mReactInstanceManager.createReactContextInBackground();
        }
    }

    private void sendNote(String type) {
        if (edNote.getText().length() > 0) {
            if (CallingService.activeCalls.size() > 1) {
                userData = new JSONObject();
            }

            if (userData.length() > 0) {
                sendNoteEvent(edNote.getText().toString(), type);
            } else {
                CheckAppNumber(edNote.getText().toString(), "callnote", type);
            }
        } else {
            Toast.makeText(this, "Enter Something", Toast.LENGTH_LONG).show();
        }

    }


    public void setLocationModule(LocationModule module) {
        this.locationModule = module;
    }

    public LocationModule locationModule() {
        return locationModule;
    }

    private long callStartTime = 0;
    private Handler durationHandler = new Handler();
    private Runnable updateDurationRunnable;

    private void checkCallDuration() {
        TelephonyManager telephonyManager = (TelephonyManager) getSystemService(Context.TELEPHONY_SERVICE);


        PhoneStateListener listener = new PhoneStateListener() {
            @Override
            public void onCallStateChanged(int state, String phoneNumber) {
                super.onCallStateChanged(state, phoneNumber);
                Log.e("onCallStateChanged", "State: " + state + ", Number: " + phoneNumber);


                if (phoneNumber.length() > 0) {


                    switch (state) {
                        case TelephonyManager.CALL_STATE_OFFHOOK: // Call picked up or dialed


//                        if (callStartTime == 0) {
                            callStartTime = System.currentTimeMillis();


                            for (int i = 0; i < CallingService.activeCalls.size(); i++) {
                                CallObj callObj = CallingService.activeCalls.get(i);


                                Log.e("ooooo", callObj.getPhoneNumber() + "," + phoneNumber);

                                if (callObj.getPhoneNumber().equals(phoneNumber)) {


                                    startCallTimer(callObj.getAndroidCall());

                                    updateCallerName(callObj.getPhoneNumber());

                                }


                            }


                            // Start time of the call
                            if (!phoneNumber.equalsIgnoreCase("")) {


                                NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                                if (notificationManager != null) {
                                    if (notificationManager != null) {
                                        notificationManager.cancel(2);
                                    }
                                }
                                notificationManager.notify(2, getMyActivityNotification("Call in progress...", phoneNumber));

                            }
                            isCallAnswered = true;
//                            Log.e("answerd","call");
                            call_layout.setVisibility(View.GONE);
                            aftercall.setVisibility(View.VISIBLE);
                            profileLayout.setVisibility(View.VISIBLE);
                            callDurationTextView.setVisibility(View.VISIBLE);


//                        }
                            break;

                        case TelephonyManager.CALL_STATE_IDLE: // Call ended


                            if (callStartTime != 0) {
                                stopUpdatingCallDuration(); // Stop updating the duration
                                callStartTime = 0; // Reset call start time
                                callDurationTextView.setText("Call ended"); // Update TextView
//                            Log.e("CallState", "CALL_STATE_IDLE: Call ended");
                            }
                            break;

                        case TelephonyManager.CALL_STATE_RINGING: // Incoming call ringing
//                        Log.e("CallState", "CALL_STATE_RINGING: Incoming call");
                            break;
                    }
                }
            }
        };

        if (telephonyManager != null) {
            telephonyManager.listen(listener, PhoneStateListener.LISTEN_CALL_STATE);
        } else {
            Log.e("TelephonyManager", "TelephonyManager is null");
        }
    }

    private void startUpdatingCallDuration(String phone_number) {
        updateDurationRunnable = new Runnable() {
            @Override
            public void run() {
                if (callStartTime != 0) {
                    long elapsedMillis = System.currentTimeMillis() - callStartTime;
                    String durationText = formatDuration(elapsedMillis);
                    String CallDuration = fetchCallDurationFromCallLog(phone_number);
//                    callDurationTextView.setText(CallDuration); // Update duration on TextView
                    durationHandler.postDelayed(this, 1000); // Update every second
                }
            }
        };
        durationHandler.post(updateDurationRunnable); // Start the runnable
    }

    private void stopUpdatingCallDuration() {
        if (updateDurationRunnable != null) {
            durationHandler.removeCallbacks(updateDurationRunnable); // Stop the handler
        }
    }

    // Helper to format duration in HH:mm:ss or mm:ss
    private String formatDuration(long elapsedMillis) {
        int seconds = (int) (elapsedMillis / 1000) % 60;
        int minutes = (int) ((elapsedMillis / (1000 * 60)) % 60);
        int hours = (int) ((elapsedMillis / (1000 * 60 * 60)) % 24);

        if (hours > 0) {
            return String.format("%02d:%02d:%02d", hours, minutes, seconds);
        } else {
            return String.format("%02d:%02d", minutes, seconds);
        }
    }

    private String fetchCallDurationFromCallLog(String phoneNumber) {
        Cursor cursor = getContentResolver().query(
                CallLog.Calls.CONTENT_URI,
                null,
                CallLog.Calls.NUMBER + " = ?",
                new String[]{phoneNumber},
                CallLog.Calls.DATE + " DESC"
        );
        String duration = "";
        if (cursor != null && cursor.moveToFirst()) {
            int durationIndex = cursor.getColumnIndex(CallLog.Calls.DURATION);
            int typeIndex = cursor.getColumnIndex(CallLog.Calls.TYPE);

            duration = cursor.getString(durationIndex); // Actual duration in seconds
            int callType = cursor.getInt(typeIndex);

            if (callType == CallLog.Calls.OUTGOING_TYPE) {
//                Log.e("CallLog", "Outgoing call duration: " + duration + " seconds");
            } else if (callType == CallLog.Calls.INCOMING_TYPE) {
//                Log.e("CallLog", "Incoming call duration: " + duration + " seconds");
            }

            cursor.close();
        }
        return duration;
    }


    private void ChangeLayout() {
        CallNoteLayout.setVisibility(View.VISIBLE);
        CallLayout.setVisibility(View.GONE);

    }

    private void ChangeBackToCall() {
        CallNoteLayout.setVisibility(View.GONE);
        CallLayout.setVisibility(View.VISIBLE);
        edNote.setText("");
    }


    @RequiresApi(api = Build.VERSION_CODES.S)
    private void CheckDirection(String phone_number, String contact_name, String state, String act, String type) {


        Log.e("check direction", phone_number + "," + contact_name + "," + state + "," + act + "," + type);

        if (act.equalsIgnoreCase("nothing")) {
            Log.e("CheckDirection: ", CallingService.activeCalls.size() + "");
            Log.e("CheckDirection: type ", type + "ffff");

            if (type.equalsIgnoreCase("incoming")) {


                cancelNotification(2);
                NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                notificationManager.notify(2, createincomingCallNotification(phone_number, contact_name, false));


            }
            Log.e("CheckDirection:hold view testing ", CallingService.activeCalls.size() + "");
            if (CallingService.activeCalls.size() > 1) {

                call_layout.setVisibility(View.GONE);
                aftercall.setVisibility(View.VISIBLE);
                holdLayout.setVisibility(View.GONE);

                if (type.equalsIgnoreCase("ongoing")) {
                    for (CallObj call : CallingService.activeCalls) {

                        Log.e("CheckDirection:getohonenumber ", call.getPhoneNumber());
                        if (call.getAndroidCall().getDetails().getState() == Call.STATE_HOLDING) {
                            Log.e("CheckDirection:getohonenumber hold ", call.getPhoneNumber());

                            holdLayout.setVisibility(View.VISIBLE);
                            HolderCallerName.setText(getName(call.getPhoneNumber(), "name"));
                            HolderCallerNumber = call.getPhoneNumber();
                        } else {
                            Log.e("CheckDirection:getohonenumber unhold ", call.getPhoneNumber());

                            call_layout.setVisibility(View.VISIBLE);
                            callDurationTextView.setText("Incoming");
                            callDurationTextView2.setText("Incoming");
                            callerNumb.setText(call.getPhoneNumber());
                            callerName.setText(getName(call.getPhoneNumber(), "name"));
                            callerNumb2.setText(call.getPhoneNumber());
                            callerSim.setText(call.getSim_no());
                            Picasso.get()
                                    .load(Constant.IMAGE_URL + getName(call.getPhoneNumber(), "photo"))
                                    .placeholder(R.drawable.user)
                                    .into(contactImage);

                            startCallTimer(call.getAndroidCall());
                        }
                    }


//                    Log.e("CheckDirection:hold view testing if",CallingService.activeCalls.size()+"" );
//                    Log.e( "CheckDirection: ongoing number", CallingService.activeCalls.get(1).getPhoneNumber());

                } else {
                    Log.e("CheckDirection:hold view testing else", CallingService.activeCalls.size() + "");


                    startCallTimer(CallingService.activeCalls.get(0).getAndroidCall());

                    showIncomingCallPopup(CallingService.activeCalls.get(CallingService.activeCalls.size() - 1).getPhoneNumber(), CallingService.activeCalls.get(CallingService.activeCalls.size() - 1).getName());
                }
//                Toast.makeText(this, CallingService.activeCalls.size()+"", Toast.LENGTH_SHORT).show();

            } else if (CallingService.activeCalls.size() == 0) {
                NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (notificationManager != null) {
                    if (notificationManager != null) {

                        notificationManager.cancel(2);
                    }
                }
            } else {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    if (CallingService.activeCalls.get(0).getAndroidCall().getDetails().getCallDirection() == Call.Details.DIRECTION_INCOMING && CallingService.activeCalls.get(0).getAndroidCall().getDetails().getState() == Call.STATE_RINGING) {

                        Log.e("CheckDirection: state if", state);
                        call_layout.setVisibility(View.VISIBLE);
                        callDurationTextView.setText("Incoming");
                        callDurationTextView2.setText("Incoming");
                        aftercall.setVisibility(View.GONE);
                        holdLayout.setVisibility(View.GONE);

                    } else if (CallingService.activeCalls.get(0).getAndroidCall().getDetails().getCallDirection() == Call.Details.DIRECTION_OUTGOING) {
                        Log.e("CheckDirection: state else ", state);
                        call_layout.setVisibility(View.GONE);
                        aftercall.setVisibility(View.VISIBLE);
                        holdLayout.setVisibility(View.GONE);
                    } else {
                        call_layout.setVisibility(View.GONE);
                        aftercall.setVisibility(View.VISIBLE);
                        holdLayout.setVisibility(View.GONE);
                    }
                }

                callerNumb.setText(CallingService.activeCalls.get(0).getPhoneNumber());
                callerName.setText(getName(CallingService.activeCalls.get(0).getPhoneNumber(), "name"));
                callerNumb2.setText(CallingService.activeCalls.get(0).getPhoneNumber());
                callerSim.setText(CallingService.activeCalls.get(0).getSim_no());
                Picasso.get()
                        .load(Constant.IMAGE_URL + getName(CallingService.activeCalls.get(0).getPhoneNumber(), "photo"))
                        .placeholder(R.drawable.user)
                        .into(contactImage);
                action = "";
            }

        } else if (Integer.parseInt(state) == Call.Details.DIRECTION_INCOMING) {
            // Incoming call
            Log.e("CallingService1 ", "Incoming call");


            NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);


            if (type.equalsIgnoreCase("silent")) {
                notificationManager.notify(2, createincomingCallNotification(phone_number, contact_name, false));
            } else {
                notificationManager.notify(2, createincomingCallNotification(phone_number, contact_name, true));
            }

            if (CallingService.activeCalls.size() > 1) {
                Log.e("CallingService1 ", "Incoming cal if 1");
                bannerViewPager.setVisibility(View.VISIBLE);
                Call parentCall = CallingService.activeCalls.get(0).getAndroidCall();

                // Get the list of child details
                List<Call> childrenDetails = getChildrenDetailsAsCallObj(parentCall);

                // Pass it to bannerViewPager.create()
                bannerViewPager.create(childrenDetails);
                holdLayout.setVisibility(View.GONE);
                mergeCall.setVisibility(View.GONE);
                aftercall.setVisibility(View.VISIBLE);
                call_layout.setVisibility(View.GONE);
                profileLayout.setVisibility(View.GONE);
            } else if (CallingService.activeCalls.size() == 1 && (CallingService.activeCalls.get(0).getAndroidCall().getDetails().getCallCapabilities() & Call.Details.CAPABILITY_MANAGE_CONFERENCE) != 0) {
                Log.e("CallingService1 ", "Incoming cal if else 2");
                bannerViewPager.setVisibility(View.VISIBLE);
                Call parentCall = CallingService.activeCalls.get(0).getAndroidCall();

                // Get the list of child details
                List<Call> childrenDetails = getChildrenDetailsAsCallObj(parentCall);

                // Pass it to bannerViewPager.create()
                bannerViewPager.create(childrenDetails);
                holdLayout.setVisibility(View.GONE);
                mergeCall.setVisibility(View.GONE);
                aftercall.setVisibility(View.VISIBLE);
                call_layout.setVisibility(View.GONE);
                profileLayout.setVisibility(View.GONE);

            } else if (CallingService.activeCalls.size() == 1 && (CallingService.activeCalls.get(0).getAndroidCall().getDetails().getCallProperties() & Call.Details.PROPERTY_CONFERENCE) != 0) {
                Log.e("CallingService1 ", "Incoming cal if else 3");
                aftercall.setVisibility(View.VISIBLE);
                call_layout.setVisibility(View.GONE);
                callerName.setText("Conference Call");

                bannerViewPager.setVisibility(View.GONE);
                mergeCall.setVisibility(View.GONE);
                profileLayout.setVisibility(View.VISIBLE);
            } else {
                Log.e("CallingService1 ", "Incoming cal else 4");

                aftercall.setVisibility(View.GONE);
                call_layout.setVisibility(View.VISIBLE);
                callDurationTextView.setText("Incoming");
                callDurationTextView2.setText("Incoming");
                bannerViewPager.setVisibility(View.GONE);
                mergeCall.setVisibility(View.GONE);
                profileLayout.setVisibility(View.VISIBLE);
//                Toast.makeText(CallActivity.this, "else  4 check directions", Toast.LENGTH_SHORT).show();

            }


        } else if (Integer.parseInt(state) == Call.Details.DIRECTION_OUTGOING) {
            // Outgoing call
            Log.e("CallingService2", "Outgoing call");
            aftercall.setVisibility(View.VISIBLE);
            call_layout.setVisibility(View.GONE);
            if (CallingService.activeCalls.size() > 1) {
                holdLayout.setVisibility(View.VISIBLE);
                CallHoldPopup(CallingService.activeCalls.get(0));
                updateCallerName(phone_number);

                Log.e("CallingService1 ", "DIRECTION_OUTGOING ");
            }
            updateCallerName(phone_number);
            NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

            notificationManager.notify(2, getMyActivityNotification("Call in progress...", phone_number));

        }

    }

    public void sendRejectMessage(String phoneNumber, String message) {
        SmsManager smsManager = SmsManager.getDefault();
        smsManager.sendTextMessage(phoneNumber, null, message, null, null);
        EndCall();
    }

//    private void HoldCall() {
//        if (isHold) {
//            isHold = false;
//
//            if (CallingService.activeCalls.size() > 0) {
//
//                for (CallObj call : CallingService.activeCalls) {
//
//                    if (call.getAndroidCall().getState() == Call.STATE_HOLDING) {
//
//                        call.getAndroidCall().unhold();
//                        Log.e("object of call ", call.getAndroidCall().getState()+"");
//
//                        call.setIs_call_Hold(false);
////                        Toast.makeText(this, "Call activated for: ", Toast.LENGTH_SHORT).show();
//
//                    }
//                }
//            }
//        } else {
//            isHold = true;
//
//            if (CallingService.activeCalls.size() > 0) {
//
//                for (CallObj call : CallingService.activeCalls) {
//                    if (call.getAndroidCall().getState() == Call.STATE_ACTIVE) {
//
//                        call.getAndroidCall().unhold();
//                        Log.e("object of call ", call.getAndroidCall().getState()+"");
//                        call.setIs_call_Hold(true);
////                        Toast.makeText(this, "Call activated for: ", Toast.LENGTH_SHORT).show();
//
//                    }
//                }
//            }
//        }
//
//    }


    private void HoldCall() {


        CallObj call = null;

        Log.e("call hold phno", phone_number);

        for (int i = 0; i < CallingService.activeCalls.size(); i++) {
            CallObj callObj = CallingService.activeCalls.get(i);


            if (callObj.getPhoneNumber().equals(phone_number))
                call = callObj;

        }


        if (isHold) {
            isHold = false;

            call.getAndroidCall().unhold();


        } else {
            isHold = true;

            call.getAndroidCall().hold();


        }

    }


    public void MergeAllCall() {
        if (CallingService.activeCalls.size() < 1) {
            Log.e("CallingService", "No active calls to merge.");
            return;
        }

        Call call = CallingService.activeCalls.get(0).getAndroidCall();
        if (call == null) {
            Log.e("CallingService", "Call is null.");
            return;
        }

        // Manage conferenceable calls
        manageConferenceCall(call);

        //  call.conference(CallingService.activeCalls.get(1).getAndroidCall());

        // If the call is now a conference, extract participants
        if (isConference(call)) {
            extractConferenceParticipants(call);
        } else {
            Log.e("CallingService", "Call could not be converted into a conference.");
        }
    }

    public void extractConferenceParticipants(Call conferenceCall) {
        if (!isConference(conferenceCall)) {
            Log.e("ConferenceCall", "The given call is not a conference call.");
            return;
        }

        // Retrieve participants of the conference
        List<Call> participants = conferenceCall.getChildren();
        if (participants != null && !participants.isEmpty()) {
            for (Call participant : participants) {
                String phoneNumber = "";
                Log.e("extractConferenceParticipants: ", participant.getDetails().toString());
                if (participant.getDetails().getHandle() != null) {
                    phoneNumber = participant.getDetails().getHandle().getSchemeSpecificPart();
                }
                String contactName = null;
                if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.R) {
                    contactName = participant.getDetails().getContactDisplayName();
                }
                Log.e("ConferenceCall", "Participant: " + phoneNumber + " (" + contactName + ")");
            }
        } else {
            Log.e("ConferenceCall", "No participants found in the conference.");
        }
    }

    public void manageConferenceCall(Call call) {
        if (call == null) {
            Log.e("ConferenceCall", "Call is null.");
            return;
        }

        // Retrieve conferenceable calls
        List<Call> conferenceableCalls = call.getConferenceableCalls();
        if (!conferenceableCalls.isEmpty()) {
            // Merge with the first conferenceable call
            try {
                call.conference(conferenceableCalls.get(0));


                Log.e("ConferenceCall", "Merged calls into a conference.");
            } catch (Exception e) {
                Log.e("ConferenceCall", "Failed to merge calls: " + e.getMessage());
            }
        } else {
            // Use mergeConference() if capability allows
            if (hasCapability(call, Call.Details.CAPABILITY_MERGE_CONFERENCE)) {
                try {
                    call.mergeConference();
                    Log.e("ConferenceCall", "Merged conference successfully.");
                } catch (Exception e) {
                    Log.e("ConferenceCall", "Failed to merge conference: " + e.getMessage());
                }
            } else {
                Log.e("ConferenceCall", "No conferenceable calls and merging capability is missing.");
            }
        }
    }

    private void InitBroadCast() {

        finishActivityReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                Log.e("onReceive: ", Objects.requireNonNull(intent.getAction()));
                if (intent.getAction().equals(CallingService.BROADCAST_ACTION_FINISH_ACTIVITY)) {
                    // Finish the activity
                    finish();
                    cancelNotification(1);

                }


            }
        };
        LocalBroadcastManager.getInstance(this)
                .registerReceiver(finishActivityReceiver, new IntentFilter(CallingService.BROADCAST_ACTION_FINISH_ACTIVITY));

    }

    public static boolean isConference(Call call) {
        if (call != null && call.getDetails() != null) {
            return call.getDetails().hasProperty(Call.Details.PROPERTY_CONFERENCE);
        }
        return false;
    }

    public static boolean hasCapability(Call call, int capability) {
        if (call != null && call.getDetails() != null) {
            return (call.getDetails().getCallCapabilities() & capability) != 0;
        }
        return false;
    }

    private void EndCall() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {


            TelecomManager telecomManager = (TelecomManager) getSystemService(Context.TELECOM_SERVICE);
            if (telecomManager != null) {
                if (ActivityCompat.checkSelfPermission(this, Manifest.permission.ANSWER_PHONE_CALLS) != PackageManager.PERMISSION_GRANTED) {

                    return;
                }
                if (proximitySensor != null) {
                    sensorManager.unregisterListener(this);
                }

                telecomManager.endCall();
                finish();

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
                TelephonyManager telephonyManager = (TelephonyManager) getSystemService(Context.TELEPHONY_SERVICE);
                if (telephonyManager != null) {
                    Class<?> telephonyClass = Class.forName(telephonyManager.getClass().getName());
                    java.lang.reflect.Method getITelephony = telephonyClass.getDeclaredMethod("getITelephony");
                    getITelephony.setAccessible(true);
                    Object iTelephony = getITelephony.invoke(telephonyManager);

                    Class<?> iTelephonyClass = Class.forName(iTelephony.getClass().getName());
                    java.lang.reflect.Method endCallMethod = iTelephonyClass.getDeclaredMethod("endCall");
                    endCallMethod.invoke(iTelephony);
                    finish();
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }

    //    private void toggleLoudspeaker() {
//        boolean isLoudspeakerOn = audioManager.isSpeakerphoneOn();
//        Log.e("isSpeakerphoneOn_from_toggle", isLoudspeakerOn + "");
//
//
//        Drawable drawable = getResources().getDrawable(R.drawable.speaker_w);
//        Drawable drawable2 = getResources().getDrawable(R.drawable.speaker);
//        if (isLoudspeakerOn) {
//            inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_EARPIECE);
////            Toast.makeText(getApplicationContext(),"Speaker ON",Toast.LENGTH_LONG).show();
//            Imgspeaker.setImageDrawable(drawable2);
//            Imgspeaker2.setImageDrawable(drawable2);
//        } else {
//            Imgspeaker.setImageDrawable(drawable);
//            Imgspeaker2.setImageDrawable(drawable);
//            inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_SPEAKER);
////            Toast.makeText(getApplicationContext(),"Speaker Off",Toast.LENGTH_LONG).show();
//        }
//
//        audioManager.setSpeakerphoneOn(!isLoudspeakerOn);
//
//    }
    private void toggleLoudspeaker() {
        AudioManager audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        boolean isLoudspeakerOn = audioManager.isSpeakerphoneOn();
        Log.e("isSpeakerphoneOn_from_toggle", isLoudspeakerOn + "");

        // Initialize Bluetooth Adapter to check if Bluetooth is connected
        BluetoothAdapter bluetoothAdapter = BluetoothAdapter.getDefaultAdapter();
        Log.e("toggleLoudspeaker: ", "1");

        if (bluetoothAdapter != null && bluetoothAdapter.isEnabled()) {
            // Bluetooth is enabled, check if any Bluetooth device is connected
            Log.e("toggleLoudspeaker: ", "2");

            getBluetoothHeadsetService(new BluetoothHeadsetCallback() {
                @Override
                public void onBluetoothHeadsetConnected(BluetoothHeadset bluetoothHeadset) {
                    Log.e("toggleLoudspeaker: ", "3");

                    if (ActivityCompat.checkSelfPermission(CallActivity.this, Manifest.permission.BLUETOOTH_CONNECT) != PackageManager.PERMISSION_GRANTED) {
                        // TODO: Handle permission request
                        Log.e( "onBluetoothHeadsetConnected: ","2222" );
                        return;
                    }

                    List<BluetoothDevice> connectedDevices = bluetoothHeadset.getConnectedDevices();
                    if (connectedDevices != null && !connectedDevices.isEmpty()) {
                        Log.e("toggleLoudspeaker: ", "5");

                        // Add Bluetooth devices to audio route options
                        showAudioRouteDialog(isLoudspeakerOn, connectedDevices);
                        return;  // Exit the method, do not toggle loudspeaker if Bluetooth is connected
                    } else {
                        Log.e("toggleLoudspeaker: ", "No Bluetooth devices connected");
                        toggleAudioRoute(isLoudspeakerOn, audioManager);  // Switch between earphone and speaker directly
                    }
                }

                @Override
                public void onBluetoothHeadsetDisconnected() {
                    Log.e("toggleLoudspeaker: ", "Bluetooth Headset Disconnected");
                    // No Bluetooth headset is connected, show dialog with options
//                    showAudioRouteDialog(isLoudspeakerOn, null);
                    toggleAudioRoute(isLoudspeakerOn, audioManager);

                }
            });
        } else {
            Log.e("toggleLoudspeaker: ", "Bluetooth not enabled");
            // Bluetooth is not enabled, show dialog with available audio routes
            showAudioRouteDialog(isLoudspeakerOn, null);
        }
    }

    private void getBluetoothHeadsetService(final BluetoothHeadsetCallback callback) {
        BluetoothAdapter bluetoothAdapter = BluetoothAdapter.getDefaultAdapter();
        if (bluetoothAdapter != null) {
            bluetoothAdapter.getProfileProxy(this, new BluetoothProfile.ServiceListener() {
                @Override
                public void onServiceConnected(int profile, BluetoothProfile proxy) {
                    if (profile == BluetoothProfile.HEADSET) {
                        BluetoothHeadset bluetoothHeadset = (BluetoothHeadset) proxy;
                        callback.onBluetoothHeadsetConnected(bluetoothHeadset); // Notify callback when service is connected
                    }
                }

                @Override
                public void onServiceDisconnected(int profile) {
                    if (profile == BluetoothProfile.HEADSET) {
                        callback.onBluetoothHeadsetDisconnected(); // Notify callback when service is disconnected
                    }
                }
            }, BluetoothProfile.HEADSET);
        } else {
            callback.onBluetoothHeadsetDisconnected(); // Notify callback if Bluetooth is not available
        }
    }

    public interface BluetoothHeadsetCallback {
        void onBluetoothHeadsetConnected(BluetoothHeadset bluetoothHeadset);
        void onBluetoothHeadsetDisconnected();
    }

    private void toggleAudioRoute(boolean isLoudspeakerOn, AudioManager audioManager) {
        // If there are only two modes (speaker and earphones), switch between them without a popup
        if (isLoudspeakerOn) {
            // If speaker is currently on, switch to earphones
            inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_EARPIECE);
            Imgspeaker.setImageDrawable(getResources().getDrawable(R.drawable.earphone));  // Update the icon to earphones
            Imgspeaker2.setImageDrawable(getResources().getDrawable(R.drawable.earphone));  // Update the icon to earphones
        } else {
            // If earphones are currently on, switch to speaker
            inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_SPEAKER);
            Imgspeaker.setImageDrawable(getResources().getDrawable(R.drawable.speaker));  // Update the icon to speaker
            Imgspeaker2.setImageDrawable(getResources().getDrawable(R.drawable.speaker));  // Update the icon to speaker
        }

        // Toggle speakerphone on/off
        audioManager.setSpeakerphoneOn(!isLoudspeakerOn);
    }



    private void showAudioRouteDialog(boolean isLoudspeakerOn, List<BluetoothDevice> connectedDevices) {
        final List<String> audioRoutes = new ArrayList<>();
        final AudioManager audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);

        // Add available audio sources
        if (audioManager.isSpeakerphoneOn()) {
            audioRoutes.add("Speakerphone");
        }
        if (audioManager.isWiredHeadsetOn()) {
            audioRoutes.add("Wired Earphones");
        }
        if (!audioRoutes.contains("Speakerphone")){
            audioRoutes.add("Speakerphone");
        }


        audioRoutes.add("Earphones");

        // Add Bluetooth devices to the list if any are connected
        if (connectedDevices != null && !connectedDevices.isEmpty()) {
            for (BluetoothDevice device : connectedDevices) {
                if (ActivityCompat.checkSelfPermission(this, Manifest.permission.BLUETOOTH_CONNECT) != PackageManager.PERMISSION_GRANTED) {
                    // TODO: Consider calling
                    //    ActivityCompat#requestPermissions
                    // here to request the missing permissions, and then overriding
                    //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
                    //                                          int[] grantResults)
                    // to handle the case where the user grants the permission. See the documentation
                    // for ActivityCompat#requestPermissions for more details.
                    return;
                }
                audioRoutes.add( device.getName());
            }
        }

        // Show the audio source options in a dialog
        AlertDialog.Builder builder = new AlertDialog.Builder(this);
        builder.setTitle("Select Audio Route");

        // Convert the list into a String array
        String[] audioRoutesArray = audioRoutes.toArray(new String[0]);
        builder.setItems(audioRoutesArray, (dialog, which) -> {
            String selectedRoute = audioRoutesArray[which];
            Log.e("toggleLoudspeaker: ", "Selected Route: " + selectedRoute);

            // Switch audio route based on the selected source
            switch (selectedRoute) {
                case "Speakerphone":
                    setAudioRouteToSpeaker(isLoudspeakerOn);
                    break;
                case "Wired Earphones":
                    setAudioRouteToEarphones();
                    break;
                case "Earphones":
                    setAudioRouteToEarphones(); // Treat as wired earphones even if not connected
                    break;
                default:
                    setAudioRouteToBluetooth();
                    break;
            }
        });

        builder.setCancelable(true);
        builder.show();
    }

    private void setAudioRouteToSpeaker(boolean isLoudspeakerOn) {
        AudioManager audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);

//        if (isLoudspeakerOn) {
//            inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_EARPIECE);
//            Imgspeaker.setImageDrawable(getResources().getDrawable(R.drawable.speaker));
//            Imgspeaker2.setImageDrawable(getResources().getDrawable(R.drawable.speaker));
//        } else {
//            inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_SPEAKER);
//            Imgspeaker.setImageDrawable(getResources().getDrawable(R.drawable.speaker));
//            Imgspeaker2.setImageDrawable(getResources().getDrawable(R.drawable.speaker));
//        }
        Imgspeaker.setImageDrawable(getResources().getDrawable(R.drawable.speaker));
        Imgspeaker2.setImageDrawable(getResources().getDrawable(R.drawable.speaker));
//        audioManager.setSpeakerphoneOn(!isLoudspeakerOn);
        inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_SPEAKER);
    }

    private void setAudioRouteToEarphones() {
        AudioManager audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        // Turn off speakerphone
        audioManager.setSpeakerphoneOn(false);
        // Ensure Bluetooth SCO is off if switching to wired earphones
        audioManager.setBluetoothScoOn(false);

        // Update the icon to indicate earphone mode
        Imgspeaker.setImageDrawable(getResources().getDrawable(R.drawable.earphone));
        Imgspeaker2.setImageDrawable(getResources().getDrawable(R.drawable.earphone));

        inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_EARPIECE);
    }

    private void setAudioRouteToBluetooth() {
        AudioManager audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        // Route audio to Bluetooth device
        inCallServiceInstance.setAudioRoute(CallAudioState.ROUTE_BLUETOOTH);
        audioManager.setSpeakerphoneOn(false); // Turn off speakerphone
        audioManager.setBluetoothScoOn(true); // Enable Bluetooth SCO
        audioManager.startBluetoothSco();

        // Update the icon to Bluetooth
        Imgspeaker.setImageDrawable(getResources().getDrawable(R.drawable.bluetooth));
        Imgspeaker2.setImageDrawable(getResources().getDrawable(R.drawable.bluetooth));
    }

    private void InitView() {

        // Initialize UI components
        contactImage = findViewById(R.id.contactImage);
        HolderCallerName=findViewById(R.id.hold_user_name);
        ReturnToCall=findViewById(R.id.top_to_return_call);
        HoldProfileImage = findViewById(R.id.hold_profile_image);
        EndHoldCall=findViewById(R.id.end_hold_call_button);
        HoldStatus = findViewById(R.id.call_status);
        aftercall = findViewById(R.id.aftercall);
        PickCall = findViewById(R.id.accept_button);
        call_layout = findViewById(R.id.call_layout);
        muteButton = findViewById(R.id.muteButton);
        callDurationTextView = findViewById(R.id.callDurationTextView);
        callerName = findViewById(R.id.callerName);
        callerName2 = findViewById(R.id.callerName2);
        callerNumb = findViewById(R.id.callerNumb);
        callerNumb2 = findViewById(R.id.callerNumb2);
        loudspeakerButton = findViewById(R.id.loudspeakerButton);
        Imgspeaker = findViewById(R.id.Imgspeaker);
        Imgspeaker2 = findViewById(R.id.Imgspeaker2);
        callEnd = findViewById(R.id.callEnd);
        callHold = findViewById(R.id.callHold);
        callswipe=findViewById(R.id.callswipe);
        profileLayout=findViewById(R.id.profileLayout);
        holdLayout=findViewById(R.id.holdLayout);
        send_icon_1 = findViewById(R.id.send_icon_1);
        RejectCall = findViewById(R.id.reject_button);
        mute_button = findViewById(R.id.mute_button);
        CVRemind = findViewById(R.id.CVRemind);
        CvCallnote = findViewById(R.id.CvCallnote);
        CallNoteLayout = findViewById(R.id.call_note_layout);
        lvSendNote = findViewById(R.id.lvSendNote);
        callerSim=findViewById(R.id.callerSim);
        lvSaveNote=findViewById(R.id.lvSaveNote);
        edNote = findViewById(R.id.edNote);
        CallLayout = findViewById(R.id.CallLayout);
        BackToCall = findViewById(R.id.back_to_call);
        callDurationTextView2 = findViewById(R.id.callDurationTextView2);
        spinnerText = findViewById(R.id.spinnerText);
        LvHold = findViewById(R.id.LvHold);
        LvMute = findViewById(R.id.LvMute);
        LvCallend = findViewById(R.id.LvCallend);
        LvSpeakeer = findViewById(R.id.LvSpeakeer);
        CVlocation = findViewById(R.id.CvLocation);
        CVaddCall = findViewById(R.id.CVaddCall);
        CVDialpad = findViewById(R.id.cdDialPad);

        HoldLayoutContainer = findViewById(R.id.name_status_container);
        call_layout.setVisibility(View.GONE);

        mergeCall=findViewById(R.id.mergeCall);
        mergeCall.setVisibility(View.GONE);
        // Initialize handler for delayed actions
        handler = new Handler(Looper.getMainLooper());

//        contactImage = findViewById(R.id.contactImage);
//        gifImageView = findViewById(R.id.gifImageView);
//
//        // Load the GIF using Glide
//        Glide.with(this)
//                .asGif()
//                .load(R.drawable.profileeeee)  // Replace with your uploaded gif file
//                .diskCacheStrategy(DiskCacheStrategy.ALL)
//                .into(gifImageView);

        mergeCall.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if(CallingService.activeCalls.size() >1)
                {
                    MergeAllCall();
                    bannerViewPager.setVisibility(View.VISIBLE);

                    Call parentCall = CallingService.activeCalls.get(0).getAndroidCall();
                    CallingService.activeCalls.get(0).setName("Conference Call");
                    List<Call> childrenDetails = getChildrenDetailsAsCallObj(parentCall);

                    // Pass it to bannerViewPager.create()
                    bannerViewPager.create(childrenDetails);
                    holdLayout.setVisibility(View.GONE);
                    mergeCall.setVisibility(View.GONE);
                    aftercall.setVisibility(View.VISIBLE);
                    call_layout.setVisibility(View.GONE);
                    profileLayout.setVisibility(View.GONE);
                }
                else
                {
                    bannerViewPager.setVisibility(View.GONE);
                    holdLayout.setVisibility(View.VISIBLE);
                    mergeCall.setVisibility(View.VISIBLE);
                    aftercall.setVisibility(View.GONE);
                    call_layout.setVisibility(View.VISIBLE);
                    callDurationTextView.setText("Incoming");
                    callDurationTextView2.setText("Incoming");
                    profileLayout.setVisibility(View.VISIBLE);

                }

            }
        });

        EndHoldCall.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                for (int i = 0; i < CallingService.activeCalls.size(); i++) {
                    CallObj callObj = CallingService.activeCalls.get(i);

                    if (callObj != null && callObj.getAndroidCall().getState() == Call.STATE_HOLDING) {

                        endCallAndResumeNext(callObj.getPhoneNumber());
                    }

                }


            }
        });
    }

    private List<Call> getChildrenDetailsAsCallObj(Call parentCall) {
        List<Call> callObjList = new ArrayList<>();

        // Check if the parent call has children
        if (parentCall != null && parentCall.getChildren() != null && parentCall.getChildren().size() > 0) {
            List<Call> children = parentCall.getChildren();

            // Iterate through each child call
            for (Call childCall : children) {
                // Get the phone number
                String phoneNumber = childCall.getDetails().getHandle().getSchemeSpecificPart();


                // Add the CallObj to the list
                callObjList.add(childCall);
            }
        }

        return callObjList; // Return the list of CallObj
    }


    private String getPhoneNumberFromCall(Call call) {
        if (call.getDetails().getHandle() != null) {
            return call.getDetails().getHandle().getSchemeSpecificPart(); // Extracts the actual phone number
        }
        return "Unknown";
    }

    public void endCallAndResumeNext(String holderCallerNumber) {
        // Find the call to end
        Call callToEnd = null;
        int callToEndIndex = -1;



        if(CallingService.activeCalls.size() == 1)
        {
            EndCall();
        }

        for (int i = 0; i < CallingService.activeCalls.size(); i++) {
            CallObj callObj = CallingService.activeCalls.get(i);
            Log.e("endCallAndResumeNext: ",callObj.getPhoneNumber() );
            if (callObj.getPhoneNumber().equals("Conference Call")) {
                Call parentCall = callObj.getAndroidCall();
                List<Call> childrenDetails = getChildrenDetailsAsCallObj(parentCall);
                for (Call childCall : childrenDetails) {
                    String childNumber = getPhoneNumberFromCall(childCall);
                    Log.e("Checking child call", "Child number: " + childNumber);

                    if (childNumber.equals(holderCallerNumber)) {
                        callToEnd = childCall;
                        callToEndIndex = i;
                        break;
                    }
                }


            }else if (callObj.getPhoneNumber().equals(holderCallerNumber)) {
                callToEnd = callObj.getAndroidCall();
                callToEndIndex = i;
                break;
            }
        }

        if (callToEnd == null) {
            Log.e("CallingService", "Call with number " + holderCallerNumber + " not found.");
            return;
        }

        // Disconnect the identified call
        callToEnd.disconnect();
        Log.d("CallingService", "Call ended: " + holderCallerNumber);

        // Remove the call from the active calls list
        CallingService.activeCalls.remove(callToEndIndex);

        // Resume the next cndcall if available
        if (CallingService.activeCalls.size() < 2) {


            if (!CallingService.activeCalls.isEmpty()) {
                CallObj nextCallObj = CallingService.activeCalls.get(0); // Get the first remaining call
                Call nextCall = nextCallObj.getAndroidCall();
                holdLayout.setVisibility(View.GONE);
                callerName.setText(getName(nextCallObj.getPhoneNumber(),"name"));
                Picasso.get()
                        .load(Constant.IMAGE_URL + getName(nextCallObj.getPhoneNumber(),"photo"))
                        .placeholder(R.drawable.user)
                        .into(contactImage);

                profileLayout.setVisibility(View.VISIBLE);
                call_layout.setVisibility(View.GONE);
                aftercall.setVisibility(View.GONE);
                mergeCall.setVisibility(View.GONE);
                callerNumb.setText(nextCallObj.getPhoneNumber());
                callerSim.setText(nextCallObj.getSim_no());
                if (nextCall != null && nextCall.getState() == Call.STATE_HOLDING) {
                    nextCall.unhold();
                    NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

                    notificationManager.notify(2, getMyActivityNotification("Call in progress...", nextCallObj.getPhoneNumber()));


                    Log.e("CallingService", "Resumed call with number: " + nextCallObj.getPhoneNumber());
                } else if (nextCall != null) {
                    Log.e("CallingService", "Next call is not on hold. No need to resume.");

                    NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

                    notificationManager.notify(2, getMyActivityNotification("Call in progress...", nextCallObj.getPhoneNumber()));


                }
                startCallTimer(nextCall);


            } else {
                Log.e("CallingService", "No active calls remaining to resume.");
            }
        }else{
//            Toast.makeText(this, "3rd Call removed", Toast.LENGTH_SHORT).show();
            Log.e("endCallAndResumeNext: ","3rd Call removed" );
            CallObj nextCallObj = CallingService.activeCalls.get(1); // Get the first remaining call
            Call nextCall = nextCallObj.getAndroidCall();

            aftercall.setVisibility(View.VISIBLE);
            holdLayout.setVisibility(View.VISIBLE);

            mergeCall.setVisibility(View.VISIBLE);

            if (nextCall != null && nextCall.getState() == Call.STATE_HOLDING) {
                nextCall.unhold();
                NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

                notificationManager.notify(2, getMyActivityNotification("Call in progress...", nextCallObj.getPhoneNumber()));


                Log.d("CallingService", "Resumed call with number: " + nextCallObj.getPhoneNumber());
            } else if (nextCall != null) {
                Log.d("CallingService", "Next call is not on hold. No need to resume.");

                NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

                notificationManager.notify(2, getMyActivityNotification("Call in progress...", nextCallObj.getPhoneNumber()));

            }



        }
    }


//    private Notification getMyActivityNotification(String text,String phone_number,String contact_name) {
//        Intent notificationIntent = new Intent(this, CallActivity.class);
//        notificationIntent.putExtra("phone_number", phone_number);
//        notificationIntent.putExtra("state", "1");
//        notificationIntent.putExtra("action", "nothing");
//        notificationIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
//        notificationIntent.putExtra("contact_name", Objects.requireNonNullElse(contact_name, phone_number));
//
//        PendingIntent pendingIntent = PendingIntent.getActivity(this, 0, notificationIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
//
//        Intent rejectIntent = new Intent(this, CallActivity.class);
//        rejectIntent.putExtra("phone_number", phone_number);
//        rejectIntent.putExtra("action", "reject");
//        rejectIntent .putExtra("state", "-1");
//        rejectIntent.putExtra("contact_name", Objects.requireNonNullElse(contact_name, phone_number));
//        rejectIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
//
//// PendingIntents for Accept and Reject
//        PendingIntent rejectPendingIntent = PendingIntent.getActivity(this, 2, rejectIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
//
//// Notification with Actions
//
//        Log.e( "getMyActivityNotification: name",contact_name );
//        Log.e("getMyActivityNotification: number",phone_number );
//        String name="";
//        if (contact_name.length()>0) {
//            name = Objects.requireNonNullElse(contact_name, phone_number);
//        }else {
//            name=phone_number;
//        }
//
//        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.S) {
//            Person incomingCaller = new Person.Builder()
//                    .setName(name)
//                    .setImportant(true)
//                    .build();
//
//            return new Notification.Builder(this, CHANNEL_ID)
//                    .setContentIntent(pendingIntent)
//                    .setSmallIcon(R.drawable.phone) // Replace with your call icon
//                    .setStyle(Notification.CallStyle.forOngoingCall(incomingCaller,rejectPendingIntent))
//                    .setCategory(Notification.CATEGORY_CALL)
//                    .setAutoCancel(false)
//                    .setFullScreenIntent(pendingIntent, true) // This shows the call UI immediately
//                    .setPriority(Notification.PRIORITY_HIGH)
//                    .setOngoing(true)
//                    .build();
//        }
//
//// For older Android versions, add custom buttons for Accept and Reject
//        return new NotificationCompat.Builder(this, CHANNEL_ID)
//                .setContentIntent(pendingIntent)
//                .setSmallIcon(R.drawable.phone)
//                .setPriority(NotificationCompat.PRIORITY_MAX)
//                .setCategory(NotificationCompat.CATEGORY_CALL)
//                .setAutoCancel(false)
//                .setFullScreenIntent(pendingIntent, true) // Ensures notification appears on top
//
//                .setOngoing(true)
//                .build();
//    }



    private Notification getMyActivityNotification(String text,String phone) {
        Log.e("getMyActivityNotification:phone ",phone + ","+contact_name );
        String name = getName(phone,"name");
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
        rejectIntent .putExtra("state", "-1");
        rejectIntent.putExtra("type", "");
        rejectIntent.putExtra("contact_name", Objects.requireNonNullElse(name, phone));
        rejectIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);

        PendingIntent rejectPendingIntent = PendingIntent.getActivity(this, 2, rejectIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        String names="";

        if (!TextUtils.isEmpty(name)) {
            names = name.trim(); // Ensure no spaces-only name
        } else if (!TextUtils.isEmpty(name)) {
            names = phone; // Use phone number if name is empty
        } else {
            names = "Unknown Caller"; // Fallback in case both are empty
        }
        long connectTimeMillis=0;
        for (CallObj call : CallingService.activeCalls) {
            if (call.getPhoneNumber().equalsIgnoreCase(phone)){
                Call callobj=call.getAndroidCall();
                connectTimeMillis = callobj.getDetails().getConnectTimeMillis();
            }

        }


//        Toast.makeText(getApplicationContext(),connectTimeMillis+"",Toast.LENGTH_LONG).show();



        long durationMillis=0;


        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.S) {
            Person incomingCaller = new Person.Builder()
                    .setName(names)
                    .setImportant(true)
                    .build();

            Notification.Builder builder =  new Notification.Builder(this, CHANNEL_ID_ONGOING)
                    .setContentIntent(pendingIntent)
                    .setSmallIcon(R.drawable.phone) // Replace with your call icon
                    .setStyle(Notification.CallStyle.forOngoingCall(incomingCaller,rejectPendingIntent))
                    .setCategory(Notification.CATEGORY_CALL)
                    .setAutoCancel(false)
                    .setUsesChronometer(true)
                    .setWhen(connectTimeMillis)
                    .setPriority(Notification.PRIORITY_HIGH) // Show at top of notifications
                    .setVisibility(Notification.VISIBILITY_PUBLIC) // Show on lock screen
                    .setFullScreenIntent(pendingIntent, true) // This shows the call UI immediately
                    .setOngoing(true);


            if(connectTimeMillis == 0)
            {
                builder.setUsesChronometer(false);
            }


            return builder.build();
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
    private void answerCall(String number) {


        isCallAnswered = true;
//        Log.e("answerd","call");
        call_layout.setVisibility(View.GONE);
        aftercall.setVisibility(View.VISIBLE);
        profileLayout.setVisibility(View.VISIBLE);
        acceptCall();

        callDurationTextView.setVisibility(View.VISIBLE);

        for (CallObj call : CallingService.activeCalls) {
            if (call.getPhoneNumber().equalsIgnoreCase(number)){
                Call callobj=call.getAndroidCall();
                Log.e( "answerCall: ",call.getPhoneNumber()+"   "+number );
                startCallTimer(callobj);
            }
        }

        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (notificationManager != null) {
            if (notificationManager != null) {
                notificationManager.cancel(2);
            }
        }
        notificationManager.notify(2, getMyActivityNotification("Call in progress...",number));
    }


    // Method to accept an incoming call
    @RequiresApi(api = Build.VERSION_CODES.O)
    private void acceptCall() {
        if (telecomManager != null) {
            // Check if there's an incoming call
            if (ActivityCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
                return;
            }
            if (telecomManager != null) {
                for (CallObj call : CallingService.activeCalls) {
                    if (call.getAndroidCall().getState() == Call.STATE_ACTIVE) {
                        call.getAndroidCall().hold();
                    }
                }
            }
            if (telecomManager.isInCall()) {
                // Get the active calls
                for (PhoneAccountHandle account : telecomManager.getCallCapablePhoneAccounts()) {


                    Log.e("accepted","ringing call");
                    telecomManager.acceptRingingCall();
//                    CallingService.activeCalls.get(0).getAndroidCall().hold();
                    break;
                }
            }

        }
    }


    @Override
    protected void onDestroy() {
        super.onDestroy();
        // Unregister listeners to avoid memory leaks or unwanted behavior
        Log.e("onDestroy", "Unregistering sensor and other listeners");

        telephonyManager.listen(phoneStateListener, PhoneStateListener.LISTEN_NONE);
        LocalBroadcastManager.getInstance(this).unregisterReceiver(finishActivityReceiver);
        LocalBroadcastManager.getInstance(this).unregisterReceiver(newCallReceiver);

        // Unregister proximity sensor listener in onDestroy as well
        if (proximitySensor != null) {
            sensorManager.unregisterListener(this);
        }
    }

    @Override
    protected void onStop() {
        super.onStop();
        // Unregister listener in onStop to ensure the sensor is stopped when the activity is no longer visible
        if (proximitySensor != null) {
            Log.e("onStop", "Unregistering sensor listener");
            sensorManager.unregisterListener(this);
        }
    }

    private void stopCallTimer() {
        if (runnable != null) {
            handler.removeCallbacks(runnable); // Remove any existing callbacks
            runnable = null; // Nullify to avoid memory leaks
        }
    }

    private void startCallTimer(Call callobj) {
        stopCallTimer();
        runnable = new Runnable() {
            @Override
            public void run() {
                callDurationSeconds++;
                updateCallDuration(callobj);
                handler.postDelayed(this, 1000); // U
            }
        };
        handler.postDelayed(runnable, 1000); // Delayed for 1000 milliseconds (1 second)


    }

    private void updateCallDuration(Call callobj) {
        // Update the displayed call duration

        // Get the connect time in milliseconds
        long connectTimeMillis = callobj.getDetails().getConnectTimeMillis();

        if(connectTimeMillis> 0) {

// Get the current time in milliseconds
            long currentTimeMillis = System.currentTimeMillis();

// Calculate the difference in milliseconds
            long durationMillis = currentTimeMillis - connectTimeMillis;

// Convert the difference into seconds
            long callDurationSeconds = durationMillis / 1000;

// Calculate minutes and seconds
            long minutes = callDurationSeconds / 60;
            long seconds = callDurationSeconds % 60;

// Format the duration as mm:ss
            String durationText = String.format("%02d:%02d", minutes, seconds);

// Set the formatted duration text in the TextViews
            callDurationTextView.setText(durationText);
            callDurationTextView2.setText(durationText);

// Log the duration for debugging purposes
//            Log.e("time", "" + durationText);

        }

    }



    private void toggleMute() {
        // Handle logic for toggling mute
        // For simplicity, this is just a toggle without actual mute functionality
//        muteButton.setSelected(!muteButton.isSelected());

        if (audioManager.isMicrophoneMute()) {
            audioManager.setMicrophoneMute(!audioManager.isMicrophoneMute());
        } else {
            audioManager.setMicrophoneMute(!audioManager.isMicrophoneMute());
        }


        if (audioManager.isMicrophoneMute()) {
            muteButton.setCardBackgroundColor(Color.parseColor("#6F9690"));
        } else {
            muteButton.setCardBackgroundColor(Color.parseColor("#2E2D2C"));
        }



        // checkSpeaker();

//        if (audioManager != null) {
//            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
//                // For Android Marshmallow (6.0) and above
//                audioManager.adjustStreamVolume(AudioManager.STREAM_VOICE_CALL, AudioManager.ADJUST_TOGGLE_MUTE, 0);
//                Toast.makeText(getApplicationContext(),"Mute on",Toast.LENGTH_SHORT).show();
//            } else {
//                // For versions before Marshmallow
//                boolean isMute = !audioManager.isMicrophoneMute();
//                Toast.makeText(getApplicationContext(),"Mute else",Toast.LENGTH_SHORT).show();
//                audioManager.setMicrophoneMute(isMute);
//            }
//        }
    }

    @Override
    protected void onStart() {
        super.onStart();

    }

    private void cancelNotification(int id) {
        NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        notificationManager.cancel(id);
    }

    private void OpenReminderDialog() {

        mdialog.setContentView(R.layout.reminder_dialog);
        Window window = mdialog.getWindow();
        if (window != null) {
            WindowManager.LayoutParams layoutParams = new WindowManager.LayoutParams();
            layoutParams.copyFrom(mdialog.getWindow().getAttributes());
            layoutParams.width = WindowManager.LayoutParams.MATCH_PARENT;
            layoutParams.height = WindowManager.LayoutParams.WRAP_CONTENT;
            mdialog.getWindow().setBackgroundDrawable(new ColorDrawable(android.graphics.Color.TRANSPARENT));
            window.setAttributes(layoutParams);
        }
        Log.e("reminder", "reminder");

        TextView Submit = mdialog.findViewById(R.id.Submit);
        EditText editText = mdialog.findViewById(R.id.editText);
        LinearLayout ly15Min = mdialog.findViewById(R.id.ly15Min);
        LinearLayout ly6hour = mdialog.findViewById(R.id.ly6hour);
        LinearLayout lyCust = mdialog.findViewById(R.id.lyCust);

        int colorGray = ContextCompat.getColor(this, R.color.colorPrimary);
        int colorWhite = ContextCompat.getColor(this, R.color.white);

        ImageView im15 = mdialog.findViewById(R.id.im15);
        TextView tv15 = mdialog.findViewById(R.id.tv15);

        ImageView im6hour = mdialog.findViewById(R.id.im6hour);
        TextView tv6hour = mdialog.findViewById(R.id.tv6hour);

        ImageView imCust = mdialog.findViewById(R.id.imCust);
        TextView tvCust = mdialog.findViewById(R.id.tvCust);

        im15.setColorFilter(colorWhite, PorterDuff.Mode.SRC_IN);
        tv15.setTextColor(colorWhite);
        im6hour.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
        tv6hour.setTextColor(colorGray);
        imCust.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
        tvCust.setTextColor(colorGray);
        Calendar calendar1 = Calendar.getInstance();
        calendar1.add(Calendar.MINUTE, 15);
        SimpleDateFormat dateFormatter1 = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
        reminderTime = dateFormatter1.format(calendar1.getTime());

        Button button = mdialog.findViewById(R.id.buttonDialogOk);
        ly15Min.setOnClickListener(view -> {

            Calendar calendar = Calendar.getInstance();
            calendar.add(Calendar.MINUTE, 15);
            SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
            reminderTime = dateFormatter.format(calendar.getTime());

            im15.setColorFilter(colorWhite, PorterDuff.Mode.SRC_IN);
            tv15.setTextColor(colorWhite);
            im6hour.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
            tv6hour.setTextColor(colorGray);
            imCust.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
            tvCust.setTextColor(colorGray);
        });

        ly6hour.setOnClickListener(view -> {

            Calendar calendar = Calendar.getInstance();
            calendar.add(Calendar.HOUR, 6);
            SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
            reminderTime = dateFormatter.format(calendar.getTime());

            im15.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
            tv15.setTextColor(colorGray);
            im6hour.setColorFilter(colorWhite, PorterDuff.Mode.SRC_IN);
            tv6hour.setTextColor(colorWhite);
            imCust.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
            tvCust.setTextColor(colorGray);
        });

        lyCust.setOnClickListener(view -> {

            new SingleDateAndTimePickerDialog.Builder(this)
                    .bottomSheet()
                    .curved()
                    .titleTextColor(Color.BLACK)
                    .mainColor(Color.BLACK)
                    .title("Select Date")
                    .displayListener(new SingleDateAndTimePickerDialog.DisplayListener() {
                        @Override
                        public void onDisplayed(SingleDateAndTimePicker picker) {
                            mdialog.hide();
                        }


                        public void onClosed(SingleDateAndTimePicker picker) {
                            mdialog.show();
                        }


                    })
                    .listener(date -> {
                        mdialog.show();
                        SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
                        reminderTime = dateFormatter.format(date);
                        im15.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
                        tv15.setTextColor(colorGray);
                        im6hour.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
                        tv6hour.setTextColor(colorGray);
                        imCust.setColorFilter(colorWhite, PorterDuff.Mode.SRC_IN);
                        tvCust.setTextColor(colorWhite);
                        Log.e("datetimepicker", date.toString());
                    }).display();


        });

        Submit.setOnClickListener(view -> {
            if (editText.getText().length() > 0) {
                Log.e("demo", "1");
                if (CallingService.activeCalls.size() > 1) {
                    userData=new JSONObject();
                }

                if (userData.length() > 0) {
                    Log.e("demo", userData.toString());

                    RunSocket(editText.getText().toString());
                } else {
                    Log.e("demo", "2");

                    CheckAppNumber(editText.getText().toString(), "reminder","");
                }

            } else {
                Toast.makeText(this, "Enter Something", Toast.LENGTH_LONG).show();
            }
        });

        button.setOnClickListener(v -> {
            // Handle the button click
            mdialog.dismiss(); // Close the dialog
        });

        mdialog.show();
    }

    private void sendNoteEvent(String callnote,String type) {

        Log.e("run socket", callnote);
        JSONObject body = new JSONObject();

        try {
            body.put("type", "callnote");
            JSONArray receivers = new JSONArray();
            receivers.put(userData.get("_id"));
            body.put("recievers", receivers);

            JSONObject eventData = new JSONObject();
            eventData.put("callnote", callnote);
            if(type.length()>0){
                eventData.put("type", type);
            }

            body.put("eventData", eventData);
            body.put("token", token);
            Log.e("body", body.toString());

            socketManager.emit("ShareContacts", body, new Ack() {
                @Override
                public void call(Object... args) {
                    Log.e("TAG", "ShareContacts event acknowledged: " + args[0]);
                    try {
                        JSONObject response = (JSONObject) args[0];
                        boolean status = response.getBoolean("status");
                        String message = response.getString("message");
                        JSONObject data = response.getJSONObject("data");
                        mdialog.dismiss();

                        Log.e("TAG", "ShareContacts event acknowledged: " + response.toString());
                        runOnUiThread(() -> {
                            ChangeBackToCall();
                            Toast.makeText(CallActivity.this, "Message: " + message, Toast.LENGTH_SHORT).show();
                            // You can also use the extracted data as needed
                            // e.g., display in UI, log, etc.
                        });
                    } catch (JSONException e) {
                        e.printStackTrace();
                    }

                }
            });
        } catch (JSONException e) {
            Log.e("eeee", e.getMessage());
            e.printStackTrace();
        }
    }

    private void RunSocket(String reminder) {

        Log.e("run socket", reminder);
        JSONObject body = new JSONObject();

        try {
            body.put("type", "reminder");
            JSONArray receivers = new JSONArray();
            receivers.put(userData.get("_id"));
            body.put("recievers", receivers);

            JSONObject eventData = new JSONObject();
            eventData.put("callnote", reminder);
            eventData.put("time", reminderTime);
            body.put("eventData", eventData);
            body.put("token", token);
            body.put ("phoneNumber",callerNumb.getText().toString());
            body.put("firstname",callerName.getText().toString());
            body.put("lastName","");
            Log.e("body", body.toString());
            socketManager.emit("ShareContacts", body, new Ack() {
                @Override
                public void call(Object... args) {
                    Log.e("TAG", "ShareContacts event acknowledged: " + args[0]);
                    if (args.length > 0) {
                        try {
                            JSONObject response = (JSONObject) args[0];
                            boolean status = response.getBoolean("status");
                            String message = response.getString("message");
                            JSONObject data = response.getJSONObject("data");
                            mdialog.dismiss();
                            Log.e("TAG", "ShareContacts event acknowledged: " + response.toString());
                            runOnUiThread(() -> {
                                Toast.makeText(CallActivity.this,   message, Toast.LENGTH_SHORT).show();
                                // You can also use the extracted data as needed
                                // e.g., display in UI, log, etc.
                            });
                        } catch (JSONException e) {
                            e.printStackTrace();
                        }
                    }

                }
            });
        } catch (JSONException e) {
            Log.e("eeee", e.getMessage());
            e.printStackTrace();
        }

    }

    private void sendLocation(double latitude, double longitude) {

        Log.e("run location", latitude + "");
        JSONObject body = new JSONObject();

        try {
            body.put("type", "location");
            JSONArray receivers = new JSONArray();
            receivers.put(userData.get("_id"));
            body.put("recievers", receivers);

            JSONObject eventData = new JSONObject();
            eventData.put("latitude", latitude);
            eventData.put("longitude", longitude);
            body.put("eventData", eventData);
            body.put("token", token);

            Log.e("body", body.toString());

            socketManager.emit("ShareContacts", body, new Ack() {
                @Override
                public void call(Object... args) {
                    Log.e("TAG", "ShareContacts event acknowledged: " + args[0]);
                    try {
                        JSONObject response = (JSONObject) args[0];
                        boolean status = response.getBoolean("status");
                        String message = response.getString("message");
                        JSONObject data = response.getJSONObject("data");
                        mdialog.dismiss();

                        Log.e("TAG", "ShareContacts event acknowledged: " + response.toString());
                        runOnUiThread(() -> {
                            Toast.makeText(CallActivity.this,  message, Toast.LENGTH_SHORT).show();
                            // You can also use the extracted data as needed
                            // e.g., display in UI, log, etc.
                        });
                    } catch (JSONException e) {
                        e.printStackTrace();
                    }

                }
            });
        } catch (JSONException e) {
            Log.e("eeee", e.getMessage());
            e.printStackTrace();
        }
    }


    public void CheckAppNumber(String reminder, String callnote,String type) {

        String url = Constant.URL + "getUserStatusbyPhoneNumber";
        RequestQueue queue = Volley.newRequestQueue(CallActivity.this);
        StringRequest postRequest = new StringRequest(Request.Method.POST, url,
                response -> {
                    Log.e("res", response);
                    JSONObject arg0 = null;
                    try {
                        arg0 = new JSONObject(response);

                        if (arg0.getString("status").equalsIgnoreCase("success")) {
                            userData = arg0.getJSONObject("data");
                            if (callnote.equalsIgnoreCase("reminder")) {
                                RunSocket(reminder);
                            } else if (callnote.equalsIgnoreCase("callnote")) {
                                sendNoteEvent(reminder,type);
                            } else {

                                LocationPopup();
                            }
                        } else {
                            if (!callnote.equalsIgnoreCase("location")) {
                                if (callnote.equalsIgnoreCase("callnote")){
                                    if (type.equalsIgnoreCase("save")){
                                        sendNoteEvent(reminder,type);
                                    }

                                }else{
                                    RunSocket(reminder);
                                }

                            } else {
                                showAlert(reminder);
//                                Toast.makeText(this, arg0.getString("message"), Toast.LENGTH_LONG).show();
                            }

                        }

                    } catch (JSONException e) {
                        throw new RuntimeException(e);
                    }
                },
                error -> {
                    String errorMessage = "Request failed";
                    if (error.networkResponse != null && error.networkResponse.data != null) {
                        try {
                            String responseBody = new String(error.networkResponse.data, "utf-8");
                            JSONObject data = new JSONObject(responseBody);
                            errorMessage = data.optString("message", "Unknown error");
                        } catch (JSONException e) {
                            e.printStackTrace();
                        } catch (UnsupportedEncodingException e) {
                            e.printStackTrace();
                        }
                    }
//                    Toast.makeText(CallActivity.this, errorMessage, Toast.LENGTH_LONG).show();
                }
        ) {
            @Override
            protected Map<String, String> getParams() {
                Map<String, String> params = new HashMap<>();
                params.put("phoneNumber", callerNumb.getText().toString());

                return params;
            }

            @Override
            public Map<String, String> getHeaders() throws AuthFailureError {
                Map<String, String> headers = new HashMap<>();
                headers.put("Accept", "application/json");
                headers.put("Content-Type", "application/x-www-form-urlencoded");
                headers.put("bearer-token", token);

                return headers;
            }
        };

        // Set a retry policy
        postRequest.setRetryPolicy(new DefaultRetryPolicy(
                5000, // Initial timeout in ms
                DefaultRetryPolicy.DEFAULT_MAX_RETRIES, // Maximum number of retries
                DefaultRetryPolicy.DEFAULT_BACKOFF_MULT // Backoff multiplier
        ));

        queue.add(postRequest);
    }


    private void getLocation() {
        // Check if location permissions are granted
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION)
                != PackageManager.PERMISSION_GRANTED) {
            // Request location permission
            ActivityCompat.requestPermissions(this,
                    new String[]{Manifest.permission.ACCESS_FINE_LOCATION},
                    PERMISSIONS_REQUEST_ACCESS_FINE_LOCATION);
        } else {
            // Permissions are already granted
            fusedLocationClient.getLastLocation()
                    .addOnCompleteListener(this, task -> {
                        if (task.isSuccessful() && task.getResult() != null) {
                            double latitude = task.getResult().getLatitude();
                            double longitude = task.getResult().getLongitude();
                            sendLocation(latitude, longitude);
//                            tvLocation.setText("Lat: " + latitude + ", Lon: " + longitude);
                            Log.e("Location", "Lat: " + latitude + ", Lon: " + longitude);
                        } else {
//                            tvLocation.setText("Unable to get location");
                            Toast.makeText(this, "Unable to get location Please enable Location.", Toast.LENGTH_LONG).show();
                            mdialog.dismiss();
                            Log.e("Location", "Unable to get location");
                        }
                    });
        }
    }

    @Override
    public void onSensorChanged(SensorEvent event) {

        if (event.sensor.getType() == Sensor.TYPE_PROXIMITY) {
            if (event.values[0] < proximitySensor.getMaximumRange()) {


                if (!wakeLock.isHeld()) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                        wakeLock.acquire(10*60*1000L /*10 minutes*/);
                    } else {
                        wakeLock.acquire();
                    }
                }
            } else {


                if (wakeLock.isHeld()) {
                    wakeLock.release();
                }
            }
        }
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {

    }


    private class CustomPhoneStateListener extends PhoneStateListener {
        @Override
        public void onCallStateChanged(int state, String incomingNumber) {
            super.onCallStateChanged(state, incomingNumber);
//            Log.e("stateeeeee==> ", state + "");
            switch (state) {
                case TelephonyManager.CALL_STATE_IDLE:
                    // Call ended
//                    Log.e("CallState", "Call ended");

                    // Finish the activity
//                    finish();
                    break;
                case TelephonyManager.CALL_STATE_RINGING:
                    // Phone ringing
//                    Log.e("CallState", "Phone ringing");
                    break;
                case TelephonyManager.CALL_STATE_OFFHOOK:
                    // Call connected or on hold
//                    Log.e("CallState", "Call connected or on hold");
                    break;
            }
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions,
                                           @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == PERMISSIONS_REQUEST_ACCESS_FINE_LOCATION) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                // Permission granted

                LocationPopup();
            } else {
                // Permission denied
//                tvLocation.setText("Permission denied");
            }
        }
    }

    private void showAlert(String callnote) {

        NoAppUser(callnote);
//        String message = "This number doesn't use this app. Are you sure you want to share call note as Text Message?";
//
//        new AlertDialog.Builder(this)
//                .setTitle("Important note!")
//                .setMessage(message)
//                .setPositiveButton("Yes", new DialogInterface.OnClickListener() {
//                    @Override
//                    public void onClick(DialogInterface dialog, int which) {
//                        sendAsSms(callnote);
//                    }
//                })
//                .setNegativeButton("No", new DialogInterface.OnClickListener() {
//                    @Override
//                    public void onClick(DialogInterface dialog, int which) {
//                        dialog.cancel();
//                        // Implement your own navigation logic if needed
//                        // finish();
//                    }
//                })
//                .show();
    }
    public void NoAppUser(String callnote){
        mdialog2.setContentView(R.layout.no_appuser_dialog);
        Window window = mdialog2.getWindow();
        if (window != null) {
            WindowManager.LayoutParams layoutParams = new WindowManager.LayoutParams();
            layoutParams.copyFrom(mdialog2.getWindow().getAttributes());
            layoutParams.width = WindowManager.LayoutParams.MATCH_PARENT;
            layoutParams.height = WindowManager.LayoutParams.WRAP_CONTENT;
            mdialog2.getWindow().setBackgroundDrawable(new ColorDrawable(android.graphics.Color.TRANSPARENT));
            window.setAttributes(layoutParams);
        }

        TextView cancelButton = mdialog2.findViewById(R.id.cancelButton);
        Button confirmButton = mdialog2.findViewById(R.id.confirmButton);


        confirmButton.setOnClickListener(v -> {
            sendAsSms(callnote);
        });

        cancelButton.setOnClickListener(v -> {
            // Handle the button click
            mdialog2.dismiss(); // Close the dialog
        });

        mdialog2.show();
    }


    private void sendAsSms(String callnote) {
        String text = callnote;
        String uri = "sms:" + phone_number + "?body=" + text;
        Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(uri));
        startActivity(intent);
        mdialog2.dismiss();
        ChangeBackToCall();
    }
}