// TabIcon.tsx
import React from "react";
import { View } from "react-native";
import ContactActive from "../../../../Assets/icn/contact.svg";
import ContactInactive from "../../../../Assets/icn/contact1.svg";
import HomeActive from "../../../../Assets/icn/home.svg";
import HomeInactive from "../../../../Assets/icn/home1.svg";
import HypesActive from "../../../../Assets/icn/MessageIcon.svg";
import HypesInactive from "../../../../Assets/icn/MessageIcon.svg";
import FollowupActive from "../../../../Assets/icn/followup.svg";
import FollowupInactive from "../../../../Assets/icn/followup1.svg";

type Props = {
  focused: boolean;
};

export const ContactIcon: React.FC<Props> = ({ focused }) => {
  return (
    <View>
      {focused ? <ContactActive width={24} height={24} /> : <ContactInactive width={24} height={24} />}
    </View>
  );
};


export const HomeIcon: React.FC<Props> = ({ focused }) => {
  return (
    <View>
      {focused ? <HomeActive width={24} height={24} /> : <HomeInactive width={24} height={24} />}
    </View>
  );
};

export const HypesIcon: React.FC<Props> = ({ focused }) => {
  return (
    <View>
      {focused ? <HypesActive width={24} height={24} /> : <HypesInactive width={24} height={24} />}
    </View>
  );
};

export const FollowIcon: React.FC<Props> = ({ focused }) => {
  return (
    <View>
      {focused ? <FollowupActive width={24} height={24} /> : <FollowupInactive width={24} height={24} />}
    </View>
  );
};
