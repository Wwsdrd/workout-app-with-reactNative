import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TextInput, Pressable, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useWorkout } from '@/components/WorkoutContext';

export default function TrackScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const { workout, startWorkout, finishWorkout, addExercise, addSet, updateSet, toggleSetCompletion, removeExercise, removeSet } = useWorkout();

  const handleAddExercise = () => {
    Alert.prompt(
      'Add Exercise',
      'Enter the name of the exercise',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Add', onPress: (name?: string) => {
            if (name && name.trim()) {
              addExercise(name.trim());
            }
          }
        },
      ],
      'plain-text'
    );
  };

  const handleFinishWorkout = () => {
    Alert.alert(
      'Finish Workout',
      'Are you sure you want to finish this workout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Finish', style: 'destructive', onPress: () => finishWorkout() },
      ]
    );
  };

  if (!workout) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: Colors[colorScheme].background }]}>
        <Text style={[styles.title, { color: Colors[colorScheme].primary, marginBottom: 20 }]}>Track Workout</Text>
        <Pressable
          style={[styles.primaryButton, { backgroundColor: Colors[colorScheme].primary }]}
          onPress={startWorkout}
        >
          <Text style={styles.primaryButtonText}>Start Empty Workout</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: Colors[colorScheme].primary }]}>Active Workout</Text>
        <Pressable onPress={handleFinishWorkout} style={styles.finishButton}>
          <Text style={styles.finishButtonText}>Finish</Text>
        </Pressable>
      </View>
      <View style={[styles.separator, { backgroundColor: Colors[colorScheme].secondary }]} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {workout.exercises.map((exercise) => (
          <View key={exercise.id} style={[styles.card, { backgroundColor: Colors[colorScheme].card }]}>
            <View style={styles.exerciseHeader}>
              <Text style={[styles.cardTitle, { color: Colors[colorScheme].text }]}>{exercise.name}</Text>
              <Pressable onPress={() => removeExercise(exercise.id)}>
                <FontAwesome name="trash" size={20} color={Colors[colorScheme].secondary} />
              </Pressable>
            </View>

            {exercise.sets.length > 0 && (
              <View style={styles.setRowHeader}>
                <Text style={[styles.setRowText, { color: Colors[colorScheme].text, flex: 0.5 }]}>Set</Text>
                <Text style={[styles.setRowText, { color: Colors[colorScheme].text, flex: 1 }]}>lbs</Text>
                <Text style={[styles.setRowText, { color: Colors[colorScheme].text, flex: 1 }]}>Reps</Text>
                <Text style={[styles.setRowText, { color: Colors[colorScheme].text, flex: 0.5, textAlign: 'center' }]}>Done</Text>
              </View>
            )}

            {exercise.sets.map((set, index) => (
              <View key={set.id} style={[styles.setRow, set.completed && { opacity: 0.6 }]}>
                <Text style={[styles.setRowText, { color: Colors[colorScheme].text, flex: 0.5 }]}>{index + 1}</Text>
                
                <TextInput
                  style={[styles.input, { color: Colors[colorScheme].text, borderColor: Colors[colorScheme].secondary }]}
                  keyboardType="numeric"
                  value={set.weight}
                  onChangeText={(val) => updateSet(exercise.id, set.id, 'weight', val)}
                  placeholder="0"
                  placeholderTextColor={Colors[colorScheme].secondary}
                  editable={!set.completed}
                />
                
                <TextInput
                  style={[styles.input, { color: Colors[colorScheme].text, borderColor: Colors[colorScheme].secondary }]}
                  keyboardType="numeric"
                  value={set.reps}
                  onChangeText={(val) => updateSet(exercise.id, set.id, 'reps', val)}
                  placeholder="0"
                  placeholderTextColor={Colors[colorScheme].secondary}
                  editable={!set.completed}
                />

                <View style={{ flex: 0.5, alignItems: 'center' }}>
                  <Pressable
                    style={[
                      styles.checkbox,
                      { borderColor: Colors[colorScheme].primary },
                      set.completed && { backgroundColor: Colors[colorScheme].primary }
                    ]}
                    onPress={() => toggleSetCompletion(exercise.id, set.id)}
                  >
                    {set.completed && <FontAwesome name="check" size={12} color="#fff" />}
                  </Pressable>
                </View>
              </View>
            ))}

            <Pressable
              style={styles.addSetButton}
              onPress={() => addSet(exercise.id)}
            >
              <Text style={[styles.addSetButtonText, { color: Colors[colorScheme].primary }]}>+ Add Set</Text>
            </Pressable>
          </View>
        ))}

        <Pressable
          style={[styles.addExerciseButton, { backgroundColor: Colors[colorScheme].secondary }]}
          onPress={handleAddExercise}
        >
          <Text style={styles.addExerciseButtonText}>Add Exercise</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  finishButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  finishButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 15,
    height: 1,
    width: '100%',
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  primaryButton: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  card: {
    width: '100%',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  setRowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  setRowText: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginHorizontal: 5,
    fontSize: 16,
    textAlign: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addSetButton: {
    marginTop: 10,
    alignItems: 'center',
    paddingVertical: 10,
  },
  addSetButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  addExerciseButton: {
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  addExerciseButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
