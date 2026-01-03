package com.dylr.app.Modules

import android.view.View
import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ReactShadowNode
import com.facebook.react.uimanager.ViewManager
import java.util.Collections

class DemoPackage: ReactPackage {
    override fun createNativeModules(reactContext: ReactApplicationContext): MutableList<NativeModule> {
        val modules = ArrayList<NativeModule>()
        modules.add(DemoClass(reactContext))
        return modules
    }

    override fun createViewManagers(p0: ReactApplicationContext): MutableList <ViewManager<View, ReactShadowNode<*>>> {

        return Collections.emptyList<ViewManager<View, ReactShadowNode<*>>>()
    }


}