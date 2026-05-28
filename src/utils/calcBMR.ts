type UserData = {
  weight: number  
  height: number  
  age: number
  gender: "male" | "female"
}

export function calcBMR(user: UserData): number {
  if (user.gender === "male") {
    return (10 * user.weight) + (6.25 * user.height) - (5 * user.age) + 5
  } else {
    return (10 * user.weight) + (6.25 * user.height) - (5 * user.age) - 161
  }
}