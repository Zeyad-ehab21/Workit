import { useState } from "react";
import { Text, TextInput, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";

export default function ForgotPasswordScreen() {
  const navigation = useNavigation<any>();
  const { forgotPassword } = useAuth();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleResetPassword = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError("Enter your email");
      setSuccessMessage("");
      return;
    }

    try {
      setError("");
      setSuccessMessage("");
      await forgotPassword(cleanEmail);
      setSuccessMessage("Password reset email sent. Check inbox or spam.");
    } catch (e: any) {
      switch (e.code) {
        case "auth/invalid-email":
          setError("Invalid email");
          break;
        case "auth/user-not-found":
          setError("Email not found");
          break;
        case "auth/too-many-requests":
          setError("Too many attempts. Please try again later.");
          break;
        default:
          setError("Something went wrong. Try again.");
      }
      setSuccessMessage("");
    }
  };

  return (
    <LinearGradient
      colors={["#0d0d0d", "#1a1a1a", "#0d0d0d"]}
      style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}
    >
      <Text style={{ fontSize: 28, color: "#fff", fontWeight: "800", marginBottom: 16 }}>
        Forgot Password
      </Text>

      <Text style={{ color: "#777", fontSize: 14, textAlign: "center", marginBottom: 20 }}>
        Enter your email and we will send you a reset link.
      </Text>

      <TextInput
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setError("");
          setSuccessMessage("");
        }}
        placeholder="Email"
        placeholderTextColor="#555"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        style={{
          backgroundColor: "#1a1a1a",
          color: "#fff",
          padding: 14,
          borderRadius: 10,
          width: "100%",
          marginBottom: 12,
        }}
      />

      {error ? (
        <Text style={{ color: "#ff6b6b", fontSize: 12, alignSelf: "flex-start", marginBottom: 12 }}>
          {error}
        </Text>
      ) : null}

      {successMessage ? (
        <Text style={{ color: "#00ffb4", fontSize: 12, alignSelf: "flex-start", marginBottom: 12 }}>
          {successMessage}
        </Text>
      ) : null}

      <TouchableOpacity
        onPress={handleResetPassword}
        style={{
          backgroundColor: "#00ffb4",
          borderRadius: 12,
          paddingVertical: 14,
          width: "100%",
          alignItems: "center",
          marginTop: 8,
        }}
      >
        <Text style={{ color: "#000", fontWeight: "800", fontSize: 16 }}>
          Send Reset Link
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 16 }}>
        <Text style={{ color: "#00ffb4", fontSize: 13, fontWeight: "700" }}>
          Back to Login
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}
