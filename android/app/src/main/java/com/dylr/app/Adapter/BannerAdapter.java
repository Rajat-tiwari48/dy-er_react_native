package com.dylr.app.Adapter;

import android.graphics.Color;
import android.telecom.Call;
import android.util.Log;
import android.widget.TextView;

import androidx.cardview.widget.CardView;

import com.dylr.app.CallingScreen.CallActivity;
import com.dylr.app.R;
import com.zhpan.bannerview.BaseBannerAdapter;
import com.zhpan.bannerview.BaseViewHolder;

public class BannerAdapter extends BaseBannerAdapter<Call> {

    private int focusedPosition = -1; // Track the focused position

    private OnItemClickListener onItemClickListener;

    // Interface for click events
    public interface OnItemClickListener {
        void onItemClick(String data, int position);
    }

    // Set the listener
    public void setOnItemClickListener(OnItemClickListener listener) {
        this.onItemClickListener = listener;
    }

    public void setFocusedPosition(int position) {
        focusedPosition = position;
        notifyDataSetChanged(); // Refresh the UI
    }



    @Override
    protected void bindData(BaseViewHolder<Call> holder, Call data, int position, int pageSize) {

        CardView card =holder.findViewById(R.id.card);



       TextView name_text = holder.findViewById(R.id.name_text);
       TextView phone_text = holder.findViewById(R.id.phone_number);


        // Get the phone number from Call object
        String phoneNumber = data.getDetails().getHandle().getSchemeSpecificPart();

        // Lookup the contact name using the phone number
//        String contactName = getContactName(phoneNumber, holder.itemView.getContext());

        String contactName= CallActivity.getName(phoneNumber,"name");
        // Set name text
        if (contactName.trim().isEmpty() || "Unknown".equalsIgnoreCase(contactName)) {
            name_text.setText(""); // Make the name TextView blank
        } else {
            name_text.setText(contactName); // Set the contact name
        }

        // Set phone number text
        phone_text.setText(phoneNumber != null ? phoneNumber : ""); // Default to empty if phone number is null


        // Change background based on focused position
        if (position == focusedPosition) {
            card.setCardBackgroundColor(Color.parseColor("#6f9690"));

//            imageView.setBackgroundColor(Color.parseColor("#FFD700")); // Gold for focused
        } else {
            card.setCardBackgroundColor(Color.parseColor("#ffffff"));
        }

        card.setOnClickListener(v -> {
            Log.e("item clickkkkk", onItemClickListener+"");
            if (onItemClickListener != null) {
                Log.e("item clickkkkk", "if not null");
                onItemClickListener.onItemClick(phoneNumber, position);
           }
        });

    }

    @Override
    public int getLayoutId(int viewType) {
        return R.layout.banner_item; // Your custom layout for the carousel item
    }

//    private String getName(String number){
//        Log.e( "getName: ",number );
//        JSONObject contact = findContactByPhoneNumber(number);
//        String name=number;
//        if (contact != null) {
//            Log.e("contact nameeeeeeeeeeeeeeee",contact.optString("firstName"));
//
//
//            name = contact.optString("firstName", "");
//            String profile = contact.optString("profile", "");
//
//            Log.e("ContactFound", "Name: " + name + ", profile : " + profile);
//        } else {
//            Log.e("ContactNotFound", "No contact found for the number: " + number);
//        }
//        return name;
//
//    }
}
