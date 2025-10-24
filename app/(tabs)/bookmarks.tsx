import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { CITIES, City } from '../../data/cities';

// Sample: first two cities as bookmarks
const BOOKMARKED = CITIES.slice(0, 2);

export default function BookmarksScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bookmarks</Text>
      <Text style={styles.subtitle}>This screen would show your saved cities.</Text>
      {BOOKMARKED.map((city: City, idx: number) => (
        <View key={city.id} style={styles.card}>
          <Image source={{ uri: city.imageUrl }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{city.name}</Text>
            <Text style={styles.country}>{city.country}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  country: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
});
