package com.dylr.app.CallingScreen.broadcast;

import android.Manifest;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.telecom.TelecomManager;
import android.util.Log;

import androidx.core.app.ActivityCompat;

import com.dylr.app.CallingScreen.CallingForgroundService;

public class HangUpCallReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {


        String action = intent.getAction();
        String outgoingNumber = intent.getStringExtra(Intent.EXTRA_PHONE_NUMBER);
        assert outgoingNumber != null;
        Log.e( "Outgoing numbercomming: " , outgoingNumber);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            TelecomManager telecomManager = (TelecomManager) context.getSystemService(Context.TELECOM_SERVICE);
            if (telecomManager != null) {
                if (ActivityCompat.checkSelfPermission(context, Manifest.permission.ANSWER_PHONE_CALLS) != PackageManager.PERMISSION_GRANTED) {
                    // TODO: Consider calling
                    //    ActivityCompat#requestPermissions
                    // here to request the missing permissions, and then overriding
                    //   public void onRequestPermissionsResult(int requestCode, String[] permissions,
                    //                                          int[] grantResults)
                    // to handle the case where the user grants the permission. See the documentation
                    // for ActivityCompat#requestPermissions for more details.
                    return;
                }
                telecomManager.endCall();
                // To end the service after the call is ended.
                context.stopService(new Intent(context, CallingForgroundService.class));
            }
        }
    }
}
