package com.dylr.app.Adapter;

import android.annotation.SuppressLint;
import android.content.Context;
import android.util.Log;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.core.content.ContextCompat;
import androidx.recyclerview.widget.RecyclerView;


import com.dylr.app.R;

import org.json.JSONArray;
import org.json.JSONException;

public class AlternateNumberAdapter extends RecyclerView.Adapter<AlternateNumberAdapter.AlternateNumberViewHolder> {


    JSONArray alternateNumberArray;

    public String selected_mobile = "";

    public String defaultNumber = "";

    public int selectedPosition = 0;  // Initially, no item is selected
    private OnItemClickListener onItemClickListener;

    public AlternateNumberAdapter(JSONArray alternateNumberArray,String defaultNumber) {
        this.alternateNumberArray = alternateNumberArray;
        this.defaultNumber=defaultNumber;

        if (defaultNumber != null && !defaultNumber.isEmpty()) {
            // Loop through the alternateNumberArray and check if the default number exists
            for (int i = 0; i < alternateNumberArray.length(); i++) {
                try {
                    if (alternateNumberArray.getString(i).equals(defaultNumber)) {
                        selectedPosition = i;  // Mark the position as selected
                        selected_mobile = defaultNumber;
                        break;
                    }
                } catch (JSONException e) {
                    e.printStackTrace();
                }
            }
        }
    }

    public interface OnItemClickListener {
        void onItemClick(String selectedItem);
    }

    public void setOnItemClickListener(OnItemClickListener listener) {
        this.onItemClickListener = listener;
    }


    @NonNull
    @Override
    public AlternateNumberViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        Context context = parent.getContext();
        View view = LayoutInflater.from(context).inflate(R.layout.single_alternate_number_design, parent, false);
        return new AlternateNumberAdapter.AlternateNumberViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull AlternateNumberViewHolder holder, @SuppressLint("RecyclerView") int position) {
        try {
            holder.mobileTV.setText(alternateNumberArray.getString(position));
        } catch (JSONException e) {
            throw new RuntimeException(e);
        }

        Log.e( "onBindViewHolder: ", defaultNumber);

        // Change the background based on selection status
//        holder.itemView.setSelected(position == selectedPosition);

        // Optionally, change the color or background
        if (position == selectedPosition) {
            holder.alternateNumberIV.setImageDrawable(ContextCompat.getDrawable(holder.itemView.getContext(), R.drawable.selected_radio));
        } else {
            holder.alternateNumberIV.setImageDrawable(ContextCompat.getDrawable(holder.itemView.getContext(), R.drawable.emptyradio));
        }

        // Handle item click
        holder.itemView.setOnClickListener(v -> {
            int previousPosition = selectedPosition;
            selectedPosition = position;

            // Notify adapter to update the previous and new selected positions
            notifyItemChanged(previousPosition);
            notifyItemChanged(selectedPosition);

            try {
                selected_mobile = alternateNumberArray.getString(selectedPosition);



                Log.e("aa",""+selectedPosition);
                // Notify listener
                if (onItemClickListener != null) {
                    Log.e("bb", "" + selectedPosition);

                    Log.e("aaaaaaaaaabbbb", "" + selectedPosition);
                    Log.e("aaaaaaaaaa", alternateNumberArray.getString(selectedPosition));
                    onItemClickListener.onItemClick(alternateNumberArray.getString(selectedPosition));
                }
            } catch (JSONException e) {
                e.printStackTrace();
//                    throw new RuntimeException(e);
            }

        });

    }

    @Override
    public int getItemCount() {
        return alternateNumberArray.length();
    }

    public static class AlternateNumberViewHolder extends RecyclerView.ViewHolder {

        ImageView alternateNumberIV;
        TextView mobileTV;

        public AlternateNumberViewHolder(@NonNull View itemView) {
            super(itemView);
            alternateNumberIV = itemView.findViewById(R.id.alternateNumberIV);
            mobileTV = itemView.findViewById(R.id.mobileTV);
        }
    }

    // Optional: Method to get the selected item data
    public String getSelectedItem() throws JSONException {
        if (selectedPosition != RecyclerView.NO_POSITION) {
            return alternateNumberArray.getString(selectedPosition);
        }
        return null;
    }

}
