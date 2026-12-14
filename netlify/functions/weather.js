exports.handler = async () => {
  try {
    const key = process.env.OPENWEATHER_API_KEY;
    const r = await fetch('https://api.openweathermap.org/data/2.5/weather?lat=5.5167&lon=5.75&units=metric&appid=' + key);
    const d = await r.json();
    const temp = Math.round(d.main.temp);
    const rainy = ['Rain', 'Drizzle', 'Thunderstorm'].includes(d.weather[0].main);
    const mode = rainy || temp <= 26 ? 'cold' : temp >= 29 ? 'hot' : 'mild';
    return { statusCode: 200, headers: { 'Cache-Control': 'public, max-age=1800' }, body: JSON.stringify({ temp, mode }) };
  } catch (e) {
    return { statusCode: 500, body: '{}' };
  }
};
