import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { RootStackParamList, RootDrawerParamList } from '../types/navigation';
import { countries } from '../data/countries';
import { Country } from '../types/country';

type CountriesPageProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Countries'> &
    DrawerNavigationProp<RootDrawerParamList, 'Countries'>;
};

const CountriesPage: React.FC<CountriesPageProps> = ({ navigation }) => {
  const renderCountryItem = ({ item }: { item: Country }) => (
    <TouchableOpacity
      style={styles.countryItem}
      onPress={() => navigation.navigate('CountryDetail', { country: item })}
    >
      <Image
        source={{
          uri: `https://www.countryflags.com/wp-content/uploads/${item.nom.toLowerCase()}-flag-png-large.png`,
        }}
        style={styles.flag}
        defaultSource={require('../../assets/images/placeholder-flag.png')}
      />
      <Text style={styles.countryName}>{item.nom}</Text>
    </TouchableOpacity>
  );

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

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
};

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
  menuIcon: {
    fontSize: 20,
    paddingHorizontal: 15,
    color: '#333',
  },
});

export default CountriesPage;