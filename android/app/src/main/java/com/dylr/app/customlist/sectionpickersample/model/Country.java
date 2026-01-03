package com.dylr.app.customlist.sectionpickersample.model;

import android.os.Parcel;
import android.os.Parcelable;

/**
 * Created by EgemenH on 02.06.2017.
 */

public class Country implements Parcelable {
    private String name;
    private String countryCode;
    private String bloodGroup;

    private String phoneNumber;
    private String profileImage;

    private String status;

    public Country(String name, String countryCode,String bloodGroup,String phoneNumber,String status,String profileImage) {
        this.name = name;
        this.countryCode = countryCode;
        this.bloodGroup = bloodGroup;
        this.phoneNumber =phoneNumber;
        this.status=status;
        this.profileImage =profileImage;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getBloodGroup() {
        return bloodGroup;
    }

    public void setBloodGroup(String bloodGroup) {
        this.bloodGroup = bloodGroup;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
    public String getProfileImage() {
        return profileImage;
    }

    public void setProfileImage(String profileImage) {
        this.profileImage = profileImage;
    }

    @Override
    public int describeContents() {
        return 0;
    }

    @Override
    public void writeToParcel(Parcel dest, int flags) {
        dest.writeString(this.name);
        dest.writeString(this.countryCode);
        dest.writeString(this.phoneNumber);
    }

    protected Country(Parcel in) {
        this.name = in.readString();
        this.countryCode = in.readString();
        this.phoneNumber=in.readString();
    }

    public static final Creator<Country> CREATOR = new Creator<Country>() {
        @Override
        public Country createFromParcel(Parcel source) {
            return new Country(source);
        }

        @Override
        public Country[] newArray(int size) {
            return new Country[size];
        }
    };
}
