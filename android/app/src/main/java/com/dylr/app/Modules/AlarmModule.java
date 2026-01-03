package com.dylr.app.Modules;

import android.annotation.SuppressLint;
import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.util.Log;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.dylr.app.Alarm.AlarmReceiver;
import com.dylr.app.Alarm.AlarmService;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

import com.dylr.app.R;

public class AlarmModule extends ReactContextBaseJavaModule {
    private static ReactApplicationContext reactContext;

    AlarmModule(ReactApplicationContext context) {
        super(context);
        reactContext = context;
    }

    @Override
    public String getName() {
        return "AlarmModule";
    }

    @SuppressLint("ScheduleExactAlarm")
    @ReactMethod
    public void setReminder(String name, String note, double triggerAtMillisDouble, String number) {
        long triggerAtMillis = (long) triggerAtMillisDouble;

        Log.e("setreminder", "Setting reminder: " + triggerAtMillis + " for " + name);

        createNotificationChannel();
        String date = convertTimestamp(triggerAtMillis);

        // Set the alarm time
        Calendar calendar = Calendar.getInstance();
        calendar.setTimeInMillis(triggerAtMillis);

        Intent intent = new Intent(reactContext, AlarmReceiver.class);
        intent.putExtra("name", name);
        intent.putExtra("note", note);
        intent.putExtra("number", number);
        intent.putExtra("date", date);

        int requestCode = getRequestCode(name, note, number, date);
        PendingIntent pendingIntent = PendingIntent.getBroadcast(
                reactContext,
                requestCode,
                intent,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        AlarmManager alarmManager = (AlarmManager) reactContext.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager != null) {
            try {
                alarmManager.setExact(AlarmManager.RTC_WAKEUP, calendar.getTimeInMillis(), pendingIntent);
                Log.e("AlarmModule", "Alarm set successfully with request code: " + requestCode);
            } catch (Exception e) {
                Log.e("AlarmModule", "Error setting alarm: " + e.getMessage());
            }
        }
    }

    @ReactMethod
    public void cancelReminder(String name, String note, double triggerAtMillisDouble, String number) {
        long triggerAtMillis = (long) triggerAtMillisDouble;
        String date = convertTimestamp(triggerAtMillis);

        Log.e("cancelReminder", "Canceling reminder for: " + name);

        Intent intent = new Intent(reactContext, AlarmReceiver.class);
        intent.putExtra("name", name);
        intent.putExtra("note", note);
        intent.putExtra("number", number);
        intent.putExtra("date", date);

        int requestCode = getRequestCode(name, note, number, date);
        PendingIntent pendingIntent = PendingIntent.getBroadcast(
                reactContext,
                requestCode,
                intent,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        AlarmManager alarmManager = (AlarmManager) reactContext.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager != null) {
            alarmManager.cancel(pendingIntent);
            Log.e("AlarmModule", "Alarm canceled with request code: " + requestCode);
        }

        // Also stop any active alarm service and notification for this specific alarm
        int notificationId = generateAlarmKey(name, note, number, date).hashCode();
        if (notificationId < 0) {
            notificationId = Math.abs(notificationId);
        }
        AlarmService.stopSpecificAlarm(reactContext, notificationId);
    }

    @SuppressLint("ScheduleExactAlarm")
    @ReactMethod
    public void updateReminder(String name, String note, double oldTriggerAtMillisDouble,
            double newTriggerAtMillisDouble, String number) {
        // Cancel the existing reminder with old time
        cancelReminder(name, note, oldTriggerAtMillisDouble, number);

        // Set the new reminder with new time
        setReminder(name, note, newTriggerAtMillisDouble, number);

        Log.e("AlarmModule", "Reminder updated for: " + name);
    }

    @ReactMethod
    public void cancelAllReminders() {
        Log.e("AlarmModule", "Canceling all reminders");

        // Stop all alarm services
        AlarmService.stopAlarm(reactContext);

        // Cancel all notifications
        NotificationManager notificationManager = (NotificationManager) reactContext
                .getSystemService(Context.NOTIFICATION_SERVICE);
        if (notificationManager != null) {
            notificationManager.cancelAll();
        }
    }

    private int getRequestCode(String name, String note, String number, String date) {
        // Generate consistent request code based on alarm content
        String alarmKey = generateAlarmKey(name, note, number, date);
        int requestCode = alarmKey.hashCode();

        // Ensure positive request code
        if (requestCode < 0) {
            requestCode = Math.abs(requestCode);
        }

        return requestCode;
    }

    private String generateAlarmKey(String name, String note, String number, String date) {
        return (name != null ? name : "") + "|" +
                (note != null ? note : "") + "|" +
                (number != null ? number : "") + "|" +
                (date != null ? date : "");
    }

    private String convertTimestamp(long timestamp) {
        Date date = new Date(timestamp);
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        int dateYear = calendar.get(Calendar.YEAR);
        int dateMonth = calendar.get(Calendar.MONTH);
        int dateDay = calendar.get(Calendar.DAY_OF_MONTH);

        Calendar today = Calendar.getInstance();
        int todayYear = today.get(Calendar.YEAR);
        int todayMonth = today.get(Calendar.MONTH);
        int todayDay = today.get(Calendar.DAY_OF_MONTH);

        SimpleDateFormat dateFormatter;
        if (dateYear == todayYear && dateMonth == todayMonth && dateDay == todayDay) {
            dateFormatter = new SimpleDateFormat("hh:mm a", Locale.getDefault());
        } else {
            dateFormatter = new SimpleDateFormat("yyyy-MM-dd hh:mm a", Locale.getDefault());
        }

        return dateFormatter.format(date);
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            CharSequence name = "Follow-up Reminders";
            String description = "Follow-up reminder notifications with alarm sounds";
            int importance = NotificationManager.IMPORTANCE_HIGH;
            NotificationChannel channel = new NotificationChannel("al", name, importance);
            channel.setDescription(description);
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[] { 0, 1000, 500, 1000 });

            NotificationManager notificationManager = reactContext.getSystemService(NotificationManager.class);
            if (notificationManager != null) {
                notificationManager.createNotificationChannel(channel);
            }
        }
    }
}
