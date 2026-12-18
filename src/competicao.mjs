// Competição do Brasil (FIFAe Finals 2026). Fontes: briefing oficial (horários em Tóquio, JST) e fifa.gg (jogos da fase de grupos, em horário de Brasília = JST − 12 h).
// Sem nomes de jogadores aqui: os nomes ficam no acesso de cada pessoa (tools/build.mjs). Elencos de eFootball entram depois, em `elenco`.
export const COMP = {
  flags: {'Brasil': 'br', 'EUA': 'us', 'Alemanha': 'de', 'Omã': 'om', 'Holanda': 'nl', 'Tchéquia': 'cz', 'Jordânia': 'jo', 'África do Sul': 'za', 'México': 'mx', 'Madagascar': 'mg', 'Turquia': 'tr', 'Japão': 'jp', 'Arábia Saudita': 'sa', 'Geórgia': 'ge', 'Egito': 'eg', 'Polônia': 'pl', 'Indonésia': 'id', 'Marrocos': 'ma', 'Peru': 'pe', 'Itália': 'it', 'Índia': 'in', 'Tunísia': 'tn', 'Argentina': 'ar', 'Tailândia': 'th'},
  tz: 'Horários em Tóquio (JST). Brasília é 12 horas a menos.',
  hino: [
   {
    "l": [
     "Ouviram do Ipiranga as margens plácidas",
     "De um povo heroico, o brado retumbante",
     "E o Sol da liberdade, em raios fúlgidos",
     "Brilhou no céu da pátria nesse instante"
    ]
   },
   {
    "l": [
     "Se o penhor dessa igualdade",
     "Conseguimos conquistar com braço forte",
     "Em teu seio, ó liberdade",
     "Desafia o nosso peito a própria morte"
    ]
   },
   {
    "r": true,
    "l": [
     "Ó Pátria amada",
     "Idolatrada",
     "Salve! Salve!"
    ]
   },
   {
    "l": [
     "Brasil, um sonho intenso, um raio vívido",
     "De amor e de esperança, à terra desce",
     "Se em teu formoso céu, risonho e límpido",
     "A imagem do Cruzeiro resplandece"
    ]
   },
   {
    "l": [
     "Gigante pela própria natureza",
     "És belo, és forte, impávido colosso",
     "E o teu futuro espelha essa grandeza"
    ]
   },
   {
    "r": true,
    "l": [
     "Terra adorada",
     "Entre outras mil",
     "És tu, Brasil",
     "Ó Pátria amada!",
     "Dos filhos deste solo, és mãe gentil",
     "Pátria amada, Brasil!"
    ]
   },
   {
    "l": [
     "Deitado eternamente em berço esplêndido",
     "Ao som do mar e à luz do céu profundo",
     "Fulguras, ó Brasil, florão da América",
     "Iluminado ao Sol do Novo Mundo!"
    ]
   },
   {
    "l": [
     "Do que a terra mais garrida",
     "Teus risonhos, lindos campos têm mais flores",
     "Nossos bosques têm mais vida",
     "Nossa vida, no teu seio, mais amores"
    ]
   },
   {
    "r": true,
    "l": [
     "Ó Pátria amada",
     "Idolatrada",
     "Salve! Salve!"
    ]
   },
   {
    "l": [
     "Brasil, de amor eterno seja símbolo",
     "O lábaro que ostentas estrelado",
     "E diga o verde-louro dessa flâmula",
     "Paz no futuro e glória no passado"
    ]
   },
   {
    "l": [
     "Mas se ergues da justiça a clava forte",
     "Verás que um filho teu não foge à luta",
     "Nem teme, quem te adora, a própria morte"
    ]
   },
   {
    "r": true,
    "l": [
     "Terra adorada",
     "Entre outras mil",
     "És tu, Brasil",
     "Ó Pátria amada!",
     "Dos filhos deste solo, és mãe gentil",
     "Pátria amada, Brasil!"
    ]
   }
  ],
  games: {
    rl: {
      name: 'Rocket League', short: 'RL', dates: '8 a 13 jan', group: 'Grupo B', color: '#ff7a00', ink: '#fff',
      teams: ['Brasil', 'EUA', 'Alemanha', 'Omã', 'Holanda', 'Tchéquia', 'Jordânia', 'África do Sul'],
      agenda: [
        { d: '08/01', dia: 'Sex', ev: [['Chegada', 'airplane-in-flight', 'Conforme a passagem de cada pessoa']] },
        { d: '09/01', dia: 'Sáb', ev: [['Chegada', 'airplane-in-flight', 'Conforme a passagem de cada pessoa'], ['Aquecimento e conteúdo', 'video-camera']] },
        { d: '10/01', dia: 'Dom', ev: [['Aquecimento e conteúdo', 'video-camera'], ['15:00', 'megaphone', 'Briefing dos jogadores'], ['16:00–18:00', 'game-controller', 'Aquecimento de palco · A'], ['19:00–21:00', 'game-controller', 'Aquecimento de palco · B']] },
        { d: '11/01', dia: 'Seg', jogo: true, ev: [['13:00', 'trophy', 'Fase de grupos · Grupo A'], ['18:00', 'trophy', 'Fase de grupos · Grupo B · Brasil'], ['22:00', 'flag-checkered', 'Fim do dia']] },
        { d: '12/01', dia: 'Ter', jogo: true, ev: [['13:00', 'sword', 'Playoff'], ['14:30 · 16:00', 'sword', 'Quartas de final'], ['17:30 · 19:00', 'sword', 'Semifinais'], ['20:30', 'crown', 'Final'], ['21:30', 'flag-checkered', 'Fim']] },
        { d: '13/01', dia: 'Qua', ev: [['Saída', 'airplane-takeoff', 'Conforme a passagem de cada pessoa']] },
      ],
      games: [
        { r: 1, opp: 'Jordânia', jst: '18:00', brt: '06:00' },
        { r: 2, opp: 'Holanda', jst: '18:30', brt: '06:30' },
        { r: 3, opp: 'Alemanha', jst: '19:00', brt: '07:00' },
        { r: 4, opp: 'África do Sul', jst: '19:45', brt: '07:45' },
        { r: 5, opp: 'Tchéquia', jst: '20:15', brt: '08:15' },
        { r: 6, opp: 'Omã', jst: '21:00', brt: '09:00' },
        { r: 7, opp: 'EUA', jst: '21:30', brt: '09:30' },
      ],
      knockout: [
        { what: 'Playoff', d: '12/01', jst: '13:00', brt: '01:00 (12/01)' },
        { what: 'Quartas de final', d: '12/01', jst: '14:30', brt: '02:30 (12/01)' },
        { what: 'Semifinais', d: '12/01', jst: '17:30', brt: '05:30 (12/01)' },
        { what: 'Final', d: '12/01', jst: '20:30', brt: '08:30 (12/01)' },
      ],
      format: [['Fase de grupos', '8 times por grupo'], ['Grupos', 'MD2'], ['Top 2', 'Quartas de final'], ['Top 3 a 6', 'Playoffs'], ['Mata-mata', 'MD7']],
      prizes: { total: 'US$ 250.000 · 16 times', items: [['1º', 'Campeão', 50000], ['2º', 'Vice', 30000], ['3º e 4º', 'Semifinalistas (2)', 25000, 2], ['5º a 8º', 'Quartas (4)', 15000, 4], ['9º a 12º', 'Perdedores do playoff (4)', 9000, 4], ['7º do grupo', '2 times', 6500, 2], ['8º do grupo', '2 times', 5500, 2]] },
      bracket: [
        ['Playoff · 12/01', [['B4', 'A5', '13:00', '01:00'], ['A3', 'B6', '13:00', '01:00'], ['A4', 'B5', '13:00', '01:00'], ['B3', 'A6', '13:00', '01:00']]],
        ['Quartas · 12/01', [['A1', 'WPO1', '14:30', '02:30'], ['B2', 'WPO2', '14:30', '02:30'], ['B1', 'WPO3', '16:00', '04:00'], ['A2', 'WPO4', '16:00', '04:00']]],
        ['Semis · 12/01', [['WQF1', 'WQF2', '17:30', '05:30'], ['WQF3', 'WQF4', '19:00', '07:00']]],
        ['Final · 12/01', [['WSF1', 'WSF2', '20:30', '08:30']]],
      ],
      maps: { grupos: [['DFH Stadium (10th Anniversary)', 'maps/dfh.jpg'], ['Neo Tokyo', 'maps/neo-tokyo.jpg']],
        mata: [['Mannfield (Dusk)', 'maps/mannfield.jpg'], ['Forbidden Temple', 'maps/forbidden-temple.jpg'], ['Futura Garden (Night)', 'maps/futura-garden.jpg'], ['Utopia Coliseum (Dusk)', 'maps/utopia.jpg'], ['Sovereign Heights', 'maps/sovereign.jpg'], ['Neo Tokyo', 'maps/neo-tokyo.jpg'], ['Champions Field', 'maps/champions.jpg']] },
      rules: [['Contas', 'Steam ou Epic próprias', 'user'], ['Controle', 'Só com aprovação da FIFAe', 'game-controller'], ['Itens', 'Decalques da eSeleção. Nada de clubes', 'paint-brush'], ['Partidas', 'Árbitro e servidor LAN', 'shield-check'], ['Escalação', 'Não pode trocar', 'lock'], ['Tempo técnico', '1 por time no mata-mata (2 min)', 'timer']],
      elenco: null,
      equipe: [{n:'Diaz',img:'equipe/rl-diaz.jpg'}, {n:'yANXNZ',img:'equipe/rl-yanxnz.jpg'}, {n:'Swiftt',img:'equipe/rl-swiftt.jpg'}, {n:'Brunovisqui',img:'equipe/rl-brunovisqui.jpg',coach:true}],
    },
    console: {
      name: 'eFootball Console', short: 'CON', dates: '12 a 18 jan', group: 'Grupo B', color: '#3fc31a', ink: '#fff',
      teams: ['Brasil', 'México', 'Madagascar', 'Jordânia', 'Turquia', 'Japão'],
      grupos: [['Grupo A', ['Arábia Saudita', 'Polônia', 'Indonésia', 'Marrocos', 'Peru', 'Itália']], ['Grupo B', ['Brasil', 'Japão', 'Turquia', 'Jordânia', 'Madagascar', 'México']]],
      // Nomes originais enviados pelo Diego (amarelo). Os demais nomes ficam em verde.
      destaque: {
        'Brasil': ['Alessandro Nesta', 'Patrick Vieira', 'Ruud Gullit'],
        'México': ['Jan Koller', 'Alessandro Nesta', 'Patrick Vieira'],
        'Turquia': ['Ruud Gullit', 'Frank Rijkaard', 'Alessandro Nesta'],
        'Madagascar': ['Alessandro Nesta', 'Patrick Vieira', 'Jan Koller'],
        'Japão': ['Patrick Vieira', 'Erling Haaland', 'Ruud Gullit'],
        'Jordânia': ['Alessandro Nesta', 'Ruud Gullit', 'Cristiano Ronaldo'],
        'Polônia': ['Leonardo Bonucci', 'Ruud Gullit', 'Cristiano Ronaldo'],
        'Itália': ['Frank Rijkaard', 'Alessandro Nesta', 'Ruud Gullit'],
        'Indonésia': ['Frank Rijkaard', 'Patrick Vieira', 'Erling Haaland'],
        'Marrocos': ['Frank Rijkaard', 'Ruud Gullit', 'Alessandro Del Piero'],
        'Arábia Saudita': ['Patrick Vieira', 'Ruud Gullit', 'Cristiano Ronaldo'],
        'Peru': ['Alessandro Nesta', 'Ruud Gullit', 'Alessandro Del Piero'],
      },
      // Elencos do draft do Console (15 de 23 por time, conforme as telas enviadas). Os demais slots continuam "Jogador em breve".
      jogadores: {
        'Brasil': ['Alessandro Nesta', 'Lilian Thuram', 'Dayot Upamecano', 'Lisandro Martínez', 'Virgil van Dijk', 'Patrick Vieira', 'Ronaldinho Gaúcho', 'Enzo Fernández', 'Wesley Sneijder', 'Johan Manzambi', 'Ruud Gullit', 'Alessandro Del Piero', 'Bebeto', 'Ferenc Puskás', 'Charles De Ketelaere'],
        'México': ['Alessandro Nesta', 'Giorgio Chiellini', 'Cristian Romero', 'Patrick Vieira', 'Edgar Davids', 'Kagawa Shinji', 'Michael Olise', 'Aurélien Tchouaméni', 'Jan Koller', 'Kylian Mbappé', 'Lionel Messi', 'Luís Figo', 'Roberto Baggio', 'Romelu Lukaku', 'Cody Gakpo'],
        'Turquia': ['Frank Rijkaard', 'Alessandro Nesta', 'Medhi Benatia', 'Watanabe Tsuyoshi', 'Giovanni Di Lorenzo', 'Jude Bellingham', 'Hasebe Makoto', 'Kaká', 'Tomáš Rosický', 'Sano Kaishu', 'Ruud Gullit', 'Romário', 'Neymar Jr', 'Julián Álvarez', 'Ruud van Nistelrooij'],
        'Madagascar': ['Alessandro Nesta', 'Marcel Desailly', 'Cafu', 'G. van Bronckhorst', 'Taniguchi Shogo', 'Nakata Koji', 'Patrick Vieira', 'Franck Ribéry', 'David Beckham', 'Luka Modrić', 'Ito Junya', 'Ayyoub Bouaddi', 'Jan Koller', 'Harry Kane', 'Filippo Inzaghi'],
        'Japão': ['Leonardo Bonucci', 'Ito Hiroki', 'Roberto Carlos', 'Manuel Akanji', 'Noussair Mazraoui', 'Patrick Vieira', 'Andrea Pirlo', 'Kenan Yıldız', 'Nakata Hidetoshi', 'Erling Haaland', 'Ruud Gullit', 'Ousmane Dembélé', 'Marco van Basten', 'James Rodríguez', 'Alexander Sørloth'],
        'Jordânia': ['Alessandro Nesta', 'Paolo Maldini', 'Fabio Cannavaro', 'Merih Demiral', 'Nico O\'Reilly', 'Eden Hazard', 'Johan Cruyff', 'Pavel Nedvěd', 'Frank Lampard', 'Gennaro Gattuso', 'Paul Scholes', 'Leandro Trossard', 'Ruud Gullit', 'Cristiano Ronaldo', 'Michael Owen'],
        'Polônia': ['Leonardo Bonucci', 'Giorgio Chiellini', 'Nico O\'Reilly', 'Merih Demiral', 'Riccardo Calafiori', 'Johan Cruyff', 'Enzo Fernández', 'Amadou Onana', 'Kenan Yıldız', 'Doan Ritsu', 'Cristiano Ronaldo', 'Ruud Gullit', 'Julián Álvarez', 'Ueda Ayase', 'Alexander Sørloth'],
        'Itália': ['Alessandro Nesta', 'Frank Rijkaard', 'Paolo Maldini', 'Taniguchi Shogo', 'Ronaldinho Gaúcho', 'Andrea Pirlo', 'Adrien Rabiot', 'Steven Gerrard', 'Ruud Gullit', 'Romário', 'Roberto Baggio', 'Ousmane Dembélé', 'Ruud van Nistelrooij', 'Gonçalo Ramos', 'Charles De Ketelaere'],
        'Indonésia': ['Frank Rijkaard', 'Marcel Desailly', 'Manuel Akanji', 'Giovanni Di Lorenzo', 'Patrick Vieira', 'Eden Hazard', 'Luka Modrić', 'Wesley Sneijder', 'Ayyoub Bouaddi', 'Kagawa Shinji', 'Erling Haaland', 'Marco van Basten', 'Michael Owen', 'Filippo Inzaghi', 'James Rodríguez'],
        'Marrocos': ['Frank Rijkaard', 'Lilian Thuram', 'Cristian Romero', 'Ito Hiroki', 'Cafu', 'G. van Bronckhorst', 'Franck Ribéry', 'Pavel Nedvěd', 'Hasebe Makoto', 'Frank Lampard', 'Kaká', 'Alessandro Del Piero', 'Ruud Gullit', 'Lionel Messi', 'Cody Gakpo'],
        'Arábia Saudita': ['Fabio Cannavaro', 'Dayot Upamecano', 'Watanabe Tsuyoshi', 'Matthijs de Ligt', 'Patrick Vieira', 'Rodrigo De Paul', 'Johan Manzambi', 'Gennaro Gattuso', 'Ito Junya', 'Mateo Kovačić', 'Cristiano Ronaldo', 'Ruud Gullit', 'Harry Kane', 'Neymar Jr', 'Ferenc Puskás'],
        'Peru': ['Alessandro Nesta', 'Medhi Benatia', 'Lisandro Martínez', 'Virgil van Dijk', 'Jude Bellingham', 'Edgar Davids', 'Aurélien Tchouaméni', 'N\'Golo Kanté', 'Alessandro Del Piero', 'Ruud Gullit', 'Kylian Mbappé', 'Luís Figo', 'Jan Koller', 'Benjamin Šeško'],
      },
      agenda: [
        { d: '12/01', dia: 'Ter', ev: [['Chegada', 'airplane-in-flight', 'Conforme a passagem de cada pessoa']] },
        { d: '13/01', dia: 'Qua', ev: [['Aquecimento e conteúdo', 'video-camera'], ['16:30', 'megaphone', 'Briefing dos jogadores']] },
        { d: '14/01', dia: 'Qui', ev: [['Aquecimento e conteúdo', 'video-camera'], ['20:00–21:00', 'game-controller', 'Aquecimento de palco · A'], ['21:00–22:00', 'game-controller', 'Aquecimento de palco · B']] },
        { d: '15/01', dia: 'Sex', jogo: true, ev: [['14:00–16:45', 'trophy', 'Fase de grupos · Grupo A'], ['18:00–20:45', 'trophy', 'Fase de grupos · Grupo B · Brasil'], ['21:30', 'sword', 'Playoff'], ['23:10', 'flag-checkered', 'Fim do dia']] },
        { d: '16/01', dia: 'Sáb', ev: [['Aquecimento', 'game-controller']] },
        { d: '17/01', dia: 'Dom', jogo: true, ev: [['18:30', 'sword', 'Quartas de final'], ['20:00', 'sword', 'Semifinais'], ['21:30', 'crown', 'Final'], ['23:00', 'flag-checkered', 'Fim']] },
        { d: '18/01', dia: 'Seg', ev: [['Saída', 'airplane-takeoff', 'Conforme a passagem de cada pessoa']] },
      ],
      games: [
        { r: 1, opp: 'Japão', jst: '18:00', brt: '06:00' },
        { r: 2, opp: 'Turquia', jst: '18:30', brt: '06:30' },
        { r: 3, opp: 'Jordânia', jst: '19:00', brt: '07:00' },
        { r: 4, opp: 'Madagascar', jst: '19:45', brt: '07:45' },
        { r: 5, opp: 'México', jst: '20:15', brt: '08:15' },
      ],
      knockout: [
        { what: 'Playoff', d: '15/01', jst: '21:30', brt: '09:30 (15/01)' },
        { what: 'Quartas de final', d: '17/01', jst: '18:30', brt: '06:30 (17/01)' },
        { what: 'Semifinais', d: '17/01', jst: '20:00', brt: '08:00 (17/01)' },
        { what: 'Final', d: '17/01', jst: '21:30', brt: '09:30 (17/01)' },
      ],
      format: [['Fase de grupos', '6 times por grupo'], ['Grupos', 'Jogo único'], ['Top 2', 'Quartas de final'], ['Top 3 a 6', 'Playoffs'], ['Mata-mata', 'Gol de ouro']],
      prizes: { total: 'US$ 150.000 · 12 times', items: [['1º', 'Campeão', 45000], ['2º', 'Vice', 27000], ['3º e 4º', 'Semifinalistas (2)', 13500, 2], ['5º a 8º', 'Quartas (4)', 9000, 4], ['9º a 12º', 'Perdedores do playoff (4)', 3750, 4]] },
      bracket: [
        ['Playoff · 15/01', [['B4', 'A5', '21:30', '09:30'], ['A3', 'B6', '21:30', '09:30'], ['A4', 'B5', '21:30', '09:30'], ['B3', 'A6', '21:30', '09:30']]],
        ['Quartas · 17/01', [['A1', 'WPO1', '18:30', '06:30'], ['B2', 'WPO2', '18:30', '06:30'], ['B1', 'WPO3', '18:30', '06:30'], ['A2', 'WPO4', '18:30', '06:30']]],
        ['Semis · 17/01', [['WQF1', 'WQF2', '20:00', '08:00'], ['WQF3', 'WQF4', '20:00', '08:00']]],
        ['Final · 17/01', [['WSF1', 'WSF2', '21:30', '09:30']]],
      ],
      maps: null,
      rules: [['Contas', 'As que a FIFAe fornece', 'user'], ['Draft', '3 chave + 12 ao vivo + 8 do pool = 23', 'users-three'], ['Convocação', 'Quem não foi sorteado = derrota e advertência', 'warning'], ['Partidas', 'Lobby criado pelo árbitro', 'shield-check'], ['Roupa', 'Só a aprovada, no palco e na sala', 'tshirt']],
      elenco: null,
      equipe: [{n:'Henrykinho',img:'equipe/efb-henrykinho.jpg'}, {n:'João Victor',img:'equipe/efb-joaovictor.jpg'}, {n:'Thiago Avaré',img:'equipe/efb-avare.jpg',coach:true}],
    },
    mobile: {
      name: 'eFootball Mobile', short: 'MOB', dates: '12 a 18 jan', group: 'Grupo A', color: '#e6d22a', ink: '#1a1a1a',
      teams: ['Brasil', 'Arábia Saudita', 'México', 'Japão', 'Geórgia', 'Egito'],
      grupos: [['Grupo A', ['Brasil', 'Japão', 'México', 'Geórgia', 'Arábia Saudita', 'Egito']], ['Grupo B', ['Índia', 'Tunísia', 'Turquia', 'Argentina', 'Jordânia', 'Tailândia']]],
      // Elencos do draft do Mobile (15 de 23 por time, conforme as telas enviadas). Os demais slots continuam "Jogador em breve".
      jogadores: {
        'Brasil': ['Leonardo Bonucci', 'Medhi Benatia', 'Giovanni Di Lorenzo', 'Roberto Carlos', 'Patrick Vieira', 'Enzo Fernández', 'Franck Ribéry', 'Tomáš Rosický', 'Steven Gerrard', 'Kenan Yıldız', 'Cristiano Ronaldo', 'Alessandro Del Piero', 'Lionel Messi', 'Fergus Tierney', 'Charles De Ketelaere'],
        'México': ['Alessandro Nesta', 'Giorgio Chiellini', 'Noussair Mazraoui', 'Patrick Vieira', 'Andrea Pirlo', 'Michael Olise', 'Nakamura Keito', 'Hasebe Makoto', 'Kylian Mbappé', 'Erling Haaland', 'Neymar Jr', 'Luís Figo', 'Marco van Basten', 'Romelu Lukaku', 'Cody Gakpo'],
        'Egito': ['Marcel Desailly', 'G. van Bronckhorst', 'Ito Hiroki', 'Patrick Vieira', 'Jude Bellingham', 'Johan Cruyff', 'Ayyoub Bouaddi', 'Frank Lampard', 'Leandro Trossard', 'Cristiano Ronaldo', 'Kylian Mbappé', 'Jan Koller', 'Filippo Inzaghi', 'James Rodríguez', 'Gonçalo Ramos'],
        'Arábia Saudita': ['Frank Rijkaard', 'Fabio Cannavaro', 'Cafu', 'Nico O\'Reilly', 'Virgil van Dijk', 'Patrick Vieira', 'Gennaro Gattuso', 'Johan Manzambi', 'Luka Modrić', 'Arda Güler', 'Ruud Gullit', 'Harry Kane', 'Romário', 'Michael Owen', 'Gabriel Batistuta'],
        'Japão': ['Dayot Upamecano', 'Watanabe Tsuyoshi', 'Manuel Akanji', 'Djed Spence', 'Patrick Vieira', 'Eden Hazard', 'Sano Kaishu', 'Pavel Nedvěd', 'Kaká', 'Wesley Sneijder', 'Kylian Mbappé', 'Ruud Gullit', 'Ousmane Dembélé', 'Roberto Baggio', 'Ruud van Nistelrooij'],
        'Geórgia': ['Paolo Maldini', 'Lilian Thuram', 'Lisandro Martínez', 'Cristian Romero', 'Patrick Vieira', 'Edgar Davids', 'Ronaldinho Gaúcho', 'David Beckham', 'Kagawa Shinji', 'Ito Junya', 'Cristiano Ronaldo', 'Julián Álvarez', 'Ferenc Puskás', 'Ueda Ayase', 'Alexander Sørloth'],
        'Turquia': ['Cristiano Ronaldo', 'Kylian Mbappé', 'Michael Owen', 'Gonçalo Ramos', 'Charles De Ketelaere', 'Eden Hazard', 'Ronaldinho Gaúcho', 'Michael Olise', 'Luka Modrić', 'Andrea Pirlo', 'Aurélien Tchouaméni', 'Noussair Mazraoui', 'Giovanni Di Lorenzo', 'Alessandro Nesta', 'Leonardo Bonucci'],
        'Tunísia': ['Cristiano Ronaldo', 'Julián Álvarez', 'Alexander Sørloth', 'Filippo Inzaghi', 'Kaká', 'Pavel Nedvěd', 'Nakamura Keito', 'Adrien Rabiot', 'Patrick Vieira', 'Edgar Davids', 'Sano Kaishu', 'G. van Bronckhorst', 'Paolo Maldini', 'Dayot Upamecano', 'Merih Demiral'],
        'Tailândia': ['Kylian Mbappé', 'Marco van Basten', 'Jan Koller', 'Romelu Lukaku', 'Jude Bellingham', 'Ito Junya', 'Franck Ribéry', 'Kagawa Shinji', 'David Beckham', 'Hasebe Makoto', 'Cafu', 'Marcel Desailly', 'Alessandro Nesta', 'Fabio Cannavaro', 'Taniguchi Shogo'],
        'Argentina': ['Ruud Gullit', 'Erling Haaland', 'Lionel Messi', 'Roberto Baggio', 'Luís Figo', 'James Rodríguez', 'Wesley Sneijder', 'Kenan Yıldız', 'Steven Gerrard', 'Patrick Vieira', 'Gennaro Gattuso', 'Ferdi Kadıoğlu', 'Paolo Maldini', 'Cristian Romero', 'Lisandro Martínez'],
        'Jordânia': ['Cristiano Ronaldo', 'Romário', 'Ferenc Puskás', 'Harry Kane', 'Ousmane Dembélé', 'Johan Manzambi', 'Kubo Takefusa', 'Nakata Hidetoshi', 'Enzo Fernández', 'Frank Lampard', 'Patrick Vieira', 'Lilian Thuram', 'Alessandro Nesta', 'Giorgio Chiellini', 'Watanabe Tsuyoshi'],
        'Índia': ['Cristiano Ronaldo', 'Alessandro Del Piero', 'Ueda Ayase', 'Neymar Jr', 'Cody Gakpo', 'Johan Cruyff', 'Kevin De Bruyne', 'Leandro Trossard', 'Patrick Vieira', 'Ayyoub Bouaddi', 'Nico O\'Reilly', 'Virgil van Dijk', 'Frank Rijkaard', 'Medhi Benatia', 'Ito Hiroki'],
      },
      // Nomes originais enviados pelo Diego (amarelo). Os demais nomes ficam em verde.
      destaque: {
        'Brasil': ['Alessandro Del Piero', 'Patrick Vieira', 'Cristiano Ronaldo'],
        'México': ['Alessandro Nesta', 'Patrick Vieira', 'Kylian Mbappé'],
        'Egito': ['Patrick Vieira', 'Kylian Mbappé', 'Cristiano Ronaldo'],
        'Arábia Saudita': ['Ruud Gullit', 'Patrick Vieira', 'Frank Rijkaard'],
        'Japão': ['Ruud Gullit', 'Patrick Vieira', 'Kylian Mbappé'],
        'Geórgia': ['Paolo Maldini', 'Patrick Vieira', 'Cristiano Ronaldo'],
        'Turquia': ['Alessandro Nesta', 'Kylian Mbappé', 'Cristiano Ronaldo'],
        'Tunísia': ['Paolo Maldini', 'Patrick Vieira', 'Cristiano Ronaldo'],
        'Tailândia': ['Kylian Mbappé', 'Alessandro Nesta', 'Marcel Desailly'],
        'Argentina': ['Ruud Gullit', 'Patrick Vieira', 'Paolo Maldini'],
        'Jordânia': ['Alessandro Nesta', 'Patrick Vieira', 'Cristiano Ronaldo'],
        'Índia': ['Cristiano Ronaldo', 'Virgil van Dijk', 'Patrick Vieira'],
      },
      agenda: [
        { d: '12/01', dia: 'Ter', ev: [['Chegada', 'airplane-in-flight', 'Conforme a passagem de cada pessoa']] },
        { d: '13/01', dia: 'Qua', ev: [['Aquecimento e conteúdo', 'video-camera'], ['16:30', 'megaphone', 'Briefing dos jogadores']] },
        { d: '14/01', dia: 'Qui', ev: [['Aquecimento e conteúdo', 'video-camera'], ['17:00–18:00', 'game-controller', 'Aquecimento de palco · A'], ['18:15–19:15', 'game-controller', 'Aquecimento de palco · B']] },
        { d: '15/01', dia: 'Sex', ev: [['Aquecimento', 'game-controller']] },
        { d: '16/01', dia: 'Sáb', jogo: true, ev: [['14:00–16:20', 'trophy', 'Fase de grupos · Grupo A · Brasil'], ['17:30–19:50', 'trophy', 'Fase de grupos · Grupo B'], ['21:00', 'sword', 'Playoff'], ['22:00', 'flag-checkered', 'Fim do dia']] },
        { d: '17/01', dia: 'Dom', jogo: true, ev: [['14:30', 'sword', 'Quartas de final'], ['15:30', 'sword', 'Semifinais'], ['16:30', 'crown', 'Final']] },
        { d: '18/01', dia: 'Seg', ev: [['Saída', 'airplane-takeoff', 'Conforme a passagem de cada pessoa']] },
      ],
      games: [
        { r: 1, opp: 'Japão', jst: '14:00', brt: '02:00' },
        { r: 2, opp: 'México', jst: '14:25', brt: '02:25' },
        { r: 3, opp: 'Geórgia', jst: '14:50', brt: '02:50' },
        { r: 4, opp: 'Arábia Saudita', jst: '15:30', brt: '03:30' },
        { r: 5, opp: 'Egito', jst: '15:55', brt: '03:55' },
      ],
      knockout: [
        { what: 'Playoff', d: '16/01', jst: '21:00', brt: '09:00 (16/01)' },
        { what: 'Quartas de final', d: '17/01', jst: '14:30', brt: '02:30 (17/01)' },
        { what: 'Semifinais', d: '17/01', jst: '15:30', brt: '03:30 (17/01)' },
        { what: 'Final', d: '17/01', jst: '16:30', brt: '04:30 (17/01)' },
      ],
      format: [['Fase de grupos', '6 times por grupo'], ['Grupos', 'Jogo único'], ['Top 2', 'Quartas de final'], ['Top 3 a 6', 'Playoffs'], ['Mata-mata', 'Gol de ouro']],
      prizes: { total: 'US$ 150.000 · 12 times', items: [['1º', 'Campeão', 45000], ['2º', 'Vice', 27000], ['3º e 4º', 'Semifinalistas (2)', 13500, 2], ['5º a 8º', 'Quartas (4)', 9000, 4], ['9º a 12º', 'Perdedores do playoff (4)', 3750, 4]] },
      bracket: [
        ['Playoff · 16/01', [['B4', 'A5', '21:00', '09:00'], ['A3', 'B6', '21:00', '09:00'], ['A4', 'B5', '21:00', '09:00'], ['B3', 'A6', '21:00', '09:00']]],
        ['Quartas · 17/01', [['A1', 'WPO1', '14:30', '02:30'], ['B2', 'WPO2', '14:30', '02:30'], ['B1', 'WPO3', '14:30', '02:30'], ['A2', 'WPO4', '14:30', '02:30']]],
        ['Semis · 17/01', [['WQF1', 'WQF2', '15:30', '03:30'], ['WQF3', 'WQF4', '15:30', '03:30']]],
        ['Final · 17/01', [['WSF1', 'WSF2', '16:30', '04:30']]],
      ],
      maps: null,
      rules: [['Celular', 'Fornecido pela FIFAe', 'device-mobile'], ['Contas', 'As que a FIFAe fornece', 'user'], ['Draft', '3 chave + 12 ao vivo + 8 do pool = 23', 'users-three'], ['Convocação', 'Quem não foi sorteado = derrota e advertência', 'warning'], ['Roupa', 'Só a aprovada, no palco e na sala', 'tshirt']],
      elenco: null,
      equipe: [{n:'Rentão',img:'equipe/mob-rentao.jpg'}, {n:'Juninho',img:'equipe/mob-juninho.jpg'}, {n:'Thiago Avaré',img:'equipe/efb-avare.jpg',coach:true}],
    },
  },
};
