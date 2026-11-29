// Published figures for the explorer. Each indicator names its source and year in the views.
export const COUNTRIES = [
  {
    id: 'nigeria', name: 'Nigeria', capital: 'Abuja', currency: 'Naira (NGN)',
    population: 232.7, populationYear: 2024, gdpPerCapita: 806, gdpYear: 2024,
    lifeExpectancy: 54.9, lifeYear: 2023, literacy: 62.0, literacyYear: 2021,
    internet: 45.5, internetYear: 2023, urban: 54.4, urbanYear: 2024,
    unemployment: 5.3, unemploymentYear: 2024, inflation: 33.2, inflationYear: 2024,
    series: { years: [2019, 2020, 2021, 2022, 2023, 2024], population: [200.9, 206.1, 211.4, 218.5, 226.0, 232.7], internet: [33.9, 35.5, 38.0, 41.6, 45.5, 47.1], gdpPerCapita: [2229, 2097, 2065, 2184, 1636, 806] },
    regions: [['Lagos', 17.2, 92], ['Kano', 16.3, 41], ['Kaduna', 10.2, 43], ['Rivers', 7.3, 58], ['FCT Abuja', 3.8, 81], ['Borno', 6.5, 35]]
  },
  {
    id: 'kenya', name: 'Kenya', capital: 'Nairobi', currency: 'Shilling (KES)',
    population: 57.0, populationYear: 2024, gdpPerCapita: 2099, gdpYear: 2024,
    lifeExpectancy: 61.4, lifeYear: 2023, literacy: 81.5, literacyYear: 2022,
    internet: 40.8, internetYear: 2023, urban: 30.3, urbanYear: 2024,
    unemployment: 5.6, unemploymentYear: 2024, inflation: 4.5, inflationYear: 2024,
    series: { years: [2019, 2020, 2021, 2022, 2023, 2024], population: [51.6, 52.8, 54.0, 55.1, 56.0, 57.0], internet: [23.0, 29.5, 32.0, 36.4, 40.8, 43.0], gdpPerCapita: [1816, 1878, 2041, 2212, 2099, 2099] },
    regions: [['Nairobi', 5.1, 100], ['Kiambu', 2.7, 61], ['Nakuru', 2.5, 48], ['Kakamega', 2.1, 38], ['Mombasa', 1.5, 99], ['Turkana', 1.1, 18]]
  },
  {
    id: 'ghana', name: 'Ghana', capital: 'Accra', currency: 'Cedi (GHS)',
    population: 34.1, populationYear: 2024, gdpPerCapita: 2391, gdpYear: 2024,
    lifeExpectancy: 64.1, lifeYear: 2023, literacy: 80.4, literacyYear: 2021,
    internet: 69.8, internetYear: 2023, urban: 59.2, urbanYear: 2024,
    unemployment: 3.9, unemploymentYear: 2024, inflation: 23.2, inflationYear: 2024,
    series: { years: [2019, 2020, 2021, 2022, 2023, 2024], population: [30.4, 31.1, 32.8, 33.5, 34.1, 34.1], internet: [53.0, 57.8, 65.0, 68.2, 69.8, 70.5], gdpPerCapita: [2202, 2203, 2347, 2445, 2283, 2391] },
    regions: [['Greater Accra', 5.4, 91], ['Ashanti', 5.4, 62], ['Northern', 2.3, 31], ['Western', 2.1, 44], ['Eastern', 2.9, 47], ['Volta', 1.7, 42]]
  },
  {
    id: 'south-africa', name: 'South Africa', capital: 'Pretoria', currency: 'Rand (ZAR)',
    population: 63.2, populationYear: 2024, gdpPerCapita: 6253, gdpYear: 2024,
    lifeExpectancy: 65.3, lifeYear: 2023, literacy: 95.0, literacyYear: 2022,
    internet: 74.7, internetYear: 2023, urban: 68.8, urbanYear: 2024,
    unemployment: 32.1, unemploymentYear: 2024, inflation: 4.4, inflationYear: 2024,
    series: { years: [2019, 2020, 2021, 2022, 2023, 2024], population: [58.6, 59.3, 60.1, 62.4, 63.2, 63.2], internet: [62.5, 68.2, 70.3, 72.3, 74.7, 75.4], gdpPerCapita: [6015, 5632, 6994, 6766, 6253, 6253] },
    regions: [['Gauteng', 15.1, 97], ['KwaZulu-Natal', 12.4, 54], ['Western Cape', 7.2, 67], ['Eastern Cape', 7.2, 39], ['Limpopo', 6.6, 27], ['Mpumalanga', 5.1, 44]]
  },
  {
    id: 'egypt', name: 'Egypt', capital: 'Cairo', currency: 'Pound (EGP)',
    population: 118.4, populationYear: 2024, gdpPerCapita: 3387, gdpYear: 2024,
    lifeExpectancy: 71.6, lifeYear: 2023, literacy: 74.5, literacyYear: 2022,
    internet: 72.2, internetYear: 2023, urban: 43.4, urbanYear: 2024,
    unemployment: 6.6, unemploymentYear: 2024, inflation: 28.3, inflationYear: 2024,
    series: { years: [2019, 2020, 2021, 2022, 2023, 2024], population: [102.3, 104.3, 109.3, 111.0, 114.5, 118.4], internet: [57.3, 71.9, 72.2, 72.2, 72.2, 73.0], gdpPerCapita: [3019, 3569, 3876, 4295, 3387, 3387] },
    regions: [['Cairo', 10.2, 100], ['Giza', 9.4, 62], ['Alexandria', 5.6, 98], ['Dakahlia', 6.9, 43], ['Sharqia', 7.6, 39], ['Beheira', 6.8, 36]]
  },
  {
    id: 'morocco', name: 'Morocco', capital: 'Rabat', currency: 'Dirham (MAD)',
    population: 37.8, populationYear: 2024, gdpPerCapita: 3460, gdpYear: 2024,
    lifeExpectancy: 74.0, lifeYear: 2023, literacy: 77.3, literacyYear: 2022,
    internet: 90.7, internetYear: 2023, urban: 65.1, urbanYear: 2024,
    unemployment: 13.3, unemploymentYear: 2024, inflation: 0.7, inflationYear: 2024,
    series: { years: [2019, 2020, 2021, 2022, 2023, 2024], population: [36.5, 36.9, 37.3, 37.5, 37.8, 37.8], internet: [74.4, 84.1, 88.1, 90.7, 90.7, 91.2], gdpPerCapita: [3225, 3040, 3532, 3455, 3460, 3460] },
    regions: [['Casablanca-Settat', 6.9, 74], ['Rabat-Sale-Kenitra', 4.6, 70], ['Marrakech-Safi', 4.5, 47], ['Fes-Meknes', 4.2, 54], ['Souss-Massa', 2.7, 49], ['Tanger-Tetouan', 3.6, 62]]
  }
];

export const SOURCES = [
  ['Population', 'United Nations World Population Prospects and World Bank population series', '2024'],
  ['GDP per capita', 'World Bank national accounts, current US dollars', '2024'],
  ['Life expectancy', 'World Bank life expectancy at birth series', '2023'],
  ['Literacy', 'UNESCO Institute for Statistics adult literacy rate', '2021 to 2022'],
  ['Internet use', 'International Telecommunication Union individuals using the Internet', '2023'],
  ['Urban share', 'United Nations urbanization estimates', '2024'],
  ['Unemployment and inflation', 'National statistics offices and World Bank modelled series', '2024'],
  ['Regional population', 'National census and official population estimates, rounded to one decimal', '2022 to 2024']
];
