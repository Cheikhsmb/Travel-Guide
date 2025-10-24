import React, { useState } from 'react';
import { FlatList, StyleSheet, View, TextInput, Text, Pressable, Image } from 'react-native';
import { Link } from 'expo-router';
import { CITIES } from '../../data/cities';

export default function ExploreScreen() {
  const [search, setSearch] = useState('');

  const filteredCities = CITIES.filter(city =>
    city.name.toLowerCase().includes(search.toLowerCase()) ||
    city.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explore Cities</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Search cities..."
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filteredCities}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Link href={`/city/${item.id}`} asChild>
            <Pressable style={styles.card}>
              <Image source={{ uri: item.imageUrl }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.country}>{item.country}</Text>
                <Text style={styles.attractions}>{item.attractions.length} attractions</Text>
              </View>
            </Pressable>
          </Link>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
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
    marginBottom: 12,
  },
  searchBar: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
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
    width: 100,
    height: 100,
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
  attractions: {
    fontSize: 12,
    color: '#888',
    marginTop: 6,
  },
});
