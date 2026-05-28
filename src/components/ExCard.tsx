import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native'
import React from 'react'
import data from '../data/data'
import CardAnimation from '../Animation/CardAnimation'

const ACCENT_COLORS = ['#00ffb4', '#00cfff', '#ff6b6b', '#ffd166', '#c084fc']

const ExCard = () => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
      renderItem={({ item, index }) => (
        <CardAnimation item={item} accentColor={ACCENT_COLORS[index % ACCENT_COLORS.length]} />
      )}
    />
  )
}

export default ExCard