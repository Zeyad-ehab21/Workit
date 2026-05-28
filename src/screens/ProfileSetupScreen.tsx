import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../config/firebase";
import { useNavigation } from "@react-navigation/native";
import { calcBMR } from "../utils/calcBMR";
import { ActivityIndicator } from "react-native";
const ProfileSetupScreen = () => {
  const navigation = useNavigation<any>();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");

  const bmr = age && weight && height
    ? calcBMR({ age: Number(age), weight: Number(weight), height: Number(height), gender })
    : null;
const [loading, setLoading] = useState(false);
  const handleSave = async () => {
  if (!name || !age || !weight || !height) return;

  try {
    setLoading(true);

    await setDoc(doc(db, "users", auth.currentUser!.uid), {
      name,
      weight: Number(weight),
      height: Number(height),
      age: Number(age),
      gender,
      bmr
    });

    setLoading(false);

    Alert.alert("Success ✅", "Your Daily Calories calculated successfully");

    navigation.goBack();
  } catch (error) {
    setLoading(false);
    Alert.alert("Error ❌", "Something went wrong");
  }
};

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>←</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Your Profile</Text>
      <Text style={styles.sub}>We need your information to calculate your BMR</Text>
      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Your Name" placeholderTextColor="#333" />
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Age</Text>
          <TextInput style={styles.input} value={age} onChangeText={setAge} keyboardType="numeric" placeholder="Your Age" placeholderTextColor="#333" />
        </View>
        <View style={{ width: 10 }} />
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput style={styles.input} value={weight} onChangeText={setWeight} keyboardType="numeric" placeholder="Your Weight" placeholderTextColor="#333" />
        </View>
      </View>
      <Text style={styles.label}>Height (cm)</Text>
      <TextInput style={styles.input} value={height} onChangeText={setHeight} keyboardType="numeric" placeholder="Your Height" placeholderTextColor="#333" />
      <Text style={styles.label}>Gender</Text>
      <View style={styles.row}>
        <TouchableOpacity style={[styles.genderBtn, gender === "male" && styles.genderSelected]} onPress={() => setGender("male")}>
          <Text style={styles.genderIcon}>👨</Text>
          <Text style={[styles.genderLabel, gender === "male" && { color: "#00ffb4" }]}>Male</Text>
        </TouchableOpacity>
        <View style={{ width: 10 }} />
        <TouchableOpacity style={[styles.genderBtn, gender === "female" && styles.genderSelected]} onPress={() => setGender("female")}>
          <Text style={styles.genderIcon}>👩</Text>
          <Text style={[styles.genderLabel, gender === "female" && { color: "#00ffb4" }]}>Female</Text>
        </TouchableOpacity>
      </View>
        <View style={styles.bmrPreview}>
          <View>
            <Text style={styles.bmrLabel}>Daily Calories</Text>
            <Text style={styles.bmrNum}>{Math.round(bmr)}</Text>
            <Text style={styles.bmrSub}>kcal per day at rest</Text>
          </View>
          <Text style={{ fontSize: 36 }}>🔥</Text>
        </View>
    
     <TouchableOpacity
  style={[styles.saveBtn, loading && { opacity: 0.6 }]}
  onPress={handleSave}
  disabled={loading}
>
  {loading ? (
    <Text style={styles.saveBtnText}>Saving...</Text>
  ) : (
    <Text style={styles.saveBtnText}>Save Profile ✓</Text>
  )}
</TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d0d" },
  content: { padding: 20, paddingTop: 52, paddingBottom: 40 },
  back: { fontSize: 24, color: "#00ffb4", marginBottom: 20 },
  title: { fontSize: 32, fontWeight: "800", color: "#fff", marginBottom: 4 },
  sub: { fontSize: 13, color: "#555", marginBottom: 28, lineHeight: 20 },
  label: { fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#555", marginBottom: 8 },
  input: { backgroundColor: "#111", borderWidth: 1, borderColor: "#1e1e1e", borderRadius: 14, padding: 14, fontSize: 15, marginBottom: 16, color: "#fff" },
  row: { flexDirection: "row", marginBottom: 0 },
  genderBtn: { flex: 1, backgroundColor: "#111", borderWidth: 1, borderColor: "#1e1e1e", borderRadius: 14, padding: 14, alignItems: "center", marginBottom: 16 },
  genderSelected: { backgroundColor: "#0a1a12", borderColor: "#00ffb440" },
  genderIcon: { fontSize: 24, marginBottom: 4 },
  genderLabel: { fontSize: 12, color: "#555", textTransform: "uppercase", letterSpacing: 1 },
  bmrPreview: { backgroundColor: "#0a1a12", borderWidth: 1, borderColor: "#00ffb430", borderRadius: 16, padding: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  bmrLabel: { fontSize: 11, color: "#00ffb460", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 },
  bmrNum: { fontSize: 36, fontWeight: "800", color: "#00ffb4" },
  bmrSub: { fontSize: 11, color: "#444", marginTop: 4 },
  saveBtn: { backgroundColor: "#00ffb4", borderRadius: 14, padding: 16, alignItems: "center" },
  saveBtnText: { fontSize: 15, fontWeight: "700", color: "#000" },
});

export default ProfileSetupScreen;