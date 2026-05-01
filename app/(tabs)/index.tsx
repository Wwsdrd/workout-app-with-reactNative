import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useWorkout } from '@/components/WorkoutContext';

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const { workout, history } = useWorkout();

  const Widget = ({ title, icon, route, value, subtitle }: { title: string, icon: any, route: any, value: string, subtitle: string }) => (
    <TouchableOpacity 
      style={[styles.widget, { backgroundColor: Colors[colorScheme ?? 'light'].card }]}
      onPress={() => router.push(route)}
    >
      <View style={styles.widgetHeader}>
        <FontAwesome name={icon} size={24} color={Colors[colorScheme ?? 'light'].primary} />
        <Text style={[styles.widgetTitle, { color: Colors[colorScheme ?? 'light'].text }]}>{title}</Text>
      </View>
      <View style={styles.widgetBody}>
        <Text style={[styles.widgetValue, { color: Colors[colorScheme ?? 'light'].primary }]}>{value}</Text>
        <Text style={[styles.widgetSubtitle, { color: Colors[colorScheme ?? 'light'].secondary }]}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: Colors[colorScheme ?? 'light'].text }]}>Welcome back,</Text>
        <Text style={[styles.name, { color: Colors[colorScheme ?? 'light'].primary }]}>Athlete</Text>
      </View>

      <View style={styles.widgetsContainer}>
        <View style={styles.row}>
          <Widget 
            title="Track" 
            icon="play-circle" 
            route="/track" 
            value={workout ? 'Active' : 'Ready'} 
            subtitle={workout ? 'Workout in progress' : 'Start a new session'} 
          />
          <Widget 
            title="History" 
            icon="history" 
            route="/history" 
            value={history.length.toString()} 
            subtitle="Total workouts" 
          />
        </View>
        <View style={styles.row}>
          <Widget 
            title="Timer" 
            icon="clock-o" 
            route="/timer" 
            value="01:30" 
            subtitle="Next rest period" 
          />
          <Widget 
            title="Library" 
            icon="book" 
            route="/library" 
            value="150+" 
            subtitle="Exercises available" 
          />
        </View>
      </View>
      
      <View style={styles.recentSection}>
        <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? 'light'].text }]}>Current Focus</Text>
        <View style={[styles.focusCard, { backgroundColor: Colors[colorScheme ?? 'light'].primary }]}>
          <Text style={[styles.focusTitle, { color: Colors[colorScheme ?? 'light'].background }]}>
            {workout ? 'In Progress' : 'Time to Lift'}
          </Text>
          <Text style={[styles.focusSubtitle, { color: Colors[colorScheme ?? 'light'].background }]}>
            {workout ? `${workout.exercises.length} Exercises added` : 'Start tracking to see progress'}
          </Text>
          <TouchableOpacity 
            style={[styles.startButton, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}
            onPress={() => router.push('/track')}
          >
            <Text style={[styles.startButtonText, { color: Colors[colorScheme ?? 'light'].primary }]}>
              {workout ? 'Resume' : 'Start Now'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    marginTop: 20,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '600',
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 5,
  },
  widgetsContainer: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  widget: {
    width: '48%',
    padding: 15,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  widgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  widgetTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  widgetBody: {
    marginTop: 5,
  },
  widgetValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  widgetSubtitle: {
    fontSize: 12,
    marginTop: 5,
  },
  recentSection: {
    padding: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  focusCard: {
    padding: 20,
    borderRadius: 20,
    shadowColor: '#FF4500',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  focusTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  focusSubtitle: {
    fontSize: 16,
    marginTop: 5,
    opacity: 0.9,
  },
  startButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  startButtonText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});
