import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { Country } from '../types/country';

type CountryDetailPageProps = {
  route: RouteProp<RootStackParamList, 'CountryDetail'>;
  navigation: StackNavigationProp<RootStackParamList, 'CountryDetail'>;
};

const CountryDetailPage: React.FC<CountryDetailPageProps> = ({ route, navigation }) => {
  const { country } = route.params;

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: country.nom,
    });
  }, [navigation, country]);

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{
          uri: `https://www.countryflags.com/wp-content/uploads/${country.nom.toLowerCase()}-flag-png-large.png`,
        }}
        style={styles.flag}
        defaultSource={require('../../assets/images/placeholder-flag.png')}
      />
      
      <View style={styles.infoContainer}>
        <InfoRow label="Capitale" value={country.capitale} />
        <InfoRow label="Population" value={country.population} />
        <InfoRow label="Superficie" value={country.superficie} />
        <InfoRow label="Langue(s) officielle(s)" value={country.langues} />
      </View>
    </ScrollView>
  );
};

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

export default CountryDetailPage;