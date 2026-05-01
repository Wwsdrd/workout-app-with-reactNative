import { StyleSheet, View, Text, ScrollView } from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useWorkout, Workout } from '@/components/WorkoutContext';

export default function HistoryScreen() {
  const colorScheme = useColorScheme();
  const { history } = useWorkout();

  const calculateVolume = (workout: Workout) => {
    let total = 0;
    workout.exercises.forEach(ex => {
      ex.sets.forEach(set => {
        if (set.completed && set.weight && set.reps) {
          total += parseFloat(set.weight) * parseInt(set.reps, 10);
        }
      });
    });
    return total;
  };

  const calculateDuration = (workout: Workout) => {
    if (!workout.endTime) return 'Unknown';
    const diffMs = workout.endTime.getTime() - workout.startTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: Colors[colorScheme ?? 'light'].primary }]}>Past Workouts</Text>
        <View style={[styles.separator, { backgroundColor: Colors[colorScheme ?? 'light'].secondary }]} />
        
        {history.length === 0 ? (
          <Text style={[styles.emptyText, { color: Colors[colorScheme ?? 'light'].secondary }]}>
            No workouts completed yet. Head to the Track tab to get started!
          </Text>
        ) : (
          history.map((item) => (
            <View key={item.id} style={[styles.card, { backgroundColor: Colors[colorScheme ?? 'light'].card }]}>
              <Text style={[styles.cardTitle, { color: Colors[colorScheme ?? 'light'].text }]}>
                Workout
              </Text>
              <Text style={[styles.cardText, { color: Colors[colorScheme ?? 'light'].text }]}>
                Date: {item.startTime.toLocaleDateString()}
              </Text>
              <Text style={[styles.cardText, { color: Colors[colorScheme ?? 'light'].text }]}>
                Duration: {calculateDuration(item)}
              </Text>
              <Text style={[styles.cardText, { color: Colors[colorScheme ?? 'light'].text }]}>
                Volume: {calculateVolume(item).toLocaleString()} lbs
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 20,
    height: 1,
    width: '80%',
  },
  card: {
    width: '100%',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    marginBottom: 5,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
    fontStyle: 'italic',
  },
});
