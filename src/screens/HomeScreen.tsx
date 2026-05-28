import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import React from "react";
import ExCard from "../components/ExCard";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import styles from "../styles/styles";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { doc, getDoc, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";
import { getTodayPlan } from "../utils/workoutPlan"

const HomeScreen = () => {
  const [bmr, setBmr] = useState<number | null>(null);
  const navigation = useNavigation<any>();
    const todayPlan = getTodayPlan("Intermediate")

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const unsub = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
      if (docSnap.exists()) {
        setBmr(docSnap.data().bmr);
      }
    });

    return () => unsub(); // مهم عشان leak
  }, []);

  return (
    <LinearGradient
      colors={["#0d0d0d", "#1a1a1a", "#0d0d0d"]}
      style={styles.container}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <View style={styles.headerSection}>
        <Text style={{ color: "#666", letterSpacing: 2, fontSize: 12 }}>
          GOOD MORNING ,
        </Text>
        <Text
          style={{
            color: "#fff",
            fontSize: 25,
            fontWeight: "800",
            marginBottom: 20,
          }}
        >
          START YOUR TRAINING DAY!
        </Text>
        {/* BMR Card */}
        <LinearGradient
          colors={["#003d2e", "#001a14"]}
          style={{
            borderRadius: 20,
            padding: 20,
            marginBottom: 20,
          }}
        >
          <Text style={{ color: "#00ffb4", fontSize: 12, marginBottom: 6 }}>
            YOUR DAILY CALORIES
          </Text>
          {!bmr && (
            <TouchableOpacity
              onPress={() => navigation.navigate("ProfileSetupScreen")}
            >
              <Text style={{ color: "#888" }}>Add your info →</Text>
            </TouchableOpacity>
          )}
          <Text
            style={{
              color: "#00ffb4",
              fontSize: 40,
              fontWeight: "800",
            }}
          >
            {bmr ? Math.round(bmr) : "--"}

            <Text style={{ fontSize: 14 }}> kcal / day</Text>
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("ProfileSetupScreen")}
          >
            <Text style={{ color: "#888", marginTop: 10 }}>
              Based on your profile ·{" "}
              <Text style={{ color: "#00ffb4" }}>Update info</Text>
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Calculate Card */}
        {bmr === null ? (
          <TouchableOpacity
            onPress={() => navigation.navigate("ProfileSetupScreen")}
            style={{
              borderWidth: 1,
              borderColor: "#222",
              borderRadius: 20,
              padding: 18,
              marginBottom: 20,
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "700", marginBottom: 4 }}>
              ⚡ Calculate your calories
            </Text>
            <Text style={{ color: "#666" }}>Add your info to get started</Text>
          </TouchableOpacity>
        ) : null}
   {/* Today's Plan Card */}
        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: todayPlan.color + "40",
            borderRadius: 16,
            padding: 18,
            marginBottom: 20,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#111",
          }}
          onPress={() => {
            if (todayPlan.muscles.length === 0) return
            navigation.navigate("ExerciseScreen", { muscle: todayPlan.muscles[0] })
          }}
        >
          <View>
            <Text style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 6 }}>
              TODAY'S PLAN
            </Text>
            <Text style={{ fontSize: 20, fontWeight: "800", color: "#fff", marginBottom: 4 }}>
              {todayPlan.emoji}  {todayPlan.name}
            </Text>
            <Text style={{ fontSize: 12, color: "#555" }}>
              {todayPlan.muscles.length > 0
                ? todayPlan.muscles.join(" · ")
                : "Take a rest today 😴"}
            </Text>
          </View>

          {todayPlan.muscles.length > 0 && (
            <View style={{
              backgroundColor: todayPlan.color,
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 10,
            }}>
              <Text style={{ fontSize: 13, fontWeight: "700", color: "#000" }}>
                Start ▶
              </Text>
            </View>
          )}
        </TouchableOpacity>   

        <Text style={styles.subtitle}>CHOOSE A MUSCLE GROUP</Text>
      </View>

      <ExCard />
    </LinearGradient>
  );
};

export default HomeScreen;
