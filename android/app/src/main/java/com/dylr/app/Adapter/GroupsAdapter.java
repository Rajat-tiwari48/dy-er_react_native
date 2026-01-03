package com.dylr.app.Adapter;

import android.content.Context;
import android.graphics.Color;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;

import androidx.cardview.widget.CardView;
import androidx.recyclerview.widget.RecyclerView;

import com.dylr.app.getset.Group;
import com.dylr.app.R;

import java.util.List;

public class GroupsAdapter extends RecyclerView.Adapter<GroupsAdapter.ViewHolder> {

    private List<Group> groupsList;
    private OnGroupSelectedListener listener;
    public Context context;

    public GroupsAdapter(Context context, List<Group> groupsList, OnGroupSelectedListener listener) {
        this.groupsList = groupsList;
        this.listener = listener;
        this.context=context;
    }

    @Override
    public ViewHolder onCreateViewHolder(ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.group_item, parent, false);
        return new ViewHolder(view);
    }

    @Override
    public void onBindViewHolder(ViewHolder holder, int position) {
        Group group = groupsList.get(position);
        holder.groupName.setText(group.getName());



        holder.itemView.setOnClickListener(v -> {
            // Toggle selection
            group.setSelected(!group.isSelected());

            // Trigger the listener callback based on selection state
            if (group.isSelected()) {
                listener.onGroupSelected(group);
            } else {
                listener.onGroupUnselected(group);
            }

            // Notify the item to update
            notifyItemChanged(position);
        });

        if (group.isSelected()) {

            holder.groupCard.setCardBackgroundColor(Color.parseColor("#000000"));
            holder.groupName.setTextColor(Color.parseColor("#ffffff"));
        } else {
            // Set default background color and text color for unselected item
            holder.groupCard.setCardBackgroundColor(Color.parseColor("#ffffff"));
            holder.groupName.setTextColor(Color.parseColor("#000000"));
        }
    }

    @Override
    public int getItemCount() {
        return groupsList.size();
    }

    public interface OnGroupSelectedListener {
        void onGroupSelected(Group group);
        void onGroupUnselected(Group group);
    }

    public static class ViewHolder extends RecyclerView.ViewHolder {
        TextView groupName;
        CardView groupCard;

        public ViewHolder(View itemView) {
            super(itemView);
            groupName = itemView.findViewById(R.id.group_name);
            groupCard=itemView.findViewById(R.id.groupCard);
        }
    }
}
