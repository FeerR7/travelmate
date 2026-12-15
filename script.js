/* Orden de idiomas en todos los textos: es, en, fr, de, ja, ko */
const LK = ["es", "en", "fr", "de", "ja", "ko"];

const UI = {
  nav_home: ["Inicio", "Home", "Accueil", "Start", "ホーム", "홈"],
  nav_routes: ["Rutas", "Routes", "Itinéraires", "Routen", "ルート", "루트"],
  nav_maps: ["Mapas", "Maps", "Cartes", "Karten", "地図", "지도"],
  nav_lang: ["Idiomas", "Languages", "Langues", "Sprachen", "言語", "언어"],
  nav_help: ["Ayuda", "Help", "Aide", "Hilfe", "ヘルプ", "도움말"],
  tagline: ["Tu asistente inteligente de viajes", "Your smart travel assistant", "Votre assistant de voyage intelligent", "Dein smarter Reiseassistent", "あなたのスマート旅行アシスタント", "스마트 여행 도우미"],
  sub: ["Descubre, planifica y explora el mundo con la mejor compañía.", "Discover, plan and explore the world with the best company.", "Découvrez, planifiez et explorez le monde en bonne compagnie.", "Entdecke, plane und erkunde die Welt in bester Gesellschaft.", "最高のパートナーと世界を発見し、計画し、探索しよう。", "최고의 동반자와 함께 세상을 발견하고 계획하고 탐험하세요."],
  start: ["Comenzar", "Start", "Commencer", "Los geht's", "始める", "시작하기"],
  routes_sub: ["Explora las mejores rutas de viaje.", "Explore the best travel routes.", "Explorez les meilleurs itinéraires de voyage.", "Entdecke die besten Reiserouten.", "おすすめの旅行ルートを探そう。", "최고의 여행 루트를 둘러보세요."],
  maps_sub: ["Encuentra tu destino y explora el mundo.", "Find your destination and explore the world.", "Trouvez votre destination et explorez le monde.", "Finde dein Ziel und erkunde die Welt.", "行き先を見つけて世界を探索しよう。", "여행지를 찾고 세상을 탐험하세요."],
  search: ["Buscar", "Search", "Chercher", "Suchen", "検索", "검색"],
  search_ph: ["Buscar un destino...", "Search a destination...", "Chercher une destination...", "Ziel suchen...", "目的地を検索...", "여행지 검색..."],
  popular: ["Destinos populares", "Popular destinations", "Destinations populaires", "Beliebte Ziele", "人気の目的地", "인기 여행지"],
  lang_sub: ["Selecciona tu idioma preferido.", "Select your preferred language.", "Choisissez votre langue préférée.", "Wähle deine bevorzugte Sprache.", "ご希望の言語を選択してください。", "선호하는 언어를 선택하세요."],
  confirm: ["Confirmar", "Confirm", "Confirmer", "Bestätigen", "確定", "확인"],
  help_sub: ["¿Necesitas asistencia? Estamos aquí para ayudarte.", "Need help? We're here for you.", "Besoin d'aide ? Nous sommes là pour vous.", "Brauchst du Hilfe? Wir sind für dich da.", "お困りですか？いつでもお手伝いします。", "도움이 필요하신가요? 저희가 도와드릴게요."],
  doubt: ["¿Tienes alguna duda?", "Any questions?", "Une question ?", "Hast du Fragen?", "ご質問はありますか？", "궁금한 점이 있나요?"],
  write: ["Escríbenos y te ayudaremos.", "Write to us and we'll help.", "Écrivez-nous, nous vous aiderons.", "Schreib uns, wir helfen dir.", "ご連絡ください。サポートします。", "문의해 주시면 도와드리겠습니다."],
  contact_us: ["Contáctanos", "Contact us", "Contactez-nous", "Kontakt", "お問い合わせ", "문의하기"],
  saved: ["Idioma guardado", "Language saved", "Langue enregistrée", "Sprache gespeichert", "言語を保存しました", "언어가 저장되었습니다"],
  view: ["Ver ruta", "View route", "Voir l'itinéraire", "Route ansehen", "ルートを見る", "루트 보기"],
  desc: ["Ver descripción", "View description", "Voir la description", "Beschreibung ansehen", "説明を見る", "설명 보기"],
  why: ["¿Por qué se llama así?", "Why is it called that?", "Pourquoi ce nom ?", "Warum heißt es so?", "なぜこう呼ばれる？", "왜 이렇게 불릴까요?"],
  where: ["¿Dónde queda?", "Where is it?", "Où se trouve-t-il ?", "Wo liegt es?", "どこにある？", "어디에 있나요?"],
  back: ["Volver", "Back", "Retour", "Zurück", "戻る", "돌아가기"],
  follow: ["Síguenos y escríbenos", "Follow and message us", "Suivez-nous et écrivez-nous", "Folge uns und schreib uns", "フォロー＆メッセージ", "팔로우하고 메시지 보내기"],
  nf: ["No encontramos ese destino", "Destination not found", "Destination introuvable", "Ziel nicht gefunden", "目的地が見つかりません", "여행지를 찾을 수 없습니다"],
};

/* [ícono, preguntas[6], respuestas[6]] */
const HELP = [
  ["❓",
    ["Preguntas frecuentes", "FAQ", "Questions fréquentes", "Häufige Fragen", "よくある質問", "자주 묻는 질문"],
    ["¿TravelMate es gratis? Sí, puedes explorar rutas, mapas e idiomas sin costo y sin registrarte.", "Is TravelMate free? Yes, you can explore routes, maps and languages at no cost and without signing up.", "TravelMate est-il gratuit ? Oui, explorez itinéraires, cartes et langues sans frais ni inscription.", "Ist TravelMate kostenlos? Ja, du kannst Routen, Karten und Sprachen ohne Kosten und Anmeldung nutzen.", "TravelMateは無料？はい、登録なしでルート・地図・言語を無料で利用できます。", "TravelMate는 무료인가요? 네, 가입 없이 루트, 지도, 언어를 무료로 이용할 수 있습니다."]],
  ["✉️",
    ["Contacto", "Contact", "Contact", "Kontakt", "お問い合わせ", "문의"],
    ["Escríbenos a contacto@travelmate.com. Respondemos en menos de 24 horas.", "Write to contacto@travelmate.com. We reply within 24 hours.", "Écrivez à contacto@travelmate.com. Réponse sous 24 heures.", "Schreib an contacto@travelmate.com. Wir antworten innerhalb von 24 Stunden.", "contacto@travelmate.com までご連絡ください。24時間以内に返信します。", "contacto@travelmate.com 으로 문의하세요. 24시간 내에 답변드립니다."]],
  ["📖",
    ["Guía de uso", "User guide", "Guide d'utilisation", "Anleitung", "使い方ガイド", "이용 가이드"],
    ["1) Elige una ruta en Rutas. 2) Mira el destino en Mapas. 3) Cambia el idioma en Idiomas.", "1) Pick a route in Routes. 2) See the destination in Maps. 3) Change the language in Languages.", "1) Choisissez un itinéraire. 2) Voyez la destination sur la carte. 3) Changez de langue.", "1) Wähle eine Route. 2) Sieh das Ziel auf der Karte. 3) Ändere die Sprache.", "1) ルートを選ぶ 2) 地図で目的地を見る 3) 言語を変更する", "1) 루트 선택 2) 지도에서 여행지 확인 3) 언어 변경"]],
  ["🔧",
    ["Solución de problemas", "Troubleshooting", "Dépannage", "Problemlösung", "トラブルシューティング", "문제 해결"],
    ["Recarga la página (Ctrl + F5). Si el mapa no carga, revisa tu conexión a internet.", "Reload the page (Ctrl + F5). If the map doesn't load, check your internet connection.", "Rechargez la page (Ctrl + F5). Si la carte ne s'affiche pas, vérifiez votre connexion.", "Lade die Seite neu (Strg + F5). Lädt die Karte nicht, prüfe deine Internetverbindung.", "ページを再読み込み（Ctrl + F5）。地図が表示されない場合は接続を確認してください。", "페이지를 새로고침(Ctrl + F5)하세요. 지도가 안 보이면 인터넷 연결을 확인하세요."]],
];

/* [nombre, país ISO, lat, lng] — los nombres de ciudades se muestran tal cual */
const DESTS = [
  ["Bacalar", "MX", 18.68, -88.39],
  ["París", "FR", 48.86, 2.35],
  ["Machu Picchu", "PE", -13.16, -72.55],
  ["Kioto", "JP", 35.01, 135.77],
  ["Santorini", "GR", 36.39, 25.46],
  ["Cancún", "MX", 21.16, -86.85],
  ["Nueva York", "US", 40.71, -74.0],
  ["Roma", "IT", 41.9, 12.5],
  ["Río de Janeiro", "BR", -22.9, -43.17],
];

const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=70`;
/* [título[6], destino, emoji, foto local en img/, foto de respaldo (opcional)] */
const ROUTES = [
  [["Pueblo Mágico", "Magical Town", "Village magique", "Magisches Dorf", "魔法の町", "마법의 마을"], "Bacalar", "🌊", "img/bacalar.jpg"],
  [["Ciudad del Amor", "City of Love", "Ville de l'amour", "Stadt der Liebe", "愛の街", "사랑의 도시"], "París", "🗼", "img/paris.jpg", U("photo-1502602898657-3e91760cbb34")],
  [["Ciudad Perdida", "Lost City", "Cité perdue", "Verlorene Stadt", "失われた都市", "잃어버린 도시"], "Machu Picchu", "🏔️", "img/machu-picchu.jpg", U("photo-1526392060635-9d6019884377")],
  [["Templos Rojos", "Red Temples", "Temples rouges", "Rote Tempel", "朱色の神社", "붉은 사원"], "Kioto", "⛩️", "img/kioto.jpg"],
  [["Pueblo Blanco", "White Village", "Village blanc", "Weißes Dorf", "白い村", "하얀 마을"], "Santorini", "🌅", "img/santorini.jpg"],
  [["Paraíso Caribeño", "Caribbean Paradise", "Paradis caribéen", "Karibisches Paradies", "カリブの楽園", "카리브 낙원"], "Cancún", "🏝️", "img/cancun.jpg", U("photo-1552074284-5e88ef1aef18")],
  [["La Ciudad que Nunca Duerme", "The City That Never Sleeps", "La ville qui ne dort jamais", "Die Stadt, die nie schläft", "眠らない街", "잠들지 않는 도시"], "Nueva York", "🗽", "img/nueva-york.jpg"],
  [["Ciudad Eterna", "Eternal City", "Ville éternelle", "Ewige Stadt", "永遠の都", "영원의 도시"], "Roma", "🏛️", "img/roma.jpg"],
  [["Ciudad Maravillosa", "Marvelous City", "Ville merveilleuse", "Wunderbare Stadt", "素晴らしい街", "경이로운 도시"], "Río de Janeiro", "🌴", "img/rio-de-janeiro.jpg"],
];

/* Descripciones: [¿por qué se llama así?, ¿dónde queda?] — mismo orden que ROUTES */
const DESC = [
  [ /* Bacalar */
    ["“Pueblo Mágico” es un programa de la Secretaría de Turismo de México que distingue a localidades con atributos simbólicos, leyendas, historia y tradiciones. Bacalar recibió ese nombramiento en 2006. Su nombre viene del maya Bakhalal, que significa “rodeado de carrizos”, y es famoso por la Laguna de los Siete Colores, llamada así por las distintas tonalidades de azul de sus aguas.",
     "“Pueblo Mágico” (Magical Town) is a program of Mexico’s Ministry of Tourism that recognizes towns with symbolic attributes, legends, history and traditions. Bacalar received the title in 2006. Its name comes from the Maya word Bakhalal, meaning “surrounded by reeds,” and it is famous for the Lagoon of Seven Colors, named for the different shades of blue in its waters.",
     "“Pueblo Mágico” (village magique) est un programme du ministère du Tourisme du Mexique qui distingue des localités riches en symboles, légendes, histoire et traditions. Bacalar a reçu ce titre en 2006. Son nom vient du maya Bakhalal, “entouré de roseaux”, et elle est célèbre pour la lagune des Sept Couleurs, nommée ainsi pour les différentes nuances de bleu de ses eaux.",
     "„Pueblo Mágico“ (magisches Dorf) ist ein Programm des mexikanischen Tourismusministeriums, das Orte mit symbolischen Merkmalen, Legenden, Geschichte und Traditionen auszeichnet. Bacalar erhielt den Titel 2006. Der Name stammt vom Maya-Wort Bakhalal, „von Schilf umgeben“, und der Ort ist berühmt für die Lagune der Sieben Farben, benannt nach den vielen Blautönen ihres Wassers.",
     "「プエブロ・マヒコ（魔法の町）」は、象徴的な魅力や伝説、歴史、伝統をもつ町を認定するメキシコ観光省のプログラムです。バカラルは2006年に認定されました。名前はマヤ語の「バカラル（葦に囲まれた場所）」に由来し、水が何種類もの青色に見えることから「七色のラグーン」として有名です。",
     "‘푸에블로 마히코(마법의 마을)’는 상징적 매력과 전설, 역사, 전통을 지닌 마을을 인정하는 멕시코 관광부의 프로그램입니다. 바칼라르는 2006년에 이 칭호를 받았습니다. 이름은 마야어 ‘바칼랄(갈대로 둘러싸인 곳)’에서 왔으며, 물빛이 여러 가지 푸른색으로 보여 ‘일곱 빛깔 라군’으로 유명합니다."],
    ["Bacalar está en el estado de Quintana Roo, en el sureste de México, en la península de Yucatán. Se encuentra a orillas de la laguna que lleva su nombre, a unos 40 km al norte de Chetumal, la capital del estado, cerca de la frontera con Belice.",
     "Bacalar is in the state of Quintana Roo, in southeastern Mexico, on the Yucatán Peninsula. It sits on the shore of the lagoon that bears its name, about 40 km north of Chetumal, the state capital, near the border with Belize.",
     "Bacalar se trouve dans l’État de Quintana Roo, dans le sud-est du Mexique, sur la péninsule du Yucatán. Elle est au bord de la lagune du même nom, à environ 40 km au nord de Chetumal, la capitale de l’État, près de la frontière avec le Belize.",
     "Bacalar liegt im Bundesstaat Quintana Roo im Südosten Mexikos auf der Halbinsel Yucatán. Der Ort befindet sich am Ufer der gleichnamigen Lagune, etwa 40 km nördlich von Chetumal, der Hauptstadt des Bundesstaates, nahe der Grenze zu Belize.",
     "バカラルはメキシコ南東部、ユカタン半島のキンタナ・ロー州にあります。同名のラグーンのほとりにあり、州都チェトゥマルの北約40km、ベリーズとの国境の近くです。",
     "바칼라르는 멕시코 남동부 유카탄 반도의 킨타나로오 주에 있습니다. 같은 이름의 라군 기슭에 있으며, 주도 체투말에서 북쪽으로 약 40km, 벨리즈 국경 근처입니다."]
  ],
  [ /* París */
    ["“Ciudad del Amor” es un apodo popular, no un título oficial. Se le da a París por su fama romántica, ligada a los paseos junto al río Sena, sus puentes, cafés, museos y monumentos como la Torre Eiffel, inaugurada en 1889 para la Exposición Universal de ese año.",
     "“City of Love” is a popular nickname, not an official title. Paris earned it for its romantic reputation, tied to walks along the Seine, its bridges, cafés, museums and monuments such as the Eiffel Tower, opened in 1889 for that year’s World’s Fair.",
     "“Ville de l’amour” est un surnom populaire, pas un titre officiel. Paris le doit à sa réputation romantique, liée aux promenades au bord de la Seine, à ses ponts, ses cafés, ses musées et ses monuments comme la tour Eiffel, inaugurée en 1889 pour l’Exposition universelle.",
     "„Stadt der Liebe“ ist ein beliebter Spitzname, kein offizieller Titel. Paris verdankt ihn seinem romantischen Ruf: Spaziergänge an der Seine, Brücken, Cafés, Museen und Wahrzeichen wie der Eiffelturm, der 1889 zur Weltausstellung eröffnet wurde.",
     "「愛の街」は公式の称号ではなく、親しみを込めた愛称です。セーヌ川沿いの散歩、橋、カフェ、美術館、そして1889年の万国博覧会に合わせて完成したエッフェル塔など、ロマンチックなイメージから呼ばれています。",
     "‘사랑의 도시’는 공식 명칭이 아닌 대중적인 별칭입니다. 센강변 산책, 다리, 카페, 박물관, 그리고 1889년 만국박람회에 맞춰 문을 연 에펠탑 같은 명소 덕분에 낭만적인 이미지로 불리게 되었습니다."],
    ["París es la capital de Francia y está en el norte del país, en la región de Isla de Francia (Île-de-France), a orillas del río Sena. La Torre Eiffel se levanta en el Campo de Marte, en el distrito 7 de la ciudad.",
     "Paris is the capital of France, in the north of the country, in the Île-de-France region, on the banks of the Seine. The Eiffel Tower stands on the Champ de Mars, in the city’s 7th arrondissement.",
     "Paris est la capitale de la France, dans le nord du pays, en Île-de-France, sur les rives de la Seine. La tour Eiffel se dresse sur le Champ-de-Mars, dans le 7e arrondissement.",
     "Paris ist die Hauptstadt Frankreichs, im Norden des Landes in der Region Île-de-France, am Ufer der Seine. Der Eiffelturm steht auf dem Champ de Mars im 7. Arrondissement.",
     "パリはフランスの首都で、国の北部、イル＝ド＝フランス地域のセーヌ川沿いにあります。エッフェル塔はシャン・ド・マルス公園にあり、市内の7区に位置します。",
     "파리는 프랑스의 수도로, 북부 일드프랑스 지역의 센강변에 있습니다. 에펠탑은 샹드마르스 공원에 있으며 파리 7구에 속합니다."]
  ],
  [ /* Machu Picchu */
    ["Se le llama “Ciudad Perdida de los Incas” porque la ciudadela, construida hacia mediados del siglo XV, quedó abandonada y oculta entre la vegetación hasta que el explorador estadounidense Hiram Bingham la dio a conocer al mundo en 1911, aunque campesinos de la zona ya la conocían. Machu Picchu significa “montaña vieja” en quechua.",
     "It is called the “Lost City of the Incas” because the citadel, built around the mid-1400s, was abandoned and hidden by vegetation until American explorer Hiram Bingham brought it to the world’s attention in 1911, although local farmers already knew of it. Machu Picchu means “old mountain” in Quechua.",
     "On l’appelle la “cité perdue des Incas” car la citadelle, construite vers le milieu du XVe siècle, fut abandonnée et envahie par la végétation, jusqu’à ce que l’explorateur américain Hiram Bingham la fasse connaître au monde en 1911, même si des paysans de la région la connaissaient déjà. Machu Picchu signifie “vieille montagne” en quechua.",
     "Sie heißt „verlorene Stadt der Inka“, weil die Zitadelle, um die Mitte des 15. Jahrhunderts erbaut, verlassen und von Vegetation verborgen wurde, bis der US-Forscher Hiram Bingham sie 1911 weltweit bekannt machte – Bauern der Gegend kannten sie jedoch schon. Machu Picchu bedeutet auf Quechua „alter Berg“.",
     "「インカの失われた都市」と呼ばれるのは、15世紀半ば頃に築かれた城塞都市が放棄され、植物に覆われたまま、1911年にアメリカの探検家ハイラム・ビンガムが世界に紹介するまで知られなかったためです（地元の農民は以前から知っていました）。マチュピチュはケチュア語で「古い山」の意味です。",
     "‘잃어버린 잉카 도시’라고 불리는 이유는 15세기 중반에 세워진 이 성채가 버려진 채 식물에 덮여 있다가, 1911년 미국 탐험가 하이럼 빙엄이 세상에 알렸기 때문입니다(현지 농민들은 이미 알고 있었습니다). 마추픽추는 케추아어로 ‘늙은 산’이라는 뜻입니다."],
    ["Está en Perú, en la región de Cusco, provincia de Urubamba, sobre una cresta de los Andes a unos 2.430 metros de altitud, por encima del río Urubamba. Queda a unos 80 km al noroeste de la ciudad de Cusco. Al pie de la montaña está el pueblo de Machu Picchu, también llamado Aguas Calientes.",
     "It is in Peru, in the Cusco region, Urubamba province, on a ridge of the Andes at about 2,430 meters above sea level, above the Urubamba River. It lies about 80 km northwest of the city of Cusco. At the foot of the mountain is the town of Machu Picchu, also called Aguas Calientes.",
     "Il se trouve au Pérou, dans la région de Cusco, province d’Urubamba, sur une crête des Andes à environ 2 430 mètres d’altitude, au-dessus du fleuve Urubamba. Il est à environ 80 km au nord-ouest de la ville de Cusco. Au pied de la montagne se trouve le village de Machu Picchu, aussi appelé Aguas Calientes.",
     "Es liegt in Peru, in der Region Cusco, Provinz Urubamba, auf einem Andenkamm in etwa 2.430 m Höhe über dem Fluss Urubamba, rund 80 km nordwestlich der Stadt Cusco. Am Fuß des Berges liegt der Ort Machu Picchu, auch Aguas Calientes genannt.",
     "ペルーのクスコ地方ウルバンバ県、アンデスの尾根の標高約2,430m、ウルバンバ川を見下ろす場所にあります。クスコ市の北西約80kmです。山のふもとにはマチュピチュ村（アグアス・カリエンテスとも呼ばれます）があります。",
     "페루 쿠스코 지역 우루밤바 주, 우루밤바강 위 안데스 능선의 해발 약 2,430m에 있습니다. 쿠스코 시에서 북서쪽으로 약 80km 떨어져 있으며, 산 아래에는 아과스 칼리엔테스라고도 불리는 마추픽추 마을이 있습니다."]
  ],
  [ /* Kioto */
    ["Se le llama así por el color rojo anaranjado (bermellón) de muchos de sus santuarios, sobre todo los miles de portales torii del santuario Fushimi Inari Taisha, que forman senderos por la montaña. Técnicamente es un santuario sintoísta, no un templo budista. En la tradición japonesa este color se asocia con la protección contra el mal, y los torii son donados por personas y empresas.",
     "It is called that for the vermilion (orange-red) color of many of its shrines, above all the thousands of torii gates of Fushimi Inari Taisha, which form paths up the mountain. Technically it is a Shinto shrine, not a Buddhist temple. In Japanese tradition this color is associated with protection against evil, and the gates are donated by individuals and companies.",
     "On l’appelle ainsi pour le rouge vermillon de nombre de ses sanctuaires, surtout les milliers de portiques torii du Fushimi Inari Taisha, qui forment des sentiers dans la montagne. Techniquement, c’est un sanctuaire shinto, pas un temple bouddhiste. Dans la tradition japonaise, cette couleur est associée à la protection contre le mal, et les torii sont offerts par des particuliers et des entreprises.",
     "Der Name steht für das Zinnoberrot vieler Schreine, vor allem der Tausenden Torii-Tore des Fushimi Inari Taisha, die Wege den Berg hinauf bilden. Genau genommen ist es ein Shinto-Schrein, kein buddhistischer Tempel. In der japanischen Tradition steht diese Farbe für Schutz vor dem Bösen; die Tore werden von Privatpersonen und Firmen gestiftet.",
     "多くの神社の朱色（赤橙色）にちなんだ呼び名で、とくに伏見稲荷大社の数千基の鳥居が山へ続く参道をつくっています。正確には仏教寺院ではなく神道の神社です。日本の伝統ではこの色は魔除けと結びつけられ、鳥居は個人や企業の奉納によるものです。",
     "많은 신사의 주홍빛(붉은 주황색) 때문에 붙은 이름으로, 특히 후시미 이나리 대사의 수천 개 도리이가 산으로 이어지는 길을 이룹니다. 엄밀히는 불교 사찰이 아니라 신도 신사입니다. 일본 전통에서 이 색은 악을 막는 것과 연결되며, 도리이는 개인과 기업이 봉납한 것입니다."],
    ["Kioto está en la isla de Honshu, en la región de Kansai, en Japón. Fushimi Inari Taisha se ubica en el distrito de Fushimi, al sur de la ciudad, al pie del monte Inari. Según la tradición, el santuario fue fundado en el año 711.",
     "Kyoto is on the island of Honshu, in Japan’s Kansai region. Fushimi Inari Taisha is in the Fushimi district, in the south of the city, at the foot of Mount Inari. According to tradition, the shrine was founded in the year 711.",
     "Kyoto se trouve sur l’île de Honshu, dans la région du Kansai, au Japon. Le Fushimi Inari Taisha est situé dans le quartier de Fushimi, au sud de la ville, au pied du mont Inari. Selon la tradition, le sanctuaire fut fondé en 711.",
     "Kyoto liegt auf der Insel Honshu in der Region Kansai in Japan. Der Fushimi Inari Taisha befindet sich im Stadtteil Fushimi im Süden der Stadt, am Fuß des Berges Inari. Der Überlieferung nach wurde der Schrein im Jahr 711 gegründet.",
     "京都は日本の本州、関西地方にあります。伏見稲荷大社は市の南部の伏見区、稲荷山のふもとにあります。伝承では、創建は711年とされています。",
     "교토는 일본 혼슈 섬의 간사이 지방에 있습니다. 후시미 이나리 대사는 도시 남쪽 후시미구의 이나리산 기슭에 있습니다. 전승에 따르면 이 신사는 711년에 세워졌습니다."]
  ],
  [ /* Santorini */
    ["Se le dice así por sus casas encaladas, pintadas de blanco, típicas de las islas Cícladas, que se asoman a los acantilados, sobre todo en los pueblos de Fira y Oia. Las casas blancas contrastan con la caldera, el gran hueco volcánico que dejó una erupción hace unos 3.600 años. El nombre “Santorini” viene de Santa Irene.",
     "It is called that for its whitewashed houses, typical of the Cyclades islands, which cling to the cliffs, especially in the towns of Fira and Oia. The white houses contrast with the caldera, the large volcanic basin left by an eruption about 3,600 years ago. The name “Santorini” comes from Saint Irene.",
     "On l’appelle ainsi pour ses maisons blanchies à la chaux, typiques des Cyclades, accrochées aux falaises, surtout à Fira et Oia. Elles contrastent avec la caldeira, le vaste bassin volcanique laissé par une éruption il y a environ 3 600 ans. Le nom “Santorin” vient de sainte Irène.",
     "Der Name verweist auf die weiß gekalkten Häuser, typisch für die Kykladen, die an den Klippen kleben, vor allem in Fira und Oia. Sie bilden einen Kontrast zur Caldera, dem großen Vulkankessel einer Eruption vor etwa 3.600 Jahren. Der Name „Santorin“ geht auf die heilige Irene zurück.",
     "キクラデス諸島に典型的な、白く塗られた家々が崖に連なることから、特にフィラとイアの町でそう呼ばれます。約3,600年前の噴火でできた火山の大きな窪地「カルデラ」と、白い家々が美しい対比をなします。「サントリーニ」の名は聖イレーネに由来します。",
     "키클라데스 제도의 전형적인 흰색으로 칠한 집들이 절벽을 따라 늘어서 있어, 특히 피라와 이아 마을에서 이렇게 불립니다. 약 3,600년 전 분화로 생긴 거대한 화산 분지인 칼데라와 흰 집들이 대비를 이룹니다. ‘산토리니’라는 이름은 성 이레네에서 유래했습니다."],
    ["Santorini es una isla de Grecia, en el archipiélago de las Cícladas, en el mar Egeo, a unos 200 km al sureste de la Grecia continental. Fira es su capital y Oia está en el extremo noroeste de la isla.",
     "Santorini is a Greek island in the Cyclades archipelago, in the Aegean Sea, about 200 km southeast of mainland Greece. Fira is its capital and Oia lies at the island’s northwestern tip.",
     "Santorin est une île grecque de l’archipel des Cyclades, en mer Égée, à environ 200 km au sud-est de la Grèce continentale. Fira en est la capitale et Oia se trouve à l’extrémité nord-ouest de l’île.",
     "Santorin ist eine griechische Insel der Kykladen in der Ägäis, etwa 200 km südöstlich des griechischen Festlands. Fira ist die Hauptstadt, Oia liegt an der Nordwestspitze der Insel.",
     "サントリーニはギリシャのエーゲ海に浮かぶキクラデス諸島の島で、ギリシャ本土の南東約200kmにあります。中心地はフィラ、イアは島の北西端にあります。",
     "산토리니는 에게해 키클라데스 제도에 있는 그리스의 섬으로, 그리스 본토에서 남동쪽으로 약 200km 떨어져 있습니다. 중심지는 피라이고, 이아는 섬의 북서쪽 끝에 있습니다."]
  ],
  [ /* Cancún */
    ["Se le llama así por sus playas de arena blanca y las aguas color turquesa del mar Caribe. Cancún es una ciudad planeada: fue fundada en 1970 y desarrollada por el gobierno mexicano como destino turístico. Una de las interpretaciones más citadas de su nombre, de origen maya, es “nido de serpientes”.",
     "It is called that for its white-sand beaches and the turquoise waters of the Caribbean Sea. Cancún is a planned city: it was founded in 1970 and developed by the Mexican government as a tourist destination. One of the most cited interpretations of its Maya-origin name is “nest of snakes.”",
     "On l’appelle ainsi pour ses plages de sable blanc et les eaux turquoise de la mer des Caraïbes. Cancún est une ville planifiée : fondée en 1970, elle a été développée par le gouvernement mexicain comme destination touristique. Une des interprétations les plus citées de son nom d’origine maya est “nid de serpents”.",
     "Der Name erinnert an die weißen Sandstrände und das türkisfarbene Wasser der Karibik. Cancún ist eine Planstadt: 1970 gegründet und von der mexikanischen Regierung als Touristenziel entwickelt. Eine häufig genannte Deutung des Maya-Namens lautet „Schlangennest“.",
     "白い砂浜とカリブ海のターコイズブルーの海にちなんだ呼び名です。カンクンは計画都市で、1970年に創設され、メキシコ政府が観光地として開発しました。マヤ語由来の名前は「ヘビの巣」という解釈がよく知られています。",
     "하얀 모래 해변과 카리브해의 청록색 바다 때문에 붙은 이름입니다. 칸쿤은 계획 도시로, 1970년에 세워져 멕시코 정부가 관광지로 개발했습니다. 마야어에서 온 이름은 ‘뱀의 둥지’로 해석하는 설이 가장 많이 인용됩니다."],
    ["Cancún está en el extremo noreste de la península de Yucatán, en el estado de Quintana Roo, México, frente al mar Caribe. Su zona hotelera es una franja de tierra con forma de “7” entre el mar y la laguna Nichupté.",
     "Cancún is at the northeastern tip of the Yucatán Peninsula, in the state of Quintana Roo, Mexico, facing the Caribbean Sea. Its hotel zone is a strip of land shaped like a “7” between the sea and the Nichupté Lagoon.",
     "Cancún se trouve à l’extrême nord-est de la péninsule du Yucatán, dans l’État de Quintana Roo, au Mexique, face à la mer des Caraïbes. Sa zone hôtelière est une bande de terre en forme de “7” entre la mer et la lagune de Nichupté.",
     "Cancún liegt an der Nordostspitze der Halbinsel Yucatán im mexikanischen Bundesstaat Quintana Roo, am Karibischen Meer. Die Hotelzone ist ein „7“-förmiger Landstreifen zwischen dem Meer und der Nichupté-Lagune.",
     "カンクンはメキシコ、キンタナ・ロー州のユカタン半島北東端にあり、カリブ海に面しています。ホテルゾーンは、海とニチュプテ・ラグーンの間にある「7」の字の形をした細長い土地です。",
     "칸쿤은 멕시코 킨타나로오 주, 유카탄 반도 북동쪽 끝에서 카리브해를 마주하고 있습니다. 호텔 존은 바다와 니추프테 라군 사이에 있는 ‘7’ 모양의 긴 땅입니다."]
  ],
  [ /* Nueva York */
    ["Es un apodo popular que refleja su actividad a toda hora: teatros, restaurantes y tiendas abren hasta tarde y el metro funciona las 24 horas, todos los días. También se le conoce como “La Gran Manzana”.",
     "It is a popular nickname reflecting activity at all hours: theaters, restaurants and shops stay open late and the subway runs 24 hours a day, every day. It is also known as “The Big Apple.”",
     "C’est un surnom populaire qui reflète l’activité à toute heure : théâtres, restaurants et boutiques ouvrent tard et le métro fonctionne 24 heures sur 24, tous les jours. On l’appelle aussi “la Grosse Pomme”.",
     "Es ist ein beliebter Spitzname, der die Betriebsamkeit zu jeder Tageszeit widerspiegelt: Theater, Restaurants und Geschäfte haben lange geöffnet, und die U-Bahn fährt rund um die Uhr, jeden Tag. Auch „The Big Apple“ ist ein bekannter Beiname.",
     "いつでも活気があることから生まれた愛称です。劇場やレストラン、店は遅くまで営業し、地下鉄は毎日24時間運行しています。「ビッグ・アップル」とも呼ばれます。",
     "언제나 활기찬 모습에서 나온 대중적인 별칭입니다. 극장, 식당, 상점이 늦게까지 열고 지하철은 매일 24시간 운행합니다. ‘빅 애플’이라고도 불립니다."],
    ["Nueva York está en el estado de Nueva York, en el noreste de Estados Unidos, en la costa del océano Atlántico, en la desembocadura del río Hudson. La ciudad se divide en cinco distritos: Manhattan, Brooklyn, Queens, El Bronx y Staten Island.",
     "New York City is in the state of New York, in the northeastern United States, on the Atlantic coast at the mouth of the Hudson River. The city is divided into five boroughs: Manhattan, Brooklyn, Queens, the Bronx and Staten Island.",
     "New York se trouve dans l’État de New York, dans le nord-est des États-Unis, sur la côte atlantique, à l’embouchure de l’Hudson. La ville compte cinq arrondissements : Manhattan, Brooklyn, Queens, le Bronx et Staten Island.",
     "New York City liegt im Bundesstaat New York im Nordosten der USA, an der Atlantikküste an der Mündung des Hudson River. Die Stadt besteht aus fünf Stadtbezirken: Manhattan, Brooklyn, Queens, der Bronx und Staten Island.",
     "ニューヨークはアメリカ北東部のニューヨーク州にあり、大西洋岸のハドソン川の河口に位置します。市はマンハッタン、ブルックリン、クイーンズ、ブロンクス、スタテンアイランドの5つの区に分かれています。",
     "뉴욕은 미국 북동부 뉴욕주에 있으며, 대서양 연안 허드슨강 하구에 자리합니다. 도시는 맨해튼, 브루클린, 퀸스, 브롱크스, 스태튼아일랜드의 다섯 개 자치구로 나뉩니다."]
  ],
  [ /* Roma */
    ["El apodo viene del latín Urbs Aeterna, “la ciudad eterna”. Se atribuye al poeta romano Tibulo (siglo I a. C.) ser de los primeros en llamarla así, con la idea de que Roma perduraría para siempre. Según la tradición, fue fundada en el año 753 a. C.",
     "The nickname comes from the Latin Urbs Aeterna, “the eternal city.” The Roman poet Tibullus (1st century BC) is credited as one of the first to call it that, expressing the idea that Rome would last forever. According to tradition, it was founded in 753 BC.",
     "Le surnom vient du latin Urbs Aeterna, “la ville éternelle”. On attribue au poète romain Tibulle (Ier siècle av. J.-C.) l’un des premiers usages de cette expression, avec l’idée que Rome durerait toujours. Selon la tradition, elle fut fondée en 753 av. J.-C.",
     "Der Beiname stammt vom lateinischen Urbs Aeterna, „die ewige Stadt“. Dem römischen Dichter Tibull (1. Jh. v. Chr.) wird zugeschrieben, sie als einer der Ersten so genannt zu haben – mit dem Gedanken, dass Rom ewig bestehen würde. Der Überlieferung nach wurde sie 753 v. Chr. gegründet.",
     "この愛称はラテン語の「ウルブス・アエテルナ（永遠の都）」に由来します。紀元前1世紀のローマの詩人ティブルスが最初期にこう呼んだとされ、ローマは永遠に続くという考えが込められています。伝承では紀元前753年に建設されました。",
     "이 별칭은 라틴어 ‘우르브스 아이테르나(영원한 도시)’에서 왔습니다. 기원전 1세기 로마 시인 티불루스가 가장 먼저 그렇게 부른 사람 중 하나로 전해지며, 로마가 영원히 이어질 것이라는 뜻을 담고 있습니다. 전승에 따르면 기원전 753년에 세워졌습니다."],
    ["Roma es la capital de Italia, en la región del Lacio, en el centro-oeste del país, a orillas del río Tíber y cerca de la costa del mar Tirreno. Dentro de la ciudad está la Ciudad del Vaticano, un Estado independiente, y en el centro histórico se encuentra el Coliseo.",
     "Rome is the capital of Italy, in the Lazio region in the west-central part of the country, on the Tiber River and near the Tyrrhenian Sea coast. Inside the city lies Vatican City, an independent state, and the Colosseum stands in the historic center.",
     "Rome est la capitale de l’Italie, dans la région du Latium, au centre-ouest du pays, sur les rives du Tibre et près de la côte de la mer Tyrrhénienne. La cité du Vatican, un État indépendant, est enclavée dans la ville, et le Colisée se trouve dans le centre historique.",
     "Rom ist die Hauptstadt Italiens, in der Region Latium im westlichen Mittelitalien, am Tiber und nahe der Küste des Tyrrhenischen Meeres. In der Stadt liegt die Vatikanstadt, ein eigener Staat, und im historischen Zentrum steht das Kolosseum.",
     "ローマはイタリアの首都で、国の中西部ラツィオ州にあり、テヴェレ川沿い、ティレニア海の海岸の近くにあります。市内には独立国のバチカン市国があり、歴史地区にはコロッセオがあります。",
     "로마는 이탈리아의 수도로, 중서부 라치오 지방의 테베레강변에 있으며 티레니아해 해안 가까이에 있습니다. 시내에는 독립 국가인 바티칸 시국이 있고, 역사 지구에는 콜로세움이 있습니다."]
  ],
  [ /* Río de Janeiro */
    ["“Cidade Maravilhosa” es el apodo de Río de Janeiro, y su origen se discute: se atribuye al escritor Coelho Neto (1908) y a la poeta francesa Jane Catulle-Mendès, que visitó la ciudad en 1911 y publicó poco después el libro “La Ville Merveilleuse”. Se hizo famoso con la marcha de carnaval “Cidade Maravilhosa”, de André Filho (1934), hoy himno oficial de la ciudad.",
     "“Cidade Maravilhosa” is Rio de Janeiro’s nickname, and its origin is debated: it is credited to the writer Coelho Neto (1908) and to the French poet Jane Catulle-Mendès, who visited in 1911 and soon published the book “La Ville Merveilleuse.” It became famous through André Filho’s 1934 carnival march “Cidade Maravilhosa,” now the city’s official anthem.",
     "“Cidade Maravilhosa” est le surnom de Rio de Janeiro, et son origine est débattue : on l’attribue à l’écrivain Coelho Neto (1908) et à la poétesse française Jane Catulle-Mendès, qui visita la ville en 1911 et publia peu après “La Ville merveilleuse”. Il est devenu célèbre grâce à la marche de carnaval d’André Filho (1934), aujourd’hui hymne officiel de la ville.",
     "„Cidade Maravilhosa“ ist der Beiname von Rio de Janeiro, sein Ursprung ist umstritten: Er wird dem Schriftsteller Coelho Neto (1908) und der französischen Dichterin Jane Catulle-Mendès zugeschrieben, die 1911 zu Besuch war und kurz darauf das Buch „La Ville Merveilleuse“ veröffentlichte. Berühmt wurde er durch André Filhos Karnevalsmarsch „Cidade Maravilhosa“ (1934), heute die offizielle Hymne der Stadt.",
     "「シダージ・マラヴィリョーザ（素晴らしい街）」はリオデジャネイロの愛称で、起源には諸説あります。作家コエーリョ・ネト（1908年）や、1911年に訪れて間もなく詩集『La Ville Merveilleuse』を出したフランスの詩人ジャヌ・カテュル＝マンデスが由来とされます。1934年のアンドレ・フィリョによるカーニバル行進曲で広まり、現在は市の公式の歌です。",
     "‘시다데 마라빌료자(경이로운 도시)’는 리우데자네이루의 별칭으로, 기원에 대해서는 의견이 갈립니다. 작가 코엘류 네투(1908년)와, 1911년 이 도시를 방문한 뒤 곧 시집 『La Ville Merveilleuse』를 펴낸 프랑스 시인 잔 카튈 망데스에서 유래했다고 전해집니다. 1934년 안드레 필류의 카니발 행진곡으로 널리 알려졌고, 지금은 시의 공식 노래입니다."],
    ["Río de Janeiro está en el sureste de Brasil, en la costa del océano Atlántico, junto a la bahía de Guanabara. Es la capital del estado de Río de Janeiro. En la ciudad se encuentran el Cristo Redentor, sobre el cerro del Corcovado, y el Pan de Azúcar.",
     "Rio de Janeiro is in southeastern Brazil, on the Atlantic coast, beside Guanabara Bay. It is the capital of the state of Rio de Janeiro. The city is home to Christ the Redeemer, on Corcovado mountain, and Sugarloaf Mountain.",
     "Rio de Janeiro se trouve dans le sud-est du Brésil, sur la côte atlantique, au bord de la baie de Guanabara. C’est la capitale de l’État de Rio de Janeiro. On y trouve le Christ Rédempteur, sur le Corcovado, et le Pain de Sucre.",
     "Rio de Janeiro liegt im Südosten Brasiliens an der Atlantikküste, an der Guanabara-Bucht. Es ist die Hauptstadt des gleichnamigen Bundesstaates. In der Stadt stehen die Christusstatue auf dem Corcovado und der Zuckerhut.",
     "リオデジャネイロはブラジル南東部の大西洋岸、グアナバラ湾沿いにあり、リオデジャネイロ州の州都です。市内にはコルコバードの丘のキリスト像とポン・ジ・アスーカル（ポンデアスーカル）があります。",
     "리우데자네이루는 브라질 남동부 대서양 연안의 과나바라만 옆에 있으며, 리우데자네이루 주의 주도입니다. 시내에는 코르코바두 산의 구세주 그리스도상과 팡지아수카르(슈거로프)가 있습니다."]
  ],
];

const LANGS = [
  ["es", "mx", "Español"], ["en", "us", "English"], ["fr", "fr", "Français"],
  ["de", "de", "Deutsch"], ["ja", "jp", "日本語"], ["ko", "kr", "한국어"],
];

/* ---------- Utilidades ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const store = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
};
let current = store.get("tm-lang") || "es";
let picked = current;
const idx = () => Math.max(0, LK.indexOf(current));
const t = k => UI[k][idx()];
const flag = cc => `<img class="fl" src="https://flagcdn.com/w40/${cc.toLowerCase()}.png" alt="">`;
const country = cc => { try { return new Intl.DisplayNames([current], { type: "region" }).of(cc); } catch { return cc; } };
const find = name => DESTS.find(d => d[0] === name);

let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ---------- Navegación ---------- */
function go() {
  const id = (location.hash || "#inicio").slice(1);
  const page = $("#" + id) ? id : "inicio";
  document.body.dataset.page = page;
  $$(".page").forEach(p => p.classList.toggle("active", p.id === page));
  $$("#nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + page));
  window.scrollTo(0, 0);
  if (page === "mapas") setTimeout(() => map.invalidateSize(), 50);
}
window.addEventListener("hashchange", go);

/* ---------- Mapa real (Leaflet + tiles claros teñidos de rosa) ---------- */
const map = L.map("map", { minZoom: 2, maxBounds: [[-85, -180], [85, 180]], maxBoundsViscosity: 1 }).setView([22, 10], 2);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap", maxZoom: 18,
}).addTo(map);

const markers = {};
DESTS.forEach(d => {
  const m = L.marker([d[2], d[3]], {
    icon: L.divIcon({ className: "pin-icon", html: "<svg viewBox=\"0 0 24 32\" width=\"30\" height=\"40\"><path fill=\"#d6457f\" stroke=\"#fff\" stroke-width=\"1.5\" d=\"M12 1C6 1 2 5.5 2 11c0 7.5 10 20 10 20s10-12.5 10-20C22 5.5 18 1 12 1z\"/><circle cx=\"12\" cy=\"11\" r=\"4\" fill=\"#fff\"/></svg>", iconSize: [30, 40], iconAnchor: [15, 40], popupAnchor: [0, -38] }),
  }).addTo(map);
  m.bindPopup(() => `<b>${d[0]}</b><br>${flag(d[1])} ${country(d[1])}`, { autoPan: false });
  m.on("click", () => selectDest(d[0]));
  markers[d[0]] = m;
});

function highlight(name) {
  $$("#destList button").forEach(b => b.classList.toggle("on", b.dataset.d === name));
  const on = $("#destList .on");
  if (on) on.scrollIntoView({ block: "nearest" });
}
function selectDest(name) {
  const d = find(name);
  if (!d) return;
  highlight(name);
  map.flyTo([d[2], d[3]], 6, { duration: 1.2 });
  setTimeout(() => markers[name].openPopup(), 1300);
}

$("#searchForm").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("#q").value.trim().toLowerCase();
  if (!q) return;
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const hit = DESTS.find(d => norm(d[0]).includes(norm(q)) || norm(country(d[1])).includes(norm(q)));
  hit ? selectDest(hit[0]) : toast(t("nf"));
});

/* ---------- Renderizado de textos dinámicos ---------- */
function renderRoutes() {
  $("#routes").innerHTML = ROUTES.map((r, i) => {
    const title = r[0][idx()];
    const cover = `<img src="${r[3]}" data-fb="${r[4] || ""}" data-em="${r[2]}" alt="" loading="lazy">`;
    return `
    <article class="route" id="route-${i}">
      <div class="flip-inner">
        <div class="face front">
          ${cover}
          <div class="info">
            <h3>${title}</h3>
            <p>📍 ${r[1]}, ${country(find(r[1])[1])}</p>
            <div class="actions">
              <button class="btn" data-route="${i}">${t("view")} ›</button>
              <button class="btn alt" data-flip="${i}" aria-expanded="false">${t("desc")}</button>
            </div>
          </div>
        </div>
        <div class="face back">
          <h4>${r[2]} ${title} · ${r[1]}</h4>
          <h5>${t("why")}</h5>
          <p>${DESC[i][0][idx()]}</p>
          <h5>${t("where")}</h5>
          <p>${DESC[i][1][idx()]}</p>
          <button class="btn alt" data-back="${i}">‹ ${t("back")}</button>
        </div>
      </div>
    </article>`;
  }).join("");
}

/* Gira la tarjeta y ajusta su altura al texto de atrás */
function fitCard(card) {
  const inner = card.querySelector(".flip-inner");
  const h = Math.max(card.querySelector(".front").offsetHeight, card.querySelector(".back").scrollHeight);
  inner.style.minHeight = card.classList.contains("flipped") ? h + "px" : "";
}
function setFlip(i, on) {
  $$(".route.flipped").forEach(c => { if (c.id !== "route-" + i) { c.classList.remove("flipped"); fitCard(c); } });
  const card = $("#route-" + i);
  if (!card) return;
  card.classList.toggle("flipped", on);
  card.querySelector("[data-flip]").setAttribute("aria-expanded", on);
  card.querySelector(".back").scrollTop = 0;
  fitCard(card);
}
window.addEventListener("resize", () => $$(".route.flipped, .contact.flipped").forEach(fitCard));
/* Si la foto local no existe: prueba la de respaldo y, si tampoco, muestra el emoji */
$("#routes").addEventListener("error", e => {
  const im = e.target;
  if (im.tagName !== "IMG") return;
  if (im.dataset.fb && !im.dataset.tried) { im.dataset.tried = "1"; im.src = im.dataset.fb; return; }
  im.outerHTML = `<div class="cover">${im.dataset.em}</div>`;
}, true);

function renderDests() {
  $("#destList").innerHTML = DESTS.map(d => `
    <li><button data-d="${d[0]}"><span class="flag-s">${flag(d[1])}</span><span>${d[0]}</span>›</button></li>`).join("");
}
function renderHelp() {
  $("#helpList").innerHTML = HELP.map(h => `
    <li><button aria-expanded="false"><span>${h[0]}</span><span>${h[1][idx()]}</span><span>›</span></button>
      <p class="ans">${h[2][idx()]}</p></li>`).join("");
}
function renderLangs() {
  $("#langs").innerHTML = LANGS.map(l => `
    <button class="lang ${l[0] === picked ? "sel" : ""}" data-l="${l[0]}"><span class="flag">${flag(l[1])}</span>${l[2]}</button>`).join("");
}

function applyLang() {
  document.documentElement.lang = current;
  $$("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-ph]").forEach(el => (el.placeholder = t(el.dataset.i18nPh)));
  renderRoutes(); renderDests(); renderHelp(); renderLangs();
}

/* ---------- Eventos ---------- */
$("#routes").addEventListener("click", e => {
  const flip = e.target.closest("[data-flip]");
  if (flip) return setFlip(flip.dataset.flip, true);
  const back = e.target.closest("[data-back]");
  if (back) return setFlip(back.dataset.back, false);
  const b = e.target.closest("[data-route]");
  if (!b) return;
  const r = ROUTES[b.dataset.route];
  location.hash = "#mapas";
  setTimeout(() => selectDest(r[1]), 150);
});
$("#destList").addEventListener("click", e => {
  const b = e.target.closest("[data-d]");
  if (b) selectDest(b.dataset.d);
});
$("#langs").addEventListener("click", e => {
  const b = e.target.closest("[data-l]");
  if (!b) return;
  picked = b.dataset.l;
  renderLangs();
});
$("#confirm").addEventListener("click", () => {
  current = picked;
  store.set("tm-lang", current);
  applyLang();
  toast(t("saved"));
});
$("#helpList").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const li = b.parentElement;
  li.classList.toggle("open");
  b.setAttribute("aria-expanded", li.classList.contains("open"));
});

/* ---------- Inicio ---------- */
applyLang();
go();

/* ---------- Menú hamburguesa ---------- */
const burger = $("#burger"), nav = $("#nav");
function menu(open) {
  nav.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
document.addEventListener("click", e => { if (!e.target.closest(".topbar")) menu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 820) menu(false); });

/* ---------- Ayuda: la tarjeta de contacto gira y muestra las redes ---------- */
const contactCard = $("#contactCard");
function flipContact(on) {
  contactCard.classList.toggle("flipped", on);
  $("#contactBtn").setAttribute("aria-expanded", on);
  fitCard(contactCard);
}
$("#contactBtn").addEventListener("click", () => flipContact(true));
$("#contactBackBtn").addEventListener("click", () => flipContact(false));
