package com.dylr.app.Utils;

import android.content.ContentProviderOperation;
import android.content.ContentResolver;
import android.content.ContentUris;
import android.content.ContentValues;
import android.database.Cursor;
import android.net.Uri;
import android.provider.ContactsContract;
import android.util.Log;

import java.util.ArrayList;

public class ContactUtils {


    public static boolean updateContact(ContentResolver contentResolver, String recordID,String rawID, String newDisplayName, ArrayList<String> newPhoneNumbers) {
        try {
            // Update the display name
            Uri contactUri = ContentUris.withAppendedId(ContactsContract.Contacts.CONTENT_URI, Long.parseLong(recordID));
            Uri dataUri = ContactsContract.Data.CONTENT_URI;


            Log.e("params",recordID+","+newDisplayName+newPhoneNumbers);


            ContentValues values = new ContentValues();
            values.put(ContactsContract.CommonDataKinds.StructuredName.GIVEN_NAME, newDisplayName);
            values.put(ContactsContract.CommonDataKinds.StructuredName.FAMILY_NAME, ""); // Clear last name
            values.put(ContactsContract.CommonDataKinds.StructuredName.MIDDLE_NAME, ""); // Clear middle name
            values.put(ContactsContract.CommonDataKinds.StructuredName.DISPLAY_NAME, newDisplayName); // Update display name to new first name

            // Define the URI for the Contacts data table


            // Specify the selection criteria: contact ID and MIMETYPE must match StructuredName
            String where = ContactsContract.Data.CONTACT_ID + " = ? AND "
                    + ContactsContract.Data.MIMETYPE + " = ?";
            String[] nameParams = new String[]{recordID, ContactsContract.CommonDataKinds.StructuredName.CONTENT_ITEM_TYPE};

            // Perform the update to change the names
            int nameUpdate = contentResolver.update(dataUri, values, where, nameParams);






            // Remove all existing phone numbers
            String phoneWhere = ContactsContract.Data.CONTACT_ID + " = ? AND " + ContactsContract.Data.MIMETYPE + " = ?";
            String[] phoneParams = new String[]{recordID, ContactsContract.CommonDataKinds.Phone.CONTENT_ITEM_TYPE};

         int deletedPhones = contentResolver.delete(dataUri, phoneWhere, phoneParams);

            // Insert the new phone numbers
            ArrayList<ContentProviderOperation> operations = new ArrayList<>();

            for (String phoneNumber : newPhoneNumbers) {

                Log.e("oooo",phoneNumber);
                operations.add(ContentProviderOperation.newInsert(dataUri)

                        .withValue(ContactsContract.Data.RAW_CONTACT_ID,getRawContactId(contentResolver,recordID))

                        .withValue(ContactsContract.Data.MIMETYPE, ContactsContract.CommonDataKinds.Phone.CONTENT_ITEM_TYPE)
                        .withValue(ContactsContract.CommonDataKinds.Phone.NUMBER, phoneNumber)
                        .withValue(ContactsContract.CommonDataKinds.Phone.TYPE, ContactsContract.CommonDataKinds.Phone.TYPE_MOBILE)
                        .build());
            }

            // Apply the batch of operations to insert new phone numbers
            contentResolver.applyBatch(ContactsContract.AUTHORITY, operations);
//

            return nameUpdate > 0 || !newPhoneNumbers.isEmpty();  // Return true if the contact was updated




        } catch (Exception e) {

            Log.e("error",e.toString());
            return false;
        }
    }

    public static String getRawContactId(ContentResolver contentResolver, String contactId) {
        String rawContactId = null;

        // Query the RawContacts table using the contact ID
        Cursor cursor = contentResolver.query(
                ContactsContract.RawContacts.CONTENT_URI,
                new String[]{ContactsContract.RawContacts._ID},
                ContactsContract.RawContacts.CONTACT_ID + " = ?",
                new String[]{contactId},
                null);

        if (cursor != null && cursor.moveToFirst()) {
            // Get the RAW_CONTACT_ID from the cursor
            rawContactId = cursor.getString(cursor.getColumnIndexOrThrow(ContactsContract.RawContacts._ID));
            cursor.close();
        }

        return rawContactId;
    }




}

