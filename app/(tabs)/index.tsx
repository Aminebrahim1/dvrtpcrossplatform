import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function WelcomePage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Atlas Géographique</Text>
      
      {/* Option 1: Image en ligne */}
      <Image 
        source={{ uri: 'https://png.pngtree.com/png-clipart/20231222/original/pngtree-earth-globe-3d-illustration-isolated-png-image_13911708.png' }} 
        style={styles.image}
        resizeMode="contain"
      />
      
      {/* Option 2: Icône vectorielle (décommentez si vous préférez) */}
      {/*
      <View style={styles.iconContainer}>
        <Ionicons name="globe" size={100} color="#2196F3" />
      </View>
      */}
      
      <Text style={styles.welcomeText}>Découvrez les pays du monde</Text>
      
      <Link href="/countries" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Explorer</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#020860ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  image: {
    width: 300,
    height: 200,
    marginBottom: 30,
  },
  iconContainer: {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#e3f2fd',
    borderRadius: 75,
  },
  welcomeText: {
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center',
    color: '#666',
  },
  button: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});