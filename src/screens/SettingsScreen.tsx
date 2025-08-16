import React, { useContext, useState } from "react";
import { View, Text, StyleSheet, Switch, Animated, Easing, ScrollView } from "react-native";
import { COLORS, FONTS, SIZES } from "../constants/theme";
import { useNavigation } from "@react-navigation/native";

// Dummy context for theme, replace with your actual context
const ThemeContext = React.createContext({
  isDark: false,
  toggleTheme: () => {},
});

const SettingsScreen = () => {
  const navigation = useNavigation();
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const [animValue] = useState(new Animated.Value(isDark ? 1 : 0));

  const handleThemeSwitch = () => {
    Animated.timing(animValue, {
      toValue: isDark ? 0 : 1,
      duration: 400,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start(() => toggleTheme());
  };

  const bgColor = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.background, COLORS.backgroundSecondary],
  });

  return (
    <Animated.View style={[styles.container, { backgroundColor: bgColor }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.title}>Settings</Text>
        {/* Theme Switcher */}
        <View style={styles.row}>
          <Text style={styles.label}>Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={handleThemeSwitch}
            thumbColor={isDark ? COLORS.secondary : COLORS.primary}
            trackColor={{ false: COLORS.backgroundSecondary, true: COLORS.secondaryDark }}
          />
        </View>
        {/* Add more settings options here */}
        <View style={styles.row}>
          <Text style={styles.label}>Notifications</Text>
          <Switch value={true} disabled />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Data Sync</Text>
          <Switch value={true} disabled />
        </View>
        {/* ...other app management features... */}
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: FONTS.bold,
    marginBottom: 30,
    color: COLORS.textPrimary,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.backgroundSecondary,
  },
  label: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
});

export default SettingsScreen;
