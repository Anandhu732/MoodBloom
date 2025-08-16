import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Image,
  Alert,
} from "react-native";
import { useNavigation, CommonActions } from '@react-navigation/native';
import { userService, supabase } from "../services/supabase";
import { useAppState } from "../hooks/useAppState";
import { CustomButton } from "../components/CustomButton";
// Make sure to install: npm install @react-native-picker/picker
import { Picker } from "@react-native-picker/picker";
import { COLORS, SIZES, FONTS, SHADOWS } from "../constants/theme";
import { Gender, RelationshipStatus } from "../types";

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { state, setUser } = useAppState();
  const user = state.user;

  const [profile, setProfile] = useState({
    name: "",
    gender: undefined as Gender | undefined,
    relationshipStatus: undefined as RelationshipStatus | undefined,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    (async () => {
      // First try to get fresh data from Supabase
      const freshData = await userService.getUser(user.id);
      if (freshData) {
        setProfile({
          name: freshData.name || "",
          gender: freshData.gender || undefined,
          relationshipStatus: freshData.relationshipStatus || undefined,
        });
        // Update the app state with fresh data
        setUser(freshData);
      } else {
        // Fallback to existing user data
        setProfile({
          name: user.name || "",
          gender: user.gender || undefined,
          relationshipStatus: (user as any).relationshipStatus || undefined,
        });
      }
      setLoading(false);
    })();
  }, [user, setUser]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);

    try {
      const updated = await userService.updateUser(user.id, {
        name: profile.name,
        gender: profile.gender || undefined,
        relationshipStatus: profile.relationshipStatus || undefined,
      });

      if (updated) {
        setUser(updated);
        Alert.alert('Success', 'Profile updated successfully!');
      } else {
        // Update local storage as fallback
        const updatedUser = {
          ...user,
          name: profile.name,
          gender: (profile.gender as Gender) || user.gender,
          relationshipStatus: profile.relationshipStatus || user.relationshipStatus,
          updatedAt: new Date().toISOString(),
        };
        setUser(updatedUser);
        Alert.alert('Success', 'Profile updated locally!');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }

    setSaving(false);
  };

  // Always call hooks at the top level
  useEffect(() => {
    if (!user) {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Welcome' as never }],
        })
      );
    }
  }, [user, navigation]);

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.cardContent}>
          Please log in to see your profile.
        </Text>
      </View>
    );
  }
  // Logout handler
  const handleLogout = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) {
      Alert.alert('Logout Failed', error.message);
      return;
    }
    setUser(null);
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Welcome' as never }],
      })
    );
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 60 }}
    >
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Image
            source={{
              uri:
                (user as any).avatar_url ||
                "https://ui-avatars.com/api/?background=E75480&color=fff&name=" + profile.name,
            }}
            style={styles.avatar}
          />
        </View>
        <Text style={styles.userName}>
          {profile.name || "Your Name"}
        </Text>
  <Text style={styles.userEmail}>{(user as any).email}</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Personal Info</Text>

        {/* Name Input */}
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#999"
          value={profile.name}
          onChangeText={(name) => setProfile({ ...profile, name })}
        />

        {/* Gender Picker */}
        <Text style={styles.label}>Gender</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={profile.gender}
            onValueChange={(gender: Gender | undefined) => setProfile({ ...profile, gender })}
            style={styles.picker}
          >
            <Picker.Item label="Select Gender" value={undefined} />
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
          </Picker>
        </View>

        {/* Relationship Status Picker */}
        <Text style={styles.label}>Relationship Status</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={profile.relationshipStatus}
            onValueChange={(relationshipStatus: RelationshipStatus | undefined) =>
              setProfile({ ...profile, relationshipStatus })
            }
            style={styles.picker}
          >
            <Picker.Item label="Select Status" value={undefined} />
            <Picker.Item label="Single" value="single" />
            <Picker.Item label="Committed" value="committed" />
          </Picker>
        </View>

        {/* Save Button */}
        <CustomButton
          title={saving ? "Saving..." : "Save Changes"}
          onPress={handleSave}
          disabled={saving}
          size="large"
          variant="primary"
          style={{ marginTop: 20 }}
        />

        {/* Settings Button */}
        <CustomButton
          title="Settings"
          onPress={() => navigation.navigate('Settings' as never)}
          variant="secondary"
          style={{ marginTop: 10, backgroundColor: COLORS.secondaryDark }}
        />

        {/* Logout Button */}
        <CustomButton
          title="Logout"
          onPress={handleLogout}
          variant="secondary"
          style={{ marginTop: 10, backgroundColor: COLORS.error }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: "hidden",
    marginBottom: 12,
    borderWidth: 3,
    borderColor: COLORS.primary,
    ...SHADOWS.medium,
  },
  avatar: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  userName: {
    fontSize: 22,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
  },
  userEmail: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginVertical: 12,
    ...SHADOWS.medium,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#FFF8FB",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
    fontFamily: FONTS.regular,
    borderColor: COLORS.primary,
    borderWidth: 1,
    color: COLORS.textPrimary,
  },
  pickerContainer: {
    backgroundColor: "#FFF8FB",
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  picker: {
    height: 50,
    color: COLORS.textPrimary,
  },
  cardContent: {
    fontSize: 16,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});

export default ProfileScreen;
