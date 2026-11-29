/**
 * VayuRakshak AI — Urban Air Monitoring Stations Configuration
 * High-Density Sensor Coordinates across Major Indian Metros
 */

export const URBAN_STATIONS = [
  {
    id: 'delhi-anand-vihar',
    city: 'New Delhi',
    name: 'Anand Vihar Metro Station',
    state: 'Delhi NCR',
    lat: 28.6469,
    lon: 77.3160,
    zoneType: 'High-Density Traffic & Inter-State Transit Hub',
    defaultAqi: 242,
    defaultPm25: 148,
    defaultPm10: 280,
  },
  {
    id: 'delhi-igi',
    city: 'New Delhi',
    name: 'IGI Airport T3 Buffer',
    state: 'Delhi NCR',
    lat: 28.5562,
    lon: 77.1000,
    zoneType: 'Aviation & Highway Corridor',
    defaultAqi: 185,
    defaultPm25: 98,
    defaultPm10: 195,
  },
  {
    id: 'mumbai-bkc',
    city: 'Mumbai',
    name: 'Bandra Kurla Complex (BKC)',
    state: 'Maharashtra',
    lat: 19.0657,
    lon: 72.8687,
    zoneType: 'Commercial Financial District',
    defaultAqi: 156,
    defaultPm25: 72,
    defaultPm10: 138,
  },
  {
    id: 'ahmedabad-maninagar',
    city: 'Ahmedabad',
    name: 'Maninagar Urban Ring',
    state: 'Gujarat',
    lat: 23.0039,
    lon: 72.6029,
    zoneType: 'Industrial-Residential Transition',
    defaultAqi: 168,
    defaultPm25: 84,
    defaultPm10: 142,
  },
  {
    id: 'bengaluru-btm',
    city: 'Bengaluru',
    name: 'BTM Layout Phase 2',
    state: 'Karnataka',
    lat: 12.9166,
    lon: 77.6101,
    zoneType: 'Tech Corridor & Traffic Junction',
    defaultAqi: 82,
    defaultPm25: 28,
    defaultPm10: 64,
  },
  {
    id: 'kolkata-victoria',
    city: 'Kolkata',
    name: 'Victoria Memorial Parkside',
    state: 'West Bengal',
    lat: 22.5448,
    lon: 88.3426,
    zoneType: 'Central Urban Canopy',
    defaultAqi: 178,
    defaultPm25: 92,
    defaultPm10: 164,
  },
  {
    id: 'patna-muradpur',
    city: 'Patna',
    name: 'Muradpur Science College Core',
    state: 'Bihar',
    lat: 25.6207,
    lon: 85.1664,
    zoneType: 'Riverine Gangetic Plain Inversion Zone',
    defaultAqi: 265,
    defaultPm25: 165,
    defaultPm10: 310,
  },
  {
    id: 'lucknow-gomtinagar',
    city: 'Lucknow',
    name: 'Gomti Nagar Clean Arc',
    state: 'Uttar Pradesh',
    lat: 26.8500,
    lon: 81.0000,
    zoneType: 'Urban Residential Complex',
    defaultAqi: 210,
    defaultPm25: 125,
    defaultPm10: 235,
  }
];

export const WHO_LIMITS_24H = {
  pm25: 15.0, // µg/m³
  pm10: 45.0, // µg/m³
  no2: 25.0,  // µg/m³
  so2: 40.0,  // µg/m³
  co: 4.0,    // mg/m³
  o3: 100.0   // µg/m³
};
