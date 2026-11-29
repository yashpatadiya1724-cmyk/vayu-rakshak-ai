/**
 * VayuRakshak AI — Automated Test Suite
 * Validates Atmospheric Science Formulas, AQI Breakpoints & AI Advisory Engine
 */

import assert from 'node:assert';
import {
  calculateAqiCategory,
  calculateWhoRatio,
  findSafeOutdoorWindows,
  generateHourlyCurve
} from '../src/services/aqiService.js';

import {
  VULNERABLE_PROFILES,
  INDOOR_HACKS,
  generateAiSmogAdvisory
} from '../src/services/advisoryEngine.js';

import {
  TRANSIT_MODES,
  calculateInhaledDose,
  getCommuteShiftRecommendation
} from '../src/services/commuteCalculator.js';

import { URBAN_STATIONS, WHO_LIMITS_24H } from '../src/config/stations.js';

console.log('====================================================');
console.log('🍃 VAYURAKSHAK AI: URBAN SMOG ASSISTANT TEST SUITE');
console.log('Hack2skill / PromptWars Virtual Challenge 6 Verification');
console.log('====================================================\n');

let passedTests = 0;
let failedTests = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    failedTests++;
  }
}

// SUITE 1: AQI BREAKPOINTS & WHO STANDARDS
console.log('--- Suite 1: AQI Category Breakpoints & WHO Compliance ---');

runTest('Classifies low AQI (0-50) as Good', () => {
  const cat = calculateAqiCategory(35);
  assert.strictEqual(cat.label, 'Good');
  assert.strictEqual(cat.color, '#10B981');
});

runTest('Classifies moderate AQI (51-100) as Moderate', () => {
  const cat = calculateAqiCategory(82);
  assert.strictEqual(cat.label, 'Moderate');
  assert.strictEqual(cat.color, '#EAB308');
});

runTest('Classifies winter smog AQI (168) as Unhealthy', () => {
  const cat = calculateAqiCategory(168);
  assert.strictEqual(cat.label, 'Unhealthy');
  assert.strictEqual(cat.color, '#EF4444');
});

runTest('Classifies severe hazardous smog (350) as Hazardous', () => {
  const cat = calculateAqiCategory(350);
  assert(cat.label.includes('Hazardous'));
  assert.strictEqual(cat.color, '#881337');
});

runTest('Calculates WHO ratio correctly for PM2.5 (15 µg/m³ limit)', () => {
  const who = calculateWhoRatio('pm25', 84);
  assert.strictEqual(who.ratio, 5.6);
  assert.strictEqual(who.isExceeded, true);
  assert.strictEqual(who.limit, 15.0);
});

runTest('Calculates WHO ratio correctly for PM10 (45 µg/m³ limit)', () => {
  const who = calculateWhoRatio('pm10', 142);
  assert.strictEqual(who.ratio, 3.2);
  assert.strictEqual(who.isExceeded, true);
  assert.strictEqual(who.limit, 45.0);
});

// SUITE 2: DISPERSION FORECAST & SAFE WINDOWS
console.log('\n--- Suite 2: Hourly Dispersion & Safe Outdoor Windows ---');

runTest('Hourly dispersion curve produces 24 hours with midday dip', () => {
  const curve = generateHourlyCurve(160);
  assert.strictEqual(curve.length, 24);
  // Midday hours (12 PM - 3 PM) should have lower AQI than morning inversion (6 AM - 8 AM)
  assert(curve[14] < curve[6], `2 PM AQI (${curve[14]}) must be lower than 6 AM AQI (${curve[6]})`);
});

runTest('findSafeOutdoorWindows correctly isolates lowest AQI hours', () => {
  const mockHourly = [200, 210, 220, 230, 240, 250, 260, 220, 180, 150, 120, 95, 75, 68, 70, 80, 95, 130, 160, 190, 210, 220, 205, 195];
  const windows = findSafeOutdoorWindows(mockHourly);
  assert(windows.safeHours.includes(13), '1 PM should be in safe window');
  assert(windows.peakSmogHours.includes(6), '6 AM should be in peak smog window');
  assert.strictEqual(windows.lowestAqi, 68);
});

// SUITE 3: BILINGUAL AI ADVISORY & PROFILES
console.log('\n--- Suite 3: Vulnerable Profiles & Bilingual AI Engine ---');

runTest('Vulnerable profiles catalog contains all required archetypes', () => {
  assert(VULNERABLE_PROFILES.infant, 'Infant profile required');
  assert(VULNERABLE_PROFILES.elderly, 'Elderly profile required');
  assert(VULNERABLE_PROFILES.asthmatic, 'Asthmatic profile required');
  assert(VULNERABLE_PROFILES.commuter, 'Commuter profile required');
  assert(VULNERABLE_PROFILES.asthmatic.precautions.length >= 3);
});

runTest('Indoor air hacks catalog contains DIY Corsi-Rosenthal and HEPA', () => {
  const corsi = INDOOR_HACKS.find(h => h.id === 'corsi-box');
  const hepa = INDOOR_HACKS.find(h => h.id === 'hepa-medium');
  assert(corsi, 'DIY Corsi-Rosenthal box required');
  assert(hepa, 'HEPA purifier hack required');
});

runTest('generateAiSmogAdvisory generates non-empty English & Hindi text', () => {
  const advisory = generateAiSmogAdvisory(180, 'asthmatic', 'New Delhi');
  assert(advisory.english.length > 50, 'English advisory must be substantial');
  assert(advisory.hindi.length > 30, 'Hindi advisory must be non-empty');
  assert(advisory.hindi.includes('AQI') || advisory.hindi.includes('वायु'));
  assert.strictEqual(advisory.maskMandatory, true, 'Mask must be mandatory at AQI 180');
});

// SUITE 4: COMMUTE RESPIRATORY DOSE & EMISSIONS
console.log('\n--- Suite 4: Commute Particulate Dose & Low-Emission Shift ---');

runTest('Transit modes define physical ventilation and exposure factors', () => {
  assert(TRANSIT_MODES.length >= 4);
  const metro = TRANSIT_MODES.find(m => m.id === 'metro');
  const bike = TRANSIT_MODES.find(m => m.id === 'two_wheeler');
  assert(metro.exposureFactor < bike.exposureFactor, 'Metro exposure must be substantially lower than open motorcycle');
});

runTest('calculateInhaledDose verifies dose reduction in Metro vs Two-Wheeler', () => {
  const pm25 = 100; // µg/m³
  const dist = 15;  // km
  const metroDose = calculateInhaledDose(pm25, dist, 'metro');
  const bikeDose = calculateInhaledDose(pm25, dist, 'two_wheeler');

  assert(metroDose.inhaledDoseUg < bikeDose.inhaledDoseUg, 'Inhaled particulate dose in metro must be lower than motorcycle');
  assert(metroDose.carbonFootprintKg < bikeDose.carbonFootprintKg, 'Metro carbon footprint must be lower than motorcycle');
});

runTest('getCommuteShiftRecommendation provides quantified health benefits', () => {
  const shift = getCommuteShiftRecommendation(12, 120);
  assert(shift.reductionPercent > 50, 'Metro shift should cut particulate exposure by > 50%');
  assert(shift.doseReductionUg > 0, 'Dose reduction must be positive');
  assert(shift.co2SavedKg > 0, 'Carbon savings must be positive');
});

// SUITE 5: STATION CONFIGURATION
console.log('\n--- Suite 5: Station Geolocation & Defaults Integrity ---');

runTest('Urban monitoring stations list contains major Indian metros with valid coords', () => {
  assert(URBAN_STATIONS.length >= 5);
  URBAN_STATIONS.forEach(s => {
    assert(s.lat >= 8.0 && s.lat <= 37.0, `Station ${s.id} latitude must be in India`);
    assert(s.lon >= 68.0 && s.lon <= 97.0, `Station ${s.id} longitude must be in India`);
    assert(s.defaultAqi > 0, `Station ${s.id} must have valid default AQI`);
  });
});

console.log('\n====================================================');
console.log(`Results: ${passedTests} passed, ${failedTests} failed`);
console.log('====================================================');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('🎉 ALL VAYURAKSHAK AI SCIENTIFIC TESTS PASSED!\n');
  process.exit(0);
}
