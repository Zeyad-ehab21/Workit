import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useNavigation, useRoute } from "@react-navigation/native";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { db } from "../config/firebase";
import styles from "../styles/styles";
import { useQuery } from "@tanstack/react-query";
import { FlashList } from "@shopify/flash-list";
const ACCENT_COLORS = ["#00ffb4", "#00cfff", "#ff6b6b", "#ffd166", "#c084fc"];
const LEVEL_COLORS: Record<string, string> = {
  Beginner: "#00ffb4",
  Intermediate: "#00cfff",
  Advanced: "#ff6b6b",
};

type Exercise = {
  id: string;
  name: string;
  muscle: string;
  sets: number;
  reps: number;
  level: string;
  emoji?: string;
  description?: string;
};

// ════════════════════════════════
// SKELETON — بيظهر وهو بيلود
// ════════════════════════════════
const SkeletonCard = () => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <Animated.View style={[skeletonStyles.card, { opacity }]}>
      <View style={skeletonStyles.bar} />
      <View style={skeletonStyles.circle} />
      <View style={skeletonStyles.lines}>
        <View style={skeletonStyles.line1} />
        <View style={skeletonStyles.line2} />
      </View>
    </Animated.View>
  );
};

const ExerciseCard = React.memo(({
  item,
  accentColor,
  index,
  onStart,
}: {
  item: Exercise;
  accentColor: string;
  index: number;
  onStart: () => void;
}) => {
  const translateY = useRef(new Animated.Value(40)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const levelColor = LEVEL_COLORS[item.level] ?? "#888";

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 380,
        delay: Math.min(index * 50, 300), // 🔥 تعديل مهم
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 380,
        delay: Math.min(index * 50, 300),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      <TouchableOpacity
        style={cardStyles.card}
        activeOpacity={0.75}
        onPress={onStart}
      >
        <View
          style={[cardStyles.accentBar, { backgroundColor: accentColor }]}
        />

        <View
          style={[cardStyles.thumb, { backgroundColor: accentColor + "18" }]}
        >
          <Text style={cardStyles.emoji}>{item.emoji ?? "💪"}</Text>
        </View>

        <View style={cardStyles.info}>
          <Text style={cardStyles.name}>{item.name}</Text>

          <View style={cardStyles.metaRow}>
            <View style={cardStyles.metaChip}>
              <Text style={cardStyles.metaChipText}>{item.sets} sets</Text>
            </View>
            <View style={cardStyles.metaChip}>
              <Text style={cardStyles.metaChipText}>{item.reps} reps</Text>
            </View>
            <View
              style={[
                cardStyles.levelPill,
                { backgroundColor: levelColor + "20" },
              ]}
            >
              <Text style={[cardStyles.levelText, { color: levelColor }]}>
                {item.level?.substring(0, 3).toUpperCase()}
              </Text>
            </View>
          </View>

          {item.description ? (
            <Text style={cardStyles.desc} numberOfLines={1}>
              {item.description}
            </Text>
          ) : null}
        </View>

        <TouchableOpacity
          style={[cardStyles.playBtn, { backgroundColor: accentColor }]}
          onPress={onStart}
          activeOpacity={0.8}
        >
          <Text style={cardStyles.playIcon}>▶</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
});

const ExercisesScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { muscle } = route.params;

  const fetchExercises = async (muscle) => {
    const q = query(collection(db, "exercises"), where("muscle", "==", muscle));

    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  };
  
  
  
  const {
    data: exercises = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["exercises", muscle],
    queryFn: () => fetchExercises(muscle),

    staleTime: 1000 * 60 * 5, // 5 minutes cache 🔥
  });

  const renderContent = () => {
    if (error)
      return (
        <View style={styles.centerState}>
          <Text style={styles.stateEmoji}>⚠️</Text>
          <Text style={styles.stateText}>مش قادر يجيب البيانات</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => refetch()}>
            <Text style={styles.retryText}>حاول تاني</Text>
          </TouchableOpacity>
        </View>
      );

    if (!isLoading && exercises.length === 0)
      return (
        <View style={localStyles.centerState}>
          <Text style={localStyles.stateEmoji}>🏋️</Text>
          <Text style={localStyles.stateText}>
             We don 't have {muscle} exercises yet
          </Text>
        </View>
      );

    return (
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={localStyles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const color = ACCENT_COLORS[index % ACCENT_COLORS.length];
          return (
            <ExerciseCard
              item={item}
              accentColor={color}
              index={index}
onStart={() => navigation.navigate("Timer", { exercise: exercises, index })}
            />
          );
        }}
      />
    );
  };

  return (
    <LinearGradient
      colors={["#0d0d0d", "#1a1a1a", "#0d0d0d"]}
      style={styles.screen}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerLabel}>MUSCLE GROUP</Text>
          <Text style={styles.headerTitle}>{muscle}</Text>
        </View>
        {!isLoading && !error && exercises.length > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{exercises.length} exercises</Text>
          </View>
        )}
      </View>

      {!isLoading && <Text style={styles.sectionTitle}>ALL EXERCISES</Text>}

      {renderContent()}

 
    </LinearGradient>
  );
};

export default ExercisesScreen;

const localStyles = StyleSheet.create({
  screen: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 58,
    paddingBottom: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "#1e1e1e",
    gap: 10,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: "#1a1a1a",
    borderWidth: 0.5,
    borderColor: "#2a2a2a",
    alignItems: "center",
    justifyContent: "center",
  },
  backArrow: { fontSize: 26, color: "#888", lineHeight: 30 },
  headerText: { flex: 1 },
  headerLabel: {
    fontSize: 9,
    color: "#00ffb4",
    fontWeight: "600",
    letterSpacing: 1.2,
  },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#fff", marginTop: 1 },
  countBadge: {
    backgroundColor: "#00ffb415",
    borderWidth: 0.5,
    borderColor: "#00ffb435",
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  countText: { fontSize: 10, color: "#00ffb4", fontWeight: "600" },
  sectionTitle: {
    fontSize: 9,
    color: "#444",
    fontWeight: "600",
    letterSpacing: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  listContent: { paddingHorizontal: 16, paddingBottom: 12 },
  fullWorkoutBtn: {
    margin: 14,
    backgroundColor: "#00ffb4",
    borderRadius: 13,
    paddingVertical: 15,
    alignItems: "center",
  },
  fullWorkoutText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#000",
    letterSpacing: 0.5,
  },

  centerState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  errorEmoji: { fontSize: 40 },
  errorText: { fontSize: 14, color: "#555", textAlign: "center" },
  retryBtn: {
    backgroundColor: "#1a1a1a",
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: "#333",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryText: { color: "#00ffb4", fontWeight: "700", fontSize: 13 },
  stateText: { fontSize: 14, color: "#fff", textAlign: "center" },
});

const cardStyles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141414",
    borderRadius: 13,
    borderWidth: 0.5,
    borderColor: "#222",
    marginBottom: 9,
    overflow: "hidden",
    paddingRight: 12,
    paddingVertical: 12,
  },
  accentBar: { width: 3, alignSelf: "stretch", marginRight: 11 },
  thumb: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  emoji: { fontSize: 20 },
  info: { flex: 1, gap: 5 },
  name: { fontSize: 13, fontWeight: "700", color: "#fff" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  metaChip: {
    backgroundColor: "#222",
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  metaChipText: { fontSize: 9, color: "#888", fontWeight: "600" },
  levelPill: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5 },
  levelText: { fontSize: 9, fontWeight: "700" },
  desc: { fontSize: 10, color: "#444" },
  playBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  playIcon: { fontSize: 11, color: "#000", marginLeft: 2 },
});

const skeletonStyles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141414",
    borderRadius: 13,
    borderWidth: 0.5,
    borderColor: "#1e1e1e",
    marginBottom: 9,
    overflow: "hidden",
    paddingRight: 12,
    paddingVertical: 12,
  },
  bar: {
    width: 3,
    alignSelf: "stretch",
    backgroundColor: "#222",
    marginRight: 11,
  },
  circle: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#222",
    marginRight: 11,
  },
  lines: { flex: 1, gap: 8 },
  line1: { height: 12, backgroundColor: "#222", borderRadius: 4, width: "60%" },
  line2: {
    height: 10,
    backgroundColor: "#1a1a1a",
    borderRadius: 4,
    width: "40%",
  },
});
