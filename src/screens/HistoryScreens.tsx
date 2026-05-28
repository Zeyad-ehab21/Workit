import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "../config/firebase";
import { useAuth } from "../context/AuthContext";
import { useFocusEffect } from "@react-navigation/native";

type Workout = {
  id: string;
  name: string;
  muscle: string;
  sets: number;
  reps: number;
  weight: number;
  date: string;
};

type GroupedWorkout = {
  date: string;
  workouts: Workout[];
};

function groupByDate(workouts: Workout[]): GroupedWorkout[] {
  const map: Record<string, Workout[]> = {};
  workouts.forEach((w) => {
    if (!map[w.date]) map[w.date] = [];
    map[w.date].push(w);
  });
  return Object.keys(map)
    .sort((a, b) => (a > b ? -1 : 1))
    .map((date) => ({ date, workouts: map[date] }));
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

export default function HistoryScreen() {
  const { user } = useAuth();
  const [grouped, setGrouped] = useState<GroupedWorkout[]>([]);
  const [loading, setLoading] = useState(true);
  const [empty, setEmpty] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!user) return;
      const fetchHistory = async () => {
        setLoading(true);
        try {
          const q = query(
            collection(db, "workouts"),
            where("userId", "==", user.uid),
            orderBy("date", "desc")
          );
          const snapshot = await getDocs(q);
          const workouts: Workout[] = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<Workout, "id">),
          }));
          if (workouts.length === 0) {
            setEmpty(true);
          } else {
            setEmpty(false);
            setGrouped(groupByDate(workouts));
          }
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      };
      fetchHistory();
    }, [user])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#00ffb4" />
      </View>
    );
  }

  if (empty) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 48 }}>🏋️</Text>
        <Text style={styles.emptyTitle}>No workouts yet</Text>
        <Text style={styles.emptySubtitle}>
          Finish your first workout and it will show up here
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>History</Text>
      <FlatList
        data={grouped}
        keyExtractor={(item) => item.date}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={styles.dayGroup}>
            <View style={styles.dateRow}>
              <Text style={styles.dateText}>{formatDate(item.date)}</Text>
              <Text style={styles.volumeText}>
                {item.workouts
                  .reduce((sum, w) => sum + w.sets * w.reps * w.weight, 0)
                  .toLocaleString()}{" "}
                kg vol
              </Text>
            </View>
            {item.workouts.map((w) => (
              <View key={w.id} style={styles.workoutCard}>
                <View style={styles.cardTop}>
                  <Text style={styles.workoutName}>{w.name}</Text>
                  <View style={styles.muscleBadge}>
                    <Text style={styles.muscleText}>{w.muscle}</Text>
                  </View>
                </View>
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Text style={styles.statNum}>{w.sets}</Text>
                    <Text style={styles.statLabel}>Sets</Text>
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.statItem}>
                    <Text style={styles.statNum}>{w.reps}</Text>
                    <Text style={styles.statLabel}>Reps</Text>
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.statItem}>
                    <Text style={styles.statNum}>{w.weight} kg</Text>
                    <Text style={styles.statLabel}>Weight</Text>
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.statItem}>
                    <Text style={styles.statNum}>
                      {w.sets * w.reps * w.weight}
                    </Text>
                    <Text style={styles.statLabel}>Volume</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d0d" },
  center: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 13,
    color: "#555",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
  dayGroup: { marginBottom: 24 },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  dateText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#00ffb4",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  volumeText: { fontSize: 11, color: "#444" },
  workoutCard: {
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#1e1e1e",
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 14,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  workoutName: { fontSize: 15, fontWeight: "700", color: "#fff", flex: 1 },
  muscleBadge: {
    backgroundColor: "#0a1a12",
    borderWidth: 1,
    borderColor: "#00ffb430",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  muscleText: { fontSize: 11, color: "#00ffb4" },
  statsRow: { flexDirection: "row", alignItems: "center" },
  statItem: { flex: 1, alignItems: "center" },
  statNum: { fontSize: 15, fontWeight: "700", color: "#fff" },
  statLabel: {
    fontSize: 10,
    color: "#555",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 2,
  },
  divider: { width: 1, height: 28, backgroundColor: "#1e1e1e" },
});