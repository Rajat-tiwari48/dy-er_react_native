package com.dylr.app;

import android.animation.Animator;
import android.animation.ObjectAnimator;
import android.app.Dialog;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.AsyncTask;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.CallLog;
import android.telecom.Call;
import android.telecom.PhoneAccountHandle;
import android.telecom.TelecomManager;
import android.telephony.SubscriptionInfo;
import android.telephony.SubscriptionManager;
import android.text.Editable;
import android.text.TextUtils;
import android.text.TextWatcher;
import android.util.Log;
import android.view.GestureDetector;
import android.view.Menu;
import android.view.MenuItem;
import android.view.MotionEvent;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.view.inputmethod.InputMethodManager;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ImageButton;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.RelativeLayout;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import android.Manifest;
import android.widget.Toast;

import com.android.volley.AuthFailureError;
import com.android.volley.DefaultRetryPolicy;
import com.android.volley.Request;
import com.android.volley.RequestQueue;
import com.android.volley.toolbox.StringRequest;
import com.android.volley.toolbox.Volley;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.bridge.ReactApplicationContext;
import com.google.android.gms.location.FusedLocationProviderClient;
import com.google.android.gms.location.LocationServices;
import com.google.android.material.imageview.ShapeableImageView;
import com.squareup.picasso.Picasso;
import com.dylr.app.Adapter.AlternateNumberAdapter;
import com.dylr.app.Adapter.ContactAdapter;
import com.dylr.app.CallingScreen.CallingService;
import com.dylr.app.Modules.CallObj;
import com.dylr.app.Modules.NumberEmitterModule;
import com.dylr.app.Modules.TokenModule;
import com.dylr.app.Utils.Constant;
import com.dylr.app.Utils.SocketManager;
import com.dylr.app.customlist.sectionpickersample.Utils;
import com.dylr.app.getset.Contact;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

import io.socket.client.Ack;

public class DialerActivity extends AppCompatActivity implements AlternateNumberAdapter.OnItemClickListener {

    private RecyclerView contactRecyclerView, alternateNumberRV;
    private ContactAdapter contactAdapter;
    private AlternateNumberAdapter alternateNumberAdapter;
    private String selectedMobileNumber = "";
    private JSONArray alternateNumberArray = new JSONArray();
    private List<Contact> contactList = new ArrayList<>();
    List<Contact> filteredList = new ArrayList<>();
    private StringBuilder dialedNumber = new StringBuilder();
    private Map<Character, String> t9Map = new HashMap<>();
    NumberEmitterModule eventEmitter;

    private TextView nameTV, liveInTV0, liveInTV, homeCityTV0, homeCityTV, inviteTv, professionTv, companyTv;

    //    private TextView mobileTV;
    //    private TextView dialedNumberText;
    private LinearLayout topLL, bottomLL, keypadLL, llPost, liveLL, cityLL,topCircleButton,bottomCircleButton;
    private RelativeLayout nameLL;
    private ImageView clearIV, upArrow, msgIV, locationIV, addContactIV,downArrow;
    private ShapeableImageView profileIV;

    private EditText dialedNumberET;

    String state = "", phone_number = "";
    int selectedPos = -1;
    JSONObject userData;
    String reminderTime = "";

    private SocketManager socketManager;
    private FusedLocationProviderClient fusedLocationClient;

    private static final int PERMISSIONS_REQUEST_ACCESS_FINE_LOCATION = 1;

    Dialog mdialog, mdialog2;

    private Handler handler = new Handler();
    private Runnable scrollRunnable;
    private boolean isAutoScrolling = false;
    private final int SCROLL_DELAY = 50;  // Delay between scrolls (milliseconds)

    String token = TokenModule.getTokenData();


    SubscriptionManager subscriptionManager = null;
    List<SubscriptionInfo> subscriptionInfoList = null;


    @Override
    protected void onDestroy() {


        super.onDestroy();
    }

    private ImageButton button_sim;

    boolean sim_1 = true;

    private boolean isSwipeInProgress = false; // To prevent multiple triggers

    private GestureDetector gestureDetector;

    private void animateImageSlide() {
        // Slide the image vertically down (you can change this value based on your needs)
        ObjectAnimator animator = ObjectAnimator.ofFloat(button_sim, "translationY", 0f, 200f);
        animator.setDuration(1000); // Duration of the slide animation

        // Add a listener to change the image when animation ends
        animator.addListener(new Animator.AnimatorListener() {
            @Override
            public void onAnimationStart(Animator animation) {
                // You can perform other actions at the start if necessary
            }

            @Override
            public void onAnimationEnd(Animator animation) {
                // Change the image to sim2 after animation

                Log.e("end", "game");
                button_sim.setImageResource(R.drawable.sim_2);

                ObjectAnimator reverseAnimator = ObjectAnimator.ofFloat(button_sim, "translationY", 200f, 0f);
                reverseAnimator.setDuration(1000);
                reverseAnimator.start();
            }

            @Override
            public void onAnimationCancel(Animator animation) {
                // Handle cancellation if needed
            }

            @Override
            public void onAnimationRepeat(Animator animation) {
                // Handle repeating animation if necessary
            }
        });

        // Start the slide animation
        animator.start();
    }

    @Override
    protected void onStart() {
        super.onStart();


    }

    private static final int REQUEST_CALL_PHONE = 1;
    int sdk=0;

    private void changeButtonImage(int resId) {
        button_sim.setBackgroundResource(resId);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_dialer);
         sdk = android.os.Build.VERSION.SDK_INT;

        // Initialize T9 Mapping

        ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.CALL_PHONE}, REQUEST_CALL_PHONE);


        subscriptionManager = (SubscriptionManager) getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE);

        if (ActivityCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
            // TODO: Consider calling
            //    ActivityCompat#requestPermissions
            // here to request the missing permissions, and then overriding
            //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
            //                                          int[] grantResults)
            // to handle the case where the user grants the permission. See the documentation
            // for ActivityCompat#requestPermissions for more details.

        }
        subscriptionInfoList = subscriptionManager.getActiveSubscriptionInfoList();

        initializeT9Map();
        // Get the React Native host from the activity or application
        ReactNativeHost reactNativeHost = ((ReactApplication) getApplication()).getReactNativeHost();
        ReactApplicationContext reactContext = (ReactApplicationContext) reactNativeHost.getReactInstanceManager().getCurrentReactContext();




        mdialog = new Dialog(this);
        mdialog2= new Dialog(this);
        if (reactContext != null) {
            eventEmitter = new NumberEmitterModule(reactContext);
        }

        topLL = findViewById(R.id.topLL);
        topCircleButton=findViewById(R.id.topCircleButton);
        bottomCircleButton=findViewById(R.id.bottomCircleButton);
        bottomLL = findViewById(R.id.bottomLL);

        keypadLL = findViewById(R.id.keypadLL);
        nameLL = findViewById(R.id.nameLL);
        llPost = findViewById(R.id.llPost);
        professionTv=findViewById(R.id.professionTv);
        companyTv = findViewById(R.id.companyTv);
        llPost.setVisibility(View.VISIBLE);

        clearIV = findViewById(R.id.clearIV);
        profileIV = findViewById(R.id.shapeableImageView2);

        msgIV = findViewById(R.id.msgIV);
        locationIV = findViewById(R.id.locationIV);
        addContactIV = findViewById(R.id.addContactIV);
        downArrow=findViewById(R.id.downArrow);
        upArrow=findViewById(R.id.upArrow);
        locationIV.setEnabled(false);
        locationIV.setColorFilter(Color.argb(255, 220, 220, 220));
        msgIV.setEnabled(false);
        msgIV.setColorFilter(Color.argb(255, 220, 220, 220));

        nameTV = findViewById(R.id.nameTV);
//        mobileTV = findViewById(R.id.mobileTV);
        liveInTV0 = findViewById(R.id.liveInTV0);
        liveInTV = findViewById(R.id.liveInTV);
        homeCityTV0 = findViewById(R.id.homeCityTV0);
        homeCityTV = findViewById(R.id.homeCityTV);
        inviteTv = findViewById(R.id.inviteTv);


        liveLL = findViewById(R.id.liveLL);
        cityLL = findViewById(R.id.cityLL);
        // Initialize UI elements
        alternateNumberRV = findViewById(R.id.alternateNumberRV);
        alternateNumberRV.setLayoutManager(new LinearLayoutManager(this));
        alternateNumberAdapter = new AlternateNumberAdapter(removeDuplicates(alternateNumberArray),"");
        alternateNumberRV.setAdapter(alternateNumberAdapter);

        alternateNumberAdapter.setOnItemClickListener(this); // Set the listener

        contactRecyclerView = findViewById(R.id.contactRecyclerView);
        contactRecyclerView.setLayoutManager(new LinearLayoutManager(this));
//        NoScrollLinearLayoutManager layoutManager = new NoScrollLinearLayoutManager(this);
//        contactRecyclerView.setLayoutManager(layoutManager);
        filteredList = new ArrayList<>();
        contactAdapter = new ContactAdapter(filteredList);
        contactRecyclerView.setAdapter(contactAdapter);

//        dialedNumberText = findViewById(R.id.dialedNumberText);
        dialedNumberET = findViewById(R.id.dialedNumberET);
        dialedNumberET.requestFocus();
//        dialedNumberET.setEnabled(false);
        dialedNumberET.setShowSoftInputOnFocus(false);
//        dialedNumberET.setOnClickListener(v -> {
//
//            keypadLL.setVisibility(View.VISIBLE);
//            nameLL.setVisibility(View.GONE);
//
//        });

//        dialedNumberET.setOnTouchListener((v, event) -> {
//                        keypadLL.setVisibility(View.VISIBLE);
//            nameLL.setVisibility(View.GONE);
//
//            return false;
//
//        });


        button_sim = findViewById(R.id.callIV);


        gestureDetector = new GestureDetector(this, new GestureDetector.SimpleOnGestureListener() {
            private static final int SWIPE_THRESHOLD = 100; // Minimum swipe distance
            private static final int SWIPE_VELOCITY_THRESHOLD = 100; // Minimum swipe velocity

            @Override
            public boolean onFling(MotionEvent e1, MotionEvent e2, float velocityX, float velocityY) {
                if (isSwipeInProgress) {
                    return false; // Ignore if a swipe is already being handled
                }

                if (e1 != null && e2 != null) {
                    float diffY = e2.getY() - e1.getY();
                    if (Math.abs(diffY) > SWIPE_THRESHOLD && Math.abs(velocityY) > SWIPE_VELOCITY_THRESHOLD) {
                        isSwipeInProgress = true; // Start swipe handling
                        if (diffY > 0) {
                            // Swipe Down


                            if(sim_1) {
                                changeButtonImage(R.drawable.sim_2);
                                sim_1 = false;
                            }
                            else
                            {
                                changeButtonImage(R.drawable.sim_1);
                                sim_1 = true;

                            }
                            // Toast.makeText(DialerActivity.this, "Swiped Down", Toast.LENGTH_SHORT).show();
                        } else {
                            // Swipe Up

                            if(sim_1) {
                                changeButtonImage(R.drawable.sim_2);
                                sim_1 = false;
                            }
                            else
                            {
                                changeButtonImage(R.drawable.sim_1);
                                sim_1 = true;

                            }
                            // Toast.makeText(DialerActivity.this, "Swiped Up", Toast.LENGTH_SHORT).show();
                        }

                        // Reset swipe state after a short delay
                        button_sim.postDelayed(() -> isSwipeInProgress = false, 300);
                        return true;
                    }
                }
                return false;
            }
        });


        Log.e("onCreate:subscriptionInfoList ", subscriptionInfoList.size()+"  ");
        if(subscriptionInfoList.size() > 1) {
            // Attach a touch listener to the button
            button_sim.setOnTouchListener((v, event) -> {
                gestureDetector.onTouchEvent(event);
                return false; // Consume the touch event
            });
        }

        button_sim.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {


//                    animateImageSlide();

                SubscriptionInfo selectedSimInfo = null;

                Log.e("onClick: ", sim_1+"");
            if (subscriptionInfoList.size()>0){
                if(sim_1)
                    selectedSimInfo = subscriptionInfoList.get(0);
                else
                if(subscriptionInfoList.size() > 1) {
                    selectedSimInfo = subscriptionInfoList.get(1);
                }

                initiateCallWithSim(selectedSimInfo);

            }else{
                Toast.makeText(DialerActivity.this, "No SIM detected", Toast.LENGTH_SHORT).show();
            }


            }
        });



        dialedNumberET.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence charSequence, int i, int i1, int i2) {

            }

            @Override
            public void onTextChanged(CharSequence charSequence, int i, int i1, int i2) {

            }

            @Override
            public void afterTextChanged(Editable editable) {

                dialedNumber = new StringBuilder(dialedNumberET.getText().toString());

            }
        });
        dialedNumberET.setCustomSelectionActionModeCallback(new android.view.ActionMode.Callback() {

            @Override
            public boolean onCreateActionMode(android.view.ActionMode actionMode, Menu menu) {
                return false;
            }

            @Override
            public boolean onPrepareActionMode(android.view.ActionMode actionMode, Menu menu) {
                return false;
            }

            @Override
            public boolean onActionItemClicked(android.view.ActionMode actionMode, MenuItem menuItem) {

                Log.e("action item clicked","accc");
                switch (menuItem.getItemId()) {
                    case android.R.id.copy:

                        return true;
                    case android.R.id.cut:
                        // add your custom code to get cut functionality according
                        // to your requirement
                        return true;
                    case android.R.id.paste:
                        Log.e("action item clicked","paste");
                        dialedNumber = new StringBuilder(dialedNumberET.getText().toString());
                        return true;

                    default:
                        break;
                }


                return true;
            }

            @Override
            public void onDestroyActionMode(android.view.ActionMode actionMode) {

            }






        });


        userData = new JSONObject();
        socketManager = SocketManager.getInstance();
        socketManager.connect();

        fusedLocationClient = LocationServices.getFusedLocationProviderClient(this);

        Calendar calendar1 = Calendar.getInstance();
        calendar1.add(Calendar.MINUTE, 15);
        SimpleDateFormat dateFormatter1 = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
        reminderTime = dateFormatter1.format(calendar1.getTime());

        if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_CALL_LOG) != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.READ_CALL_LOG}, 1);
        } else {
//            getCallDetails();
        }

        if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.READ_PHONE_STATE}, 1);
        }



        // Check if socket is connected
        if (socketManager.isConnected()) {
//            Toast.makeText(this, "Socket is connected", Toast.LENGTH_SHORT).show();
        } else {
//            Toast.makeText(this, "Socket is not connected", Toast.LENGTH_SHORT).show();
        }

        // Load contacts from JSON
        loadContactsFromJson();

        // Set listeners for dialpad buttons and clear button
        setDialpadListeners();

        // Set clear button listener f  or single-press and long-press actions
        ImageView clearButton = findViewById(R.id.button_clear);
        clearButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                deleteLastDigit();
            }
        });

        clearButton.setOnLongClickListener(new View.OnLongClickListener() {
            @Override
            public boolean onLongClick(View v) {
                clearDialedNumber();
                keypadLL.setVisibility(View.VISIBLE);
                nameLL.setVisibility(View.GONE);
                checkCircleButton(false);
                return true;
            }
        });

        inviteTv.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View view) {
                JSONArray jsonArray = filteredList.get(selectedPos).getAlternateNumberArray();
                String phoneNumber = null;
                try {

                    phoneNumber = jsonArray.getString(0);
                } catch (JSONException e) {
                    throw new RuntimeException(e);
                }
                if (phoneNumber != null) {
                    shareNumber(phoneNumber);
                } else {
//                    Toast.makeText(DialerActivity.this, "Phone Number is empty", Toast.LENGTH_SHORT).show();
                }

            }
        });
        topLL.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {


                if (filteredList.isEmpty()) {

//                    if (selectedPos > 0) {
//                        contactAdapter.setSelectedPosition(--selectedPos);
//                        contactRecyclerView.scrollToPosition(selectedPos);
//                    }
//
//                    nameTV.setText(contactList.get(selectedPos).getName());
//                    if (contactList.get(selectedPos).getLiveIn().isEmpty()) {
//                        liveInTV0.setText("");


//                    } else {
//                        liveInTV0.setText("Live In ");
//                    }
//                    if (contactList.get(selectedPos).getHomeCity().isEmpty()) {
//                        homeCityTV0.setText("");
//                    } else {
//                        homeCityTV0.setText("Home City ");
//                    }
//                    liveInTV.setText(contactList.get(selectedPos).getLiveIn());
//
//                    homeCityTV.setText(contactList.get(selectedPos).getHomeCity());
//                    mobileTV.setText(contactList.get(selectedPos).getPhoneNumber());
//                    phone_number = contactList.get(selectedPos).getPhoneNumber();
                } else {

                    if (selectedPos <= 0) {
                        selectedPos = filteredList.size();

                    }

                    locationIV.setColorFilter(Color.argb(255, 46, 45, 44));
                    locationIV.setEnabled(true);
                    msgIV.setColorFilter(Color.argb(255, 46, 45, 44));
                    msgIV.setEnabled(true);
                    keypadLL.setVisibility(View.GONE);
                    nameLL.setVisibility(View.VISIBLE);
                    checkCircleButton(true);
                    contactAdapter.setSelectedPosition(--selectedPos);
                    contactRecyclerView.scrollToPosition(selectedPos);

                    Log.e("isAlreadyRegistered", "" + filteredList.get(selectedPos).isAlreadyRegistered());
                    Log.e("isAlreadyRegistered2", filteredList.get(selectedPos).getUserId());
                    if (filteredList.get(selectedPos).getUserId().isEmpty() && !filteredList.get(selectedPos).isAlreadyRegistered()) {
                        inviteTv.setVisibility(View.VISIBLE);
                    } else {
                        inviteTv.setVisibility(View.GONE);
                    }
                    nameTV.setText(filteredList.get(selectedPos).getName());

                    if (filteredList.get(selectedPos).getLiveIn().isEmpty()) {
                        liveLL.setVisibility(View.INVISIBLE);
                        liveInTV0.setText("");
                    } else {
                        liveLL.setVisibility(View.VISIBLE);
                        liveInTV0.setText("Live In ");
                    }
                    if (filteredList.get(selectedPos).getHomeCity().isEmpty()) {
                        cityLL.setVisibility(View.GONE);
                        homeCityTV0.setText("");
                    } else {
                        cityLL.setVisibility(View.VISIBLE);
                        homeCityTV0.setText("Home City ");
                    }

                    if ((filteredList.get(selectedPos).getCompany()).isEmpty()){

                        llPost.setVisibility(View.GONE);
                    }else{
                        llPost.setVisibility(View.VISIBLE);
                    }
                    companyTv.setText(filteredList.get(selectedPos).getCompany());
                    professionTv.setText(filteredList.get(selectedPos).getProfession());
                    liveInTV.setText(filteredList.get(selectedPos).getLiveIn());
                    homeCityTV.setText(filteredList.get(selectedPos).getHomeCity());

                    if(filteredList.get(selectedPos).isSaved())
                    {
                        addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
                    }
                    else
                        addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.add));
                    Log.e("defult number",filteredList.get(selectedPos).getDefaultNumber());

                    alternateNumberAdapter = new AlternateNumberAdapter(removeDuplicates(filteredList.get(selectedPos).getAlternateNumberArray()),filteredList.get(selectedPos).getDefaultNumber());
                    alternateNumberRV.setAdapter(alternateNumberAdapter);


//                    mobileTV.setText(filteredList.get(selectedPos).getPhoneNumber());
                    phone_number = filteredList.get(selectedPos).getPhoneNumber();

                    try {
                        alternateNumberAdapter.selected_mobile = filteredList.get(selectedPos).getAlternateNumberArray().getString(0);
                    } catch (JSONException e) {
                        throw new RuntimeException(e);
                    }
                    Picasso.get()
                            .load(Constant.IMAGE_URL + filteredList.get(selectedPos).getProfileImage())
                            .placeholder(R.drawable.user)
                            .into(profileIV);

                }


            }
        });


        bottomLL.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {

                if (filteredList.isEmpty()) {
//                    Log.e("sizeeee", "" + contactList.size());
//                    Log.e("selectedPos", "" + selectedPos);
//                    Log.e("sizeeee-1", "" + (contactList.size() - 1));
//                    if (selectedPos < contactList.size() - 1) {
//                        contactAdapter.setSelectedPosition(++selectedPos);
//                        contactRecyclerView.scrollToPosition(selectedPos);
//                    }
//
//                    nameTV.setText(contactList.get(selectedPos).getName());
//                    if (contactList.get(selectedPos).getLiveIn().isEmpty()) {
//                        liveInTV0.setText("");
//                    } else {
//                        liveInTV0.setText("Live In ");
//                    }
//                    if (contactList.get(selectedPos).getHomeCity().isEmpty()) {
//                        homeCityTV0.setText("");
//                    } else {
//                        homeCityTV0.setText("Home City ");
//                    }
//                    liveInTV.setText(contactList.get(selectedPos).getLiveIn());
//                    homeCityTV.setText(contactList.get(selectedPos).getHomeCity());
//                    mobileTV.setText(contactList.get(selectedPos).getPhoneNumber());
//                    phone_number = contactList.get(selectedPos).getPhoneNumber();
                } else {

                    locationIV.setColorFilter(Color.argb(255, 46, 45, 44));
                    locationIV.setEnabled(true);
                    msgIV.setColorFilter(Color.argb(255, 46, 45, 44));
                    msgIV.setEnabled(true);
                    keypadLL.setVisibility(View.GONE);
                    nameLL.setVisibility(View.VISIBLE);
                    checkCircleButton(true);
                    addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
                    Log.e("sizeeee", "" + filteredList.size());
                    Log.e("selectedPos", "" + selectedPos);
                    Log.e("sizeeee-1", "" + (filteredList.size() - 1));
                    if (selectedPos >= filteredList.size() - 1) {
                        selectedPos = -1;
                    }
                    contactAdapter.setSelectedPosition(++selectedPos);
                    contactRecyclerView.scrollToPosition(selectedPos);

                    Log.e("isAlreadyRegistered0", "" + filteredList.get(selectedPos).isAlreadyRegistered());
                    Log.e("isAlreadyRegistered1", filteredList.get(selectedPos).getUserId());
                    if (filteredList.get(selectedPos).getUserId().isEmpty() && !filteredList.get(selectedPos).isAlreadyRegistered()) {
                        inviteTv.setVisibility(View.VISIBLE);
                    } else {
                        inviteTv.setVisibility(View.GONE);
                    }
                    nameTV.setText(filteredList.get(selectedPos).getName());
                    if (filteredList.get(selectedPos).getLiveIn().isEmpty()) {
                        liveLL.setVisibility(View.INVISIBLE);
                        liveInTV0.setText("");
                    } else {
                        liveLL.setVisibility(View.VISIBLE);
                        liveInTV0.setText("Live In ");
                    }
                    if (filteredList.get(selectedPos).getHomeCity().isEmpty()) {
                        cityLL.setVisibility(View.GONE);
                        homeCityTV0.setText("");
                    } else {
                        cityLL.setVisibility(View.VISIBLE);
                        homeCityTV0.setText("Home City ");
                    }
                    if ((filteredList.get(selectedPos).getCompany()).isEmpty()){

                        llPost.setVisibility(View.GONE);
                    }else{
                        llPost.setVisibility(View.VISIBLE);
                    }
                    companyTv.setText(filteredList.get(selectedPos).getCompany());
                    professionTv.setText(filteredList.get(selectedPos).getProfession());
                    liveInTV.setText(filteredList.get(selectedPos).getLiveIn());
                    homeCityTV.setText(filteredList.get(selectedPos).getHomeCity());
                    alternateNumberAdapter = new AlternateNumberAdapter(
                            removeDuplicates(filteredList.get(selectedPos).getAlternateNumberArray()),
                            filteredList.get(selectedPos).getDefaultNumber());
                    alternateNumberRV.setAdapter(alternateNumberAdapter);

                    phone_number = filteredList.get(selectedPos).getPhoneNumber();

                    if(filteredList.get(selectedPos).isSaved())
                    {
                        addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
                    }
                    else
                        addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.add));

                    try {
                        alternateNumberAdapter.selected_mobile = filteredList.get(selectedPos).getAlternateNumberArray().getString(0);
                    } catch (JSONException e) {
                        throw new RuntimeException(e);
                    }
                    Picasso.get()
                            .load(Constant.IMAGE_URL + filteredList.get(selectedPos).getProfileImage())
                            .placeholder(R.drawable.user)
                            .into(profileIV);
                }


            }
        });

        // Continuous scroll when long clicking the button
        topLL.setOnLongClickListener(v -> {
            startAutoScroll(-100, "top");  // Scroll down
            return true;
        });

        bottomLL.setOnLongClickListener(v -> {
            startAutoScroll(100, "bottom");  // Scroll up
            return true;
        });

        // Stop scrolling when button is released
        topLL.setOnTouchListener((v, event) -> {
            if (event.getAction() == android.view.MotionEvent.ACTION_UP) {
                stopAutoScroll();
            }
            return false;
        });

        bottomLL.setOnTouchListener((v, event) -> {
            if (event.getAction() == android.view.MotionEvent.ACTION_UP) {
                stopAutoScroll();
            }
            return false;
        });

        clearIV.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                locationIV.setColorFilter(Color.argb(255, 220, 220, 220));
                locationIV.setEnabled(false);
                msgIV.setColorFilter(Color.argb(255, 220, 220, 220));
                msgIV.setEnabled(false);
                keypadLL.setVisibility(View.VISIBLE);
                nameLL.setVisibility(View.GONE);
                checkCircleButton(false);
                if (dialedNumber.length() < 10) {
                    addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.add));
                }
            }
        });
//        callIV.setOnClickListener(new View.OnClickListener() {
//            @Override
//            public void onClick(View v) {
//                Log.e("onClick: ", dialedNumber.toString());
//                showSimSelectionDialog();
//                //Enter code for call the number
////                Log.e("mobileNumber", "" + dialedNumber);
////                Toast.makeText(DialerActivity.this, "Number: " + dialedNumber, Toast.LENGTH_SHORT).show();
//            }
//        });
        msgIV.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (socketManager.isConnected()) {
                    if (msgIV.isEnabled()) {
                        openMsgDialog();
                    }
                } else {
                    Toast.makeText(DialerActivity.this, "Socket not connected", Toast.LENGTH_SHORT).show();
                }
            }
        });
        locationIV.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                Toast.makeText(DialerActivity.this, "qqq", Toast.LENGTH_SHORT).show();
                LocationPopup();
//                new AlertDialog.Builder(DialerActivity.this).setTitle("Location Share").setMessage("Do you really want to share your location?").setIcon(android.R.drawable.ic_dialog_alert).setPositiveButton(android.R.string.yes, new DialogInterface.OnClickListener() {
//
//                    public void onClick(DialogInterface dialog, int whichButton) {
//                        Log.e("TAG", "" + socketManager.isConnected());
//                        Log.e("TAG", "" + locationIV.isEnabled());
//                        if (socketManager.isConnected()) {
//                            if (locationIV.isEnabled()) {
////                                if (userData.length() > 0) {
////                                    getLocation();
////                                } else {
//                                CheckAppNumber("", "location");
////                                }
//                            }
//                        } else {
////                            Toast.makeText(DialerActivity.this, "Socket not connected", Toast.LENGTH_SHORT).show();
//                        }
//                    }
//                }).setNegativeButton(android.R.string.no, null).show();


            }
        });
        addContactIV.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                Log.e("onClick: ", selectedPos + "");
                if (selectedPos != -1   &&  filteredList.get(selectedPos).isSaved()) {

                    Log.e("selectedPos", filteredList.get(selectedPos).getName());
                    JSONObject matchingJsonObject = null;
                    try {
                        matchingJsonObject = findJsonObjectByPhoneNumber((String)filteredList.get(selectedPos).getAlternateNumberArray().get(0));
                    } catch (JSONException e) {
                        throw new RuntimeException(e);
                    }


                    if(matchingJsonObject != null) {
                        String originalmatchingData = matchingJsonObject.toString();

                        Log.e("Found JSON Object: ", originalmatchingData);

                        eventEmitter.triggerEvent("MyProfileButtonClick", originalmatchingData);
                        finish();

                    }
//
                } else {
                    JSONObject jsonObject = new JSONObject();
                    Log.e( "onClick: create contact pos ",selectedPos+"" );
                    Log.e( "onClick: create contact list ",dialedNumber.toString() );
//                    Log.e( "onClick: create phone_number ",filteredList.get(selectedPos).getName() );

                    try {
                        if (selectedPos != -1) {
                            // Pass the phone number from the selected contact
                            jsonObject.put("phone_number", filteredList.get(selectedPos).getName());
                        } else {
                            // If no contact selected, pass the dialed number
                            jsonObject.put("phone_number", dialedNumber);
                        }
                    } catch (JSONException e) {
                        throw new RuntimeException(e);
                    }

                    // Pass the data to CreateContactActivity
                    Intent intent = new Intent(DialerActivity.this, CreateContactActivity.class);
                    intent.putExtra("contactData", jsonObject.toString()); // Pass the phone number data

                    // Start CreateContactActivity
                    startActivity(intent);
//                    finish();
                }

            }
        });

        // Set the click listener for the adapter
        contactAdapter.setOnItemClickListener(new ContactAdapter.OnItemClickListener() {
            @Override
            public void onItemClick(String item, int position) {
                selectedMobileNumber = item;
                dialedNumber.setLength(0);
                dialedNumber.append(item);
                dialedNumberET.setText(item);
                dialedNumberET.setSelection(item.length());
                addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
                keypadLL.setVisibility(View.GONE);
                nameLL.setVisibility(View.VISIBLE);

                selectedPos = position;
                --selectedPos;
                locationIV.setColorFilter(Color.argb(255, 46, 45, 44));
                locationIV.setEnabled(true);
                msgIV.setColorFilter(Color.argb(255, 46, 45, 44));
                msgIV.setEnabled(true);
                keypadLL.setVisibility(View.GONE);
                nameLL.setVisibility(View.VISIBLE);
                checkCircleButton(true);

                Log.e("sizeeee", "" + filteredList.size());
                Log.e("selectedPos", "" + selectedPos);
                Log.e("sizeeee-1", "" + (filteredList.size() - 1));
                if (selectedPos >= filteredList.size() - 1) {
                    selectedPos = -1;
                }
                contactAdapter.setSelectedPosition(++selectedPos);
                contactRecyclerView.scrollToPosition(selectedPos);

                Log.e("isAlreadyRegistered0", "" + filteredList.get(selectedPos).isAlreadyRegistered());
                Log.e("isAlreadyRegistered1", filteredList.get(selectedPos).getUserId());
                if (filteredList.get(selectedPos).getUserId().isEmpty() && !filteredList.get(selectedPos).isAlreadyRegistered()) {
                    inviteTv.setVisibility(View.VISIBLE);
                } else {
                    inviteTv.setVisibility(View.GONE);
                }
                nameTV.setText(filteredList.get(selectedPos).getName());
                if (filteredList.get(selectedPos).getLiveIn().isEmpty()) {
                    liveLL.setVisibility(View.INVISIBLE);
                    liveInTV0.setText("");
                } else {
                    liveLL.setVisibility(View.VISIBLE);
                    liveInTV0.setText("Live In ");
                }
                if (filteredList.get(selectedPos).getHomeCity().isEmpty()) {
                    cityLL.setVisibility(View.GONE);
                    homeCityTV0.setText("");
                } else {
                    cityLL.setVisibility(View.VISIBLE);
                    homeCityTV0.setText("Home City ");
                }
                liveInTV.setText(filteredList.get(selectedPos).getLiveIn());
                homeCityTV.setText(filteredList.get(selectedPos).getHomeCity());
                alternateNumberAdapter = new AlternateNumberAdapter(removeDuplicates(filteredList.get(selectedPos).getAlternateNumberArray()),
                        filteredList.get(selectedPos).getDefaultNumber());
                alternateNumberRV.setAdapter(alternateNumberAdapter);
//                    mobileTV.setText(filteredList.get(selectedPos).getPhoneNumber());
                phone_number = filteredList.get(selectedPos).getPhoneNumber();

                if(filteredList.get(selectedPos).isSaved())
                {
                    addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
                }
                else
                    addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.add));
                Picasso.get()
                        .load(Constant.IMAGE_URL + filteredList.get(selectedPos).getProfileImage())
                        .placeholder(R.drawable.user)
                        .into(profileIV);
//                dialedNumberText.setText(item);

                try {
                    alternateNumberAdapter.selected_mobile = filteredList.get(selectedPos).getAlternateNumberArray().getString(0);
                } catch (JSONException e) {
                    throw new RuntimeException(e);
                }
            }
        });

//        if (alternateNumberAdapter != null) {
//        alternateNumberAdapter.setOnItemClickListener(new AlternateNumberAdapter.OnItemClickListener() {
//            @Override
//            public void onItemClick(String selectedItem) {
//
//                Toast.makeText(DialerActivity.this, "Selected: view" , Toast.LENGTH_SHORT).show();
//
//            }
//        });
        alternateNumberAdapter.setOnItemClickListener(selectedItem -> {
            // Handle selected item here
//            Toast.makeText(this, "Selected: ", Toast.LENGTH_SHORT).show();
            selectedMobileNumber = selectedItem;
            dialedNumber.setLength(0);
            dialedNumber.append(selectedItem);
            dialedNumberET.setText(selectedItem);
            dialedNumberET.setSelection(selectedItem.length());
            addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
        });
//        }


        if (ActivityCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
            // TODO: Consider calling
            //    ActivityCompat#requestPermissions
            // here to request the missing permissions, and then overriding
            //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
            //                                          int[] grantResults)
            // to handle the case where the user grants the permission. See the documentation
            // for ActivityCompat#requestPermissions for more details.
            return;
        }

    }

    public JSONArray removeDuplicates(JSONArray jsonArray) {
        Set<String> uniqueNumbers = new HashSet<>();
        List<String> filteredList = new ArrayList<>();

        try {
            for (int i = 0; i < jsonArray.length(); i++) {
                String number = jsonArray.getString(i).trim(); // âœ… Trim to avoid space issues
                if (!uniqueNumbers.contains(number)) {
                    uniqueNumbers.add(number);
                    filteredList.add(number);
                }
            }
            return new JSONArray(filteredList); // âœ… Convert list back to JSONArray

        } catch (JSONException e) {
            e.printStackTrace();
            return new JSONArray(); // âœ… Return empty array in case of error
        }
    }


    public void LocationPopup (){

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
            if (socketManager.isConnected()) {
                if (locationIV.isEnabled()) {
//                                if (userData.length() > 0) {
//                                    getLocation();
//                                } else {
                    CheckAppNumber("", "location","");
//                                }
                }
            } else {
//                            Toast.makeText(DialerActivity.this, "Socket not connected", Toast.LENGTH_SHORT).show();
            }
        });

        cancelButton.setOnClickListener(v -> {
            // Handle the button click
            mdialog.dismiss(); // Close the dialog
        });

        mdialog.show();
    }

    public void checkCircleButton ( boolean isDark){

        if (isDark){
            if(sdk < android.os.Build.VERSION_CODES.JELLY_BEAN) {
                topCircleButton.setBackgroundDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.circular_corner_arrow_button_active) );
                bottomCircleButton.setBackgroundDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.circular_corner_arrow_button_active) );

            } else {
                topCircleButton.setBackground(ContextCompat.getDrawable(DialerActivity.this, R.drawable.circular_corner_arrow_button_active));
                bottomCircleButton.setBackground(ContextCompat.getDrawable(DialerActivity.this, R.drawable.circular_corner_arrow_button_active));

            }
            upArrow.setImageResource(R.drawable.round_arrow_upward_24_active);
            downArrow.setImageResource(R.drawable.outline_arrow_downward_24_active);


        }else{
            if(sdk < android.os.Build.VERSION_CODES.JELLY_BEAN) {
                topCircleButton.setBackgroundDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.circular_corner_arrow_button) );
                bottomCircleButton.setBackgroundDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.circular_corner_arrow_button) );

            } else {
                topCircleButton.setBackground(ContextCompat.getDrawable(DialerActivity.this, R.drawable.circular_corner_arrow_button));
                bottomCircleButton.setBackground(ContextCompat.getDrawable(DialerActivity.this, R.drawable.circular_corner_arrow_button));

            }

            upArrow.setImageResource(R.drawable.round_arrow_upward_24);
            downArrow.setImageResource(R.drawable.outline_arrow_downward_24);
        }

    }



    public void sendDtmfTone(Call call, char digit) {

        Log.e("call dtmf", String.valueOf(digit));
        if (call != null) {
            call.playDtmfTone(digit);  // Start playing the tone
            call.stopDtmfTone();      // Stop after the tone is played
        }
    }

    private JSONObject findJsonObjectByPhoneNumber(String phoneNumber) {
        Log.e("profiel phone number",phoneNumber);
        for (int i = 0; i < jsonArray.length(); i++) {
            try {
                // Get each JSONObject by index
                JSONObject jsonObject = jsonArray.getJSONObject(i);

                // Get the phone number from the JSON object
                String jsonPhoneNumber = jsonObject.getString("phoneNumber");

                // Compare the phone number with the one provided
                if (jsonPhoneNumber.equals(phoneNumber)) {
                    return jsonObject;  // Return the matching JSON object
                }
            } catch (JSONException e) {
                e.printStackTrace();
            }
        }
        return null;  // Return null if no matching object is found
    }

    private void shareNumber(String phoneNumber) {
        Intent intent = new Intent(android.content.Intent.ACTION_SEND);
        String shareBody = "Here is the share contact number:" + phoneNumber;
        intent.setType("text/plain");
        intent.putExtra(android.content.Intent.EXTRA_SUBJECT, "Subject");
        intent.putExtra(android.content.Intent.EXTRA_TEXT, shareBody);
        startActivity(Intent.createChooser(intent, "Share"));
    }

    private Uri ussdToCallableUri(String ussd) {

        String uriString = "";

        if (!ussd.startsWith("tel:"))
            uriString += "tel:";

        for (char c : ussd.toCharArray()) {

            if (c == '#')
                uriString += Uri.encode("#");
            else
                uriString += c;
        }

        return Uri.parse(uriString);
    }

    private void initializeT9Map() {
        t9Map.put('2', "abc");
        t9Map.put('3', "def");
        t9Map.put('4', "ghi");
        t9Map.put('5', "jkl");
        t9Map.put('6', "mno");
        t9Map.put('7', "pqrs");
        t9Map.put('8', "tuv");
        t9Map.put('9', "wxyz");
    }

    // Method to start auto scrolling
    private void startAutoScroll(final int scrollAmount, String type) {
        Log.e("TAG", "" + isAutoScrolling);
        if (isAutoScrolling) return;

        isAutoScrolling = true;
        scrollRunnable = new Runnable() {
            @Override
            public void run() {
                if (Objects.equals(type, "top")) {
                    if (filteredList.isEmpty()) {
//                        if (selectedPos > 0) {
//                            contactAdapter.setSelectedPosition(--selectedPos);
//                            contactRecyclerView.smoothScrollToPosition(selectedPos);
//                        }
                    } else {
                        if (selectedPos <= 0) {
                            selectedPos = filteredList.size();
                        }
                        contactAdapter.setSelectedPosition(--selectedPos);
                        contactRecyclerView.scrollToPosition(selectedPos);
                    }
                } else {

                    if (filteredList.isEmpty()) {
//                        Log.e("sizeeee", "" + contactList.size());
//                        Log.e("selectedPos", "" + selectedPos);
//                        Log.e("sizeeee-1", "" + (contactList.size() - 1));
//                        if (selectedPos < contactList.size() - 1) {
//                            contactAdapter.setSelectedPosition(++selectedPos);
//                            contactRecyclerView.scrollToPosition(selectedPos);
//                        }
                    } else {
                        if (selectedPos >= filteredList.size() - 1) {
                            selectedPos = -1;
                        }
                        contactAdapter.setSelectedPosition(++selectedPos);
                        contactRecyclerView.scrollToPosition(selectedPos);
                    }
                }

//                contactRecyclerView.smoothScrollToPosition();
//                contactRecyclerView.smoothScrollBy(0, scrollAmount);  // Scroll by scrollAmount pixels
                handler.postDelayed(this, SCROLL_DELAY);  // Continue scrolling after delay
            }
        };
        handler.post(scrollRunnable);
    }

    // Method to stop auto scrolling
    private void stopAutoScroll() {
        if (!isAutoScrolling) return;

        isAutoScrolling = false;
        handler.removeCallbacks(scrollRunnable);  // Stop the handler from posting the scroll runnable

        if (filteredList.isEmpty()) {

//            nameTV.setText(contactList.get(selectedPos).getName());
//            if (contactList.get(selectedPos).getLiveIn().isEmpty()) {
//                liveInTV0.setText("");
//            } else {
//                liveInTV0.setText("Live In ");
//            }
//            if (contactList.get(selectedPos).getHomeCity().isEmpty()) {
//                homeCityTV0.setText("");
//            } else {
//                homeCityTV0.setText("Home City ");
//            }
//            liveInTV.setText(contactList.get(selectedPos).getLiveIn());
//            homeCityTV.setText(contactList.get(selectedPos).getHomeCity());
//            mobileTV.setText(contactList.get(selectedPos).getPhoneNumber());
//            phone_number = contactList.get(selectedPos).getPhoneNumber();
        } else {
            locationIV.setColorFilter(Color.argb(255, 46, 45, 44));
            locationIV.setEnabled(true);
            msgIV.setColorFilter(Color.argb(255, 46, 45, 44));
            msgIV.setEnabled(true);
            keypadLL.setVisibility(View.GONE);
            nameLL.setVisibility(View.VISIBLE);
            checkCircleButton(true);
            if (filteredList.get(selectedPos).getUserId().isEmpty() && !filteredList.get(selectedPos).isAlreadyRegistered()) {
                inviteTv.setVisibility(View.VISIBLE);
            } else {
                inviteTv.setVisibility(View.GONE);
            }
            addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
            nameTV.setText(filteredList.get(selectedPos).getName());
            if (filteredList.get(selectedPos).getLiveIn().isEmpty()) {
                liveLL.setVisibility(View.INVISIBLE);
                liveInTV0.setText("");
            } else {
                liveLL.setVisibility(View.VISIBLE);
                liveInTV0.setText("Live In ");
            }
            if (filteredList.get(selectedPos).getHomeCity().isEmpty()) {
                cityLL.setVisibility(View.GONE);
                homeCityTV0.setText("");
            } else {
                cityLL.setVisibility(View.VISIBLE);
                homeCityTV0.setText("Home City ");
            }
            liveInTV.setText(filteredList.get(selectedPos).getLiveIn());
            homeCityTV.setText(filteredList.get(selectedPos).getHomeCity());
            alternateNumberAdapter = new AlternateNumberAdapter(removeDuplicates(filteredList.get(selectedPos).getAlternateNumberArray()),
                    filteredList.get(selectedPos).getDefaultNumber());
            alternateNumberRV.setAdapter(alternateNumberAdapter);
//            mobileTV.setText(filteredList.get(selectedPos).getPhoneNumber());
            phone_number = filteredList.get(selectedPos).getPhoneNumber();
            Picasso.get()
                    .load(Constant.IMAGE_URL + filteredList.get(selectedPos).getProfileImage())
                    .placeholder(R.drawable.user)
                    .into(profileIV);
        }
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

    JSONArray jsonArray;



    private void loadContactsFromJson2() {
        // Use an ExecutorService to run the code off the main thread
        ExecutorService executor = Executors.newSingleThreadExecutor();

        executor.execute(new Runnable() {
            @Override
            public void run() {
                try {
                    // Load JSON from assets
                    String jsonStr = readJsonFromDownloads(Utils.FileName);
                    JSONArray jsonArray = new JSONArray(jsonStr);

                    List<Contact> contactList = new ArrayList<>();

                    for (int i = 0; i < jsonArray.length(); i++) {
                        JSONObject jsonObject = jsonArray.getJSONObject(i);


                        String userId = jsonObject.optString("userId", "");
                        boolean isAlreadyRegistered = jsonObject.optBoolean("isAlreadyRegistered", false);
                        String firstName = jsonObject.optString("firstName", "");
                        String lastName = jsonObject.optString("lastName", "");
                        String phoneNumber = jsonObject.optString("phoneNumber", "");
                        String profileImage = jsonObject.optString("profile", "");
                        String status = jsonObject.optString("userStatus", "");
                        String company = jsonObject.optString("company", "");
                        String profession = jsonObject.optString("designation", "");
                        String defaultNumber = jsonObject.optString("defaultNumber", "");

                        String alternateNumberString = jsonObject.optString("alternateNumber");
                        JSONArray alternateNumberArray = new JSONArray(alternateNumberString);
                        Log.e("alternateNumberArray", "" + alternateNumberArray);

                        String liveIn = "";
                        if (!jsonObject.get("currentCity").toString().isEmpty()) {
                            Log.e("TAG", "enter");
                            JSONObject liveInn = jsonObject.getJSONObject("currentCity");
                            liveIn = liveInn.optString("cityName", "");
                            Log.e("TAG", "enter" + liveInn.toString());
                        }

                        String homeCity = "";
                        if (!jsonObject.get("homeCity").toString().isEmpty()) {
                            JSONObject homeCityy = jsonObject.getJSONObject("homeCity");
                            homeCity = homeCityy.optString("cityName", "");
                        }

                        // Combine first and last names for the full name
                        String fullName = (firstName + " " + lastName).trim();

                        // Create a new contact and add to the list
                        contactList.add(new Contact(userId, isAlreadyRegistered,
                                fullName, phoneNumber, profileImage,
                                status, liveIn, homeCity, company, profession,
                                alternateNumberArray,false,defaultNumber));
                    }

                    // Sort the contact list
                    Collections.sort(contactList, new Comparator<Contact>() {
                        @Override
                        public int compare(Contact p1, Contact p2) {
                            return p1.getName().compareToIgnoreCase(p2.getName());
                        }
                    });

                    // Now update the UI on the main thread
                    new Handler(Looper.getMainLooper()).post(new Runnable() {
                        @Override
                        public void run() {
                            // Set up the adapter and RecyclerView on the main thread
                            contactAdapter = new ContactAdapter(contactList);
                            contactRecyclerView.setAdapter(contactAdapter);
                            contactAdapter.notifyDataSetChanged(); // Notify the adapter about data change
                        }
                    });

                } catch (JSONException | IOException e) {
                    e.printStackTrace();
                }
            }
        });
    }




    public static List<String> getUnsavedNumbers(ContentResolver contentResolver) {
        List<String> unsavedNumbers = new ArrayList<>();

        // Define the URI for the call log


        return unsavedNumbers;


    }


    public static String normalizePhoneNumber(String phoneNumber) {
        // Remove all non-numeric characters
        String normalizedNumber = phoneNumber.replaceAll("[^0-9]", "");

        // If the number starts with a country code (e.g., 91 for India), ensure it's consistent
        if (normalizedNumber.startsWith("91") && normalizedNumber.length() > 10) {
            normalizedNumber = "+" + normalizedNumber; // Add '+' for consistency
        } else if (normalizedNumber.length() == 10) {
            normalizedNumber = "+91" + normalizedNumber;
        }

        return normalizedNumber;
    }





    private void loadContactsFromJson() {


        ExecutorService executor = Executors.newSingleThreadExecutor();

        executor.execute(new Runnable() {
            @Override
            public void run() {

                Set<String> uniqueNumbers = new HashSet<>();

                ContentResolver contentResolver = getContentResolver();

                try {
                    // Load JSON from assets
                    String jsonStr = readJsonFromDownloads(Utils.FileName);

                    jsonArray = new JSONArray(jsonStr);
                    for (int i = 0; i < jsonArray.length(); i++) {
                        JSONObject jsonObject = jsonArray.getJSONObject(i);

                        // Extract fields
                        String userId = jsonObject.optString("userId", "");
                        boolean isAlreadyRegistered = jsonObject.optBoolean("isAlreadyRegistered", false);
                        String firstName = jsonObject.optString("firstName", "");
                        String lastName = jsonObject.optString("lastName", "");
                        String phoneNumber = jsonObject.optString("phoneNumber", "");
                        String profileImage = jsonObject.optString("profile", "");
                        String status = jsonObject.optString("userStatus", "");
                        String company = jsonObject.optString("company", "");
                        String profession = jsonObject.optString("designation", "");
                        String alternateNumberString = jsonObject.optString("alternateNumber");
                        String defaultNumber = jsonObject.optString("defaultNumber", "");

                        JSONArray alternateNumberArray = new JSONArray(alternateNumberString);
                        Log.e("alternateNumberArray", "" + alternateNumberArray);





                        String liveIn = "";
                        if (!jsonObject.get("currentCity").toString().isEmpty()) {
                            Log.e("TAG", "enter");
                            JSONObject liveInn = jsonObject.getJSONObject("currentCity");
                            liveIn = liveInn.optString("cityName", "");
                            Log.e("TAG", "enter" + liveInn.toString());
                        }

                        String homeCity = "";
                        if (!jsonObject.get("homeCity").toString().isEmpty()) {
                            JSONObject homeCityy = jsonObject.getJSONObject("homeCity");
                            homeCity = homeCityy.optString("cityName", "");
                        }


                        // Combine first and last names for the full name
                        String fullName = (firstName + " " + lastName).trim();

                        if (firstName.length() == 0 & lastName.length() == 0)
                            fullName = phoneNumber;




                        for (int j = 0; j < alternateNumberArray.length(); j++) {

                            {

                                String normalizedNumber = normalizePhoneNumber((String) alternateNumberArray.get(j));

                                if (!uniqueNumbers.contains(normalizedNumber)) {
                                    uniqueNumbers.add(normalizedNumber);
                                    contactList.add(new Contact(userId, isAlreadyRegistered,
                                            fullName, (String) alternateNumberArray.get(j),
                                            profileImage, status, liveIn,
                                            homeCity, company, profession,
                                            alternateNumberArray, true,defaultNumber));
                                }

                            }
                        }


                    }


                    Uri callLogUri = CallLog.Calls.CONTENT_URI;

                    // Define the columns to retrieve
                    String[] projection = {
                            CallLog.Calls.NUMBER, // Phone number
                            CallLog.Calls.CACHED_NAME // Contact name (if saved)
                    };

                    // Query the call log
                    Cursor cursor = contentResolver.query(callLogUri, projection, null, null, CallLog.Calls.DATE + " DESC");

                    if (cursor != null) {
                        try {
                            while (cursor.moveToNext()) {
                                String number = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.NUMBER));
                                String name = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.CACHED_NAME));

                                String normalizedNumber = normalizePhoneNumber(number);


                                if (name == null || name.isEmpty()) {


                                    if (!uniqueNumbers.contains(normalizedNumber)) {
                                        Log.e("number",number+","+number.length());
                                        uniqueNumbers.add(normalizedNumber);
                                        alternateNumberArray = new JSONArray();
                                        alternateNumberArray.put(number);
                                        contactList.add(new Contact("", false,
                                                number, number, "", "", "", "", "", "", alternateNumberArray, false,""));
                                    }
                                    ;
                                }
                            }
                        } finally {
                            cursor.close();
                        }
                    }


                    Collections.sort(contactList, new Comparator<Contact>() {
                        @Override
                        public int compare(Contact p1, Contact p2) {
                            return p1.getName().compareToIgnoreCase(p2.getName());
                        }
                    });
//            contactAdapter = new ContactAdapter(contactList);
//            contactRecyclerView.setAdapter(contactAdapter);

//                contactAdapter.notifyDataSetChanged();

                } catch (JSONException | IOException e) {
                    e.printStackTrace();
                }


            }
        });


    }

    public String loadJSONFromAsset(Context context, String fileName) {
        String json = null;
        try {
            InputStream is = context.getAssets().open(fileName);
            int size = is.available();
            byte[] buffer = new byte[size];
            is.read(buffer);
            is.close();
            json = new String(buffer, "UTF-8");
        } catch (IOException ex) {
            ex.printStackTrace();
            return null;
        }
        return json;
    }

    private void setDialpadListeners() {
        LinearLayout[] dialButtons = {findViewById(R.id.button_1), findViewById(R.id.button_2), findViewById(R.id.button_3), findViewById(R.id.button_4), findViewById(R.id.button_5), findViewById(R.id.button_6), findViewById(R.id.button_7), findViewById(R.id.button_8), findViewById(R.id.button_9), findViewById(R.id.button_star), findViewById(R.id.button_0), findViewById(R.id.button_hs),};

        for (LinearLayout button : dialButtons) {
            button.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {


                    selectedPos = -1;
                    contactAdapter.setSelectedPosition(-1);
                    // Only add the digit to the dialed number (ignore alphabets)
                    TextView tt = (TextView) button.getChildAt(0);
                    String numberPressed = tt.getText().toString();
//                    dialedNumber.append(numberPressed);
                    dialedNumber.insert(dialedNumberET.getSelectionStart(), numberPressed);
                    updateDialedNumberDisplay(true);
                    filterContactsByDialedNumber();
                    if (CallingService.activeCalls.size() > 0) {
                        sendDtmfTone(CallingService.activeCalls.get(0).getAndroidCall(), numberPressed.charAt(0));


                    }
                }
            });

            button.setOnLongClickListener(new View.OnLongClickListener() {
                @Override
                public boolean onLongClick(View view) {
                    TextView tt = (TextView) button.getChildAt(1);
                    String numberPressed = tt.getText().toString();
                    if (numberPressed.equals("+")) {
                        selectedPos = -1;
                        contactAdapter.setSelectedPosition(-1);
                        // Only add the digit to the dialed number (ignore alphabets)
//                    dialedNumber.append(numberPressed);
                        dialedNumber.insert(dialedNumberET.getSelectionStart(), numberPressed);
                        updateDialedNumberDisplay(true);
                        filterContactsByDialedNumber();
                    }
                    return true;
                }
            });
        }
    }

    private void updateDialedNumberDisplay(boolean flag) {
//        dialedNumberText.setText(dialedNumber.toString());
        int cursorPosition = dialedNumberET.getSelectionStart(); // Save current cursor position

        dialedNumberET.setText(dialedNumber.toString());





        if (cursorPosition <= dialedNumberET.getText().length()) {


            if(flag)

                dialedNumberET.setSelection(cursorPosition+1);
            else
            if(cursorPosition!=0)
                dialedNumberET.setSelection(cursorPosition-1);
        } else {
            dialedNumberET.setSelection(dialedNumberET.getText().length()); // Move to the end if position exceeds text length
        }

        // dialedNumberET.setSelection(dialedNumber.length());
    }

    private void deleteLastDigit() {

        keypadLL.setVisibility(View.VISIBLE);
        nameLL.setVisibility(View.GONE);
        checkCircleButton(false);
        if (dialedNumber.length() > 0) {

            if(dialedNumberET.getSelectionStart()>0)
                dialedNumber.deleteCharAt(dialedNumberET.getSelectionStart()-1);
            updateDialedNumberDisplay(false);
            filterContactsByDialedNumber();
        } else {
            filterContactsByDialedNumber();
        }
        if (dialedNumber.length() == 0) {
            keypadLL.setVisibility(View.VISIBLE);
            nameLL.setVisibility(View.GONE);
            checkCircleButton(false);
            locationIV.setColorFilter(Color.argb(255, 220, 220, 220));
            locationIV.setEnabled(false);
            msgIV.setColorFilter(Color.argb(255, 220, 220, 220));
            msgIV.setEnabled(false);
            if (dialedNumber.length() < 10) {
                addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.add));
            }
        }
        if (dialedNumber.length() < 10) {
            addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.add));
        }
    }

//    private void filterContactsByDialedNumber() {
//        String dialString = dialedNumber.toString();
//        filteredList = new ArrayList<>();
//        if (TextUtils.isEmpty(dialString)) {
//            contactAdapter.updateList(filteredList);
//            return;
//        }
//
//
//        for (Contact contact : contactList) {
//            if (contact.getPhoneNumber().contains(dialString)) {
//                if (dialString.length() >= 10) {
//                    addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
//                }
//                filteredList.add(contact);
//            } else if (matchesT9(contact.getName(), dialString)) {
//                filteredList.add(contact);
//            }
//        }
//        if (filteredList.isEmpty()) {
//            addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.add));
//        }
//        contactAdapter.updateList(filteredList);
//    }



    private FilterContactsTask currentTask = null; // Track the current task

    private void filterContactsByDialedNumber() {
        String dialString = dialedNumber.toString();
        if (TextUtils.isEmpty(dialString)) {
            contactAdapter.updateList(new ArrayList<>());

            return;
        }

        // Cancel the previous task if it's running
        if (currentTask != null && currentTask.getStatus() == AsyncTask.Status.RUNNING) {
            currentTask.cancel(true); // Cancel the previous task
        }

        // Start a new task
        currentTask = new FilterContactsTask();
        checkCircleButton(true);
        currentTask.execute(dialString);
    }



    private class FilterContactsTask extends AsyncTask<String, Void, List<Contact>> {

        @Override
        protected List<Contact> doInBackground(String... dialStrings) {

            try {

                String dialString = dialStrings[0];


                filteredList = new ArrayList<>();


                List<Contact> local_contactList = contactList;


                // Perform filtering logic here
                for (Contact contact : local_contactList) {
                    if (isCancelled()) { // Check if the task is cancelled
                        break;
                    }

                    if (contact.getPhoneNumber().contains(dialString)) {
                        filteredList.add(contact);
                    } else if (matchesT9(contact.getName(), dialString)) {
                        filteredList.add(contact);
                    }
                }

            }
            catch (Exception e )
            {

            }

            return filteredList;
        }

        @Override
        protected void onPostExecute(List<Contact> filteredList) {
            // Update the UI with the filtered list
//            if (filteredList.isEmpty()) {
//                addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.add));
//            } else {
//                addContactIV.setImageDrawable(ContextCompat.getDrawable(DialerActivity.this, R.drawable.profile));
//            }
            contactAdapter.updateList(filteredList);
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        InputMethodManager inputMethodManager = (InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
        View view = this.getCurrentFocus();
        if (view == null) {
            view = new View(this);  // Create an empty view if no view is focused
        }
        inputMethodManager.hideSoftInputFromWindow(view.getWindowToken(), 0);
    }



    //    private boolean matchesT9(String name, String dialString) {
//        String lowerName = name.toLowerCase();
//        if (dialString.length() > lowerName.length()) {
//            return false;  // Dialed string is longer than the name
//        }
//
//        for (int i = 0; i < dialString.length(); i++) {
//            char digit = dialString.charAt(i);
//            String mappedChars = t9Map.get(digit);
//
//            if (mappedChars == null || !mappedChars.contains(String.valueOf(lowerName.charAt(i)))) {
//                return false;  // Name doesn't match the corresponding T9 digit
//            }
//        }
//        return true;  // Name matches the T9 input
//    }


    private void showSimSelectionDialog() {
        SubscriptionManager subscriptionManager = (SubscriptionManager) getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE);

        if (subscriptionManager == null) {
//            Toast.makeText(this, "Unable to access subscription manager", Toast.LENGTH_LONG).show();
            return;
        }

        if (ActivityCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
            // TODO: Consider calling
            //    ActivityCompat#requestPermissions
            // here to request the missing permissions, and then overriding
            //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
            //                                          int[] grantResults)
            // to handle the case where the user grants the permission. See the documentation
            // for ActivityCompat#requestPermissions for more details.
            return;
        }
        List<SubscriptionInfo> subscriptionInfoList = subscriptionManager.getActiveSubscriptionInfoList();
        if (subscriptionInfoList == null || subscriptionInfoList.isEmpty()) {
            return;
        }

        // Create a list of SIM names to display
        List<String> simNames = new ArrayList<>();
        for (SubscriptionInfo info : subscriptionInfoList) {
            simNames.add(info.getCarrierName().toString());
        }

        // Show the SIM options in a dialog or list
        ListView listView = new ListView(this);
        ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, simNames);
        listView.setAdapter(adapter);

        androidx.appcompat.app.AlertDialog.Builder builder = new androidx.appcompat.app.AlertDialog.Builder(this);
        builder.setTitle("Choose SIM for Calling")
                .setView(listView)
                .setNegativeButton("Cancel", (dialog, which) -> dialog.dismiss())
                .create()
                .show();

        listView.setOnItemClickListener((parent, view, position, id) -> {
            SubscriptionInfo selectedSimInfo = subscriptionInfoList.get(position);
            initiateCallWithSim(selectedSimInfo);
        });
    }

    private void initiateCallWithSim(SubscriptionInfo selectedSimInfo) {
        String callNumber = "";

        if (nameLL.getVisibility() == View.VISIBLE) {
            callNumber = alternateNumberAdapter.selected_mobile;
        } else {
            callNumber = dialedNumber.toString();
        }

        Log.e("onClick: ", callNumber);

        TelecomManager telecomManager = (TelecomManager) getSystemService(Context.TELECOM_SERVICE);
        if (telecomManager == null) {
            Toast.makeText(this, "Telecom Manager not available", Toast.LENGTH_SHORT).show();
            return;
        }

        // Get the correct SIM handle
        PhoneAccountHandle phoneAccountHandle = getPhoneAccountHandleForSubscription(telecomManager, selectedSimInfo);
        if (phoneAccountHandle == null) {
            Toast.makeText(this, "Could not retrieve PhoneAccountHandle for selected SIM", Toast.LENGTH_SHORT).show();
            return;
        }


        Uri callUri = Uri.fromParts("tel", callNumber, null);

        // Place call directly using TelecomManager
        Bundle extras = new Bundle();
        extras.putParcelable(TelecomManager.EXTRA_PHONE_ACCOUNT_HANDLE, phoneAccountHandle);


        if(CallingService.activeCalls.size() == 2)
        {

            Toast.makeText(getApplicationContext(), "2 Calls already Active", Toast.LENGTH_LONG).show();
            return;

        }


        if (CallingService.activeCalls.size() >= 1) {

            // Normalize the input phone number (callNumber)
            String normalizedCallNumber = normalizePhoneNumber(callNumber);

            for (CallObj callObj : CallingService.activeCalls) {
                // Normalize the phone number from the active call list
                String normalizedActiveCallNumber = normalizePhoneNumber(callObj.getPhoneNumber());

                // Compare the normalized phone numbers
                if (normalizedActiveCallNumber.equals(normalizedCallNumber)) {
                    Toast.makeText(getApplicationContext(), "Already in call with the same number", Toast.LENGTH_LONG).show();
                    return;
                }
            }
        }



        try {
            telecomManager.placeCall(callUri, extras);
        } catch (SecurityException e) {
            Toast.makeText(this, "Permission denied: " + e.getMessage(), Toast.LENGTH_SHORT).show();
        }

    }

    private PhoneAccountHandle getPhoneAccountHandleForSubscription(TelecomManager telecomManager, SubscriptionInfo subscriptionInfo) {
        if (ActivityCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
            // TODO: Consider calling
            //    ActivityCompat#requestPermissions
            // here to request the missing permissions, and then overriding
            //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
            //                                          int[] grantResults)
            // to handle the case where the user grants the permission. See the documentation
            // for ActivityCompat#requestPermissions for more details.
            return null;
        }
        List<PhoneAccountHandle> phoneAccountHandles = telecomManager.getCallCapablePhoneAccounts();

        // Match the PhoneAccountHandle with the Subscription ID
        for (PhoneAccountHandle handle : phoneAccountHandles) {
            if (handle.getId().contains(String.valueOf(subscriptionInfo.getSubscriptionId()))) {
                return handle;
            }
        }

        return null;
    }




    private boolean matchesT9(String name, String dialString) {
        // Normalize the name: convert to lowercase and remove spaces
        String lowerName = name.toLowerCase().replace(" ", "");

        // Log the normalized name for debugging
//        Log.e("Normalized Name", lowerName);

        // Check if the dialString is longer than the compacted name
        if (dialString.length() > lowerName.length()) {
            return false;  // Dialed string is longer than the name
        }

        // Iterate through all possible starting positions in the compacted name
        for (int start = 0; start <= lowerName.length() - dialString.length(); start++) {
            boolean matches = true;

            // Check if the substring starting at 'start' matches the dialString
            for (int i = 0; i < dialString.length(); i++) {
                char digit = dialString.charAt(i);
                String mappedChars = t9Map.get(digit);

                if (mappedChars == null || !mappedChars.contains(String.valueOf(lowerName.charAt(start + i)))) {
                    matches = false;  // Mismatch found, stop checking this substring
                    break;
                }
            }

            if (matches) {
                return true;  // Found a match
            }
        }

        return false;  // No matches found
    }

    public void getCallDetails() {
        Uri callLogUri = CallLog.Calls.CONTENT_URI;

        // The columns to retrieve
        String[] projection = new String[]{CallLog.Calls.NUMBER,        // Phone number
                CallLog.Calls.TYPE,          // Type of call (Incoming, Outgoing, Missed)
                CallLog.Calls.DATE,          // Date of the call
                CallLog.Calls.DURATION,       // Call duration
                CallLog.Calls.PHONE_ACCOUNT_ID  // SIM information column
        };

        Cursor cursor = getContentResolver().query(callLogUri, projection, null, null, CallLog.Calls.DATE + " DESC");

        Log.e("enter", "before enter");
        if (cursor != null) {
            Log.e("enter", "enter");
            while (cursor.moveToNext()) {
                String phoneNumber = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.NUMBER));
                String callType = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.TYPE));
                String callDate = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.DATE));
                String callDuration = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.DURATION));
                String phoneAccountId = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.PHONE_ACCOUNT_ID));

//                String formattedNumber = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.CACHED_FORMATTED_NUMBER));
//                String name = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.CACHED_NAME));
//                String matchedNumber = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.CACHED_MATCHED_NUMBER));
//                String numberLabel = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.CACHED_NUMBER_LABEL));
//                String normalizedNumber = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.CACHED_NORMALIZED_NUMBER));
//                String numberType = cursor.getString(cursor.getColumnIndexOrThrow(CallLog.Calls.CACHED_NUMBER_TYPE));
//                Log.e("TAG",formattedNumber+", "+name+", "+matchedNumber+", "+numberLabel+", "+normalizedNumber+", "+numberType);


                // Convert the call type (1: Incoming, 2: Outgoing, 3: Missed)
                int callTypeCode = Integer.parseInt(callType);
                String callTypeStr = "";
                switch (callTypeCode) {
                    case CallLog.Calls.INCOMING_TYPE:
                        callTypeStr = "Incoming";
                        break;
                    case CallLog.Calls.OUTGOING_TYPE:
                        callTypeStr = "Outgoing";
                        break;
                    case CallLog.Calls.MISSED_TYPE:
                        callTypeStr = "Missed";
                        break;
                }
                getSimSlotFromIccid(this, phoneAccountId);

                // Log the details (you can also store or display this information)
                Log.d("CallLog", "Number: " + phoneNumber + ", Type: " + callTypeStr + ", Date: " + callDate + ", Duration: " + callDuration + " seconds" + ", SIM TYPE :" + phoneAccountId);
            }
            cursor.close();
        }
    }

    public void getSimSlotFromIccid(Context context, String targetIccid) {
        // Get the Subscription Manager and List of SIM cards (dual-SIM support)
        SubscriptionManager subscriptionManager = (SubscriptionManager) context.getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE);

        // List of subscriptions (SIM information)
        if (ActivityCompat.checkSelfPermission(this, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
            // TODO: Consider calling
            //    ActivityCompat#requestPermissions
            // here to request the missing permissions, and then overriding
            //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
            //                                          int[] grantResults)
            // to handle the case where the user grants the permission. See the documentation
            // for ActivityCompat#requestPermissions for more details.
            return;
        }
        List<SubscriptionInfo> subscriptionInfoList = subscriptionManager.getActiveSubscriptionInfoList();

        if (subscriptionInfoList != null) {
            // Loop through SIM slots
            for (SubscriptionInfo subscriptionInfo : subscriptionInfoList) {
                int simSlotIndex = subscriptionInfo.getSimSlotIndex();  // SIM slot index (0 = SIM1, 1 = SIM2)
                String iccid = subscriptionInfo.getIccId();             // Get ICCID of the SIM

                // Compare ICCID with the target ICCID
                if (iccid != null && iccid.equals(targetIccid)) {
                    if (simSlotIndex == 0) {
                        Log.d("SIM Info", "The ICCID " + targetIccid + " belongs to SIM 1 (Slot 0)");
                    } else if (simSlotIndex == 1) {
                        Log.d("SIM Info", "The ICCID " + targetIccid + " belongs to SIM 2 (Slot 1)");
                    }
                }
            }
        } else {
            Log.d("SIM Info", "No SIM cards detected.");
        }
    }


    private void clearDialedNumber() {
        dialedNumber.setLength(0);  // Clear the dialed number
        updateDialedNumberDisplay(false);  // Update the UI
        deleteLastDigit();
    }

    public void CheckAppNumber(String reminder, String callnote,String type) {
        Log.e("CheckAppNumber: ",alternateNumberAdapter.selected_mobile );
        String url = Constant.URL + "getUserStatusbyPhoneNumber";
        RequestQueue queue = Volley.newRequestQueue(DialerActivity.this);
        StringRequest postRequest = new StringRequest(Request.Method.POST, url, response -> {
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
                        getLocation();
                    }
                } else {
                    if (arg0.getString("message").equalsIgnoreCase("Invalid token")){
                        Toast.makeText(this, arg0.getString("message"), Toast.LENGTH_LONG).show();
                    }else if (!callnote.equalsIgnoreCase("location")) {

                        showAlert(reminder);
                    } else {
                        Toast.makeText(this, arg0.getString("message"), Toast.LENGTH_LONG).show();
                    }

                }

            } catch (JSONException e) {
                throw new RuntimeException(e);
            }
        }, error -> {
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
            Toast.makeText(DialerActivity.this, errorMessage, Toast.LENGTH_LONG).show();
        }) {
            @Override
            protected Map<String, String> getParams() {
                Map<String, String> params = new HashMap<>();
                params.put("phoneNumber", alternateNumberAdapter.selected_mobile);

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
        postRequest.setRetryPolicy(new DefaultRetryPolicy(5000, // Initial timeout in ms
                DefaultRetryPolicy.DEFAULT_MAX_RETRIES, // Maximum number of retries
                DefaultRetryPolicy.DEFAULT_BACKOFF_MULT // Backoff multiplier
        ));

        queue.add(postRequest);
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
                                Toast.makeText(DialerActivity.this, "Message: " + message, Toast.LENGTH_SHORT).show();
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
                    if (args.length > 0) {
                        try {
                            JSONObject response = (JSONObject) args[0];
                            boolean status = response.getBoolean("status");
                            String message = response.getString("message");
                            JSONObject data = response.getJSONObject("data");
                            mdialog.dismiss();
                            Log.e("TAG", "ShareContacts event acknowledged: " + response.toString());
                            runOnUiThread(() -> {
                                Toast.makeText(DialerActivity.this, "Message: " + message, Toast.LENGTH_SHORT).show();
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

    @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions, @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == PERMISSIONS_REQUEST_ACCESS_FINE_LOCATION) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                // Permission granted
                getLocation();
            } else {
                // Permission denied
//                tvLocation.setText("Permission denied");
            }
        }
        if (requestCode == 8) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
//                Intent callIntent = new Intent(Intent.ACTION_CALL, ussdToCallableUri(dialedNumber.toString()));
//                startActivity(callIntent);


                Intent callIntent = new Intent(Intent.ACTION_DIAL);
                callIntent.setData(android.net.Uri.parse("tel:" + dialedNumber.toString()));
                startActivity(callIntent);

            } else {
                Toast.makeText(this, "Permission DENIED", Toast.LENGTH_SHORT).show();
            }
        }
    }

    private void getLocation() {
        // Check if location permissions are granted
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
            // Request location permission
            ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.ACCESS_FINE_LOCATION}, PERMISSIONS_REQUEST_ACCESS_FINE_LOCATION);
        } else {

            if(fusedLocationClient != null) {
                fusedLocationClient.getLastLocation().addOnCompleteListener(this, task -> {
                    if (task.isSuccessful() && task.getResult() != null) {
                        double latitude = task.getResult().getLatitude();
                        double longitude = task.getResult().getLongitude();
                        sendLocation(latitude, longitude);
//                            tvLocation.setText("Lat: " + latitude + ", Lon: " + longitude);
                        Log.e("Location", "Lat: " + latitude + ", Lon: " + longitude);
                    } else {
//                            tvLocation.setText("Unable to get location");
                        Log.e("Location", "Unable to get location");
                    }
                });
            }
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
                    if (args.length > 0) {
                        try {
                            JSONObject response = (JSONObject) args[0];
                            boolean status = response.getBoolean("status");
                            String message = response.getString("message");
                            JSONObject data = response.getJSONObject("data");
                            mdialog.dismiss();
                            Log.e("TAG", "ShareContacts event acknowledged: " + response.toString());
                            runOnUiThread(() -> {
                                Toast.makeText(DialerActivity.this, "Message: " + message, Toast.LENGTH_SHORT).show();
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

    private void showAlert(String callnote) {

        NoAppUser(callnote);
//        String message = "This number doesn't use this app. Are you sure you want to share call note as Text Message?";
//
//        new AlertDialog.Builder(this).setTitle("Important note!").setMessage(message).setPositiveButton("Yes", new DialogInterface.OnClickListener() {
//            @Override
//            public void onClick(DialogInterface dialog, int which) {
//                sendAsSms(callnote);
//            }
//        }).setNegativeButton("No", new DialogInterface.OnClickListener() {
//            @Override
//            public void onClick(DialogInterface dialog, int which) {
//                dialog.cancel();
//                // Implement your own navigation logic if needed
//                // finish();
//            }
//        }).show();
    }

    private void sendAsSms(String callnote) {
        String text = callnote;
        String uri = "sms:" + selectedMobileNumber + "?body=" + text;
        Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(uri));
        startActivity(intent);
    }

    private void openMsgDialog() {

        mdialog.setContentView(R.layout.msg_single_layout);
        Window window = mdialog.getWindow();
        if (window != null) {
            WindowManager.LayoutParams layoutParams = new WindowManager.LayoutParams();
            layoutParams.copyFrom(mdialog.getWindow().getAttributes());
            layoutParams.width = WindowManager.LayoutParams.MATCH_PARENT;
            layoutParams.height = WindowManager.LayoutParams.WRAP_CONTENT;
            mdialog.getWindow().setBackgroundDrawable(new ColorDrawable(android.graphics.Color.TRANSPARENT));
            window.setAttributes(layoutParams);
        }

        EditText edNote = mdialog.findViewById(R.id.edNote);
        LinearLayout back_to_call = mdialog.findViewById(R.id.back_to_call);
        LinearLayout lvSendNote = mdialog.findViewById(R.id.lvSendNote);
        LinearLayout lvSaveNote = mdialog.findViewById(R.id.lvSaveNote);

        lvSendNote.setOnClickListener(v -> {
            sendNote(edNote.getText().toString(),"send");
        });
        lvSaveNote.setOnClickListener(v->{
            sendNote(edNote.getText().toString(),"save");
        });

        back_to_call.setOnClickListener(v -> {
            // Handle the button click
            mdialog.dismiss(); // Close the dialog
        });

        mdialog.show();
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

    private void sendNote(String text,String type) {
        if (text.length() > 0) {
//            if (userData.length() > 0) {
//                sendNoteEvent(text.toString());
//            } else {
            // Check if no view has focus:
            View view = this.getCurrentFocus();
            if (view != null) {
                InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
                imm.hideSoftInputFromWindow(view.getWindowToken(), 0);
            }
            CheckAppNumber(text.toString(), "callnote",type);
//            }
        } else {
            Toast.makeText(this, "Enter Something", Toast.LENGTH_LONG).show();
        }

    }

    @Override
    public void onItemClick(String selectedItem) {

        Toast.makeText(this, "Enter Something", Toast.LENGTH_LONG).show();

    }

    public class NoScrollLinearLayoutManager extends LinearLayoutManager {

        public NoScrollLinearLayoutManager(Context context) {
            super(context);
        }

        @Override
        public boolean canScrollVertically() {
            // Returning false disables vertical scrolling
            return false;
        }

        @Override
        public boolean canScrollHorizontally() {
            // If you want to disable horizontal scrolling, return false here
            return false;
        }
    }
}