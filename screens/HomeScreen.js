// screens/HomeScreen.js

import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { EXERCISES } from '../DummyData';

const CATEGORIES = ['All', 'Chest', 'Legs', 'Core', 'Back', 'Cardio', 'Full Body'];

const difficultyColor = {
  Beginner: '#27AE60',
  Intermediate: '#F39C12',
  Advanced: '#E74C3C',
};

export default function HomeScreen({ navigation, route }) {
  // Merge any newly added exercises passed back via navigation params
  const extraExercises = route.params?.newExercise ? [route.params.newExercise] : [];
  const allExercises = [...EXERCISES, ...extraExercises];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [exercises, setExercises] = useState(allExercises);

  // React to new exercises added via the AddExercise screen
  React.useEffect(() => {
    if (route.params?.newExercise) {
      setExercises((prev) => {
        const alreadyAdded = prev.find((e) => e.id === route.params.newExercise.id);
        if (alreadyAdded) return prev;
        return [...prev, route.params.newExercise];
      });
    }
  }, [route.params?.newExercise]);

  const filtered =
    selectedCategory === 'All'
      ? exercises
      : exercises.filter((ex) => ex.category === selectedCategory);

  const renderExercise = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ExerciseDetail', { exercise: item })}
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardOverlay} />
      <View style={styles.cardContent}>
        <View style={styles.cardTop}>
          <View style={[styles.categoryBadge, { backgroundColor: '#1E3A5F' }]}>
            <Text style={styles.categoryBadgeText}>{item.category}</Text>
          </View>
          <View
            style={[
              styles.difficultyBadge,
              { backgroundColor: difficultyColor[item.difficulty] },
            ]}
          >
            <Text style={styles.difficultyText}>{item.difficulty}</Text>
          </View>
        </View>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDuration}>⏱  {item.duration}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A5F" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome Back!</Text>
          <Text style={styles.headerTitle}>SyncFitra</Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddExercise')}
        >
          <Text style={styles.addBtnText}>＋ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{exercises.length}</Text>
          <Text style={styles.statLabel}>Exercises</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {exercises.filter((e) => e.completed).length}
          </Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statDivider} />
        <TouchableOpacity
          style={styles.statBox}
          onPress={() => navigation.navigate('MotivationalQuotes')}
        >
          <Text style={styles.statNumber}>🌟</Text>
          <Text style={[styles.statLabel, { color: '#F39C12' }]}>Quotes</Text>
        </TouchableOpacity>
      </View>

      {/* Category Filter */}
      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
        style={{ flexGrow: 0 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              selectedCategory === item && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === item && styles.categoryChipTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Exercise List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={renderExercise}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No exercises in this category.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6FA' },

  // Header
  header: {
    backgroundColor: '#1E3A5F',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: { color: '#A8C4E0', fontSize: 13 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700', marginTop: 2 },
  addBtn: {
    backgroundColor: '#4A90D9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBtnText: { color: '#FFF', fontWeight: '600', fontSize: 14 },

  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginTop: -10,
    borderRadius: 12,
    padding: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 12,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 22, fontWeight: '700', color: '#1E3A5F' },
  statLabel: { fontSize: 11, color: '#888', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: '#EEE', marginVertical: 4 },

  // Categories
  categoryList: { paddingHorizontal: 16, paddingBottom: 8 },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#E8EDF5',
    marginRight: 8,
    alignSelf: 'flex-start',  
    height: 36,

  },
  categoryChipActive: { backgroundColor: '#1E3A5F' },
  categoryChipText: { color: '#555', fontSize: 13, fontWeight: '500' },
  categoryChipTextActive: { color: '#FFF' },

  // List
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  empty: { alignItems: 'center', marginTop: 40 },
  emptyText: { color: '#999', fontSize: 15 },

  // Card
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    height: 180,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  cardImage: { position: 'absolute', width: '100%', height: '100%' },
  cardOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(10, 25, 50, 0.52)',
  },
  cardContent: { flex: 1, padding: 16, justifyContent: 'space-between' },
  cardTop: { flexDirection: 'row', gap: 8 },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    opacity: 0.9,
  },
  categoryBadgeText: { color: '#FFF', fontSize: 11, fontWeight: '600' },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  difficultyText: { color: '#FFF', fontSize: 11, fontWeight: '600' },
  cardTitle: { color: '#FFF', fontSize: 22, fontWeight: '700' },
  cardDuration: { color: '#D0E4F7', fontSize: 13 },
});
