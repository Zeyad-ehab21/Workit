import React, { useEffect, useRef } from 'react'
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import data from '../data/data';

const LEVEL_COLORS: Record<string, string> = {
  Beginner: '#00ffb4',
  Intermediate: '#00cfff',
  Advanced: '#ff6b6b',
}
const muscleEmoji = {
  Chest: require('../../assets/images/Chest.png'),
  Legs: require('../../assets/images/Legs.png'),
  Back: require('../../assets/images/Back.png'),
  Others: require('../../assets/images/Others.png'),
};
type Props = {
  item: {
    id: string
    name: string
    level: string
    emoji?: string
    exerciseCount?: number
    muscle: string
  }
  accentColor: string
}

const CardAnimation = ({ item, accentColor }: Props) => {
  const navigation = useNavigation<any>()
  const scaleAnim = useRef(new Animated.Value(0.92)).current
  const opacityAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  const levelColor = LEVEL_COLORS[item.level] ?? '#888'

  return (
    <Animated.View style={{ opacity: opacityAnim, transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={() => navigation.navigate('ExerciseScreen', { muscle: item.name })}
        style={styles.card}
      >
        {/* Left accent bar */}
        <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

        {/* Emoji icon */}
        <View style={[styles.iconBox, { backgroundColor: accentColor + '20' }]}>
    <Text style={styles.emoji}>
   <Image source={muscleEmoji[item.name]} style={{ width: 24, height: 24 }} />
   </Text>         

</View>

        {/* Text info */}
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.meta}>
            {item.exerciseCount ? `${item.exerciseCount} exercises` : 'Tap to start'}
          </Text>
        </View>

        {/* Difficulty badge */}
        <View style={[styles.badge, { backgroundColor: levelColor + '20' }]}>
          <Text style={[styles.badgeText, { color: levelColor }]}>
            {item.level?.substring(0, 3).toUpperCase() ?? 'BEG'}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  )
}

export default CardAnimation

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161616',
    borderRadius: 14,
    marginBottom: 10,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: '#222',
    paddingRight: 14,
    paddingVertical: 12,
  },
  accentBar: {
    width: 3,
    alignSelf: 'stretch',
    borderRadius: 3,
    marginRight: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  emoji: {
    fontSize: 20,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 2,
  },
  meta: {
    fontSize: 11,
    color: '#666',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
})