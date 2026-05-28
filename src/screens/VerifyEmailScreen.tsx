import React, { useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { sendEmailVerification } from "firebase/auth";
import { useAuth } from "../context/AuthContext";
import { auth } from "../config/firebase";

export default function VerifyEmailScreen() {
  const { user, logout, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

const handleResendEmail = async () => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    setMessage("No authenticated user found.");
    return;
  }

  try {
    setLoading(true);
    setMessage("");
    await sendEmailVerification(currentUser);
    setMessage("Verification email sent again. Check spam or junk too.");
  } catch (error: any) {
    console.log("Resend verification error:", error);

    switch (error?.code) {
      case "auth/too-many-requests":
        setMessage("Too many resend attempts. Please wait a bit before trying again.");
        break;
      default:
        setMessage("Failed to send verification email.");
    }
  } finally {
    setLoading(false);
  }
};

const handleCheckVerification = async () => {
  try {
    setLoading(true);
    setMessage("");

    const updatedUser = await refreshUser();

    if (updatedUser?.emailVerified) {
      setMessage("Email verified successfully.");
    } else {
      setMessage("Your email is not verified yet. Please check your inbox and try again.");
    }
  } catch (error) {
    setMessage("Failed to refresh verification status.");
  } finally {
    setLoading(false);
  }
};



  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#0d0d0d" }}>
      <Text style={{ color: "#fff", fontSize: 26, fontWeight: "800", marginBottom: 16 }}>
        Verify Your Email
      </Text>

      <Text style={{ color: "#aaa", fontSize: 14, marginBottom: 24 }}>
        We sent a verification link to your email. Please open it, then come back and press check.
      </Text>

      {message ? (
        <Text style={{ color: "#00ffb4", marginBottom: 16 }}>
          {message}
        </Text>
      ) : null}

      <TouchableOpacity
        onPress={handleResendEmail}
        style={{
          backgroundColor: "#00ffb4",
          paddingVertical: 14,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Text style={{ color: "#000", fontWeight: "700" }}>
          Resend Email
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleCheckVerification}
        style={{
          backgroundColor: "#1f1f1f",
          paddingVertical: 14,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>
          I Verified, Check Again
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={logout} style={{ alignItems: "center", marginTop: 8 }}>
        <Text style={{ color: "#ff6b6b" }}>Logout</Text>
      </TouchableOpacity>

      {loading ? <ActivityIndicator size="small" color="#00ffb4" style={{ marginTop: 16 }} /> : null}
    </View>
  );
}
