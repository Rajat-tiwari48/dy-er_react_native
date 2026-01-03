package com.dylr.app.Utils;

import android.animation.AnimatorSet;
import android.animation.ObjectAnimator;
import android.content.Context;
import android.util.AttributeSet;
import android.view.GestureDetector;
import android.view.MotionEvent;
import android.widget.ImageView;
import android.widget.RelativeLayout;
import android.widget.TextView;

import com.dylr.app.R;

public class CallButtonSmall extends RelativeLayout {

    private ImageView callIcon;
    private TextView callCount;
    private String currentSim = "1"; // Default to SIM 1
    private GestureDetector gestureDetector;

    public interface CallButtonListener {
        void onCall();
        void onChangeSim();
    }

    private CallButtonListener listener;

    public void setCallButtonListener(CallButtonListener listener) {
        this.listener = listener;
    }

    public CallButtonSmall(Context context) {
        super(context);
        init(context);
    }

    public CallButtonSmall(Context context, AttributeSet attrs) {
        super(context, attrs);
        init(context);
    }

    public CallButtonSmall(Context context, AttributeSet attrs, int defStyleAttr) {
        super(context, attrs, defStyleAttr);
        init(context);
    }

    private void init(Context context) {
        inflate(context, R.layout.call_button_small, this);
        callIcon = findViewById(R.id.callIcon);
        callCount = findViewById(R.id.callCount);

        // Gesture Detector for Swipe and Tap
        gestureDetector = new GestureDetector(context, new GestureDetector.SimpleOnGestureListener() {
            @Override
            public boolean onSingleTapUp(MotionEvent e) {
                if (listener != null) {
                    listener.onCall(); // Trigger call
                }
                return super.onSingleTapUp(e);
            }

            @Override
            public boolean onFling(MotionEvent e1, MotionEvent e2, float velocityX, float velocityY) {
                float deltaY = e2.getY() - e1.getY();
                if (Math.abs(deltaY) > 30) { // Swipe threshold
                    toggleSim();
                    if (listener != null) {
                        listener.onChangeSim(); // Notify listener of SIM change
                    }
                }
                return super.onFling(e1, e2, velocityX, velocityY);
            }
        });

        setOnTouchListener((v, event) -> gestureDetector.onTouchEvent(event));
    }

    private void toggleSim() {
        // Update SIM display with animation
        String newSim = currentSim.equals("1") ? "2" : "1";
        animateSimChange(newSim);
        currentSim = newSim;
    }

    private void animateSimChange(String newSim) {
        // Fade-out and slide-up animation
        ObjectAnimator fadeOut = ObjectAnimator.ofFloat(callCount, "alpha", 1f, 0f);
        ObjectAnimator slideUp = ObjectAnimator.ofFloat(callCount, "translationY", 0f, -30f);

        AnimatorSet outSet = new AnimatorSet();
        outSet.playTogether(fadeOut, slideUp);
        outSet.setDuration(200);

        outSet.addListener(new android.animation.AnimatorListenerAdapter() {
            @Override
            public void onAnimationEnd(android.animation.Animator animation) {
                callCount.setText(newSim); // Update SIM number after fade-out
                callCount.setTranslationY(30f); // Reset position

                // Fade-in and slide-down animation
                ObjectAnimator fadeIn = ObjectAnimator.ofFloat(callCount, "alpha", 0f, 1f);
                ObjectAnimator slideDown = ObjectAnimator.ofFloat(callCount, "translationY", 30f, 0f);

                AnimatorSet inSet = new AnimatorSet();
                inSet.playTogether(fadeIn, slideDown);
                inSet.setDuration(200);
                inSet.start();
            }
        });

        outSet.start();
    }
}
