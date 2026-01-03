// ContactObserverModule.java
package com.dylr.app.Modules;

import android.content.ContentResolver;
import android.os.Handler;
import android.os.Looper;
import android.provider.ContactsContract;
import android.util.Log;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class ContactObserverModule extends ReactContextBaseJavaModule {
    private static final String TAG = "ContactObserverModule";
    private ContactObserver contactObserver;

    public ContactObserverModule(ReactApplicationContext reactContext) {
        super(reactContext);
        // Create the handler on the main thread
        Handler handler = new Handler(Looper.getMainLooper());
        contactObserver = new ContactObserver(handler, reactContext);
    }

    @Override
    public String getName() {
        return "ContactObserver";
    }

    @ReactMethod
    public void startObserving(Promise promise) {
        try {
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();

            // Register observers for all contact-related URIs to catch changes from
            // external apps
            contentResolver.registerContentObserver(ContactsContract.Contacts.CONTENT_URI, true, contactObserver);
            contentResolver.registerContentObserver(ContactsContract.Data.CONTENT_URI, true, contactObserver);
            contentResolver.registerContentObserver(ContactsContract.CommonDataKinds.Phone.CONTENT_URI, true,
                    contactObserver);
            contentResolver.registerContentObserver(ContactsContract.RawContacts.CONTENT_URI, true, contactObserver);

            Log.e(TAG, "Started observing contacts changes on all URIs");
            promise.resolve("Started observing contacts changes");
        } catch (Exception e) {
            Log.e(TAG, "Error starting observer: " + e.getMessage());
            promise.reject("Error starting observer", e);
        }
    }

    @ReactMethod
    public void stopObserving(Promise promise) {
        try {
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();
            // Unregister the observer (this will unregister from all URIs)
            contentResolver.unregisterContentObserver(contactObserver);
            Log.e(TAG, "Stopped observing contacts changes");
            promise.resolve("Stopped observing contacts changes");
        } catch (Exception e) {
            Log.e(TAG, "Error stopping observer: " + e.getMessage());
            promise.reject("Error stopping observer", e);
        }
    }

    @ReactMethod
    public void addListener(String eventName) {
        // Keep: Required for RN built-in Event Emitter Calls.
    }

    @ReactMethod
    public void removeListeners(Integer count) {
        // Keep: Required for RN built-in Event Emitter Calls.
    }
}
