// screens/ExerciseDetailScreen.js

import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
} from 'react-native';

const { width } = Dimensions.get('window');

const difficultyColor = {
  Beginner: '#27AE60',
  Intermediate: '#F39C12',
  Advanced: '#E74C3C',
};

export default function ExerciseDetailScreen({ route, navigation }) {
  const { exercise } = route.params;
  const [completed, setCompleted] = useState(exercise.completed || false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: exercise.image }} style={styles.heroImage} />
          <View style={styles.imageOverlay} />

          {/* Back Button */}
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backBtnText}>←</Text>
          </TouchableOpacity>

          {/* Title on Image */}
          <View style={styles.imageTitleContainer}>
            <Text style={styles.imageTitle}>{exercise.name}</Text>
            <View style={styles.badgeRow}>
              <View style={styles.categoryBadge}>
                <Text style={styles.badgeText}>{exercise.category}</Text>
              </View>
              <View
                style={[
                  styles.difficultyBadge,
                  { backgroundColor: difficultyColor[exercise.difficulty] },
                ]}
              >
                <Text style={styles.badgeText}>{exercise.difficulty}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Body */}
        <View style={styles.body}>
          {/* Quick Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>⏱</Text>
              <Text style={styles.statValue}>{exercise.duration}</Text>
              <Text style={styles.statLabel}>Duration</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>🏋️</Text>
              <Text style={styles.statValue}>{exercise.category}</Text>
              <Text style={styles.statLabel}>Category</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>📊</Text>
              <Text style={styles.statValue}>{exercise.difficulty}</Text>
              <Text style={styles.statLabel}>Level</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About This Exercise</Text>
            <Text style={styles.description}>{exercise.description}</Text>
          </View>

          {/* Target Muscles */}
          {exercise.muscles && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Target Muscles</Text>
              <View style={styles.muscleRow}>
                {exercise.muscles.map((muscle, index) => (
                  <View key={index} style={styles.muscleChip}>
                    <Text style={styles.muscleChipText}>{muscle}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Complete Button */}
          <TouchableOpacity
            style={[styles.completeBtn, completed && styles.completeBtnDone]}
            onPress={() => setCompleted(!completed)}
          >
            <Text style={styles.completeBtnText}>
              {completed ? '✅  Marked as Completed' : '⬜  Mark as Completed'}
            </Text>
          </TouchableOpacity>

          {/* Back to List */}
          <TouchableOpacity
            style={styles.backToListBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backToListText}>← Back to Exercises</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6FA' },

  // Image / Hero
  imageContainer: { width, height: 300, position: 'relative' },
  heroImage: { width: '100%', height: '100%' },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10, 25, 50, 0.45)',
  },
  backBtn: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(255,255,255,0.25)',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: { color: '#FFF', fontSize: 22, fontWeight: '700' },
  imageTitleContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  imageTitle: {
    color: '#FFF',
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 8,
  },
  badgeRow: { flexDirection: 'row', gap: 8 },
  categoryBadge: {
    backgroundColor: '#1E3A5F',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
  },
  badgeText: { color: '#FFF', fontSize: 12, fontWeight: '600' },

  // Body
  body: {
    backgroundColor: '#F4F6FA',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    padding: 20,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  statItem: { flex: 1, alignItems: 'center' },
  statIcon: { fontSize: 22 },
  statValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A5F',
    marginTop: 4,
    textAlign: 'center',
  },
  statLabel: { fontSize: 11, color: '#888', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: '#EEE', marginVertical: 4 },

  // Sections
  section: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E3A5F',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#444',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
  },

  // Muscles
  muscleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  muscleChip: {
    backgroundColor: '#E8EDF5',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  muscleChipText: { color: '#1E3A5F', fontSize: 13, fontWeight: '500' },

  // Buttons
  completeBtn: {
    backgroundColor: '#1E3A5F',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  completeBtnDone: { backgroundColor: '#27AE60' },
  completeBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  backToListBtn: { alignItems: 'center', paddingVertical: 8 },
  backToListText: { color: '#4A90D9', fontSize: 14, fontWeight: '600' },
});
