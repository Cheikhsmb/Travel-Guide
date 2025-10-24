
import React from 'react';
import { StyleSheet, ScrollView, View, Text, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { CITIES } from '../../data/cities';

const FEATURED_CITIES = CITIES.slice(0, 3);

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome to Travel Guide!</Text>
      <Text style={styles.subtitle}>Discover amazing destinations around the world.</Text>

      <Text style={styles.sectionTitle}>Featured Cities</Text>
      <View style={styles.citiesGrid}>
        {FEATURED_CITIES.map(city => (
          <Link href={`/city/${city.id}`} key={city.id} asChild>
            <Pressable style={styles.cityCard}>
              <Image source={{ uri: city.imageUrl }} style={styles.cityImage} />
              <View style={styles.cityInfo}>
                <Text style={styles.cityName}>{city.name}</Text>
                <Text style={styles.cityCountry}>{city.country}</Text>
              </View>
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
  },
  citiesGrid: {
    gap: 15,
  },
  cityCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 16,
  },
  cityImage: {
    width: '100%',
    height: 180,
  },
  cityInfo: {
    padding: 12,
  },
  cityName: {
    fontSize: 18,
    fontWeight: '600',
  },
  cityCountry: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});
