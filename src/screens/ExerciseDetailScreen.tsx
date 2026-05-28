import YoutubePlayer from 'react-native-youtube-iframe'
import { useState } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useNavigation, useRoute } from '@react-navigation/native'

export default function ExerciseDetailScreen() {
  const route      = useRoute<any>()
  const navigation = useNavigation<any>()
  const { exercise } = route.params

  const [showVideo, setShowVideo] = useState(false)

  return (
    <LinearGradient
      colors={['#0d0d0d', '#1a1a1a', '#0d0d0d']}
      style={{ flex: 1, padding: 24 }}
    >
      {/* الإيموجي والاسم */}
      <Text style={{ fontSize: 64, textAlign: 'center', marginTop: 40 }}>
        {exercise.emoji}
      </Text>
      <Text style={{ fontSize: 26, color: '#fff', fontWeight: '800', textAlign: 'center', marginTop: 12 }}>
        {exercise.name}
      </Text>
      <Text style={{ fontSize: 13, color: '#555', textAlign: 'center', marginTop: 6 }}>
        {exercise.sets} sets · {exercise.reps} reps
      </Text>

      {/* زرار الفيديو */}
      {exercise.youtubeId && (
        <TouchableOpacity
          onPress={() => setShowVideo(prev => !prev)}
          style={{
            marginTop: 24,
            backgroundColor: '#ff000015',
            borderWidth: 1, borderColor: '#ff000040',
            borderRadius: 12,
            paddingVertical: 12,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#ff4444', fontWeight: '700', fontSize: 14 }}>
            {showVideo ? '✕  Hide Video' : '▶  Watch How To Do It'}
          </Text>
        </TouchableOpacity>
      )}

      {/* الفيديو */}
      {showVideo && exercise.youtubeId && (
        <View style={{ marginTop: 16, borderRadius: 12, overflow: 'hidden' }}>
          <YoutubePlayer
            height={200}
            videoId={exercise.youtubeId}
            play={true}
          />
        </View>
      )}

      {/* زرار ابدأ */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Timer', { exercise })}
        style={{
          marginTop: 32,
          backgroundColor: '#00ffb4',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#000', fontWeight: '800', fontSize: 16 }}>
          ▶  Start Exercise
        </Text>
      </TouchableOpacity>

    </LinearGradient>
  )
}