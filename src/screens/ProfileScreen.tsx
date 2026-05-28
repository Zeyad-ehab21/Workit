import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { collection, query, where, getDocs, deleteDoc } from "firebase/firestore";
import { signOut, sendPasswordResetEmail } from "firebase/auth";
import { auth, db } from "../config/firebase";
import { useAuth } from "../context/AuthContext";
import { useFocusEffect } from "@react-navigation/native";
import { scheduleDailyReminder, cancelDailyReminder } from '../utils/notifications'
import style from "../styles/styles";
import DateTimePicker from '@react-native-community/datetimepicker'

type Stats = {
  totalWorkouts: number;
  totalSets: number;
  streak: number;
};

export default function ProfileScreen() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({ totalWorkouts: 0, totalSets: 0, streak: 0 });
  const [loading, setLoading] = useState(true);
  const [remindersOn, setRemindersOn] = useState(false)
const [reminderTime, setReminderTime] = useState(new Date())
const [showPicker, setShowPicker] = useState(false)  
const initials = useMemo(() => user?.email?.slice(0, 2).toUpperCase() ?? "??", [user?.email]);
  const displayName = useMemo(() => user?.displayName ?? user?.email?.split("@")[0] ?? "User", [user?.displayName, user?.email])  ;


const handleToggleReminder = async () => {
  if (remindersOn) {
    await cancelDailyReminder()
    setRemindersOn(false)
  } else {
    setShowPicker(true)
  }
}

const handleTimeChange = async (event: any, selectedDate?: Date) => {
  setShowPicker(false) // قفل الساعة
  if (event.type === 'dismissed' || !selectedDate) return // لو ضغط cancel

  setReminderTime(selectedDate) // احفظ الوقت اللي اختاره

  const hour = selectedDate.getHours()   // استخرج الساعة  مثلاً 19
  const minute = selectedDate.getMinutes() // استخرج الدقيقة مثلاً 30

  const success = await scheduleDailyReminder(hour, minute) // اعمل التذكير
  if (success) {
    setRemindersOn(true) // خلي الـ toggle شغال
    Alert.alert('Done ✅', `It will remind you everyday at ${hour}:${minute}`)
  }
}


  // Fetch stats from Firestore
useFocusEffect(
  useCallback(() => {
    if (!user) return;
    const fetchStats = async () => {
      try {
        const q = query(
          collection(db, "workouts"),
          where("userId", "==", user.uid)
        );
        const snapshot = await getDocs(q);
        const workouts = snapshot.docs.map((doc) => doc.data());

        const totalWorkouts = workouts.length; // ← add this

        const totalSets = workouts.reduce((sum, w) => sum + (w.sets ?? 0), 0);

        const uniqueDates = new Set(workouts.map((w) => w.date));
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < 365; i++) {
          const d = new Date(today);
          d.setDate(today.getDate() - i);
          const dateStr = d.toISOString().split("T")[0];
          if (uniqueDates.has(dateStr)) streak++;
          else break;
        }

        setStats({ totalWorkouts, totalSets, streak });
      } catch (e) {
        console.error("Failed to fetch stats:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user])
);
const handleResetStats = () => {
  Alert.alert(
    "Reset stats",
    "This will delete all your workout history. Are you sure?",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reset",
        style: "destructive",
        onPress: async () => {
          try {
            const q = query(
              collection(db, "workouts"),
              where("userId", "==", user!.uid)
            );
            const snapshot = await getDocs(q);
            const deletes = snapshot.docs.map((doc) =>
              deleteDoc(doc.ref)
            );
            await Promise.all(deletes);
            setStats({ totalWorkouts: 0, totalSets: 0, streak: 0 });
          } catch (e) {
            console.error("Failed to reset stats:", e);
          }
        },
      },
    ]
  );
};

  const handleLogout = () => {
    Alert.alert("Log out", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: () => signOut(auth) },
    ]);
  };

  const handleChangePassword = () => {
    if (!user?.email) return;
    Alert.alert(
      "Change password",
      `A reset link will be sent to ${user.email}`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Send",
          onPress: async () => {
            await sendPasswordResetEmail(auth, user.email!);
            Alert.alert("Sent!", "Check your email for the reset link.");
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        {user?.emailVerified && (
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>verified</Text>
          </View>
        )}
      </View>

      {/* Stats */}
      {loading ? (
        <ActivityIndicator color="#00ffb4" style={{ marginVertical: 20 }} />
      ) : (
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{stats.totalWorkouts}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{stats.totalSets}</Text>
            <Text style={styles.statLabel}>Sets</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{stats.streak}</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
        </View>
      )}
      <TouchableOpacity style={style.resetBtn} onPress={handleResetStats}>
  <Text style={style.resetText}>Reset all stats</Text>
</TouchableOpacity>

      {/* Account section */}
      <Text style={styles.sectionLabel}>Account</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Display name</Text>
          <Text style={styles.rowValue}>{displayName}</Text>
        </View>
        <View style={[styles.row, styles.rowBorder]}>
          <Text style={styles.rowLabel}>Email</Text>
          <Text style={styles.rowValue} numberOfLines={1}>{user?.email}</Text>
        </View>
        <TouchableOpacity style={[styles.row, styles.rowBorder]} onPress={handleChangePassword}>
          <Text style={styles.rowLabel}>Change password</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Preferences section */}
      <Text style={styles.sectionLabel}>Preferences</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Rest timer duration</Text>
          <Text style={styles.rowValue}>15 sec</Text>
        </View>
       {/* الـ Row اللي بيضغط عليه */}
<TouchableOpacity
  style={style.reminderRow}
  onPress={handleToggleReminder}
>
  <Text style={style.reminderLabel}>Workout reminders</Text>
  <Text style={[
    style.reminderValue,
    { color: remindersOn ? '#00ffb4' : '#555' }
  ]}>
    {remindersOn
      ? reminderTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : 'Off'
    }
  </Text>
</TouchableOpacity>

{showPicker && (
  <DateTimePicker
    value={reminderTime}
    mode="time"
    is24Hour={false}
    display="default"
    onChange={handleTimeChange}
  />
)}
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
  },
  content: {
    paddingBottom: 40,
  },

  // Avatar
  avatarContainer: {
    alignItems: "center",
    paddingTop: 32,
    paddingBottom: 20,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#0a1a12",
    borderWidth: 2,
    borderColor: "#00ffb430",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  initials: {
    fontSize: 24,
    fontWeight: "700",
    color: "#00ffb4",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  email: {
    fontSize: 13,
    color: "#555",
    marginBottom: 8,
  },
  verifiedBadge: {
    backgroundColor: "#0a1a12",
    borderWidth: 1,
    borderColor: "#00ffb430",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  verifiedText: {
    fontSize: 11,
    color: "#00ffb4",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  // Stats
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#1e1e1e",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  statNum: {
    fontSize: 22,
    fontWeight: "700",
    color: "#00ffb4",
  },
  statLabel: {
    fontSize: 10,
    color: "#555",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginTop: 2,
  },

  // Section label
  sectionLabel: {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 2,
    color: "#444",
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,
  },

  // Card + rows
  card: {
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#1e1e1e",
    borderRadius: 16,
    marginHorizontal: 16,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowBorder: {
    borderTopWidth: 1,
    borderTopColor: "#1a1a1a",
  },
  rowLabel: {
    fontSize: 14,
    color: "#ccc",
  },
  rowValue: {
    fontSize: 13,
    color: "#555",
    maxWidth: "55%",
    textAlign: "right",
  },
  chevron: {
    fontSize: 20,
    color: "#444",
    lineHeight: 22,
  },

  // Logout
  logoutBtn: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: "#1a0a0a",
    borderWidth: 1,
    borderColor: "#ff6b6b30",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ff6b6b",
  },
});