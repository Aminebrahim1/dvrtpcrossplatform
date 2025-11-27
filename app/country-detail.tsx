import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Country } from '../src/types/country';

export default function CountryDetailPage() {
  const { country } = useLocalSearchParams();
  const countryData: Country = JSON.parse(country as string);

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{
          uri: `https://www.countryflags.com/wp-content/uploads/${countryData.nom.toLowerCase()}-flag-png-large.png`,
        }}
        style={styles.flag}
        defaultSource={{ uri: 'https://via.placeholder.com/300x200/cccccc/969696?text=Drapeau' }}
      />
      
      <View style={styles.infoContainer}>
        <InfoRow label="Capitale" value={countryData.capitale} />
        <InfoRow label="Population" value={countryData.population} />
        <InfoRow label="Superficie" value={countryData.superficie} />
        <InfoRow label="Langue(s) officielle(s)" value={countryData.langues} />
      </View>
    </ScrollView>
  );
}

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  flag: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    backgroundColor: 'white',
  },
  infoContainer: {
    padding: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'white',
    paddingHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  value: {
    fontSize: 16,
    color: '#666',
  },
});