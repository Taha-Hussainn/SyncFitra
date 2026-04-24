// screens/AddExerciseScreen.js

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const CATEGORIES = ['Chest', 'Legs', 'Core', 'Back', 'Cardio', 'Full Body', 'Shoulders', 'Arms'];
const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export default function AddExerciseScreen({ navigation }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [muscles, setMuscles] = useState('');

  const handleSubmit = () => {
    // Basic validation
    if (!name.trim()) {
      Alert.alert('Missing Field', 'Please enter the exercise name.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Missing Field', 'Please enter a description.');
      return;
    }
    if (!duration.trim()) {
      Alert.alert('Missing Field', 'Please enter the duration/sets.');
      return;
    }
    if (!category) {
      Alert.alert('Missing Field', 'Please select a category.');
      return;
    }
    if (!difficulty) {
      Alert.alert('Missing Field', 'Please select a difficulty level.');
      return;
    }

    // Build new exercise object (no storage — just pass back in memory)
    const newExercise = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      duration: duration.trim(),
      category,
      difficulty,
      muscles: muscles
        ? muscles.split(',').map((m) => m.trim()).filter(Boolean)
        : [category],
      // Default placeholder image for custom exercises
      image:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
      completed: false,
    };

    Alert.alert('Exercise Added! 🎉', `"${newExercise.name}" has been added to your list.`, [
      {
        text: 'Go to Home',
        onPress: () => navigation.navigate('Home', { newExercise }),
      },
    ]);
  };

  const renderSelector = (label, options, value, setValue) => (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.optionRow}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[styles.optionChip, value === opt && styles.optionChipActive]}
            onPress={() => setValue(opt)}
          >
            <Text
              style={[styles.optionText, value === opt && styles.optionTextActive]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Text style={styles.backBtnText}>←</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Add New Exercise</Text>
            <View style={{ width: 40 }} />
          </View>

          <Text style={styles.subtitle}>Fill in the details below to create your custom exercise.</Text>

          {/* Form Card */}
          <View style={styles.card}>
            {/* Exercise Name */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Exercise Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Tricep Dips"
                placeholderTextColor="#AAA"
                value={name}
                onChangeText={setName}
                maxLength={50}
              />
            </View>

            {/* Description */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Description *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe how to perform the exercise..."
                placeholderTextColor="#AAA"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
                maxLength={500}
              />
              <Text style={styles.charCount}>{description.length}/500</Text>
            </View>

            {/* Duration */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Duration / Sets *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 3 sets × 12 reps"
                placeholderTextColor="#AAA"
                value={duration}
                onChangeText={setDuration}
                maxLength={40}
              />
            </View>

            {/* Category Selector */}
            {renderSelector('Category *', CATEGORIES, category, setCategory)}

            {/* Difficulty Selector */}
            {renderSelector('Difficulty Level *', DIFFICULTIES, difficulty, setDifficulty)}

            {/* Muscles (Optional) */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Target Muscles (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Triceps, Chest, Core"
                placeholderTextColor="#AAA"
                value={muscles}
                onChangeText={setMuscles}
              />
              <Text style={styles.hint}>Separate multiple muscles with ,</Text>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitBtnText}>Save Exercise</Text>
          </TouchableOpacity>

          {/* Cancel */}
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6FA' },
  scroll: { padding: 20, paddingBottom: 40 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8EDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: { fontSize: 20, color: '#1E3A5F', fontWeight: '700' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#1E3A5F' },
  subtitle: { color: '#888', fontSize: 13, marginBottom: 20, textAlign: 'center' },

  // Card
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 20,
  },

  // Fields
  fieldGroup: { marginBottom: 18 },
  label: { fontSize: 13, fontWeight: '700', color: '#1E3A5F', marginBottom: 7 },
  input: {
    borderWidth: 1,
    borderColor: '#DDE3EF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#222',
    backgroundColor: '#FAFCFF',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  charCount: { fontSize: 11, color: '#AAA', textAlign: 'right', marginTop: 4 },
  hint: { fontSize: 11, color: '#AAA', marginTop: 4 },

  // Option Chips
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optionChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#DDE3EF',
    backgroundColor: '#FAFCFF',
  },
  optionChipActive: { backgroundColor: '#1E3A5F', borderColor: '#1E3A5F' },
  optionText: { fontSize: 13, color: '#555' },
  optionTextActive: { color: '#FFF', fontWeight: '600' },

  // Buttons
  submitBtn: {
    backgroundColor: '#1E3A5F',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  submitBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  cancelBtn: { alignItems: 'center', paddingVertical: 8 },
  cancelBtnText: { color: '#E74C3C', fontSize: 14, fontWeight: '600' },
});
