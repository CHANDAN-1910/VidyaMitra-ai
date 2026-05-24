import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import API from "../services/api";

import {
  saveToken
} from "../utils/storage";

export default function LoginScreen({
  navigation
}) {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // =========================
  // HANDLE LOGIN
  // =========================
  const handleLogin = async () => {

    // VALIDATION
    if (!email || !password) {

      Alert.alert(
        "Validation Error",
        "Please enter email and password"
      );

      return;
    }

    try {

      setLoading(true);

      // API REQUEST
      const response =
        await API.post(
          "/auth/login",
          {
            email,
            password
          }
        );

      // TOKEN FROM BACKEND
      const token =
        response.data.token;

      // SAVE JWT TOKEN
      await saveToken(token);

      // SUCCESS ALERT
      Alert.alert(
        "Success",
        "Login Successful"
      );

      // NAVIGATE TO MAIN SCREEN
      navigation.navigate("Tutor");

    } catch (error) {

      console.log(
        "LOGIN ERROR:",
        error?.response?.data ||
        error.message
      );

      Alert.alert(
        "Login Failed",
        error?.response?.data?.message ||
        "Invalid email or password"
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <View style={styles.container}>

      {/* TITLE */}
      <Text style={styles.title}>
        VidyaMitra AI
      </Text>

      {/* SUBTITLE */}
      <Text style={styles.subtitle}>
        Login to continue
      </Text>

      {/* EMAIL INPUT */}
      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        placeholderTextColor="#94A3B8"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {/* PASSWORD INPUT */}
      <TextInput
        style={styles.input}
        placeholder="Enter Password"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* LOGIN BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >

        {
          loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              Login
            </Text>
          )
        }

      </TouchableOpacity>

      {/* REGISTER */}
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("Register")
        }
      >

        <Text style={styles.registerText}>
          Don't have an account?
          {" "}Register
        </Text>

      </TouchableOpacity>

    </View>
  );
}

// =========================
// STYLES
// =========================
const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#0F172A"
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 10,
    textAlign: "center"
  },

  subtitle: {
    fontSize: 16,
    color: "#CBD5E1",
    marginBottom: 30,
    textAlign: "center"
  },

  input: {
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#334155"
  },

  button: {
    backgroundColor: "#7C3AED",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold"
  },

  registerText: {
    color: "#38BDF8",
    marginTop: 22,
    textAlign: "center",
    fontSize: 15
  }

});