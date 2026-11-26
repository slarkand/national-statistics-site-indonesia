// Indonesia by the Numbers — data layer.
// All figures are official releases of Statistics Indonesia (BPS), unless
// noted otherwise. Years are stated next to each figure. GRDP figures are
// rounded estimates from BPS regional accounts, marked "approx." in the UI.
export const DATA = {
  meta: {
    country: 'Indonesia',
    updated: 'November 2026',
    sources: [
      'Statistics Indonesia (BPS) — Population estimates 2024, Census 2020',
      'Statistics Indonesia (BPS) — National accounts (GDP) 2024',
      'Statistics Indonesia (BPS) — Consumer Price Index, December 2024',
      'Statistics Indonesia (BPS) — Labour Force Survey (Sakernas), August 2024',
      'Statistics Indonesia (BPS) — Poverty statistics, March & September 2024',
      'Statistics Indonesia (BPS) — Human Development Index 2024',
      'Statistics Indonesia (BPS) — Regional accounts (GRDP) 2024',
    ],
  },

  // Headline indicators shown on the home dashboard.
  indicators: [
    { id: 'population', label: 'Population', value: '281.6', unit: 'million', year: '2024', note: 'BPS official estimate; 2020 Census: 270.2 million', trend: '+0.8% a year' },
    { id: 'gdp', label: 'Gross Domestic Product', value: 'US$ 1.40', unit: 'trillion', year: '2024', note: 'Rp 22,139 trillion, current prices (BPS)', trend: '+5.03% growth' },
    { id: 'gdpCapita', label: 'GDP per capita', value: 'US$ 4,958', unit: '', year: '2024', note: 'About Rp 78.6 million per person (BPS)', trend: '+4.2% on 2023' },
    { id: 'inflation', label: 'Inflation (CPI, year on year)', value: '1.57', unit: '%', year: 'Dec 2024', note: 'Lowest December reading since 2019 (BPS)', trend: 'Down from 2.61% in 2023' },
    { id: 'unemployment', label: 'Open unemployment rate', value: '4.91', unit: '%', year: 'Aug 2024', note: 'Lowest August reading on record (BPS Sakernas)', trend: 'Down from 5.32% in 2023' },
    { id: 'poverty', label: 'Poverty rate', value: '9.03', unit: '%', year: 'Mar 2024', note: '25.22 million people below the poverty line (BPS)', trend: 'Down from 9.36% in 2023' },
    { id: 'hdi', label: 'Human Development Index', value: '75.02', unit: '', year: '2024', note: 'High human development category (BPS)', trend: '+0.63 points on 2023' },
    { id: 'lifeExpectancy', label: 'Life expectancy at birth', value: '74.15', unit: 'years', year: '2024', note: 'Women 76.0 years, men 72.4 years (BPS)', trend: '+0.15 years on 2023' },
  ],

  // Annual series used by the charts (BPS).
  gdpGrowth: [
    { year: '2019', value: 5.02 }, { year: '2020', value: -2.07 }, { year: '2021', value: 3.69 },
    { year: '2022', value: 5.31 }, { year: '2023', value: 5.05 }, { year: '2024', value: 5.03 },
  ],
  gdpNominal: [
    { year: '2019', value: 10949 }, { year: '2020', value: 10722 }, { year: '2021', value: 11660 },
    { year: '2022', value: 12481 }, { year: '2023', value: 13903 }, { year: '2024', value: 14000 },
  ], // US$ billion, rounded — shown as a chart only; the headline uses US$ 1.396 trillion (BPS/IMF).
  inflation: [
    { year: '2019', value: 2.72 }, { year: '2020', value: 1.68 }, { year: '2021', value: 1.87 },
    { year: '2022', value: 5.51 }, { year: '2023', value: 2.61 }, { year: '2024', value: 1.57 },
  ],
  unemployment: [
    { year: '2019', value: 5.28 }, { year: '2020', value: 7.07 }, { year: '2021', value: 6.49 },
    { year: '2022', value: 5.86 }, { year: '2023', value: 5.32 }, { year: '2024', value: 4.91 },
  ],
  poverty: [
    { year: '2019', value: 9.41 }, { year: '2020', value: 10.19 }, { year: '2021', value: 10.14 },
    { year: '2022', value: 9.54 }, { year: '2023', value: 9.36 }, { year: '2024', value: 9.03 },
  ],

  // GDP by sector, share of GDP, 2024 (BPS).
  gdpSectors: [
    { name: 'Manufacturing', share: 18.7 },
    { name: 'Wholesale & retail trade', share: 13.0 },
    { name: 'Agriculture, forestry & fishing', share: 12.5 },
    { name: 'Construction', share: 10.2 },
    { name: 'Mining & quarrying', share: 8.6 },
    { name: 'Transport & storage', share: 5.2 },
    { name: 'Public administration', share: 4.4 },
    { name: 'Information & communication', share: 4.2 },
    { name: 'Financial & insurance services', share: 4.2 },
    { name: 'Education', share: 3.3 },
  ],

  // Trade, US$ billion (BPS).
  trade: [
    { year: '2020', exports: 163.2, imports: 141.6 },
    { year: '2021', exports: 231.6, imports: 196.2 },
    { year: '2022', exports: 291.9, imports: 237.5 },
    { year: '2023', exports: 258.8, imports: 221.9 },
    { year: '2024', exports: 264.7, imports: 233.7 },
  ],
  tradeNotes: [
    '2024 trade surplus: US$ 31.0 billion (BPS).',
    'Largest export products in 2024: coal, palm oil, iron & steel, nickel products, and natural rubber.',
    'Largest export markets in 2024: China, the United States, Japan, India, and ASEAN partners.',
  ],

  // Age structure 2024 (BPS / UN WPP 2024).
  ageStructure: [
    { group: '0–14 years', share: 24.6 },
    { group: '15–64 years', share: 68.1 },
    { group: '65+ years', share: 7.3 },
  ],
  populationByIsland: [
    { island: 'Java', share: 55.8, note: 'About 157 million people' },
    { island: 'Sumatra', share: 21.9, note: 'About 62 million people' },
    { island: 'Sulawesi', share: 7.4, note: 'About 21 million people' },
    { island: 'Kalimantan', share: 6.1, note: 'About 17 million people' },
    { island: 'Bali & Nusa Tenggara', share: 5.5, note: 'About 15 million people' },
    { island: 'Maluku & Papua', share: 3.3, note: 'About 9 million people' },
  ],
  populationFacts: [
    { label: 'Total fertility rate', value: '2.13', note: '2025 Intercensal Population Survey (SUPAS)' },
    { label: 'Population growth', value: '0.81%', note: 'Per year, 2024 (BPS projection)' },
    { label: 'Population density', value: '149', note: 'People per km², 2024' },
    { label: 'Urban population', value: '58.8%', note: 'Share living in urban areas, 2024' },
    { label: 'Median age', value: '30.0', note: 'Years, 2024 estimate' },
    { label: 'Sex ratio', value: '101.4', note: 'Males per 100 females, 2024' },
    { label: '2020 Census population', value: '270.2M', note: 'Population Census, September 2020' },
    { label: 'Mid-2025 estimate', value: '284.4M', note: 'BPS official projection, mid-2025' },
  ],

  // 38 provinces. Population: BPS official estimate 2024, millions.
  // Area: km² (BPS). GRDP: Rp trillion, 2024, rounded estimates from BPS
  // regional accounts — labelled "approx." in the interface.
  provinces: [
    { slug: 'aceh', name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', population: 5.55, area: 57956, grdp: 270 },
    { slug: 'north-sumatra', name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', population: 15.60, area: 72981, grdp: 1155 },
    { slug: 'west-sumatra', name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', population: 5.80, area: 42012, grdp: 360 },
    { slug: 'riau', name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', population: 6.70, area: 87023, grdp: 1005 },
    { slug: 'riau-islands', name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', population: 2.20, area: 8201, grdp: 340 },
    { slug: 'jambi', name: 'Jambi', capital: 'Jambi', island: 'Sumatra', population: 3.70, area: 50058, grdp: 320 },
    { slug: 'south-sumatra', name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', population: 8.80, area: 91592, grdp: 705 },
    { slug: 'bangka-belitung', name: 'Bangka Belitung Islands', capital: 'Pangkalpinang', island: 'Sumatra', population: 1.55, area: 16424, grdp: 105 },
    { slug: 'bengkulu', name: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatra', population: 2.10, area: 19919, grdp: 95 },
    { slug: 'lampung', name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', population: 9.40, area: 34623, grdp: 480 },
    { slug: 'jakarta', name: 'Jakarta', capital: 'Jakarta', island: 'Java', population: 11.10, area: 664, grdp: 3442 },
    { slug: 'west-java', name: 'West Java', capital: 'Bandung', island: 'Java', population: 50.30, area: 35378, grdp: 2923 },
    { slug: 'banten', name: 'Banten', capital: 'Serang', island: 'Java', population: 11.80, area: 9353, grdp: 1015 },
    { slug: 'central-java', name: 'Central Java', capital: 'Semarang', island: 'Java', population: 37.90, area: 32801, grdp: 1700 },
    { slug: 'yogyakarta', name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', population: 3.70, area: 3133, grdp: 185 },
    { slug: 'east-java', name: 'East Java', capital: 'Surabaya', island: 'Java', population: 41.80, area: 47803, grdp: 3034 },
    { slug: 'bali', name: 'Bali', capital: 'Denpasar', island: 'Bali & Nusa Tenggara', population: 4.45, area: 5780, grdp: 290 },
    { slug: 'west-nusa-tenggara', name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Bali & Nusa Tenggara', population: 5.60, area: 18572, grdp: 200 },
    { slug: 'east-nusa-tenggara', name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Bali & Nusa Tenggara', population: 5.60, area: 48718, grdp: 145 },
    { slug: 'west-kalimantan', name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', population: 5.70, area: 147307, grdp: 340 },
    { slug: 'central-kalimantan', name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', population: 2.85, area: 153564, grdp: 240 },
    { slug: 'south-kalimantan', name: 'South Kalimantan', capital: 'Banjarmasin', island: 'Kalimantan', population: 4.20, area: 38744, grdp: 380 },
    { slug: 'east-kalimantan', name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', population: 3.90, area: 129066, grdp: 960 },
    { slug: 'north-kalimantan', name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', population: 0.74, area: 75467, grdp: 125 },
    { slug: 'north-sulawesi', name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', population: 2.70, area: 13851, grdp: 175 },
    { slug: 'central-sulawesi', name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', population: 3.10, area: 61841, grdp: 310 },
    { slug: 'south-sulawesi', name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', population: 9.50, area: 46717, grdp: 655 },
    { slug: 'southeast-sulawesi', name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', population: 2.80, area: 38067, grdp: 185 },
    { slug: 'west-sulawesi', name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', population: 1.50, area: 16787, grdp: 65 },
    { slug: 'gorontalo', name: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', population: 1.20, area: 11257, grdp: 55 },
    { slug: 'maluku', name: 'Maluku', capital: 'Ambon', island: 'Maluku & Papua', population: 1.90, area: 46914, grdp: 70 },
    { slug: 'north-maluku', name: 'North Maluku', capital: 'Sofifi', island: 'Maluku & Papua', population: 1.40, area: 31982, grdp: 75 },
    { slug: 'west-papua', name: 'West Papua', capital: 'Manokwari', island: 'Maluku & Papua', population: 0.59, area: 64125, grdp: 110 },
    { slug: 'southwest-papua', name: 'Southwest Papua', capital: 'Sorong', island: 'Maluku & Papua', population: 0.63, area: 39167, grdp: 70 },
    { slug: 'papua', name: 'Papua', capital: 'Jayapura', island: 'Maluku & Papua', population: 1.10, area: 82680, grdp: 240 },
    { slug: 'central-papua', name: 'Central Papua', capital: 'Nabire', island: 'Maluku & Papua', population: 1.35, area: 61073, grdp: 120 },
    { slug: 'highland-papua', name: 'Highland Papua', capital: 'Wamena', island: 'Maluku & Papua', population: 1.40, area: 51213, grdp: 45 },
    { slug: 'south-papua', name: 'South Papua', capital: 'Merauke', island: 'Maluku & Papua', population: 0.59, area: 117849, grdp: 60 },
  ],
};
