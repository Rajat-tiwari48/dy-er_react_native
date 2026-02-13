import { Platform } from "react-native";
import { matrics } from "./Constants";

export const fontSize={
  font6 : matrics.screenWidth * 1.5 / 100,         //8
    font8 : matrics.screenWidth * 1.9 / 100,         //8
    font10 : matrics.screenWidth * 2.5 / 100,         //10
    font11 : matrics.screenWidth * 2.7 / 100,         //10
    font12 : matrics.screenWidth * 2.9 / 100,        //12
    font13 : matrics.screenWidth * 3.1 / 100,          //14
    font14 : matrics.screenWidth * 3.4 / 100,          //14
    font15 : matrics.screenWidth * 3.6 / 100,         //16
    font16 : matrics.screenWidth * 3.9 / 100,         //16
    font18 : matrics.screenWidth * 4.3 / 100,         //18
    font20 : matrics.screenWidth * 4.9 / 100,
    font22 : matrics.screenWidth * 5.3 / 100,
    font24 : matrics.screenWidth * 5.8 / 100,
    font26 : matrics.screenWidth * 6.3 / 100,
    font28 : matrics.screenWidth * 6.8 / 100,
    font30 : matrics.screenWidth * 7.3 / 100,
    font32 : matrics.screenWidth * 7.8 / 100,
    font34 : matrics.screenWidth * 8.3 / 100,
    font36 : matrics.screenWidth * 8.7 / 100,
    font4 : matrics.screenWidth * 1.07 / 100,
    font9 : matrics.screenWidth * 2.40 / 100,
    font17 : matrics.screenWidth * 4.53 / 100,
    font38 : matrics.screenWidth * 10.13 / 100,
  }

  export const normalize = (size:any) => {
    const scale = matrics.screenWidth / 375;  // Reference width (iPhone 6)
    const newSize = size * scale;
    return Math.round(newSize);
  };
  

  // export const fontSize = {
  //   font6: Math.min(Math.max(matrics.screenWidth * 1.5 / 100, 12), 16),   // Minimum 12px, Maximum 16px
  //   font12: Math.min(Math.max(matrics.screenWidth * 2 / 100, 14), 18),   // Minimum 14px, Maximum 18px
  //   font14: Math.min(Math.max(matrics.screenWidth * 2.5 / 100, 16), 20),  // Minimum 16px, Maximum 20px
  //   font16: Math.min(Math.max(matrics.screenWidth * 3 / 100, 18), 22),   // Minimum 18px, Maximum 22px
  // };

  export const fontType = {
    DancingRegular: "DancingScript-Regular",
    NunitoBlack: "Nunito-Black",
    NunitoBold: "Proxima Nova Semibold",
    NunitoExtraBold: "Nunito-ExtraBold",
    NunitoExtraLight: "Nunito-ExtraLight",
    NunitoItalic: "Nunito-Italic",
    NunitoLight: "Proxima Nova ScOsf Light",
    NunitoMedium: "Nunito-Medium",
    NunitoRegular: "ProximaNova-Regular",
    NunitoSemiBold: "Proxima Nova Semibold",
    NunitoBlackItalic: "Nunito-BlackItalic",
    NunitoBoldItalic: "Nunito-BoldItalic",
    NunitoExtraBoldItalic: "Nunito-ExtraBoldItalic",
    NunitoLightItalic: "Nunito-LightItalic",
    NunitoExtraLightItalic: "Nunito-ExtraLightItalic",
    NunitoMediumItalic: "Nunito-MediumItalic",
    NunitoSemiBoldItalic: "Nunito-SemiBoldItalic",


    Proxima_reg:"ProximaNova-Regular",
    Proxima_thin:"Proxima Nova Thin",
    Proxmia_semibold:"Proxima Nova Semibold",
    Proxmia_light:"Proxima Nova ScOsf Light",
    manrope_bold:"Manrope-Bold",
    manrope_extrabold:"Manrope-ExtraBold",
    manrope_extralight:"Manrope-ExtraLight",
    manrope_light:"Manrope-Light",
    manrope_medium:"Manrope-Medium",
    manrope_regular:"Manrope-Regular",
    manrope_semibold:"Manrope-SemiBold",
    Default: "Default",
    Manrope: "Manrope",
    Nunito_Regular: "Nunito-Regular",
    manrope: "manrope",
  }