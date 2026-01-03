package com.dylr.app.Modules;

import android.telecom.Call;

public class CallObj {

    // Fields
    private String name;

    public int getCall_type() {
        return call_type;
    }

    public void setCall_type(int call_type) {
        this.call_type = call_type;
    }

    int call_type;


    public String getSim_no() {
        return sim_no;
    }

    public void setSim_no(String sim_no) {
        this.sim_no = sim_no;
    }

    private String sim_no;
    boolean is_call_Hold;
    private String phoneNumber;
    private String callDirection;  // Inbound or Outbound
    private float callTiming;      // Duration of the call in seconds (for example)
    private String callStatus;     // Active, Missed, Ended, etc.
    private Call androidCall;      // android.telecom.Call object

    // Constructor
    public CallObj(String name, String phoneNumber,String sim_no, Call androidCall) {
        this.name = name;
        this.sim_no = sim_no;
        this.phoneNumber = phoneNumber;
        this.androidCall = androidCall;
    }

    public boolean isIs_call_Hold() {
        return is_call_Hold;
    }

    public void setIs_call_Hold(boolean is_call_Hold) {
        this.is_call_Hold = is_call_Hold;
    }

    // Getters and Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getCallDirection() {
        return callDirection;
    }

    public void setCallDirection(String callDirection) {
        this.callDirection = callDirection;
    }

    public float getCallTiming() {
        return callTiming;
    }

    public void setCallTiming(float callTiming) {
        this.callTiming = callTiming;
    }

    public String getCallStatus() {
        return callStatus;
    }

    public void setCallStatus(String callStatus) {
        this.callStatus = callStatus;
    }

    public Call getAndroidCall() {
        return androidCall;
    }

    public void setAndroidCall(Call androidCall) {
        this.androidCall = androidCall;
    }

    // toString Method to display the object in string format
    @Override
    public String toString() {
        return "CallObject{" +
                "name='" + name + '\'' +
                ", phoneNumber='" + phoneNumber + '\'' +
                ", callDirection='" + callDirection + '\'' +
                ", callTiming=" + callTiming + " seconds" +
                ", callStatus='" + callStatus + '\'' +
                ", androidCall=" + androidCall +
                '}';
    }
}