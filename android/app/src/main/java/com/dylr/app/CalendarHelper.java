package com.dylr.app;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.net.Uri;
import android.provider.CalendarContract;
import android.widget.Toast;
import android.content.Context;

import java.util.TimeZone;

public class CalendarHelper {

    public static void addReminderToCalendar(Context context, String title, String description, long startTimeMillis) {
        ContentResolver cr = context.getContentResolver();
        ContentValues values = new ContentValues();
        values.put(CalendarContract.Events.DTSTART, startTimeMillis);
        values.put(CalendarContract.Events.DTEND, startTimeMillis + 60 * 60 * 1000); // 1 hour duration
        values.put(CalendarContract.Events.TITLE, title);
        values.put(CalendarContract.Events.DESCRIPTION, description);
        values.put(CalendarContract.Events.CALENDAR_ID, 1); // Use the primary calendar
        values.put(CalendarContract.Events.EVENT_TIMEZONE, TimeZone.getDefault().getID());

        Uri uri = cr.insert(CalendarContract.Events.CONTENT_URI, values);

        if (uri != null) {
            long eventId = Long.parseLong(uri.getLastPathSegment());
            Toast.makeText(context, "Follow-up added to calendar", Toast.LENGTH_SHORT).show();
        } else {
            Toast.makeText(context, "Failed to add Follow-up to calendar", Toast.LENGTH_SHORT).show();
        }
    }
}