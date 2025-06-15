
export interface CountryData {
  countryName: string;
  currencySymbol: string;
  pppRatio: number;
  currencyCode: string;
}

export const countries: CountryData[] = [
  { countryName: 'India', currencySymbol: '₹', pppRatio: 21.83, currencyCode: 'INR' },
  { countryName: 'Brazil', currencySymbol: 'R$', pppRatio: 2.26, currencyCode: 'BRL' },
  { countryName: 'United Kingdom', currencySymbol: '£', pppRatio: 0.79, currencyCode: 'GBP' },
  { countryName: 'Japan', currencySymbol: '¥', pppRatio: 109.53, currencyCode: 'JPY' },
  { countryName: 'Australia', currencySymbol: '$', pppRatio: 1.45, currencyCode: 'AUD' },
  { countryName: 'Canada', currencySymbol: '$', pppRatio: 1.25, currencyCode: 'CAD' },
  { countryName: 'China', currencySymbol: '¥', pppRatio: 4.17, currencyCode: 'CNY' },
];
