import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

type WelcomePageProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Welcome'>;
};

const WelcomePage: React.FC<WelcomePageProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Atlas Géographique</Text>
      
      <Image 
        source={require('../../assets/images/world-map.png')} 
        style={styles.image}
        resizeMode="contain"
      />
      
      <Text style={styles.welcomeText}>Découvrez les pays du monde</Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Countries')}
      >
        <Text style={styles.buttonText}>Explorer</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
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

export default WelcomePage;