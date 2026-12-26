// Gera o site cifrado.
// Uso: PEOPLE=/caminho/fora/do/repo/people.json node tools/build.mjs
// people.json (NÃO publicar): [{ id, name, role: 'staff-all'|'staff'|'player', code, stay: {in,out}|null, flights: [...] }]
// Cada código abre só a própria passagem; 'staff-all' vê todas. Todos abrem o mesmo conteúdo público (mapa, dicas etc.).
import fs from 'node:fs'; import crypto from 'node:crypto';
import { RAW } from '../src/places.mjs';
import * as X from '../src/extra.mjs';
import { COMP } from '../src/competicao.mjs';
import { agendaComVoos } from '../src/agenda.mjs';

const PEOPLE = process.env.PEOPLE; if (!PEOPLE) throw new Error('defina PEOPLE=caminho/people.json (fora do repositório)');
const people = JSON.parse(fs.readFileSync(PEOPLE, 'utf8'));
const codes = people.map(p => p.code), ids = people.map(p => p.id);
if (new Set(codes).size !== codes.length) throw new Error('códigos repetidos');
if (new Set(ids).size !== ids.length) throw new Error('ids repetidos');
for (const p of people) if (!p.code || p.code.length < 5) throw new Error('código curto demais: ' + p.id);

const geo = JSON.parse(fs.readFileSync(new URL('../src/geo.json', import.meta.url)));
const places = RAW.map(({ q, wiki, ...p }) => { const g = geo[p.id]; if (!g?.lat) throw new Error('sem coordenada: ' + p.id);
  return { ...p, lat: g.lat, lng: g.lng, approx: !!g.approx, img: g.img, exits: (g.exits || []).filter(e => e.ref !== 'EV専用' && !(p.id !== 'imahan' && e.name.includes('つくば'))) }; });
const placeIds = new Set(places.map(p => p.id));
for (const g of [...X.FOOD, ...X.SHOP]) for (const id of g.ids) if (!placeIds.has(id)) throw new Error('grupo com id inexistente: ' + id);
if (!placeIds.has(X.HOTEL.id)) throw new Error('hotel sem lugar: ' + X.HOTEL.id);

const K = crypto.randomBytes(32);                          // chave do conteúdo: só sai de dentro de cada código
const encRaw = (key, buf) => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key, iv);
  return Buffer.concat([iv, c.update(buf), c.final(), c.getAuthTag()]); };  // iv(12) + cifrado + tag

const shared = { places, info: { depart: '2027-01-11T00:00:00+09:00', hotel: X.HOTEL, event: X.EVENT }, food: X.FOOD, shop: X.SHOP, transfers: X.TRANSFERS, phrases: X.PHRASES, comp: COMP, agenda: { days: agendaComVoos(people) } };
fs.writeFileSync(new URL('../site/data.enc.json', import.meta.url), JSON.stringify({ v: 2, box: encRaw(K, Buffer.from(JSON.stringify(shared))).toString('base64') }));

for (const n of ['tokyo']) fs.writeFileSync(new URL(`../site/metro-${n}.enc`, import.meta.url), encRaw(K, fs.readFileSync(new URL(`../src/metro-${n}.jpg`, import.meta.url))));
// cartilha de terremoto (PDF fora do repositório): cifrada com K, como o metrô. Uso: CARTILHA=/caminho/cartilha.pdf
if (process.env.CARTILHA) fs.writeFileSync(new URL('../site/cartilha.enc', import.meta.url), encRaw(K, fs.readFileSync(process.env.CARTILHA)));

// acesso: uma entrada por código; a senha abre a sua entrada (PBKDF2 uma vez, depois testa cada entrada)
const salt = crypto.randomBytes(16), iter = 600000;
const everyone = people.map(p => ({ id: p.id, name: p.name, stay: p.stay, flights: p.flights, paradas: p.paradas || [], pendente: p.pendente || null }));
// seguro viagem: um PDF por pessoa, cifrado com uma chave própria (sk) que só sai de dentro do código dela
fs.rmSync(new URL('../site/seguro/', import.meta.url), { recursive: true, force: true });
const segKeys = {};
for (const p of people) if (p.seguro) {
  const sk = crypto.randomBytes(32); segKeys[p.id] = sk;
  fs.mkdirSync(new URL('../site/seguro/', import.meta.url), { recursive: true });
  fs.writeFileSync(new URL(`../site/seguro/${p.id}.enc`, import.meta.url), encRaw(sk, fs.readFileSync(p.seguro)));
}
const entries = people.map(p => {
  const key = crypto.pbkdf2Sync(p.code, salt, iter, 32, 'sha256');
  const staff = p.role.startsWith('staff'), keys = staff ? ['rl', 'console', 'mobile'] : p.comp;
  const equipes = Object.fromEntries(keys.map(k => [k, people.filter(q => !q.role.startsWith('staff') && q.comp.includes(k)).map(q => q.name)]));
  const payload = { k: K.toString('base64'), sk: segKeys[p.id] ? segKeys[p.id].toString('base64') : null, id: p.id, name: p.name, role: p.role, stay: p.stay, flights: p.flights, paradas: p.paradas || [], pendente: p.pendente || null, all: p.role === 'staff-all' ? everyone : undefined, comp: keys, equipes };
  return encRaw(key, Buffer.from(JSON.stringify(payload))).toString('base64');
});
// ordem embaralhada: a lista pública não revela quem é quem
for (let i = entries.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [entries[i], entries[j]] = [entries[j], entries[i]]; }
fs.writeFileSync(new URL('../site/access.json', import.meta.url), JSON.stringify({ v: 2, salt: salt.toString('base64'), iter, entries }));
console.log(places.length, 'lugares;', people.length, 'códigos;', places.filter(p => p.img).length, 'com foto');
