import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
      flex: 1,
    padding: 10,
    justifyContent:"space-between",
    backgroundColor: '#0d0d0d',
  },

  cardWrapper: {
    flex: 1,
    margin: 8,
  },

  card: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
       borderWidth: 3,
    borderColor: 'rgba(13, 157, 114, 0.59)',
  },

  image: {
    width: "100%",
    height: "75%",
    borderRadius: 16,
},

 name: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 6,
    color: '#19ffba',
},
level: {
    fontSize: 12,
    color: '#00ff80',
    marginTop: 2,
    fontWeight: 'bold',
    padding: 3,
    backgroundColor:"rgba(20, 110, 83, 0.59)",
    marginBottom: 3
},
title:{
 fontSize: 26,
  fontWeight: '800',
  color: '#fff',
  marginBottom: 4,
},
footerText:{
     textAlign: 'center', // عشان يكون في النص أفقيًا
    fontSize: 16,
    color: 'gray',
},
muscleName: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#00ffb4',
},
muscleLevel: {
  fontSize: 14,
  color: 'rgba(0,255,180,0.6)',
  position:"absolute",
  bottom: 26,
  left: 12,
},
muscleImage: {
  width: 130,
  height: '100%',
  borderRadius: 6,
  resizeMode: 'cover',
},
Maincard: {
  width: '100%',
  height: 200,
  borderRadius: 15,
  borderWidth: 2,
  marginTop: 45,
  borderColor: 'rgba(14, 232, 25, 0.67)',
  flexDirection: 'row',
  overflow: 'hidden',
},
Bar:{
  width: '50%',
  height: 4,
  borderRadius: 4,
  borderWidth: 2,
  borderColor: 'rgba(0, 255, 180, 0.6)',
  paddingVertical:3,
  marginTop: 12,
},
headerSection: {
  paddingHorizontal: 10,
  paddingTop: 80,
  paddingBottom: 20,
},
greeting: {
  fontSize: 13,
  color: '#666',
  marginBottom: 4,
},

subtitle: {
  fontSize: 10,
  color: '#00ffb4',
  letterSpacing: 1.5,
  fontWeight: '600',
},
screen: {
  flex: 1,
},
header: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingTop: 56,
  paddingBottom: 14,
  borderBottomWidth: 0.5,
  borderBottomColor: '#1e1e1e',
  gap: 10,
},
backBtn: {
  width: 32,
  height: 32,
  borderRadius: 8,
  backgroundColor: '#1a1a1a',
  borderWidth: 0.5,
  borderColor: '#2a2a2a',
  alignItems: 'center',
  justifyContent: 'center',
},
backArrow: {
  fontSize: 22,
  color: '#888',
  lineHeight: 24,
},
headerText: { flex: 1 },
headerLabel: {
  fontSize: 9,
  color: '#00ffb4',
  fontWeight: '600',
  letterSpacing: 1.2,
},
headerTitle: {
  fontSize: 18,
  fontWeight: '800',
  color: '#fff',
  marginTop: 1,
},
countBadge: {
  backgroundColor: '#00ffb415',
  borderWidth: 0.5,
  borderColor: '#00ffb430',
  borderRadius: 6,
  paddingHorizontal: 8,
  paddingVertical: 4,
},
countText: {
  fontSize: 10,
  color: '#00ffb4',
  fontWeight: '600',
},
sectionTitle: {
  fontSize: 9,
  color: '#444',
  fontWeight: '600',
  letterSpacing: 1,
  paddingHorizontal: 16,
  paddingTop: 14,
  paddingBottom: 6,
},
listContent: {
  paddingHorizontal: 16,
  paddingBottom: 16,
},
fullWorkoutBtn: {
  margin: 12,
  backgroundColor: '#00ffb4',
  borderRadius: 12,
  padding: 14,
  alignItems: 'center',
},
fullWorkoutText: {
  fontSize: 13,
  fontWeight: '800',
  color: '#000',
},
Logout:{
  position: 'absolute',
  top: 108,
  right: 16,
  borderWidth: 0.5,
  borderColor: 'rgba(255, 0, 0, 0.6)',
  borderRadius: 6,
  paddingHorizontal: 8,
  paddingVertical: 4,
  backgroundColor: 'rgba(255, 0, 0, 0.15)',
}, 
centerState:  { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  errorEmoji:   { fontSize: 40 },
  errorText:    { fontSize: 14, color: '#555', textAlign: 'center' },
  retryBtn:     { backgroundColor: '#1a1a1a', borderRadius: 10, borderWidth: 0.5, borderColor: '#333', paddingHorizontal: 20, paddingVertical: 10 },
  retryText:    { color: '#00ffb4', fontWeight: '700', fontSize: 13 },
  resetBtn: {
  marginHorizontal: 16,
  marginTop: 8,
  backgroundColor: "#1a1a0a",
  borderWidth: 1,
  borderColor: "#ffd16630",
  borderRadius: 14,
  paddingVertical: 12,
  alignItems: "center",
},
resetText: {
  fontSize: 13,
  fontWeight: "600",
  color: "#ffd166",
},
reminderRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 16,
  paddingVertical: 14,
  borderTopWidth: 1,
  borderTopColor: '#1a1a1a',
},
reminderLabel: {
  fontSize: 14,
  color: '#ccc',
},
reminderValue: {
  fontSize: 13,
},
cardBMR:{
width: "100%",
height: 80,
borderWidth: 1,
marginBottom: 12
}
});

export default styles;