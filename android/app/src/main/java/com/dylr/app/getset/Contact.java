package com.dylr.app.getset;

import org.json.JSONArray;

public class Contact {
    private String userId;
    private boolean isAlreadyRegistered;
    private String name;
    private String phoneNumber;
    private String profileImage;
    private String status;
    private String liveIn;
    private String homeCity;
    private String company;
    private String profession;

    private String defaultNumber;
    private JSONArray alternateNumberArray;


    public boolean isSaved() {
        return saved;
    }

    public void setSaved(boolean saved) {
        this.saved = saved;
    }

    private boolean saved  = false;


    public Contact(String userId, boolean isAlreadyRegistered,
                   String name, String phoneNumber, String profileImage,
                   String status, String liveIn, String homeCity,
                   String company, String profession,
                   JSONArray alternateNumberArray, boolean saved,String defaultNumber) {
        this.userId = userId;
        this.isAlreadyRegistered = isAlreadyRegistered;
        this.name = name;
        this.phoneNumber = phoneNumber;
        this.profileImage = profileImage;
        this.status = status;
        this.liveIn = liveIn;
        this.homeCity = homeCity;
        this.alternateNumberArray = alternateNumberArray;
        this.company=company;
        this.profession=profession;
        this.saved = saved;
        this.defaultNumber=defaultNumber;

    }

    public String getName() {
        return name;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getProfileImage() {
        return profileImage;
    }
    public String getStatus() {
        return status;
    }

    public String getLiveIn() {
        return liveIn;
    }

    public String getHomeCity() {
        return homeCity;
    }

    public JSONArray getAlternateNumberArray() {
        return alternateNumberArray;
    }

    public String getUserId() {
        return userId;
    }

    public String getCompany() {
        return company;
    }

    public String getProfession() {
        return profession;
    }

    public boolean isAlreadyRegistered() {
        return isAlreadyRegistered;
    }

    public String getDefaultNumber() {
        return defaultNumber;
    }

}
