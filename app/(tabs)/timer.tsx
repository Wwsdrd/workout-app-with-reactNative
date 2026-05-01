import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function TimerScreen() {
  const colorScheme = useColorScheme();
  
  return (
    <View style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
      <Text style={[styles.title, { color: Colors[colorScheme ?? 'light'].primary }]}>Rest Timer</Text>
      <View style={[styles.separator, { backgroundColor: Colors[colorScheme ?? 'light'].secondary }]} />
      
      {/* Mock content for Timer */}
      <View style={styles.timerCircle}>
        <Text style={[styles.timerText, { color: Colors[colorScheme ?? 'light'].text }]}>01:30</Text>
      </View>
      
      <View style={styles.controls}>
        <TouchableOpacity style={[styles.button, { backgroundColor: Colors[colorScheme ?? 'light'].secondary }]}>
          <FontAwesome name="minus" size={20} color={Colors[colorScheme ?? 'light'].primary} />
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.playButton, { backgroundColor: Colors[colorScheme ?? 'light'].primary }]}>
          <FontAwesome name="play" size={30} color={Colors[colorScheme ?? 'light'].background} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { backgroundColor: Colors[colorScheme ?? 'light'].secondary }]}>
          <FontAwesome name="plus" size={20} color={Colors[colorScheme ?? 'light'].primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  timerCircle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 10,
    borderColor: '#FF4500',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 50,
  },
  timerText: {
    fontSize: 64,
    fontWeight: 'bold',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '80%',
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
