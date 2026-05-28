import { ActivityIndicator, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import HomeScreen from "./src/screens/HomeScreen";
import * as Font from "expo-font";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import ExerciseScreen from "./src/screens/ExerciseScreen";
import { seedData } from "./src/scripts/seedData";
import TimerScreen from "./src/screens/TimerScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import LoginScreen from "./src/screens/LoginScreen";
import ExerciseDetailScreen from "./src/screens/ExerciseDetailScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import VerifyEmailScreen from "./src/screens/VerifyEmailScreen";
import ForgotPasswordScreen from "./src/screens/ForgotPasswordScreen";
import Svg, { Path, Circle, Polyline, Rect } from "react-native-svg";
import { View } from "react-native";
import ProfileSetupScreen from "./src/screens/ProfileSetupScreen";
import Toast from "react-native-toast-message";

const queryClient = new QueryClient();
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Tab icons
function TabIcon({ type, color }: { type: string; color: string }) {
  const s = { width: 22, height: 22 };
  if (type === "train")
    return (
      <Svg {...s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <Rect x="3" y="3" width="7" height="7" rx="1" />
        <Rect x="14" y="3" width="7" height="7" rx="1" />
        <Rect x="3" y="14" width="7" height="7" rx="1" />
        <Rect x="14" y="14" width="7" height="7" rx="1" />
      </Svg>
    );
  if (type === "history")
    return (
      <Svg {...s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <Polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </Svg>
    );
  if (type === "profile")
    return (
      <Svg {...s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <Path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <Circle cx="12" cy="7" r="4" />
      </Svg>
    );
  return <View />;
}

// Train tab: Home → Exercises → ExerciseDetail → Timer
function TrainStack() {
  return (
    <Stack.Navigator  screenOptions={{ headerShown: false , animation:"slide_from_right",contentStyle: { backgroundColor: '#0d0d0d' }}}> 
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="ProfileSetupScreen" component={ProfileSetupScreen} />
      <Stack.Screen name="ExerciseScreen" component={ExerciseScreen} />
      <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
      <Stack.Screen name="Timer" component={TimerScreen}  options={{animation: "slide_from_bottom"}}/>
    </Stack.Navigator>
  );
}

// Main tabs (only shown when user is logged in + verified)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0d0d0d",
          borderTopColor: "#1a1a1a",
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: "#00ffb4",
        tabBarInactiveTintColor: "#444",
        tabBarLabelStyle: {
          fontSize: 10,
          textTransform: "uppercase",
          letterSpacing: 1,
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="Train"
        component={TrainStack}
        options={{ tabBarIcon: ({ color }) => <TabIcon type="train" color={color} /> }}
      />
     
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: ({ color }) => <TabIcon type="profile" color={color} /> }}
      />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  const { user, isLoading } = useAuth();
 
  useEffect(() => {
    
    seedData();
  }, []);

  if (isLoading) {
    return <ActivityIndicator size="large" color="#00ffb4" />;
  }

  return (
    <NavigationContainer>
      {!user ? (
        // Not logged in
        <Stack.Navigator
          screenOptions={{ headerShown: false }}
          initialRouteName="Register"
        >
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        </Stack.Navigator>
      ) : !user.emailVerified ? (
        // Logged in but email not verified
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="VerifyEmail" component={VerifyEmailScreen} />
        </Stack.Navigator>
      ) : (
        // Logged in + verified → show tabs
        <MainTabs />
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({});