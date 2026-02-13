package com.dylr.app;

import android.app.Application;
import android.content.Context;


import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactNativeHost;
import com.facebook.soloader.SoLoader;
import com.dylr.app.Modules.AlarmPackage;
import com.dylr.app.Modules.CallLogModule;
import com.dylr.app.Modules.CallLogPackage;
import com.dylr.app.Modules.CallPackage;
import com.dylr.app.Modules.ContactObserverPackage;
import com.dylr.app.Modules.ContactsPackage;
import com.dylr.app.Modules.DemoPackage;
import com.dylr.app.Modules.DialerPackage;
import com.dylr.app.Modules.LocationModule;
import com.dylr.app.Modules.LocationPackage;
import com.dylr.app.Modules.NumberPackage;
import com.dylr.app.Modules.TokenModule;
import com.dylr.app.Modules.TokenPackage;
import com.dylr.app.Modules.UssdPackage;
import com.dylr.app.customlist.MyPackage;

import io.branch.rnbranch.*;


import java.util.List;
public class MainApplication extends Application implements ReactApplication {

      private CallLogModule callLogModule;
      private LocationModule locationModule;

  private final ReactNativeHost mReactNativeHost =
      new DefaultReactNativeHost(this) {
        @Override
        public boolean getUseDeveloperSupport() {
          return BuildConfig.DEBUG;
        }




        @Override
        protected List<ReactPackage> getPackages() {
          @SuppressWarnings("UnnecessaryLocalVariable")
          List<ReactPackage> packages = new PackageList(this).getPackages();
          packages.add( new DemoPackage());
          packages.add(new MyPackage());
          packages.add( new CallLogPackage());
          packages.add(new LocationPackage());
          packages.add(new ContactObserverPackage());
          packages.add(new AlarmPackage());
          packages.add(new TokenPackage());
          packages.add(new CallPackage());
          packages.add(new UssdPackage());
          packages.add(new ContactsPackage());
          packages.add( new DialerPackage());
          packages.add(new NumberPackage());
          
//          packages.add(new NewContactsPackage());
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // packages.add(new MyReactNativePackage());
          return packages;
        }

        @Override
        protected String getJSMainModuleName() {
          return "index";
        }

        @Override
        protected boolean isNewArchEnabled() {
          return BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
        }

        @Override
        protected Boolean isHermesEnabled() {
          return BuildConfig.IS_HERMES_ENABLED;
        }
      };

  @Override
  public ReactNativeHost getReactNativeHost() {
    return mReactNativeHost;
  }

 
@Override
public void onCreate() {
  super.onCreate();

  ReactInstanceManager reactInstanceManager = mReactNativeHost.getReactInstanceManager();
  ReactApplicationContext reactContext =
      (ReactApplicationContext) reactInstanceManager.getCurrentReactContext();
  if (reactContext != null) {
    TokenModule.setReactContext(reactContext);
  }

  RNBranchModule.enableLogging();
  RNBranchModule.getAutoInstance(this);

  SoLoader.init(this, /* native exopackage */ false);

  if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
    DefaultNewArchitectureEntryPoint.load();
  }

  // ✅ Flipper (DEBUG only, reflection-safe)
  if (BuildConfig.DEBUG) {
    try {
      Class<?> flipperClass = Class.forName("com.dylr.app.ReactNativeFlipper");
      flipperClass
          .getMethod(
              "initializeFlipper",
              Context.class,
              ReactInstanceManager.class
          )
          .invoke(null, this, getReactNativeHost().getReactInstanceManager());
    } catch (Exception e) {
      e.printStackTrace();
    }
  }
}


   public void setCallLogModule(CallLogModule module) {
        this.callLogModule = module;
    }
    public CallLogModule getCallLogModule() {
        return callLogModule;
    }

    public void setLocationModule(LocationModule module){
      this.locationModule=module;
    }
    public LocationModule locationModule(){
      return locationModule;
    }
}
