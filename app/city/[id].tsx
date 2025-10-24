import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CITIES, City } from '../../data/cities';

export default function CityDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const city = CITIES.find((c: City) => c.id === id);

  if (!city) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>City not found</Text>
        <Text style={styles.link} onPress={() => router.back()}>
          Go Back
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: city.imageUrl }} style={styles.image} />
      <Text style={styles.name}>{city.name}</Text>
      <Text style={styles.country}>{city.country}</Text>
      <Text style={styles.description}>{city.longDescription || city.description}</Text>
      <Text style={styles.attractionsTitle}>Top Attractions:</Text>
      {city.attractions.map((attraction: string, idx: number) => (
        <Text key={idx} style={styles.attraction}>• {attraction}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  country: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    marginBottom: 16,
    color: '#444',
  },
  attractionsTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  attraction: {
    fontSize: 16,
    marginBottom: 4,
    color: '#333',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  error: {
    fontSize: 20,
    color: 'red',
    marginBottom: 12,
  },
  link: {
    color: '#007AFF',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
