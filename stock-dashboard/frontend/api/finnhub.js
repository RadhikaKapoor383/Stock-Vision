export default async function handler(req, res) {
  const { type, symbol = '' } = req.query;

  let path;
  if (type === 'news') {
    path = 'news?category=general';
  } else if (type === 'quote' && /^[A-Z.]{1,10}$/.test(symbol)) {
    path = `quote?symbol=${symbol}`;
  } else {
    return res.status(400).json({ error: 'Invalid request' });
  }

  try {
    const r = await fetch(`https://finnhub.io/api/v1/${path}&token=${process.env.FINNHUB_KEY}`);
    res.status(r.status).json(await r.json());
  } catch {
    res.status(502).json({ error: 'Finnhub request failed' });
  }
}
