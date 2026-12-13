// Restaurantes por estilo, compras por tipo, hotel, traslados e frases. ids = lugares com pin; chains = redes (busca "perto de mim")
export const FOOD = [
 {k:'wagyu',t:'Wagyu e Kobe',i:'cow',d:'Carne premium para o grupo',ids:['imahan','gyukatsu','matsusaka','kobe','kabuki'],chains:[]},
 {k:'ramen',t:'Ramen e tsukemen',i:'bowl-steam',d:'Caldo quente para o inverno',ids:['ichiran','afuri','fuunji'],chains:[]},
 {k:'sushi',t:'Sushi e peixe',i:'fish',d:'Mercado e esteira',ids:['toyosu','tsukiji','midori','zanmai','hanamaru','harukoma','kanidoraku','musashi','izuju','hiraso'],chains:[['Sushiro','スシロー','Sushi de esteira barato, pedido por tablet.'],['Uobei','魚べい','Sushi que chega de "trem" na sua mesa.']]},
 {k:'osaka',t:'Comida de rua de Osaka',i:'fire',d:'Takoyaki, okonomiyaki, kushikatsu',ids:['wanaka','mizuno','daruma','ohsho','horai','ajinoya'],chains:[['Takoyaki Kukuru','たこ家道頓堀くくる','Takoyaki com pedaço grande de polvo.'],['Okonomiyaki Chibo','千房','Okonomiyaki clássico de Osaka.']]},
 {k:'trad',t:'Tradicional japonês',i:'bowl-food',d:'Tempura, enguia, tonkatsu, soba e mercados',ids:['tempura','tsunahachi','maisen','yudofu','kaneyo','nishiki','shizuka','hatsuhana','omoide','meatcheese'],chains:[['Ootoya','大戸屋','Refeição caseira em bandeja, preço justo.'],['Yayoiken','やよい軒','Teishoku com arroz à vontade.']]},
 {k:'moti',t:'Moti e doces',i:'cookie',d:'Doces para levar',ids:['nakatanido','asakusamochi','rikuro','milkbar','flippers'],chains:[]},
 {k:'matcha',t:'Matcha e cafés',i:'coffee',d:'Chá verde e café bom',ids:['suzukien','matcha_ginza','tsujiri','matcha_uji','ruru','starbucks','neighbor'],chains:[]},
 {k:'konbini',t:'Konbini (conveniência)',i:'storefront',d:'Café da manhã e lanche barato',ids:[],chains:[['7-Eleven','セブンイレブン','Sanduíche de ovo, onigiri e caixas eletrônicos que aceitam cartão estrangeiro.'],['FamilyMart','ファミリーマート','Frango frito (Famichiki) e doces.'],['Lawson','ローソン','Sobremesas e karaage.']]},
];

export const SHOP = [
 {k:'eletro',t:'Eletrônicos',i:'camera',d:'Lojas grandes de Akihabara, Shinjuku e Ikebukuro. Confiram a voltagem e o tax-free.',ids:['yodobashi','bic_shinjuku','bic_yuraku','bic_ikebukuro','akiba'],chains:[]},
 {k:'anime',t:'Animes, mangás e games',i:'game-controller',d:'Figuras, cartas, jogos e pelúcias',ids:['nakano','superpotato','sunshine','charstreet','gundam','parco'],chains:[['Animate','アニメイト','Anime e mangá, figuras e merch oficial.'],['Mandarake','まんだらけ','Figuras, cartas e cultura pop de segunda mão.'],['Gamers','ゲーマーズ','Anime e games, sobretudo em Ikebukuro.'],['Sega','セガ','Máquinas de pelúcia e jogos de arcade.']]},
 {k:'carros',t:'Carros e acessórios',i:'car',d:'Autopeças, acessórios e revistas automotivas',ids:[],chains:[['Autobacs','オートバックス','Maior rede de acessórios e peças automotivas.'],['Yellow Hat','イエローハット','Peças, pneus e acessórios de carro.']]},
 {k:'farmacia',t:'Farmácia',i:'first-aid-kit',ids:['matsukiyo'],chains:[['Matsumoto Kiyoshi','マツモトキヨシ','A rede de drogarias mais comum, costuma ter tax-free.'],['Sundrug','サンドラッグ','Preços bons em itens do dia a dia.'],['Welcia','ウエルシア','Muitas lojas, algumas 24h.']]},
 {k:'skin',t:'Skin care e maquiagem',i:'drop',ids:['cosme','loft','donki'],chains:[['Ainz & Tulpe','アインズ&トルペ','Cosméticos japoneses e coreanos.']]},
 {k:'roupas',t:'Roupas',i:'t-shirt',ids:['uniqlo_g','gu','takeshita','omotesando','shinsaibashi'],chains:[['Uniqlo','ユニクロ','Heattech para o frio.'],['GU','ジーユー','Moda barata.']]},
 {k:'brecho',t:'Brechós premium',i:'handbag',ids:['komehyo_g','komehyo_s','ragtag_h','ragtag_s','kindal_h','daikokuya','second_s','second_sh','shimokita','nyjoe','amemura','kindal_o','komehyo_o'],chains:[]},
 {k:'casa',t:'Papelaria, cozinha e presentes',i:'gift',ids:['itoya','kappabashi','nakamise','loft','ameyoko','shimura','sannen'],chains:[['Daiso','ダイソー','Loja de ¥100.'],['3COINS','スリーコインズ','Acessórios fofos a preço fixo.'],['Don Quijote','ドン・キホーテ','De tudo, até tarde.']]},
];

// Hotel da delegação: vale para todos (as datas de cada pessoa estão no cadastro cifrado)
export const HOTEL = {
 id:'h_ariake', name:'DoubleTree by Hilton Tokyo Ariake', jp:'ダブルツリーbyヒルトン東京有明',
 addr:'3-7-3 Ariake, Koto-ku, Tokyo 135-0063', tel:'+81364260390',
 meals:'Café da manhã, almoço e janta: todas as refeições são no hotel.',
 notes:['Estações perto: Ariake (Yurikamome) e Kokusai-Tenjijo (Rinkai).','Check-in a partir das 15h; check-out ao meio-dia.','Guardem o cartão do quarto e o endereço em japonês para o táxi.'],
};

// Local do evento: preencher quando o endereço for confirmado (lat/lng para a rota a pé)
export const EVENT = {
 name:'Esports Tokyo Bay Studio', addr:null, lat:null, lng:null, walkMin:null,
 steps:[],
};

// Traslados: a FIFA organiza o transporte oficial; esta é a alternativa simples
export const TRANSFERS = [
 {t:'Narita → Hotel',time:'~1h30',steps:['Airport Limousine Bus até a região de Ariake (balcão no saguão de chegadas).','De trem: Narita Express até Tóquio, JR até Shimbashi, Yurikamome até Ariake.']},
 {t:'Haneda → Hotel',time:'~40 min',steps:['Mais simples: táxi ou Airport Limousine Bus.','De trem: Tokyo Monorail até Tennozu Isle, Rinkai Line até Kokusai-Tenjijo.']},
 {t:'Hotel → Evento',time:'a pé',steps:['Vão andando: a rota está na aba Evento.']},
];

export const PHRASES = [
 {k:'basico',t:'Básico',i:'hand-waving',l:[['Olá / Boa tarde','こんにちは','konnichiwa'],['Bom dia','おはようございます','ohayō gozaimasu'],['Boa noite','こんばんは','konbanwa'],['Muito obrigado(a)','ありがとうございます','arigatō gozaimasu'],['Com licença / Desculpe','すみません','sumimasen'],['Por favor','お願いします','onegai shimasu'],['Sim','はい','hai'],['Não','いいえ','iie'],['Não falo japonês','日本語が話せません','nihongo ga hanasemasen'],['Você fala inglês?','英語を話せますか？','eigo o hanasemasu ka?'],['Somos do Brasil','ブラジルから来ました','burajiru kara kimashita']]},
 {k:'comida',t:'Restaurante',i:'fork-knife',l:[['Mesa para 3, por favor','三人です','san-nin desu'],['O cardápio, por favor','メニューをお願いします','menyū o onegai shimasu'],['Tem cardápio em inglês?','英語のメニューはありますか？','eigo no menyū wa arimasu ka?'],['Quero este, por favor','これをください','kore o kudasai'],['Água, por favor','お水をください','omizu o kudasai'],['Sem pimenta, por favor','辛くしないでください','karaku shinaide kudasai'],['Sem wasabi','わさび抜きでお願いします','wasabi nuki de onegai shimasu'],['Está delicioso!','おいしいです！','oishii desu!'],['A conta, por favor','お会計をお願いします','okaikei o onegai shimasu'],['Aceita cartão?','カードは使えますか？','kādo wa tsukaemasu ka?']]},
 {k:'compras',t:'Compras',i:'shopping-bag',l:[['Quanto custa?','いくらですか？','ikura desu ka?'],['Posso experimentar?','試着してもいいですか？','shichaku shite mo ii desu ka?'],['Tem um tamanho maior?','もっと大きいサイズはありますか？','motto ōkii saizu wa arimasu ka?'],['Tem um tamanho menor?','もっと小さいサイズはありますか？','motto chiisai saizu wa arimasu ka?'],['Posso fazer tax-free?','免税できますか？','menzei dekimasu ka?'],['Só estou olhando','見ているだけです','mite iru dake desu'],['Não preciso de sacola','袋はいりません','fukuro wa irimasen'],['É para presente','プレゼント用です','purezento yō desu']]},
 {k:'transporte',t:'Transporte',i:'train',l:[['Onde fica a estação?','駅はどこですか？','eki wa doko desu ka?'],['Este trem vai para ___?','この電車は___に行きますか？','kono densha wa ___ ni ikimasu ka?'],['Qual é a saída?','出口はどこですか？','deguchi wa doko desu ka?'],['Onde é o banheiro?','トイレはどこですか？','toire wa doko desu ka?'],['Para este endereço, por favor','この住所までお願いします','kono jūsho made onegai shimasu'],['Onde fica o elevador?','エレベーターはどこですか？','erebētā wa doko desu ka?'],['Estou perdida','道に迷いました','michi ni mayoimashita']]},
 {k:'hotel',t:'Hotel',i:'bed',l:[['Tenho uma reserva','予約しています','yoyaku shite imasu'],['Check-in, por favor','チェックインをお願いします','chekkuin o onegai shimasu'],['Pode guardar minhas malas?','荷物を預かってもらえますか？','nimotsu o azukatte moraemasu ka?'],['Quero enviar a mala (takkyubin)','宅急便を送りたいです','takkyūbin o okuritai desu'],['Qual é a senha do Wi-Fi?','Wi-Fiのパスワードは何ですか？','waifai no pasuwādo wa nan desu ka?']]},
 {k:'saude',t:'Saúde e emergência',i:'first-aid',l:[['Socorro!','助けてください！','tasukete kudasai!'],['Chame a polícia','警察を呼んでください','keisatsu o yonde kudasai'],['Chame uma ambulância','救急車を呼んでください','kyūkyūsha o yonde kudasai'],['Onde tem uma farmácia?','薬局はどこですか？','yakkyoku wa doko desu ka?'],['Estou com dor de cabeça','頭が痛いです','atama ga itai desu'],['Minha filha está com febre','娘が熱があります','musume ga netsu ga arimasu'],['Tenho alergia','アレルギーがあります','arerugī ga arimasu'],['Perdi meu passaporte','パスポートをなくしました','pasupōto o nakushimashita'],['Minha filha se perdeu','娘が迷子になりました','musume ga maigo ni narimashita']]},
];
