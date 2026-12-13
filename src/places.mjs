// id | categoria | cidade | nome | busca no OpenStreetMap (várias separadas por ;) | estação | linha | descrição | wiki (artigo em inglês p/ foto)
export const RAW = `
h_ariake|hotel|Tóquio|DoubleTree by Hilton Tokyo Ariake|ダブルツリーbyヒルトン東京有明;DoubleTree Tokyo Ariake|Ariake / Kokusai-Tenjijo|Yurikamome (U) / Rinkai (R)|Hotel em Tóquio. Base de todos os passeios até 21/01.|
a_nrt|transporte|Tóquio|Aeroporto de Narita — Terminal 2|成田国際空港第2ターミナル|Airport Terminal 2|Keisei / JR Narita Express|Chegada de voos da delegação.|Narita International Airport
a_hnd|transporte|Tóquio|Aeroporto de Haneda — Terminal 3|羽田空港第3ターミナル駅|Haneda Terminal 3|Keikyu / Tokyo Monorail|Saída de voos da delegação.|Haneda Airport
t_shinosaka|transporte|Osaka|Estação Shin-Osaka (Shinkansen)|新大阪駅|Shin-Osaka|JR Kyoto Line / Midosuji (M13)|De JR Osaka são 4 minutos pela JR Kyoto Line.|Shin-Ōsaka Station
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
shimura|compras|Tóquio|Shimura Shoten (doces)|志村商店 上野|Okachimachi|JR Yamanote|Famosa pelos pacotes de chocolate vendidos aos gritos na Ameyoko.|
akiba|compras|Tóquio|Akihabara Electric Town|秋葉原駅|Akihabara|JR Yamanote / Hibiya (H16)|Eletrônicos, games, figures e arcades.|Akihabara
yodobashi|compras|Tóquio|Yodobashi Akiba|ヨドバシAkiba;ヨドバシカメラ マルチメディアAkiba|Akihabara|JR (saída Showa-dori) / Hibiya|Loja gigante de eletrônicos. Leve passaporte para o tax-free.|
superpotato|compras|Tóquio|Super Potato (games retrô)|スーパーポテト 秋葉原|Akihabara|JR Yamanote|Games e consoles antigos, com fliperama no último andar.|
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
disneysea|parque|Tóquio|Tokyo DisneySea|東京ディズニーシー|Maihama|JR Keiyo + Disney Resort Line|Parque exclusivo do Japão. Ingresso só on-line, com data.|Tokyo DisneySea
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
neighbor|doce|Osaka|my neighbor coffee|my neighbor coffee 大阪|—|—|Café da sua lista. Confirme a unidade no mapa do iPhone.|
dotonbori|ponto|Osaka|Dōtonbori e Glico Man|道頓堀 戎橋;戎橋|Namba|Midosuji (M20)|Letreiros gigantes; a foto com o Glico é na ponte Ebisubashi.|Dōtonbori
ohsho|comida|Osaka|Osaka Ohsho (gyoza)|大阪王将 道頓堀|Namba|Midosuji (M20)|Gyoza crocante e barato.|
daruma|comida|Osaka|Kushikatsu Daruma Dotonbori|串かつだるま 道頓堀|Namba|Midosuji (M20)|Espetinhos empanados. Não molhe duas vezes no molho.|
wanaka|comida|Osaka|Takoyaki Wanaka|わなか 千日前;たこ焼道楽わなか|Namba|Midosuji / Sennichimae|Takoyaki clássico.|
mizuno|comida|Osaka|Okonomiyaki Mizuno|美津の 道頓堀;お好み焼き 美津の|Namba|Midosuji (M20)|Okonomiyaki premiado. Fila comum.|
horai|comida|Osaka|551 Horai (nikuman)|551蓬莱 本店;551蓬莱 戎橋|Namba|Midosuji (M20)|Pãozinho de porco símbolo de Osaka.|
rikuro|doce|Osaka|Rikuro (cheesecake)|りくろーおじさん なんば本店|Namba|Midosuji (M20)|Cheesecake fofinho saindo do forno.|
shinsaibashi|compras|Osaka|Shinsaibashi-suji|心斎橋筋商店街|Shinsaibashi|Midosuji (M19)|Galeria coberta de compras até Dotonbori.|Shinsaibashi
amemura|brecho|Osaka|Amerikamura (brechós)|アメリカ村 三角公園;三角公園 西心斎橋|Shinsaibashi|Midosuji (M19)|Bairro jovem com os melhores brechós de Osaka.|Amerikamura
kindal_o|brecho|Osaka|KINDAL Shinsaibashi|KINDAL 心斎橋;カインドオル 心斎橋|Shinsaibashi|Midosuji (M19)|Grifes e streetwear usados.|
komehyo_o|brecho|Osaka|KOMEHYO Shinsaibashi|コメ兵 心斎橋;KOMEHYO 心斎橋|Shinsaibashi|Midosuji (M19)|Luxo usado autenticado.|
kabuki|carne|Osaka|Kabuki Burger|Kabuki Burger 大阪;カブキバーガー|—|—|Hambúrguer da sua lista. Confirme a unidade no mapa.|
matsusaka|carne|Osaka|Yakiniku M Hozenji (wagyu)|焼肉M 法善寺;法善寺横丁|Namba|Midosuji (M20)|Wagyu A5 na brasa, na ruela de Hozenji. Reserve.|
usj|parque|Osaka|Universal Studios Japan|ユニバーサル・スタジオ・ジャパン|Universal City|JR Yumesaki Line|Super Nintendo World pede horário de entrada: veja no app oficial ou compre Express Pass.|Universal Studios Japan
castle|ponto|Osaka|Castelo de Osaka|大阪城天守閣|Osakajokoen|JR Loop Line|Opcional. Parque e castelo.|Osaka Castle
fushimi|ponto|Kyoto|Fushimi Inari|伏見稲荷大社|Inari|JR Nara Line|Milhares de torii vermelhos. Chegue antes das 8h.|Fushimi Inari-taisha
kiyomizu|ponto|Kyoto|Kiyomizu-dera|清水寺 本堂;清水寺 京都|Kiyomizu-Gojo|Keihan|Templo com terraço de madeira sobre a cidade.|Kiyomizu-dera
sannen|compras|Kyoto|Sannenzaka e Ninenzaka|産寧坂;三年坂 京都|Kiyomizu-Gojo|Keihan|Ladeiras históricas com chá, doces e cerâmica.|Sannenzaka
gion|ponto|Kyoto|Gion e Hanamikoji|花見小路通|Gion-Shijo|Keihan|Bairro das gueixas. Não fotografe pessoas nem entre em becos privados.|Gion
tsujiri|doce|Kyoto|Saryo Tsujiri Gion (matcha)|茶寮都路里 祇園本店;祇園辻利|Gion-Shijo|Keihan|O parfait de matcha mais famoso de Kyoto.|
yudofu|comida|Kyoto|Okutan (yudofu)|総本家ゆどうふ奥丹清水;奥丹清水|Kiyomizu-Gojo|Keihan|Tofu quente, prato de inverno.|
arashiyama|parque|Kyoto|Arashiyama: Bambuzal e Tenryu-ji|天龍寺|Saga-Arashiyama|JR Sagano|Opcional. Bambuzal, templo e ponte Togetsukyo.|Arashiyama
kinkaku|ponto|Kyoto|Kinkaku-ji|金閣寺 舎利殿;鹿苑寺|—|Ônibus 205 / táxi|Opcional. O Pavilhão Dourado.|Kinkaku-ji
narapark|parque|Nara|Parque de Nara (cervos)|奈良公園|Kintetsu-Nara|Kintetsu Nara Line|Cervos soltos; compre o biscoito próprio para eles.|Nara Park
todaiji|ponto|Nara|Tōdai-ji|東大寺大仏殿|Kintetsu-Nara|Kintetsu Nara Line|O Grande Buda dentro de um enorme salão de madeira.|Tōdai-ji
kasuga|ponto|Nara|Kasuga Taisha|春日大社|Kintetsu-Nara|Kintetsu Nara Line|Santuário das lanternas.|Kasuga-taisha
nakatanido|doce|Nara|Nakatanido (moti batido na hora)|中谷堂|Kintetsu-Nara|Kintetsu Nara Line|Famoso pelo moti socado em altíssima velocidade. Imperdível para quem quer moti.|Mochi
kobe|carne|Kobe|Steakland Kobe (Kobe beef)|ステーキランド 神戸館;ステーキランド神戸|Sannomiya|JR Kobe Line|Opcional: Kobe beef com preço acessível no almoço. Cerca de 25 min de JR Osaka.|Kobe beef
cosme|compras|Tóquio|@cosme TOKYO (skin care)|@cosme TOKYO;アットコスメトーキョー|Harajuku|JR Yamanote|A maior loja de cosméticos do ranking @cosme: skin care e maquiagem com testadores.|
loft|compras|Tóquio|Shibuya Loft|渋谷ロフト;LOFT 渋谷|Shibuya|JR / Ginza|Papelaria, cosméticos, itens de casa e presentes em vários andares.|
gu|compras|Tóquio|GU Shibuya|GU 渋谷|Shibuya|JR / Ginza|A irmã mais barata da Uniqlo.|
matsukiyo|compras|Tóquio|Matsumoto Kiyoshi Ueno (farmácia)|マツモトキヨシ 上野アメ横;マツモトキヨシ 上野|Ueno|JR Yamanote|Farmácia e drogaria: protetor solar, máscaras, colírios, com tax-free.|
byodoin|ponto|Kyoto|Byodo-in (Uji)|平等院鳳凰堂;平等院|JR Uji|JR Nara Line|O pavilhão da Fênix, o mesmo da moeda de ¥10. Uji é a terra do matcha.|Byōdō-in
matcha_uji|doce|Kyoto|Nakamura Tokichi Honten (matcha em Uji)|中村藤吉本店 宇治;中村藤吉本店|JR Uji|JR Nara Line|A casa original, em frente à estação JR Uji. Parfait e soba de matcha.|
hk_yumoto|transporte|Hakone|Estação Hakone-Yumoto|箱根湯本駅|Hakone-Yumoto|Odakyu Romancecar / Tozan|Porta de entrada de Hakone. O Romancecar vem direto de Shinjuku.|Hakone-Yumoto Station
hk_owakudani|parque|Hakone|Owakudani|大涌谷駅;大涌谷|Owakudani|Hakone Ropeway|Vale vulcânico com vista para o Fuji em dia limpo. Ovos pretos cozidos na fonte.|Ōwakudani
hk_togendai|transporte|Hakone|Togendai (barco do Lago Ashi)|桃源台駅;桃源台港|Togendai|Barco turístico do Lago Ashi|Embarque do barco que cruza o lago.|Lake Ashi
hk_jinja|ponto|Hakone|Santuário de Hakone (torii no lago)|箱根神社|Moto-Hakone (porto)|Barco e ônibus|O torii vermelho dentro do Lago Ashi.|Hakone Shrine
shinsekai|ponto|Osaka|Shinsekai e Torre Tsutenkaku|通天閣|Shin-Imamiya / Dobutsuen-mae|JR Loop / Midosuji (M22)|Bairro retrô cheio de luminosos, melhor à noite. Terra do kushikatsu.|Shinsekai
katsuoji|ponto|Osaka|Katsuo-ji (templo dos darumas)|勝尾寺|Minoh-Kayano (+ táxi)|Kita-Osaka Kyuko (segue da Midosuji)|Templo na montanha, em Minoh, coberto de darumas da sorte. Entrada por volta de ¥500; confiram o horário de fechamento.|Katsuō-ji
yasaka_namba|ponto|Osaka|Namba Yasaka Jinja|難波八阪神社|Namba / Daikokucho|Midosuji (M20 / M21)|O santuário da cabeça de leão gigante. Abre cedo.|Namba Yasaka Shrine
namba_kt|transporte|Osaka|Estação Osaka-Namba (Kintetsu)|大阪難波駅|Osaka-Namba|Kintetsu Nara Line|Embarque do Aoniyoshi.|
nara_kt|transporte|Nara|Estação Kintetsu-Nara|近鉄奈良駅|Kintetsu-Nara|Kintetsu Nara Line|Chegada do Aoniyoshi, ao lado do parque.|
ruru|doce|Kyoto|RURU GION (café)|京都市東山区下弁天町51;安井金比羅宮|Gion-Shijo|Keihan|Café em Gion, ao lado do santuário Yasui Konpira-gu.|
midori|comida|Tóquio|Sushi no Midori (Shibuya)|渋谷マークシティ|Shibuya|JR / Ginza|Sushi farto a bom preço, no Shibuya Mark City. Fila comum.|
zanmai|comida|Tóquio|Sushizanmai Honten (Tsukiji)|すしざんまい 本店;築地四丁目|Tsukiji|Hibiya (H11)|Rede famosa pelo atum, com cardápio de fotos.|
hanamaru|comida|Tóquio|Nemuro Hanamaru (Ginza)|東急プラザ銀座|Ginza|Ginza / Marunouchi|Sushi de esteira com peixe de Hokkaido, no Tokyu Plaza Ginza.|
tsunahachi|comida|Tóquio|Tsunahachi (tempura, Shinjuku)|つな八 総本店;新宿つな八|Shinjuku|JR / Marunouchi|Casa tradicional de tempura de peixe e camarão.|
maisen|comida|Tóquio|Tonkatsu Maisen (Aoyama)|まい泉 青山本店;まい泉|Omotesando|Ginza / Chiyoda|Porco empanado macio, ótimo para quem não quer peixe.|
harukoma|comida|Osaka|Harukoma Sushi (Tenjinbashi)|春駒 天神橋;天神橋筋五丁目|Tenjinbashisuji 6-chome|Tanimachi / Sakaisuji|Sushi de balcão com peixe fresco e preço justo.|
kanidoraku|comida|Osaka|Kani Doraku (caranguejo)|かに道楽 道頓堀本店;かに道楽|Namba|Midosuji (M20)|O do caranguejo gigante na fachada, em Dotonbori.|
ajinoya|comida|Osaka|Ajinoya (okonomiyaki)|味乃家 難波;法善寺|Namba|Midosuji (M20)|Okonomiyaki tradicional, alternativa ao Mizuno.|
izuju|comida|Kyoto|Izuju (sushi de Kyoto)|いづ重;八坂神社西楼門|Gion-Shijo|Keihan|Sushi prensado de cavala, especialidade de Kyoto, em frente ao santuário Yasaka.|
musashi|comida|Kyoto|Sushi no Musashi (Sanjo)|寿しのむさし;三条河原町|Sanjo|Keihan|Sushi de esteira simples e barato.|
kaneyo|comida|Kyoto|Kyogoku Kaneyo (enguia)|京極かねよ;かねよ 京都|Kyoto-Kawaramachi|Hankyu|Unagi com omelete por cima. Casa antiga.|
nishiki|comida|Kyoto|Mercado Nishiki|錦市場|Shijo|Karasuma (K09) / Hankyu|Corredor de barracas: peixe, doces e picles para provar.|Nishiki Market
hiraso|comida|Nara|Hiraso (kakinoha-zushi)|平宗 奈良;奈良市今御門町|Kintetsu-Nara|Kintetsu Nara Line|Sushi embrulhado em folha de caqui, típico de Nara.|
shizuka|comida|Nara|Shizuka (kamameshi)|志津香;奈良市登大路町|Kintetsu-Nara|Kintetsu Nara Line|Arroz cozido na panelinha com frutos do mar ou frango. Fila comum.|
hatsuhana|comida|Hakone|Hatsuhana (soba, Hakone-Yumoto)|はつ花;箱根町湯本635|Hakone-Yumoto|Odakyu / Tozan|Soba artesanal perto da estação.|
`.trim().split('\n').map(l => { const [id,cat,city,name,q,station,line,desc,wiki] = l.split('|'); return {id,cat,city,name,q,station,line,desc,wiki}; });
