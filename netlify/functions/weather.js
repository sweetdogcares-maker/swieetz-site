exports.handler = async () => {
  const key = process.env.OPENWEATHER_KEY;
  if (!key) return { statusCode: 500, body: JSON.stringify({ error: 'missing key' }) };
  try {
    const r = await fetch('https://api.openweathermap.org/data/2.5/weather?q=Warri,NG&units=metric&appid=' + key);
    if (!r.ok) return { statusCode: 502, body: JSON.stringify({ error: 'weather unavailable' }) };
    const d = await r.json();
    const temp = Math.round(d.main.temp);
    const mode = temp >= 31 ? 'hot' : temp <= 25 ? 'cold' : 'mild';
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=600' },
      body: JSON.stringify({ temp, mode })
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: 'failed' }) };
  }
};
