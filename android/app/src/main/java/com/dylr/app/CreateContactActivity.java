package com.dylr.app;

import android.content.ContentProviderOperation;
import android.content.ContentResolver;
import android.content.Intent;
import android.os.Bundle;
import android.provider.ContactsContract;
import android.text.TextUtils;
import android.util.Log;
import android.view.View;
import android.view.inputmethod.InputMethodManager;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.localbroadcastmanager.content.LocalBroadcastManager;
import androidx.recyclerview.widget.GridLayoutManager;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.facebook.react.bridge.Arguments;
import com.dylr.app.Adapter.GroupsAdapter;
import com.dylr.app.getset.Group;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.util.ArrayList;
import java.util.List;

public class CreateContactActivity extends AppCompatActivity {

    private String username = "";
    private String phoneNumber = "";
    private String phoneNumber2 = "";
    private String firstName = "", lastName = "";

    private List<Group> selectedGroups = new ArrayList<>(); // Store selected groups

    private RecyclerView recyclerView;
    private GroupsAdapter adapter;

    EditText mobileNumber1, mobileNumber2, editName;
    TextView saveTv;

    public static final String ACTION_FRAGMENT_MESSAGE = "com.example.ACTION_FRAGMENT_MESSAGE";
    public static final String EXTRA_MESSAGE = "extra_message";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_create_contact);

        recyclerView = findViewById(R.id.groupsRecyclerView);
        mobileNumber1 = findViewById(R.id.mobileNumber1);
        mobileNumber2 = findViewById(R.id.mobileNumber2);
        saveTv = findViewById(R.id.saveTv);
        editName = findViewById(R.id.editName);

        // Retrieve the matching data or contact data passed from the previous activity
        Intent intent = getIntent();
        String matchingData = intent.getStringExtra("matchingData"); // If you passed matching data
        String contactData = intent.getStringExtra("contactData");   // If you passed phone number data
// Inside CreateContactActivity

        if (contactData != null) {
            try {
                // Convert the string back into a JSONObject
                JSONObject contactJson = new JSONObject(contactData);

                // Extract the phone number from the JSON object
                String phoneNumber = contactJson.getString("phone_number");

                // Log the phone number for debugging
                Log.e("Contact Data: ", phoneNumber);

                // Set the phone number to the UI (e.g., an EditText or TextView)
                if (phoneNumber != null && phoneNumber.length() > 0) {
                    mobileNumber1.setText(phoneNumber);
                }
            } catch (JSONException e) {
                e.printStackTrace();
            }
        }



        GridLayoutManager gridLayoutManager = new GridLayoutManager(getApplicationContext(), 2, LinearLayoutManager.HORIZONTAL, false);
        recyclerView.setLayoutManager(gridLayoutManager);

        // Sample data for the groups
        List<Group> groupsList = new ArrayList<>();
        groupsList.add(new Group(1, "Public", true));
        groupsList.add(new Group(2, "Friends", false));
        groupsList.add(new Group(3, "Family", false));
        groupsList.add(new Group(4, "Office", false));
        groupsList.add(new Group(5, "Group-1", false));
        groupsList.add(new Group(6, "Group-2", false));
        groupsList.add(new Group(7, "Group-3", false));
        groupsList.add(new Group(8, "Group-4", false));

        adapter = new GroupsAdapter(this, groupsList, new GroupsAdapter.OnGroupSelectedListener() {
            @Override
            public void onGroupSelected(Group group) {
                if (!selectedGroups.contains(group)) {
                    selectedGroups.add(group); // Add to the list if selected
                }
            }

            @Override
            public void onGroupUnselected(Group group) {
                selectedGroups.remove(group); // Remove from the list if unselected
            }
        });
        recyclerView.setAdapter(adapter);

        // Save button listener
        saveTv.setOnClickListener(v -> onSaveContact());
    }

    private void hideKeyboard() {
        InputMethodManager inputMethodManager = (InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
        View view = this.getCurrentFocus();
        if (view == null) {
            view = new View(this);  // Create an empty view if no view is focused
        }
        inputMethodManager.hideSoftInputFromWindow(view.getWindowToken(), 0);
    }

    private void onSaveContact() {
        hideKeyboard();

        username = editName.getText().toString().trim();
        phoneNumber = mobileNumber1.getText().toString().trim();
        phoneNumber2 = mobileNumber2.getText().toString().trim();

        if (TextUtils.isEmpty(username)) {
            showMessage("Enter Name");
        } else if (TextUtils.isEmpty(phoneNumber)) {
            showMessage("Enter Mobile Number");
        }  else {
            String[] nameParts = username.split(" ");
            firstName = nameParts[0];
            lastName = nameParts.length > 1 ? nameParts[1] : "";
            hideKeyboard();
            // Create the contact and save to Android Contacts and JSON
            createContactInContactsProvider(firstName, lastName, phoneNumber, phoneNumber2);
            showMessage("Contact Created");
//            finish();  // Close the current activity after saving
        }
    }

    // Function to create a contact in the Contacts provider
    private void createContactInContactsProvider(String firstName, String lastName, String phoneNumber, String phoneNumber2) {
        try {
            ContentResolver contentResolver = getContentResolver();
            ArrayList<ContentProviderOperation> ops = new ArrayList<>();

            // Insert a new raw contact
            ops.add(ContentProviderOperation.newInsert(ContactsContract.RawContacts.CONTENT_URI)
                    .withValue(ContactsContract.RawContacts.ACCOUNT_TYPE, null)
                    .withValue(ContactsContract.RawContacts.ACCOUNT_NAME, null)
                    .build());

            // Add name to contact
            ops.add(ContentProviderOperation.newInsert(ContactsContract.Data.CONTENT_URI)
                    .withValueBackReference(ContactsContract.Data.RAW_CONTACT_ID, 0)
                    .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.StructuredName.CONTENT_ITEM_TYPE)
                    .withValue(ContactsContract.CommonDataKinds.StructuredName.DISPLAY_NAME, firstName + " " + lastName)
                    .build());

            // Add phone number
            ops.add(ContentProviderOperation.newInsert(ContactsContract.Data.CONTENT_URI)
                    .withValueBackReference(ContactsContract.Data.RAW_CONTACT_ID, 0)
                    .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.Phone.CONTENT_ITEM_TYPE)
                    .withValue(ContactsContract.CommonDataKinds.Phone.NUMBER, phoneNumber)
                    .withValue(ContactsContract.CommonDataKinds.Phone.TYPE, ContactsContract.CommonDataKinds.Phone.TYPE_MOBILE)
                    .build());

            if (!TextUtils.isEmpty(phoneNumber2)) {
                // Add second phone number
                ops.add(ContentProviderOperation.newInsert(ContactsContract.Data.CONTENT_URI)
                        .withValueBackReference(ContactsContract.Data.RAW_CONTACT_ID, 0)
                        .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.Phone.CONTENT_ITEM_TYPE)
                        .withValue(ContactsContract.CommonDataKinds.Phone.NUMBER, phoneNumber2)
                        .withValue(ContactsContract.CommonDataKinds.Phone.TYPE, ContactsContract.CommonDataKinds.Phone.TYPE_MOBILE)
                        .build());
            }

            contentResolver.applyBatch(ContactsContract.AUTHORITY, ops);

            // Save contact to JSON
            saveContactToJson(firstName, lastName, phoneNumber, phoneNumber2);

        } catch (Exception e) {
            e.printStackTrace();
            showMessage("Failed to create contact");
        }
    }

    // Function to save contact to JSON file
    private void saveContactToJson(String firstName, String lastName, String phoneNumber, String phoneNumber2) {
        try {
            // File location for JSON (external storage or app-specific directory)
            File jsonFile = new File(getFilesDir(), "contacts.json");
            JSONArray groupsArray = new JSONArray();
            for (Group group : selectedGroups) {
                JSONObject groupJson = new JSONObject();
                groupJson.put("id", group.getId());
                groupJson.put("name", group.getName());
                groupsArray.put(groupJson);
            }

            // Create new contact JSON object
            JSONObject newContact = new JSONObject();
            JSONArray phoneArray = new JSONArray();
            phoneArray.put(phoneNumber);
            if (phoneNumber2.length()>0){
                phoneArray.put(phoneNumber2);

            }

            newContact.put("firstName", firstName);
            newContact.put("lastName", lastName.length() > 1 ? lastName : "");
            newContact.put("phoneNumber",phoneArray.get(0).toString()); // Assuming primary phone number
            newContact.put("alternateNumber", phoneArray.toString()); // Assuming no alternate number for simplicity
            newContact.put("userId", "");
            newContact.put("auto_id", "");
            newContact.put("profile", "");
            newContact.put("userStatus", "");
            newContact.put("currentCity","");
            newContact.put("isAlreadyRegistered", false);
            newContact.put("homeCity", "");
            newContact.put("designation", "");
            newContact.put("company", "");
            newContact.put("emailId", "");
            newContact.put("upiId","");
            newContact.put("bloodGroup", "");
            newContact.put("userQr", "");
            newContact.put("recordID", "");
            newContact.put("isFavourite", false);
            newContact.put("isSpam", false);
            newContact.put("isBlock", false);
            newContact.put("defaultNumber", phoneNumber);
            newContact.put("availabilityStatus", "");
            newContact.put("businessUser", Arguments.createMap());
            newContact.put("isBusinessUser", false);
            newContact.put("fromBusinessUser", false);
            newContact.put("profileType", 1);
            newContact.put("businessUserNumber", "");
            newContact.put("groups", groupsArray);



            Log.e("newContact in java",newContact.toString());


            // Read existing contacts JSON file
            JSONArray existingContactsArray = new JSONArray();
            if (jsonFile.exists() && jsonFile.length() != 0) {
                existingContactsArray = new JSONArray(readFile(jsonFile));
            }

            // Add new contact to the array
            existingContactsArray.put(newContact);

            // Write updated contacts to JSON file
            BufferedWriter writer = new BufferedWriter(new FileWriter(jsonFile));
            writer.write(existingContactsArray.toString());
            writer.close();


            Intent intent = new Intent(ACTION_FRAGMENT_MESSAGE);
            intent.putExtra(EXTRA_MESSAGE, "qqq");
            LocalBroadcastManager.getInstance(this).sendBroadcast(intent);

            finish();
            Log.e("create contact screen", "Contact saved to JSON file successfully");

        } catch (Exception e) {
            e.printStackTrace();
            showMessage("Failed to save contact to JSON");
        }
    }

    // Helper method to read file content as a string
    private String readFile(File file) throws Exception {
        java.io.BufferedReader br = new java.io.BufferedReader(new java.io.FileReader(file));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) {
            sb.append(line);
        }
        br.close();
        return sb.toString();
    }

    // Function to show toast messages
    private void showMessage(String message) {
        Toast.makeText(this, message, Toast.LENGTH_SHORT).show();
    }
}
