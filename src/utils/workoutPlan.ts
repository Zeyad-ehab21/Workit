type Level = "Beginner" | "Intermediate"

type DayPlan = {
  name: string
  muscles: string[]
  emoji: string
  color: string
}

// Push Pull Legs
const PPL: Record<number, DayPlan> = {
  1: { name: "Push Day",  muscles: ["Chest", "Shoulders"], emoji: "💪", color: "#00ffb4" },
  2: { name: "Pull Day",  muscles: ["Back"],               emoji: "🏋️", color: "#00cfff" },
  3: { name: "Rest",      muscles: [],                     emoji: "😴", color: "#333"    },
  4: { name: "Legs Day",  muscles: ["Legs"],               emoji: "🦵", color: "#c084fc" },
  5: { name: "Push Day",  muscles: ["Chest", "Shoulders"], emoji: "💪", color: "#00ffb4" },
  6: { name: "Pull Day",  muscles: ["Back"],               emoji: "🏋️", color: "#00cfff" },
  0: { name: "Rest",      muscles: [],                     emoji: "😴", color: "#333"    },
}

// Chest Back Legs Shoulders
const CBLS: Record<number, DayPlan> = {
  1: { name: "Chest Day",     muscles: ["Chest"],     emoji: "💪", color: "#00ffb4" },
  2: { name: "Back Day",      muscles: ["Back"],      emoji: "🏋️", color: "#00cfff" },
  3: { name: "Rest",          muscles: [],            emoji: "😴", color: "#333"    },
  4: { name: "Legs Day",      muscles: ["Legs"],      emoji: "🦵", color: "#c084fc" },
  5: { name: "Shoulders Day", muscles: ["Others"],    emoji: "🔥", color: "#ffd166" },
  6: { name: "Rest",          muscles: [],            emoji: "😴", color: "#333"    },
  0: { name: "Rest",          muscles: [],            emoji: "😴", color: "#333"    },
}

export function getTodayPlan(level: Level): DayPlan {
  const day = new Date().getDay() // 0 = Sunday, 1 = Monday...
  const plan = level === "Beginner" ? CBLS : PPL
  return plan[day]
}