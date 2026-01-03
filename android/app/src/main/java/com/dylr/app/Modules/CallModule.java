package com.dylr.app.Modules;


import android.Manifest;
import android.app.Activity;
import android.content.ContentProviderOperation;
import android.content.ContentProviderResult;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.os.Environment;
import android.provider.ContactsContract;
import android.telephony.SubscriptionInfo;
import android.telephony.SubscriptionManager;
import android.util.Log;

import androidx.core.app.ActivityCompat;
import androidx.localbroadcastmanager.content.LocalBroadcastManager;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.ReadableMapKeySetIterator;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.dylr.app.Utils.ContactUtils;
import com.dylr.app.customlist.sectionpickersample.Utils;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.util.ArrayList;
import java.util.List;

public class CallModule extends ReactContextBaseJavaModule {

    public CallModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }
    public static final String ACTION_FRAGMENT_MESSAGE = "com.example.ACTION_FRAGMENT_MESSAGE";
    public static final String EXTRA_MESSAGE = "extra_message";

    @Override
    public String getName() {
        return "CallModule";
    }

    @ReactMethod
    public void getIntent(Promise promise) {
        final Activity activity = getCurrentActivity();
        if (activity == null) {
            promise.reject(new IllegalStateException("getCurrentActivity() returned null"));
            return;
        }

        final Intent intent = activity.getIntent();
        String str = intent.getStringExtra("screen");

        Log.e("str", str + "val");

        promise.resolve(str);
    }



    @ReactMethod
    public void updateContact(String recordID, String rawID, String newDisplayName, ReadableArray phoneNumbers, ReadableMap myData, Callback successCallback, Callback errorCallback) {

        Log.e("hello", "contacts updateContact "+newDisplayName );
        try {
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();
            ArrayList<String> phoneNumbersList = new ArrayList<>();
            for (int i = 0; i < phoneNumbers.size(); i++) {
                phoneNumbersList.add(phoneNumbers.getString(i));
            }

            // Convert myData (ReadableMap) to a JSON object
            JSONObject jsonData = convertReadableMapToJson(myData);
            Log.e("updateContact: jsonDatajsonData",jsonData.toString() );

            // 1. Modify displayName (Combine firstName and lastName)
            jsonData.put("firstName", newDisplayName);
            jsonData.put("lastName", "");
            jsonData.put("displayName", newDisplayName);
            JSONArray jsonPhoneNumbers = new JSONArray(phoneNumbersList);

            // 2. Modify phoneNumbers (update the phone number fields)
            jsonData.put("phoneNumber", jsonPhoneNumbers.getString(0));  // Update primary phoneNumber
            jsonData.put("alternateNumber", jsonPhoneNumbers);  // Update alternateNumber

            // Log the updated JSON to see the result
            Log.e("Updated myData", jsonData.toString());

            // 3. Write the updated data back to a JSON file
            boolean result = replaceContactInJsonFile(recordID, jsonPhoneNumbers.getString(0), jsonData, Utils.FileName);



            // 4. Now perform contact update (you already have this logic)
            if (result) {
                // Also update the contact in the system
                boolean updateResult = ContactUtils.updateContact(contentResolver, recordID, rawID, newDisplayName, phoneNumbersList);

                if (updateResult) {
                    successCallback.invoke("Contact updated successfully in both JSON and system.");
                } else {
                    errorCallback.invoke("Failed to update contact in the system.");
                }
            } else {
                errorCallback.invoke("Failed to update contact in JSON file.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            errorCallback.invoke(e.getMessage());
        }
    }

    // Helper method to convert ReadableMap to JSONObject
    private JSONObject convertReadableMapToJson(ReadableMap readableMap) {
        JSONObject jsonObject = new JSONObject();
        try {
            if (readableMap != null) {
                ReadableMapKeySetIterator iterator = readableMap.keySetIterator();
                while (iterator.hasNextKey()) {
                    String key = iterator.nextKey();
                    switch (readableMap.getType(key)) {
                        case Boolean:
                            jsonObject.put(key, readableMap.getBoolean(key));
                            break;
                        case Number:
                            jsonObject.put(key, readableMap.getDouble(key));
                            break;
                        case String:
                            jsonObject.put(key, readableMap.getString(key));
                            break;
                        case Map:
                            jsonObject.put(key, convertReadableMapToJson(readableMap.getMap(key)));
                            break;
                        case Array:
                            jsonObject.put(key, convertReadableArrayToJson(readableMap.getArray(key)));
                            break;
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return jsonObject;
    }

    // Helper method to convert ReadableArray to JSONArray
    private JSONArray convertReadableArrayToJson(ReadableArray readableArray) {
        JSONArray jsonArray = new JSONArray();
        try {
            if (readableArray != null) {
                for (int i = 0; i < readableArray.size(); i++) {
                    switch (readableArray.getType(i)) {
                        case Boolean:
                            jsonArray.put(readableArray.getBoolean(i));
                            break;
                        case Number:
                            jsonArray.put(readableArray.getDouble(i));
                            break;
                        case String:
                            jsonArray.put(readableArray.getString(i));
                            break;
                        case Map:
                            jsonArray.put(convertReadableMapToJson(readableArray.getMap(i)));
                            break;
                        case Array:
                            jsonArray.put(convertReadableArrayToJson(readableArray.getArray(i)));
                            break;
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return jsonArray;
    }


    private int findContactIndex(JSONArray jsonArray, String rawID, String phoneNumber) throws JSONException {
        for (int i = 0; i < jsonArray.length(); i++) {
            JSONObject contactObject = jsonArray.getJSONObject(i);
            if (contactObject.has("recordID") && contactObject.getString("recordID").equals(rawID)) {
                return i;  // Found by rawID, return index
            } else if (contactObject.has("phoneNumber") && contactObject.getString("phoneNumber").equals(phoneNumber)) {
                return i;  // Found by phoneNumber, return index
            }
        }
        return -1;  // Return -1 if not found
    }

    private boolean replaceContactInJsonFile(String rawID, String phoneNumber, JSONObject updatedObject, String fileName) {
        try {
            File jsonFile = new File(getReactApplicationContext().getFilesDir(), fileName);

            Log.e("replaceContactInJsonFile: ",rawID+"   "+phoneNumber );

            if (!jsonFile.exists()) {
                Log.e("JSON Update", "JSON file does not exist.");
                return false;
            }

            // Read the existing JSON data from the file
            StringBuilder jsonContent = new StringBuilder();
            BufferedReader reader = new BufferedReader(new FileReader(jsonFile));
            String line;
            while ((line = reader.readLine()) != null) {
                jsonContent.append(line);
            }
            reader.close();

            // Parse the content into a JSON array
            JSONArray jsonArray = new JSONArray(jsonContent.toString());

            Log.e( "replaceContactInJsonFile: ",jsonArray.toString() );
            // Find the index of the contact based on rawID or phoneNumber
            int contactIndex = findContactIndex(jsonArray, rawID, phoneNumber);
            if (contactIndex == -1) {
                Log.e("JSON Update", "Contact not found in JSON file.");
                return false;  // Contact not found
            }

            // Replace the contact at the found index

            Log.e("coontacctindex",contactIndex+","+updatedObject);
            jsonArray.put(contactIndex, updatedObject);

            // Write the updated JSON array back to the file
            FileWriter fileWriter = new FileWriter(jsonFile);
            fileWriter.write(jsonArray.toString(4));  // Pretty print with indentation
            fileWriter.flush();
            fileWriter.close();

            ContactsModule.jsonData = jsonArray.toString(4);

            Intent intent = new Intent(ACTION_FRAGMENT_MESSAGE);
            intent.putExtra(EXTRA_MESSAGE, "qqq");

            LocalBroadcastManager.getInstance(getReactApplicationContext()).sendBroadcast(intent);


            Log.e("JSON Update", "Contact updated successfully in JSON file.");
            return true;

        } catch (Exception e) {
            e.printStackTrace();
            Log.e( "replaceContactInJsonFile: ",e.getMessage() );
            return false;
        }
    }
    @ReactMethod
    public void createContact(String displayName, ReadableArray phoneNumbers,ReadableMap newContact, Callback successCallback, Callback errorCallback) {
        Log.e("hello", "create contact: " + displayName);
        JSONObject jsonData = convertReadableMapToJson(newContact);

        try {
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();
            ArrayList<ContentProviderOperation> ops = new ArrayList<>();

            ops.add(ContentProviderOperation.newInsert(ContactsContract.RawContacts.CONTENT_URI)
                    .withValue(ContactsContract.RawContacts.ACCOUNT_TYPE, null)
                    .withValue(ContactsContract.RawContacts.ACCOUNT_NAME, null)
                    .build());

            if (displayName != null) {
                ops.add(ContentProviderOperation.newInsert(ContactsContract.Data.CONTENT_URI)
                        .withValueBackReference(ContactsContract.Data.RAW_CONTACT_ID, 0)
                        .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.StructuredName.CONTENT_ITEM_TYPE)
                        .withValue(ContactsContract.CommonDataKinds.StructuredName.DISPLAY_NAME, displayName)
                        .build());
            }

            for (int i = 0; i < phoneNumbers.size(); i++) {
                String phoneNumber = phoneNumbers.getString(i);
                if (phoneNumber != null) {
                    ops.add(ContentProviderOperation.newInsert(ContactsContract.Data.CONTENT_URI)
                            .withValueBackReference(ContactsContract.Data.RAW_CONTACT_ID, 0)
                            .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.Phone.CONTENT_ITEM_TYPE)
                            .withValue(ContactsContract.CommonDataKinds.Phone.NUMBER, phoneNumber)
                            .withValue(ContactsContract.CommonDataKinds.Phone.TYPE, ContactsContract.CommonDataKinds.Phone.TYPE_MOBILE)
                            .build());
                }
            }

            contentResolver.applyBatch(ContactsContract.AUTHORITY, ops);

            // Step 4: Apply the batch operation and get the result
            ContentProviderResult[] results = contentResolver.applyBatch(ContactsContract.AUTHORITY, ops);

            // Step 5: Retrieve the RawContact ID (recordID)
            long rawContactId = -1;
            if (results != null && results.length > 0 && results[0].uri != null) {
                rawContactId = Long.parseLong(results[0].uri.getLastPathSegment());
                Log.e("recordID", "New contact RawContact ID: " + rawContactId);
            }
            saveContactToJson(displayName, phoneNumbers,rawContactId,jsonData);

            Intent intent = new Intent(ACTION_FRAGMENT_MESSAGE);
            intent.putExtra(EXTRA_MESSAGE, "qqq");
            LocalBroadcastManager.getInstance(getReactApplicationContext()).sendBroadcast(intent);


            successCallback.invoke("Contact created successfully");
        } catch (Exception e) {
            e.printStackTrace();
            errorCallback.invoke(e.getMessage());
        }
    }
    private File getDownloadDir() {
        return Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
    }

    // Helper method to save the contact to a JSON file
    private void saveContactToJson(String displayName, ReadableArray phoneNumbers,long rawContactId,JSONObject jsonData) {
        try {

            String[] nameParts = displayName.split(" ");

            // File location for JSON (external storage or app-specific directory)
            File jsonFile = new File(getReactApplicationContext().getFilesDir(), "contacts.json");

            // Step 1: Read existing data from the JSON file (if any)
            JSONArray existingContactsArray = new JSONArray();
            if (jsonFile.exists() && jsonFile.length() != 0) {
                BufferedReader bufferedReader = new BufferedReader(new FileReader(jsonFile));
                StringBuilder jsonStringBuilder = new StringBuilder();
                String line;
                while ((line = bufferedReader.readLine()) != null) {
                    jsonStringBuilder.append(line);
                }
                bufferedReader.close();
                existingContactsArray = new JSONArray(jsonStringBuilder.toString());
            }
            String groups = "[{\"id\": 1, \"name\": \"Public\"}]";

            // Step 2: Create a new contact JSON object
            JSONObject newContact = new JSONObject();


            JSONArray phoneArray = new JSONArray();
            for (int i = 0; i < phoneNumbers.size(); i++) {
                String sanitizedPhoneNumber = phoneNumbers.getString(i).replaceAll("[\\s-]", ""); // Clean up phone number
                phoneArray.put(sanitizedPhoneNumber);
            }

            newContact.put("firstName", nameParts[0]);
            newContact.put("lastName", nameParts.length > 1 ? nameParts[1] : "");
            newContact.put("phoneNumber",phoneArray.get(0).toString()); // Assuming primary phone number
            newContact.put("alternateNumber", phoneArray.toString()); // Assuming no alternate number for simplicity
            newContact.put("userId", jsonData.getString("userId"));
            newContact.put("auto_id", jsonData.getString("userId"));
            newContact.put("profile", jsonData.getString("profile"));
            newContact.put("userStatus", jsonData.getString("userStatus"));
            newContact.put("currentCity", jsonData.getString("currentCity"));
            newContact.put("isAlreadyRegistered", false);
            newContact.put("homeCity", jsonData.getString("homeCity"));
            newContact.put("designation", jsonData.getString("designation"));
            newContact.put("company", jsonData.getString("company"));
            newContact.put("emailId", jsonData.getString("emailId"));
            newContact.put("upiId", jsonData.getString("upiId"));
            newContact.put("bloodGroup", jsonData.getString("bloodGroup"));
            newContact.put("userQr", jsonData.getString("userQr"));
            newContact.put("recordID", rawContactId);
            newContact.put("isFavourite", false);
            newContact.put("isSpam", false);
            newContact.put("isBlock", false);
            newContact.put("defaultNumber", jsonData.getString("defaultNumber"));
            newContact.put("availabilityStatus", "");
            newContact.put("businessUser", Arguments.createMap());
            newContact.put("isBusinessUser", false);
            newContact.put("fromBusinessUser", false);
            newContact.put("profileType", 1);
            newContact.put("businessUserNumber", "");
            newContact.put("groups", groups);



            Log.e("newContact in java",newContact.toString());

            // Step 3: Append the new contact to the existing JSON data
            existingContactsArray.put(newContact);

            // Step 4: Write the updated data back to the JSON file
            FileWriter fileWriter = new FileWriter(jsonFile);
            BufferedWriter bufferedWriter = new BufferedWriter(fileWriter);
            try (BufferedWriter writer = new BufferedWriter(new FileWriter(jsonFile))) {
                writer.write(existingContactsArray.toString());
            }
            bufferedWriter.close();
            Intent intent = new Intent(ACTION_FRAGMENT_MESSAGE);
            intent.putExtra(EXTRA_MESSAGE, "qqq");
            LocalBroadcastManager.getInstance(getReactApplicationContext()).sendBroadcast(intent);


            Log.e("ContactManager", "Contact saved to JSON file successfully");

        } catch (Exception e) {
            Log.e("ContactManager", "Error saving contact to JSON: " + e.getMessage());
            e.printStackTrace();
        }
    }


    @ReactMethod
    private void checkSIMAvailability(Callback successCallback, Callback errorCallback) {
        try {
            SubscriptionManager subscriptionManager = (SubscriptionManager) getReactApplicationContext().getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE);

            if (ActivityCompat.checkSelfPermission(getReactApplicationContext(), Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED) {
                errorCallback.invoke("Permission not granted to read phone state.");
                return;
            }

            List<SubscriptionInfo> subscriptionInfoList = subscriptionManager.getActiveSubscriptionInfoList();

            if (subscriptionInfoList != null && subscriptionInfoList.size() > 0) {
                JSONArray simArray = new JSONArray();

                for (SubscriptionInfo info : subscriptionInfoList) {
                    if (info.getSimSlotIndex() >= 0 &&
                            info.getCarrierName() != null &&
                            !info.getCarrierName().toString().isEmpty() &&
                            !info.getCarrierName().toString().equalsIgnoreCase("No services")) {

                        JSONObject simInfo = new JSONObject();
                        simInfo.put("carrierName", info.getCarrierName().toString());
                        simInfo.put("simSlotIndex", info.getSimSlotIndex());
                        simArray.put(simInfo);
                    }
                }


                Log.e("sim array",simArray.toString());

                // Pass the JSON array to the success callback
                successCallback.invoke(simArray.toString());
            } else {
                // No SIM cards available
                errorCallback.invoke("No SIM cards are available.");
            }
        } catch (Exception e) {
            // Handle any unexpected errors
            errorCallback.invoke("An error occurred: " + e.getMessage());
        }
    }

    @ReactMethod
    public void deleteContact(String recordID, String phoneNumber, Callback successCallback, Callback errorCallback) {
        try {

            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();
            Log.e("check","check");

            Log.e("DeleteContact", "Attempting to delete Contact ID: " + recordID + " | Phone: " + phoneNumber);
            String rawContactId = findRawContactId(recordID, phoneNumber, contentResolver);

            if (rawContactId == null) {
                Log.e("DeleteContact", "No matching contact found for ID: " + recordID + " or phone number: " + phoneNumber);
                boolean jsonUpdateResult = deleteContactFromJsonFile("", phoneNumber);

                if (jsonUpdateResult) {
                    Intent intent = new Intent(ACTION_FRAGMENT_MESSAGE);
                    intent.putExtra(EXTRA_MESSAGE, "qqq");
                    LocalBroadcastManager.getInstance(getReactApplicationContext()).sendBroadcast(intent);
                    Log.e("check", "check4");

                    successCallback.invoke("Contact deleted successfully from both the device and JSON file.");
                } else {
                    errorCallback.invoke("Failed to delete contact from JSON file.");
                }

            } else {
                Log.e("DeleteContact", "Deleting Contact with RawContactID: " + rawContactId);

                // Step 1: Delete from Data Table (Phone numbers, Emails, etc.)
                int dataDeleted = contentResolver.delete(
                        ContactsContract.Data.CONTENT_URI,
                        ContactsContract.Data.RAW_CONTACT_ID + " = ?",
                        new String[]{rawContactId}
                );

                // Step 2: Delete from RawContacts Table
                int rawDeleted = contentResolver.delete(
                        ContactsContract.RawContacts.CONTENT_URI,
                        ContactsContract.RawContacts._ID + " = ?",
                        new String[]{rawContactId}
                );

                // Step 3: Delete from Contacts Table (Final cleanup)
                int contactDeleted = contentResolver.delete(
                        ContactsContract.Contacts.CONTENT_URI,
                        ContactsContract.Contacts._ID + " = ?",
                        new String[]{recordID}
                );

                Log.e("DeleteContact", "Data Deleted: " + dataDeleted);
                Log.e("DeleteContact", "Raw Contacts Deleted: " + rawDeleted);
                Log.e("DeleteContact", "Contacts Deleted: " + contactDeleted);

                if (rawContactId.length() > 0) {
                    // If successfully deleted from the system, update the JSON file
                    boolean jsonUpdateResult = deleteContactFromJsonFile(recordID, phoneNumber);
                    Log.e("check", "check3");

                    if (jsonUpdateResult) {
                        Intent intent = new Intent(ACTION_FRAGMENT_MESSAGE);
                        intent.putExtra(EXTRA_MESSAGE, "qqq");
                        LocalBroadcastManager.getInstance(getReactApplicationContext()).sendBroadcast(intent);
                        Log.e("check", "check4");

                        successCallback.invoke("Contact deleted successfully from both the device and JSON file.");
                    } else {
                        errorCallback.invoke("Failed to delete contact from JSON file.");
                    }
                } else {
                    errorCallback.invoke("Failed to delete contact from the system.");
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            Log.e("eeeeee",e.getMessage());
            errorCallback.invoke(e.getMessage());
        }
    }

    private String findRawContactId(String recordID, String phoneNumber, ContentResolver contentResolver) {
        String rawContactId = null;

        // Step 1: Try finding by Record ID
        Cursor cursor = contentResolver.query(
                ContactsContract.RawContacts.CONTENT_URI,
                new String[]{ContactsContract.RawContacts._ID},
                ContactsContract.RawContacts.CONTACT_ID + " = ?",
                new String[]{recordID},
                null
        );

        if (cursor != null && cursor.moveToFirst()) {
            rawContactId = cursor.getString(0);
            cursor.close();
            return rawContactId; // Found by ID
        }
        if (cursor != null) cursor.close();

        Log.e("DeleteContact", "Record ID not found. Searching by phone number...");

        // Step 2: If not found, try finding by phone number
        Cursor phoneCursor = contentResolver.query(
                ContactsContract.CommonDataKinds.Phone.CONTENT_URI,
                new String[]{ContactsContract.CommonDataKinds.Phone.CONTACT_ID},
                ContactsContract.CommonDataKinds.Phone.NUMBER + " = ?",
                new String[]{phoneNumber},
                null
        );

        if (phoneCursor != null && phoneCursor.moveToFirst()) {
            String foundContactId = phoneCursor.getString(0);
            phoneCursor.close();

            // Now find the raw contact ID for this contact ID
            Cursor rawCursor = contentResolver.query(
                    ContactsContract.RawContacts.CONTENT_URI,
                    new String[]{ContactsContract.RawContacts._ID},
                    ContactsContract.RawContacts.CONTACT_ID + " = ?",
                    new String[]{foundContactId},
                    null
            );

            if (rawCursor != null && rawCursor.moveToFirst()) {
                rawContactId = rawCursor.getString(0);
                rawCursor.close();
            }
        }

        if (phoneCursor != null) phoneCursor.close();
        return rawContactId;
    }


    private boolean deleteContactFromJsonFile(String rawID, String phoneNumber) {
        try {
            File jsonFile = new File(getReactApplicationContext().getFilesDir(), Utils.FileName);
            Log.e("phoneNumber",phoneNumber);
            if (!jsonFile.exists()) {
                Log.e("JSON Delete", "JSON file does not exist.");
                return false;
            }

            // Read the existing JSON data from the file
            StringBuilder jsonContent = new StringBuilder();
            BufferedReader reader = new BufferedReader(new FileReader(jsonFile));
            String line;
            while ((line = reader.readLine()) != null) {
                jsonContent.append(line);
            }
            reader.close();
            Log.e("check","check5");

            // Parse the content into a JSON array
            JSONArray jsonArray = new JSONArray(jsonContent.toString());

            // Find the index of the contact based on rawID or phoneNumber
            int contactIndex = findContactIndex(jsonArray, rawID, phoneNumber);
            if (contactIndex == -1) {
                Log.e("JSON Delete", "Contact not found in JSON file.");
                return false;  // Contact not found
            }
            Log.e("check","check6");

            // Remove the contact from the JSON array
            jsonArray.remove(contactIndex);

            // Write the updated JSON array back to the file
            FileWriter fileWriter = new FileWriter(jsonFile);
            fileWriter.write(jsonArray.toString(4));
            fileWriter.flush();
            fileWriter.close();

            Log.e("JSON Delete", "Contact deleted successfully from JSON file.");
            return true;

        } catch (Exception e) {
            Log.e("deleteContactFromJsonFile: ", e.getMessage());
            e.printStackTrace();
            return false;
        }
    }

    @ReactMethod
    public void onNewIntent(Intent intent) {
        Log.e("react context","new intent");
        String screen = intent.getStringExtra("screen");
        if (screen != null) {
            getReactApplicationContext().getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("onNewIntent", screen);
        }
    }

    @ReactMethod
    public void openReactCallScreen() {
    }
}