package com.dylr.app.CallingScreen.broadcast;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.media.AudioManager;
import android.util.Log;

import java.util.Objects;

public class CallControlReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        AudioManager audioManager = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);

        switch (Objects.requireNonNull(intent.getAction())) {
            case "ACTION_MUTE":
                // Mute the call
                audioManager.setMicrophoneMute(true);
                Log.e( "onReceive: ", "ACTION_MUTE");
                break;
            case "ACTION_UNMUTE":
                // Unmute the call
                audioManager.setMicrophoneMute(true);
                Log.e( "onReceive: ", "ACTION_UNMUTE");
                break;
            case "ACTION_SPEAKER_ON":
                // Turn speaker on
                Log.e( "onReceive: ", "ACTION_SPEAKER_ON");
                break;
            case "ACTION_SPEAKER_OFF":
                // Turn speaker off
                Log.e( "onReceive: ", "ACTION_SPEAKER_OFF");

                break;
        }
    }
}
