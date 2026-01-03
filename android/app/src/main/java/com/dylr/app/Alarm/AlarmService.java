package com.dylr.app.Alarm;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import android.util.Log;

import androidx.annotation.Nullable;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;

import com.dylr.app.R;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;
import java.util.HashSet;

public class AlarmService extends Service {
    private static final String CHANNEL_ID = "alarm_channel";
    private static final String MUTE_PREFS = "alarm_mute_prefs";
    private static final String MUTED_ALARMS_KEY = "muted_alarms";

    // Static map to track active alarms and their media players
    private static Map<Integer, MediaPlayer> activeAlarms = new HashMap<>();
    private static Set<Integer> mutedAlarms = new HashSet<>();

    private AudioManager audioManager;
    private int notificationId;
    private String alarmKey;

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
        audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        loadMutedAlarms();
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID,
                    "Follow-up Reminders",
                    NotificationManager.IMPORTANCE_HIGH);
            channel.setDescription("Follow-up reminder notifications with alarm sounds");
            channel.setLockscreenVisibility(NotificationCompat.VISIBILITY_PUBLIC);
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[] { 0, 1000, 500, 1000 });

            NotificationManager manager = getSystemService(NotificationManager.class);
            if (manager != null) {
                manager.createNotificationChannel(channel);
            }
        }
    }

    private void loadMutedAlarms() {
        SharedPreferences prefs = getSharedPreferences(MUTE_PREFS, Context.MODE_PRIVATE);
        Set<String> mutedSet = prefs.getStringSet(MUTED_ALARMS_KEY, new HashSet<>());
        for (String id : mutedSet) {
            try {
                mutedAlarms.add(Integer.parseInt(id));
            } catch (NumberFormatException e) {
                Log.e("AlarmService", "Invalid muted alarm ID: " + id);
            }
        }
    }

    private void saveMutedAlarms() {
        SharedPreferences prefs = getSharedPreferences(MUTE_PREFS, Context.MODE_PRIVATE);
        Set<String> mutedSet = new HashSet<>();
        for (Integer id : mutedAlarms) {
            mutedSet.add(String.valueOf(id));
        }
        prefs.edit().putStringSet(MUTED_ALARMS_KEY, mutedSet).apply();
    }

    String name = "", note = "", number = "", date = "", message = "";

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null) {
            String action = intent.getAction();

            if ("com.telephone.Alarm.MUTE".equals(action)) {
                int targetNotificationId = intent.getIntExtra("notificationId", -1);
                if (targetNotificationId != -1) {
                    muteSpecificAlarm(targetNotificationId);
                } else {
                    muteAllAlarms();
                }
                return START_NOT_STICKY;
            }

            if ("com.telephone.Alarm.MUTE_ALL".equals(action)) {
                muteAllAlarms();
                return START_NOT_STICKY;
            }

            if ("com.telephone.Alarm.UNMUTE".equals(action)) {
                int targetNotificationId = intent.getIntExtra("notificationId", -1);
                if (targetNotificationId != -1) {
                    unmuteSpecificAlarm(targetNotificationId);
                }
                return START_NOT_STICKY;
            }

            // Extract alarm data
            name = intent.getStringExtra("name");
            note = intent.getStringExtra("note");
            number = intent.getStringExtra("number");
            date = intent.getStringExtra("date");

            // Generate unique notification ID based on alarm content
            alarmKey = generateAlarmKey(name, note, number, date);
            notificationId = alarmKey.hashCode();

            // Make sure notification ID is positive
            if (notificationId < 0) {
                notificationId = Math.abs(notificationId);
            }

            Log.e("AlarmService", "Starting alarm with ID: " + notificationId + ", Key: " + alarmKey);
        }

        // Check if this specific alarm is muted
        if (!mutedAlarms.contains(notificationId)) {
            startAlarmSound();
        } else {
            Log.e("AlarmService", "Alarm " + notificationId + " is muted, skipping sound");
        }

        showNotification();
        return START_NOT_STICKY;
    }

    private String generateAlarmKey(String name, String note, String number, String date) {
        return (name != null ? name : "") + "|" +
                (note != null ? note : "") + "|" +
                (number != null ? number : "") + "|" +
                (date != null ? date : "");
    }

    private void startAlarmSound() {
        try {
            // Stop any existing media player for this alarm
            if (activeAlarms.containsKey(notificationId)) {
                MediaPlayer existingPlayer = activeAlarms.get(notificationId);
                if (existingPlayer != null) {
                    existingPlayer.stop();
                    existingPlayer.release();
                }
            }

            Uri alarmSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (alarmSound == null) {
                alarmSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            }

            MediaPlayer mediaPlayer = MediaPlayer.create(getApplicationContext(), alarmSound);
            if (mediaPlayer != null) {
                mediaPlayer.setLooping(true);
                mediaPlayer.start();
                activeAlarms.put(notificationId, mediaPlayer);
                Log.e("AlarmService", "Started alarm sound for notification ID: " + notificationId);
            }
        } catch (Exception e) {
            Log.e("AlarmService", "Error starting alarm sound: " + e.getMessage());
        }
    }

    private void muteSpecificAlarm(int targetNotificationId) {
        Log.e("AlarmService", "Muting alarm with ID: " + targetNotificationId);

        // Add to muted alarms set
        mutedAlarms.add(targetNotificationId);
        saveMutedAlarms();

        // Stop the specific alarm sound
        if (activeAlarms.containsKey(targetNotificationId)) {
            MediaPlayer mediaPlayer = activeAlarms.get(targetNotificationId);
            if (mediaPlayer != null && mediaPlayer.isPlaying()) {
                mediaPlayer.stop();
                mediaPlayer.release();
            }
            activeAlarms.remove(targetNotificationId);
        }

        // Update notification to show muted state
        updateNotificationToMuted(targetNotificationId);
    }

    private void muteAllAlarms() {
        Log.e("AlarmService", "Muting all active alarms");

        // Add all active alarms to muted set
        for (Integer alarmId : activeAlarms.keySet()) {
            mutedAlarms.add(alarmId);
        }
        saveMutedAlarms();

        // Stop all alarm sounds
        for (MediaPlayer mediaPlayer : activeAlarms.values()) {
            if (mediaPlayer != null && mediaPlayer.isPlaying()) {
                mediaPlayer.stop();
                mediaPlayer.release();
            }
        }
        activeAlarms.clear();

        // Update all notifications to show muted state
        for (Integer alarmId : mutedAlarms) {
            updateNotificationToMuted(alarmId);
        }
    }

    private void unmuteSpecificAlarm(int targetNotificationId) {
        Log.e("AlarmService", "Unmuting alarm with ID: " + targetNotificationId);

        // Remove from muted alarms set
        mutedAlarms.remove(targetNotificationId);
        saveMutedAlarms();

        // Restart the alarm sound
        if (!activeAlarms.containsKey(targetNotificationId)) {
            startAlarmSoundForId(targetNotificationId);
        }

        // Update notification to show unmuted state
        updateNotificationToUnmuted(targetNotificationId);
    }

    private void startAlarmSoundForId(int targetNotificationId) {
        try {
            Uri alarmSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (alarmSound == null) {
                alarmSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            }

            MediaPlayer mediaPlayer = MediaPlayer.create(getApplicationContext(), alarmSound);
            if (mediaPlayer != null) {
                mediaPlayer.setLooping(true);
                mediaPlayer.start();
                activeAlarms.put(targetNotificationId, mediaPlayer);
                Log.e("AlarmService", "Started alarm sound for unmuted notification ID: " + targetNotificationId);
            }
        } catch (Exception e) {
            Log.e("AlarmService", "Error starting alarm sound for unmuted alarm: " + e.getMessage());
        }
    }

    private void updateNotificationToMuted(int targetNotificationId) {
        try {
            // Create updated notification showing muted state
            Intent intent = new Intent(this, AlarmActivity.class);
            intent.putExtra("name", name);
            intent.putExtra("note", note);
            intent.putExtra("number", number);
            intent.putExtra("date", date);

            PendingIntent pendingIntent = PendingIntent.getActivity(this, targetNotificationId, intent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            // Create unmute action
            Intent unmuteIntent = new Intent(this, AlarmService.class);
            unmuteIntent.setAction("com.telephone.Alarm.UNMUTE");
            unmuteIntent.putExtra("notificationId", targetNotificationId);
            PendingIntent unmutePendingIntent = PendingIntent.getService(this, targetNotificationId + 10000,
                    unmuteIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            String title = (name != null && !name.isEmpty()) ? name : number;
            String contentText = "🔇 Muted - " + (message != null ? message : "Follow-up reminder");

            NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
                    .setSmallIcon(R.drawable.add_call)
                    .setContentTitle(title)
                    .setContentText(contentText)
                    .setCategory(Notification.CATEGORY_ALARM)
                    .setPriority(NotificationCompat.PRIORITY_HIGH)
                    .setContentIntent(pendingIntent)
                    .setOngoing(true)
                    .setAutoCancel(false)
                    .addAction(R.drawable.mute, "Unmute", unmutePendingIntent);

            NotificationManagerCompat notificationManager = NotificationManagerCompat.from(this);
            notificationManager.notify(targetNotificationId, builder.build());

        } catch (Exception e) {
            Log.e("AlarmService", "Error updating notification to muted: " + e.getMessage());
        }
    }

    private void updateNotificationToUnmuted(int targetNotificationId) {
        try {
            // Create updated notification showing unmuted state
            Intent intent = new Intent(this, AlarmActivity.class);
            intent.putExtra("name", name);
            intent.putExtra("note", note);
            intent.putExtra("number", number);
            intent.putExtra("date", date);

            PendingIntent pendingIntent = PendingIntent.getActivity(this, targetNotificationId, intent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            // Create mute action
            Intent muteIntent = new Intent(this, AlarmService.class);
            muteIntent.setAction("com.telephone.Alarm.MUTE");
            muteIntent.putExtra("notificationId", targetNotificationId);
            PendingIntent mutePendingIntent = PendingIntent.getService(this, targetNotificationId + 5000,
                    muteIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            // Create mute all action
            Intent muteAllIntent = new Intent(this, AlarmService.class);
            muteAllIntent.setAction("com.telephone.Alarm.MUTE_ALL");
            PendingIntent muteAllPendingIntent = PendingIntent.getService(this, 9999,
                    muteAllIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            String title = (name != null && !name.isEmpty()) ? name : number;
            String contentText = message != null ? message : "Follow-up reminder";

            NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
                    .setSmallIcon(R.drawable.add_call)
                    .setContentTitle(title)
                    .setContentText(contentText)
                    .setCategory(Notification.CATEGORY_ALARM)
                    .setPriority(NotificationCompat.PRIORITY_HIGH)
                    .setFullScreenIntent(pendingIntent, true)
                    .setContentIntent(pendingIntent)
                    .setOngoing(true)
                    .setAutoCancel(false)
                    .setVibrate(new long[] { 0, 1000, 500, 1000 })
                    .addAction(R.drawable.mute, "Mute", mutePendingIntent)
                    .addAction(R.drawable.mute, "Mute All", muteAllPendingIntent);

            NotificationManagerCompat notificationManager = NotificationManagerCompat.from(this);
            notificationManager.notify(targetNotificationId, builder.build());

        } catch (Exception e) {
            Log.e("AlarmService", "Error updating notification to unmuted: " + e.getMessage());
        }
    }

    private void showNotification() {
        try {
            Log.e("showNotification", "showNotification " + note);

            // Parse message from note
            try {
                JSONObject obj = new JSONObject(note);
                JSONObject object = obj.getJSONObject("eventData");
                message = object.getString("callnote");
                number = object.getString("phoneNumber");
            } catch (JSONException e) {
                Log.e("AlarmService", "Error parsing note JSON: " + e.getMessage());
                message = "Follow-up reminder";
            }

            if (name == null || name.isEmpty()) {
                name = number;
            }

            Intent intent = new Intent(this, AlarmActivity.class);
            intent.putExtra("name", name);
            intent.putExtra("note", note);
            intent.putExtra("number", number);
            intent.putExtra("date", date);

            PendingIntent pendingIntent = PendingIntent.getActivity(this, notificationId, intent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            // Create mute action with specific notification ID
            Intent muteIntent = new Intent(this, AlarmService.class);
            muteIntent.setAction("com.telephone.Alarm.MUTE");
            muteIntent.putExtra("notificationId", notificationId);
            PendingIntent mutePendingIntent = PendingIntent.getService(this, notificationId + 5000,
                    muteIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            // Create mute all action
            Intent muteAllIntent = new Intent(this, AlarmService.class);
            muteAllIntent.setAction("com.telephone.Alarm.MUTE_ALL");
            PendingIntent muteAllPendingIntent = PendingIntent.getService(this, 9999,
                    muteAllIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            String contentText = message != null ? message : "Follow-up reminder";
            boolean isMuted = mutedAlarms.contains(notificationId);

            if (isMuted) {
                contentText = "🔇 Muted - " + contentText;
            }

            NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
                    .setSmallIcon(R.drawable.add_call)
                    .setContentTitle(name)
                    .setContentText(contentText)
                    .setCategory(Notification.CATEGORY_ALARM)
                    .setPriority(NotificationCompat.PRIORITY_HIGH)
                    .setFullScreenIntent(pendingIntent, true)
                    .setContentIntent(pendingIntent)
                    .setOngoing(true)
                    .setAutoCancel(false)
                    .setVibrate(new long[] { 0, 1000, 500, 1000 });

            if (!isMuted) {
                builder.addAction(R.drawable.mute, "Mute", mutePendingIntent);
                builder.addAction(R.drawable.mute, "Mute All", muteAllPendingIntent);
            } else {
                // Create unmute action
                Intent unmuteIntent = new Intent(this, AlarmService.class);
                unmuteIntent.setAction("com.telephone.Alarm.UNMUTE");
                unmuteIntent.putExtra("notificationId", notificationId);
                PendingIntent unmutePendingIntent = PendingIntent.getService(this, notificationId + 10000,
                        unmuteIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                builder.addAction(R.drawable.mute, "Unmute", unmutePendingIntent);
            }

            NotificationManagerCompat notificationManager = NotificationManagerCompat.from(this);
            notificationManager.notify(notificationId, builder.build());

            Log.e("AlarmService", "Notification shown with ID: " + notificationId);

        } catch (Exception e) {
            Log.e("AlarmService", "Error showing notification: " + e.getMessage());
        }
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        // Clean up this specific alarm
        if (activeAlarms.containsKey(notificationId)) {
            MediaPlayer mediaPlayer = activeAlarms.get(notificationId);
            if (mediaPlayer != null) {
                mediaPlayer.stop();
                mediaPlayer.release();
            }
            activeAlarms.remove(notificationId);
        }
    }

    public static void stopAlarm(Context context) {
        // Stop all alarms
        for (MediaPlayer mediaPlayer : activeAlarms.values()) {
            if (mediaPlayer != null) {
                mediaPlayer.stop();
                mediaPlayer.release();
            }
        }
        activeAlarms.clear();

        Intent intent = new Intent(context, AlarmService.class);
        context.stopService(intent);
    }

    public static void stopSpecificAlarm(Context context, int notificationId) {
        // Stop specific alarm
        if (activeAlarms.containsKey(notificationId)) {
            MediaPlayer mediaPlayer = activeAlarms.get(notificationId);
            if (mediaPlayer != null) {
                mediaPlayer.stop();
                mediaPlayer.release();
            }
            activeAlarms.remove(notificationId);
        }

        // Cancel the specific notification
        NotificationManager notificationManager = (NotificationManager) context
                .getSystemService(Context.NOTIFICATION_SERVICE);
        if (notificationManager != null) {
            notificationManager.cancel(notificationId);
        }
    }
}
