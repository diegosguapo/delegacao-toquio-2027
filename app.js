const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const ic = (n, fill) => `<i class="${fill ? 'ph-fill' : 'ph'} ph-${n}" aria-hidden="true"></i>`;

const CATS = {
  all: ['Tudo', 'map-pin', '#c13526', '旅'], ponto: ['Pontos turísticos', 'bank', '#c13526', '寺'], parque: ['Parques', 'tree', '#2f7d52', '園'],
  comida: ['Restaurantes', 'bowl-food', '#c26a12', '食'], carne: ['Wagyu', 'cow', '#8c2f2a', '肉'], doce: ['Moti e matcha', 'coffee', '#5d7f22', '茶'],
  brecho: ['Brechós', 'handbag', '#71459c', '古'], compras: ['Compras', 'shopping-bag', '#1f7391', '買'], hotel: ['Hotéis', 'bed', '#26366b', '宿'], transporte: ['Transporte', 'train', '#4d586e', '駅'],
};

let DATA, P, KEY, ME, map, layer, meMarker, metroMap, heroTimer;
let compTab = 'rl', compSec = 'agenda', tripTab = 'voos', tripWho = null, phraseCat = 'basico', cat = 'all', metroCity = 'tokyo';
let rate = JSON.parse(store.get('rate') || 'null'), weather = null, agendaDay = null;

/* ---------- acesso: cada código abre a própria entrada ---------- */
const deriveFrom = async (pass, acc) => {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(acc.salt), iterations: acc.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
};
const openEntry = async (key, entry) => {
  const buf = b64(entry);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, buf.slice(12));
  return JSON.parse(new TextDecoder().decode(plain));
};
async function boot(payload) {
  KEY = await crypto.subtle.importKey('raw', b64(payload.k), 'AES-GCM', false, ['decrypt']);
  const box = await (await fetch('data.enc.json', { cache: 'no-cache' })).json();
  const bytes = b64(box.box);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, KEY, bytes.slice(12));
  ME = payload;
  start(JSON.parse(new TextDecoder().decode(plain)));
}
(async () => {
  let acc;
  try { acc = await (await fetch('access.json', { cache: 'no-cache' })).json(); } catch { $('#err').textContent = 'Sem conexão. Abra uma vez com internet.'; return; }
  const saved = store.get('sess');
  if (saved) try { return await boot(JSON.parse(saved)); } catch { store.set('sess', ''); }
  $('#lockForm').onsubmit = async e => {
    e.preventDefault(); $('#err').textContent = 'Abrindo…';
    try {
      const key = await deriveFrom($('#pass').value.trim(), acc);
      let payload = null;
      for (const entry of acc.entries) { try { payload = await openEntry(key, entry); break; } catch {} }
      if (!payload) throw new Error('nao');
      store.set('sess', JSON.stringify(payload));
      await boot(payload);
    } catch (err) { $('#err').textContent = err.message === 'nao' ? 'Código incorreto. Confiram com a comissão.' : 'Não consegui abrir. Tentem de novo com internet.'; }
  };
})();

/* ---------- links ---------- */
const q = p => encodeURIComponent(p.name.replace(/\s*\(.*\)/, '') + (p.approx ? ' ' + p.city.replace('Tóquio', 'Tokyo') : ''));
const apple = p => p.approx ? `https://maps.apple.com/?q=${q(p)}` : `https://maps.apple.com/?ll=${p.lat},${p.lng}&q=${q(p)}`;
const appleRoute = p => `https://maps.apple.com/?daddr=${p.approx ? q(p) : p.lat + ',' + p.lng}&dirflg=r`;
const appleWalk = (from, to) => `https://maps.apple.com/?saddr=${from.lat},${from.lng}&daddr=${to.lat},${to.lng}&dirflg=w`;
const google = p => `https://www.google.com/maps/dir/?api=1&destination=${p.approx ? q(p) : p.lat + ',' + p.lng}&travelmode=transit`;
const street = e => `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${e.lat},${e.lng}`;
const ext = (url, html, cls = '') => `<a class="btn ${cls}" href="${esc(url)}" target="_blank" rel="noopener">${html}</a>`;

/* ---------- peças ---------- */
const photo = (p, cls = '') => `<div class="ph-img ${cls}" style="--c:${CATS[p.cat][2]}"><span lang="ja" aria-hidden="true">${CATS[p.cat][3]}</span>${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</div>`;
const card = (p, kicker = '') => `<button class="stop" data-id="${p.id}">${photo(p)}<div>${kicker ? `<small>${esc(kicker)}</small>` : ''}<h3>${esc(p.name)}</h3><p>${ic('train-simple')} ${esc(p.station)}${p.exits?.[0]?.ref ? ` · saída ${esc(p.exits[0].ref)}` : ''}</p></div></button>`;
const poster = p => `<button class="pcard" data-id="${p.id}">${photo(p)}<div><h3>${esc(p.name)}</h3><p class="mut small">${esc(p.city)}</p></div></button>`;
const head = (title, sub, extra = '', back = true) => `<header class="head"><div class="row1">${back ? `<button class="back" data-back aria-label="Voltar">${ic('caret-left')}</button>` : ''}<h1>${title}</h1><img class="hlogo" src="logo-white.png" alt="eSeleção"></div>${sub ? `<p>${sub}</p>` : ''}${extra}</header>`;
const groupsChips = gs => `<div class="chips">${gs.map(g => `<button data-jump="g-${g.k}">${ic(g.i)} ${g.t}</button>`).join('')}</div>`;

/* ---------- datas ---------- */
const dt = s => new Date(s + 'T12:00:00');
const hotel = () => P[DATA.info.hotel.id];

/* ---------- páginas ---------- */
const PAGES = {
  inicio() {
    const left = Math.max(0, new Date(DATA.info.depart) - Date.now());
    const slides = ['fuji.jpg'];
    const tiles = [['agenda', 'calendar-dots', 'Agenda diária', 'Dia a dia da delegação: treinos, traslados, refeições e jogos', '日', '#b8860b', 'wide'], ['evento', 'trophy', 'Evento', 'Local e caminho a pé', '戦', '#c13526'],['mapa', 'map-trifold', 'Mapa', `${DATA.places.length} lugares`, '地', '#2f7d52'], ['metro', 'train-simple', 'Metrô', 'Tóquio', '駅', '#1d7fb8'], ['restaurantes', 'bowl-steam', 'Restaurantes', 'Por estilo', '食', '#c26a12'], ['compras', 'shopping-bag', 'Compras', 'Eletrônicos, anime, games, carros', '買', '#1f7391'], ['viagem', 'ticket', 'Viagem', 'Voos, hotel e traslados', '旅', '#5468b0'], ['tradutor', 'translate', 'Tradutor', 'Placas e textos', '訳', '#71459c'], ['frases', 'chats-circle', 'Frases', 'Fale japonês', '話', '#b0453c'], ['moeda', 'currency-jpy', 'Conversor', 'Iene → Real', '円', '#a9771b'], ['clima', 'cloud-sun', 'Tempo', 'Previsão da semana', '天', '#1d7fb8']];
    const nextLeg = (ME.flights || [])[0];
    return `<div class="hero"><img class="hlogo" src="logo-white.png" alt="eSeleção">${slides.map((s, i) => `<div class="bg ${i ? '' : 'on'}" style="background-image:url('${esc(s)}')"></div>`).join('')}
        <p class="kana" lang="ja">日本の旅</p><h1>Tóquio<br>2027</h1><p class="hero-sub">FIFAe Finals 2026 · eSeleção</p>
        <div class="count">${left ? `<div><b>${Math.floor(left / 864e5)}</b><small>dias</small></div><div><b>${Math.floor(left / 36e5) % 24}</b><small>horas</small></div><div><b>${Math.floor(left / 6e4) % 60}</b><small>min</small></div>` : '<div style="padding:12px 18px"><b>Boa sorte!</b></div>'}</div></div>
      <div class="pad lift"><div class="card"><p class="kana" lang="ja">あなたの旅</p><h3>Olá, ${esc(ME.name.split(' ')[0])}</h3>
        ${nextLeg ? `<p class="small">Seu primeiro voo: <b>${esc(nextLeg.no)}</b> · ${esc(nextLeg.fc)} → ${esc(nextLeg.tc)}, ${nextLeg.dd} às ${nextLeg.dep}</p>` : `<p class="small">${esc(ME.pendente || 'Passagem em confirmação com a comissão.')}</p>`}
        <p class="small">Refeições: café no hotel. Almoço e janta no hotel, e no estúdio nos dias de competição.</p>${ME.stay ? `<p class="small">Hotel: ${ME.stay.in} a ${ME.stay.out} · ${esc(DATA.info.hotel.name)}</p>` : ''}
        <div class="row"><a class="btn main" href="#/viagem">${ic('ticket', 1)} Ver minha viagem</a><a class="btn" href="#/evento">${ic('trophy', 1)} Ir ao evento</a></div></div>
        <a class="card comp-hero" href="#/competicao"><p class="kana" lang="ja">競技</p><h3>Competição</h3>${(ME.comp || []).map(k => { const g = DATA.comp.games[k], m = g.games[0]; return `<p class="small"><b>${esc(g.name)}</b> · ${esc(g.date)}: 1º jogo vs ${esc(m.opp)} às ${m.jst} (Tóquio) · ${m.brt} (Brasília)</p>`; }).join('')}<span class="btn main">${ic('medal', 1)} Ver calendário e formato</span></a>
        <a class="weather" id="weather" href="#/clima" aria-label="Ver previsão da semana">${weatherHtml()}</a>
        <div class="sec"><h2>Explorar</h2></div>
        <div class="tiles">${tiles.map(t => `<a class="tile${t[6] ? ' ' + t[6] : ''}" href="#/${t[0]}" data-k="${t[4]}" style="--c:${t[5]}"><span class="ic">${ic(t[1], 1)}</span><span><b>${t[2]}</b><small>${t[3]}</small></span></a>`).join('')}</div>
        <div class="sec"><h2>Games, animes e carros</h2><a href="#/compras">Ver tudo</a></div>
        <div class="scroll">${['gundam', 'parco', 'akiba', 'nakano', 'superpotato', 'yodobashi'].map(i => P[i] && poster(P[i])).filter(Boolean).join('')}</div>
        <div class="sec"><h2>Experiências</h2><a href="#/lugares">Ver tudo</a></div>
        <div class="scroll">${['teamlab', 'skytree', 'ginza', 'yanaka'].map(i => P[i] && poster(P[i])).filter(Boolean).join('')}</div>
        <div class="sec"><h2>Imperdíveis</h2><a href="#/mapa">Todos</a></div>
        <div class="scroll">${['sensoji', 'shibuyax', 'skytree', 'teamlab'].map(i => P[i] && poster(P[i])).filter(Boolean).join('')}</div>
      </div>`;
  },

  evento() {
    const ev = DATA.info.event, h = hotel();
    return `${head('Evento', 'FIFAe Finals 2026 · 11 a 17 de janeiro')}<div class="pad">
      <div class="card"><h3>${esc(ev.name)}</h3><p class="small">${esc(ev.addr)}</p><p class="mut small">${esc(ev.note)}</p>
        <div class="row">${ext(`https://maps.apple.com/?saddr=${h.lat},${h.lng}&daddr=${encodeURIComponent(ev.query)}&dirflg=w`, ic('person-simple-walk', 1) + ' Rota a pé no Mapas', 'main')}${ext(`https://maps.apple.com/?q=${encodeURIComponent(ev.query)}`, ic('map-pin', 1) + ' Ver no mapa')}</div></div>
      <div class="card"><img src="maps/ariake.jpg" alt="Mapa de Ariake, Tóquio" style="width:100%;border-radius:12px;display:block"><p class="mut small" style="margin:8px 0 0">Mapa © OpenStreetMap contributors · estúdio marcado no Google Maps</p></div><div class="sec"><h2>Do hotel ao evento</h2></div>
      <div class="card"><p class="small">Hotel: <b>${esc(DATA.info.hotel.name)}</b><br><span class="mut small">${esc(DATA.info.hotel.addr)}</span></p>
        <ol class="steps"><li>Toquem em “Rota a pé no Mapas” para ver o caminho e o tempo de hoje.</li><li>Fica perto: a distância é curta, dá para ir andando todos os dias.</li><li>Confiram a rota antes do primeiro dia e saiam com folga.</li></ol></div>
      <div class="sec"><h2>Volta</h2></div>
      <div class="card"><p class="small">Mesmo caminho ao contrário: no Mapas, troquem origem e destino ou usem “Rota a pé” de novo a partir do evento.</p></div></div>`;
  },

  clima() {
    return `${head('Previsão do tempo', 'Atualiza sozinho ao abrir', `<div class="chips" style="margin:0 -18px -12px">${CITIES.map((x, i) => `<button data-wx="${i}" class="${i === wxCity ? 'on' : ''}">${x[0]}</button>`).join('')}</div>`)}<div class="pad" id="wx">${wxHtml()}</div>`;
  },

  restaurantes: () => groupPage('Restaurantes', 'Escolha pelo estilo de comida', DATA.food),
  compras: () => groupPage('Compras', 'Eletrônicos, animes, games, carros e mais', DATA.shop, `<p class="note">Tax-free: o Japão mudou para o sistema de reembolso em novembro de 2026. Paga-se com imposto e o valor volta na saída do país. Levem o passaporte e confirmem as regras na loja.</p>`),

  lugares() {
    return `${head('Lugares', 'Tudo o que está no mapa', `<div style="margin-top:10px"><input id="search" type="search" placeholder="Buscar lugar, comida, bairro…" aria-label="Buscar"></div>`)}<div class="pad list" id="list">${listHtml('')}</div>`;
  },

  metro() {
    const tabs = `<div class="seg">${[['rota', 'Trajeto'], ['mapa', 'Mapas']].map(([k, t]) => `<button data-mtab="${k}" class="${metroTab === k ? 'on' : ''}">${t}</button>`).join('')}</div>`;
    if (metroTab === 'rota') return `${head('Metrô e trem', 'Digitem de onde saem e para onde vão', tabs)}<div class="pad">${routeUi()}${metroTips()}</div>`;
    return `${head('Metrô', 'Use dois dedos para aproximar', tabs)}
      <div class="pad"><div id="metro" role="img" aria-label="Mapa do metrô"></div>${metroTips()}</div>`;
  },

  viagem() {
    const tabs = [['voos', 'Voos'], ['hoteis', 'Hotel'], ['transfers', 'Traslados'], ['docs', 'Documentos']];
    const seg = (s, label, mine) => `<article class="pass${mine ? ' mine' : ''}"><div class="top"><b>${esc(s.no)}</b><span>${esc(label)}</span></div>
      <div class="route"><div><strong>${esc(s.from)}</strong><b>${s.dep}</b><small>${s.dd} · ${esc(s.fc)}</small></div>
      <div class="mid">${ic('airplane-in-flight', 1)}</div>
      <div><strong>${esc(s.to)}</strong><b>${s.arr}</b><small>${s.ad} · ${esc(s.tc)}</small></div></div>
      <div class="stub"><span>Companhia<b>${esc(s.op)}</b></span><span>Acompanhar<b><a href="https://www.flightradar24.com/data/flights/${encodeURIComponent(s.no.replace(/\(.*?\)/g, '').trim().replace(/\s+/g, '').toLowerCase())}" target="_blank" rel="noopener">FlightRadar24 ↗</a></b></span></div>${s.conferir ? '<p class="note">Confiram este horário no bilhete.</p>' : ''}</article>`;
    const pn = (arr) => (arr || []).map(h => `<div class="stub" style="margin:12px 0 0"><span>Pernoite em ${esc(h.cidade)}<b>${esc(h.hotel)}</b></span><span>Check-in<b>${h.in}</b></span><span>Check-out<b>${h.out}</b></span></div>`).join('');
    let body = '';
    if (tripTab === 'voos') {
      if (ME.all) {
        const who = tripWho || ME.id, x = ME.all.find(a => a.id === who) || ME.all[0], mine = x.id === ME.id;
        body = `<div class="who">${ME.all.map(a => `<button data-who="${esc(a.id)}" class="${a.id === x.id ? 'on' : ''}${a.id === ME.id ? ' mine' : ''}">${esc(a.name)}${a.id === ME.id ? ' (você)' : ''}</button>`).join('')}</div>`
          + `<div class="sec"><h2>${esc(x.name)}${mine ? ' · sua passagem' : ''}</h2></div>`
          + (x.flights.length ? x.flights.map(s => seg(s, mine ? 'Sua passagem' : 'Voo', mine)).join('') : `<p class="note">${esc(x.pendente || 'Sem passagem cadastrada.')}</p>`) + pn(x.paradas);
      }
      else body = ME.flights.length ? ME.flights.map(s => seg(s, 'Seu voo')).join('') : `<p class="note">${esc(ME.pendente || 'Sem passagem cadastrada.')}</p>`;
      if (!ME.all) body += pn(ME.paradas);
      body += `<p class="note">Bagagem conforme o bilhete. Confiram terminal e portão no app da companhia no dia.</p>`;
    }
    if (tripTab === 'hoteis') {
      const h = DATA.info.hotel, p = hotel();
      body = `<article class="card" style="margin-top:14px"><h3>${esc(h.name)}</h3><p class="mut small">${esc(h.addr)}</p>
        ${ME.stay ? `<div class="stub" style="margin:12px -16px 0;padding:14px 16px 6px"><span>Check-in<b>${ME.stay.in}</b></span><span>Check-out<b>${ME.stay.out}</b></span></div>` : `<p class="note">Sem hospedagem cadastrada para você.</p>`}
        <div class="sec"><h2>Alimentação</h2></div><p class="small"><b>${esc(h.meals)}</b></p>
        <ul class="steps">${h.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
        <div class="jpcard" lang="ja">このホテルまでお願いします<br>${esc(h.jp)}<br>${esc(h.addr)}</div><p class="mut small">Mostrem ao taxista: “Para este hotel, por favor”.</p>
        <div class="row">${ext(appleRoute(p), ic('navigation-arrow', 1) + ' Como chegar', 'main')}<a class="btn" href="tel:${h.tel}">${ic('phone', 1)} Ligar</a></div></article>`;
    }
    if (tripTab === 'transfers') body = `<p class="note" style="margin-top:14px">O transporte oficial é organizado pela FIFA. Estas são as alternativas caso precisem.</p>` + DATA.transfers.map(t => `<article class="card"><p class="mut small">${t.time}</p><h3>${esc(t.t)}</h3><ul class="steps">${t.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ul></article>`).join('');
    if (tripTab === 'docs') body = `<div class="card" style="margin-top:14px"><h3>Levar sempre</h3><ul class="steps"><li>Passaporte válido e a confirmação da passagem (no celular ou impressa).</li><li>Carregador universal e tomada tipo A/B: o Japão usa 100 V.</li><li>Cartão internacional e algum iene em dinheiro.</li></ul></div>
        <div class="card"><h3>Emergência</h3><div class="row"><a class="btn main" href="tel:110">${ic('siren', 1)} Polícia 110</a><a class="btn main" href="tel:119">${ic('first-aid', 1)} Ambulância 119</a></div></div>
        <div class="card"><h3>No iPhone</h3><p class="small">No Safari: Compartilhar → “Adicionar à Tela de Início”.</p><div class="row"><button class="btn" data-logout>Sair deste aparelho</button></div></div>`;
    return `${head('Viagem', ME.name, `<div class="chips" style="margin:0 -18px -12px">${tabs.map(([k, t]) => `<button data-trip="${k}" class="${tripTab === k ? 'on' : ''}">${t}</button>`).join('')}</div>`)}<div class="pad">${body}</div>`;
  },

  agenda() {
    const days = DATA.agenda?.days || [];
    if (!days.length) return `${head('Agenda diária', '')}<div class="pad"><div class="card"><p class="small">Agenda em preparação.</p></div></div>`;
    const hoje = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);   // data em Tóquio
    agendaDay ||= (days.find(x => hoje === '2027-01-' + x.num) || days[0]).num;
    const d = days.find(x => x.num === agendaDay) || days[0];
    const row = it => {
      const hora = /\d/.test(it.t || '') && !it.pending;
      const tt = it.pending ? 'A confirmar' : hora ? esc(it.t).replace(/\s*[–·]\s*/g, '<br>') : esc(it.t);
      return `<div class="ag-row k-${esc(it.k)}${it.pending ? ' pend' : ''}"><div class="ag-t${hora ? '' : ' txt'}">${tt}</div><div><div class="ag-ti">${esc(it.title)}${it.prop ? '<span class="ag-pp">proposta</span>' : ''}</div>${it.sub ? `<div class="ag-su">${esc(it.sub)}</div>` : ''}${it.where ? `<div class="ag-w">${esc(it.where)}</div>` : ''}</div></div>`;
    };
    const chips = days.map(x => `<button data-aday="${esc(x.num)}" class="${x.num === d.num ? 'on' : ''}">${esc(x.dow.slice(0, 3))} ${esc(x.num)}</button>`).join('');
    return `${head('Agenda diária', 'Tóquio · 8 a 18 de janeiro de 2027', `<div class="chips" style="margin:0 -18px -12px">${chips}</div>`)}
      <div class="pad">
        <div class="ag-hero"><div class="ag-num">${esc(d.num)}</div><div><span class="ag-tag">${esc(d.tag)}</span><div class="ag-dow">${esc(d.dow)}, ${esc(d.date)}</div></div></div>
        <h2 class="ag-title">${esc(d.title)}</h2><p class="ag-lead">${esc(d.lead)}</p>
        <div class="ag-list">${d.items.map(row).join('')}</div>
        <p class="note">Horários em Tóquio (JST). Brasília = JST − 12 h. Itens marcados como proposta serão confirmados.</p>
      </div>`;
  },

  competicao() {
    const keys = ME.comp || [], cur = keys.includes(compTab) ? compTab : keys[0], g = DATA.comp.games[cur];
    const secs = [['agenda', 'calendar-blank', 'Agenda'], ['jogos', 'trophy', 'Brasil'], ['premios', 'medal', 'Prêmios'], ['regras', 'list-checks', 'Regras']];
    if (cur !== 'rl') secs.splice(2, 0, ['times', 'flag', 'Times']);
    if (g.maps) secs.push(['mapas', 'map-trifold', 'Mapas']);
    secs.push(['hino', 'music-notes', 'Hino']);
    if (g.equipe?.length) secs.push(['elencos', 'users-three', 'Elenco']); else if (cur !== 'rl') secs.push(['elencos', 'users-three', 'Elenco']);
    const sec = secs.some(x => x[0] === compSec) ? compSec : 'agenda';
    const mods = keys.length > 1 ? `<div class="mods">${keys.map(k => { const x = DATA.comp.games[k]; return `<button class="mod ${cur === k ? 'on' : ''}" data-cgame="${k}" style="--m:${x.color};--mi:${x.ink}"><b>${x.name}</b><small>${x.dates}</small></button>`; }).join('')}</div>` : '';
    const tabs = `<nav class="csecs">${secs.map(([k, i, t]) => `<button data-csec="${k}" class="${sec === k ? 'on' : ''}">${ic(i, 1)}<span>${t}</span></button>`).join('')}</nav>`;
    const ev = e => e.length === 3 ? `<div class="ev">${ic(e[1], 1)}<div><b>${e[0]}</b><span>${esc(e[2])}</span></div></div>` : `<div class="ev">${ic(e[1], 1)}<div><span>${esc(e[0])}</span></div></div>`;
    const fl = t => DATA.comp.flags?.[t] ? `<img class="flg" src="https://flagcdn.com/w40/${DATA.comp.flags[t]}.png" alt="" loading="lazy">` : '';
    let body = '';
    if (sec === 'agenda') body = g.agenda.map(d => `<section class="day ${d.jogo ? 'jogo' : ''}"><div class="dd"><b>${d.d.slice(0, 2)}</b><small>${d.dia}</small></div><div class="evs">${d.ev.map(ev).join('')}</div></section>`).join('') + `<p class="note">Horários em Tóquio (JST).</p>`;
    if (sec === 'jogos') {
      const names = ME.equipes?.[cur] || [];
      const stand = `<div class="stand"><div class="shd"><span>#</span><span>Seleção</span><span>J</span><span>V-E-D</span><span>Pts</span></div>${g.teams.map((x, i) => `<div class="srw ${i < 2 ? 'q' : i < 6 ? 'p' : 'o'}"><span>${i + 1}</span><span>${fl(x)} ${esc(x)}</span><span>0</span><span>0-0-0</span><span>0</span></div>`).join('')}</div>`
        + `<div class="legend"><span><i class="lq"></i>Quartas</span><span><i class="lp"></i>Playoff</span>${g.maps ? '<span><i class="lo"></i>Eliminado</span>' : ''}</div>`;
      const mts = g.games.map(m => `<div class="mt"><div class="mh"><span>Rodada ${m.r}</span><div><b>${m.jst}</b><small>Brasília ${m.brt}</small></div></div><div class="mtr"><div class="tm2"><span class="fg">${fl('Brasil')}</span>Brasil</div><em>x</em><div class="tm2"><span class="fg">${fl(m.opp)}</span>${esc(m.opp)}</div></div></div>`).join('');
      body = `<div class="pl">${names.length ? names.map(n => `<span>${esc(n)}</span>`).join('') : ''}</div>`
        + `<div class="sec"><h2>Classificação</h2></div>${stand}`
        + `<div class="sec"><h2>Jogos do Brasil</h2></div>${mts}`
        + (g.bracket ? `<div class="sec"><h2>Knockouts</h2></div><div class="brk">${g.bracket.map(([nm, ms]) => `<div class="bcol"><h4>${nm}</h4>${ms.map(([x, y, jst, brt]) => `<div class="bm ${nm === 'Final' ? 'fin' : ''}"><div class="bl"><span>${ic('shield', 1)} ${x}</span><b>${jst}</b></div><div class="bl"><span>${ic('shield', 1)} ${y}</span><small>Brasília ${brt}</small></div></div>`).join('')}</div>`).join('')}</div><p class="note">A1 = 1º do Grupo A · WPO = vencedor do playoff · WQF = vencedor das quartas · WSF = vencedor das semis. Horário em Tóquio (grande) e Brasília (pequeno).</p>`
        : '')
        + `<div class="sec"><h2>Formato</h2></div><div class="fmtb">${g.format.map(([a, b]) => `<div class="fst"><em>${esc(a)}</em><b>${esc(b)}</b></div>`).join('')}</div>`;
    }
    if (sec === 'premios') body = `<div class="pz">${g.prizes.items.map(([pos, lab, val, n]) => `<div class="pr ${pos === '1º' ? 'gold' : pos === '2º' ? 'silver' : ''}"><b>${pos}</b><span>${esc(lab)}</span><strong>US$ ${val.toLocaleString('pt-BR')}</strong>${pos === '1º' || pos === '2º' ? '' : '<small>cada</small>'}</div>`).join('')}</div><p class="note">${esc(g.prizes.total)}</p>`;
    if (sec === 'regras') body = `<div class="rules">${g.rules.map(([t, s, i]) => `<div class="rule"><i class="ph ph-${i}"></i><b>${esc(t)}</b><span>${esc(s)}</span></div>`).join('')}</div>`;
    if (sec === 'mapas') body = `<div class="sec"><h2>Grupos</h2></div><div class="maps">${g.maps.grupos.map(([n, img]) => `<div class="map" style="background-image:url('${img}')"><em>G</em><b>${esc(n)}</b></div>`).join('')}</div><div class="sec"><h2>Mata-mata · rotação</h2></div><div class="maps">${g.maps.mata.map(([n, img], i) => `<div class="map" style="background-image:url('${img}')"><em>${i + 1}</em><b>${esc(n)}</b></div>`).join('')}</div>`;
    if (sec === 'times') {
      const pais = t => `<details class="pais"><summary>${fl(t)}<b>${esc(t)}</b><small>23 jogadores</small></summary><ol class="jl">${Array.from({ length: 23 }, (_, i) => { const nm = g.jogadores?.[t]?.[i]; return `<li${nm ? (g.destaque?.[t]?.includes(nm) ? ' class="top"' : ' class="next"') : ''}><span>${i + 1}</span>${nm ? esc(nm) : 'Jogador em breve'}</li>`; }).join('')}</ol></details>`;
      body = (g.grupos || []).map(([G, teams]) => `<div class="sec"><h2>${G}</h2></div>${teams.map(pais).join('')}`).join('')
        + `<p class="note">Os nomes de cada país entram aqui assim que forem enviados.</p>`;
    }
    if (sec === 'hino') body = `<div class="hino">${DATA.comp.hino.map(st => `<div class="${st.r ? 'rf' : 'est'}">${st.l.map(esc).join('<br>')}</div>`).join('')}</div><p class="note">Letra em domínio público.</p>`;
    if (sec === 'elencos') body = g.equipe?.length ? `<div class="eq">${g.equipe.map(p => `<figure class="pc"><img src="${p.img}" alt="" loading="lazy"><figcaption><b>${esc(p.n)}</b><small>${p.coach ? 'Coach' : esc(g.name)}</small></figcaption></figure>`).join('')}</div>` : g.elenco ? g.elenco.map(t => `<div class="card"><h3>${esc(t.name)}</h3><div class="pl">${t.players.map(p => `<span>${esc(p)}</span>`).join('')}</div></div>`).join('') : `<div class="soon">${ic('users-three', 1)}<b>Elencos chegam esta semana</b><small>Cada time com os jogadores.</small></div>`;
    return `${head('Competição', 'FIFAe Finals 2026 · Brasil em Tóquio', mods + tabs)}<div class="pad cwrap" style="--m:${g.color};--mi:${g.ink}"><p class="note" style="margin-top:4px">${esc(g.name)} · ${esc(g.group)} · Brasil</p>${body}</div>`;
  },

  tradutor() {
    return `${head('Tradutor', 'Placas, cardápios e conversas')}<div class="pad">
      <div class="sec"><h2>Ler placas com a câmera</h2></div>
      <div class="card"><h3>${ic('camera', 1)} Tradução ao vivo</h3><p class="small">No app <b>Traduzir</b> da Apple, aba <b>Câmera</b>, de Japonês para Português. É só apontar para a placa.</p>
        <div class="row"><a class="btn main full" href="shortcuts://run-shortcut?name=Traduzir">${ic('translate', 1)} Abrir o Traduzir</a></div>
        <p class="note">Configurar uma vez em cada iPhone: app <b>Atalhos</b> → + → “Abrir App” → escolher <b>Traduzir</b> → nomear o atalho exatamente <b>Traduzir</b>. No Traduzir, baixem Japonês e Português para funcionar sem internet.</p></div>
      <div class="card"><h3>${ic('image', 1)} Traduzir uma foto</h3><p class="small">Tirem a foto aqui e segurem o dedo sobre o texto japonês; escolham “Traduzir” no menu do iPhone.</p>
        <label class="btn full" for="shot">${ic('camera', 1)} Fotografar placa ou cardápio</label><input id="shot" class="sr" type="file" accept="image/*" capture="environment"><img id="shotImg" alt="Foto para traduzir" hidden style="width:100%;border-radius:16px;margin-top:12px"></div>
      <div class="sec"><h2>Escrever e mostrar</h2></div>
      <div class="card"><div class="seg" style="margin:0"><button data-dir="pt|ja" class="on">Português → Japonês</button><button data-dir="ja|pt">Japonês → Português</button></div>
        <label for="src">Texto</label><textarea id="src" placeholder="Ex.: vocês têm este modelo em outra cor?"></textarea>
        <div class="row"><button class="btn main full" data-translate>${ic('translate', 1)} Traduzir</button></div><div id="out" aria-live="polite"></div>
        <p class="mut small" style="margin-top:10px">Tradução automática pela internet; o texto é enviado ao serviço de tradução. Não digitem dados pessoais. Frases curtas funcionam melhor.</p></div></div>`;
  },

  frases() {
    const g = DATA.phrases.find(x => x.k === phraseCat);
    return `${head('Frases em japonês', 'Toque na frase para mostrar em tela cheia', `<div class="chips" style="margin:0 -18px -12px">${DATA.phrases.map(x => `<button data-ph="${x.k}" class="${x.k === phraseCat ? 'on' : ''}">${ic(x.i)} ${x.t}</button>`).join('')}</div>`)}
      <div class="pad" style="padding-top:14px">${g.l.map(([pt, ja, ro]) => `<div class="phrase"><button class="txt" data-big="${esc(ja)}" data-pt="${esc(pt)}"><b>${esc(pt)}</b><span class="ja" lang="ja">${esc(ja)}</span><small>${esc(ro)}</small></button><button class="say" data-say="${esc(ja)}" aria-label="Ouvir ${esc(pt)}">${ic('speaker-high', 1)}</button></div>`).join('')}</div>`;
  },

  visitjapan() {
    const passos = [
      ['Abra o site oficial', 'Use só o endereço oficial do governo japonês. Cuidado com sites parecidos que cobram taxa.'],
      ['Crie sua conta', 'Com seu e-mail e uma senha só sua. Não use a senha de ninguém.'],
      ['Escolha a entrada planejada', 'Procure "Registrar entrada/retorno planejado" e depois "Novo registro".'],
      ['Dados do passaporte e pessoais', 'Digite exatamente como está no passaporte (nome, número, validade e data de nascimento).'],
      ['Voo e chegada', 'Informe o voo de chegada no Japão (11/01, Haneda) e o local de hospedagem: DoubleTree by Hilton Tokyo Ariake.'],
      ['Declaração alfandegária', 'Responda as perguntas sobre bens e produtos que você está levando. Na dúvida, marque "sim" e confira com a equipe.'],
      ['Envie os documentos pedidos', 'Se o site pedir foto do passaporte ou do rosto, envie com boa luz e sem reflexo.'],
      ['Salve os QR codes', 'Ao final aparecem os QR codes de imigração e alfândega. Tire print e deixe salvo no celular: na chegada, a internet pode falhar.']
    ];
    return `${head('Visit Japan Web', 'Cadastro de entrada no Japão, online e grátis')}<div class="pad">
      <div class="card" style="margin-top:14px;text-align:center;padding:18px 16px"><p style="margin:0 0 14px">Faça o cadastro antes do embarque, pelo site oficial. Na chegada, a fila fica mais rápida com os QR codes prontos.</p>
      <a class="btn" href="https://www.digital.go.jp/en/news/680a7c43-eea5-40e2-84b6-a883818bfdea" target="_blank" rel="noopener">${ic('qr-code')} Página oficial do Visit Japan Web</a><p class="small mut" style="margin:10px 0 0">Esta página oficial tem o link de cadastro. Abra e siga o link de lá.</p></div>
      <div class="sec"><h2>Passo a passo</h2></div>
      ${passos.map(([t, d], i) => `<div class="card" style="margin-bottom:10px;display:flex;gap:12px;align-items:flex-start"><b style="font-size:20px;min-width:26px">${i + 1}</b><div><b>${t}</b><p class="small" style="margin:4px 0 0">${d}</p></div></div>`).join('')}
      <p class="note">Confira os detalhes no próprio site: ele pode mudar. Em caso de dúvida, fale com o Diego.</p></div>`;
  },
  cartilha() {
    return `${head('Cartilha de terremoto', 'Guia prático para a delegação')}<div class="pad"><div class="card" style="margin-top:14px;text-align:center;padding:22px 16px"><p style="margin:0 0 14px">Antes de viajar, configure os alertas e reconheça a saída do hotel. Durante o tremor, abaixe, cubra e segure-se. Salve o PDF no celular para consultar offline.</p><button class="btn" data-cart>${ic('file-pdf')} Abrir cartilha (PDF)</button><p class="mut small" id="cartMsg"></p></div></div>`;
  },
  seguro() {
    if (!ME.sk) return `${head('Seguro viagem', 'Seu seguro ainda não está cadastrado.')}<div class="pad"><p class="note" style="margin-top:14px">Quando o seguro chegar, ele aparece aqui. Se tiver dúvida, fale com o Diego.</p></div>`;
    return `${head('Seguro viagem', 'Seu seguro, só para você')}<div class="pad"><div class="card" style="margin-top:14px;text-align:center;padding:22px 16px"><p style="margin:0 0 14px">Abra o PDF do seu seguro e salve no celular para ter sempre à mão no Japão.</p><button class="btn" data-seg>${ic('file-pdf')} Abrir seguro (PDF)</button><p class="mut small" id="segMsg"></p></div></div>`;
  },
  moeda() {
    return `${head('Conversor', '<span id="rateInfo">Buscando cotação…</span>')}<div class="pad">
      <div class="card money" style="margin-top:14px"><div class="seg" style="margin:0 0 12px"><button data-money="jpy" class="on">Iene → Real</button><button data-money="brl">Real → Iene</button></div>
        <label class="sr" for="amount">Valor</label><input id="amount" type="text" inputmode="decimal" placeholder="0" autocomplete="off"><p class="mut small" id="unit">ienes (¥)</p><output id="result">R$ 0,00</output>
        <div class="row" style="justify-content:center">${[100, 500, 1000, 3000, 10000].map(v => `<button class="btn" data-quick="${v}">¥${v.toLocaleString('pt-BR')}</button>`).join('')}</div></div>
      <div class="card"><h3>Pagando no cartão</h3><div class="switch"><span>Somar IOF e taxa do cartão</span><input id="useIof" type="checkbox" aria-label="Somar IOF" ${store.get('useIof') === '0' ? '' : 'checked'}></div>
        <div class="switch"><span>Percentual (confira no seu cartão)</span><input id="iof" type="number" step="0.1" min="0" inputmode="decimal" value="${esc(store.get('iof') || '3.5')}" aria-label="Percentual"></div>
        <div class="switch"><span>A etiqueta está sem imposto (税抜): somar 10%</span><input id="tax" type="checkbox" aria-label="Somar imposto japonês"></div></div>
      <div class="card"><h3>Vale a pena comprar?</h3><label for="br">Quanto custa o mesmo item no Brasil (R$)</label><input id="br" type="text" inputmode="decimal" placeholder="Ex.: 350"><p id="verdict" class="note" hidden></p></div>
      <div class="card"><h3>Para ter noção</h3><ul class="steps"><li>Bebida de máquina: ¥130–200</li><li>Onigiri no konbini: ¥150–250</li><li>Ramen: ¥1.000–1.500</li><li>Almoço com wagyu: ¥3.000–8.000</li></ul><p class="mut small">Faixas aproximadas.</p></div></div>`;
  },
};

function groupPage(title, sub, groups, extra = '') {
  return `${head(title, sub, `<div style="margin:0 -18px -12px">${groupsChips(groups)}</div>`)}<div class="pad list">${extra}
    ${groups.map(g => `<section><div class="grp" id="g-${g.k}"><span class="ic">${ic(g.i, 1)}</span><div><h2>${g.t}</h2>${g.d ? `<p class="mut small">${g.d}</p>` : ''}</div></div>
      ${g.ids.map(i => P[i] && card(P[i], P[i].city)).join('')}
      ${g.chains.map(([n, jp, d]) => `<div class="chain"><div><b>${esc(n)}</b><span class="mut small">${esc(d)}</span></div>${ext('https://maps.apple.com/?q=' + encodeURIComponent(jp), ic('map-pin', 1) + ' Perto')}</div>`).join('')}</section>`).join('')}</div>`;
}
function listHtml(term) {
  const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), t = norm(term);
  const found = DATA.places.filter(p => norm(`${p.name} ${p.desc} ${p.city} ${p.station} ${CATS[p.cat][0]}`).includes(t));
  return ['Tóquio', 'Hakone'].map(c => { const l = found.filter(p => p.city === c); return l.length ? `<div class="sec"><h2>${c}</h2></div>${l.map(p => card(p, CATS[p.cat][0])).join('')}` : ''; }).join('') || '<p class="note">Nada encontrado.</p>';
}

/* ---------- tempo: Agência Meteorológica do Japão (semana) + Open-Meteo (agora e horas) ---------- */
const sky = c => c === 0 ? 'sun' : c < 4 ? 'cloud-sun' : c < 50 ? 'cloud-fog' : c < 70 ? 'cloud-rain' : c < 80 ? 'cloud-snow' : 'cloud-rain';
const CITIES = [['Tóquio', '130000', 35.68, 139.76]];
let wxCity = 0; const wxCache = {};
const jmaLook = code => { const c = +code, m = Math.floor(c / 100); return m === 1 ? (c === 100 ? ['sun', 'Sol'] : ['cloud-sun', 'Sol com nuvens']) : m === 2 ? ['cloud', 'Nublado'] : m === 3 ? ['cloud-rain', 'Chuva'] : ['cloud-snow', 'Neve']; };
const omLook = c => [sky(c), c === 0 ? 'Sol' : c < 4 ? 'Sol com nuvens' : c < 50 ? 'Neblina' : c < 70 ? 'Chuva' : c < 80 ? 'Neve' : 'Pancadas'];
const wear = min => min <= 3 ? 'Muito frio: casaco grosso, segunda pele térmica, gorro e luvas.' : min <= 8 ? 'Frio: casaco, blusa quente e segunda pele.' : min <= 14 ? 'Fresco: casaco leve e camadas.' : 'Agradável: camiseta e um agasalho leve.';
const weatherHtml = () => ['Tóquio'].map((n, i) => `<div class="card">${ic(weather ? sky(weather[i].weather_code) : 'thermometer-simple', 1)}<div><b>${weather ? Math.round(weather[i].temperature_2m) + '°' : '–'}</b><span class="mut small">${n} agora</span></div></div>`).join('');
async function loadWeather() {
  try {
    const j = await (await fetch('https://api.open-meteo.com/v1/forecast?latitude=35.68,34.69&longitude=139.76,135.50&current=temperature_2m,weather_code')).json();
    weather = j.map(x => x.current); if ($('#weather')) $('#weather').innerHTML = weatherHtml();
  } catch {}
}
async function loadForecast() {
  const i = wxCity, [, code, lat, lon] = CITIES[i];
  if (wxCache[i] && Date.now() - wxCache[i].at < 18e5) return;
  const get = async u => { try { const r = await fetch(u, { cache: 'no-store' }); return r.ok ? await r.json() : null; } catch { return null; } };
  const [jma, om] = await Promise.all([
    get(`https://www.jma.go.jp/bosai/forecast/data/forecast/${code}.json`),
    get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&timezone=Asia%2FTokyo&current=temperature_2m,apparent_temperature,weather_code&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=8`),
  ]);
  if (!jma && !om) { const old = store.get('wx' + i); wxCache[i] = old ? { ...JSON.parse(old), stale: true, at: 0 } : null; }
  else {
    const days = {};
    om?.daily.time.forEach((d, k) => days[d] = { look: omLook(om.daily.weather_code[k]), max: Math.round(om.daily.temperature_2m_max[k]), min: Math.round(om.daily.temperature_2m_min[k]), pop: om.daily.precipitation_probability_max[k], src: 'om' });
    try { // dados oficiais da JMA têm prioridade sobre o modelo
      const put = (date, o) => { const d = days[date.slice(0, 10)] ||= {}; for (const [k, v] of Object.entries(o)) if (v !== '' && v != null) d[k] = v; };
      const [w, t] = jma[1].timeSeries;
      w.timeDefines.forEach((d, k) => { const a = w.areas[0]; put(d, { look: a.weatherCodes[k] && jmaLook(a.weatherCodes[k]), pop: a.pops[k], src: 'jma' }); });
      t.timeDefines.forEach((d, k) => put(d, { min: t.areas[0].tempsMin[k], max: t.areas[0].tempsMax[k] }));
      const s = jma[0].timeSeries[0];
      s.timeDefines.slice(0, 2).forEach((d, k) => put(d, { look: jmaLook(s.areas[0].weatherCodes[k]), src: 'jma' }));
    } catch {}
    const now = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' }).replace(' ', 'T').slice(0, 13);
    const start = om ? om.hourly.time.findIndex(x => x.slice(0, 13) >= now) : -1;
    const hours = start < 0 ? [] : om.hourly.time.slice(start, start + 24).map((x, k) => ({ h: x.slice(11, 13), t: Math.round(om.hourly.temperature_2m[start + k]), i: sky(om.hourly.weather_code[start + k]), p: om.hourly.precipitation_probability[start + k] }));
    wxCache[i] = { at: Date.now(), now: om?.current, hours, days: Object.entries(days).filter(([d]) => d >= new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Tokyo' })).sort().slice(0, 7) };
    store.set('wx' + i, JSON.stringify(wxCache[i]));
  }
  if ($('#wx') && i === wxCity) $('#wx').innerHTML = wxHtml();
}
function wxHtml() {
  const w = wxCache[wxCity], name = CITIES[wxCity][0];
  if (w === null) return '<p class="note">Sem conexão e sem previsão salva. Conectem à internet.</p>';
  if (!w) return '<p class="note">Buscando a previsão…</p>';
  const first = w.days[0]?.[1];
  return `${w.stale ? '<p class="note">Sem internet: esta é a última previsão salva.</p>' : ''}
    ${w.now ? `<div class="wxnow">${ic(sky(w.now.weather_code), 1)}<div><strong>${Math.round(w.now.temperature_2m)}°</strong><span>${name} agora · sensação ${Math.round(w.now.apparent_temperature)}°</span></div></div>` : ''}
    ${first?.min != null ? `<p class="note">${ic('coat-hanger', 1)} ${wear(+first.min)}</p>` : ''}
    ${w.hours.length ? `<div class="sec"><h2>Próximas 24 horas</h2></div><div class="scroll">${w.hours.map(h => `<div class="hour"><small>${h.h}h</small>${ic(h.i, 1)}<b>${h.t}°</b><small>${h.p ?? 0}%</small></div>`).join('')}</div>` : ''}
    <div class="sec"><h2>7 dias</h2></div><div class="card">${w.days.map(([d, x]) => `<div class="wxday"><span><b>${dt(d).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</b><small>${d.slice(8)}/${d.slice(5, 7)}</small></span>${ic(x.look?.[0] || 'cloud', 1)}<span class="lbl">${x.look?.[1] || '–'}<small>${ic('drop')} ${x.pop ?? '–'}%${x.src === 'jma' ? ' · JMA' : ''}</small></span><span class="t"><b>${x.max ?? '–'}°</b><small>${x.min ?? '–'}°</small></span></div>`).join('')}</div>
    <p class="mut small">Os dias marcados com JMA vêm da Agência Meteorológica do Japão; o “agora” e as horas vêm do Open-Meteo.</p>
    <div class="row">${ext('https://weathernews.jp/app/', 'App Weathernews')}${ext('https://tenki.jp/', 'tenki.jp')}${ext('https://www.jma.go.jp/bosai/map.html#5/34.5/137/&elem=hrpns&contents=nowc', 'Radar de chuva (JMA)')}</div>`;
}

/* ---------- moeda ---------- */
let moneyDir = 'jpy';
async function loadRate() {
  const sources = [
    ['https://economia.awesomeapi.com.br/json/last/JPY-BRL', j => ({ v: +j.JPYBRL.bid, src: 'AwesomeAPI' })],
    ['https://open.er-api.com/v6/latest/JPY', j => ({ v: j.rates.BRL, src: 'ExchangeRate-API' })],
  ];
  for (const [url, read] of sources) try {
    const r = read(await (await fetch(url, { cache: 'no-store' })).json());
    if (r.v > 0) { rate = { ...r, saved: Date.now() }; store.set('rate', JSON.stringify(rate)); break; }
  } catch {}
  calc();
}
const num = s => { s = String(s).trim().replace(/[^\d.,]/g, ''); if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); return parseFloat(s) || 0; };
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
function calc() {
  if (!$('#amount')) return;
  if (!rate) { $('#rateInfo').textContent = 'Sem cotação. Conecte à internet.'; return; }
  const fresh = Date.now() - rate.saved < 6e5;
  $('#rateInfo').textContent = `¥1.000 = ${brl(rate.v * 1000)} · ${rate.src}${fresh ? '' : ' · salva em ' + new Date(rate.saved).toLocaleDateString('pt-BR')}`;
  const fee = ($('#useIof').checked ? 1 + num($('#iof').value) / 100 : 1), tax = $('#tax').checked ? 1.1 : 1, v = num($('#amount').value);
  const total = moneyDir === 'jpy' ? v * tax * rate.v * fee : v / (rate.v * fee * tax);
  $('#unit').textContent = moneyDir === 'jpy' ? 'ienes (¥)' : 'reais (R$)';
  $('#result').textContent = moneyDir === 'jpy' ? brl(total) : '¥ ' + Math.round(total).toLocaleString('pt-BR');
  const br = num($('#br').value), verdict = $('#verdict');
  verdict.hidden = !(br && v && moneyDir === 'jpy');
  if (!verdict.hidden) { const diff = Math.round((1 - total / br) * 100); verdict.textContent = diff > 0 ? `Vale a pena: ${diff}% mais barato que no Brasil (economia de ${brl(br - total)}).` : `No Brasil sai igual ou mais barato (${-diff}% de diferença).`; }
}

/* ---------- tradutor e voz ---------- */
let trDir = 'pt|ja';
async function translate() {
  const text = $('#src').value.trim(), [from, to] = trDir.split('|'), out = $('#out');
  if (!text) return;
  out.innerHTML = '<p class="note">Traduzindo…</p>';
  let res = '';
  try { const j = await (await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`)).json(); res = j[0].map(x => x[0]).join(''); } catch {}
  if (!res) try { const j = await (await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`)).json(); if (j.responseStatus == 200) res = j.responseData.translatedText; } catch {}
  const g = ext(`https://translate.google.com/?sl=${from}&tl=${to}&op=translate&text=${encodeURIComponent(text)}`, 'Abrir no Google Tradutor');
  out.innerHTML = res ? `<div class="jpcard" lang="${to}">${esc(res)}</div><div class="row">${to === 'ja' ? `<button class="btn main" data-big="${esc(res)}" data-pt="${esc(text)}">${ic('arrows-out', 1)} Mostrar grande</button><button class="btn" data-say="${esc(res)}">${ic('speaker-high', 1)} Ouvir</button>` : ''}<button class="btn" data-copy="${esc(res)}">${ic('copy')} Copiar</button>${g}</div>`
    : `<p class="note">Não consegui traduzir agora. Verifiquem a internet.</p><div class="row">${g}</div>`;
}
function say(text) {
  if (!('speechSynthesis' in window)) return alert('Este aparelho não lê em voz alta.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; u.rate = .85; speechSynthesis.speak(u);
}
function big(ja, pt) {
  $('#big').innerHTML = `<div class="in"><p>${esc(pt)}</p><p class="ja" lang="ja">${esc(ja)}</p><button class="btn main" data-say="${esc(ja)}">${ic('speaker-high', 1)} Ouvir</button><button class="btn" data-close>Fechar</button></div>`;
  $('#big').showModal();
}

/* ---------- mapa ---------- */
function ensureMap() {
  if (map) return;
  map = L.map('map', { zoomControl: false }).setView([35.67, 139.76], 12);
  map.attributionControl.addAttribution('© OpenStreetMap · OpenFreeMap');
  L.maplibreGL({ style: 'https://tiles.openfreemap.org/styles/liberty' }).addTo(map);
  layer = L.layerGroup().addTo(map);
  map.on('locationfound', e => { meMarker?.remove(); meMarker = L.marker(e.latlng, { icon: L.divIcon({ className: '', html: '<div class="me"></div>', iconSize: [18, 18] }) }).addTo(map); });
  map.on('locationerror', () => alert('Não consegui acessar a localização. Libere em Ajustes > Privacidade > Localização.'));
  let t;
  $('#rail').addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => {
    const r = $('#rail'); if (!r.children.length) return;
    const el = [...r.children].reduce((a, b) => Math.abs(b.offsetLeft - r.scrollLeft - 16) < Math.abs(a.offsetLeft - r.scrollLeft - 16) ? b : a);
    const p = P[el.dataset.id]; if (p) map.panTo([p.lat, p.lng]);
  }, 180); }, { passive: true });
}
const marker = (p) => L.marker([p.lat, p.lng], {
  title: p.name,
  icon: L.divIcon({ className: '', iconSize: [36, 36], iconAnchor: [18, 40], html: `<div class="pin" style="--c:${CATS[p.cat][2]}">${ic(CATS[p.cat][1], 1)}</div>` }),
}).on('click', () => sheet(p.id));
function renderMap() {
  ensureMap(); layer.clearLayers(); map.invalidateSize();
  $('#cats').innerHTML = Object.entries(CATS).map(([k, c]) => `<button data-c="${k}" class="${k === cat ? 'on' : ''}">${ic(c[1], 1)} ${c[0]}</button>`).join('');
  const pts = DATA.places.filter(p => cat === 'all' || p.cat === cat);
  pts.forEach(p => marker(p).addTo(layer));
  syncTools(); if (stOn || lnOn) ensureRail().then(paintRail);
  $('#rail').innerHTML = pts.map(p => card(p, `${CATS[p.cat][0]} · ${p.city}`)).join('');
  $('#rail').scrollLeft = 0;
  const fit = cat === 'all' ? pts.filter(p => p.city === 'Tóquio' && p.cat !== 'transporte') : pts;
  if (fit.length) map.fitBounds(fit.map(p => [p.lat, p.lng]), { paddingTopLeft: [40, 90], paddingBottomRight: [40, 200], maxZoom: 16, animate: false });
}

/* ---------- metrô ---------- */
const metroCache = {};
async function renderMetro() {
  const city = metroCity, el = $('#metro');
  try {
    if (!metroCache[city]) {
      const buf = await (await fetch(`metro-${city}.enc`)).arrayBuffer();
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, KEY, buf.slice(12));
      const url = URL.createObjectURL(new Blob([plain], { type: 'image/jpeg' })), img = new Image();
      img.src = url; await img.decode(); metroCache[city] = { url, w: img.width, h: img.height };
    }
  } catch { el.innerHTML = '<p class="note">Não foi possível abrir o mapa. Conectem à internet e tentem de novo.</p>'; return; }
  if (!el.isConnected || metroMap) return;
  const { url, w, h } = metroCache[city], bounds = [[0, 0], [h, w]];
  metroMap = L.map(el, { crs: L.CRS.Simple, minZoom: -5, maxZoom: 1, zoomSnap: 0, attributionControl: false });
  L.imageOverlay(url, bounds).addTo(metroMap);
  metroMap.fitBounds(bounds); metroMap.setMaxBounds([[-h * .2, -w * .2], [h * 1.2, w * 1.2]]);
  metroMap.setView([h / 2, w / 2], metroMap.getZoom() + .9, { animate: false });
}

/* ---------- ficha e menu ---------- */
function show(html) { const s = $('#sheet'); s.innerHTML = html; if (!s.open) s.showModal(); s.scrollTop = 0; }
function sheet(id) {
  const p = P[id];
  show(`<button class="round close" data-close aria-label="Fechar">${ic('x')}</button>${photo(p, 'sheet-img')}
    <div class="body"><p class="mut small">${ic(CATS[p.cat][1], 1)} ${CATS[p.cat][0]} · ${esc(p.city)}</p><h2>${esc(p.name)}</h2><p style="margin-top:8px">${esc(p.desc)}</p>
      <div class="row">${ext(appleRoute(p), ic('navigation-arrow', 1) + ' Como chegar', 'main')}${ext(apple(p), ic('map-pin', 1) + ' Apple Maps')}${ext(google(p), 'Google Maps')}${ext('https://www.google.com/search?tbm=isch&q=' + q(p), ic('images') + ' Fotos')}</div>
      ${p.approx ? '<p class="note">Posição aproximada no mapa. Os botões buscam pelo nome: confiram o endereço antes de ir.</p>' : ''}
      ${p.best ? `<p class="note">${esc(p.best)}</p>` : ''}
      <div class="sec"><h2>Metrô e trem</h2></div><p><b>${esc(p.station)}</b><br><span class="mut">${esc(p.line)}</span></p>
      ${(p.exits || []).filter(e => e.ref || e.name).map((e, i) => `<div class="sign"><div><strong>${esc(e.ref || '出口')}</strong><span><b>出口 ${i ? 'Outra saída' : 'Saída mais próxima'}</b>${esc(e.name)} · ~${e.m} m em linha reta</span></div><a href="${esc(street(e))}" target="_blank" rel="noopener">${ic('camera', 1)} Ver a saída no Street View</a></div>`).join('')}
    </div>`);
}
function menu() {
  const items = [['agenda', 'calendar-dots', 'Agenda diária'], ['competicao', 'medal', 'Competição'],['inicio', 'house', 'Início'], ['evento', 'trophy', 'Evento'], ['viagem', 'ticket', 'Viagem'], ['seguro', 'shield-check', 'Seguro viagem'], ['cartilha', 'warning', 'Cartilha terremoto'], ['visitjapan', 'qr-code', 'Visit Japan Web'], ['mapa', 'map-trifold', 'Mapa'], ['metro', 'train-simple', 'Metrô'], ['restaurantes', 'bowl-steam', 'Restaurantes'], ['compras', 'shopping-bag', 'Compras'], ['tradutor', 'translate', 'Tradutor'], ['frases', 'chats-circle', 'Frases'], ['moeda', 'currency-jpy', 'Conversor'], ['clima', 'cloud-sun', 'Tempo'], ['lugares', 'magnifying-glass', 'Buscar']];
  show(`<div class="body"><h2>Menu</h2><nav class="menu">${items.map(([r, i, t]) => `<a href="#/${r}" data-close><span class="ic">${ic(i, 1)}</span>${t}</a>`).join('')}</nav><div class="row"><button class="btn full" data-close>Fechar</button></div></div>`);
}

/* ---------- metrô: trajeto, estações e linhas no mapa ---------- */
const metroTips = () => `<div class="card" style="margin-top:14px"><h3>Como se orientar</h3><ul class="steps"><li>Cada linha tem uma cor e uma letra; cada estação, um número (Asakusa = G19).</li><li>Sigam as placas amarelas 出口 para achar a saída e confiram o número antes de subir.</li><li>Encostem o Suica do iPhone na catraca na entrada e na saída.</li><li>JR, Yurikamome e Rinkai não são metrô: têm catracas próprias, mas o Suica funciona.</li></ul></div>`;
let RT = null, rLoading = null, rSug = { from: [], to: [] }, rFrom = null, rTo = null, metroTab = 'rota';
let stOn = store.get('stOn') === '1', lnOn = store.get('lnOn') === '1', stLayer, lnLayer, stTier, stOrder, lnPolys = [], railReady = false;
const KEY_LINES = new Set(['JR Yamanote', 'Ginza', 'Marunouchi', 'Toei Asakusa', 'Toei Oedo', 'Yurikamome', 'Rinkai', 'Tokyo Monorail', 'JR Chuo (rápida)', 'Keikyu Aeroporto', 'Narita Express', 'Keisei Sky Access', 'Shinkansen Tokaido (Nozomi)', 'Osaka Metro Midosuji', 'JR Osaka Loop', 'JR Kyoto/Kobe (rápida especial)', 'Kyoto Karasuma', 'Kintetsu Nara (expresso Nara–Namba–Kobe)']);
const loadRouter = () => RT ? Promise.resolve(RT) : (rLoading ||= fetch('metro-graph.json').then(r => r.json()).then(g => (RT = buildRouter(g))));
const stName = s => s.en || s.ja, lineTxt = l => RT.LN[l].name;
const normTxt = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const lum = hex => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const badge = l => { const L = RT.LN[l], fg = lum(L.color) > .35 ? '#1a1a1a' : '#fff'; return '<span class="rt-badge" style="background:' + L.color + ';color:' + fg + '">' + (L.code.length > 4 ? ic('train-simple', 1) : esc(L.code)) + '</span>'; };
const walkTxt = km => km < .1 ? 'ao lado' : km < 1 ? '~' + Math.round(km * 1000 / 10) * 10 + ' m a pé' : '~' + km.toFixed(1).replace('.', ',') + ' km a pé';
const pickStation = (kind, item) => { if (kind === 'from') rFrom = item; else rTo = item; };
function suggest(q) {
  if (!RT) return [];
  const out = RT.search(q, 5).map(s => ({ sid: s.id, label: stName(s), sub: s.ja + ' · ' + [...new Set(RT.linesAt(s.id).map(l => l.name))].slice(0, 3).join(', ') }));
  const nq = normTxt(q);
  if (nq.length >= 2) for (const p of DATA.places) {
    if (out.length >= 9) break;
    if (!normTxt(p.name).includes(nq)) continue;
    const n = RT.nearest(p.lat, p.lng); if (!n) continue;
    out.push({ sid: n.s.id, label: p.name, place: p, km: n.km, sub: 'Lugar · estação ' + stName(n.s) + ', ' + walkTxt(n.km) });
  }
  return out;
}
function showSug(kind, q) {
  const box = $('#sug' + (kind === 'from' ? 'From' : 'To')); if (!box) return;
  rSug[kind] = q.trim().length >= 2 ? suggest(q) : [];
  box.innerHTML = rSug[kind].map((x, i) => '<button type="button" data-pick="' + kind + ':' + i + '"><b>' + esc(x.label) + '</b><span>' + esc(x.sub) + '</span></button>').join('') || (q.trim().length >= 2 ? '<p class="small">Não achei. Tentem o nome em inglês (ex.: Asakusa, Shinjuku) ou em japonês.</p>' : '');
}
function routeUi() {
  loadRouter().then(() => { if (route() === 'metro' && metroTab === 'rota') updateRoute(); });
  const hotels = DATA.places.filter(p => p.cat === 'hotel').slice(0, 4);
  return '<div class="card rt"><label for="rFrom">De onde vocês saem</label><div class="fld"><input id="rFrom" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Estação ou lugar (ex.: Ariake)" value="' + esc(rFrom?.label || '') + '"><button type="button" data-gps aria-label="Usar minha localização">' + ic('crosshair') + '</button></div><div id="sugFrom" class="sug"></div>'
    + '<div class="swaprow"><button type="button" class="swap" data-swap aria-label="Inverter origem e destino">' + ic('arrows-down-up') + '<span>Inverter</span></button></div>'
    + '<label for="rTo">Para onde vão</label><div class="fld"><input id="rTo" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Estação ou lugar (ex.: Asakusa)" value="' + esc(rTo?.label || '') + '"></div><div id="sugTo" class="sug"></div>'
    + (hotels.length ? '<p class="small" style="margin-top:12px">Atalhos: toque para usar o hotel</p><div class="rt-chips">' + hotels.map(h => '<button type="button" data-chip="' + esc(h.id) + '">' + ic('bed') + esc(h.name) + '</button>').join('') + '</div>' : '')
    + '</div><div id="rOut" aria-live="polite">' + routeHtml() + '</div>';
}
function routeHtml() {
  if (!RT) return '<p class="small" style="text-align:center;margin:18px 0">Carregando as linhas…</p>';
  if (!rFrom || !rTo) return '<div class="card"><p class="small">Escolham a origem e o destino. Mostro as estações, as baldeações e onde descer. Funciona sem internet depois da primeira abertura.</p></div>';
  if (rFrom.sid === rTo.sid) return '<div class="card"><p class="small">Origem e destino ficam na mesma estação.</p></div>';
  const r = RT.find(rFrom.sid, rTo.sid);
  if (!r) return '<div class="card"><p><b>Não achei caminho por trilhos.</b></p><p class="small">Pode ser um trecho fora das linhas que carreguei. Usem o botão do Maps abaixo.</p>' + mapsBtns() + '</div>';
  const S = RT.ST, ch = r.steps.filter(s => s.type === 'xfer').length;
  let h = '<div class="card rt-sum"><div class="big">~' + r.total + ' min</div><div class="small">' + (ch ? ch + (ch === 1 ? ' baldeação' : ' baldeações') : 'sem baldeação') + ' · ' + r.stops + (r.stops === 1 ? ' parada' : ' paradas') + '</div></div>';
  h += '<ol class="rt-steps">';
  if (rFrom.place) h += '<li class="walk"><span class="rt-ic">' + ic('person-simple-walk', 1) + '</span><div>Saiam de <b>' + esc(rFrom.label) + '</b> e andem até a estação <b>' + esc(stName(S[rFrom.sid])) + '</b> (' + walkTxt(rFrom.km) + ').</div></li>';
  for (const s of r.steps) {
    if (s.type === 'ride') {
      const a = S[s.stops[0]], b = S[s.stops.at(-1)], mid = s.stops.slice(1, -1).map(i => stName(S[i])), n = s.stops.length - 1, L = RT.LN[s.line];
      h += '<li class="ride" style="--lc:' + L.color + '"><span class="rt-ic">' + badge(s.line) + '</span><div><div class="rt-line">' + esc(L.name) + '</div>Embarquem em <b>' + esc(stName(a)) + '</b>, ' + (L.loop ? 'sentido <b>' + esc(stName(S[s.toward])) + '</b>' : 'rumo a <b>' + esc(stName(S[s.toward])) + '</b>') + '.'
        + (n > 1 ? '<details><summary>' + n + ' paradas · ~' + Math.round(s.min) + ' min</summary><p>' + (mid.length ? 'Passam por: ' + mid.map(esc).join(', ') + '.' : '') + '</p></details>' : '<div class="small">1 parada · ~' + Math.round(s.min) + ' min</div>')
        + '<div class="rt-out">' + ic('sign-out') + ' <span>Desçam em <b>' + esc(stName(b)) + '</b></span></div></div></li>';
    } else if (s.type === 'xfer') h += '<li class="xfer"><span class="rt-ic">' + ic('arrows-left-right', 1) + '</span><div>Baldeação em <b>' + esc(stName(S[s.at])) + '</b>: sigam as placas da linha <b>' + esc(lineTxt(s.to)) + '</b> (~' + Math.round(s.min) + ' min com as caminhadas).</div></li>';
    else h += '<li class="walk"><span class="rt-ic">' + ic('person-simple-walk', 1) + '</span><div>Caminhem de <b>' + esc(stName(S[s.from])) + '</b> até <b>' + esc(stName(S[s.to])) + '</b> (~' + Math.max(2, s.min) + ' min). Pode haver saída pela rua.</div></li>';
  }
  if (rTo.place) h += '<li class="walk"><span class="rt-ic">' + ic('flag-checkered', 1) + '</span><div>Da estação <b>' + esc(stName(S[rTo.sid])) + '</b> até <b>' + esc(rTo.label) + '</b>: ' + walkTxt(rTo.km) + '. Sigam as placas amarelas <b>出口</b> e confiram a saída no Maps.</div></li>';
  else h += '<li class="walk"><span class="rt-ic">' + ic('flag-checkered', 1) + '</span><div>Cheguem em <b>' + esc(stName(S[rTo.sid])) + '</b>. Sigam as placas amarelas <b>出口</b> até a saída certa.</div></li>';
  h += '</ol>' + mapsBtns() + '<p class="small rt-note">Tempo estimado, sem contar a espera pelo trem. A tarifa o Suica desconta sozinho na saída. Quando houver trens expressos, as placas da plataforma mandam mais que este roteiro. Linhas e estações vêm do OpenStreetMap.</p>';
  return h;
}
function mapsBtns() {
  const a = RT.ST[rFrom.sid], b = RT.ST[rTo.sid], o = encodeURIComponent((a.en || a.ja) + ' Station Japan'), d = encodeURIComponent((b.en || b.ja) + ' Station Japan');
  return '<div class="row"><a class="btn full" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin=' + o + '&destination=' + d + '&travelmode=transit">' + ic('map-trifold', 1) + ' Conferir horários e tarifa no Google Maps</a></div>';
}
function updateRoute() { const o = $('#rOut'); if (o) o.innerHTML = routeHtml(); }
function choose(kind, item) {
  pickStation(kind, item);
  const inp = $(kind === 'from' ? '#rFrom' : '#rTo'); if (inp) inp.value = item.label;
  const box = $('#sug' + (kind === 'from' ? 'From' : 'To')); if (box) box.innerHTML = '';
  updateRoute();
  if (kind === 'from' && !rTo) $('#rTo')?.focus();
}
function useGps() {
  if (!navigator.geolocation) return alert('Este aparelho não deu a localização.');
  navigator.geolocation.getCurrentPosition(pos => {
    loadRouter().then(() => { const n = RT.nearest(pos.coords.latitude, pos.coords.longitude, 6); if (!n) return alert('Vocês parecem estar longe das estações que conheço.'); choose('from', { sid: n.s.id, label: 'Minha localização', place: { name: 'Minha localização' }, km: n.km }); });
  }, () => alert('Não consegui a localização. Liguem a localização do Safari ou digitem a estação.'), { enableHighAccuracy: true, timeout: 12000 });
}
/* estações e linhas sobre o mapa (ligados pelos botões do mapa) */
function syncTools() { $$('#maptools button').forEach(b => { const on = b.dataset.tool === 'st' ? stOn : lnOn; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
async function ensureRail() {
  await loadRouter(); if (!map || railReady) return;
  lnLayer = L.layerGroup().addTo(map); stLayer = L.layerGroup().addTo(map);
  // importância: 0 = grandes baldeações (4+ linhas), 1 = 3 linhas ou perto de hotel/lugar do roteiro, 2 = 2 linhas, 3 = as demais
  const near = new Set(DATA.places.map(p => RT.nearest(p.lat, p.lng, 1)).filter(Boolean).map(n => n.s.id));
  stTier = RT.ST.map(s => { const n = new Set(RT.linesAt(s.id).map(l => l.name)).size; return n >= 4 ? 0 : (n >= 3 || near.has(s.id)) ? 1 : n >= 2 ? 2 : 3; });
  stOrder = RT.ST.map(s => s.id).sort((x, y) => stTier[x] - stTier[y]);
  map.on('moveend', () => { if (route() === 'mapa') paintRail(); });
  railReady = true;
}
function paintRail() {
  if (!railReady) return;
  const z = map.getZoom();
  lnLayer.clearLayers(); lnPolys = [];
  if (lnOn) for (const Ln of RT.LN) {
    const pts = Ln.seq.map(i => [RT.ST[i].lat, RT.ST[i].lon]); if (pts.length < 2) continue; if (Ln.loop) pts.push(pts[0]);
    const key = KEY_LINES.has(Ln.name), pl = L.polyline(pts, { color: Ln.color, weight: key ? 3.5 : 2.5, opacity: key || z >= 14 ? (key ? .6 : .45) : 0, interactive: false, lineJoin: 'round' }).addTo(lnLayer);
    lnPolys.push([pl, key]);
  }
  stLayer.clearLayers();
  if (!stOn) return;
  const b = map.getBounds().pad(.15), min = [10.5, 13, 14, 15], rad = [8, 7, 6, 5], lab = [11.5, 13.5, 14.5, 15.5];
  let n = 0;
  for (const id of stOrder) {
    const t = stTier[id], s = RT.ST[id]; if (z < min[t] || !b.contains([s.lat, s.lon])) continue;
    if (++n > 230) break;
    const col = RT.linesAt(id)[0]?.color || '#26366b';
    const m = L.circleMarker([s.lat, s.lon], { radius: rad[t], color: col, weight: t === 0 ? 4 : 3, fillColor: '#fff', fillOpacity: 1, bubblingMouseEvents: false }).addTo(stLayer).on('click', () => stationSheet(id));
    if (z >= lab[t]) m.bindTooltip(esc(stName(s)), { permanent: true, direction: 'right', offset: [rad[t], 0], className: 'stl', opacity: 1 });
  }
}
async function toggleTool(k) {
  if (k === 'st') { stOn = !stOn; store.set('stOn', stOn ? '1' : '0'); } else { lnOn = !lnOn; store.set('lnOn', lnOn ? '1' : '0'); }
  syncTools(); await ensureRail(); paintRail();
}
function stationSheet(id) {
  const s = RT.ST[id], ls = [...new Map(RT.linesAt(id).map(l => [l.name, l])).values()];
  show('<button class="round close" data-close aria-label="Fechar">' + ic('x') + '</button><div class="body"><p class="mut small"><span aria-hidden="true">🚉</span> Estação</p><h2>' + esc(stName(s)) + '</h2><p class="mut" lang="ja">' + esc(s.ja || '') + '</p>'
    + '<div class="sec"><h2>Linhas</h2></div>' + ls.map(l => '<div class="st-ln">' + badge(l.id) + '<span>' + esc(l.name) + '</span></div>').join('')
    + '<div class="row"><button type="button" class="btn main" data-st-from="' + id + '">' + ic('sign-out', 1) + ' Sair daqui</button><button type="button" class="btn" data-st-to="' + id + '">' + ic('flag-checkered', 1) + ' Chegar aqui</button></div>'
    + '<div class="row"><a class="btn" target="_blank" rel="noopener" href="https://maps.apple.com/?ll=' + s.lat + ',' + s.lon + '&q=' + encodeURIComponent(stName(s) + ' Station') + '">' + ic('map-pin', 1) + ' Apple Maps</a></div>'
    + '<p class="note">As posições vêm do OpenStreetMap e as linhas no mapa são esquemáticas, ligando as estações em linha reta. Para achar a saída, sigam as placas amarelas <b>出口</b>.</p></div>');
}

/* ---------- navegação ---------- */
const route = () => { const r = location.hash.slice(2); return r === 'mapa' || PAGES[r] ? r : 'inicio'; };
function render(keepScroll) {
  const r = route(), y = scrollY;
  clearInterval(heroTimer); metroMap?.remove(); metroMap = null;
  $('#page').hidden = r === 'mapa'; $('#mapwrap').hidden = r !== 'mapa';
  $$('#tabs a').forEach(a => { const on = a.hash === '#/' + r; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  $('#menuBtn').classList.toggle('on', !['inicio', 'competicao', 'evento', 'mapa'].includes(r));
  if (r === 'mapa') { $('#page').innerHTML = ''; return renderMap(); }
  $('#page').innerHTML = `<div class="${keepScroll ? '' : 'in'}">${PAGES[r]()}</div>`;
  scrollTo(0, keepScroll ? y : 0);
  if (r === 'inicio') { let i = 0; heroTimer = setInterval(() => { const s = $$('.hero .bg'); if (!s.length || matchMedia('(prefers-reduced-motion:reduce)').matches) return; s[i].classList.remove('on'); i = (i + 1) % s.length; s[i].classList.add('on'); }, 5000); }
  if (r === 'metro' && metroTab === 'mapa') renderMetro();
  if (r === 'clima') loadForecast();
  if (r === 'moeda') { calc(); loadRate(); }
}
function start(data) {
  DATA = data; P = Object.fromEntries(data.places.map(p => [p.id, p]));
  $('#lock').hidden = true; $('#app').hidden = false;
  addEventListener("hashchange", () => { $("#sheet").close(); render(); });
  render(); loadWeather(); loadRate();
}

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'rFrom' || t.id === 'rTo') { const k = t.id === 'rFrom' ? 'from' : 'to'; if (k === 'from') rFrom = null; else rTo = null; showSug(k, t.value); updateRoute(); }
});
document.addEventListener('click', async e => {
  if (e.target === $('#sheet')) return $('#sheet').close();
  const t = e.target.closest('button, a'); if (!t || !DATA) return;
  const d = t.dataset;
  if ('close' in d) t.closest('dialog')?.close();
  else if (t.id === 'menuBtn') menu();
  else if (t.id === 'locate') map.locate({ setView: true, maxZoom: 16, enableHighAccuracy: true });
  else if ('back' in d) history.length > 1 ? history.back() : location.hash = '#/inicio';
  else if (d.id) sheet(d.id);
  else if (d.jump) document.getElementById(d.jump).scrollIntoView({ behavior: 'smooth' });
  else if (d.wx !== undefined) { wxCity = +d.wx; render(); }
  else if (d.metro) { metroCity = d.metro; render(true); }
  else if (d.tool) toggleTool(d.tool);
  else if (d.stFrom != null || d.stTo != null) { const k = d.stFrom != null ? 'from' : 'to', s = RT.ST[+(d.stFrom ?? d.stTo)]; pickStation(k, { sid: s.id, label: stName(s) }); metroTab = 'rota'; $('#sheet').close(); if (location.hash === '#/metro') render(); else location.hash = '#/metro'; }
  else if (d.mtab) { metroTab = d.mtab; render(); }
  else if (d.pick) { const [k, i] = d.pick.split(':'); const it = rSug[k][+i]; if (it) choose(k, it); }
  else if ('swap' in d) { [rFrom, rTo] = [rTo, rFrom]; $('#rFrom').value = rFrom?.label || ''; $('#rTo').value = rTo?.label || ''; updateRoute(); }
  else if ('gps' in d) useGps();
  else if (d.chip) { const h = P[d.chip]; if (!h) return; const n = RT?.nearest(h.lat, h.lng); if (!n) return; choose(!rFrom ? 'from' : 'to', { sid: n.s.id, label: h.name, place: h, km: n.km }); }
  else if (d.seg !== undefined) {
    // abre a janela antes (evita bloqueio de pop-up) e carrega o PDF cifrado depois
    const w = window.open('', '_blank'), msg = $('#segMsg');
    try {
      if (!ME.sk) throw new Error('sem seguro');
      const sk = await crypto.subtle.importKey('raw', b64(ME.sk), 'AES-GCM', false, ['decrypt']);
      const buf = await (await fetch(`seguro/${ME.id}.enc`)).arrayBuffer();
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, sk, buf.slice(12));
      const url = URL.createObjectURL(new Blob([plain], { type: 'application/pdf' }));
      if (w) w.location.href = url; else location.href = url;
    } catch { if (w) w.close(); if (msg) msg.textContent = 'Não foi possível abrir o seguro. Conecte-se à internet e tente de novo.'; }
  }
  else if (d.cart !== undefined) {
    // mesmo padrão do seguro: abre a janela antes (evita bloqueio de pop-up) e decifra com a chave do conteúdo
    const w = window.open('', '_blank'), msg = $('#cartMsg');
    try {
      const buf = await (await fetch('cartilha.enc')).arrayBuffer();
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, KEY, buf.slice(12));
      const url = URL.createObjectURL(new Blob([plain], { type: 'application/pdf' }));
      if (w) w.location.href = url; else location.href = url;
    } catch { if (w) w.close(); if (msg) msg.textContent = 'Não foi possível abrir a cartilha. Conecte-se à internet e tente de novo.'; }
  }
  else if (d.aday) { agendaDay = d.aday; render(true); }
  else if (d.cgame) { compTab = d.cgame; render(true); }
  else if (d.csec) { compSec = d.csec; render(true); }
  else if (d.trip) { tripTab = d.trip; render(); }
  else if (d.who) { tripWho = d.who; render(); }
  else if (d.ph) { phraseCat = d.ph; render(); }
  else if (d.c) { cat = d.c; renderMap(); }
  else if (d.say) say(d.say);
  else if (d.big) big(d.big, d.pt);
  else if (d.copy) navigator.clipboard?.writeText(d.copy).then(() => t.textContent = 'Copiado');
  else if ('translate' in d) translate();
  else if (d.dir) { trDir = d.dir; $$('[data-dir]').forEach(b => b.classList.toggle('on', b === t)); $('#out').innerHTML = ''; $('#src').placeholder = d.dir === 'pt|ja' ? 'Ex.: vocês têm este modelo em outra cor?' : 'Colem aqui o texto em japonês'; }
  else if (d.money) { moneyDir = d.money; $$('[data-money]').forEach(b => b.classList.toggle('on', b === t)); $('#amount').value = ''; calc(); }
  else if (d.quick) { moneyDir = 'jpy'; $$('[data-money]').forEach(b => b.classList.toggle('on', b.dataset.money === 'jpy')); $('#amount').value = d.quick; calc(); }
  else if ('logout' in d) { try { localStorage.removeItem('sess'); } catch {} location.reload(); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'search') $('#list').innerHTML = listHtml(t.value);
  else if (['amount', 'iof', 'br', 'tax', 'useIof'].includes(t.id)) { if (t.id === 'iof') store.set('iof', t.value); if (t.id === 'useIof') store.set('useIof', t.checked ? '1' : '0'); calc(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'shot' && e.target.files[0]) { const i = $('#shotImg'); i.src = URL.createObjectURL(e.target.files[0]); i.hidden = false; }
});
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
