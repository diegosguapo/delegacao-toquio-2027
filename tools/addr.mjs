import fs from 'node:fs';
const A = { katsuoji:'大阪府箕面市粟生間谷2914-1', nara_kt:'奈良県奈良市東向中町29', ruru:'京都府京都市東山区下弁天町51', tsunahachi:'東京都新宿区新宿三丁目31-8', maisen:'東京都渋谷区神宮前四丁目8-5', izuju:'京都府京都市東山区祇園町北側292', musashi:'京都府京都市中京区恵比須町440', kaneyo:'京都府京都市中京区松ケ枝町456', nishiki:'京都府京都市中京区東魚屋町', hatsuhana:'神奈川県足柄下郡箱根町湯本635', hiraso:'奈良県奈良市今御門町30', zanmai:'東京都中央区築地四丁目11-9', shizuka:'奈良県奈良市登大路町59' };
const f = 'src/geo.json', g = JSON.parse(fs.readFileSync(f));
for (const [id, q] of Object.entries(A)) {
  const r = await (await fetch('https://msearch.gsi.go.jp/address-search/AddressSearch?q=' + encodeURIComponent(q))).json();
  if (!r[0]) { console.log(id, 'NAO ACHOU'); continue; }
  const [lng, lat] = r[0].geometry.coordinates;
  Object.assign(g[id] ||= {}, { lat: +lat.toFixed(6), lng: +lng.toFixed(6), approx: true });
  console.log(id, lat, lng, r[0].properties.title);
}
fs.writeFileSync(f, JSON.stringify(g, null, 1));
