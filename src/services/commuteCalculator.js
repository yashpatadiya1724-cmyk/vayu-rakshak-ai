/**
 * VayuRakshak AI — Low-Emission Commute & Respiratory Dose Engine
 * Computes personalized particulate intake (PM2.5 microgram dose) and transit emissions
 */

export const TRANSIT_MODES = [
  {
    id: 'metro',
    name: 'Metro Rail (Air-Filtered)',
    nameHi: 'मेट्रो रेल (एयर-फ़िल्टर्ड)',
    exposureFactor: 0.20, // 80% filtration efficiency inside sealed underground/overhead cars
    co2PerKm: 0.015,     // kg CO2e / km
    ventilationRateM3Hr: 0.55,
    icon: 'subway',
    color: '#10B981'
  },
  {
    id: 'ac_bus',
    name: 'Electric / AC Bus',
    nameHi: 'इलेक्ट्रिक / एसी बस',
    exposureFactor: 0.38,
    co2PerKm: 0.035,
    ventilationRateM3Hr: 0.65,
    icon: 'directions_bus',
    color: '#3B82F6'
  },
  {
    id: 'car_pool',
    name: 'Car with Recirculated AC',
    nameHi: 'कार (रीसर्कुलेटेड एसी के साथ)',
    exposureFactor: 0.30,
    co2PerKm: 0.095,
    ventilationRateM3Hr: 0.60,
    icon: 'directions_car',
    color: '#F59E0B'
  },
  {
    id: 'two_wheeler',
    name: 'Motorcycle / Scooter (Open Road)',
    nameHi: 'मोटरसाइकिल / स्कूटर (खुली सड़क)',
    exposureFactor: 1.00, // 100% direct highway smog exposure
    co2PerKm: 0.055,
    ventilationRateM3Hr: 1.10,
    icon: 'two_wheeler',
    color: '#EF4444'
  },
  {
    id: 'cycle',
    name: 'Bicycle / Walking (Strenuous)',
    nameHi: 'साइकिल / पैदल यात्रा (अधिक सांस दर)',
    exposureFactor: 0.95,
    co2PerKm: 0.000,
    ventilationRateM3Hr: 2.40, // Elevated breathing rate increases total particulate dose
    icon: 'directions_bike',
    color: '#A855F7'
  }
];

/**
 * Calculates total inhaled PM2.5 particulate dose:
 * Dose (µg) = Ventilation Rate (m³/hr) * Duration (hr) * PM2.5 Concentration (µg/m³) * Exposure Factor
 */
export function calculateInhaledDose(pm25Concentration, distanceKm = 10, modeId = 'two_wheeler') {
  const mode = TRANSIT_MODES.find(m => m.id === modeId) || TRANSIT_MODES[3];
  
  // Average urban travel speed (km/h) by mode
  const speeds = {
    metro: 32,
    ac_bus: 18,
    car_pool: 22,
    two_wheeler: 26,
    cycle: 14
  };

  const speed = speeds[modeId] || 20;
  const durationHours = distanceKm / speed;
  const rawExposure = mode.ventilationRateM3Hr * durationHours * Number(pm25Concentration);
  const effectiveDoseUg = Number((rawExposure * mode.exposureFactor).toFixed(1));
  const carbonFootprintKg = Number((distanceKm * mode.co2PerKm).toFixed(2));

  // Compare against dirty baseline (open 2-wheeler)
  const baselineDose = Number((1.10 * (distanceKm / 26) * Number(pm25Concentration) * 1.0).toFixed(1));
  const doseAvoidedUg = Math.max(0, Number((baselineDose - effectiveDoseUg).toFixed(1)));

  return {
    modeId,
    modeName: mode.name,
    distanceKm,
    durationMinutes: Math.round(durationHours * 60),
    inhaledDoseUg: effectiveDoseUg,
    carbonFootprintKg,
    doseAvoidedUg,
    exposureFactor: mode.exposureFactor,
    safetyRating: effectiveDoseUg < 30 ? 'SAFE' : (effectiveDoseUg < 80 ? 'MODERATE' : 'HAZARDOUS')
  };
}

/**
 * Recommends optimal travel shift to minimize toxic smog inhalation.
 */
export function getCommuteShiftRecommendation(distanceKm, currentPm25) {
  const metroDose = calculateInhaledDose(currentPm25, distanceKm, 'metro');
  const bikeDose = calculateInhaledDose(currentPm25, distanceKm, 'two_wheeler');

  const doseDiff = Number((bikeDose.inhaledDoseUg - metroDose.inhaledDoseUg).toFixed(1));
  const reductionPercent = Math.round((doseDiff / (bikeDose.inhaledDoseUg || 1)) * 100);

  return {
    recommendedMode: 'Metro Rail',
    reductionPercent: Math.max(0, reductionPercent),
    doseReductionUg: Math.max(0, doseDiff),
    co2SavedKg: Number((bikeDose.carbonFootprintKg - metroDose.carbonFootprintKg).toFixed(2)),
    advice: `Switching a ${distanceKm} km commute from Two-Wheeler to Metro Rail reduces toxic PM2.5 lung exposure by ${reductionPercent}%.`
  };
}
