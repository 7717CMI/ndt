const fs = require('fs');
const path = require('path');

// Years: 2021-2033
const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];

// Geographies with their region grouping
const regions = {
  "Europe": ["U.K.", "Germany", "Italy", "France", "Spain", "Russia", "Rest of Europe"]
};

// New segment definitions with market share splits (proportions within each segment type)
const segmentTypes = {
  "By Offering": {
    "Equipment (Instruments, Systems, Accessories)": 0.45,
    "Services (Inspection, Testing, Integrity Management, Training)": 0.38,
    "Software (Acquisition, Analysis, Reporting, Asset Data Platforms)": 0.17
  },
  "By NDT Method": {
    "Ultrasonic Testing (UT)": 0.28,
    "Radiographic Testing (RT) (X-ray/gamma)": 0.20,
    "Optical Coherence Tomography (OCT)": 0.08,
    "Computed Tomography (Industrial CT)": 0.12,
    "Eddy Current Testing (ECT)": 0.14,
    "Magnetic Flux Leakage (MFL)": 0.08,
    "Others (Magnetic Particle Testing (MT), Liquid Penetrant Testing (PT), Infrared Thermography (IRT), etc.)": 0.10
  },
  "By Inspection Object": {
    "Welds & Joints": 0.18,
    "Castings & Forgings": 0.12,
    "Pipelines & Piping": 0.16,
    "Pressure Vessels & Tanks": 0.13,
    "Structural Components (Steel/Concrete Composites)": 0.12,
    "Rotating Equipment (Turbines, Shafts)": 0.11,
    "Composites (CFRP/GFRP)": 0.09,
    "Electronics and PCBs & Micro-features": 0.09
  },
  "By Deployment Environment": {
    "In-line and In-process (Production QA)": 0.40,
    "On-site Field Inspection (In-service Assets)": 0.38,
    "Laboratory and Metrology Center": 0.22
  }
};

// Regional base values (USD Million) for 2021 - total market per region
// Global NDT (Non-Destructive Testing) market ~$300M in 2021, growing ~12% CAGR
const regionBaseValues = {
  "Europe": 90
};

// Country share within region (must sum to ~1.0)
const countryShares = {
  "Europe": { "U.K.": 0.18, "Germany": 0.22, "Italy": 0.12, "France": 0.16, "Spain": 0.10, "Russia": 0.08, "Rest of Europe": 0.14 }
};

// Growth rates (CAGR) per region - slightly different for variety
const regionGrowthRates = {
  "Europe": 0.108
};

// Segment-specific growth multipliers (relative to regional base CAGR)
const segmentGrowthMultipliers = {
  "By Offering": {
    "Equipment (Instruments, Systems, Accessories)": 0.95,
    "Services (Inspection, Testing, Integrity Management, Training)": 1.08,
    "Software (Acquisition, Analysis, Reporting, Asset Data Platforms)": 1.22
  },
  "By NDT Method": {
    "Ultrasonic Testing (UT)": 1.10,
    "Radiographic Testing (RT) (X-ray/gamma)": 0.92,
    "Optical Coherence Tomography (OCT)": 1.25,
    "Computed Tomography (Industrial CT)": 1.18,
    "Eddy Current Testing (ECT)": 1.05,
    "Magnetic Flux Leakage (MFL)": 0.98,
    "Others (Magnetic Particle Testing (MT), Liquid Penetrant Testing (PT), Infrared Thermography (IRT), etc.)": 1.02
  },
  "By Inspection Object": {
    "Welds & Joints": 1.05,
    "Castings & Forgings": 0.95,
    "Pipelines & Piping": 1.12,
    "Pressure Vessels & Tanks": 1.08,
    "Structural Components (Steel/Concrete Composites)": 1.02,
    "Rotating Equipment (Turbines, Shafts)": 1.06,
    "Composites (CFRP/GFRP)": 1.20,
    "Electronics and PCBs & Micro-features": 1.18
  },
  "By Deployment Environment": {
    "In-line and In-process (Production QA)": 1.15,
    "On-site Field Inspection (In-service Assets)": 0.98,
    "Laboratory and Metrology Center": 1.05
  }
};

// Volume multiplier: units per USD Million (rough: ~480 units per $1M for NDT equipment)
const volumePerMillionUSD = 480;

// Seeded pseudo-random for reproducibility
let seed = 42;
function seededRandom() {
  seed = (seed * 16807 + 0) % 2147483647;
  return (seed - 1) / 2147483646;
}

function addNoise(value, noiseLevel = 0.03) {
  return value * (1 + (seededRandom() - 0.5) * 2 * noiseLevel);
}

function roundTo1(val) {
  return Math.round(val * 10) / 10;
}

function roundToInt(val) {
  return Math.round(val);
}

function generateTimeSeries(baseValue, growthRate, roundFn) {
  const series = {};
  for (let i = 0; i < years.length; i++) {
    const year = years[i];
    const rawValue = baseValue * Math.pow(1 + growthRate, i);
    series[year] = roundFn(addNoise(rawValue));
  }
  return series;
}

function generateData(isVolume) {
  const data = {};
  const roundFn = isVolume ? roundToInt : roundTo1;
  const multiplier = isVolume ? volumePerMillionUSD : 1;

  // Generate data for each region and country
  for (const [regionName, countries] of Object.entries(regions)) {
    const regionBase = regionBaseValues[regionName] * multiplier;
    const regionGrowth = regionGrowthRates[regionName];

    // Region-level data
    data[regionName] = {};
    for (const [segType, segments] of Object.entries(segmentTypes)) {
      data[regionName][segType] = {};
      for (const [segName, share] of Object.entries(segments)) {
        const segGrowth = regionGrowth * segmentGrowthMultipliers[segType][segName];
        const segBase = regionBase * share;
        data[regionName][segType][segName] = generateTimeSeries(segBase, segGrowth, roundFn);
      }
    }

    // Add "By Country" for each region
    data[regionName]["By Country"] = {};
    for (const country of countries) {
      const cShare = countryShares[regionName][country];
      // Use a slight variation of region growth per country
      const countryGrowthVariation = 1 + (seededRandom() - 0.5) * 0.06;
      const countryBase = regionBase * cShare;
      const countryGrowth = regionGrowth * countryGrowthVariation;
      data[regionName]["By Country"][country] = generateTimeSeries(countryBase, countryGrowth, roundFn);
    }

    // Country-level data
    for (const country of countries) {
      const cShare = countryShares[regionName][country];
      const countryBase = regionBase * cShare;
      const countryGrowthVariation = 1 + (seededRandom() - 0.5) * 0.04;
      const countryGrowth = regionGrowth * countryGrowthVariation;

      data[country] = {};
      for (const [segType, segments] of Object.entries(segmentTypes)) {
        data[country][segType] = {};
        for (const [segName, share] of Object.entries(segments)) {
          const segGrowth = countryGrowth * segmentGrowthMultipliers[segType][segName];
          const segBase = countryBase * share;
          // Add slight country-specific variation to segment share
          const shareVariation = 1 + (seededRandom() - 0.5) * 0.1;
          data[country][segType][segName] = generateTimeSeries(segBase * shareVariation, segGrowth, roundFn);
        }
      }
    }
  }

  return data;
}

// Generate both datasets
seed = 42;
const valueData = generateData(false);
seed = 7777;
const volumeData = generateData(true);

// Write files
const outDir = path.join(__dirname, 'public', 'data');
fs.writeFileSync(path.join(outDir, 'value.json'), JSON.stringify(valueData, null, 2));
fs.writeFileSync(path.join(outDir, 'volume.json'), JSON.stringify(volumeData, null, 2));

console.log('Generated value.json and volume.json successfully');
console.log('Value geographies:', Object.keys(valueData).length);
console.log('Volume geographies:', Object.keys(volumeData).length);
console.log('Segment types:', Object.keys(valueData['Europe']));
console.log('Sample - Europe, By Offering:', JSON.stringify(valueData['Europe']['By Offering'], null, 2));
