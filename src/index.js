#!/usr/bin/env node
// @ai-native-solutions/fallcarrier-api
// HTTP wrapper around fallcarrier-sdk.
// MIT · AI-Native Solutions

import express from 'express';
import { FallCarrier } from '@ai-native-solutions/fallcarrier-sdk';

const PORT = process.env.PORT || 4319;
const app = express();
app.use(express.json({ limit: '256kb' }));

const fc = new FallCarrier({ transports: ['websocket-relay'] });
await fc.connect();

// Health + identity
app.get('/health', (_req, res) => res.json({ ok: true, did: fc.did, uptime: process.uptime() }));
app.get('/identity', (_req, res) => res.json({ did: fc.did }));

// Transport status
app.get('/status', (_req, res) => res.json({ did: fc.did, ...fc.transportStatus() }));

// Peers
app.get('/peers', (_req, res) => res.json({ peers: fc.getPeers() }));

// Route trace
app.get('/route/:to', (req, res) => res.json(fc.getRoute(req.params.to)));

// Send
app.post('/send', async (req, res) => {
  const { to, payload } = req.body || {};
  if (!to || payload === undefined) return res.status(400).json({ error: 'to and payload required' });
  const r = await fc.send(to, payload);
  res.json(r);
});

// Broadcast
app.post('/broadcast', async (req, res) => {
  const { payload } = req.body || {};
  if (payload === undefined) return res.status(400).json({ error: 'payload required' });
  const r = await fc.broadcast(payload);
  res.json({ count: r.length, results: r });
});

// Relays
app.get('/relays', (_req, res) => res.json({ relays: fc.relays.map((r) => ({ url: r.url, status: r.status })) }));
app.post('/relays', (req, res) => {
  const { url } = req.body || {};
  if (!url) return res.status(400).json({ error: 'url required' });
  const entry = fc.connectRelay(url);
  res.json({ url: entry.url, status: entry.status });
});
app.delete('/relays', (req, res) => {
  const { url } = req.body || {};
  if (!url) return res.status(400).json({ error: 'url required' });
  res.json({ removed: fc.removeRelay(url) });
});

// Log
app.get('/log', (_req, res) => res.json({ log: fc.log.slice(-100) }));

// Outbox flush
app.post('/flush', async (_req, res) => {
  const r = await fc.flushOutbox();
  res.json({ retried: r.length, results: r });
});

app.listen(PORT, () => {
  console.log(`fallcarrier-api · listening on :${PORT} · did ${fc.did}`);
});
