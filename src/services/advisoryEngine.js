/**
 * VayuRakshak AI — Bilingual AI Smog Advisory & Vulnerable Profile Engine
 * Generates tailored lifestyle guidance in English & Hindi (हिन्दी)
 */

export const VULNERABLE_PROFILES = {
  infant: {
    id: 'infant',
    icon: 'child_care',
    title: 'Infants & Toddlers',
    titleHi: 'शिशु और छोटे बच्चे',
    riskLevel: 'Extreme Vulnerability',
    riskLevelHi: 'अत्यधिक संवेदनशील',
    riskBadgeColor: '#EF4444',
    summary: 'Underdeveloped respiratory airways; respirations per minute are ~2x adult rates.',
    precautions: [
      'Keep nursery windows sealed with micro-fiber drafts during 6 AM – 10 AM smog peaks.',
      'Operate True-HEPA air purifier continuously in the child bedroom at fan speed 2.',
      'Strictly avoid outdoor stroller walks or open-air play until midday solar mixing.',
      'Hydrate with warm fluids; use pediatric saline nasal drops if nasal congestion develops.'
    ]
  },
  elderly: {
    id: 'elderly',
    icon: 'elderly',
    title: 'Elderly & Cardiac Patients',
    titleHi: 'वरिष्ठ नागरिक एवं हृदय रोगी',
    riskLevel: 'High Cardiovascular Risk',
    riskLevelHi: 'उच्च हृदय संबंधी जोखिम',
    riskBadgeColor: '#F97316',
    summary: 'Fine PM2.5 triggers systemic vascular inflammation and blood pressure spikes.',
    precautions: [
      'Shift morning garden walks to indoor yoga/stretching or postpone until 1:00 PM.',
      'Regularly monitor blood pressure and pulse oximeter SpO2 levels twice daily.',
      'Keep prescribed bronchodilators, aspirin, or cardiac SOS medicines within reach.',
      'Avoid standing near street intersections or bus stations with high diesel exhaust.'
    ]
  },
  asthmatic: {
    id: 'asthmatic',
    icon: 'pulmonology',
    title: 'Asthmatic & Respiratory Patients',
    titleHi: 'अस्थमा एवं सांस के मरीज',
    riskLevel: 'Severe Bronchial Trigger',
    riskLevelHi: 'गंभीर सांस का जोखिम',
    riskBadgeColor: '#EF4444',
    summary: 'Elevated PM2.5 & NO2 cause acute bronchospasms and airway hyperresponsiveness.',
    precautions: [
      'Carry fast-acting rescue inhaler (Salbutamol/Levosalbutamol) at all times.',
      'Mandatory fitted N95 or FFP2 particulate mask when stepping outdoors.',
      'Perform steam inhalation with eucalyptus before bedtime to soothe irritated airways.',
      'Avoid incense sticks (agarbatti), mosquito coils, or unventilated cooking smoke indoors.'
    ]
  },
  commuter: {
    id: 'commuter',
    icon: 'commute',
    title: 'Daily Urban Commuters',
    titleHi: 'दैनिक शहरी यात्री',
    riskLevel: 'Chronic Highway Exposure',
    riskLevelHi: 'मध्यम सड़क प्रदूषण जोखिम',
    riskBadgeColor: '#EAB308',
    summary: 'High exposure to vehicular black carbon, tire wear particles, and nitrogen dioxide.',
    precautions: [
      'Keep car windows completely rolled up with AC recirculation mode enabled.',
      'Switch two-wheeler travel to metro rail or electric transit during peak rush hours.',
      'Wear double-ply particulate respirator on open auto-rickshaws or bikes.',
      'Wash face and flush eyes with clean saline water immediately after arriving home.'
    ]
  }
};

export const INDOOR_HACKS = [
  {
    id: 'hepa-medium',
    title: 'Run HEPA Purifier on Continuous Medium Speed',
    titleHi: 'HEPA एयर प्यूरीफायर को मीडियम गति पर लगातार चलाएं',
    desc: 'Maintains 4-5 air changes per hour (ACH) in bedrooms, trapping 99.97% of PM2.5 particles.',
    category: 'Filtration',
    icon: 'air_purifier_gen',
    impact: 'Reduces indoor PM2.5 by 78%'
  },
  {
    id: 'wet-mop',
    title: 'Wet-Mop Floors Instead of Dry Sweeping',
    titleHi: 'झाड़ू लगाने के बजाय गीला पोछा लगाएं',
    desc: 'Dry brooms resuspend microscopic settled PM10 dust into breathing zones for up to 4 hours.',
    category: 'Hygiene',
    icon: 'mop',
    impact: 'Cuts resuspended particulates by 60%'
  },
  {
    id: 'houseplants',
    title: 'Deploy NASA-Approved Air Purifying Plants',
    titleHi: 'कमरे में स्नेक और स्पाइडर प्लांट रखें',
    desc: 'Snake plants (Sansevieria) and Spider plants absorb benzene, formaldehyde, and release night oxygen.',
    category: 'Bio-Filter',
    icon: 'potted_plant',
    impact: 'Absorbs indoor VOCs naturally'
  },
  {
    id: 'seal-gaps',
    title: 'Seal Window & Door Gaps with Damp Towels',
    titleHi: 'खिड़कियों और दरवाजों की दरारों को सील करें',
    desc: 'Block cold night drafts and ground-level winter smog from infiltrating living spaces.',
    category: 'Insulation',
    icon: 'sensor_door',
    impact: 'Blocks outdoor smog seepage'
  },
  {
    id: 'corsi-box',
    title: 'DIY Corsi-Rosenthal Box Air Cleaner',
    titleHi: 'कम बजट में DIY बॉक्स-फैन फिल्टर बनाएं',
    desc: 'Tape four MERV-13 furnace filters around a 20-inch box fan for hospital-grade clean air at 1/5th cost.',
    category: 'Budget Hack',
    icon: 'build',
    impact: 'Equivalent to ₹20,000 commercial purifier'
  }
];

/**
 * Generates plain-language, bilingual AI Smog Advisories.
 */
export function generateAiSmogAdvisory(aqi, profileKey = 'asthmatic', city = 'Urban Metro') {
  const profile = VULNERABLE_PROFILES[profileKey] || VULNERABLE_PROFILES.asthmatic;

  let adviceEn = '';
  let adviceHi = '';
  let maskMandatory = false;

  if (aqi >= 201) {
    maskMandatory = true;
    adviceEn = `CRITICAL ALERT: Air quality in ${city} has reached VERY UNHEALTHY levels (AQI ${aqi}). For ${profile.title}, outdoor exposure poses an immediate hazard. Keep indoor air purifiers running on high, cancel outdoor exercises, and wear a fitted N95 respirator if stepping out.`;
    adviceHi = `गंभीर चेतावनी: ${city} में वायु गुणवत्ता 'बहुत अस्वस्थ' (AQI ${aqi}) स्तर पर पहुंच गई है। ${profile.titleHi} के लिए बाहर जाना अत्यंत जोखिम भरा है। घर पर एयर प्यूरीफायर चालू रखें और बाहर निकलते समय N95 मास्क अवश्य पहनें।`;
  } else if (aqi >= 151) {
    maskMandatory = true;
    adviceEn = `UNHEALTHY SMOG: AQI in ${city} is currently ${aqi}. Morning thermal inversion is trapping particulate matter. For ${profile.title}, reschedule outdoor routines to the 12 PM – 4 PM window when solar heating promotes vertical air dispersion.`;
    adviceHi = `अस्वस्थ वायु स्तर: ${city} में वर्तमान AQI ${aqi} है। सुबह की ठंड और स्मॉग के कारण PM2.5 खतरनाक स्तर पर है। ${profile.titleHi} दोपहर 12 से 4 बजे के बीच ही बाहर के काम करें जब धूप से प्रदूषण कुछ कम होता है।`;
  } else if (aqi >= 101) {
    maskMandatory = false;
    adviceEn = `MODERATE RISK FOR SENSITIVE GROUPS: AQI is ${aqi}. Individuals in the ${profile.title} category should limit strenuous outdoor workouts and keep bedroom windows closed until noon.`;
    adviceHi = `संवेदनशील समूहों के लिए सावधानी: AQI ${aqi} है। ${profile.titleHi} भारी व्यायाम से बचें और दोपहर तक खिड़कियां बंद रखें।`;
  } else {
    maskMandatory = false;
    adviceEn = `FAVORABLE ATMOSPHERIC CONDITIONS: AQI in ${city} is ${aqi} (Acceptable). Great window for outdoor activities, natural room ventilation, and community travel.`;
    adviceHi = `अनुकूल वायु गुणवत्ता: ${city} में AQI ${aqi} है। सुबह की सैर, खेलकूद और घर की ताजी हवा के लिए यह समय पूरी तरह सुरक्षित है।`;
  }

  return {
    aqi,
    profileKey,
    profileTitle: profile.title,
    profileTitleHi: profile.titleHi,
    riskLevel: profile.riskLevel,
    riskLevelHi: profile.riskLevelHi,
    maskMandatory,
    english: adviceEn,
    hindi: adviceHi,
    precautions: profile.precautions,
    generatedAt: new Date().toISOString()
  };
}
