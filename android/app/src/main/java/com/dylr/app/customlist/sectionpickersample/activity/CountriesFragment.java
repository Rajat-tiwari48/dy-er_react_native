package com.dylr.app.customlist.sectionpickersample.activity;

import static android.text.TextUtils.isEmpty;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Rect;
import android.graphics.drawable.Drawable;
import android.os.AsyncTask;
import android.os.Bundle;
import android.os.Environment;
import android.text.Editable;
import android.text.TextUtils;
import android.text.TextWatcher;
import android.util.Log;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewTreeObserver;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import androidx.localbroadcastmanager.content.LocalBroadcastManager;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.facebook.react.ReactApplication;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.bridge.ReactApplicationContext;
import com.dylr.app.CreateContactActivity;
import com.dylr.app.Modules.ContactsModule;
import com.dylr.app.Modules.NumberEmitterModule;
import com.dylr.app.R;
import com.dylr.app.customlist.sectionpicker.BloodGroupSectionPicker;
import com.dylr.app.customlist.sectionpicker.GroupSectionPicker;
import com.dylr.app.customlist.sectionpicker.SectionPicker;
import com.dylr.app.customlist.sectionpickersample.Utils;
import com.dylr.app.customlist.sectionpickersample.adapter.CountriesRecyclerViewAdapter;
import com.dylr.app.customlist.sectionpickersample.model.CountriesRecyclerViewModel;
import com.dylr.app.customlist.sectionpickersample.model.Country;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

public class CountriesFragment extends Fragment implements CountriesRecyclerViewAdapter.RowClickListener {

    private List<CountriesRecyclerViewModel> countriesRecyclerViewModels;
    private RecyclerView recyclerViewCountries;
    private CountriesRecyclerViewAdapter
            adapter;
    private LinearLayoutManager linearLayoutManager;
    private EditText searchET;
    public ImageView Imclose,Imadd;
    private LinearLayout bottomSearchBarLayout,grplayout;
    NumberEmitterModule eventEmitter;

    private TextView savedContactTV, bloodGroupTV, groupTV,oldFriendTV;
    private SectionPicker sectionPickerCountries;
    private BloodGroupSectionPicker sectionpicker_bloodGroup;
    private GroupSectionPicker sectionpicker_Group;
    private TextView textViewSection;
    private List<JSONObject> jsonObjectList = new ArrayList<>();
    private List<Country> originalCountryList = new ArrayList<>();

    private BroadcastReceiver broadcastReceiver;

    public static final String ACTION_FRAGMENT_MESSAGE = "com.example.ACTION_FRAGMENT_MESSAGE";
    public static final String EXTRA_MESSAGE = "extra_message";



    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.activity_main_new, container, false);

        // Initialize views


        // Get the React Native host from the activity or application
        ReactNativeHost reactNativeHost = ((ReactApplication) getActivity().getApplication()).getReactNativeHost();
        ReactApplicationContext reactContext = (ReactApplicationContext) reactNativeHost.getReactInstanceManager().getCurrentReactContext();

        if (reactContext != null) {
            eventEmitter = new NumberEmitterModule(reactContext);
        }




        broadcastReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                Log.e( "onReceive: ",EXTRA_MESSAGE );
                if (ACTION_FRAGMENT_MESSAGE.equals(intent.getAction())) {
                    String message = intent.getStringExtra(EXTRA_MESSAGE);

                    Log.e("message","message");

                    try {
                        ContactsModule.jsonData = readJsonFromDownloads(Utils.FileName);
                        Log.e("ContactsModule.jsonData length",ContactsModule.jsonData.length()+"");
//                        Toast.makeText(context, ContactsModule.jsonData.length()+"", Toast.LENGTH_SHORT).show();
                    } catch (IOException e) {
                        Log.e("eeee",e.getMessage());
                        throw new RuntimeException(e);
                    }
                    jsonObjectList.clear();


                    if(sectionPickerCountries.getVisibility() == View.VISIBLE)
                    {


                        populateRecyclerView(true);
                    }
                    else if(sectionpicker_bloodGroup.getVisibility() == View.VISIBLE)
                    {

                        populateRecyclerViewByBloodGroup();
                    }
                    else
                    {
                        populateRecyclerViewByBGroup();
                    }
                }else{
                    Log.e("onReceive: ", " else method with action wrong");
                }
            }
        };

        // Register the receiver


        LocalBroadcastManager.getInstance(requireContext()).registerReceiver(broadcastReceiver, new IntentFilter(ACTION_FRAGMENT_MESSAGE));



        // Initialize views
        textViewSection = view.findViewById(R.id.textview_section);
        sectionPickerCountries = view.findViewById(R.id.sectionpicker_countries);
        sectionpicker_bloodGroup = view.findViewById(R.id.sectionpicker_bloodGroup);
        sectionpicker_Group = view.findViewById(R.id.sectionpicker_Group);
        recyclerViewCountries = view.findViewById(R.id.recyclerview_countries);
        searchET = view.findViewById(R.id.searchET);
        Imclose=view.findViewById(R.id.Imclose);
        savedContactTV = view.findViewById(R.id.savedContactTV);
        bloodGroupTV = view.findViewById(R.id.bloodGroupTV);
        groupTV = view.findViewById(R.id.GroupTV);
        oldFriendTV = view.findViewById(R.id.oldFriendTV);
        grplayout=view.findViewById(R.id.grplayout);
        bottomSearchBarLayout = view.findViewById(R.id.l3);
        Imadd=view.findViewById(R.id.Imadd);

//        setRecyclerViewLayoutManager();
//        populateRecyclerView();

        recyclerViewCountries.getViewTreeObserver().addOnGlobalLayoutListener(new ViewTreeObserver.OnGlobalLayoutListener() {
            private int previousKeyboardHeight = -1; // Track the previous keyboard height

            @Override
            public void onGlobalLayout() {
                Rect r = new Rect();
                recyclerViewCountries.getWindowVisibleDisplayFrame(r);
                int screenHeight = recyclerViewCountries.getRootView().getHeight();
                int keyboardHeight = screenHeight - r.bottom;

                // Threshold to determine if the keyboard is visible (adjust as needed)
                boolean isKeyboardVisible = keyboardHeight > screenHeight * 0.15;

                if (isKeyboardVisible) {
                    // Keyboard is visible, set padding only if it's different from the previous value
                    if (keyboardHeight != previousKeyboardHeight) {
                        Log.e("onGlobalLayout:keyboardHeight ",keyboardHeight+"" );

                        Log.e("onGlobalLayout: screenHeight ",(screenHeight * 0.15)+"" );
                        int padding= (int) (keyboardHeight -  (screenHeight * 0.20));

                        recyclerViewCountries.setPadding(0, 0, 0,padding);
                        previousKeyboardHeight = keyboardHeight; // Update the previous keyboard height
                    }
                } else {
                    // Keyboard is hidden, reset padding only if it was previously set
                    if (previousKeyboardHeight != 0) {
                        recyclerViewCountries.setPadding(0, 0, 0, 0);
                        previousKeyboardHeight = 0; // Reset the previous keyboard height
                    }
                }
            }
        });

        savedContactTV.setBackgroundTintList(ColorStateList.valueOf(Color.BLACK));
        savedContactTV.setTextColor(Color.LTGRAY);

        Imadd.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {

                Intent intent=new Intent(getActivity(), CreateContactActivity.class);
                startActivity(intent);
            }
        });
        // Add text watcher for search

        searchET.setOnFocusChangeListener((v, hasFocus) -> {
            if (!hasFocus) {
                searchET.setText(""); // ✅ Clears when losing focus
                Log.e("onCreateView: ","focus" );
                Drawable drawable = getResources().getDrawable(R.drawable.baseline_search_24);
                Imclose.setImageDrawable(drawable);

                if(sectionPickerCountries.getVisibility() == View.VISIBLE)
                {


                    populateRecyclerView(true);
                }
                else if(sectionpicker_bloodGroup.getVisibility() == View.VISIBLE)
                {

                    populateRecyclerViewByBloodGroup();
                }
                else
                {
                    populateRecyclerViewByBGroup();
                }
            }
        });

        searchET.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {


            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                Log.e("text", s.toString());

                if(s.length()>=1) {
                    Drawable drawable = getResources().getDrawable(R.drawable.close);
                    Imclose.setImageDrawable(drawable);
                    grplayout.setVisibility(View.GONE);
                    filterCountriesList(s.toString());
                    Log.e("onTextChanged: ", "if part");
                }   else
                {
                    Drawable drawable = getResources().getDrawable(R.drawable.baseline_search_24);
                    Imclose.setImageDrawable(drawable);
                    Log.e("onTextChanged: ", "else part");
                    grplayout.setVisibility(View.VISIBLE);
                    if(sectionPickerCountries.getVisibility() == View.VISIBLE)
                    {
                        Log.e("onTextChanged: ", "else part 1");
                        // populateRecyclerView(true);


                    }
                    else
                    if(sectionpicker_bloodGroup.getVisibility() == View.VISIBLE)
                    {
                        Log.e("onTextChanged: ", "else part 2");
                        filterCountriesList(s.toString());
                    }
                    else
                    {
                        Log.e("onTextChanged: ", "else part 3");
                        filterCountriesList(s.toString());
                    }


                }
            }

            @Override
            public void afterTextChanged(Editable s) {



            }
        });


        savedContactTV.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                savedContactTV.setBackgroundTintList(ColorStateList.valueOf(Color.BLACK));
                savedContactTV.setTextColor(Color.LTGRAY);
                bloodGroupTV.setBackgroundTintList(ColorStateList.valueOf(Color.parseColor("#DFE1E0")));
                bloodGroupTV.setTextColor(Color.BLACK);


                groupTV.setBackgroundTintList(ColorStateList.valueOf(Color.parseColor("#DFE1E0")));
                groupTV.setTextColor(Color.BLACK);

                sectionPickerCountries.setVisibility(View.VISIBLE);
                sectionpicker_bloodGroup.setVisibility(View.GONE);
                sectionpicker_Group.setVisibility(View.GONE);
                populateRecyclerView(true);
                initSectionPicker();

            }
        });




        groupTV.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View view) {


                groupTV.setBackgroundTintList(ColorStateList.valueOf(Color.BLACK));
                groupTV.setTextColor(Color.LTGRAY);

                savedContactTV.setBackgroundTintList(ColorStateList.valueOf(Color.parseColor("#DFE1E0")));
                savedContactTV.setTextColor(Color.BLACK);


                bloodGroupTV.setBackgroundTintList(ColorStateList.valueOf(Color.parseColor("#DFE1E0")));
                bloodGroupTV.setTextColor(Color.BLACK);
                sectionPickerCountries.setVisibility(View.GONE);
                sectionpicker_bloodGroup.setVisibility(View.GONE);
                sectionpicker_Group.setVisibility(View.VISIBLE);
                populateRecyclerViewByBGroup();
                initGroupSectionPicker();

            }
        });

//        Imclose.setOnClickListener(v -> {
//            Drawable currentDrawable = Imclose.getDrawable(); // ✅ Get the current drawable
//            Drawable closeDrawable = ContextCompat.getDrawable(getContext(), R.drawable.close); // ✅ Get reference to `close` drawable
//
//            if (currentDrawable != null && currentDrawable.getConstantState() != null &&
//                    closeDrawable != null && closeDrawable.getConstantState() != null &&
//                    currentDrawable.getConstantState().equals(closeDrawable.getConstantState())) {
//
//                // ✅ Perform action if drawable is `R.drawable.close`
//                Toast.makeText(getContext(), "Close icon clicked!", Toast.LENGTH_SHORT).show();
//            } else {
//                // ❌ Prevent click if drawable is not `close`
//                Toast.makeText(getContext(), "Not clickable!", Toast.LENGTH_SHORT).show();
//            }
//        });

        bloodGroupTV.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                bloodGroupTV.setBackgroundTintList(ColorStateList.valueOf(Color.BLACK));
                bloodGroupTV.setTextColor(Color.LTGRAY);
                savedContactTV.setBackgroundTintList(ColorStateList.valueOf(Color.parseColor("#DFE1E0")));
                savedContactTV.setTextColor(Color.BLACK);


                groupTV.setBackgroundTintList(ColorStateList.valueOf(Color.parseColor("#DFE1E0")));
                groupTV.setTextColor(Color.BLACK);
                sectionPickerCountries.setVisibility(View.GONE);
                sectionpicker_bloodGroup.setVisibility(View.VISIBLE);
                sectionpicker_Group.setVisibility(View.GONE);
                populateRecyclerViewByBloodGroup();
                initBloodGroupSectionPicker();
            }
        });

        oldFriendTV.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                eventEmitter.triggerEvent("bottomclick", "oldfriend");
            }
        });
        bottomSearchBarLayout.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                eventEmitter.triggerEvent("bottomclick", "master");
            }
        });


        setRecyclerViewLayoutManager();


        return view;
    }

    @Override

    public void onViewCreated(View view, Bundle savedInstanceState) {

        super.onViewCreated(view, savedInstanceState);
        Log.e("onview","created");



    }



    @Override

    public void onStart() {
        Log.e("onstart","onstart");
        new LoadContactsTask().execute();
        super.onStart();
    }



    @Override
    public void onDestroy() {
        super.onDestroy();
        // Unregister the receiver to avoid memory leaks


        Log.e("destroy","desrtroy");
        searchET.setText("");
        LocalBroadcastManager.getInstance(requireContext()).unregisterReceiver(broadcastReceiver);

    }

    @Override
    public void onResume() {
        super.onResume();
        Log.e("onResume: ","onResume" );
        searchET.setText(""); // ✅ Clears input when fragment is opened again
    }

    @Override
    public void onPause() {
        super.onPause();
        Log.e("onPause: ","onPause" );
        searchET.setText("");
    }

    private void initGroupSectionPicker() {
//        Object[] sectionsAsObject = adapter.getSections();
//        String[] sections = Arrays.copyOf(sectionsAsObject, sectionsAsObject.length, String[].class);

        sectionpicker_Group.setTextViewIndicator(textViewSection);
//        sectionPickerCountries.setSections(sections);
        sectionpicker_Group.setOnTouchingLetterChangedListener(new GroupSectionPicker.OnTouchingLetterChangedListener() {
            @Override
            public void onTouchingLetterChanged(String s) {
                int position = adapter.getPositionForBloodGroupSection(s);

                if (position != -1) {
                    linearLayoutManager.scrollToPositionWithOffset(position, 0);
                }
            }
        });
    }


    private void initBloodGroupSectionPicker() {
//        Object[] sectionsAsObject = adapter.getSections();
//        String[] sections = Arrays.copyOf(sectionsAsObject, sectionsAsObject.length, String[].class);

        sectionpicker_bloodGroup.setTextViewIndicator(textViewSection);
//        sectionPickerCountries.setSections(sections);
        sectionpicker_bloodGroup.setOnTouchingLetterChangedListener(new BloodGroupSectionPicker.OnTouchingLetterChangedListener() {
            @Override
            public void onTouchingLetterChanged(String s) {
                int position = adapter.getPositionForBloodGroupSection(s);

                if (position != -1) {
                    linearLayoutManager.scrollToPositionWithOffset(position, 0);
                }
            }
        });
    }

    private void populateRecyclerViewByBloodGroup() {
        List<Country> countries = new ArrayList<>();

        try {

            String jsonData = ContactsModule.jsonData;

            if (jsonData != null) {
                JSONArray jsonArray = new JSONArray(jsonData);

                // Loop through the JSON array
                for (int i = 0; i < jsonArray.length(); i++) {
                    JSONObject jsonObject = jsonArray.getJSONObject(i);


                    String bloodGroup = jsonObject.optString("bloodGroup","");



                    if (bloodGroup.length()>0) {
                        String status =getStatusCheck(jsonObject);
                        String profileImage =jsonObject.getString("profile");

                        String name = jsonObject.optString("firstName", "");
                        String lastName = jsonObject.optString("lastName","");
                        String phoneNumber = jsonObject.optString("phoneNumber","");


                        String displayName;

// If both firstName and lastName are missing, show phoneNumber
                        if (!name.isEmpty() || !lastName.isEmpty()) {
                            displayName = (name + " " + lastName).trim(); // Combine both if available
                        } else {
                            displayName = phoneNumber; // Fallback to phoneNumber
                        }

                        Log.d("User", "Display Name: " + displayName);
                        countries.add(new Country(displayName, "TR",bloodGroup,phoneNumber,status,profileImage));
                    }
                    // Print or process each object as needed

                }


                Collections.sort(countries, new Comparator<Country>() {
                    @Override
                    public int compare(Country p1, Country p2) {
                        return p1.getBloodGroup().compareTo(p2.getBloodGroup());
                    }
                });




            }
        } catch (Exception e) {

            Log.e("hello",e.getMessage());

            e.printStackTrace();
        }

        adapter = new CountriesRecyclerViewAdapter(transformBloodGroupForRecyclerView(countries), getActivity(), this,2);
        recyclerViewCountries.setAdapter(adapter);
    }



    private void populateRecyclerViewByBGroup() {
        List<Country> countries = new ArrayList<>();

        try {

            String jsonData = ContactsModule.jsonData;

            if (jsonData != null) {
                JSONArray jsonArray = new JSONArray(jsonData);

                // Loop through the JSON array
                for (int i = 0; i < jsonArray.length(); i++) {
                    JSONObject jsonObject = jsonArray.getJSONObject(i);

                    String name = jsonObject.optString("firstName", "");


                    String displayName;

// If both firstName and lastName are missing, show phoneNumber
                    if (!name.isEmpty()) {
                        displayName = name;
                    } else {
                        displayName = jsonObject.optString("phoneNumber", ""); // Fallback to phoneNumber
                    }

                    Log.d("User", "Display Name: " + displayName);

                    String groups = jsonObject.getString("groups");

                    JSONArray jsonarray = new JSONArray(groups);

                    for(int j=0;j<jsonarray.length();j++)
                    {

                        JSONObject group_obj =  jsonarray.getJSONObject(j);
//                        Log.e("group_obj ",group_obj.getString("name"));

                        String group_name = group_obj.getString("name");
                        String phoneNumber =jsonObject.getString("phoneNumber");
                        String status =getStatusCheck(jsonObject);
                        String profileImage =jsonObject.getString("profile");

                        countries.add(new Country(name, "TR",group_name,phoneNumber,status,profileImage));



                    }
                }


                Collections.sort(countries, new Comparator<Country>() {
                    @Override
                    public int compare(Country p1, Country p2) {
                        return p1.getBloodGroup().compareTo(p2.getBloodGroup());
                    }
                });




            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        adapter = new CountriesRecyclerViewAdapter(transformBloodGroupForRecyclerView(countries), getActivity(), this,2);
        recyclerViewCountries.setAdapter(adapter);
    }

    private List<CountriesRecyclerViewModel> transformBloodGroupForRecyclerView(List<Country> countries) {
        countriesRecyclerViewModels = new ArrayList<>();
        if ((countries != null) && !countries.isEmpty()) {
            String letter = "";
            for (Country country : countries) {
                String countryName = country.getName();
                String countryLetter = "";

                if (countryName != null && !countryName.isEmpty()) {
                    countryLetter = countryName.substring(0, 1);
                } else {
                    // Handle empty or null country name, you can skip or assign a default letter if necessary
                    countryLetter = "#"; // Use a placeholder or skip the entry based on your logic
                }
                String bloodGroup = country.getBloodGroup();
                if (TextUtils.isEmpty(letter) || !letter.equalsIgnoreCase(bloodGroup)) {
                    countriesRecyclerViewModels.add(new CountriesRecyclerViewModel(null, countryLetter, CountriesRecyclerViewAdapter.TYPE_LETTER,bloodGroup));
                    letter = bloodGroup;
                }
                countriesRecyclerViewModels.add(new CountriesRecyclerViewModel(country, null, CountriesRecyclerViewAdapter.TYPE_COUNTRY,bloodGroup));
            }
        }
        return countriesRecyclerViewModels;
    }

    private void initSectionPicker() {
        Object[] sectionsAsObject = adapter.getSections();
        String[] sections = Arrays.copyOf(sectionsAsObject, sectionsAsObject.length, String[].class);

        sectionPickerCountries.setTextViewIndicator(textViewSection);
//        sectionPickerCountries.setSections(sections);
        sectionPickerCountries.setOnTouchingLetterChangedListener(new SectionPicker.OnTouchingLetterChangedListener() {
            @Override
            public void onTouchingLetterChanged(String s) {
                int position = adapter.getPositionForSection(s.charAt(0));

                if (position != -1) {
                    linearLayoutManager.scrollToPositionWithOffset(position, 0);
                }
            }
        });
    }





    public  String getStatusCheck(JSONObject item) {
        try {
            // Check if the profile should be taken from the business user
            if (item.optBoolean("fromBusinessUser", false) && item.has("businessUser")) {
                JSONObject businessUser = item.getJSONObject("businessUser");
                if (businessUser.has("profile")) {
                    return businessUser.optString("category", "Unknown Category");
                }
            }

            if (item.has("availabilityStatus")) {
                Object availabilityStatuss = item.get("availabilityStatus");

                if (availabilityStatuss instanceof JSONObject) {
                    // It's a JSONObject
                    JSONObject availabilityStatus = (JSONObject) availabilityStatuss;
                    // Process the JSONObject as needed
                    Log.d("AvailabilityStatus", "Parsed as JSONObject: " + availabilityStatus.toString());


                    if (!isEmpty(availabilityStatus.optString("reason"))) {

                        String dateTimeString = availabilityStatus.optString("time");
                        try {
                            // Parse the date from the input string (assuming the format is "yyyy-MM-dd HH:mm:ss")

                            String localTime = null;
                            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
                                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
                                LocalDateTime inputDateTime = LocalDateTime.parse(dateTimeString, formatter);
                                ZonedDateTime currentDateTime = ZonedDateTime.now(ZoneId.of("Asia/Kolkata"));

                                // Format the date to display in "hh:mm A" format
                                DateTimeFormatter displayFormatter = DateTimeFormatter.ofPattern("hh:mm a");
                                localTime = inputDateTime.atZone(ZoneId.of("UTC"))
                                        .withZoneSameInstant(ZoneId.of("Asia/Kolkata"))
                                        .format(displayFormatter);
                                if (inputDateTime.isAfter(currentDateTime.toLocalDateTime())) {
                                    return availabilityStatus.optString("reason") + " till " + localTime;
                                } else {
                                    return item.optString("userStatus", "No Status");
                                }
                            }
                            return item.optString("userStatus", "No Status");
                            // Check if the input date is after the current date


                        } catch (Exception e) {
                            e.printStackTrace();
                            return item.optString("userStatus", "No Status");  // Fallback to userStatus if date parsing fails
                        }
                    }



                } else if (availabilityStatuss instanceof String) {
                    // It's a String
                    String availabilityStatusString = (String) availabilityStatuss;
                    // Process the String as needed
                    Log.d("AvailabilityStatus", "Parsed as String: " + availabilityStatusString);
                } else {
                    // Handle unexpected type
                    Log.w("AvailabilityStatus", "Unexpected type for availabilityStatus");
                }
            }

            // Check for availability status


            // Return user status as a fallback
            return item.optString("userStatus", "No Status");

        } catch (Exception e) {

            Log.e("exception in status",e.getMessage());

            return "";
        }
    }




    public void setRecyclerViewLayoutManager() {
        linearLayoutManager = new LinearLayoutManager(getActivity());
        recyclerViewCountries.setLayoutManager(linearLayoutManager);
    }

    private void populateRecyclerView(boolean is_notified) {
        List<Country> countries = new ArrayList<>();
        try {

            String jsonData = ContactsModule.jsonData;


            if (jsonData != null) {
                JSONArray jsonArray = new JSONArray(jsonData);

                for (int i = 0; i < jsonArray.length(); i++) {
                    JSONObject jsonObject = jsonArray.getJSONObject(i);
                    jsonObjectList.add(jsonObject);

                    String firstName = jsonObject.optString("firstName", "");
                    String lastName = jsonObject.optString("lastName","");
                    String phoneNumber = jsonObject.optString("phoneNumber","");
                    String bloodGroup = jsonObject.optString("bloodGroup","");
                    String status =getStatusCheck(jsonObject);
                    String profileImage =jsonObject.getString("profile");


                    String displayName;

// If both firstName and lastName are missing, show phoneNumber
                    if (!firstName.isEmpty() || !lastName.isEmpty()) {
                        displayName = (firstName + " " + lastName).trim(); // Combine both if available
                    } else {
                        displayName = phoneNumber; // Fallback to phoneNumber
                    }

                    Log.d("User", "Display Name: " + displayName);



                    countries.add(new Country(displayName , "TR", bloodGroup, phoneNumber,status,profileImage));
                }

                originalCountryList.clear();
                originalCountryList.addAll(countries);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        if(!is_notified) {
            adapter = new CountriesRecyclerViewAdapter(transformCountriesForRecyclerView(countries), getActivity(), this, 1);
            recyclerViewCountries.setAdapter(adapter);
        }
        else
        {
            adapter.updateList(transformCountriesForRecyclerView(countries));

        }
    }

    private String readJsonFromDownloads(String fileName) throws IOException {
        File jsonFile = new File(getActivity().getFilesDir(), fileName);
        if (!jsonFile.exists()) {
            throw new IOException("File does not exist in Downloads folder.");
        }

        StringBuilder stringBuilder = new StringBuilder();
        try (BufferedReader reader = new BufferedReader(new FileReader(jsonFile))) {
            String line;
            while ((line = reader.readLine()) != null) {
                stringBuilder.append(line);
            }
        }
        return stringBuilder.toString();
    }

    private List<CountriesRecyclerViewModel> transformCountriesForRecyclerView(List<Country> countries) {
        countriesRecyclerViewModels = new ArrayList<>();
        if ((countries != null) && !countries.isEmpty()) {
            String letter = "";
            for (Country country : countries) {
                String countryName = country.getName();
                String countryLetter = countryName != null && !countryName.isEmpty() ? countryName.substring(0, 1) : "#";
                String bloodGroup = country.getBloodGroup();

                if (TextUtils.isEmpty(letter) || !letter.equalsIgnoreCase(countryLetter)) {
                    countriesRecyclerViewModels.add(new CountriesRecyclerViewModel(null, countryLetter, CountriesRecyclerViewAdapter.TYPE_LETTER, bloodGroup));
                    letter = countryLetter;
                }
                countriesRecyclerViewModels.add(new CountriesRecyclerViewModel(country, null, CountriesRecyclerViewAdapter.TYPE_COUNTRY, bloodGroup));
            }
        }
        return countriesRecyclerViewModels;
    }

    /**
     * Filter the countriesRecyclerViewModels list by first name and last name.
     *
     * @param query The search query entered by the user.
     */
    private void filterCountriesList(String query) {
        List<CountriesRecyclerViewModel> filteredList = new ArrayList<>();

        if (TextUtils.isEmpty(query)) {
            // Reset to the full original list when query is empty
            filteredList.addAll(transformCountriesForRecyclerView(getOriginalCountryList()));
            Log.e("filterCountriesList: ", "if part");
        } else {
            // Convert the query to lowercase for case-insensitive comparison
            String lowerCaseQuery = query.toLowerCase();
            Log.e("filterCountriesList: ", "else part");

            // Always filter from the **original full list** instead of a modified list
            List<CountriesRecyclerViewModel> originalList = transformCountriesForRecyclerView(getOriginalCountryList());

            for (CountriesRecyclerViewModel item : originalList) {
                if (item.getCountry() != null) {
                    String name = item.getCountry().getName().toLowerCase();
                    if (name.contains(lowerCaseQuery)) {
                        filteredList.add(item);
                    }
                }
            }
        }

        // Update the RecyclerView
        adapter.updateList(filteredList);
    }


    private JSONObject findJsonObjectByPhoneNumber(String phoneNumber) {
        for (JSONObject jsonObject : jsonObjectList) {
            try {
                // Get the phone number from the JSON object
                String jsonPhoneNumber = jsonObject.getString("phoneNumber");

                // Compare the phone number with the one from the Country object
                if (jsonPhoneNumber.equals(phoneNumber)) {
                    return jsonObject;  // Return the matching JSON object
                }
            } catch (JSONException e) {
                e.printStackTrace();
            }
        }
        return null;  // Return null if no matching object is found
    }

    private List<Country> getOriginalCountryList() {
        return originalCountryList;
    }
    @Override
    public void onRowClick(View view, int position) {




        CountriesRecyclerViewModel countriesRecyclerViewModel = adapter.countries.get(position);
        Country country = countriesRecyclerViewModel.getCountry();
        if (country != null) {
            try {
                Log.e("onRowClick: ",country.getPhoneNumber() );

                JSONObject matchingJsonObject = findJsonObjectByPhoneNumber(country.getPhoneNumber());
                String originalmatchingData = matchingJsonObject.toString();

                Log.e("Found JSON Object: ", originalmatchingData);

//                Toast.makeText(getActivity(), country.getPhoneNumber(), Toast.LENGTH_SHORT).show();
                eventEmitter.triggerEvent("MyCustomEvent", originalmatchingData);
            } catch (IndexOutOfBoundsException e) {
                Log.e("Error", "Invalid position");
            }
        }
    }

    private class LoadContactsTask extends AsyncTask<Void, Void, List<Country>> {

        @Override
        protected List<Country> doInBackground(Void... voids) {
            List<Country> countries = new ArrayList<>();
            try {
                String jsonData = ContactsModule.jsonData;


                if (jsonData != null) {
                    JSONArray jsonArray = new JSONArray(jsonData);

                    Log.e("length",jsonArray.length()+"");

                    for (int i = 0; i < jsonArray.length(); i++) {
                        JSONObject jsonObject = jsonArray.getJSONObject(i);
                        jsonObjectList.add(jsonObject);
//                        Log.e("jsonobject",jsonObject.toString());
                        String firstName = jsonObject.optString("firstName", "");
                        String lastName = jsonObject.optString("lastName","");
                        String phoneNumber = jsonObject.optString("phoneNumber","");
                        String bloodGroup = jsonObject.optString("bloodGroup","");
                        String status =getStatusCheck(jsonObject);

                        String displayName;

// If both firstName and lastName are missing, show phoneNumber
                        if (!firstName.isEmpty() || !lastName.isEmpty()) {
                            displayName = (firstName + " " + lastName).trim(); // Combine both if available
                        } else {
                            displayName = phoneNumber; // Fallback to phoneNumber
                        }

                        Log.d("User", "Display Name: " + displayName);


                        String profileImage =jsonObject.getString("profile");

                        countries.add(new Country(displayName, "TR", bloodGroup, phoneNumber,status,profileImage));
                    }

                    Log.e("l89",jsonArray.length()+"");
//

                    Collections.sort(countries, (p1, p2) -> p1.getName().compareToIgnoreCase(p2.getName()));

                    Log.e("io988",jsonArray.length()+"");

                    originalCountryList.clear();
                    originalCountryList.addAll(countries);
                }
            } catch ( Exception e) {

                Log.e("err",e.getMessage());
                e.printStackTrace();
            }
            return countries;
        }

        @Override
        protected void onPostExecute(List<Country> countries) {
            super.onPostExecute(countries);
            adapter = new CountriesRecyclerViewAdapter(
                    transformCountriesForRecyclerView(countries),
                    getActivity(),
                    CountriesFragment.this,
                    1
            );

            Log.e("onpost","execute");
            originalCountryList = countries;
            recyclerViewCountries.setAdapter(adapter);

            initSectionPicker();
        }
    }
}