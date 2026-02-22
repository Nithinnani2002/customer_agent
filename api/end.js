export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  const { callId } = req.query;
  if (!callId) return res.status(400).json({ error: 'callId required' });
  try {
    const response = await fetch(`https://api.bland.ai/v1/calls/${callId}/stop`, {
      method: 'POST',
      headers: { 'authorization': process.env.BLAND_API_KEY }
    });
    const data = await response.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
