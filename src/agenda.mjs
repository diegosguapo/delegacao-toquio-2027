// Agenda diária da delegação (Tóquio, 8 a 18/01/2027).
// Fonte única: o app (tools/build.mjs) e o PDF (agenda-diaria-toquio/gen.mjs) leem daqui.
// Horários em Tóquio (JST). prop: horário sugerido por nós, a validar. pending: sem horário no briefing.
// Voos: agendaComVoos() puxa chegadas e saídas de people.json (fora do repositório), sem códigos de reserva.

export const AGENDA_DAYS = [
  { num: '08', dow: 'Sexta-feira', date: '8 de janeiro', tag: 'Chegadas',
    title: 'Chegada do Rocket League',
    lead: 'Chegadas da equipe de Rocket League. Check-in no hotel a partir das 15h.',
    items: [
      { t: '12:00–13:00', k: 'meal', title: 'Almoço', where: 'Hotel' },
      { t: '18:00–19:00', k: 'meal', title: 'Janta', where: 'Hotel' },
    ],
    foot: 'Check-in a partir das 15h · check-out até 12h.' },

  { num: '09', dow: 'Sábado', date: '9 de janeiro', tag: 'Rocket League',
    title: 'Conteúdo e media day',
    lead: 'Dia de conteúdo. Media day com horário a confirmar.',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '12:00–13:00', k: 'meal', title: 'Almoço', where: 'Hotel' },
      { t: '18:00–19:00', k: 'meal', title: 'Janta', where: 'Hotel' },
      { pending: true, t: '', k: 'content', title: 'Conteúdo e media day', sub: 'Horário a confirmar', where: 'Estúdio' },
    ],
    foot: 'Conteúdo e media day: horário a confirmar.' },

  { num: '10', dow: 'Domingo', date: '10 de janeiro', tag: 'Rocket League',
    title: 'Briefing e aquecimento de palco',
    lead: 'Briefing às 15h. Aquecimento de palco do Grupo B às 19h: criação de lobby, checagem de espectadores e um ensaio curto.',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '12:00–13:00', k: 'meal', title: 'Almoço', where: 'Hotel' },
      { t: '14:20', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '15:00', k: 'brief', title: 'Briefing dos jogadores', sub: 'Rocket League', where: 'Estúdio' },
      { t: '17:00–18:00', k: 'meal', title: 'Janta', where: 'Hotel' },
      { t: '18:30', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '19:00–21:00', k: 'train', title: 'Aquecimento de palco · Grupo B', sub: 'Lobby, checagem de espectadores e ensaio curto', where: 'Estúdio' },
      { t: '21:20', k: 'transfer', title: 'Retorno ao hotel', where: 'Estúdio → Hotel', prop: true },
      { pending: true, t: '', k: 'content', title: 'Conteúdo e media day', sub: 'Horário a confirmar', where: 'Estúdio' },
    ],
    foot: 'Conteúdo e media day: horário a confirmar.' },

  { num: '11', dow: 'Segunda-feira', date: '11 de janeiro', tag: 'Rocket League · Grupo B',
    title: 'Fase de grupos',
    lead: 'Sete jogos no mesmo dia. Cada confronto é melhor de 2. Almoço e janta no estúdio, por ser dia de competição.',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '11:30', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '12:00–13:00', k: 'meal', title: 'Almoço', where: 'Estúdio' },
      { t: '16:30–17:30', k: 'meal', title: 'Janta', where: 'Estúdio' },
      { t: '18:00', k: 'game', title: 'Brasil x Jordânia', sub: '1º jogo · Grupo B', where: 'Estúdio' },
      { t: '18:30', k: 'game', title: 'Brasil x Holanda', where: 'Estúdio' },
      { t: '19:00', k: 'game', title: 'Brasil x Alemanha', where: 'Estúdio' },
      { t: '19:45', k: 'game', title: 'Brasil x África do Sul', where: 'Estúdio' },
      { t: '20:15', k: 'game', title: 'Brasil x Tchéquia', where: 'Estúdio' },
      { t: '21:00', k: 'game', title: 'Brasil x Omã', where: 'Estúdio' },
      { t: '21:30', k: 'game', title: 'Brasil x EUA', sub: 'Último jogo da fase de grupos', where: 'Estúdio' },
      { t: '22:00', k: 'end', title: 'Fim do dia de competição', where: 'Estúdio' },
      { t: '22:15', k: 'transfer', title: 'Retorno ao hotel', where: 'Estúdio → Hotel', prop: true },
    ],
    foot: 'Rocket League, fase de grupos: melhor de 2. Mata-mata a partir de 12/01.' },

  { num: '12', dow: 'Terça-feira', date: '12 de janeiro', tag: 'Rocket League · Mata-mata',
    title: 'Mata-mata',
    lead: 'Chegam as equipes de Console e Mobile. Mata-mata conforme a tabela.',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '11:00', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '11:30–12:30', k: 'meal', title: 'Almoço', where: 'Estúdio', prop: true },
      { t: '13:00', k: 'mata', title: 'Playoff', where: 'Estúdio' },
      { t: '14:30 · 16:00', k: 'mata', title: 'Quartas de final', where: 'Estúdio' },
      { t: '17:30 · 19:00', k: 'mata', title: 'Semifinais', where: 'Estúdio' },
      { t: '20:30', k: 'mata', title: 'Final', where: 'Estúdio' },
      { t: '21:30', k: 'end', title: 'Fim do dia de competição', where: 'Estúdio' },
      { pending: true, t: '', k: 'meal', title: 'Janta', sub: 'Entre os jogos, conforme a tabela', where: 'Estúdio' },
    ],
    foot: 'Horários do mata-mata conforme o briefing oficial (JST).' },

  { num: '13', dow: 'Quarta-feira', date: '13 de janeiro', tag: 'Console e Mobile',
    title: 'Briefing dos jogadores',
    lead: 'Briefing de eFootball Console e Mobile às 16h30.',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '12:00–13:00', k: 'meal', title: 'Almoço', where: 'Hotel' },
      { t: '15:50', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '16:30', k: 'brief', title: 'Briefing dos jogadores', sub: 'eFootball Console e Mobile', where: 'Estúdio' },
      { t: '17:45', k: 'transfer', title: 'Retorno ao hotel', where: 'Estúdio → Hotel', prop: true },
      { t: '18:00–19:00', k: 'meal', title: 'Janta', where: 'Hotel' },
      { pending: true, t: '', k: 'content', title: 'Conteúdo e media day', sub: 'Horário a confirmar', where: 'Estúdio' },
    ],
    foot: 'Conteúdo e media day: horário a confirmar.' },

  { num: '14', dow: 'Quinta-feira', date: '14 de janeiro', tag: 'Mobile e Console',
    title: 'Aquecimento de palco',
    lead: 'Mobile, Grupo A, às 17h. Console, Grupo B, às 21h. São duas idas ao estúdio no mesmo dia.',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '12:00–13:00', k: 'meal', title: 'Almoço', where: 'Hotel' },
      { t: '16:20', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '17:00–18:00', k: 'train', title: 'Aquecimento de palco · Mobile, Grupo A', where: 'Estúdio' },
      { t: '18:20', k: 'transfer', title: 'Retorno ao hotel', where: 'Estúdio → Hotel', prop: true },
      { t: '18:30–19:30', k: 'meal', title: 'Janta', where: 'Hotel' },
      { t: '20:20', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '21:00–22:00', k: 'train', title: 'Aquecimento de palco · Console, Grupo B', where: 'Estúdio' },
      { t: '22:20', k: 'transfer', title: 'Retorno ao hotel', where: 'Estúdio → Hotel', prop: true },
      { pending: true, t: '', k: 'content', title: 'Conteúdo e media day', sub: 'Horário a confirmar', where: 'Estúdio' },
    ],
    foot: 'Conteúdo e media day: horário a confirmar.' },

  { num: '15', dow: 'Sexta-feira', date: '15 de janeiro', tag: 'eFootball Console · Grupo B',
    title: 'Fase de grupos',
    lead: 'Cinco jogos do Grupo B. Cada confronto vale uma partida (melhor de 1).',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '11:30', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '12:00–13:00', k: 'meal', title: 'Almoço', where: 'Estúdio' },
      { t: '16:30–17:30', k: 'meal', title: 'Janta', where: 'Estúdio' },
      { t: '18:00', k: 'game', title: 'Brasil x Japão', sub: '1º jogo · Grupo B', where: 'Estúdio' },
      { t: '18:30', k: 'game', title: 'Brasil x Turquia', where: 'Estúdio' },
      { t: '19:00', k: 'game', title: 'Brasil x Jordânia', where: 'Estúdio' },
      { t: '19:45', k: 'game', title: 'Brasil x Madagascar', where: 'Estúdio' },
      { t: '20:15', k: 'game', title: 'Brasil x México', sub: 'Último jogo da fase de grupos', where: 'Estúdio' },
      { t: '21:30', k: 'mata', title: 'Playoff', where: 'Estúdio' },
    ],
    foot: 'Playoff às 21h30. Quartas e semis no dia 17.' },

  { num: '16', dow: 'Sábado', date: '16 de janeiro', tag: 'eFootball Mobile · Grupo A',
    title: 'Fase de grupos',
    lead: 'Cinco jogos do Grupo A, em sequência, entre 14h e 16h. Cada confronto vale uma partida (melhor de 1).',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '11:00', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '11:30–12:30', k: 'meal', title: 'Almoço', where: 'Estúdio' },
      { t: '14:00', k: 'game', title: 'Brasil x Japão', sub: '1º jogo · Grupo A', where: 'Estúdio' },
      { t: '14:25', k: 'game', title: 'Brasil x México', where: 'Estúdio' },
      { t: '14:50', k: 'game', title: 'Brasil x Geórgia', where: 'Estúdio' },
      { t: '15:30', k: 'game', title: 'Brasil x Arábia Saudita', where: 'Estúdio' },
      { t: '15:55', k: 'game', title: 'Brasil x Egito', sub: 'Último jogo da fase de grupos', where: 'Estúdio' },
      { t: '16:30–17:30', k: 'meal', title: 'Janta', where: 'Estúdio' },
      { t: '21:00', k: 'mata', title: 'Playoff', where: 'Estúdio' },
    ],
    foot: 'Playoff às 21h. Mata-mata no dia 17.' },

  { num: '17', dow: 'Domingo', date: '17 de janeiro', tag: 'Mata-mata · Mobile e Console',
    title: 'Quartas, semis e finais',
    lead: 'Mobile começa às 14h30 e Console às 18h30. O dia termina por volta das 23h.',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: '11:30', k: 'transfer', title: 'Saída do hotel', where: 'Hotel → Estúdio', prop: true },
      { t: '12:00–13:00', k: 'meal', title: 'Almoço', where: 'Estúdio' },
      { t: '14:30', k: 'mata', title: 'Quartas de final · Mobile', where: 'Estúdio' },
      { t: '15:30', k: 'mata', title: 'Semifinais · Mobile', where: 'Estúdio' },
      { t: '16:30', k: 'mata', title: 'Final · Mobile', where: 'Estúdio' },
      { pending: true, t: '', k: 'meal', title: 'Janta', sub: 'Entre os jogos, conforme a tabela', where: 'Estúdio' },
      { t: '18:30', k: 'mata', title: 'Quartas de final · Console', where: 'Estúdio' },
      { t: '20:00', k: 'mata', title: 'Semifinais · Console', where: 'Estúdio' },
      { t: '21:30', k: 'mata', title: 'Final · Console', where: 'Estúdio' },
      { t: '23:00', k: 'end', title: 'Fim da competição', where: 'Estúdio' },
      { t: '23:20', k: 'transfer', title: 'Retorno ao hotel', where: 'Estúdio → Hotel', prop: true },
    ],
    foot: 'Horários do mata-mata conforme o briefing oficial (JST).' },

  { num: '18', dow: 'Segunda-feira', date: '18 de janeiro', tag: 'Saídas',
    title: 'Último dia',
    lead: 'Check-out até as 12h. Saídas conforme a tabela de voos abaixo.',
    items: [
      { t: '07:00–10:00', k: 'meal', title: 'Café da manhã', where: 'Hotel' },
      { t: 'Até 12:00', k: 'info', title: 'Check-out do hotel', where: 'Hotel' },
    ],
    foot: 'Check-out até 12h.' },
];

// ---------- voos (chegadas e saídas de Tóquio) ----------
const AEROPORTO = { NRT: 'Aeroporto Narita', HND: 'Aeroporto Haneda' };
const JP = ['NRT', 'HND'];
const semNota = (no) => String(no || '').replace(/\s*\(.*?\)\s*/g, '').trim();
const hora = (s) => String(s || '').slice(0, 5);
const minutos = (t) => { const m = /(\d{2}):(\d{2})/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
const dataJan = (d) => { const [dd, mm] = String(d || '').split('/'); return mm === '01' ? dd : null; };

// people: array do people.json. Devolve AGENDA_DAYS com as chegadas e saídas de cada pessoa.
export function agendaComVoos(people) {
  const porDia = {}, antes = [], depois = [];
  for (const p of people || []) {
    for (const f of p.flights || []) {
      const chega = JP.includes(f.to), sai = JP.includes(f.from);
      if (!chega && !sai) continue;
      const dia = chega ? dataJan(f.ad) : dataJan(f.dd);
      const quando = chega ? f.ad : f.dd;
      const n = Number(dia);
      if (chega && (!dia || n < 8)) { antes.push(`${p.name} (${quando})`); continue; }
      if (sai && (!dia || n > 18)) { depois.push(`${p.name} (${quando}, ${AEROPORTO[f.from] || f.from}, ${hora(f.dep)})`); continue; }
      if (!dia) continue;
      const item = chega
        ? { t: hora(f.arr), k: 'travel', title: `${p.name} · chegada`, sub: `${f.op} ${semNota(f.no)} · de ${f.fc}`, where: AEROPORTO[f.to] || f.to }
        : { t: hora(f.dep), k: 'travel', title: `${p.name} · saída`, sub: `${f.op} ${semNota(f.no)} · para ${f.tc}`, where: AEROPORTO[f.from] || f.from };
      (porDia[dia] ||= []).push(item);
    }
  }
  const junta = (items, extra) => {
    const out = items.slice();
    for (const x of extra.sort((a, b) => minutos(a.t) - minutos(b.t))) {
      const kx = minutos(x.t);
      const i = out.findIndex(it => { const k = minutos(it.t); return k !== null && k > kx; });
      if (i < 0) out.push(x); else out.splice(i, 0, x);
    }
    return out;
  };
  return AGENDA_DAYS.map(d => {
    const extra = porDia[d.num] || [];
    let lead = d.lead;
    if (d.num === '08' && antes.length) lead += ` Já em Tóquio: ${antes.join(', ')}.`;
    if (d.num === '18' && depois.length) lead += ` Saídas depois de 18/01: ${depois.join(', ')}.`;
    return { ...d, items: junta(d.items, extra.map(x => ({ ...x }))), lead };
  });
}
