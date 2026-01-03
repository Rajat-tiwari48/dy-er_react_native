package com.dylr.app.Utils;
import android.app.ActivityManager;
import android.content.Context;
import android.content.Intent;
import android.util.Log;

public class ActivityHelper {

    public static void bringActivityToFrontOrStart(Context context, Intent callIntent) {
        ActivityManager activityManager = (ActivityManager) context.getSystemService(Context.ACTIVITY_SERVICE);
        boolean isActivityRunning = false;

        if (activityManager != null) {
            for (ActivityManager.RunningTaskInfo task : activityManager.getRunningTasks(Integer.MAX_VALUE)) {
                if (task.topActivity != null && task.topActivity.getClassName().equals(callIntent.getComponent().getClassName())) {
                    isActivityRunning = true;
                    break;
                }
            }
        }

        if (isActivityRunning) {
            // 🔹 If activity is in background, bring it to the front
            Log.e("ActivityHelper", "Bringing existing activity to the front");
            callIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
        } else {
            // 🔹 If activity is not running, start it normally
            Log.e("ActivityHelper", "Starting new activity");
            callIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        }

        context.startActivity(callIntent);
    }
}
