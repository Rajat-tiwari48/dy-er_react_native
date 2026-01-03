package com.dylr.app.Modules

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.app.role.RoleManager
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.telecom.TelecomManager
import android.telephony.PhoneStateListener
import android.telephony.TelephonyManager
import android.util.Log
import android.widget.Toast
import androidx.annotation.ChecksSdkIntAtLeast
import androidx.annotation.RequiresApi
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import com.facebook.react.bridge.ActivityEventListener
import com.facebook.react.bridge.BaseActivityEventListener
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.dylr.app.CallingScreen.CallingService


class DemoClass(reactApplicationContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactApplicationContext) {
    private var reactContext: ReactApplicationContext? = reactApplicationContext

    var mPromise: Promise? = null
    val REQUEST_CODE_SET_DEFAULT_DIALER = 1007
    private val CALL_PERMISSION_REQUEST_CODE = 1

    val Context.telecomManager: TelecomManager get() = getSystemService(Context.TELECOM_SERVICE) as TelecomManager

    override fun getName(): String {
        return "DemoClass"
    }
    companion object {
        private const val MY_REQUEST_CODE = 123
    }

    private val mActivityResultListener: ActivityEventListener = object : BaseActivityEventListener() {
        override fun onActivityResult(activity: Activity?, requestCode: Int, resultCode: Int, data: Intent?) {
            Log.e("onActivityResult: ", requestCode.toString())
            // Check if this is the result we are waiting for
            if (requestCode == MY_REQUEST_CODE && mPromise != null) {
                if (resultCode == Activity.RESULT_OK) {
                    // Resolve the promise with the result (default dialer set successfully)
                    mPromise?.resolve(true)
                } else {
                    // Reject the promise with an error message (if the result was canceled or failed)
                    mPromise?.reject("Error", "Activity result canceled or failed")
                }
                // Reset the promise after handling the result
                mPromise = null
            }
        }
    }

// Register the listener (You should register it in the constructor or the onCreate of your module)
//    reactApplicationContext.addActivityEventListener(mActivityResultListener)


    init {
        // Add the activity event listener to the react context
        reactContext?.addActivityEventListener(mActivityResultListener)
    }


    @RequiresApi(Build.VERSION_CODES.M)
    fun isDefaultDialer(): Boolean {
        return if (!reactApplicationContext.packageName.startsWith("com.telephone") && !reactApplicationContext.packageName.startsWith("com.telephone")) {
            true
        } else if ((reactApplicationContext.packageName.startsWith("com.telephone") || reactApplicationContext.packageName.startsWith("com.telephone")) ) {

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val roleManager = reactApplicationContext.getSystemService(RoleManager::class.java)
                roleManager!!.isRoleAvailable(RoleManager.ROLE_DIALER) && roleManager.isRoleHeld(RoleManager.ROLE_DIALER)
            } else {
                TODO("VERSION.SDK_INT < Q")
            }
        } else {
            reactApplicationContext.telecomManager.defaultDialerPackage == reactApplicationContext.packageName
        }
    }

    @RequiresApi(Build.VERSION_CODES.M)
    @ReactMethod
    fun checkDialerB(promise: Promise) {
        try {
            val packageName = reactApplicationContext.packageName

            // Check if it's not a dialer app
            if (!packageName.startsWith("com.telephone")) {
                promise.resolve(true)  // If it's not "com.telephone", resolve as true
                return
            }

            // Check for Q or higher SDK version
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val roleManager = reactApplicationContext.getSystemService(RoleManager::class.java)
                if (roleManager != null) {
                    val isRoleAvailable = roleManager.isRoleAvailable(RoleManager.ROLE_DIALER)
                    val isRoleHeld = roleManager.isRoleHeld(RoleManager.ROLE_DIALER)

                    // Resolving based on role availability
                    promise.resolve(isRoleAvailable && isRoleHeld)
                } else {
                    promise.reject("RoleManager Error", "RoleManager not available")
                }
            } else {
                // For older SDKs (below Q), assuming default dialer is the app.
                val telecomManager = reactApplicationContext.getSystemService(TelecomManager::class.java)
                if (telecomManager != null) {
                    promise.resolve(telecomManager.defaultDialerPackage == packageName)
                } else {
                    promise.reject("TelecomManager Error", "TelecomManager not available")
                }
            }
        } catch (e: Exception) {
            promise.reject("Error", e.message)
        }
    }




    @ChecksSdkIntAtLeast(api = Build.VERSION_CODES.Q)
    fun isQPlus() = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q

//    @RequiresApi(Build.VERSION_CODES.Q)
//    protected fun launchSetDefaultDialerIntent(promise: Promise) {
//        if (isQPlus()) {
//            val roleManager = reactApplicationContext.getSystemService(RoleManager::class.java)
//            if (roleManager != null && roleManager.isRoleAvailable(RoleManager.ROLE_DIALER) && !roleManager.isRoleHeld(RoleManager.ROLE_DIALER)) {
//                val requestIntent = roleManager.createRequestRoleIntent(RoleManager.ROLE_DIALER)
//                val currentActivity = currentActivity
//
//                // Start the activity for result
//                currentActivity?.startActivityForResult(requestIntent, MY_REQUEST_CODE, null)
//                promise.resolve(false) // Not default dialer, intent started to request setting default dialer
//            } else {
//                promise.resolve(false) // Role not available or already set
//            }
//        } else {
//            // For devices below Android Q, use TelecomManager
//            val intent = Intent(TelecomManager.ACTION_CHANGE_DEFAULT_DIALER).apply {
//                putExtra(TelecomManager.EXTRA_CHANGE_DEFAULT_DIALER_PACKAGE_NAME, reactApplicationContext.packageName)
//            }
//            try {
//                reactContext?.startActivityForResult(intent, MY_REQUEST_CODE, null)
//                promise.resolve(false) // Not default dialer, intent started to request setting default dialer
//            } catch (e: ActivityNotFoundException) {
//                promise.reject("Error", "No activity found to handle the default dialer request.")
//            } catch (e: Exception) {
//                promise.reject("Error", e.message)
//            }
//        }
//    }

    private fun ussdToCallableUri(ussd: String): Uri {
        var uriString = ""

        if (!ussd.startsWith("tel:")) {
            uriString += "tel:"
        }

        for (c in ussd.toCharArray()) {
            uriString += if (c == '#') {
                Uri.encode("#")
            } else {
                c
            }
        }

        return Uri.parse(uriString)
    }


    @ReactMethod
    fun MakeACall(phoneNum: String, simNo: String) {
        Log.e("MakeACall", "Request to call: $phoneNum")
        reactContext = reactApplicationContext
        if (isCallPermissionGranted() && isReadPhoneStatePermissionGranted()) {
            if (isSimCardAvailable()) {
                makePhoneCall(phoneNum, simNo, "ABC")
            } else {
                Log.e("MakeACall", "No SIM card available")
                Toast.makeText(reactContext, "No SIM card available", Toast.LENGTH_LONG).show();
            }
        } else {
            requestCallPermissions()
        }
    }
    @RequiresApi(Build.VERSION_CODES.M)
    @ReactMethod
    fun BlockNumber(phoneNum:String){

        Log.e("BlockNumber: ",phoneNum )
//        reactContext = reactApplicationContext
//        val telecomManager = reactContext?.getSystemService(Context.TELECOM_SERVICE) as TelecomManager
//        val numbersToBlock = listOf("1234567890") // List of numbers you want to block
//        telecomManager.setBlockedNumbers(numbersToBlock)

    }
    private fun requestCallPermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            ActivityCompat.requestPermissions(
                currentActivity!!,
                arrayOf<String>(
                    Manifest.permission.CALL_PHONE,
                    Manifest.permission.READ_PHONE_STATE
                ),
                CALL_PERMISSION_REQUEST_CODE
            )
        }
    }
    private fun isCallPermissionGranted(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            (ContextCompat.checkSelfPermission(reactContext!!, Manifest.permission.CALL_PHONE)
                    == PackageManager.PERMISSION_GRANTED)
        } else true
    }

    private fun isReadPhoneStatePermissionGranted(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            (ContextCompat.checkSelfPermission(reactContext!!, Manifest.permission.READ_PHONE_STATE)
                    == PackageManager.PERMISSION_GRANTED)
        } else true
    }

    private fun isSimCardAvailable(): Boolean {
        val telephonyManager = reactContext?.getSystemService(Context.TELEPHONY_SERVICE) as TelephonyManager?
        return telephonyManager!!.simState == TelephonyManager.SIM_STATE_READY
    }

    @ReactMethod
    fun sendEventToReactNative() {
        Log.e("string","CustomEvent")
        if (reactContext != null) {
            reactContext!!
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                .emit("CustomEvent", "data from java")
        } }

    fun callReactMethodFromJava() {

        sendEventToReactNative()
    }

    @RequiresApi(Build.VERSION_CODES.LOLLIPOP_MR1)
    @ReactMethod
    private fun getActiveSimCount(): String {
        Log.e( "getActiveSimCount: ","simcount" )

        return "Demo demo"
//        if (ContextCompat.checkSelfPermission(
//                reactContext!!,
//                Manifest.permission.READ_PHONE_STATE
//            ) == PackageManager.PERMISSION_GRANTED
//        ) {
//            val subscriptionManager =
//                reactContext?.getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE) as SubscriptionManager?
//            val activeSubscriptionInfoList = subscriptionManager!!.activeSubscriptionInfoList
//            return (activeSubscriptionInfoList?.size ?: 0).toString()
//        }
//        return 0.toString()
    }

    @RequiresApi(Build.VERSION_CODES.M)
    private fun makePhoneCall(phoneNum: String, simNo: String, name: String) {
//        if (isCallInProgress) {
//            Log.e("MakeACall", "Call is already in progress. Skipping new call request.")
//            return
//        }

        isCallInProgress = true


        if(CallingService.activeCalls.size == 2)
        {

            Toast.makeText(reactContext, "2 Calls already Active", Toast.LENGTH_LONG).show();
            return;

        }

        if(CallingService.activeCalls.size>=1)
        {
            for (callObj in CallingService.activeCalls) {
                if (callObj.phoneNumber == phoneNum) {
                    Toast.makeText(reactContext,"Already in call with same number",Toast.LENGTH_LONG).show();
                   return ;
                }
            }

        }



            val telecomManager =
                reactContext?.getSystemService(Context.TELECOM_SERVICE) as? TelecomManager
            telecomManager?.let {
                try {
                    val phoneAccountHandleList = telecomManager.callCapablePhoneAccounts

                    val extras = Bundle()
                    if (phoneAccountHandleList.isNotEmpty()) {
                        extras.putParcelable(
                            TelecomManager.EXTRA_PHONE_ACCOUNT_HANDLE,
                            phoneAccountHandleList[simNo.toInt()]
                        )
                        extras.putString("contact_name", name)
                    }


                    telecomManager.placeCall(ussdToCallableUri(phoneNum), extras)

                    monitorCallState()
                } catch (e: Exception) {
                    Log.e("Call Error", e.toString())
                    isCallInProgress = false // Reset flag in case of failure
                }


        Log.e("Calling", "Number: $phoneNum, SIM: $simNo")


        }
    }






    // we need the Default Dialer functionality only in Simple Dialer and in Simple Contacts for now

    @SuppressLint("NewApi")
    @RequiresApi(Build.VERSION_CODES.M)
    @ReactMethod
    fun checkDialer(promise: Promise) {
        try {
            // Set the promise globally so we can resolve/reject it in the ActivityResultListener
            mPromise = promise

            // Check if the app is the default dialer
//            if (isDefaultDialer()) {
//                mPromise?.resolve(true) // Resolving true if the app is the default dialer
//            } else {
//                // If app is not the default dialer, we need to request to set it
//                launchSetDefaultDialerIntent(promise)
//            }
            launchSetDefaultDialerIntent(promise)
        } catch (e: Exception) {
            mPromise?.reject("Error", e.message) // Reject promise if there's an error
        }
    }

    @RequiresApi(Build.VERSION_CODES.Q)
    protected fun launchSetDefaultDialerIntent(promise: Promise) {
        Log.e("launchSetDefaultDialerIntent: ","start" )
        if (isQPlus()) {
            Log.e("launchSetDefaultDialerIntent: ","isQPlus" )
            val roleManager = reactApplicationContext.getSystemService(RoleManager::class.java)
//            if (roleManager != null && roleManager.isRoleAvailable(RoleManager.ROLE_DIALER) && !roleManager.isRoleHeld(RoleManager.ROLE_DIALER)) {
                val requestIntent = roleManager.createRequestRoleIntent(RoleManager.ROLE_DIALER)
                val currentActivity = currentActivity
                Log.e("launchSetDefaultDialerIntent: ","1" )
                // Start the activity for result
                currentActivity?.startActivityForResult(requestIntent, MY_REQUEST_CODE, null)
//            } else {
//                Log.e("launchSetDefaultDialerIntent: ","2" )
//                promise.resolve(false) // Role not available or already set
//            }
        } else {
            Log.e("launchSetDefaultDialerIntent: ","isQPlus else" )

            // For devices below Android Q, use TelecomManager
            val intent = Intent(TelecomManager.ACTION_CHANGE_DEFAULT_DIALER).apply {
                putExtra(TelecomManager.EXTRA_CHANGE_DEFAULT_DIALER_PACKAGE_NAME, reactApplicationContext.packageName)
            }
            try {
                reactContext?.startActivityForResult(intent, MY_REQUEST_CODE, null)
            } catch (e: ActivityNotFoundException) {
                promise.reject("Error", "No activity found to handle the default dialer request.")
            } catch (e: Exception) {
                promise.reject("Error", e.message)
            }
        }
    }

    private var isCallInProgress = false  // Flag to track ongoing call

    private fun monitorCallState() {
        val telephonyManager = reactContext?.getSystemService(Context.TELEPHONY_SERVICE) as TelephonyManager
        telephonyManager.listen(object : PhoneStateListener() {
            override fun onCallStateChanged(state: Int, phoneNumber: String?) {
                super.onCallStateChanged(state, phoneNumber)

                when (state) {
                    TelephonyManager.CALL_STATE_IDLE -> {
                        Log.e("CallState", "Call ended. Resetting flag.")
                        isCallInProgress = false
                        sendCallStatusToJS("IDLE")
                    }
                    TelephonyManager.CALL_STATE_OFFHOOK -> {
                        Log.e("CallState", "Call started.")
                        sendCallStatusToJS("CALL_STARTED")
                    }
                    TelephonyManager.CALL_STATE_RINGING -> {
                        Log.e("CallState", "Phone is ringing.")
                        sendCallStatusToJS("RINGING")
                    }
                }
            }
        }, PhoneStateListener.LISTEN_CALL_STATE)
    }

    private fun sendCallStatusToJS(status: String) {
        reactContext
            ?.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            ?.emit("CALL_STATUS", status)
    }


}