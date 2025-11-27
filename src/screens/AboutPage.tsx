import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AboutPage: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>À propos</Text>
      <Text style={styles.description}>
        Cette application Atlas Géographique vous permet de découvrir des informations 
        sur différents pays du monde.
      </Text>
      <Text style={styles.version}>Version 1.0</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
    color: '#666',
  },
  version: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default AboutPage;