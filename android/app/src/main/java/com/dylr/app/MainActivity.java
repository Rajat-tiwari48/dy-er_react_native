package com.dylr.app;

import android.app.Dialog;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.preference.PreferenceManager;
import android.telecom.Call;
import android.telecom.PhoneAccountHandle;
import android.telecom.TelecomManager;
import android.util.Log;
import android.view.Gravity;
import android.view.LayoutInflater;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.widget.ImageView;
import android.widget.TextView;
import java.util.ArrayList;
import java.util.List;

import androidx.recyclerview.widget.RecyclerView;

import com.bumptech.glide.Glide;
import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;
import com.dylr.app.Adapter.GroupsAdapter;
import com.dylr.app.Modules.CallObj;
import com.dylr.app.Modules.NumberEmitterModule;
import com.zhpan.bannerview.BannerViewPager;

import org.json.JSONException;
import org.json.JSONObject;

import io.branch.rnbranch.*;

public class MainActivity extends ReactActivity {


  NumberEmitterModule eventEmitter;

  @Override
  protected String getMainComponentName() {
    return "Telephone";
  }


  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new DefaultReactActivityDelegate(
        this,
        getMainComponentName(),
        // If you opted-in for the New Architecture, we enable the Fabric Renderer.
        DefaultNewArchitectureEntryPoint.getFabricEnabled());
  }

  @Override
  public void onActivityResult(int requestCode, int resultCode, Intent data) {
    super.onActivityResult(requestCode, resultCode, data);
    Log.e("result",resultCode+"");
//    Toast.makeText(getApplicationContext(),requestCode+"  kkk",Toast.LENGTH_LONG).show();
  }


  private void showIncomingCallPopup(String phoneNumber, String contactName) {
    // Create the Dialog
    Dialog dialog = new Dialog(this);
    dialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
    dialog.setCancelable(false);

    // Inflate the custom layout
    LayoutInflater inflater = LayoutInflater.from(this);
    View popupView = inflater.inflate(R.layout.call_notification_recv, null);
    dialog.setContentView(popupView);

    // Find views in the layout
    TextView callerName = popupView.findViewById(R.id.callerName);
    TextView callerNum = popupView.findViewById(R.id.callerNum);
    ImageView acceptCall = popupView.findViewById(R.id.callAccept);
    ImageView declineCall = popupView.findViewById(R.id.notification_decline_call);

    // Set data
    callerName.setText(contactName != null ? contactName : "Unknown");
    callerNum.setText(phoneNumber);

    // Set window attributes for top gravity and margin
    Window window = dialog.getWindow();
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

    // Handle button actions
    acceptCall.setOnClickListener(v -> {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
//        acceptCall();
      }
    });

    declineCall.setOnClickListener(v -> {
      // Decline call logic
      dialog.dismiss();
    });

    // Show the dialog
    dialog.show();
  }
  public  List<CallObj> activeCalls = new ArrayList<>();

  BannerViewPager<CallObj> bannerViewPager;
  Call call;
  private RecyclerView recyclerView;
  private GroupsAdapter adapter;
  private List<String> groupsList;
  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(null);

    ReactNativeHost reactNativeHost = ((ReactApplication) getApplication()).getReactNativeHost();
    ReactApplicationContext reactContext = (ReactApplicationContext) reactNativeHost.getReactInstanceManager().getCurrentReactContext();

    if (reactContext != null) {

      eventEmitter = new NumberEmitterModule(reactContext);
    }

//    SharedPreferences preferences =
//            PreferenceManager.getDefaultSharedPreferences(getApplicationContext());
//    preferences.edit().putString("debug_http_host", "192.168.31.220:8081").apply();

//  setContentView(R.layout.activity_call_2);


//    if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.M) {
//      // Set the status bar color
//      getWindow().setStatusBarColor(getResources().getColor(android.R.color.black)); // Dark color for the status bar
//
//      // Make the status bar icons dark (visible)
//      getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
//    }

//    if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.M) {
//      getWindow().getDecorView().setSystemUiVisibility(
//              View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |
//                      View.SYSTEM_UI_FLAG_LAYOUT_STABLE |
//                      View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);  // Allow layout to extend behind the status bar
//
////        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_);
//    }

//    ImageView message_icon =findViewById(R.id.speaker);
//    Glide.with(this)
//            .asGif() // Specify that it's a GIF
//            .load(R.drawable.speaker_gif) // URL of the GIF or file path
//            .into(message_icon);
////
//    recyclerView = findViewById(R.id.groupsRecyclerView);
//    GridLayoutManager gridLayoutManager = new GridLayoutManager(getApplicationContext(),2,LinearLayoutManager.HORIZONTAL,false);
//    recyclerView.setLayoutManager(gridLayoutManager); // set LayoutManager to RecyclerView
//    // Sample data for the groups
//    ArrayList<Group> groupsList = new ArrayList<>();
//
//    // Add Group objects to the list
//    groupsList.add(new Group(1, "Public", false));
//    groupsList.add(new Group(2, "Friends", false));
//    groupsList.add(new Group(3, "Family", false));
//    groupsList.add(new Group(4, "Office", false));
//    groupsList.add(new Group(5, "Group-1", false));
//    groupsList.add(new Group(6, "Group-2", false));
//    groupsList.add(new Group(7, "Group-3", false));
//    groupsList.add(new Group(8, "Group-4", false));
//
//
//
//    adapter = new GroupsAdapter(this, groupsList);
//    recyclerView.setAdapter(adapter);

  }
  @Override
  protected void onResume() {
    super.onResume();

    Intent intent = getIntent();



   boolean from_dialler =  intent.getBooleanExtra("from_Dialler",false);

   if(from_dialler)
   {

     Log.e("selected postion -1  ", "  create profile");
     JSONObject jsonObject = new JSONObject();
     try {
       jsonObject.put("phone_number","93065333445");
     } catch (JSONException e) {
       throw new RuntimeException(e);
     }

     eventEmitter.triggerEvent("AddContactButtonClick", jsonObject.toString());


   }

    Log.e("resumw","resume");
    if (intent != null && intent.getAction() != null) {
      if (Intent.ACTION_CALL.equals(intent.getAction()) || Intent.ACTION_DIAL.equals(intent.getAction())) {
        Uri data = intent.getData();
        if (data != null) {
//          makeCall(data.toString()); // Handle the call
          makePhoneCall(data.toString(),"0","");
        }
      }
    }
  }

  // Method to handle calls
  private void makeCall(String phoneNumber) {
    Log.e( "makeCall: ",phoneNumber );
    Intent callIntent = new Intent(Intent.ACTION_CALL);
    callIntent.setData(Uri.parse(phoneNumber));
    callIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);


  }

  public void makePhoneCall(String phoneNum, String simNo, String name) {
    // Uncomment if there's logic to check if a call is in progress
    // if (isCallInProgress) {
    //     Log.e("MakeACall", "Call is already in progress. Skipping new call request.");
    //     return;
    // }



      TelecomManager telecomManager = (TelecomManager) getSystemService(Context.TELECOM_SERVICE);
      if (telecomManager != null) {
        try {
          List<PhoneAccountHandle> phoneAccountHandleList = telecomManager.getCallCapablePhoneAccounts();

          if (!phoneAccountHandleList.isEmpty()) {
            Bundle extras = new Bundle();
            extras.putParcelable(TelecomManager.EXTRA_PHONE_ACCOUNT_HANDLE, phoneAccountHandleList.get(Integer.parseInt(simNo)));
            extras.putString("contact_name", name);

            telecomManager.placeCall(ussdToCallableUri(phoneNum), extras);


          }
        } catch (SecurityException e) {
          Log.e("Call Error", e.toString());

        }
      }
    Log.e("Calling", "Number: " + phoneNum + ", SIM: " + simNo);
    }



  public Uri ussdToCallableUri(String ussd) {
    StringBuilder uriString = new StringBuilder();

    if (!ussd.startsWith("tel:")) {
      uriString.append("tel:");
    }

    // Iterate through each character in the USSD string
    for (char c : ussd.toCharArray()) {
      if (c == '#') {
        uriString.append(Uri.encode("#"));
      } else {
        uriString.append(c);
      }
    }

    return Uri.parse(uriString.toString());
  }



      @Override
    protected void onStart() {
        super.onStart();
        RNBranchModule.initSession(getIntent().getData(), this);

        }



    // Override onNewIntent:
    @Override
    public void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        RNBranchModule.onNewIntent(intent);
    }


}
