import { Country } from './country';

export type RootStackParamList = {
  Welcome: undefined;
  Countries: undefined;
  CountryDetail: { country: Country };
  About: undefined;
};

export type RootDrawerParamList = {
  Countries: undefined;
  About: undefined;
};