import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import {
  getAllAnalyses,
  getAnalysisById,
  saveAnalysis,
  deleteAnalysisById,
  getSettings,
  updateSettings,
} from './data/store.js';
import { runVerificationPipeline } from './engine/forensics.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg';
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are supported.'));
    }
  },
});

const app = express();
const PORT = process.env.PORT || 5000;
const jobsMap = new Map();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(UPLOADS_DIR));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'VeriSight Multimodal Fact Verification API', timestamp: new Date().toISOString() });
});

// Sample SVG generator for seeded records
app.get('/api/sample-image/:id', (req, res) => {
  const analysis = getAnalysisById(req.params.id);
  const label = analysis ? analysis.imageName : req.params.id;
  const verdict = analysis?.verdict || 'VERIFICATION';
  const palette =
    verdict === 'TRUE'
      ? ['#0D2B24', '#22C55E', '#38DDF5']
      : verdict === 'MISLEADING'
      ? ['#2B1F0D', '#F59E0B', '#4DA3FF']
      : verdict === 'FALSE'
      ? ['#2B0D18', '#EF4444', '#9B7BFF']
      : ['#151C2C', '#94A3B8', '#4DA3FF'];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#080D1B"/>
        <stop offset="55%" stop-color="${palette[0]}"/>
        <stop offset="100%" stop-color="#17142E"/>
      </linearGradient>
      <radialGradient id="orb" cx="70%" cy="30%" r="50%">
        <stop offset="0%" stop-color="${palette[1]}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${palette[1]}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="500" fill="url(#bg)"/>
    <rect width="800" height="500" fill="url(#orb)"/>
    <g stroke="${palette[2]}" stroke-opacity="0.18" stroke-width="1">
      <line x1="0" y1="125" x2="800" y2="125"/>
      <line x1="0" y1="250" x2="800" y2="250"/>
      <line x1="0" y1="375" x2="800" y2="375"/>
      <line x1="200" y1="0" x2="200" y2="500"/>
      <line x1="400" y1="0" x2="400" y2="500"/>
      <line x1="600" y1="0" x2="600" y2="500"/>
    </g>
    <circle cx="400" cy="230" r="88" fill="none" stroke="${palette[1]}" stroke-width="2" stroke-opacity="0.65" stroke-dasharray="8 6"/>
    <circle cx="400" cy="230" r="54" fill="none" stroke="${palette[2]}" stroke-width="1.5" stroke-opacity="0.8"/>
    <rect x="330" y="160" width="140" height="140" rx="16" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)"/>
    <text x="400" y="365" fill="#F5F7FF" font-family="Inter,system-ui,sans-serif" font-size="20" font-weight="600" text-anchor="middle">${label}</text>
    <text x="400" y="396" fill="${palette[1]}" font-family="monospace" font-size="14" text-anchor="middle">${req.params.id} • FORENSIC EVIDENCE SAMPLE</text>
  </svg>`;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.send(svg);
});

// Dashboard analytics endpoint
app.get('/api/dashboard', (_req, res) => {
  const analyses = getAllAnalyses();
  const total = analyses.length;
  const trueCount = analyses.filter((a) => a.verdict === 'TRUE').length;
  const misleadingCount = analyses.filter((a) => a.verdict === 'MISLEADING').length;
  const falseCount = analyses.filter((a) => a.verdict === 'FALSE').length;
  const insufficientCount = analyses.filter((a) => a.verdict === 'INSUFFICIENT EVIDENCE').length;

  const avgConfidence = total
    ? Math.round(analyses.reduce((acc, a) => acc + (a.confidence || 0), 0) / total)
    : 0;

  const verdictDistribution = [
    { name: 'TRUE', value: trueCount, color: '#22C55E' },
    { name: 'MISLEADING', value: misleadingCount, color: '#F59E0B' },
    { name: 'FALSE', value: falseCount, color: '#EF4444' },
    { name: 'INSUFFICIENT', value: insufficientCount, color: '#94A3B8' },
  ];

  // Activity over time (grouped by date)
  const dateMap = new Map();
  analyses.forEach((a) => {
    const day = (a.createdAt || '').slice(0, 10);
    if (!day) return;
    if (!dateMap.has(day)) {
      dateMap.set(day, { date: day, total: 0, verified: 0, flagged: 0 });
    }
    const entry = dateMap.get(day);
    entry.total += 1;
    if (a.verdict === 'TRUE') entry.verified += 1;
    if (a.verdict === 'FALSE' || a.verdict === 'MISLEADING') entry.flagged += 1;
  });
  const activityOverTime = Array.from(dateMap.values()).sort((a, b) => a.date.localeCompare(b.date));

  // Evidence source distribution
  let supporting = 0;
  let contradicting = 0;
  const publisherCounts = new Map();
  analyses.forEach((a) => {
    (a.evidence || []).forEach((ev) => {
      if (ev.classification === 'SUPPORTING') supporting += 1;
      else contradicting += 1;
      const key = ev.publisher?.split('(')[0].trim().slice(0, 22) || 'OSINT Source';
      publisherCounts.set(key, (publisherCounts.get(key) || 0) + 1);
    });
  });

  const sourceDistribution = Array.from(publisherCounts.entries())
    .map(([source, count]) => ({ source, count }))
    .slice(0, 6);

  const analysisStats = [
    { metric: 'Avg Confidence', value: avgConfidence },
    { metric: 'EXIF Present %', value: total ? Math.round((analyses.filter((a) => a.exif?.present).length / total) * 100) : 0 },
    { metric: 'Supporting Ev', value: supporting },
    { metric: 'Contradicting Ev', value: contradicting },
  ];

  res.json({
    stats: {
      totalAnalyses: total,
      verifiedTrue: trueCount,
      misleadingClaims: misleadingCount,
      falseClaims: falseCount,
      insufficientEvidence: insufficientCount,
      avgConfidence,
    },
    verdictDistribution,
    activityOverTime,
    sourceDistribution,
    analysisStats,
    recentAnalyses: analyses.slice(0, 5),
  });
});

// List analyses with search, verdict filter, date filter, pagination
app.get('/api/analyses', (req, res) => {
  const { search = '', verdict = 'ALL', dateFrom = '', dateTo = '', page = '1', limit = '6' } = req.query;
  let items = getAllAnalyses();

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    items = items.filter(
      (a) =>
        a.id.toLowerCase().includes(q) ||
        (a.caption || '').toLowerCase().includes(q) ||
        (a.claimedLocation || '').toLowerCase().includes(q) ||
        (a.imageName || '').toLowerCase().includes(q)
    );
  }

  if (verdict && verdict !== 'ALL') {
    items = items.filter((a) => a.verdict === verdict);
  }

  if (dateFrom) {
    items = items.filter((a) => (a.createdAt || '').slice(0, 10) >= dateFrom);
  }

  if (dateTo) {
    items = items.filter((a) => (a.createdAt || '').slice(0, 10) <= dateTo);
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, Math.min(50, parseInt(limit, 10) || 6));
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limitNum));
  const paginated = items.slice((pageNum - 1) * limitNum, pageNum * limitNum);

  res.json({
    items: paginated,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages,
    },
  });
});

// Get single analysis report
app.get('/api/analyses/:id', (req, res) => {
  const item = getAnalysisById(req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Analysis report not found.' });
  }
  res.json(item);
});

// Delete analysis report
app.delete('/api/analyses/:id', (req, res) => {
  const deleted = deleteAnalysisById(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Analysis report not found.' });
  }
  res.json({ deleted: true, id: req.params.id });
});

// Create new multimodal verification job
app.post('/api/analyses', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'An image file is required for multimodal verification.' });
  }

  const { caption = '', claimedLocation = '', claimedDate = '' } = req.body;
  const analysisId = `VS-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
  const jobId = `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  jobsMap.set(jobId, {
    jobId,
    analysisId,
    stage: 1,
    totalStages: 7,
    stageName: 'Uploading image',
    progress: 14,
    status: 'processing',
    logs: [],
  });

  // Run async 7-stage pipeline
  runVerificationPipeline({
    jobId,
    analysisId,
    filePath: req.file.path,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    fileSize: req.file.size,
    caption,
    claimedLocation,
    claimedDate,
    jobsMap,
    onComplete: (report) => {
      saveAnalysis(report);
    },
  });

  res.status(202).json({ jobId, analysisId });
});

// Poll job status
app.get('/api/jobs/:jobId', (req, res) => {
  const job = jobsMap.get(req.params.jobId);
  if (!job) {
    return res.status(404).json({ error: 'Verification job not found.' });
  }
  res.json(job);
});

// Settings endpoints
app.get('/api/settings', (_req, res) => {
  res.json(getSettings());
});

app.put('/api/settings', (req, res) => {
  const updated = updateSettings(req.body || {});
  res.json(updated);
});

app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || 'Request failed' });
});

app.listen(PORT, () => {
  console.log(`VeriSight AI Backend listening on http://localhost:${PORT}`);
});
