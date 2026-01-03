package com.dylr.app.Utils;


import android.app.Activity;
import android.content.Intent;
import android.provider.MediaStore;

public class ImagePicker {

    private Activity activity;

    public ImagePicker(Activity activity) {
        this.activity = activity;
    }

    public void pickImage(ImagePickerCallback callback) {
        Intent intent = new Intent(Intent.ACTION_PICK, MediaStore.Images.Media.EXTERNAL_CONTENT_URI);
        activity.startActivityForResult(intent, 100); // Request code 100
    }

    public interface ImagePickerCallback {
        void onImagePicked(String imagePath);
    }
}
