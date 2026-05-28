import { useNavigation, useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useState, useEffect } from "react";
import { addDoc, collection } from "firebase/firestore";
import { auth, db } from "../config/firebase";
import { WebView } from "react-native-webview";

export default function TimerScreen() {
 const route = useRoute<any>();
const navigation = useNavigation<any>();
const { exercise: exerciseList, index } = route.params || {};
const isLastExercise = index >= exerciseList.length - 1;

  const [seconds, setSeconds] = useState(30);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [currentSet, setCurrentSet] = useState(0);
  const [weight, setWeight] = useState("");
  const [completedSets, setCompletedSets] = useState(0);

  // Fix 1: track completed sets separately

if (!exerciseList || !Array.isArray(exerciseList)) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ color: "#fff" }}>No exercises found</Text>
    </View>
  );
}

const currentExercise = exerciseList?.[index];

if (!currentExercise) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ color: "#fff" }}>Invalid exercise index</Text>
    </View>
  );
}
  const saveWorkout = async (setsCount: number) => {
    await addDoc(collection(db, "workouts"), {
      userId: auth.currentUser?.uid,
      name: currentExercise.name,
      muscle: currentExercise.muscle,
      sets: setsCount,
      reps: currentExercise.reps,
      weight: weight ? Number(weight) : 0,
      date: new Date().toISOString().split("T")[0],
    });
  };

  const handleSetDone = async () => {
    const newCompletedSets = completedSets + 1;
    setCompletedSets(newCompletedSets);

    if (newCompletedSets >= currentExercise.sets) {
      await saveWorkout(newCompletedSets); // ← save with correct count
      setFinished(true);
    } else {
      setCurrentSet((prev) => prev + 1);
      setSeconds(30);
    }
  };

  // ─── شاشة النهاية ─────────────────────────────
  if (finished) {
    return (
      <LinearGradient
        colors={["#0d0d0d", "#1a1a1a", "#0d0d0d"]}
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <Text style={{ fontSize: 72 }}>🎉</Text>
        <Text
          style={{
            fontSize: 28,
            color: "#fff",
            fontWeight: "800",
            marginTop: 16,
          }}
        >
          Workout Done!
        </Text>
        <Text style={{ fontSize: 14, color: "#555", marginTop: 8 }}>
          {currentExercise.name} ✅
        </Text>
        {isLastExercise ? (
          <TouchableOpacity
            style={{
              marginTop: 32,
              backgroundColor: "#00ffb4",
              borderRadius: 12,
              paddingVertical: 14,
              paddingHorizontal: 40,
            }}
            onPress={() => navigation.goBack()}
          >
            <Text style={{ color: "#000", fontWeight: "800", fontSize: 16 }}>
              Back to Exercises ▶
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={{
              marginTop: 32,
              backgroundColor: "#00ffb4",
              borderRadius: 12,
              paddingVertical: 14,
              paddingHorizontal: 40,
            }}
          onPress={() =>
  navigation.replace("Timer", { 
    exercise: exerciseList,  // ← نفس الاسم
    index: index + 1         // ← الـ index الجديد
  })
}
          >
            <Text style={{ color: "#000", fontWeight: "800", fontSize: 16 }}>
              Next Exercise ▶
            </Text>
          </TouchableOpacity>
        )}
      </LinearGradient>
    );
  }

  // ─── الشاشة الرئيسية ──────────────────────────
  return (
    <LinearGradient
      colors={["#0d0d0d", "#1a1a1a", "#0d0d0d"]}
      style={{ flex: 1, padding: 24 }}
    >
      {/* اسم التمرين */}
      <Text
        style={{
          fontSize: 22,
          color: "#fff",
          fontWeight: "800",
          textAlign: "center",
          marginTop: 60,
        }}
      >
        {currentExercise.emoji} {currentExercise.name}
      </Text>
      <Text
        style={{
          fontSize: 13,
          color: "#555",
          textAlign: "center",
          marginTop: 4,
        }}
      >
        {currentExercise.sets} sets · {currentExercise.reps} reps
      </Text>

      {/* ─── الفيديو ─── */}
      {currentExercise.imageUrl && (
        <Image
          source={{ uri: currentExercise.imageUrl }}
          style={{
            width: "100%",
            height: 200,
            borderRadius: 12,
            marginTop: 20,
            backgroundColor: "#1a1a1a",
          }}
          resizeMode="contain"
        />
      )}
      {/* ─── السيتات ─── */}
      <Text
        style={{
          color: "#555",
          fontSize: 13,
          textAlign: "center",
          marginTop: 20,
        }}
      >
        Set {currentSet + 1} of {currentExercise.sets}
      </Text>

      <View
        style={{
          flexDirection: "row",
          gap: 8,
          justifyContent: "center",
          marginTop: 10,
        }}
      >
        {Array.from({ length: currentExercise.sets }).map((_, i) => (
          <View
            key={i}
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: i < currentSet ? "#00ffb4" : "#222",
              borderWidth: 1,
              borderColor: i === currentSet ? "#00ffb4" : "#333",
            }}
          />
        ))}
      </View>

      {/* ─── العداد ─── */}
      <Text
        style={{
          fontSize: 64,
          color: "#00ffb4",
          fontWeight: "800",
          textAlign: "center",
          marginTop: 16,
        }}
      >
        {seconds}
      </Text>

      {/* ─── الأزرار ─── */}
      <View style={{ flexDirection: "row", gap: 12, marginTop: 20 }}>
        <TouchableOpacity
          onPress={() => setPaused((prev) => !prev)}
          style={{
            flex: 1,
            backgroundColor: "#1a1a1a",
            borderRadius: 12,
            borderWidth: 0.5,
            borderColor: "#333",
            paddingVertical: 14,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 14 }}>
            {paused ? "▶  Resume" : "⏸  Pause"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleSetDone}
          style={{
            flex: 1,
            backgroundColor: "#00ffb415",
            borderRadius: 12,
            borderWidth: 1,
            borderColor: "#00ffb4",
            paddingVertical: 14,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#00ffb4", fontWeight: "800", fontSize: 14 }}>
            ✅ Set Done
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}
