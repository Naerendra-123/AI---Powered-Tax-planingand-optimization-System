import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = __dirname;
const ANALYSES_FILE = path.join(DATA_DIR, 'analyses.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

const DEFAULT_SETTINGS = {
  confidenceThreshold: 72,
  exifStrictness: 'balanced',
  enableLiveWebSearch: true,
  enableOcrExtraction: true,
  maxEvidenceSources: 6,
  autoFlagAiGenerated: true,
  modelProfile: 'VeriSight-Multimodal-v2.4',
};

const SEED_ANALYSES = [
  {
    id: 'VS-2026-0841',
    createdAt: '2026-12-14T16:42:00.000Z',
    imageUrl: '/api/sample-image/VS-2026-0841',
    imageName: 'coastal_flood_downtown.jpg',
    caption: 'Severe flash flooding submerged downtown Miami streets this morning after record 14-inch rainfall.',
    claimedLocation: 'Miami, Florida, USA',
    claimedDate: '2026-12-14',
    verdict: 'MISLEADING',
    confidence: 87,
    processingTimeMs: 4120,
    metadata: {
      format: 'JPEG',
      width: 1920,
      height: 1280,
      fileSizeBytes: 648320,
      aspectRatio: '3:2',
      sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    },
    exif: {
      present: true,
      cameraMake: 'Canon',
      cameraModel: 'EOS R5',
      software: 'Adobe Lightroom Classic 13.1',
      dateTimeOriginal: '2023-04-12T19:15:44.000Z',
      gps: { latitude: 26.1224, longitude: -80.1373, resolvedPlace: 'Fort Lauderdale, FL' },
    },
    cvFindings: {
      manipulationScore: 14,
      aiGenerationProbability: 6,
      elaStatus: 'Consistent compression across primary scene regions',
      detectedObjects: ['Submerged vehicles', 'Urban streetlamps', 'Commercial storefronts', 'Standing floodwater'],
      sceneType: 'Outdoor urban flooding',
    },
    ocrText: 'LAS OLAS BLVD • PARKING ZONE B',
    nlpClaims: {
      primaryClaim: 'Severe flash flooding submerged downtown Miami streets on December 14, 2026.',
      entities: ['Miami', '14-inch rainfall'],
      temporalMarkers: ['this morning', '2026-12-14'],
      spatialMarkers: ['downtown Miami'],
      checkableAssertions: [
        'Event occurred on 2026-12-14',
        'Location is downtown Miami',
        'Cause was 14-inch rainfall',
      ],
    },
    temporalConsistency: {
      status: 'CONFLICT',
      score: 18,
      summary: 'EXIF DateTimeOriginal indicates capture on 2023-04-12, contradicting the claimed date of 2026-12-14 by over 3 years.',
    },
    geographicalConsistency: {
      status: 'PARTIAL_MISMATCH',
      score: 52,
      summary: 'EXIF GPS coordinates (26.1224, -80.1373) and OCR street signage ("LAS OLAS BLVD") map to Fort Lauderdale, ~28 miles north of downtown Miami.',
    },
    evidence: [
      {
        id: 'ev-1',
        title: 'Fort Lauderdale Historic April 2023 Flash Flood Archive',
        publisher: 'National Weather Service Miami',
        publishedAt: '2023-04-13',
        classification: 'CONTRADICTING',
        relevanceScore: 94,
        summary: 'Official NWS archive confirms the 2023 Fort Lauderdale flood event on Las Olas Blvd, matching the exact street sign and EXIF timestamp.',
        url: 'https://www.weather.gov/mfl/',
      },
      {
        id: 'ev-2',
        title: 'South Florida Daily Precipitation Log — December 14, 2026',
        publisher: 'NOAA Climate Data Online',
        publishedAt: '2026-12-14',
        classification: 'CONTRADICTING',
        relevanceScore: 89,
        summary: 'Miami-Dade monitoring stations recorded 0.12 inches of rain on December 14, 2026, ruling out a 14-inch flash flood event.',
        url: 'https://www.ncei.noaa.gov/',
      },
      {
        id: 'ev-3',
        title: 'South Florida Coastal Urban Drainage Vulnerability Report',
        publisher: 'AP News',
        publishedAt: '2024-06-18',
        classification: 'SUPPORTING',
        relevanceScore: 61,
        summary: 'Contextualizes recurring king-tide and heavy rainfall flooding across Broward and Miami-Dade counties.',
        url: 'https://apnews.com/',
      },
    ],
    explanation:
      'The photograph itself is authentic and unmanipulated (low ELA anomaly score of 14%), but it is presented out of context. Both EXIF metadata (2023-04-12) and OCR signage ("LAS OLAS BLVD", Fort Lauderdale) contradict the caption claiming this is downtown Miami on December 14, 2026. Therefore, the multimodal claim is classified as MISLEADING.',
  },
  {
    id: 'VS-2026-0840',
    createdAt: '2026-12-14T11:20:00.000Z',
    imageUrl: '/api/sample-image/VS-2026-0840',
    imageName: 'solar_flare_grid_blackout.png',
    caption: 'Satellite captures massive plasma ring around Paris during today’s European power grid collapse.',
    claimedLocation: 'Paris, France',
    claimedDate: '2026-12-14',
    verdict: 'FALSE',
    confidence: 95,
    processingTimeMs: 3890,
    metadata: {
      format: 'PNG',
      width: 1024,
      height: 1024,
      fileSizeBytes: 1482900,
      aspectRatio: '1:1',
      sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    },
    exif: {
      present: true,
      cameraMake: null,
      cameraModel: null,
      software: 'Stable Diffusion XL / ComfyUI Workflow',
      dateTimeOriginal: null,
      gps: null,
    },
    cvFindings: {
      manipulationScore: 91,
      aiGenerationProbability: 94,
      elaStatus: 'Synthetic diffusion noise spectrum and 1024x1024 latent upscaling artifacts detected',
      detectedObjects: ['Glowing atmospheric ring', 'Eiffel Tower silhouette', 'Nighttime city grid'],
      sceneType: 'Synthetic aerial night cityscape',
    },
    ocrText: 'No legible text detected in image frame.',
    nlpClaims: {
      primaryClaim: 'A satellite captured a massive plasma ring around Paris during a European power grid collapse.',
      entities: ['Paris', 'European power grid'],
      temporalMarkers: ['today', '2026-12-14'],
      spatialMarkers: ['Paris, France'],
      checkableAssertions: [
        'European power grid collapsed on 2026-12-14',
        'Plasma ring appeared over Paris',
        'Image is genuine satellite photography',
      ],
    },
    temporalConsistency: {
      status: 'UNVERIFIED',
      score: 40,
      summary: 'No camera capture timestamp found in EXIF; PNG XMP chunk indicates generative synthesis software.',
    },
    geographicalConsistency: {
      status: 'CONFLICT',
      score: 22,
      summary: 'Visual landmarks mimic Paris, but street layout geometry diverges from real GIS satellite imagery of Île-de-France.',
    },
    evidence: [
      {
        id: 'ev-4',
        title: 'ENTSO-E European Electricity Grid Status Dashboard',
        publisher: 'European Network of Transmission System Operators',
        publishedAt: '2026-12-14',
        classification: 'CONTRADICTING',
        relevanceScore: 98,
        summary: 'Grid frequency remained stable at 50.00 Hz across France and Western Europe with zero wide-area blackout events.',
        url: 'https://www.entsoe.eu/',
      },
      {
        id: 'ev-5',
        title: 'ESA Copernicus Sentinel-2 Cloud-Free Pass Over Paris',
        publisher: 'European Space Agency',
        publishedAt: '2026-12-14',
        classification: 'CONTRADICTING',
        relevanceScore: 92,
        summary: 'Official orbital imagery shows normal atmospheric conditions and no electromagnetic plasma anomaly.',
        url: 'https://www.esa.int/',
      },
    ],
    explanation:
      'Forensic inspection reveals XMP metadata signatures from Stable Diffusion XL and 94% synthetic generation probability in frequency-domain analysis. Furthermore, ENTSO-E grid telemetry and ESA satellite records confirm no blackout or atmospheric anomaly occurred in Paris. The claim is fabricated (FALSE).',
  },
  {
    id: 'VS-2026-0839',
    createdAt: '2026-12-13T18:05:00.000Z',
    imageUrl: '/api/sample-image/VS-2026-0839',
    imageName: 'arctic_icebreaker_research.jpg',
    caption: 'Polarstern research vessel docked at Bremerhaven port following the 2026 Arctic sea-ice survey.',
    claimedLocation: 'Bremerhaven, Germany',
    claimedDate: '2026-12-12',
    verdict: 'TRUE',
    confidence: 93,
    processingTimeMs: 3640,
    metadata: {
      format: 'JPEG',
      width: 2048,
      height: 1365,
      fileSizeBytes: 892110,
      aspectRatio: '3:2',
      sha256: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
    },
    exif: {
      present: true,
      cameraMake: 'Nikon',
      cameraModel: 'Z8',
      software: 'Nikon Transfer 2',
      dateTimeOriginal: '2026-12-12T14:22:10.000Z',
      gps: { latitude: 53.5396, longitude: 8.5809, resolvedPlace: 'Bremerhaven, Germany' },
    },
    cvFindings: {
      manipulationScore: 5,
      aiGenerationProbability: 2,
      elaStatus: 'Uniform quantization tables; no splicing or cloning detected',
      detectedObjects: ['Red-hulled icebreaker ship', 'Harbor crane', 'Pier infrastructure'],
      sceneType: 'Maritime port',
    },
    ocrText: 'POLARSTERN • BREMERHAVEN',
    nlpClaims: {
      primaryClaim: 'Polarstern research vessel docked at Bremerhaven port after the 2026 Arctic sea-ice survey.',
      entities: ['Polarstern', 'Bremerhaven'],
      temporalMarkers: ['2026-12-12'],
      spatialMarkers: ['Bremerhaven, Germany'],
      checkableAssertions: [
        'Vessel Polarstern was in Bremerhaven on 2026-12-12',
        'Vessel completed 2026 Arctic survey',
      ],
    },
    temporalConsistency: {
      status: 'CONSISTENT',
      score: 97,
      summary: 'EXIF DateTimeOriginal (2026-12-12T14:22:10Z) matches the claimed date.',
    },
    geographicalConsistency: {
      status: 'CONSISTENT',
      score: 98,
      summary: 'EXIF GPS (53.5396, 8.5809) aligns precisely with Bremerhaven harbor.',
    },
    evidence: [
      {
        id: 'ev-6',
        title: 'RV Polarstern Returns to Home Port After Arctic Expedition',
        publisher: 'Alfred Wegener Institute (AWI)',
        publishedAt: '2026-12-12',
        classification: 'SUPPORTING',
        relevanceScore: 97,
        summary: 'Official press release confirms RV Polarstern docked in Bremerhaven on December 12, 2026.',
        url: 'https://www.awi.de/en/',
      },
      {
        id: 'ev-7',
        title: 'AIS Marine Traffic Log: POLARSTERN (IMO 8013132)',
        publisher: 'MarineTraffic Telemetry',
        publishedAt: '2026-12-12',
        classification: 'SUPPORTING',
        relevanceScore: 95,
        summary: 'AIS transponder confirms vessel berthed at 53.54°N, 8.58°E on the claimed date.',
        url: 'https://www.marinetraffic.com/',
      },
    ],
    explanation:
      'All multimodal signals align: authentic Nikon Z8 EXIF metadata, matching GPS coordinates in Bremerhaven, visible hull markings ("POLARSTERN") via OCR, and independent confirmation from the Alfred Wegener Institute and AIS telemetry. Verdict: TRUE.',
  },
  {
    id: 'VS-2026-0838',
    createdAt: '2026-12-12T09:15:00.000Z',
    imageUrl: '/api/sample-image/VS-2026-0838',
    imageName: 'unidentified_drone_formation.jpg',
    caption: 'Unidentified luminous drone swarm photographed hovering over rural Nevada test range last night.',
    claimedLocation: 'Nevada, USA',
    claimedDate: '2026-12-11',
    verdict: 'INSUFFICIENT EVIDENCE',
    confidence: 48,
    processingTimeMs: 3980,
    metadata: {
      format: 'JPEG',
      width: 1280,
      height: 720,
      fileSizeBytes: 184200,
      aspectRatio: '16:9',
      sha256: '7d865e959b2466918c9863afca942d0fb89d7c9ac0c99bafc3749504ded97730',
    },
    exif: {
      present: false,
      cameraMake: null,
      cameraModel: null,
      software: 'Stripped (Social Media Re-encoding)',
      dateTimeOriginal: null,
      gps: null,
    },
    cvFindings: {
      manipulationScore: 34,
      aiGenerationProbability: 28,
      elaStatus: 'Heavy JPEG recompression obscures fine noise residuals',
      detectedObjects: ['Bright point lights', 'Dark night sky', 'Horizon silhouette'],
      sceneType: 'Low-light night sky',
    },
    ocrText: 'No legible text detected in image frame.',
    nlpClaims: {
      primaryClaim: 'Unidentified drone swarm hovered over rural Nevada test range on 2026-12-11.',
      entities: ['Nevada', 'drone swarm'],
      temporalMarkers: ['last night', '2026-12-11'],
      spatialMarkers: ['Nevada, USA'],
      checkableAssertions: ['Aerial lights were drones over Nevada on 2026-12-11'],
    },
    temporalConsistency: {
      status: 'UNVERIFIED',
      score: 45,
      summary: 'EXIF metadata was stripped during social platform upload; capture time cannot be independently verified.',
    },
    geographicalConsistency: {
      status: 'UNVERIFIED',
      score: 42,
      summary: 'Dark horizon lacks distinctive landmarks or GPS coordinates to confirm Nevada.',
    },
    evidence: [
      {
        id: 'ev-8',
        title: 'FAA Temporary Flight Restrictions & NOTAM Archive',
        publisher: 'Federal Aviation Administration',
        publishedAt: '2026-12-11',
        classification: 'SUPPORTING',
        relevanceScore: 52,
        summary: 'Routine military training airspace notices were active in southern Nevada, but no civil incident reports exist.',
        url: 'https://tfr.faa.gov/',
      },
    ],
    explanation:
      'Due to stripped EXIF metadata, low-light motion blur, heavy social media compression, and lack of corroborating eyewitness or radar reports, there is insufficient verifiable evidence to confirm or refute the claim.',
  },
  {
    id: 'VS-2026-0837',
    createdAt: '2026-12-10T15:30:00.000Z',
    imageUrl: '/api/sample-image/VS-2026-0837',
    imageName: 'volcano_ash_plume_sicily.jpg',
    caption: 'Mount Etna erupts violently in Sicily, sending a 6 km ash plume into the Mediterranean sky.',
    claimedLocation: 'Catania, Sicily, Italy',
    claimedDate: '2026-12-10',
    verdict: 'TRUE',
    confidence: 91,
    processingTimeMs: 3510,
    metadata: {
      format: 'JPEG',
      width: 1600,
      height: 1067,
      fileSizeBytes: 534200,
      aspectRatio: '3:2',
      sha256: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
    },
    exif: {
      present: true,
      cameraMake: 'Sony',
      cameraModel: 'ILCE-7M4',
      software: 'Capture One 23',
      dateTimeOriginal: '2026-12-10T08:14:00.000Z',
      gps: { latitude: 37.751, longitude: 14.9934, resolvedPlace: 'Mount Etna, Sicily' },
    },
    cvFindings: {
      manipulationScore: 8,
      aiGenerationProbability: 3,
      elaStatus: 'Natural sensor noise distribution across volcanic plume and sky',
      detectedObjects: ['Volcanic ash plume', 'Snow-dusted crater slope', 'Mountain ridge'],
      sceneType: 'Geological eruption',
    },
    ocrText: 'INGV CAM-04 • ETNA SUD',
    nlpClaims: {
      primaryClaim: 'Mount Etna erupted in Sicily with a 6 km ash plume on 2026-12-10.',
      entities: ['Mount Etna', 'Sicily', '6 km ash plume'],
      temporalMarkers: ['2026-12-10'],
      spatialMarkers: ['Catania, Sicily, Italy'],
      checkableAssertions: ['Mount Etna erupted on 2026-12-10'],
    },
    temporalConsistency: {
      status: 'CONSISTENT',
      score: 96,
      summary: 'EXIF timestamp matches 2026-12-10 morning eruption window.',
    },
    geographicalConsistency: {
      status: 'CONSISTENT',
      score: 97,
      summary: 'GPS coordinates place the camera directly on Mount Etna.',
    },
    evidence: [
      {
        id: 'ev-9',
        title: 'INGV Etna Observatory Volcanic Ash Advisory',
        publisher: 'Istituto Nazionale di Geofisica e Vulcanologia',
        publishedAt: '2026-12-10',
        classification: 'SUPPORTING',
        relevanceScore: 96,
        summary: 'INGV reported paroxysmal strombolian activity and a 6 km ash column from the Southeast Crater.',
        url: 'https://www.ct.ingv.it/',
      },
    ],
    explanation:
      'Authentic Sony A7 IV image with matching GPS and capture time, corroborated by INGV Etna Observatory volcanic ash advisories. Verdict: TRUE.',
  },
  {
    id: 'VS-2026-0836',
    createdAt: '2026-12-08T20:11:00.000Z',
    imageUrl: '/api/sample-image/VS-2026-0836',
    imageName: 'subway_protest_crowds.jpg',
    caption: 'Over 500,000 commuters stranded in Tokyo Central Station during nationwide transit strike.',
    claimedLocation: 'Tokyo, Japan',
    claimedDate: '2026-12-08',
    verdict: 'FALSE',
    confidence: 89,
    processingTimeMs: 3780,
    metadata: {
      format: 'JPEG',
      width: 1440,
      height: 960,
      fileSizeBytes: 412000,
      aspectRatio: '3:2',
      sha256: '3f79bb7b435b05321651daefd374cdc681dc06faa65e374e38337b88ca046dea',
    },
    exif: {
      present: true,
      cameraMake: 'Apple',
      cameraModel: 'iPhone 13 Pro',
      software: '16.5',
      dateTimeOriginal: '2023-07-04T17:45:12.000Z',
      gps: { latitude: 35.6895, longitude: 139.7004, resolvedPlace: 'Shinjuku Station, Tokyo' },
    },
    cvFindings: {
      manipulationScore: 12,
      aiGenerationProbability: 4,
      elaStatus: 'Authentic smartphone JPEG',
      detectedObjects: ['Commuter crowd', 'Train platform signage', 'Turnstiles'],
      sceneType: 'Crowded transit concourse',
    },
    ocrText: 'JR SHINJUKU • 2023 SUMMER',
    nlpClaims: {
      primaryClaim: '500,000 commuters stranded in Tokyo Central Station during a nationwide transit strike on 2026-12-08.',
      entities: ['Tokyo Central Station', '500,000 commuters'],
      temporalMarkers: ['2026-12-08'],
      spatialMarkers: ['Tokyo, Japan'],
      checkableAssertions: ['Nationwide transit strike occurred on 2026-12-08 in Japan'],
    },
    temporalConsistency: {
      status: 'CONFLICT',
      score: 15,
      summary: 'EXIF timestamp is 2023-07-04, over 3 years prior to the claimed 2026 strike.',
    },
    geographicalConsistency: {
      status: 'PARTIAL_MISMATCH',
      score: 64,
      summary: 'Captured at Shinjuku Station rather than Tokyo Central Station.',
    },
    evidence: [
      {
        id: 'ev-10',
        title: 'JR East Service Status & Operations Archive',
        publisher: 'East Japan Railway Company',
        publishedAt: '2026-12-08',
        classification: 'CONTRADICTING',
        relevanceScore: 95,
        summary: 'All JR East metropolitan lines operated on normal schedules on December 8, 2026; no strike occurred.',
        url: 'https://www.jreast.co.jp/e/',
      },
    ],
    explanation:
      'The photo is a 2023 image from Shinjuku Station repurposed with a fabricated claim of a 2026 nationwide transit strike. JR East records confirm normal operations. Verdict: FALSE.',
  },
];

function ensureFiles() {
  if (!fs.existsSync(ANALYSES_FILE)) {
    fs.writeFileSync(ANALYSES_FILE, JSON.stringify(SEED_ANALYSES, null, 2), 'utf-8');
  }
  if (!fs.existsSync(SETTINGS_FILE)) {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(DEFAULT_SETTINGS, null, 2), 'utf-8');
  }
}

export function getAllAnalyses() {
  ensureFiles();
  try {
    const raw = fs.readFileSync(ANALYSES_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [...SEED_ANALYSES];
  }
}

export function getAnalysisById(id) {
  const all = getAllAnalyses();
  return all.find((item) => item.id === id) || null;
}

export function saveAnalysis(analysis) {
  const all = getAllAnalyses();
  const updated = [analysis, ...all.filter((a) => a.id !== analysis.id)];
  fs.writeFileSync(ANALYSES_FILE, JSON.stringify(updated, null, 2), 'utf-8');
  return analysis;
}

export function deleteAnalysisById(id) {
  const all = getAllAnalyses();
  const filtered = all.filter((item) => item.id !== id);
  if (filtered.length === all.length) return false;
  fs.writeFileSync(ANALYSES_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
  return true;
}

export function getSettings() {
  ensureFiles();
  try {
    const raw = fs.readFileSync(SETTINGS_FILE, 'utf-8');
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function updateSettings(partial) {
  const current = getSettings();
  const next = { ...current, ...partial };
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(next, null, 2), 'utf-8');
  return next;
}
