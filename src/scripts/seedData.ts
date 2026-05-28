import { db } from '../config/firebase'
import { collection, addDoc, getDocs, deleteDoc } from 'firebase/firestore'

// بنستخدم source ID من Unsplash — شغال 100%
const exercisesData = [

  // ════════════════════════════════
  //  CHEST
  // ════════════════════════════════
  { name: 'Bench Press',         muscle: 'Chest',     sets: 4, reps: 12, level: 'Beginner',     emoji: '🏋️', description: 'أساس تمارين الصدر',        imageUrl: 'https://training.fit/wp-content/uploads/2018/11/bankdruecken-flachbank-langhantel-800x448.png' },
  { name: 'Incline Dumbbell Fly',    muscle: 'Chest',     sets: 3, reps: 10, level: 'Intermediate', emoji: '💪', description: 'الجزء العلوي من الصدر',      imageUrl: 'https://training.fit/wp-content/uploads/2020/02/fliegende-schraegbank-800x448.png' },
  { name: 'Decline Press',       muscle: 'Chest',     sets: 3, reps: 10, level: 'Intermediate', emoji: '📉', description: 'الجزء السفلي من الصدر',      imageUrl: 'https://training.fit/wp-content/uploads/2020/02/negativ-bankdruecken-langhantel-800x448.png' },
  { name: 'Cable Fly',           muscle: 'Chest',     sets: 4, reps: 15, level: 'Advanced',     emoji: '🔥', description: 'عزل ممتاز للصدر',            imageUrl: 'https://training.fit/wp-content/uploads/2020/02/fliegende-kabelzug.png' },
  { name: 'Push-Ups',            muscle: 'Chest',     sets: 3, reps: 20, level: 'Beginner',     emoji: '⬆️', description: 'بدون معدات',                imageUrl: 'https://training.fit/wp-content/uploads/2020/02/liegestuetze-800x448.png' },
  { name: 'Chest Dips',          muscle: 'Chest',     sets: 3, reps: 12, level: 'Intermediate', emoji: '⬇️', description: 'الجزء السفلي والخارجي',      imageUrl: 'https://training.fit/wp-content/uploads/2020/02/dips.png' },
  { name: 'Pec Deck Machine',    muscle: 'Chest',     sets: 3, reps: 15, level: 'Beginner',     emoji: '🦋', description: 'عزل الصدر بالمكينة',         imageUrl: 'https://training.fit/wp-content/uploads/2020/02/butterflys-800x448.png' },
  { name: 'Dumbbell Pullover',   muscle: 'Chest',     sets: 3, reps: 12, level: 'Intermediate', emoji: '🔄', description: 'يمد الصدر ويفتحه',           imageUrl: 'https://training.fit/wp-content/uploads/2020/02/shrugs-schraegbank.png' },
  { name: 'Wide Grip Push-Ups',       muscle: 'Chest',     sets: 3, reps: 15, level: 'Beginner',     emoji: '↔️', description: 'تمرين بدني أوسع',           imageUrl: 'https://training.fit/wp-content/uploads/2020/03/klimmzuege-latgriff-800x448.png' },


  // ════════════════════════════════
  //  BACK
  // ════════════════════════════════
  { name: 'Pull-Ups',            muscle: 'Back',      sets: 4, reps: 8,  level: 'Intermediate', emoji: '🔝', description: 'أقوى تمرين للظهر العلوي',   imageUrl: 'https://training.fit/wp-content/uploads/2020/02/klimmzuege-800x448.png' },
  { name: 'Barbell Row',         muscle: 'Back',      sets: 4, reps: 10, level: 'Intermediate', emoji: '🏋️', description: 'يبني سماكة الظهر',          imageUrl: 'https://training.fit/wp-content/uploads/2020/02/rudern-langhantel-800x448.png' },
  { name: 'Cable Lat Pulldown',        muscle: 'Back',      sets: 3, reps: 12, level: 'Beginner',     emoji: '⬇️', description: 'بديل Pull-Ups للمبتدئين',   imageUrl: 'https://training.fit/wp-content/uploads/2020/02/latzug-1024x573.png' },
  { name: 'Seated Cable Row',    muscle: 'Back',      sets: 3, reps: 12, level: 'Beginner',     emoji: '🚣', description: 'يشتغل على وسط الظهر',        imageUrl: 'https://training.fit/wp-content/uploads/2020/02/rudern-geraet.png' },
  { name: 'Deadlift',            muscle: 'Back',      sets: 4, reps: 6,  level: 'Advanced',     emoji: '💀', description: 'ملك التمارين',               imageUrl: 'https://training.fit/wp-content/uploads/2020/02/deadlift-kreuzheben-800x448.png' },
  { name: 'Single Arm Dumbell Row',      muscle: 'Back',      sets: 3, reps: 12, level: 'Beginner',     emoji: '1️⃣', description: 'عزل كل جنب لوحده',         imageUrl: 'https://training.fit/wp-content/uploads/2020/02/rudern-kurzhantel-800x448.png' },
  { name: 'Neck Pull-Ups',           muscle: 'Back',      sets: 3, reps: 15, level: 'Beginner',     emoji: '🎯', description: 'صحة الكتف والظهر العلوي',    imageUrl: 'https://training.fit/wp-content/uploads/2020/03/klimmzuege-nacken-800x448.png' },
  { name: 'T-Bar Row',           muscle: 'Back',      sets: 4, reps: 10, level: 'Advanced',     emoji: '🔱', description: 'سماكة الظهر المتوسط',        imageUrl: 'https://training.fit/wp-content/uploads/2020/02/rudern-tstange-800x448.png' },
  { name: 'Hyperextension on the bench',      muscle: 'Back',      sets: 3, reps: 15, level: 'Beginner',     emoji: '🌉', description: 'أسفل الظهر والأرداف',        imageUrl: 'https://training.fit/wp-content/uploads/2020/03/hyperextension-flachbank.png' },
  { name: 'Cable Row',           muscle: 'Back',      sets: 3, reps: 8,  level: 'Advanced',     emoji: '🏗️', description: 'ديدليفت من منتصف الحركة',   imageUrl: 'https://training.fit/wp-content/uploads/2020/02/rudern-kabelzug-800x448.png' },

  // ════════════════════════════════
  //  LEGS
  // ════════════════════════════════
  { name: 'Front Squat',               muscle: 'Legs',      sets: 5, reps: 8,  level: 'Intermediate', emoji: '🦵', description: 'ملك تمارين الأرجل',          imageUrl: 'https://training.fit/wp-content/uploads/2020/03/kniebeugen-langhantel-vorne-800x448.png' },
  { name: 'Seated Leg Press',           muscle: 'Legs',      sets: 4, reps: 12, level: 'Beginner',     emoji: '🦿', description: 'آمن على الركبة',             imageUrl: 'https://training.fit/wp-content/uploads/2020/03/beinpresse-800x448.png' },
  { name: 'Romanian Deadlift',   muscle: 'Legs',      sets: 3, reps: 10, level: 'Advanced',     emoji: '🔥', description: 'هامسترينج وأرداف',           imageUrl: 'https://training.fit/wp-content/uploads/2020/03/kreuzheben-gestreckte-beine.png' },
  { name: 'Lunges',              muscle: 'Legs',      sets: 3, reps: 12, level: 'Beginner',     emoji: '🚶', description: 'توازن وقوة',                 imageUrl: 'https://training.fit/wp-content/uploads/2020/03/ausfallschritt-1024x573.png' },
  { name: 'Lying Leg Curl',            muscle: 'Legs',      sets: 3, reps: 12, level: 'Beginner',     emoji: '🦿', description: 'عزل الهامسترينج',            imageUrl: 'https://training.fit/wp-content/uploads/2020/03/beinbeugen-liegend-geraet.png' },
  { name: 'Leg Extension',       muscle: 'Legs',      sets: 3, reps: 15, level: 'Beginner',     emoji: '↗️', description: 'عزل الكوادريسبس',           imageUrl: 'https://training.fit/wp-content/uploads/2020/03/beinstrecken-geraet-1.png' },
  { name: 'Hip Adduction',     muscle: 'Legs',      sets: 3, reps: 10, level: 'Advanced',     emoji: '🇧🇬', description: 'لانج على كرسي',            imageUrl: 'https://training.fit/wp-content/uploads/2020/03/adduktoren-geraet-800x448.png' },
  { name: 'Calf Raises',         muscle: 'Legs',      sets: 4, reps: 20, level: 'Beginner',     emoji: '👟', description: 'عضلة الساق السفلية',          imageUrl: 'https://training.fit/wp-content/uploads/2020/03/wadenheben-stufen-1024x573.png' },
  { name: 'Hack Squat',          muscle: 'Legs',      sets: 4, reps: 10, level: 'Intermediate', emoji: '🔧', description: 'سكوات بزاوية مختلفة',        imageUrl: 'https://training.fit/wp-content/uploads/2020/03/hackenschmidt-kniebeugen-geraet.png' },
  { name: 'Sumo Deadlift',            muscle: 'Legs',      sets: 3, reps: 12, level: 'Beginner',     emoji: '🪜', description: 'تمرين وظيفي للأرجل',         imageUrl: 'https://training.fit/wp-content/uploads/2020/03/sumo-kreuzheben-1024x573.png' },

  // ════════════════════════════════
  //  SHOULDERS
  // ════════════════════════════════
  { name: 'Overhead Press',      muscle: 'Shoulders', sets: 4, reps: 10, level: 'Intermediate', emoji: '🤸', description: 'يبني الكتف من كل الجهات',   imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=80' },
  { name: 'Lateral Raise',       muscle: 'Shoulders', sets: 3, reps: 15, level: 'Beginner',     emoji: '↔️', description: 'الرأس الجانبي للكتف',       imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80' },
  { name: 'Front Raise',         muscle: 'Shoulders', sets: 3, reps: 12, level: 'Beginner',     emoji: '⬆️', description: 'الرأس الأمامي للكتف',       imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=80' },
  { name: 'Rear Delt Fly',       muscle: 'Shoulders', sets: 3, reps: 15, level: 'Intermediate', emoji: '🦅', description: 'الرأس الخلفي للكتف',        imageUrl: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80' },
  { name: 'Arnold Press',        muscle: 'Shoulders', sets: 3, reps: 10, level: 'Intermediate', emoji: '💪', description: 'يشتغل على كل رؤوس الكتف',   imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=80' },
  { name: 'Upright Row',         muscle: 'Shoulders', sets: 3, reps: 12, level: 'Intermediate', emoji: '🔺', description: 'الكتف والتراببيزيوس',        imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80' },
  { name: 'Cable Lateral Raise', muscle: 'Shoulders', sets: 3, reps: 15, level: 'Beginner',     emoji: '🔗', description: 'ضغط ثابت على العضلة',       imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=80' },
  { name: 'Face Pull',           muscle: 'Shoulders', sets: 3, reps: 15, level: 'Beginner',     emoji: '🎯', description: 'صحة الكتف والعضلة الخلفية',  imageUrl: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80' },
  { name: 'Shrugs',              muscle: 'Shoulders', sets: 4, reps: 15, level: 'Beginner',     emoji: '🤷', description: 'التراببيزيوس العلوي',        imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80' },
  { name: 'Push Press',          muscle: 'Shoulders', sets: 3, reps: 8,  level: 'Advanced',     emoji: '🚀', description: 'ضغط بمساعدة الأرجل',        imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=80' },
]

export const seedData = async () => {
  console.log('🚀 بدأنا رفع البيانات...')
  const oldSnap = await getDocs(collection(db, 'exercises'))
  for (const doc of oldSnap.docs) await deleteDoc(doc.ref)
  console.log('🗑️ مسحنا البيانات القديمة')
  for (const exercise of exercisesData) {
    await addDoc(collection(db, 'exercises'), exercise)
    console.log(`✅ ${exercise.name}`)
  }
  console.log('🎉 خلص! 40 تمرين اتضافوا')
}