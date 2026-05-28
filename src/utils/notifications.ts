import * as Notifications from 'expo-notifications'

// Controls how notification appears when app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),                                            
})

// Ask user for permission
export async function requestPermission(): Promise<boolean> {
  const { status: existing } = await Notifications.getPermissionsAsync()
  if (existing === 'granted') return true

  const { status } = await Notifications.requestPermissionsAsync()
  return status === 'granted'
}

// Schedule daily notification at given hour:minute
export async function scheduleDailyReminder(hour: number, minute: number): Promise<boolean> {
  await cancelDailyReminder() // clear old one first

  const granted = await requestPermission()
  if (!granted) return false

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Time to train 💪",
      body: "Your workout is waiting. Let's go!",
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  })

  return true
}

// Cancel all scheduled notifications
export async function cancelDailyReminder(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync()
}