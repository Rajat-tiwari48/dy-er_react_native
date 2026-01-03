package com.dylr.app.customlist.sectionpickersample.adapter;

import android.content.Context;
import android.app.Dialog;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.util.Log;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.SectionIndexer;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;


import com.google.android.material.imageview.ShapeableImageView;
import com.squareup.picasso.Picasso;
import com.dylr.app.R;
import com.dylr.app.Utils.Constant;
import com.dylr.app.customlist.sectionpickersample.model.CountriesRecyclerViewModel;
import com.dylr.app.customlist.sectionpickersample.model.Country;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public class CountriesRecyclerViewAdapter extends RecyclerView.Adapter<RecyclerView.ViewHolder> implements SectionIndexer {
    public static final int TYPE_COUNTRY = 0;
    public static final int TYPE_LETTER = 1;

    public  final List<CountriesRecyclerViewModel> countries;
    private final Context context;
    private final RowClickListener rowClickListener;
    int type =0;
    private final List<CountriesRecyclerViewModel> orieginalList;


    public CountriesRecyclerViewAdapter(@NonNull List<CountriesRecyclerViewModel> countries, @NonNull Context context, @NonNull RowClickListener rowClickListener, int type) {
        this.countries = countries;
        this.context = context;
        this.rowClickListener = rowClickListener;
        this.type=type;
        orieginalList = new ArrayList<>(countries); // Copy the original list
    }

    @Override
    public RecyclerView.ViewHolder onCreateViewHolder(ViewGroup parent, int viewType) {
        Context context = parent.getContext();
        if (viewType == TYPE_COUNTRY) {
            View view = LayoutInflater.from(context).inflate(R.layout.row_recyclerview_country, parent, false);
            return new CountryViewHolder(view,context);
        } else {
            View view = LayoutInflater.from(context).inflate(R.layout.letter_layout, parent, false);
            return new LetterViewHolder(view);
        }

    }

    @Override
    public void onBindViewHolder(RecyclerView.ViewHolder holder, int position) {
        CountriesRecyclerViewModel countriesRecyclerViewModel = countries.get(position);
        if (getItemViewType(position) == TYPE_COUNTRY) {
            Country country = countriesRecyclerViewModel.getCountry();
            ((CountryViewHolder) holder).bindTo(country, context,position,rowClickListener);
        } else {
            String letter = countriesRecyclerViewModel.getLetter();
            if(type == 1) {
                ((LetterViewHolder) holder).bindTo(letter != null ? letter.substring(0, 1) : "#");
            }
            else
            {
                ((LetterViewHolder) holder).bindTo(letter != null ? countriesRecyclerViewModel.getBloodGroup() : "#");
            }
        }
    }


    @Override
    public Object[] getSections() {
        List<String> sectionList = new ArrayList<>();

        for (CountriesRecyclerViewModel country : countries) {
            if (country.getType() == TYPE_LETTER) {
                sectionList.add(country.getLetter());
            }
        }

        return sectionList.toArray();
    }


    @Override
    public int getPositionForSection(int sectionIndex) {
        for (int i = 0, size = countries.size(); i < size; i++) {
            CountriesRecyclerViewModel countriesRecyclerViewModel = countries.get(i);
            if (countriesRecyclerViewModel.getType() == TYPE_LETTER) {
                String sortStr = countriesRecyclerViewModel.getLetter();
                char firstChar = sortStr.toUpperCase().charAt(0);
                if (firstChar == sectionIndex) {
                    return i;
                }
            }
        }

        return -1;
    }

    public int getPositionForBloodGroupSection(String bloodgroup) {
        for (int i = 0, size = countries.size(); i < size; i++) {
            CountriesRecyclerViewModel countriesRecyclerViewModel = countries.get(i);
            String sortStr = countriesRecyclerViewModel.getBloodGroup();
            char firstChar = sortStr.toUpperCase().charAt(0);
            if (sortStr.equalsIgnoreCase(bloodgroup)) {
                return i;
            }

        }

        return -1;
    }


    @Override
    public int getSectionForPosition(int position) {
        return 0;
    }



    @Override
    public int getItemCount() {
        return (countries != null) ? countries.size() : 0;
    }

    @Override
    public int getItemViewType(int position) {
        return countries.get(position).getType();
    }

    public void updateList(List<CountriesRecyclerViewModel> newList) {
        Log.e( "updateList: ", "updateList");
        countries.clear();
        countries.addAll(newList);
        notifyDataSetChanged();
    }

    public static class CountryViewHolder extends RecyclerView.ViewHolder {

        TextView textViewCountry,despName,firstLetter;
        LinearLayout firstLetterLL,nameLayout;
//        ImageView profileIV;
        Context cc;
        ShapeableImageView shapeableImageView1;

        public CountryViewHolder(View itemView,Context context) {
            super(itemView);
            this.cc = context;
            textViewCountry = itemView.findViewById(R.id.textview_country);
            nameLayout=itemView.findViewById(R.id.nameLayout);
            despName = itemView.findViewById(R.id.despName);
            firstLetter = itemView.findViewById(R.id.firstLetter);
            firstLetterLL = itemView.findViewById(R.id.firstLetterLL);
//            profileIV = itemView.findViewById(R.id.profileIV);
            shapeableImageView1 = itemView.findViewById(R.id.shapeableImageView1);
        }

        public void bindTo(@NonNull Country country, @NonNull Context context, @NonNull int position, RowClickListener rowClickListener) {
            textViewCountry.setText(country.getName());

            despName.setText(country.getStatus());
            String countryName = country.getName();
            String countryLetter = "";

            if (countryName != null && !countryName.isEmpty()) {
                countryLetter = countryName.substring(0, 1);
            } else {
                countryLetter = "#"; // Use a placeholder or skip the entry based on your logic
            }



            if (countryName != null && !countryName.isEmpty()) {
                firstLetter.setText(countryName.substring(0, 1));  // Get the first letter safely
            } else {
                firstLetter.setText(countryName);  // Set empty text or a default value
            }

            if(Objects.equals(country.getProfileImage(), "")){
                firstLetterLL.setVisibility(View.VISIBLE);
                shapeableImageView1.setVisibility(View.GONE);
                firstLetter.setText(countryLetter);
            }else{
                firstLetterLL.setVisibility(View.GONE);
                shapeableImageView1.setVisibility(View.VISIBLE);
                Picasso.get()
                        .load(Constant.IMAGE_URL+country.getProfileImage())
                        .placeholder(R.drawable.user)
                        .into(shapeableImageView1);
            }
            shapeableImageView1.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View view) {
                    showProfileDialog(Constant.IMAGE_URL+country.getProfileImage());
                }
            });
            nameLayout.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {

                    if (position != RecyclerView.NO_POSITION) {
                        rowClickListener.onRowClick(v, position);
                    }
                }
            });

//            textViewCountry.setCompoundDrawablesWithIntrinsicBounds(FlagKit.drawableWithFlag(context, country.getCountryCode().toLowerCase()), null, null, null);
        }
        public void showProfileDialog(String url){
            Dialog mdialog = new Dialog(cc);
            Window window = mdialog.getWindow();
            if (window != null) {
                WindowManager.LayoutParams layoutParams = new WindowManager.LayoutParams();
                layoutParams.copyFrom(mdialog.getWindow().getAttributes());
                layoutParams.width = WindowManager.LayoutParams.MATCH_PARENT;
                layoutParams.height = WindowManager.LayoutParams.MATCH_PARENT;
                mdialog.getWindow().setBackgroundDrawable(new ColorDrawable(Color.BLACK));
                window.setAttributes(layoutParams);
            }

            ImageView closeIV = mdialog.findViewById(R.id.closeIV);
            closeIV.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View view) {
                    mdialog.dismiss();
                }
            });
            Log.e("Ttt",url);

            ImageView profileIVV = mdialog.findViewById(R.id.profileIVV);
//            ShapeableImageView shapeableImageView = mdialog.findViewById(R.id.shapeableImageView);
            Picasso.get()
                    .load(url)
                    .placeholder(R.drawable.user)
                    .into(profileIVV);
            mdialog.show();
        }
    }



    public static class LetterViewHolder extends RecyclerView.ViewHolder {
        TextView firstLetter;

        public LetterViewHolder(View itemView) {
            super(itemView);
            firstLetter = itemView.findViewById(R.id.letter_text);
        }

        public void bindTo(@NonNull String letter) {
            firstLetter.setText(letter);
        }
    }

    public interface RowClickListener {
        void onRowClick(View view, int position);
    }
}
