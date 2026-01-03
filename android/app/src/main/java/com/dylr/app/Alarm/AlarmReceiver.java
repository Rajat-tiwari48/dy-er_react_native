package com.dylr.app.Alarm;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;

public class AlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        Log.e("AlarmReceiver ","AlarmReceiver");

        String name= "",note="",number="",date="";
        if (intent != null) {

            name = intent.getStringExtra("name");
            note=intent.getStringExtra("note");
            number=intent.getStringExtra("number");
            date=intent.getStringExtra("date");

        }
        Intent serviceIntent = new Intent(context, AlarmService.class);
        serviceIntent.putExtra("name",name);
        serviceIntent.putExtra("note",note);
        serviceIntent.putExtra("number",number);
        serviceIntent.putExtra("date",date);

        context.startService(serviceIntent);
    }
}
