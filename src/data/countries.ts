
export interface CountryData {
  countryName: string;
  currencySymbol: string;
  pppRatio: number;
  currencyCode: string;
  flag: string;
}

export const countries: CountryData[] = [
  { countryName: 'India', currencySymbol: '₹', pppRatio: 21.83, currencyCode: 'INR', flag: '🇮🇳' },
  { countryName: 'Brazil', currencySymbol: 'R$', pppRatio: 2.26, currencyCode: 'BRL', flag: '🇧🇷' },
  { countryName: 'United Kingdom', currencySymbol: '£', pppRatio: 0.79, currencyCode: 'GBP', flag: '🇬🇧' },
  { countryName: 'Japan', currencySymbol: '¥', pppRatio: 109.53, currencyCode: 'JPY', flag: '🇯🇵' },
  { countryName: 'Australia', currencySymbol: '$', pppRatio: 1.45, currencyCode: 'AUD', flag: '🇦🇺' },
  { countryName: 'Canada', currencySymbol: '$', pppRatio: 1.25, currencyCode: 'CAD', flag: '🇨🇦' },
  { countryName: 'China', currencySymbol: '¥', pppRatio: 4.17, currencyCode: 'CNY', flag: '🇨🇳' },
];
