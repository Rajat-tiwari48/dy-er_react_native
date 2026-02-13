import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useDispatch } from "react-redux";
import { useRoute, useNavigation } from "@react-navigation/native";
import { NativeModules } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { GET_CONTACTS, GET_CONTACTS_SHORT } from "../../../Redux/Constants";
import Colors from "../../../Theme/Colors";

const { ContactsModule } = NativeModules;

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

const AddOrEditContactScreen = () => {
  const route: any = useRoute();
  const navigation: any = useNavigation();
  const dispatch = useDispatch();

  const mode: "create" | "edit" = route.params?.mode || "create";
  const existing = route.params?.contact || null;

  const [fullName, setFullName] = useState(
    existing ? `${existing.firstName || existing.name || ""} ${existing.lastName || ""}`.trim() : ""
  );
  const [primaryNumber, setPrimaryNumber] = useState(
    existing?.phoneNumber || existing?.defaultNumber || existing?.primaryPhoneNumber || ""
  );
  const [alt1, setAlt1] = useState("");
  const [alt2, setAlt2] = useState("");
  const [email, setEmail] = useState(existing?.emailId || "");
  const [company, setCompany] = useState(existing?.company || "");
  const [designation, setDesignation] = useState(existing?.designation || "");
  const [blood, setBlood] = useState(existing?.bloodGroup || "");
  const [loading, setLoading] = useState(false);

  const phoneArray = useMemo(() => {
    const arr = [] as string[];
    if (primaryNumber.trim()) arr.push(primaryNumber.trim());
    if (alt1.trim()) arr.push(alt1.trim());
    if (alt2.trim()) arr.push(alt2.trim());
    return arr;
  }, [primaryNumber, alt1, alt2]);

  const validate = () => {
    if (!fullName.trim()) {
      Alert.alert("Error", "Name is required");
      return false;
    }
    if (!primaryNumber.trim()) {
      Alert.alert("Error", "Primary phone number is required");
      return false;
    }
    if (phoneArray.length === 0) {
      Alert.alert("Error", "At least one phone number is required");
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!validate()) return;

    setLoading(true);

    const name = fullName.trim();
    const payload = {
      userId: existing?.userId || "",
      profile: existing?.profile || "",
      userStatus: existing?.userStatus || "",
      currentCity: existing?.currentCity || "",
      homeCity: existing?.homeCity || "",
      designation,
      company,
      emailId: email,
      upiId: existing?.upiId || "",
      bloodGroup: blood,
      userQr: existing?.userQr || "",
    };

    if (mode === "create") {
      ContactsModule.createContact(
        name,
        phoneArray,
        payload,
        (msg: string) => {
          // success
          dispatch({ type: GET_CONTACTS, data: { type: "RESET" } });
          dispatch({ type: GET_CONTACTS_SHORT });
          setLoading(false);
          navigation.goBack();
        },
        (err: string) => {
          setLoading(false);
          Alert.alert("Error creating contact", err || "Unknown error");
        }
      );
    } else {
      const contactId = existing?.recordID || existing?.auto_id || existing?.contactId;
      if (!contactId) {
        setLoading(false);
        Alert.alert("Error", "Contact ID missing for edit");
        return;
      }

      ContactsModule.updateContact(
        String(contactId),
        name,
        phoneArray,
        payload,
        (msg: string) => {
          dispatch({ type: GET_CONTACTS, data: { type: "RESET" } });
          dispatch({ type: GET_CONTACTS_SHORT });
          setLoading(false);
          navigation.goBack();
        },
        (err: string) => {
          setLoading(false);
          Alert.alert("Error updating contact", err || "Unknown error");
        }
      );
    }
  };

  const handleDelete = () => {
    if (!existing) return;
    const contactId = existing?.recordID || existing?.auto_id || existing?.contactId;
    if (!contactId) {
      Alert.alert("Error", "Contact ID missing for delete");
      return;
    }

    Alert.alert("Delete Contact", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setLoading(true);
          ContactsModule.deleteContact(
            String(contactId),
            (msg: string) => {
              dispatch({ type: GET_CONTACTS, data: { type: "RESET" } });
              dispatch({ type: GET_CONTACTS_SHORT });
              setLoading(false);
              navigation.goBack();
            },
            (err: string) => {
              setLoading(false);
              Alert.alert("Error deleting contact", err || "Unknown error");
            }
          );
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>
          {mode === "create" ? "Create Contact" : "Edit Contact"}
        </Text>

        {/* Full Name */}
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter full name"
        />

        {/* Primary Number */}
        <Text style={styles.label}>Primary Number</Text>
        <TextInput
          style={styles.input}
          value={primaryNumber}
          onChangeText={setPrimaryNumber}
          placeholder="Enter phone number"
          keyboardType="phone-pad"
        />

        {/* Alternate Numbers */}
        <Text style={styles.label}>Alternate Number 1</Text>
        <TextInput
          style={styles.input}
          value={alt1}
          onChangeText={setAlt1}
          placeholder="Optional"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Alternate Number 2</Text>
        <TextInput
          style={styles.input}
          value={alt2}
          onChangeText={setAlt2}
          placeholder="Optional"
          keyboardType="phone-pad"
        />

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Optional"
          keyboardType="email-address"
        />

        {/* Company */}
        <Text style={styles.label}>Company</Text>
        <TextInput
          style={styles.input}
          value={company}
          onChangeText={setCompany}
          placeholder="Optional"
        />

        {/* Designation */}
        <Text style={styles.label}>Designation</Text>
        <TextInput
          style={styles.input}
          value={designation}
          onChangeText={setDesignation}
          placeholder="Optional"
        />

        {/* Blood Group */}
        <Text style={styles.label}>Blood Group</Text>
        <View style={styles.chipRow}>
          {bloodGroups.map((bg) => (
            <TouchableOpacity
              key={bg}
              style={[
                styles.chip,
                blood === bg && styles.chipActive,
              ]}
              onPress={() => setBlood(bg)}
            >
              <Text
                style={[
                  styles.chipText,
                  blood === bg && styles.chipTextActive,
                ]}
              >
                {bg}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={Colors.hex_fff} />
          ) : (
            <Text style={styles.saveButtonText}>
              {mode === "create" ? "Save Contact" : "Update Contact"}
            </Text>
          )}
        </TouchableOpacity>

        {/* Delete Button (only in edit mode) */}
        {mode === "edit" && (
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
            disabled={loading}
          >
            <Text style={styles.deleteButtonText}>Delete Contact</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

export default AddOrEditContactScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
  },
  scroll: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
  },
  title: {
    fontSize: hp(3),
    fontWeight: "700",
    marginBottom: hp(2),
    color: Colors.hex_222,
  },
  label: {
    fontSize: hp(1.8),
    marginTop: hp(1.2),
    marginBottom: 4,
    color: Colors.hex_555,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.hex_ddd,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: hp(1.8),
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 4,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.hex_ccc,
    marginRight: 6,
    marginBottom: 6,
  },
  chipActive: {
    backgroundColor: Colors.hex_222,
    borderColor: Colors.hex_222,
  },
  chipText: {
    fontSize: hp(1.6),
    color: Colors.hex_555,
  },
  chipTextActive: {
    color: Colors.hex_fff,
  },
  saveButton: {
    marginTop: hp(3),
    backgroundColor: Colors.hex_111,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  saveButtonText: {
    color: Colors.hex_fff,
    fontSize: hp(2),
    fontWeight: "600",
  },
  deleteButton: {
    marginTop: hp(1.5),
    borderWidth: 1,
    borderColor: Colors.hex_e53935,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },
  deleteButtonText: {
    color: Colors.hex_e53935,
    fontSize: hp(1.9),
    fontWeight: "500",
  },
});
