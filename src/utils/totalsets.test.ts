function calcTotalSets(workouts: { sets: number }[]): number {
  return workouts.reduce((sum, w) => sum + (w.sets ?? 0), 0)
}

test("workout واحد فيه 4 sets = 4", () => {
  const result = calcTotalSets([{ sets: 4 }])
  expect(result).toBe(4)
})

test("3 workouts فيهم 4 و 3 و 5 = 12", () => {
  const result = calcTotalSets([{ sets: 4 }, { sets: 3 }, { sets: 5 }])
  expect(result).toBe(12)
})

test("مفيش workouts = 0", () => {
  const result = calcTotalSets([])
  expect(result).toBe(0)
})