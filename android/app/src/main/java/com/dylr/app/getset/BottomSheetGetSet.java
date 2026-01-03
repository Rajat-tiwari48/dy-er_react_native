package com.dylr.app.getset;


public class BottomSheetGetSet {
    private String text;
    private int imageResId;

    public BottomSheetGetSet(String text, int imageResId) {
        this.text = text;
        this.imageResId = imageResId;
    }

    public String getText() {
        return text;
    }

    public int getImageResId() {
        return imageResId;
    }
}
