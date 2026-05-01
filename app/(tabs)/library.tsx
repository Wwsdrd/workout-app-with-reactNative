import { StyleSheet, View, Text, ScrollView, TextInput } from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function LibraryScreen() {
  const colorScheme = useColorScheme();
  
  return (
    <ScrollView style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: Colors[colorScheme ?? 'light'].primary }]}>Exercise Library</Text>
        
        <View style={[styles.searchContainer, { backgroundColor: Colors[colorScheme ?? 'light'].card }]}>
          <FontAwesome name="search" size={20} color={Colors[colorScheme ?? 'light'].secondary} style={styles.searchIcon} />
          <TextInput 
            style={[styles.searchInput, { color: Colors[colorScheme ?? 'light'].text }]}
            placeholder="Search exercises..."
            placeholderTextColor={Colors[colorScheme ?? 'light'].secondary}
          />
        </View>

        <View style={[styles.separator, { backgroundColor: Colors[colorScheme ?? 'light'].secondary }]} />
        
        {/* Mock content for Library */}
        {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'].map((category) => (
          <View key={category} style={[styles.categoryCard, { backgroundColor: Colors[colorScheme ?? 'light'].card }]}>
            <Text style={[styles.categoryTitle, { color: Colors[colorScheme ?? 'light'].text }]}>{category}</Text>
            <FontAwesome name="chevron-right" size={20} color={Colors[colorScheme ?? 'light'].primary} />
          </View>
        ))}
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
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    width: '100%',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  separator: {
    marginVertical: 20,
    height: 1,
    width: '80%',
  },
  categoryCard: {
    flexDirection: 'row',
    width: '100%',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
