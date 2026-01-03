package com.dylr.app.Adapter;



import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ArrayAdapter;
import android.widget.ImageView;
import android.widget.TextView;

import com.dylr.app.R;
import com.dylr.app.getset.BottomSheetGetSet;

import java.util.List;

public class BottomSheetAdapter extends ArrayAdapter<BottomSheetGetSet> {
    private Context context;
    private List<BottomSheetGetSet> items;

    public BottomSheetAdapter(Context context, List<BottomSheetGetSet> items) {
        super(context, R.layout.list_item, items);
        this.context = context;
        this.items = items;
    }

    @Override
    public View getView(int position, View convertView, ViewGroup parent) {
        if (convertView == null) {
            convertView = LayoutInflater.from(context).inflate(R.layout.list_item, parent, false);
        }

        BottomSheetGetSet currentItem = items.get(position);

        ImageView imageView = convertView.findViewById(R.id.item_image);
        TextView textView = convertView.findViewById(R.id.item_text);
        View divider = convertView.findViewById(R.id.item_divider); // Add this line

        imageView.setImageResource(currentItem.getImageResId());
        textView.setText(currentItem.getText());

        // Hide the divider for the last item
        if (position == items.size() - 1) {
            divider.setVisibility(View.GONE);
        } else {
            divider.setVisibility(View.VISIBLE);
        }
        return convertView;

    }
}
