import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Link } from 'expo-router';
import { countries } from '../src/data/countries';
import { Country } from '../src/types/country';

export default function CountriesPage() {
  const renderCountryItem = ({ item }: { item: Country }) => (
    <Link href={{
      pathname: "/country-detail",
      params: { country: JSON.stringify(item) }
    }} asChild>
      <TouchableOpacity style={styles.countryItem}>
        <Image
          source={{
            uri: `https://www.countryflags.com/wp-content/uploads/${item.nom.toLowerCase()}-flag-png-large.png`,
          }}
          style={styles.flag}
          defaultSource={{ uri: 'https://via.placeholder.com/40x25/cccccc/969696?text=?' }}
        />
        <Text style={styles.countryName}>{item.nom}</Text>
      </TouchableOpacity>
    </Link>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={countries}
        renderItem={renderCountryItem}
        keyExtractor={(item) => item.nom}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    flex: 1,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'white',
  },
  flag: {
    width: 40,
    height: 25,
    marginRight: 15,
    borderRadius: 3,
  },
  countryName: {
    fontSize: 16,
    color: '#333',
  },
});