package com.dylr.app.Alarm;

import android.app.Dialog;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.PorterDuff;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.cardview.widget.CardView;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.dylr.app.Modules.TokenModule;
import com.github.florent37.singledateandtimepicker.SingleDateAndTimePicker;
import com.github.florent37.singledateandtimepicker.dialog.SingleDateAndTimePickerDialog;
import com.dylr.app.R;
import com.dylr.app.Utils.SocketManager;

import org.json.JSONException;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Locale;

import io.socket.client.Ack;

public class AlarmActivity extends AppCompatActivity {
    TextView tvName,tvNote,tvTime;
    String name= "",note="",number="",date="",message="";
    CardView stopButton,cvCall,EditButton;
    private static final int REQUEST_CALL_PERMISSION = 1;
    Dialog mdialog; 
    String reminderTime = "";
    String token = TokenModule.getTokenData();
    private SocketManager socketManager;

    JSONObject object;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.scheduled_reminder);

        mdialog = new Dialog(this);
        object=new JSONObject();
        socketManager = SocketManager.getInstance();
        socketManager.connect();

        getWindow().setBackgroundDrawableResource(android.R.color.transparent);
        getWindow().setLayout(WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT);

        Intent intent=getIntent();
        tvName=findViewById(R.id.name);
        tvNote=findViewById(R.id.note);
        stopButton=findViewById(R.id.stopButton);
        cvCall=findViewById(R.id.cvCall);
        EditButton=findViewById(R.id.EditButton);
        tvTime=findViewById(R.id.time);
        if (intent != null) {
            name = intent.getStringExtra("name");
            note=intent.getStringExtra("note");
            number=intent.getStringExtra("number");
            date=intent.getStringExtra("date");
        }

        Log.e("AlarmActivity","AlarmActivity "+note);
        try {
            object = new JSONObject(note);
           JSONObject obj=object.getJSONObject("eventData");
            message=obj.getString("callnote");
            number=obj.getString("phoneNumber");
        } catch (JSONException e) {
            throw new RuntimeException(e);
        }
        if (name == null || name.isEmpty()) {
            tvName.setText("Follow-up For "+number);
        }else {
            tvName.setText("Follow-up For "+name);
        }

        tvNote.setText(message);
        tvTime.setText(date);
        EditButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View view) {
                OpenReminderDialog();
            }
        });

        cvCall.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View view) {

                makePhoneCall();
            }
        });
        stopButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View view) {
                AlarmService.stopAlarm(AlarmActivity.this);
                finish();
            }
        });

//        LinearLayout ll = (LinearLayout) findViewById(R.id.layout);
//        ll.setAlpha(0.4F);

        // Stop the alarm sound when the activity is displayed
        // AlarmService.stopAlarm(this);
    }

    private void OpenReminderDialog() {

        mdialog.setContentView(R.layout.reminder_dialog);
        Window window = mdialog.getWindow();
        if (window != null) {
            WindowManager.LayoutParams layoutParams = new WindowManager.LayoutParams();
            layoutParams.copyFrom(mdialog.getWindow().getAttributes());
            layoutParams.width = WindowManager.LayoutParams.MATCH_PARENT;
            layoutParams.height = WindowManager.LayoutParams.WRAP_CONTENT;
            mdialog.getWindow().setBackgroundDrawable(new ColorDrawable(android.graphics.Color.TRANSPARENT));
            window.setAttributes(layoutParams);
        }
        Log.e("reminder","reminder");

        TextView Submit = mdialog.findViewById(R.id.Submit);
        EditText editText=mdialog.findViewById(R.id.editText);
        LinearLayout ly15Min=mdialog.findViewById(R.id.ly15Min);
        LinearLayout ly6hour=mdialog.findViewById(R.id.ly6hour);
        LinearLayout lyCust=mdialog.findViewById(R.id.lyCust);

        editText.setText(message);
        int colorGray = ContextCompat.getColor(this, R.color.colorPrimary);
        int colorWhite = ContextCompat.getColor(this, R.color.white);

        ImageView im15=mdialog.findViewById(R.id.im15);
        TextView tv15=mdialog.findViewById(R.id.tv15);

        ImageView im6hour=mdialog.findViewById(R.id.im6hour);
        TextView tv6hour=mdialog.findViewById(R.id.tv6hour);

        ImageView imCust=mdialog.findViewById(R.id.imCust);
        TextView tvCust=mdialog.findViewById(R.id.tvCust);

        im15.setColorFilter(colorWhite, PorterDuff.Mode.SRC_IN);
        tv15.setTextColor(colorWhite);
        im6hour.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
        tv6hour.setTextColor(colorGray);
        imCust.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
        tvCust.setTextColor(colorGray);
        Calendar calendar1 = Calendar.getInstance();
        calendar1.add(Calendar.MINUTE, 15);
        SimpleDateFormat dateFormatter1 = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
        reminderTime = dateFormatter1.format(calendar1.getTime());

        Button button = mdialog.findViewById(R.id.buttonDialogOk);
        ly15Min.setOnClickListener(view -> {

            Calendar calendar = Calendar.getInstance();
            calendar.add(Calendar.MINUTE, 15);
            SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
            reminderTime = dateFormatter.format(calendar.getTime());

            im15.setColorFilter(colorWhite, PorterDuff.Mode.SRC_IN);
            tv15.setTextColor(colorWhite);
            im6hour.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
            tv6hour.setTextColor(colorGray);
            imCust.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
            tvCust.setTextColor(colorGray);
        });

        ly6hour.setOnClickListener(view -> {

            Calendar calendar = Calendar.getInstance();
            calendar.add(Calendar.HOUR, 6);
            SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
            reminderTime = dateFormatter.format(calendar.getTime());

            im15.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
            tv15.setTextColor(colorGray);
            im6hour.setColorFilter(colorWhite, PorterDuff.Mode.SRC_IN);
            tv6hour.setTextColor(colorWhite);
            imCust.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
            tvCust.setTextColor(colorGray);
        });

        lyCust.setOnClickListener(view -> {

            new SingleDateAndTimePickerDialog.Builder(this)
                    .bottomSheet()
                    .curved()
                    .titleTextColor(Color.BLACK)
                    .mainColor(Color.BLACK)
                    .title("Select Date")
                    .displayListener(new SingleDateAndTimePickerDialog.DisplayListener() {
                        @Override
                        public void onDisplayed(SingleDateAndTimePicker picker) {
                            mdialog.hide();
                        }


                        public void onClosed(SingleDateAndTimePicker picker) {
                            mdialog.show();
                        }


                    })
                    .listener(date -> {
                        mdialog.show();
                        SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ", Locale.getDefault());
                        reminderTime = dateFormatter.format(date);
                        im15.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
                        tv15.setTextColor(colorGray);
                        im6hour.setColorFilter(colorGray, PorterDuff.Mode.SRC_IN);
                        tv6hour.setTextColor(colorGray);
                        imCust.setColorFilter(colorWhite, PorterDuff.Mode.SRC_IN);
                        tvCust.setTextColor(colorWhite);
                        Log.e("datetimepicker",date.toString());
                    }).display();


        });

        Submit.setOnClickListener(view -> {
            if (editText.getText().length()>0){
                Log.e("demo","1");

                EditReminder(editText.getText().toString());

            }else{
                Toast.makeText(this,"Enter Something",Toast.LENGTH_LONG).show();
            }
        });

        button.setOnClickListener(v -> {
            // Handle the button click
            mdialog.dismiss(); // Close the dialog
        });

        mdialog.show();
    }

    private void EditReminder(String reminder) {
        JSONObject body = new JSONObject();
        try {
            body.put("timelineId", object.getString("_id"));
            JSONObject eventData = new JSONObject();
            eventData.put("callnote", reminder);
            eventData.put("time", reminderTime);
            body.put("eventData", eventData);
            body.put("token", token);
            Log.e("body",body.toString());

            socketManager.emit("editReminder", body, new Ack() {
                @Override
                public void call(Object... args) {
                    Log.e("TAG", "ShareContacts event acknowledged: " + args[0]);
                    if (args.length > 0) {
                        try {
                            JSONObject response = (JSONObject) args[0];
                            boolean status = response.getBoolean("status");
                            String message = response.getString("message");
                            mdialog.dismiss();
                            finish();
                            Log.e("TAG", "ShareContacts event acknowledged: " + response.toString());
                            runOnUiThread(() -> {
                                Toast.makeText(AlarmActivity.this,   message, Toast.LENGTH_SHORT).show();
                                // You can also use the extracted data as needed
                                // e.g., display in UI, log, etc.
                            });
                        } catch (JSONException e) {
                            e.printStackTrace();
                        }
                    }

                }
            });
        } catch (JSONException e) {
            Log.e("eeee",e.getMessage());
            e.printStackTrace();
        }

    }



    private void makePhoneCall() {
        if (ContextCompat.checkSelfPermission(this, android.Manifest.permission.CALL_PHONE) != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(this, new String[]{android.Manifest.permission.CALL_PHONE}, REQUEST_CALL_PERMISSION);
        } else {
            startCall();
        }
    }



    private void startCall() {
        try {
            Intent callIntent = new Intent(Intent.ACTION_CALL);
            callIntent.setData(Uri.parse("tel:" + number));
            startActivity(callIntent);
        } catch (SecurityException e) {
            Log.e("PhoneCall", "Security Exception: " + e.getMessage());
            Toast.makeText(this, "Permission denied", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions, @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQUEST_CALL_PERMISSION) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                startCall();
            } else {
                Toast.makeText(this, "Permission DENIED", Toast.LENGTH_SHORT).show();
            }
        }
    }
}
