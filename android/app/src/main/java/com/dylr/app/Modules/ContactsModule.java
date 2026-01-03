package com.dylr.app.Modules;

import android.content.ContentProviderOperation;
import android.content.ContentProviderResult;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.net.Uri;
import android.os.AsyncTask;
import android.os.Build;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.ContactsContract;
import android.provider.MediaStore;
import android.util.Log;

import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.facebook.react.bridge.*;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.*;
import java.util.*;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ContactsModule extends ReactContextBaseJavaModule {

    private final ReactContext context;
    private final ExecutorService executorService = Executors.newSingleThreadExecutor();
    public static String jsonData;

    public ContactsModule(ReactApplicationContext reactContext) {
        super(reactContext);
        context = reactContext;
    }

    @Override
    public String getName() {
        return "ContactsModule";
    }

    @ReactMethod
    public void getContacts(Callback callback) {
        Log.e("start", "fetch");
        new FetchContactsTask(getReactApplicationContext(), callback).execute();
    }

    @ReactMethod
    public void createJsonFile(String jsonContent, Callback successCallback, Callback errorCallback) {
        handleFileOperations("contacts.json", jsonContent, successCallback, errorCallback, false);
    }

    @ReactMethod
    public void updateJsonFile(String updatedJsonContent, Callback successCallback, Callback errorCallback) {
        handleFileOperations("contacts.json", updatedJsonContent, successCallback, errorCallback, true);
    }

    @ReactMethod
    public void readJsonFile(final String fileName, final Callback successCallback, final Callback errorCallback) {



        executorService.execute(() -> {
            File jsonFile = new File(context.getFilesDir(), fileName);  // Using app-specific storage
            Log.e("readJsonFile: ",jsonFile.getAbsolutePath() );
            if (!jsonFile.exists()) {
                new Handler(Looper.getMainLooper()).post(() -> errorCallback.invoke("File does not exist."));
                return;
            }

            try (BufferedReader reader = new BufferedReader(new FileReader(jsonFile))) {
                StringBuilder jsonContent = new StringBuilder();
                String line;
                while ((line = reader.readLine()) != null) {
                    jsonContent.append(line);
                }

                jsonData = jsonContent.toString();

                new Handler(Looper.getMainLooper()).post(() -> successCallback.invoke(jsonContent.toString()));
            } catch (Exception e) {
                new Handler(Looper.getMainLooper()).post(() -> errorCallback.invoke("Error reading file: " + e.getMessage()));
            }
        });
    }

    private void handleFileOperations(String fileName, String content, Callback successCallback, Callback errorCallback, boolean update) {
        File jsonFile = new File(context.getFilesDir(), fileName);
        Log.e( "handleFileOperations: ",jsonFile.getAbsolutePath());
        if (!jsonFile.exists() && update) {
            errorCallback.invoke("File does not exist.");
            return;
        }

        try (BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(jsonFile, update))) {
            bufferedWriter.write(content);
            successCallback.invoke(update ? "File updated successfully!" : "File created successfully!");
        } catch (IOException e) {
            errorCallback.invoke("Error writing file: " + e.getMessage());
        }
    }

    private File getAppSpecificStorageDir() {
        return context.getFilesDir();  // Save files in app-specific storage (internal storage)
    }

    // Fetch contacts with name details from the Data table
    private static class FetchContactsTask extends AsyncTask<Void, Void, String> {
        private final Context context;
        private final Callback callback;

        FetchContactsTask(Context context, Callback callback) {
            this.context = context;
            this.callback = callback;
        }

        protected String doInBackground(Void... voids) {
            try {
                Log.e("start", "doinbackground");
                HashMap<String, Contact> contactMap = new HashMap<>();
                ContentResolver contentResolver = context.getContentResolver();
                WritableArray contactsJsonArray = Arguments.createArray();

                // Query for phone numbers
                Cursor phoneCursor = contentResolver.query(
                        ContactsContract.CommonDataKinds.Phone.CONTENT_URI,
                        new String[]{
                                ContactsContract.CommonDataKinds.Phone.CONTACT_ID,
                                ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME,
                                ContactsContract.CommonDataKinds.Phone.NUMBER,
                                ContactsContract.CommonDataKinds.Phone.TYPE,
                                ContactsContract.CommonDataKinds.Phone.LABEL
                        },
                        null,
                        null,
                        ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME + " ASC"
                );

                if (phoneCursor != null) {
                    int contactIdIndex = phoneCursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.CONTACT_ID);
                    int displayNameIndex = phoneCursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME);
                    int phoneNumberIndex = phoneCursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.NUMBER);
                    int phoneTypeIndex = phoneCursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.TYPE);
                    int phoneLabelIndex = phoneCursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.LABEL);

                    while (phoneCursor.moveToNext()) {
                        String contactId = phoneCursor.getString(contactIdIndex);
                        String name = phoneCursor.getString(displayNameIndex);
                        String phoneNumber = phoneCursor.getString(phoneNumberIndex);
                        if (phoneNumber != null) {
                            phoneNumber = phoneNumber.replaceAll("[-\\s]", "");
                        } else {
                            phoneNumber = ""; // or some default value
                        }
                        int phoneType = phoneCursor.getInt(phoneTypeIndex);
                        String phoneLabel = phoneCursor.getString(phoneLabelIndex);

                        Contact contact = contactMap.computeIfAbsent(contactId, id -> new Contact(contactId, name));
                        contact.addPhone(phoneNumber, phoneType, phoneLabel);
                    }
                    phoneCursor.close();
                }

                // Query for structured names (given name, middle name, family name)
                Cursor nameCursor = contentResolver.query(
                        ContactsContract.Data.CONTENT_URI,
                        new String[]{
                                ContactsContract.Data.CONTACT_ID,
                                ContactsContract.CommonDataKinds.StructuredName.GIVEN_NAME,
                                ContactsContract.CommonDataKinds.StructuredName.MIDDLE_NAME,
                                ContactsContract.CommonDataKinds.StructuredName.FAMILY_NAME,
                                ContactsContract.CommonDataKinds.StructuredName.PREFIX
                        },
                        ContactsContract.Data.MIMETYPE + " = ?",
                        new String[]{ContactsContract.CommonDataKinds.StructuredName.CONTENT_ITEM_TYPE},
                        null
                );

                if (nameCursor != null) {
                    int contactIdIndex = nameCursor.getColumnIndex(ContactsContract.Data.CONTACT_ID);
                    int givenNameIndex = nameCursor.getColumnIndex(ContactsContract.CommonDataKinds.StructuredName.GIVEN_NAME);
                    int middleNameIndex = nameCursor.getColumnIndex(ContactsContract.CommonDataKinds.StructuredName.MIDDLE_NAME);
                    int familyNameIndex = nameCursor.getColumnIndex(ContactsContract.CommonDataKinds.StructuredName.FAMILY_NAME);
                    int prefixIndex = nameCursor.getColumnIndex(ContactsContract.CommonDataKinds.StructuredName.PREFIX);

                    while (nameCursor.moveToNext()) {
                        String contactId = nameCursor.getString(contactIdIndex);
                        String givenName = nameCursor.getString(givenNameIndex);
                        String middleName = nameCursor.getString(middleNameIndex);
                        String familyName = nameCursor.getString(familyNameIndex);
                        String prefix = nameCursor.getString(prefixIndex);

                        Contact contact = contactMap.get(contactId);
                        if (contact != null) {
                            contact.setStructuredName(givenName, middleName, familyName, prefix);
                        }
                    }
                    nameCursor.close();
                }

                // Prepare JSON data and save it in batches
                for (Contact contact : contactMap.values()) {
                    WritableMap contactJson = Arguments.createMap();
                    String firstName = contact.prefix != null ? contact.prefix + " " + contact.givenName : contact.givenName;
                    String lastName = (contact.middleName != null ? contact.middleName + (contact.familyName != null ? " " + contact.familyName : "")
                            : (contact.familyName != null ? contact.familyName : ""));

                    String groups = "[{\"id\": 1, \"name\": \"Public\"}]";
                    HashSet<String> uniquePhoneNumbers = new HashSet<>();
                    WritableArray alternateNumbersArray = Arguments.createArray();
                    for (PhoneItem item : contact.phoneNumbers) {
                        String sanitizedPhoneNumber = item.number.replaceAll("[\\s-]", "");
                        alternateNumbersArray.pushString(sanitizedPhoneNumber);

                    }
                    Log.e("doInBackground: alternateNumbersArray", alternateNumbersArray.toString());

                    contactJson.putString("firstName", firstName);
                    contactJson.putString("lastName", lastName);
                    contactJson.putString("phoneNumber", contact.phoneNumbers.get(0).number.replaceAll("[\\s-]", ""));
                    contactJson.putString("userId", "");
                    contactJson.putString("auto_id", contact.contactId);
                    contactJson.putString("profile", "");
                    contactJson.putString("userStatus", "");
                    contactJson.putString("currentCity", "");
                    contactJson.putBoolean("isAlreadyRegistered", false);
                    contactJson.putString("homeCity", "");
                    contactJson.putString("designation", "");
                    contactJson.putString("company", "");
                    contactJson.putString("emailId", "");
                    contactJson.putString("upiId", "");
                    contactJson.putString("bloodGroup", "");
                    contactJson.putString("userQr", "");
                    contactJson.putString("recordID", contact.contactId);
                    contactJson.putBoolean("isFavourite", false);
                    contactJson.putBoolean("isSpam", false);
                    contactJson.putBoolean("isBlock", false);
                    contactJson.putString("defaultNumber", contact.phoneNumbers.get(0).number.replaceAll("[\\s-]", ""));
                    contactJson.putString("availabilityStatus", "");
                    contactJson.putMap("businessUser", Arguments.createMap());
                    contactJson.putString("alternateNumber", alternateNumbersArray.toString());
                    contactJson.putBoolean("isBusinessUser", false);
                    contactJson.putBoolean("fromBusinessUser", false);
                    contactJson.putInt("profileType", 1);
                    contactJson.putString("businessUserNumber", "");
                    contactJson.putString("groups", groups);

                    contactsJsonArray.pushMap(contactJson);

                }

                // Convert WritableArray to List<WritableMap> for sorting
                ArrayList<WritableMap> contactsList = new ArrayList<>();
                for (int i = 0; i < contactsJsonArray.size(); i++) {
                    ReadableMap readableMap = contactsJsonArray.getMap(i);
                    WritableMap writableMap = Arguments.createMap();
                    for (Map.Entry<String, Object> entry : readableMap.toHashMap().entrySet()) {
                        String key = entry.getKey();
                        Object value = entry.getValue();
                        if (value instanceof String) {
                            writableMap.putString(key, (String) value);
                        } else if (value instanceof Integer) {
                            writableMap.putInt(key, (Integer) value);
                        } else if (value instanceof Boolean) {
                            writableMap.putBoolean(key, (Boolean) value);
                        }
                    }
                    contactsList.add(writableMap);
                }

                // Sort the contacts list
                Collections.sort(contactsList, (p1, p2) -> {
                    String name1 = p1.getString("firstName") != null ? p1.getString("firstName") : "";
                    String name2 = p2.getString("firstName") != null ? p2.getString("firstName") : "";
                    return name1.compareToIgnoreCase(name2);
                });

                contactsJsonArray = Arguments.createArray();
                for (WritableMap contact : contactsList) {
                    contactsJsonArray.pushMap(contact);
                }

                // Save contacts data to a JSON file
                File jsonFile = new File(context.getFilesDir(), "contacts.json");

                if (!jsonFile.exists()) {
                    Log.e("doInBackground: ", "file create");


                    jsonFile.createNewFile();
                    FileWriter fileWriter = new FileWriter(jsonFile);
                    BufferedWriter bufferedWriter = new BufferedWriter(fileWriter);
                    bufferedWriter.write(contactsJsonArray.toString());
                    bufferedWriter.close();
//                    Toast.makeText(context, "File created successfully!", Toast.LENGTH_SHORT).show();
                    return contactsJsonArray.toString();
                } else {
                    Log.e("doInBackground: ", "file exists");
                    Log.e("doInBackground: ", "file exist");
                    try (BufferedReader reader = new BufferedReader(new FileReader(jsonFile))) {
                        StringBuilder jsonContent = new StringBuilder();
                        String line;
                        while ((line = reader.readLine()) != null) {
                            jsonContent.append(line);
                        }
                        JSONArray originalArray = new JSONArray(jsonContent.toString());

                        Log.e("originalArray:length ", originalArray.length() + "");
                        Log.e("new array :length ", contactsJsonArray.size() + "");

                        WritableArray newArray = Arguments.createArray();

                        for (int i = 0; i < contactsJsonArray.size(); i++) {
                            // Retrieve the ReadableMap
                            ReadableMap newContactMap = contactsJsonArray.getMap(i);

                            // Convert ReadableMap to JSONObject
                            JSONObject newContact = new JSONObject();

                            // Get the keys from ReadableMap and populate JSONObject
                            for (String key : newContactMap.toHashMap().keySet()) {
                                if (newContactMap.isNull(key)) {
                                    newContact.put(key, JSONObject.NULL);
                                } else {
                                    // Check if the value is a Boolean
                                    if (newContactMap.getType(key) == ReadableType.Boolean) {
                                        newContact.put(key, newContactMap.getBoolean(key)); // Directly put Boolean
                                    } else {
                                        // Add the value to the JSONObject
                                        newContact.put(key, newContactMap.getString(key));
                                    }
                                }
                            }

                            String phoneNumber = newContact.getString("phoneNumber");
//                            Log.e("doInBackground:phoneNumber ", phoneNumber);
                            boolean exists = arrayContainsPhoneNumber(originalArray, phoneNumber);

                            if (exists) {
//                                Log.e("oldContactsMap:containsKey ", phoneNumber);

                                // Assuming getObjectfromArray returns a JSONObject
                                JSONObject oldContact = getObjectfromArray(originalArray, phoneNumber);
                                assert oldContact != null;


                                newContact.put("isFavourite", oldContact.getBoolean("isFavourite")); // Correctly handle Boolean
                                newContact.put("isSpam", oldContact.getBoolean("isSpam")); // Correctly handle Boolean
                                newContact.put("isBlock", oldContact.getBoolean("isBlock")); // Correctly handle Boolean
                                newContact.put("groups", oldContact.getString("groups")); // Correctly handle Boolean
                                newContact.put("defaultNumber", oldContact.getString("defaultNumber")); // Correctly handle Boolean

                                // Convert back to WritableMap if needed
                                WritableMap writableContactMap = Arguments.createMap();
                                for (String key : newContactMap.toHashMap().keySet()) {
                                    if (newContactMap.isNull(key)) {
                                        writableContactMap.putNull(key);
                                    } else {
                                        // Handle Boolean separately
                                        if (newContactMap.getType(key) == ReadableType.Boolean) {
                                            writableContactMap.putBoolean(key, newContact.getBoolean(key)); // Directly put Boolean
                                        } else {
                                            writableContactMap.putString(key, newContact.getString(key));
                                        }
                                    }
                                }
                                newArray.pushMap(writableContactMap);

                            } else {
                                // If recordID does not exist, add the new contact
                                WritableMap writableContactMap = Arguments.createMap();
                                for (String key : newContactMap.toHashMap().keySet()) {
                                    if (newContactMap.isNull(key)) {
                                        writableContactMap.putNull(key);
                                    } else {
                                        // Handle Boolean separately
                                        if (newContactMap.getType(key) == ReadableType.Boolean) {
                                            writableContactMap.putBoolean(key, newContact.getBoolean(key)); // Directly put Boolean
                                        } else {
                                            writableContactMap.putString(key, newContact.getString(key));
                                        }
                                    }
                                }
                                newArray.pushMap(writableContactMap);
                            }
                        }

                        Log.e("newArray: ", newArray.size() + "");

//
                        FileWriter fileWriter = new FileWriter(jsonFile);
                        BufferedWriter bufferedWriter = new BufferedWriter(fileWriter);

                        bufferedWriter.write(newArray.toString());
                        bufferedWriter.close();

//                        Toast.makeText(context, "File Updated successfully!", Toast.LENGTH_SHORT).show();

                        return newArray.toString();

                        // Post success callback to the main thread
//                    new Handler(Looper.getMainLooper()).post(() -> successCallback.invoke(jsonContent.toString()));
                    } catch (Exception e) {
                        Log.e("Exception: ", e.getMessage());
                    }
                }
            } catch (Exception e) {
                return "Error creating file E: " + e.getMessage();
            }


            return "some thing ";
        }


        @Override
        protected void onPostExecute(String result) {
            callback.invoke(result);
        }
    }

    public static JSONObject getObjectfromArray(JSONArray array, String phoneNumber) {
        for (int i = 0; i < array.length(); i++) {
            JSONObject contact = null;
            try {
                contact = array.getJSONObject(i);
                if (contact.getString("phoneNumber").equals(phoneNumber)) {
                    return contact;  // Return the matching JSONObject
                }
            } catch (JSONException e) {
                throw new RuntimeException(e);
            }

        }
        return null;  // Return null if not found
    }


    public static boolean arrayContainsPhoneNumber(JSONArray array, String phoneNumber) {
        List<String> phoneNumbers = new ArrayList<>();

        // Populate ArrayList with phone numbers from JSONArray
        for (int i = 0; i < array.length(); i++) {
            JSONObject contact = null;
            try {
                contact = array.getJSONObject(i);
                phoneNumbers.add(contact.getString("phoneNumber"));

            } catch (JSONException e) {
                throw new RuntimeException(e);
            }
        }

        // Check if the list contains the phone number
        return phoneNumbers.contains(phoneNumber);
    }

    private static class Contact {
        String contactId;
        String name;
        String givenName;
        String middleName;
        String familyName;
        String prefix;
        String primaryPhoneNumber;
        boolean primarySet;
        ArrayList<PhoneItem> phoneNumbers;

        Contact(String contactId, String name) {
            this.contactId = contactId;
            this.name = name;
            this.phoneNumbers = new ArrayList<>();
            this.primarySet = false;
        }

        void addPhone(String number, int type, String label) {
            phoneNumbers.add(new PhoneItem(number, type, label));
        }

        void setPrimaryPhone(String number, int isPrimary) {
            this.primaryPhoneNumber = number;
            this.primarySet = (isPrimary == 1);
        }

        boolean hasPrimaryPhone() {
            return primarySet;
        }

        void setStructuredName(String givenName, String middleName, String familyName, String prefix) {
            this.givenName = givenName;
            this.middleName = middleName;
            this.familyName = familyName;
            this.prefix = prefix;
        }

        WritableMap toMap() {
            WritableMap contactMap = Arguments.createMap();
            contactMap.putString("contactId", contactId);
            contactMap.putString("name", name);
            contactMap.putString("givenName", givenName);
            contactMap.putString("middleName", middleName);
            contactMap.putString("familyName", familyName);
            contactMap.putString("prefix", prefix);

            WritableArray phoneArray = Arguments.createArray();
            for (PhoneItem phoneItem : phoneNumbers) {
                WritableMap phoneMap = Arguments.createMap();
                phoneMap.putString("number", phoneItem.number);
                phoneMap.putString("type", getPhoneTypeLabel(phoneItem.type, phoneItem.label));
                phoneArray.pushMap(phoneMap);
            }

            contactMap.putArray("phoneNumbers", phoneArray);
            return contactMap;
        }

        WritableMap toPrimaryMap() {
            WritableMap contactMap = Arguments.createMap();
            contactMap.putString("contactId", contactId);
            contactMap.putString("name", name);
            contactMap.putString("primaryPhoneNumber", primaryPhoneNumber);
            return contactMap;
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
    }

    // Simple PhoneItem class to hold phone number details
    private static class PhoneItem {
        String number;
        int type;
        String label;

        PhoneItem(String number, int type, String label) {
            this.number = number;
            this.type = type;
            this.label = label;
        }
    }

    // Helper method to convert ReadableMap to JSONObject
    private JSONObject convertReadableMapToJson(ReadableMap readableMap) {
        JSONObject jsonObject = new JSONObject();
        try {
            ReadableMapKeySetIterator iterator = readableMap.keySetIterator();
            while (iterator.hasNextKey()) {
                String key = iterator.nextKey();
                ReadableType type = readableMap.getType(key);
                switch (type) {
                    case Null:
                        jsonObject.put(key, JSONObject.NULL);
                        break;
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
        } catch (JSONException e) {
            Log.e("ContactsModule", "Error converting ReadableMap to JSON: " + e.getMessage());
        }
        return jsonObject;
    }

    // Helper method to convert ReadableArray to JSONArray
    private JSONArray convertReadableArrayToJson(ReadableArray readableArray) {
        JSONArray jsonArray = new JSONArray();
        try {
            for (int i = 0; i < readableArray.size(); i++) {
                ReadableType type = readableArray.getType(i);
                switch (type) {
                    case Null:
                        jsonArray.put(JSONObject.NULL);
                        break;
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
        } catch (JSONException e) {
            Log.e("ContactsModule", "Error converting ReadableArray to JSON: " + e.getMessage());
        }
        return jsonArray;
    }

    // Helper method to update contact in JSON file
    private void updateContactInJson(String contactId, String displayName, ReadableArray phoneNumbers, JSONObject contactData) {
        try {
            File jsonFile = new File(getReactApplicationContext().getFilesDir(), "contacts.json");
            if (!jsonFile.exists()) return;

            // Read existing data
            BufferedReader reader = new BufferedReader(new FileReader(jsonFile));
            StringBuilder jsonStringBuilder = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                jsonStringBuilder.append(line);
            }
            reader.close();

            JSONArray contactsArray = new JSONArray(jsonStringBuilder.toString());
            
            // Find and update the contact
            for (int i = 0; i < contactsArray.length(); i++) {
                JSONObject contact = contactsArray.getJSONObject(i);
                if (contactId.equals(contact.optString("contactId"))) {
                    // Update contact data
                    String[] nameParts = displayName.split(" ");
                    contact.put("firstName", nameParts[0]);
                    contact.put("lastName", nameParts.length > 1 ? nameParts[1] : "");
                    contact.put("phoneNumber", phoneNumbers.getString(0));
                    break;
                }
            }

            // Write back to file
            BufferedWriter writer = new BufferedWriter(new FileWriter(jsonFile));
            writer.write(contactsArray.toString());
            writer.close();
        } catch (Exception e) {
            Log.e("ContactsModule", "Error updating contact in JSON: " + e.getMessage());
        }
    }

    // Helper method to remove contact from JSON file
    private void removeContactFromJson(String contactId) {
        try {
            File jsonFile = new File(getReactApplicationContext().getFilesDir(), "contacts.json");
            if (!jsonFile.exists()) return;

            // Read existing data
            BufferedReader reader = new BufferedReader(new FileReader(jsonFile));
            StringBuilder jsonStringBuilder = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                jsonStringBuilder.append(line);
            }
            reader.close();

            JSONArray contactsArray = new JSONArray(jsonStringBuilder.toString());
            JSONArray updatedArray = new JSONArray();
            
            // Remove the contact
            for (int i = 0; i < contactsArray.length(); i++) {
                JSONObject contact = contactsArray.getJSONObject(i);
                if (!contactId.equals(contact.optString("contactId"))) {
                    updatedArray.put(contact);
                }
            }

            // Write back to file
            BufferedWriter writer = new BufferedWriter(new FileWriter(jsonFile));
            writer.write(updatedArray.toString());
            writer.close();
        } catch (Exception e) {
            Log.e("ContactsModule", "Error removing contact from JSON: " + e.getMessage());
        }
    }

    // Helper method to save the contact to a JSON file
    private void saveContactToJson(String displayName, ReadableArray phoneNumbers, long rawContactId, JSONObject jsonData) {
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

            // Step 2: Create a new contact JSON object
            JSONObject newContact = new JSONObject();

            JSONArray phoneArray = new JSONArray();
            for (int i = 0; i < phoneNumbers.size(); i++) {
                String sanitizedPhoneNumber = phoneNumbers.getString(i).replaceAll("[\\s-]", ""); // Clean up phone number
                phoneArray.put(sanitizedPhoneNumber);
            }

            newContact.put("firstName", nameParts[0]);
            newContact.put("lastName", nameParts.length > 1 ? nameParts[1] : "");
            newContact.put("phoneNumber", phoneArray.get(0).toString()); // Assuming primary phone number
            newContact.put("alternateNumber", phoneArray.toString());
            newContact.put("recordID", rawContactId);
            newContact.put("isFavourite", false);
            newContact.put("isSpam", false);
            newContact.put("isBlock", false);
            
            // Add additional fields from jsonData if available
            if (jsonData.has("userId")) newContact.put("userId", jsonData.getString("userId"));
            if (jsonData.has("profile")) newContact.put("profile", jsonData.getString("profile"));
            if (jsonData.has("userStatus")) newContact.put("userStatus", jsonData.getString("userStatus"));
            if (jsonData.has("currentCity")) newContact.put("currentCity", jsonData.getString("currentCity"));
            if (jsonData.has("homeCity")) newContact.put("homeCity", jsonData.getString("homeCity"));
            if (jsonData.has("designation")) newContact.put("designation", jsonData.getString("designation"));
            if (jsonData.has("company")) newContact.put("company", jsonData.getString("company"));
            if (jsonData.has("emailId")) newContact.put("emailId", jsonData.getString("emailId"));
            if (jsonData.has("upiId")) newContact.put("upiId", jsonData.getString("upiId"));
            if (jsonData.has("bloodGroup")) newContact.put("bloodGroup", jsonData.getString("bloodGroup"));
            if (jsonData.has("userQr")) newContact.put("userQr", jsonData.getString("userQr"));

            // Step 3: Append the new contact to the existing JSON data
            existingContactsArray.put(newContact);

            // Step 4: Write the updated data back to the JSON file
            BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(jsonFile));
            bufferedWriter.write(existingContactsArray.toString());
            bufferedWriter.close();

            Log.e("ContactsModule", "Contact saved to JSON file successfully");

        } catch (Exception e) {
            Log.e("ContactsModule", "Error saving contact to JSON: " + e.getMessage());
            e.printStackTrace();
        }
    }

    @ReactMethod
    public void createContact(String displayName, ReadableArray phoneNumbers, ReadableMap newContact, Callback successCallback, Callback errorCallback) {
        try {
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();
            ArrayList<ContentProviderOperation> ops = new ArrayList<>();

            // Create raw contact
            ops.add(ContentProviderOperation.newInsert(ContactsContract.RawContacts.CONTENT_URI)
                    .withValue(ContactsContract.RawContacts.ACCOUNT_TYPE, null)
                    .withValue(ContactsContract.RawContacts.ACCOUNT_NAME, null)
                    .build());

            // Add name
            if (displayName != null) {
                String[] nameParts = displayName.split(" ");
                ops.add(ContentProviderOperation.newInsert(ContactsContract.Data.CONTENT_URI)
                        .withValueBackReference(ContactsContract.Data.RAW_CONTACT_ID, 0)
                        .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.StructuredName.CONTENT_ITEM_TYPE)
                        .withValue(ContactsContract.CommonDataKinds.StructuredName.GIVEN_NAME, nameParts[0])
                        .withValue(ContactsContract.CommonDataKinds.StructuredName.FAMILY_NAME, nameParts.length > 1 ? nameParts[1] : "")
                        .build());
            }

            // Add phone numbers
            for (int i = 0; i < phoneNumbers.size(); i++) {
                String phoneNumber = phoneNumbers.getString(i);
                ops.add(ContentProviderOperation.newInsert(ContactsContract.Data.CONTENT_URI)
                        .withValueBackReference(ContactsContract.Data.RAW_CONTACT_ID, 0)
                        .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.Phone.CONTENT_ITEM_TYPE)
                        .withValue(ContactsContract.CommonDataKinds.Phone.NUMBER, phoneNumber)
                        .withValue(ContactsContract.CommonDataKinds.Phone.TYPE, ContactsContract.CommonDataKinds.Phone.TYPE_MOBILE)
                        .build());
            }

            // Execute batch operation
            ContentProviderResult[] results = contentResolver.applyBatch(ContactsContract.AUTHORITY, ops);
            if (results != null && results.length > 0) {
                // Save to JSON file
                String rawContactId = results[0].uri.getLastPathSegment();
                saveContactToJson(displayName, phoneNumbers, Long.parseLong(rawContactId), convertReadableMapToJson(newContact));
                successCallback.invoke("Contact created successfully");
            } else {
                errorCallback.invoke("Failed to create contact");
            }
        } catch (Exception e) {
            errorCallback.invoke("Error creating contact: " + e.getMessage());
        }
    }

    @ReactMethod
    public void updateContact(String contactId, String displayName, ReadableArray phoneNumbers, ReadableMap updatedContact, Callback successCallback, Callback errorCallback) {
        try {
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();
            ArrayList<ContentProviderOperation> ops = new ArrayList<>();

            // Update name
            if (displayName != null) {
                String[] nameParts = displayName.split(" ");
                ops.add(ContentProviderOperation.newUpdate(ContactsContract.Data.CONTENT_URI)
                        .withSelection(ContactsContract.Data.CONTACT_ID + "=? AND " + ContactsContract.Data.MIMETYPE + "=?",
                                new String[]{contactId, ContactsContract.CommonDataKinds.StructuredName.CONTENT_ITEM_TYPE})
                        .withValue(ContactsContract.CommonDataKinds.StructuredName.GIVEN_NAME, nameParts[0])
                        .withValue(ContactsContract.CommonDataKinds.StructuredName.FAMILY_NAME, nameParts.length > 1 ? nameParts[1] : "")
                        .build());
            }

            // Delete existing phone numbers
            ops.add(ContentProviderOperation.newDelete(ContactsContract.Data.CONTENT_URI)
                    .withSelection(ContactsContract.Data.CONTACT_ID + "=? AND " + ContactsContract.Data.MIMETYPE + "=?",
                            new String[]{contactId, ContactsContract.CommonDataKinds.Phone.CONTENT_ITEM_TYPE})
                    .build());

            // Add new phone numbers
            for (int i = 0; i < phoneNumbers.size(); i++) {
                String phoneNumber = phoneNumbers.getString(i);
                ops.add(ContentProviderOperation.newInsert(ContactsContract.Data.CONTENT_URI)
                        .withValue(ContactsContract.Data.CONTACT_ID, contactId)
                        .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.Phone.CONTENT_ITEM_TYPE)
                        .withValue(ContactsContract.CommonDataKinds.Phone.NUMBER, phoneNumber)
                        .withValue(ContactsContract.CommonDataKinds.Phone.TYPE, ContactsContract.CommonDataKinds.Phone.TYPE_MOBILE)
                        .build());
            }

            // Execute batch operation
            ContentProviderResult[] results = contentResolver.applyBatch(ContactsContract.AUTHORITY, ops);
            if (results != null && results.length > 0) {
                // Update JSON file
                updateContactInJson(contactId, displayName, phoneNumbers, convertReadableMapToJson(updatedContact));
                successCallback.invoke("Contact updated successfully");
            } else {
                errorCallback.invoke("Failed to update contact");
            }
        } catch (Exception e) {
            errorCallback.invoke("Error updating contact: " + e.getMessage());
        }
    }

    @ReactMethod
    public void deleteContact(String contactId, Callback successCallback, Callback errorCallback) {
        try {
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();
            ArrayList<ContentProviderOperation> ops = new ArrayList<>();

            // Delete the contact
            ops.add(ContentProviderOperation.newDelete(ContactsContract.RawContacts.CONTENT_URI)
                    .withSelection(ContactsContract.RawContacts.CONTACT_ID + "=?", new String[]{contactId})
                    .build());

            // Execute batch operation
            ContentProviderResult[] results = contentResolver.applyBatch(ContactsContract.AUTHORITY, ops);
            if (results != null && results.length > 0) {
                // Remove from JSON file
                removeContactFromJson(contactId);
                successCallback.invoke("Contact deleted successfully");
            } else {
                errorCallback.invoke("Failed to delete contact");
            }
        } catch (Exception e) {
            errorCallback.invoke("Error deleting contact: " + e.getMessage());
        }
    }
}
