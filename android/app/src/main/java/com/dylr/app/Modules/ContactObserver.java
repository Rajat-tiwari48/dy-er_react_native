package com.dylr.app.Modules;

import android.annotation.SuppressLint;
import android.content.ContentResolver;
import android.database.ContentObserver;
import android.database.Cursor;
import android.net.Uri;
import android.os.Handler;
import android.provider.ContactsContract;
import android.util.Log;

import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class ContactObserver extends ContentObserver {
    private static final String TAG = "ContactObserver";
    private ReactContext reactContext;
    private ContentResolver contentResolver;
    private String lastContactId = "";

    public ContactObserver(Handler handler, ReactContext reactContext) {
        super(handler);
        this.reactContext = reactContext;
        this.contentResolver = reactContext.getContentResolver();
    }

    @Override
    public void onChange(boolean selfChange, Uri uri) {
        super.onChange(selfChange, uri);
        Log.d(TAG, "Contact change detected: " + uri.toString() + ", selfChange: " + selfChange);

        // Don't ignore self changes completely - they might be from external apps
        // Get the operation type from the URI
        String operation = getOperationFromUri(uri);

        // Add a small delay to ensure the database is updated before querying
        new android.os.Handler().postDelayed(() -> {
            queryUpdatedContacts(operation);
        }, 100);
    }

    private String getOperationFromUri(Uri uri) {
        String uriString = uri.toString();
        Log.d(TAG, "Analyzing URI for operation: " + uriString);

        if (uriString.contains("insert"))
            return "INSERT";
        if (uriString.contains("update"))
            return "UPDATE";
        if (uriString.contains("delete"))
            return "DELETE";

        // For most external changes, we'll treat them as UPDATE to be safe
        // The JavaScript side can handle checking if it's actually an insert or update
        return "UPDATE";
    }

    @SuppressLint("Range")
    private void queryUpdatedContacts(String operation) {
        try {
            Cursor cursor = contentResolver.query(
                    ContactsContract.CommonDataKinds.Phone.CONTENT_URI,
                    new String[] {
                            ContactsContract.CommonDataKinds.Phone.CONTACT_ID,
                            ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME,
                            ContactsContract.CommonDataKinds.Phone.NUMBER,
                            ContactsContract.CommonDataKinds.Phone.TYPE,
                            ContactsContract.CommonDataKinds.Phone.LABEL
                    },
                    null,
                    null,
                    ContactsContract.CommonDataKinds.Phone.CONTACT_LAST_UPDATED_TIMESTAMP + " DESC LIMIT 1");

            if (cursor != null && cursor.moveToFirst()) {
                String contactId = cursor
                        .getString(cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.CONTACT_ID));

                // Process all changes for better external sync detection
                // Remove the check for same contact to catch external modifications
                if (true) { // Always process changes for better external sync
                    WritableMap contactMap = Arguments.createMap();
                    contactMap.putString("operation", operation);
                    contactMap.putString("contactId", contactId);

                    if (!operation.equals("DELETE")) {
                        contactMap.putString("displayName", cursor
                                .getString(cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME)));
                        contactMap.putString("phoneNumber",
                                cursor.getString(cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.NUMBER)));
                        contactMap.putString("type", getPhoneTypeLabel(
                                cursor.getInt(cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.TYPE)),
                                cursor.getString(cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.LABEL))));
                    }

                    Log.d(TAG, "Sending contact change event: " + contactMap.toString());
                    sendEvent(contactMap);
                    lastContactId = contactId;
                }
                cursor.close();
            }
        } catch (Exception e) {
            Log.e(TAG, "Error querying contacts: " + e.getMessage());
        }
    }

    private String getPhoneTypeLabel(int type, String customLabel) {
        switch (type) {
            case ContactsContract.CommonDataKinds.Phone.TYPE_HOME:
                return "home";
            case ContactsContract.CommonDataKinds.Phone.TYPE_MOBILE:
                return "mobile";
            case ContactsContract.CommonDataKinds.Phone.TYPE_WORK:
                return "work";
            case ContactsContract.CommonDataKinds.Phone.TYPE_CUSTOM:
                return customLabel != null ? customLabel : "custom";
            default:
                return "other";
        }
    }

    private void sendEvent(WritableMap contactMap) {
        if (reactContext != null && reactContext.hasActiveCatalystInstance()) {
            reactContext
                    .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                    .emit("onContactChange", contactMap);
        }
    }
}
