// id | categoria | cidade | nome | busca no OpenStreetMap (várias separadas por ;) | estação | linha | descrição | wiki (artigo em inglês p/ foto)
export const RAW = `
h_ariake|hotel|Tóquio|DoubleTree by Hilton Tokyo Ariake|ダブルツリーbyヒルトン東京有明;DoubleTree Tokyo Ariake|Ariake / Kokusai-Tenjijo|Yurikamome (U) / Rinkai (R)|Hotel em Tóquio. Base de todos os passeios até 21/01.|
a_nrt|transporte|Tóquio|Aeroporto de Narita — Terminal 2|成田国際空港第2ターミナル|Airport Terminal 2|Keisei / JR Narita Express|Chegada de voos da delegação.|Narita International Airport
a_hnd|transporte|Tóquio|Aeroporto de Haneda — Terminal 3|羽田空港第3ターミナル駅|Haneda Terminal 3|Keikyu / Tokyo Monorail|Saída de voos da delegação.|Haneda Airport
t_tokyo|ponto|Tóquio|Estação de Tóquio|東京駅|Tokyo|JR / Marunouchi (M17)|Fachada de tijolos do lado Marunouchi; Shinkansen do lado Yaesu.|Tokyo Station
sensoji|ponto|Tóquio|Sensō-ji|浅草寺|Asakusa|Ginza (G19) / Asakusa (A18)|O templo mais antigo de Tóquio. Entre pelo portão Kaminarimon.|Sensō-ji
nakamise|compras|Tóquio|Rua Nakamise|仲見世通り 浅草|Asakusa|Ginza (G19)|Barracas de doces e lembranças entre o Kaminarimon e o templo.|Nakamise-dōri
suzukien|doce|Tóquio|Suzukien Asakusa (matcha)|壽々喜園 浅草;寿々喜園|Asakusa|Tsukuba Express / Ginza|Famosa pelo gelato de matcha em 7 intensidades. Para a fã de matcha.|
skytree|ponto|Tóquio|Tokyo Skytree e Solamachi|東京スカイツリー|Oshiage / Tokyo Skytree|Asakusa (A20) / Hanzomon (Z14)|Torre de 634 m com mirante; shopping Solamachi na base, e doces.|Tokyo Skytree
kappabashi|compras|Tóquio|Kappabashi (rua das cozinhas)|かっぱ橋道具街|Tawaramachi|Ginza (G18)|Facas, louças e réplicas de comida. Fecha cedo (cerca de 17h) e muitas lojas não abrem domingo.|Kappabashi-dori
milkbar|doce|Tóquio|Hokkaido Milk Bar / Cremia (Solamachi)|東京ソラマチ|Oshiage|Asakusa / Hanzomon|Soft serve de leite de Hokkaido e o Cremia, dentro do Solamachi.|
tnm|ponto|Tóquio|Museu Nacional de Tóquio|東京国立博物館|Ueno|JR Yamanote / Ginza (G16)|Maior acervo de arte japonesa. Fecha às segundas.|Tokyo National Museum
uenopark|parque|Tóquio|Parque de Ueno|上野恩賜公園|Ueno|JR Yamanote / Ginza / Hibiya|Museus, templos e lago no mesmo parque.|Ueno Park
uenozoo|parque|Tóquio|Zoológico de Ueno|恩賜上野動物園|Ueno|JR Ueno (Park Gate)|Fecha às segundas. Chegue na abertura.|Ueno Zoo
ameyoko|compras|Tóquio|Ameyoko|アメ横商店街|Ueno / Okachimachi|JR Yamanote|Mercado de rua: tênis, cosméticos, doces e comida barata.|Ameya-Yokochō
shimura|compras|Tóquio|Shimura Shoten (doces)|志村商店 上野|Okachimachi|JR Yamanote|Famosa pelos sacolões de chocolates e doces a ¥1.000, vendidos aos gritos. Fica na rua Ameyoko, sob os trilhos da JR, a uns 4 min a pé da saída Shinobazu da JR Ueno. Leve dinheiro (um guia diz que não aceita cartão). Horário varia conforme a fonte (9h–19h ou 10h–17h30).|
akiba|compras|Tóquio|Akihabara Electric Town|秋葉原駅|Akihabara|JR Yamanote / Hibiya (H16)|Eletrônicos, games, figures e arcades.|Akihabara
yodobashi|compras|Tóquio|Yodobashi Akiba|ヨドバシAkiba;ヨドバシカメラ マルチメディアAkiba|Akihabara|JR (saída Showa-dori) / Hibiya|Loja gigante de eletrônicos. Leve passaporte para o tax-free.|
superpotato|compras|Tóquio|Super Potato (games retrô)|スーパーポテト 秋葉原|Akihabara|JR Yamanote|Games e consoles antigos, com fliperama no último andar.|
kenbox|compras|Tóquio|Minicar Shop Kenbox (Shinjuku Moliere)|ミニカーショップ ケンボックス|Shinjuku-sanchome|Marunouchi (M08)|Miniaturas de carros: Tomica, MINI GT e Tarmac. B2F do Shinjuku Moliere, 3-33-10 Shinjuku.|
hitomi|ponto|Tóquio|Hitomi Tattoo Studio|Hitomi Tattoo Studio Tokyo|—|—|Estúdio da sua lista. Agende antes e confirme o endereço com eles.|
meiji|ponto|Tóquio|Meiji Jingu|明治神宮 本殿;明治神宮|Harajuku / Meiji-jingumae|JR Yamanote / Chiyoda (C03)|Santuário no meio de uma floresta, abre ao nascer do sol.|Meiji Shrine
takeshita|compras|Tóquio|Takeshita Street|竹下通り|Harajuku|JR Yamanote|Rua jovem: crepes, moda kawaii e lojas de acessórios.|Takeshita Street
omotesando|compras|Tóquio|Omotesando|表参道ヒルズ|Omotesando|Ginza / Chiyoda / Hanzomon|Avenida elegante das grandes marcas.|Omotesandō
ragtag_h|brecho|Tóquio|RAGTAG Harajuku|RAGTAG 原宿|Meiji-jingumae|Chiyoda / Fukutoshin|Brechó premium: grifes japonesas e europeias bem conservadas.|
kindal_h|brecho|Tóquio|KINDAL Harajuku|KINDAL 原宿;カインドオル 原宿|Meiji-jingumae|Chiyoda / Fukutoshin|Marcas de luxo e streetwear com bom preço e etiqueta de condição.|
shimokita|brecho|Tóquio|Shimokitazawa (bairro dos brechós)|下北沢駅|Shimo-Kitazawa|Keio Inokashira / Odakyu|Dezenas de brechós vintage. Comece pelo lado norte.|Shimokitazawa
nyjoe|brecho|Tóquio|New York Joe Exchange (Shimokita)|ニューヨークジョーエクスチェンジ 下北沢;New York Joe Exchange|Shimo-Kitazawa|Keio Inokashira / Odakyu|Vintage barato dentro de uma antiga casa de banhos.|
metrogov|ponto|Tóquio|Mirante do Governo Metropolitano|東京都庁第一本庁舎;東京都庁|Tochomae|Oedo (E28)|Mirante gratuito no 45º andar. Em dia limpo dá para ver o Fuji.|Tokyo Metropolitan Government Building
bic_shinjuku|compras|Tóquio|Bic Camera Shinjuku|ビックカメラ新宿東口店;ビックカメラ 新宿|Shinjuku|JR (East Exit)|Eletrônicos e tax-free.|
omoide|comida|Tóquio|Omoide Yokocho|思い出横丁|Shinjuku|JR (West Exit)|Beco de yakitori. Muitos lugares cobram couvert.|Omoide Yokochō
goldengai|ponto|Tóquio|Golden Gai|新宿ゴールデン街|Shinjuku-sanchome|Marunouchi (M09)|Becos com bares minúsculos. Só à noite, para adultos.|Shinjuku Golden Gai
daikokuya|brecho|Tóquio|Daikokuya Shinjuku (luxo usado)|大黒屋 新宿|Shinjuku|JR (East Exit)|Bolsas e relógios de luxo seminovos, autenticados.|
komehyo_s|brecho|Tóquio|KOMEHYO Shinjuku|コメ兵 新宿;KOMEHYO 新宿|Shinjuku-sanchome|Marunouchi (M09)|A maior referência de luxo usado no Japão: bolsas, joias, relógios.|
second_s|brecho|Tóquio|2nd Street Shinjuku|セカンドストリート 新宿|Shinjuku|JR|Rede de segunda mão com bons preços.|
zepp|ponto|Tóquio|Zepp Shinjuku|Zepp Shinjuku;東急歌舞伎町タワー|Seibu-Shinjuku|Seibu Shinjuku Line|Casa de shows na Kabukicho Tower (SMART PACK).|Tokyu Kabukicho Tower
fuunji|comida|Tóquio|Fuunji (tsukemen)|風雲児 代々木;風雲児|Shinjuku|JR (South Exit)|Um dos tsukemen mais famosos de Tóquio. Fila anda rápido.|
tsukiji|comida|Tóquio|Tsukiji Outer Market|築地場外市場|Tsukiji|Hibiya (H11)|Sushi, tamagoyaki e wagyu no espeto. Vá de manhã; várias barracas fecham quarta e domingo.|Tsukiji fish market
teamlab|ponto|Tóquio|teamLab Planets|チームラボプラネッツ|Shin-Toyosu|Yurikamome (U15)|Arte imersiva andando descalço na água. Compre ingresso com antecedência.|TeamLab
ginza|compras|Tóquio|Ginza (cruzamento Ginza 4-chome)|銀座四丁目交差点;銀座和光|Ginza|Ginza / Marunouchi / Hibiya|Bairro das grandes marcas. No fim de semana a avenida fecha para carros.|Ginza
uniqlo_g|compras|Tóquio|Uniqlo Ginza|ユニクロ銀座店;UNIQLO TOKYO|Ginza|Ginza / Marunouchi|Flagship com peças exclusivas.|
itoya|compras|Tóquio|Itoya (papelaria)|銀座 伊東屋;伊東屋|Ginza|Ginza (G09)|Papelaria de 12 andares, linda para presentes.|
komehyo_g|brecho|Tóquio|KOMEHYO Ginza|コメ兵 銀座;KOMEHYO 銀座|Ginza|Ginza / Marunouchi|Luxo usado premium em Ginza.|
bic_yuraku|compras|Tóquio|Bic Camera Yurakucho|ビックカメラ有楽町店|Yurakucho|JR Yamanote|Eletrônicos ao lado de Ginza.|
charstreet|compras|Tóquio|Tokyo Character Street|東京駅一番街|Tokyo (Yaesu)|JR|Lojas oficiais de personagens no subsolo da Estação de Tóquio.|
tokyotower|ponto|Tóquio|Tokyo Tower|東京タワー|Akabanebashi|Oedo (E21)|A torre vermelha, linda iluminada à noite.|Tokyo Tower
gundam|ponto|Tóquio|DiverCity e Gundam gigante|ダイバーシティ東京 プラザ|Daiba|Yurikamome (U07)|Gundam Unicorn em tamanho real. Perto do hotel.|DiverCity Tokyo Plaza
odaiba|parque|Tóquio|Odaiba Seaside Park|お台場海浜公園|Odaiba-kaihinkoen|Yurikamome (U06)|Vista da Rainbow Bridge, ótima no fim da tarde.|Odaiba
toyosu|comida|Tóquio|Sushi no Mercado de Toyosu|豊洲市場|Shijo-mae|Yurikamome (U14)|Sushi fresco no mercado. Fecha domingo e algumas quartas.|Toyosu Market
shibuyax|ponto|Tóquio|Shibuya Crossing e Hachiko|忠犬ハチ公像|Shibuya|JR (Hachiko Gate)|O cruzamento mais famoso do mundo e a estátua do cão Hachiko.|Shibuya Crossing
shibuyasky|ponto|Tóquio|Shibuya Sky|SHIBUYA SKY;渋谷スクランブルスクエア|Shibuya|Ginza (G01) / JR|Mirante aberto. Reserve o horário do pôr do sol.|Shibuya Scramble Square
parco|compras|Tóquio|Shibuya Parco (Nintendo + Pokémon)|渋谷PARCO|Shibuya|JR / Ginza|Nintendo Tokyo e Pokémon Center Shibuya no mesmo andar (6F).|Shibuya Parco
flippers|doce|Tóquio|Flipper's (panqueca soufflé)|FLIPPER'S 渋谷;フリッパーズ 渋谷|Shibuya|JR / Ginza|Panqueca japonesa que treme no prato.|
ragtag_s|brecho|Tóquio|RAGTAG Shibuya|RAGTAG 渋谷|Shibuya|JR / Ginza|Brechó de grifes, curadoria boa.|
second_sh|brecho|Tóquio|2nd Street Shibuya|セカンドストリート 渋谷|Shibuya|JR / Ginza|Segunda mão com bom preço.|
sunshine|compras|Tóquio|Sunshine City (Aquário, Alpa)|サンシャインシティ|Higashi-Ikebukuro|Yurakucho (Y26) / JR Ikebukuro|Shopping com aquário na cobertura, Pokémon Center Mega Tokyo e lojas infantis.|Sunshine City, Tokyo
bic_ikebukuro|compras|Tóquio|Bic Camera Ikebukuro|ビックカメラ池袋本店|Ikebukuro|JR (East Exit)|Loja principal da Bic Camera.|
tower_sh|compras|Tóquio|Tower Records Shibuya|Tower Records Shibuya;タワーレコード 渋谷店|Shibuya|JR Yamanote / Ginza|Loja grande de discos, com vinis, CDs e merch musical.|
diskunion_sh|compras|Tóquio|Disk Union Shibuya (Udagawa)|Disk Union Shibuya;ディスクユニオン 渋谷店|Shibuya|JR Yamanote|Vinis, CDs e fitas novos e usados, na rua Udagawa.|
recofan_sh|compras|Tóquio|Recofan (Udagawa)|Recofan Shibuya;レコファン 渋谷|Shibuya|JR Yamanote|Vinis e CDs usados, na rua Udagawa.|
manhattan_sh|compras|Tóquio|Manhattan Records (Udagawa)|Manhattan Records Shibuya;マンハッタンレコード 渋谷|Shibuya|JR Yamanote|Loja de discos na rua Udagawa.|
hmv_rec_sh|compras|Tóquio|HMV record shop (Udagawa)|HMV record shop Shibuya;HMVレコードショップ渋谷|Shibuya|JR Yamanote|Discos, vinis e CDs na rua Udagawa.|
yanaka|ponto|Tóquio|Yanaka Ginza|谷中銀座|Nippori|JR Yamanote|Rua de comércio antiga, clima de Tóquio tradicional.|Yanaka, Tokyo
starbucks|doce|Tóquio|Starbucks Reserve Roastery|スターバックス リザーブ ロースタリー 東京|Naka-Meguro|Hibiya (H01) / Tokyu Toyoko|Cafeteria de 4 andares à beira do rio Meguro.|
meatcheese|comida|Tóquio|Meat & Cheese Forne|ミートアンドチーズ フォルネ;Meat and Cheese Ark Forne|—|—|Restaurante da sua lista. Toque no mapa do iPhone para confirmar a unidade.|
nakano|compras|Tóquio|Nakano Broadway|中野ブロードウェイ|Nakano|JR Chuo / Tozai (T01)|Colecionáveis, figures, relógios e brinquedos retrô.|Nakano Broadway
donki|compras|Tóquio|Don Quijote Shibuya|MEGAドン・キホーテ渋谷本店|Shibuya|JR / Ginza|De tudo, aberto 24h, com tax-free.|Don Quijote (store)
gyukatsu|carne|Tóquio|Gyukatsu Motomura Shibuya|牛かつもと村 渋谷|Shibuya|JR / Ginza|Bife empanado que você termina na pedra quente.|
ichiran|comida|Tóquio|Ichiran Ramen Shibuya|一蘭 渋谷|Shibuya|JR / Ginza|Ramen em cabine individual, pedido por máquina.|
afuri|comida|Tóquio|AFURI Harajuku|AFURI 原宿;阿夫利 原宿|Harajuku|JR Yamanote|Ramen leve com yuzu.|
tempura|comida|Tóquio|Daikokuya Tempura (Asakusa)|大黒家天麩羅 浅草;大黒家 浅草|Asakusa|Ginza (G19)|Tempura tradicional desde o período Meiji. Costuma ter fila.|
imahan|carne|Tóquio|Asakusa Imahan (sukiyaki de wagyu)|浅草今半 国際通り本店;浅草今半|Asakusa|Tsukuba Express|Sukiyaki clássico de wagyu. Reserve.|
asakusamochi|doce|Tóquio|Funawa Asakusa (doces e moti)|舟和本店 浅草;舟和 浅草|Asakusa|Ginza (G19)|Doceria tradicional de wagashi a poucos passos da Nakamise.|
matcha_ginza|doce|Tóquio|Nakamura Tokichi Ginza (matcha de Uji)|中村藤吉本店 銀座;中村藤吉 銀座|Ginza|Ginza / Marunouchi|Casa de chá de Uji: parfait e gelatina de matcha (GINZA SIX).|
cosme|compras|Tóquio|@cosme TOKYO (skin care)|@cosme TOKYO;アットコスメトーキョー|Harajuku|JR Yamanote|A maior loja de cosméticos do ranking @cosme: skin care e maquiagem com testadores.|
loft|compras|Tóquio|Shibuya Loft|渋谷ロフト;LOFT 渋谷|Shibuya|JR / Ginza|Papelaria, cosméticos, itens de casa e presentes em vários andares.|
gu|compras|Tóquio|GU Shibuya|GU 渋谷|Shibuya|JR / Ginza|A irmã mais barata da Uniqlo.|
matsukiyo|compras|Tóquio|Matsumoto Kiyoshi Ueno (farmácia)|マツモトキヨシ 上野アメ横;マツモトキヨシ 上野|Ueno|JR Yamanote|Farmácia e drogaria: protetor solar, máscaras, colírios, com tax-free.|
hk_yumoto|transporte|Hakone|Estação Hakone-Yumoto|箱根湯本駅|Hakone-Yumoto|Odakyu Romancecar / Tozan|Porta de entrada de Hakone. O Romancecar vem direto de Shinjuku.|Hakone-Yumoto Station
hk_owakudani|parque|Hakone|Owakudani|大涌谷駅;大涌谷|Owakudani|Hakone Ropeway|Vale vulcânico com vista para o Fuji em dia limpo. Ovos pretos cozidos na fonte.|Ōwakudani
hk_togendai|transporte|Hakone|Togendai (barco do Lago Ashi)|桃源台駅;桃源台港|Togendai|Barco turístico do Lago Ashi|Embarque do barco que cruza o lago.|Lake Ashi
hk_jinja|ponto|Hakone|Santuário de Hakone (torii no lago)|箱根神社|Moto-Hakone (porto)|Barco e ônibus|O torii vermelho dentro do Lago Ashi.|Hakone Shrine
midori|comida|Tóquio|Sushi no Midori (Shibuya)|渋谷マークシティ|Shibuya|JR / Ginza|Sushi farto a bom preço, no Shibuya Mark City. Fila comum.|
zanmai|comida|Tóquio|Sushizanmai Honten (Tsukiji)|すしざんまい 本店;築地四丁目|Tsukiji|Hibiya (H11)|Rede famosa pelo atum, com cardápio de fotos.|
hanamaru|comida|Tóquio|Nemuro Hanamaru (Ginza)|東急プラザ銀座|Ginza|Ginza / Marunouchi|Sushi de esteira com peixe de Hokkaido, no Tokyu Plaza Ginza.|
sushikin_umeda|comida|Osaka|Sushi Kin Umeda (Whity Umeda)|梅田酒場 すし金 ホワイティうめだ店|Umeda|JR Osaka Loop / Midosuji (M16)|Sushi Kin na galeria Whity Umeda. Geralmente sem reserva; abre por volta das 11h e fecha às 22h.|
sushikin_tenma|comida|Osaka|Sushi Kin Tenma (matriz)|天満酒場 すし金|Tenma|JR Osaka Loop|Matriz da rede Sushi Kin, em Tenma (Kita-ku). Confirmar o horário no dia.|
tsunahachi|comida|Tóquio|Tsunahachi (tempura, Shinjuku)|つな八 総本店;新宿つな八|Shinjuku|JR / Marunouchi|Casa tradicional de tempura de peixe e camarão.|
maisen|comida|Tóquio|Tonkatsu Maisen (Aoyama)|まい泉 青山本店;まい泉|Omotesando|Ginza / Chiyoda|Porco empanado macio, ótimo para quem não quer peixe.|
hatsuhana|comida|Hakone|Hatsuhana (soba, Hakone-Yumoto)|はつ花;箱根町湯本635|Hakone-Yumoto|Odakyu / Tozan|Soba artesanal perto da estação.|
`.trim().split('\n').map(l => { const [id,cat,city,name,q,station,line,desc,wiki] = l.split('|'); return {id,cat,city,name,q,station,line,desc,wiki}; });
