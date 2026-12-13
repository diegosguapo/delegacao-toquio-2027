import fs from 'node:fs';
import { RAW } from '../src/places.mjs';
const UA = { 'User-Agent': 'trip-planner-personal/1.0' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const file = new URL('../src/geo.json', import.meta.url);
const geo = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {};
const BOX = { 'Tóquio': [35.3, 36.0, 139.4, 140.5], Osaka: [34.5, 34.85, 135.3, 135.7], Kyoto: [34.85, 35.15, 135.6, 135.85], Nara: [34.6, 34.75, 135.75, 135.9], Kobe: [34.6, 34.8, 135.1, 135.3], Hakone: [35.15, 35.35, 138.9, 139.15] };

for (const p of RAW) {
  const g = geo[p.id] ||= {};
  if (!g.lat) for (const q of p.q.split(';')) {
    const r = await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=jp&q=' + encodeURIComponent(q), { headers: UA }).then(r => r.json()).catch(() => []);
    await sleep(1100);
    const [a, b, c, d] = BOX[p.city];
    const hit = r.find(h => +h.lat > a && +h.lat < b && +h.lon > c && +h.lon < d);
    if (hit) { Object.assign(g, { lat: +(+hit.lat).toFixed(6), lng: +(+hit.lon).toFixed(6), osm: hit.display_name.split(',').slice(0, 4).join(','), type: hit.type }); break; }
  }
  if (p.wiki && !g.img) {
    const r = await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=800&titles=${encodeURIComponent(p.wiki)}`, { headers: UA }).then(r => r.json()).catch(() => null);
    const pg = r && Object.values(r.query.pages)[0];
    if (pg?.thumbnail) g.img = pg.thumbnail.source;
    await sleep(300);
  }
  console.log(p.id, g.lat ? `${g.lat},${g.lng} [${g.type}] ${g.osm}` : 'NAO ACHOU', p.wiki && !g.img ? '(sem foto)' : '');
  fs.writeFileSync(file, JSON.stringify(geo, null, 1));
}
