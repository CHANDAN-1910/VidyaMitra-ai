import React from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import LoginScreen from "./src/screens/LoginScreen";
import HomeScreen from "./src/screens/HomeScreen";
import TutorScreen from "./src/screens/TutorScreen";
import SyllabusScreen from "./src/screens/SyllabusScreen";
import ExamScreen from "./src/screens/ExamScreen";
import OfflineScreen from "./src/screens/OfflineScreen";

// Create Stack Navigator
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: true,
          animation: "slide_from_right"
        }}
      >

        {/* 🔐 AUTH SCREEN */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: "Login - VidyaMitra AI" }}
        />

        {/* 🏠 HOME DASHBOARD */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Dashboard" }}
        />

        {/* 🤖 AI TUTOR */}
        <Stack.Screen
          name="Tutor"
          component={TutorScreen}
          options={{ title: "AI Tutor" }}
        />

        {/* 📚 SYLLABUS */}
        <Stack.Screen
          name="Syllabus"
          component={SyllabusScreen}
          options={{ title: "AP Syllabus" }}
        />

        {/* 🧠 EXAMS */}
        <Stack.Screen
          name="Exam"
          component={ExamScreen}
          options={{ title: "AI Exams" }}
        />

        {/* 📦 OFFLINE MODE */}
        <Stack.Screen
          name="Offline"
          component={OfflineScreen}
          options={{ title: "Offline Learning" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}