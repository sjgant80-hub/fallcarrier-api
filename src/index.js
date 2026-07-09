// fallcarrier-api · Express HTTP wrapper around fallcarrier-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'fallcarrier', version: '1.0.0' }));

app.post('/drawMesh', async (req, res) => {
  try {
    const { drawMesh } = await import('@ai-native-solutions/fallcarrier-sdk');
    const out = typeof drawMesh === 'function' ? await drawMesh(req.body) : { error: 'drawMesh not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/mk', async (req, res) => {
  try {
    const { mk } = await import('@ai-native-solutions/fallcarrier-sdk');
    const out = typeof mk === 'function' ? await mk(req.body) : { error: 'mk not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/drawPeers', async (req, res) => {
  try {
    const { drawPeers } = await import('@ai-native-solutions/fallcarrier-sdk');
    const out = typeof drawPeers === 'function' ? await drawPeers(req.body) : { error: 'drawPeers not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/drawRelays', async (req, res) => {
  try {
    const { drawRelays } = await import('@ai-native-solutions/fallcarrier-sdk');
    const out = typeof drawRelays === 'function' ? await drawRelays(req.body) : { error: 'drawRelays not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderLog', async (req, res) => {
  try {
    const { renderLog } = await import('@ai-native-solutions/fallcarrier-sdk');
    const out = typeof renderLog === 'function' ? await renderLog(req.body) : { error: 'renderLog not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/addLog', async (req, res) => {
  try {
    const { addLog } = await import('@ai-native-solutions/fallcarrier-sdk');
    const out = typeof addLog === 'function' ? await addLog(req.body) : { error: 'addLog not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('fallcarrier-api listening on :' + PORT));
