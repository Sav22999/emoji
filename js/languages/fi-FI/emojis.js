// descriptions took from Emojipedia.org
lang = 'fi';
//use i18n language code of the browser, more details: https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/i18n/LanguageCode
titles_language[lang] = {
    '🔍': 'Tulokset',
    '🕒': 'Eniten käytetyt emojit',
    '😀': 'Hymiöt',
    '🙋': 'Ihmiset',
    '🦊': 'Eläimet',
    '🅰️': 'Symbolit',
    '🍎': 'Ruoka ja juoma',
    '🏳️‍🌈': 'Liput',
    '🏊': 'Urheilu',
    '✈️': 'Matkailu ja paikat',
    '🖱️': 'Teknologia ja toimisto',
    '👗': 'Vaatteet ja tarvikkeet',
    '🖐️': 'Kädet ja kehon osat',
    '🛎️': 'Muut'
};
emojis_language[lang] = [];
/*search*/
emojis_language[lang][0] = {};
/*smileys*/
emojis_language[lang][2] = {
    '😀': [
        'Grinning-Kasvot',
        ':grinning:',
        ':grinning_face:',
        '::):',
        'Iloinen Kasvot',
        'Hymiö Kasvot',
        'hymy',
        'kasvot',
        'leveä hymy',
        'naama',
        'virnistys'
    ],
    '😃': [
        'Grinning kasvot ja suuret silmät',
        ':smiley:',
        ':grinning_face_with_big_eyes:',
        '::D:',
        'Iloinen Kasvot',
        'Hymiö Kasvot',
        'Hymyilevä kasvot Open Mouth',
        'auki',
        'hymy',
        'iloinen',
        'kasvot',
        'naama',
        'suu'
    ],
    '😄': [
        'Grinning kasvot hymyilevät silmät',
        ':smile:',
        ':grinning_face_with_smiling_eyes:',
        'Iloinen Kasvot',
        'Hymiö Kasvot',
        'Grinning Kasvot Ruiskuttamalla Silmät',
        'Hymyilevä kasvot suu- ja hymyilevillä silmillä',
        'auki',
        'hymy',
        'hymyilevät silmät ja suu',
        'kasvot',
        'naama',
        'silmä',
        'suu'
    ],
    '😁': [
        'Beaming Face kanssa hymyilevät silmät',
        ':grin:',
        ':beaming_face_with_smiling_eyes:',
        'Grinning kasvot hymyilevät silmät',
        'hymy',
        'kasvot',
        'naama',
        'silmä',
        'virnistys',
        'virnistys ja hymyilevät silmät'
    ],
    '😆': [
        'Grinning Jyrsivä Kasvot',
        ':grinning_squinting_face:',
        ':xD:',
        ':><:',
        'Iso Grin',
        'Suljetut Silmät -hymy',
        'Nauraa',
        'Grinning Kasvot Kireällä Suljetuilla Silmillä',
        'Hymyilevä kasvot suuaukolla ja tiukalla suljettuilla silmillä',
        'auki',
        'hymy',
        'hymy ja tiukasti suljetut silmät',
        'naama',
        'nauru',
        'suu',
        'tyytyväinen'
    ],
    '😅': [
        'Grinning kasvot hikoilla',
        ':happy_sweat:',
        'Liikunta',
        'Hyvää Hiki',
        'Grinning kasvot puristamalla silmät ja hikoilu Drop',
        'Hymyilemällä kasvot Open Mouth ja kylmä hikeä',
        'auki',
        'hiki',
        'hymy',
        'hymy ja kylmänhiki',
        'kylmä',
        'naama'
    ],
    '🤣': [
        'Nauraa kippurassa',
        ':rofl:',
        'Rullaa lattialla nauraa',
        'kasvot',
        'kippura',
        'naama',
        'nauraa',
        'nauru'
    ],
    '😂': [
        'Face kanssa Tears of Joy',
        ':lol:',
        'Nauraa',
        'Nauraa Itkemistä',
        'Nauraa Kynsiä',
        'LOL',
        'ilo',
        'itkunauru',
        'kasvot',
        'kasvot naurunkyynelissä',
        'naama',
        'naurunkyyneleet'
    ],
    '🙂': [
        'Hieman Hymyilevät Kasvot',
        ':smile:',
        '::):',
        'Hieman Onnellinen',
        'Tämä On Sakko',
        'hymy',
        'naama',
        'pieni hymy'
    ],
    '🙃': [
        'Yläpuolella Alas Kasvot',
        ':upside-down_face:',
        ':upside_down_face:',
        'Sarcasm',
        'Silly',
        'Ylöspäin Alas Kasvot',
        'naama',
        'väärinpäin',
        'ylösalainen'
    ],
    '😉': [
        'Kasvojen Vetoaminen',
        ':winking:',
        ':;):',
        'Vie',
        'Vie Kasvot',
        'Winky Face',
        'flirtti',
        'huumori',
        'kasvot',
        'naama',
        'salaisuus',
        'silmä',
        'silmänisku'
    ],
    '😊': [
        'Hymyilevät kasvot hymyilevien silmien kanssa',
        ':smiling_face:',
        ':^^:',
        'Iloinen Kasvot',
        'Hymy',
        'Hymiö Kasvot',
        'naama',
        'punastunut',
        'silmä'
    ],
    '😇': [
        'Hymyilevä kasvot Halon kanssa',
        ':smiling_angel:',
        'Enkeli',
        'Halo',
        'hymy',
        'hymy ja sädekehä',
        'naama',
        'sädekehä',
        'satu',
        'viaton'
    ],
    '🥰': [
        'Hymyilevä kasvot sydämen kanssa',
        ':smiling_hearts:',
        'Rakkaudessa Kasvot',
        'Hymyilevät kasvot hymyilevillä silmillä ja kolmella sydämellä',
        'hymy',
        'hymy ja kolme sydäntä',
        'ihailla',
        'ihastunut',
        'kasvot',
        'rakastunut'
    ],
    '😍': [
        'Hymyilevä kasvot sydämen silmillä',
        'rakkaus',
        ':smiling_heart-eyes:',
        ':smiling_heart_eyes:',
        ':*.*:',
        'Sydän Silmät',
        'Sydän Kasvot',
        'Hymyilevä kasvot sydämen muotoisilla silmillä',
        'hymy',
        'hymy ja sydänsilmät',
        'naama',
        'silmä',
        'sydän'
    ],
    '🤩': [
        'Tähtikuorma',
        ':star_eyes:',
        'Jännitetty',
        'Tähtien Silmät',
        'Tähti Eyed',
        'Wow Face',
        'Kasvot Starry Silmillä',
        'Grinning kasvot Star Eyesin kanssa',
        'iloinen',
        'kasvot',
        'naama',
        'silmät',
        'tähdet',
        'tähtisilmä',
        'virnistys'
    ],
    '😘': [
        'Kasvojen kyntä suudella',
        'rakkaus',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Blow Kiss',
        'Kirjoitettava Suudelma',
        'Suudella',
        'Kasvot Suudella heittäminen',
        'lentosuukko',
        'naama',
        'pusu',
        'sydän'
    ],
    '😗': [
        'Suudella Kasvolla',
        'suudella',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Ankan Kasvot',
        'Kissy Face',
        'Whistling',
        'naama',
        'pusu',
        'pusunaama',
        'suudelma',
        'suukko'
    ],
    '☺️': [
        'Hymyilevä Kasvot',
        ':smiling_face:',
        'Iloinen Kasvot',
        'Hymiö Kasvot',
        'Hymy',
        'Valkoinen Hymyyttävä Kasvot',
        'hymynaama',
        'naama',
        'punoitus',
        'rento'
    ],
    '😚': [
        'Kasvot suudella suljettujen silmien kanssa',
        ':kissing_face:',
        'Suudella Kasvot',
        'Kissy Face',
        'naama',
        'pusu',
        'pusunaama ja suljetut silmät',
        'silmä',
        'suljettu'
    ],
    '😙': [
        'Suudella kasvot hymyilevien silmien kanssa',
        ':kissing_face:',
        'Suudella Kasvot',
        'Kissy',
        'Vihellä',
        'Whistling',
        'hymy',
        'naama',
        'pusu',
        'pusunaama ja hymyilevät silmät',
        'silmä'
    ],
    '😋': [
        'Kasvot Savoring Ruoka',
        ':savoring_face:',
        'Goofy',
        'Nälkäinen',
        'Hymyilevät Kasvojen Lisenssihuulet',
        'Face Säästää Herkullista Ruokaa',
        'Kumina Yum',
        'herkullinen',
        'herkullista ruokaa nauttinut',
        'hymy',
        'naama',
        'nam',
        'nami',
        'nautiskeleva'
    ],
    '😛': [
        'Kasvot kielellä',
        ':tongue_face:',
        '::P:',
        'Cheeky',
        'Kielen Kasvot',
        'Kieli Ulos',
        'Kasvot Stuck-Out kielellä',
        'juhla',
        'kieli',
        'kieli ulkona',
        'mahtavaa',
        'naama'
    ],
    '😜': [
        'Kasvot tuuletetaan kielellä',
        ':winking:',
        ':;P:',
        'Hullu',
        'Hullu Kasvot',
        'Vammoi Kasvot Stuck-Out Kieli',
        'Kasvot Stuck-Out kieli ja Winking silmä',
        'kieli',
        'kieli ulkona',
        'kieli ulkona ja silmänisku',
        'naama',
        'silmä',
        'silmänisku',
        'vitsi'
    ],
    '🤪': [
        'Mielipuoli',
        ':crazy_face:',
        'Hullu Silmät',
        'Jännitetty',
        'Luonnonvaraiset',
        'Goofy Face',
        'Grinning kasvot yhdellä suurella ja yhdellä pienellä silmällä',
        'eripari',
        'silmät',
        'virne'
    ],
    '😝': [
        'Ruiskutetaan kasvoja kielellä',
        ':tongue_face:',
        ':xP:',
        'Kieli Ulos',
        'Kasvot Stuck Out kieli ja tiukka suljettu silmät',
        'Kasvot Stuck-Out kielellä ja tiukalla suljetuilla silmillä',
        'kamala',
        'kieli',
        'kieli ulkona ja silmät tiukasti kiinni',
        'maku',
        'naama',
        'silmä'
    ],
    '🤑': [
        'Raha-Mouth Face',
        ':money-mouth_face:',
        ':money_mouth_face:',
        '::$:',
        'Dollarin Kylmäsilmät',
        'Raha Kasvot',
        'Rikas',
        'dollarisilmät ja rahasuu',
        'naama',
        'raha',
        'suu'
    ],
    '🤗': [
        'Hyljellä Kasvoa',
        ':hugging_face:',
        'Halaus',
        'Hyljellä',
        'Halatut',
        'Hyvää Kasvoa Hyljellä Kädet',
        'halaava naama',
        'hali',
        'naama'
    ],
    '🤭': [
        'Hups',
        ':oops:',
        'Kasvot Hand Over Mouth',
        'Hymyilevä kasvot hymyilevien silmien ja käsikaton suuhun',
        'käsi suun edessä',
        'kiherrys',
        'lipsahdus',
        'salaisuus',
        'yllätys'
    ],
    '🤫': [
        'Hyssyttelevä',
        ':shushing_face:',
        'Shush',
        'Shushing Face',
        'Hush',
        'Hiljainen',
        'Hiljaisuus',
        'Äänetön',
        'Kasvot sormen peitto Suljettu huulet',
        'hiljentää',
        'hyssyttää',
        'kasvot',
        'shh'
    ],
    '🤔': [
        'Mitä',
        ':thinking_face:',
        '?',
        'Hmm',
        'Ajatteleva Kasvot',
        'Chin Peukalo',
        'Ajattelija',
        'Heittää Varjo',
        'mietteliäs',
        'naama'
    ],
    '🤐': [
        'Postinumero',
        'hiljainen',
        'hiljaisuus',
        ':zip_face:',
        'Zipper-Mouth Kasvot',
        'Huulet Suljettu',
        'Sinetöidyt Huulet',
        'Kasvot Vetoketju suuhun',
        'naama',
        'suu',
        'vetoketju',
        'vetoketjusuu'
    ],
    '🤨': [
        'Kasvot koholla kulmakarva',
        ':face_with_raised_eyebrow:',
        'Colbert',
        'The Rock',
        'Kasvot Nousussa Kulma',
        'Kasvot yhdellä kulmakarmella koholla',
        'epäilevä',
        'kasvot',
        'kohotetut kulmakarvat',
        'mietteliäs',
        'naama',
        'skeptinen'
    ],
    '😐': [
        'Neutraali Kasvot',
        ':neutral_face:',
        ':|',
        'Kasvot Suoraan Suun',
        'Suoraan Pinnoitettu',
        'naama',
        'naama peruslukemilla',
        'neutraali',
        'peruslukemat',
        'pettynyt',
        'surullinen',
        'tunteeton'
    ],
    '😑': [
        'Ilmeetön Kasvot',
        ':expressionless_face:',
        '-_-',
        'Kasvot Suoraan Suun',
        'Suora Kasvot',
        'ilmeetön',
        'kasvot',
        'naama',
        'tunteeton',
        'tyhjä',
        'vihainen'
    ],
    '😶': [
        'Kasvot Ilman Suun',
        ':face_without_mouth:',
        'Tyhjä Kasvot',
        'Mouthless',
        'Hiljaisuus',
        'Äänetön',
        'hiljaa',
        'hiljainen',
        'naama',
        'naama ilman suuta',
        'sanaton',
        'suu'
    ],
    '😏': [
        'Virnistys',
        ':smirking_face:',
        'Flirttaus',
        'Seksuaalinen Kasvot',
        'Muistin Kasvot',
        'Ehdotettu Smile',
        'huvittunut',
        'hymy',
        'naama',
        'virne'
    ],
    '😒': [
        'Huvittelematon Kasvot',
        ':unamused_face:',
        'Lyhennetty',
        'Meh',
        'Sivusilmä',
        'Koskematon',
        'ei naurata',
        'naama',
        'onneton'
    ],
    '🙄': [
        'Kasvot pyörivillä silmillä',
        ':face_with_rolling_eye:',
        ':eye_roll:',
        'Silmien Rullaus',
        'ihan sama',
        'naama',
        'pyörivä',
        'silmät',
        'silmien pyöritys'
    ],
    '😬': [
        'Irvistävä',
        ':awkward:',
        'Awkward',
        'Eek',
        'Jalka Mounth',
        'Hermous',
        'Snapchat Mutual #1 Paras Ystävä',
        'irvistys',
        'naama'
    ],
    '🤥': [
        'Maa Kasvot',
        ':lying_face:',
        'Valo',
        'Pitkä Nenä',
        'Pinocchio',
        'kasvot',
        'valehdella',
        'valehteleva',
        'valehtelija'
    ],
    '😌': [
        'Nousittu Kasvot',
        ':relieved_face:',
        'Sisältö',
        'Miellyttävä',
        'helpottunut',
        'helpotus',
        'naama'
    ],
    '😔': [
        'Anteeksi',
        ':sad_face:',
        'Pensive Face',
        'Pensiivinen',
        'Surullinen',
        'Sadface',
        'Surullinen Pensive Face',
        'ajatteleva',
        'lannistunut',
        'mietteliäs',
        'naama',
        'pohdiskeleva'
    ],
    '😪': [
        'Uni Kasvot',
        ':sleepy_face:',
        'Sivu-Revi',
        'Solmu Kupla',
        'naama',
        'unelias',
        'uni'
    ],
    '🤤': [
        'Kuolaava',
        ':saliva_face:',
        'Drooling Face',
        'Drool',
        'kasvot',
        'kuola',
        'kuolata',
        'naama'
    ],
    '😴': [
        'Nukkuva Kasvot',
        ':sleeping_face:',
        ':zzz:',
        'Zzz',
        'Uni Kasvot',
        'Kuorsaus',
        'Zzz Face',
        'naama',
        'nukkuva',
        'uni',
        'väsynyt',
        'yö'
    ],
    '🥱': [
        'Haukotteleva naama',
        'väsynyt',
        ':yawning_face:',
        'haukotus',
        'kasvot',
        'kyllästynyt',
        'uni'
    ],
    '😷': [
        'Kasvot lääketieteellisen naamio',
        'sairas',
        'doc',
        ':face_with_medical_mask:',
        'Koronavirus',
        'COVID-19',
        'Maskin Kasvot',
        'Kirurginen Maski',
        'ill',
        'flunssa',
        'lääkäri',
        'lääke',
        'naama',
        'naama ja hengityssuoja',
        'suoja'
    ],
    '🤒': [
        'Kasvot lämpömittarin kanssa',
        ':face_with_thermometer:',
        ':sick:',
        ':ill:',
        'Ill',
        'Sairas',
        'kasvot',
        'kipeä',
        'kuume',
        'lämpö',
        'lämpömittari',
        'naama'
    ],
    '🤕': [
        'Kasvot pääsiimalla',
        'sairaala',
        'sairas',
        ':face_with_head-bandage:',
        ':face_with_head_bandage:',
        'Silmukka Päätä',
        'kömpelö',
        'Injured',
        'ill',
        'kipeä',
        'loukkaantunut',
        'naama',
        'naama ja pääside',
        'side',
        'vamma'
    ],
    '🤢': [
        'Pahoinvoitu Kasvot',
        'sairas',
        ':nauseated_face:',
        'Hämmästyttää',
        'Vihreä Kasvot',
        'Vomit',
        ':green:',
        'ill',
        'kasvot',
        'oksentaa',
        'pahoinvoida',
        'pahoinvointi',
        'pahoinvoiva'
    ],
    '🤮': [
        'Face Oksentelu',
        'sairas',
        ':face_vomiting:',
        'Spew',
        'Bleah',
        'Bleurgh',
        'Yuk',
        'Yuck',
        'Ew',
        'Heittää Ylöspäin',
        'Vomit',
        'Kasvot Open Mouth Oksentelu',
        'ill',
        'darra',
        'kasvot',
        'naama',
        'oksennus',
        'oksentaa',
        'oksentava',
        'pahoinvointi',
        'yrjötä'
    ],
    '🤧': [
        'Aivastelu Kasvot',
        'sairas',
        ':sneezing_face:',
        'Gesundheit',
        'ill',
        'aivastaa',
        'aivastava',
        'aivastus',
        'kasvot',
        'naama',
        'terveydeksi'
    ],
    '🥵': [
        'Kuumat Kasvot',
        ':hot_face:',
        'Ylikuumentunut Kasvot',
        ':red:',
        'hikoilee',
        'kuume',
        'kuumeinen',
        'kuumissaan',
        'kuumottava',
        'lämpöhalvaus',
        'punanaama',
        'sairaus'
    ],
    '🥶': [
        'Kylmä Kasvot',
        ':cold_face:',
        'Viileä',
        'Maustepippuri',
        'Jäätävää Kasvoa',
        ':blue:',
        'jääpuikot',
        'jäätynyt',
        'kasvot',
        'kylmä',
        'kylmettynyt',
        'paleleva',
        'sininen naama'
    ],
    '🥴': [
        'Tokkurainen naama',
        ':woozy_face:',
        'Pudota Kasvot',
        'Kasvot epätasainen silmät ja Wavy Mouth',
        'aaltoileva suu',
        'heikotus',
        'humala',
        'huppelissa',
        'kännissä',
        'päissään',
        'silmät sikkaralla',
        'tokkurainen'
    ],
    '😵': [
        'Tajuton',
        ':dizzy_face:',
        'Silmät Kasvot',
        'Spiral Silmät Kasvot',
        'huimaus',
        'kuollut',
        'naama',
        'pyörtyvä',
        'tuupertuva'
    ],
    '🤯': [
        'Räjähtävä Päähaara',
        'puomi',
        ':exploding_head:',
        'Mieli Blown',
        'Shocked Face with Exploding Head',
        'järkytys',
        'naama',
        'paukku',
        'räjähdys',
        'räjähdys päässä',
        'raju',
        'sokki'
    ],
    '🤠': [
        'Cowboy Hattu Kasvot',
        ':cowboy_hat_face:',
        'Cowboy',
        'Cowboy Face',
        'Kasvot Cowboy Hat',
        'cowboy-hattu',
        'hattu',
        'kasvot'
    ],
    '🥳': [
        'Juhliminen Kasvot',
        ':partying_face:',
        'Juhlien Kasvot',
        'Kasvot puolueen sarvi ja Party Hat',
        'hattu',
        'juhla',
        'juhlia',
        'juhliva',
        'kasvot',
        'leikki',
        'pilli',
        'syntymäpäivä'
    ],
    '😎': [
        'Hymyilevä kasvot aurinkolasit',
        ':smiling_face_with_sunglasses:',
        'Viileä',
        'Keskinäiset Parhaat Ystävät (Snapchat)',
        'Aurinkolasit',
        'aurinko',
        'aurinkolasihymy',
        'cool',
        'hymy',
        'lasit'
    ],
    '🤓': [
        'Nörtti Kasvot',
        ':nerd_face:',
        'Nerdy',
        'fiksu',
        'hymiö',
        'jänöhammas',
        'naama',
        'nörtti',
        'silmälasit'
    ],
    '🧐': [
        'Kasvot Monoclella',
        ':face_with_monocle:',
        'fiinu',
        'kalkkis',
        'katse',
        'monokkeli silmässä',
        'vanhanaikainen'
    ],
    '😕': [
        'Hämmentynyt Kasvot',
        ':confused_face:',
        '::/:',
        '::S:',
        'Nonplusoimaton',
        'Päihtynyt',
        'häkeltynyt',
        'hämmennys',
        'hämmentynyt',
        'naama'
    ],
    '😟': [
        'Huolestunut Kasvot',
        ':worried_face:',
        '::(:',
        'Surullinen',
        'Sadface',
        'huolestunut',
        'huoli',
        'naama'
    ],
    '🙁': [
        'Hieman Heittävät Kasvot',
        ':slightly_frowning_face:',
        '::(:',
        'Hieman Surullinen',
        'naama',
        'surullinen'
    ],
    '☹️': [
        'Surullinen',
        ':frowning_face:',
        '::(:',
        'Megafrown',
        'Valkoinen Frowning Face',
        'naama',
        'suru',
        'tuomitseva'
    ],
    '😮': [
        'Vauva',
        ':wow:',
        '::O:',
        'Voi minä!',
        'Kasvot Open Mouth',
        'Avaa Etelä',
        'Yllättynyt Kasvot Open Mouth',
        'auki',
        'empatia',
        'naama',
        'suu',
        'yllättynyt'
    ],
    '😯': [
        'Husettu Kasvot',
        ':husked_face:',
        '::O:',
        'Yllätys',
        'Yllättynyt Kasvot',
        'järkyttynyt',
        'naama',
        'sanaton',
        'yllättynyt'
    ],
    '😲': [
        'Ällistynyt',
        ':shocked_face:',
        '::O:',
        'Vauva',
        'Kiillotettu Kasvot',
        'Pudota Kasvot',
        'Kaasuputki Kasvot',
        'ihmetys',
        'järkyttynyt',
        'naama',
        'tosi'
    ],
    '😳': [
        'Punoitettu Kasvot',
        ':flushed_face:',
        '::$:',
        'Punoitus Kasvot',
        'Irrotettu',
        'Häpeä',
        'Kasvot Leveällä Avoimella Silmällä',
        'naama',
        'punastunut',
        'tyrmistynyt',
        'vau'
    ],
    '🫪': [
        'Vääristyneet kasvot',
        ':distorted_face:',
        'anxiety',
        'bloated',
        'panic',
        'shocked',
        'surprised',
        'vulnerable',
        'ahdistus',
        'haavoittuvainen',
        'järkyttynyt',
        'paniikki',
        'turvonnut',
        'yllättynyt'
    ],
    '🥺': [
        'Anova',
        ':pleading_face:',
        '::(:',
        'Begging',
        'Kiiltävät Silmät',
        'Simp',
        'Kasvot nautinnollisilla silmillä',
        'koiranpentuilme',
        'sääli'
    ],
    '😦': [
        'Frowning Face kanssa Open Mouth',
        ':frowning_face_with_open_mouth:',
        ':D::',
        'Yawning',
        'auki',
        'naama',
        'surullinen',
        'surullinen ja suu auki',
        'suu'
    ],
    '😧': [
        'Ahdistunut',
        ':anguished_face:',
        ':anguished:',
        ':D::',
        'Pained Face',
        'ahdistus',
        'hätä',
        'naama'
    ],
    '😨': [
        'Pelottava',
        ':scared:',
        ':D::',
        'Pelkkä Kasvot',
        'Yllättynyt',
        'huolestunut',
        'naama',
        'pelästynyt',
        'pelko',
        'pelokas'
    ],
    '😰': [
        'Hauska kasvot hiivalla',
        ':anxious_face_with_sweat:',
        'Siniset Kasvot',
        'Aiheutetut Kasvot',
        'Hermostolliset Kasvot',
        'Kasvot Open Mouth ja kylmä hikeä',
        'auki',
        'avoin suu ja kylmänhiki',
        'hiki',
        'kylmä',
        'naama',
        'sininen',
        'suu'
    ],
    '😥': [
        'Surullinen mutta varjellut kasvot',
        ':sad_but_relieved_face:',
        '::(:',
        'Kulmakarvat',
        'Pettynyt, mutta varjellut kasvot',
        'ahdistunut',
        'helpottunut',
        'hiki',
        'huh',
        'naama',
        'pettynyt',
        'pettynyt mutta helpottunut',
        'vaikea'
    ],
    '😢': [
        'Itkeminen Kasvot',
        ':crying_face:',
        '::(:',
        'Yritetään',
        'Revi',
        'itkevä',
        'itku',
        'kyynel',
        'naama',
        'surullinen'
    ],
    '😭': [
        'Loukkaava Kasvot',
        ':loudly_crying_face:',
        'Bawling',
        'Yritetään',
        'Surulliset Kyyneleet',
        'Sobbing',
        'ääneen itkevä',
        'itku',
        'kyynel',
        'naama',
        'nyyhky',
        'surullinen'
    ],
    '😱': [
        'Kasvojen huutuminen pelossa',
        ':face_screaming_in_fear:',
        'Koti Yksin',
        'Kierrä',
        'Näytön Kasvot',
        'huuto',
        'Munch',
        'naama',
        'pelko',
        'pelokas'
    ],
    '😖': [
        'Kasvot Perustettu',
        ':confounded_face:',
        'Quivering Mouth',
        'Rajoitettu Kasvot',
        'hämmentynyt',
        'naama',
        'pöyristynyt',
        'tyrmistynyt'
    ],
    '😣': [
        'Jatkuva Kasvot',
        ':persevering_face:',
        'Helpoton Kasvot',
        'Rajoitetut Silmät',
        'hellittämätön',
        'kärsivä',
        'naama',
        'peräänantamaton',
        'sisukas'
    ],
    '😞': [
        'Pettynyt Kasvot',
        ':disappointed_face:',
        '::(:',
        'Surullinen',
        'Sadface',
        'naama',
        'pettymys',
        'pettynyt'
    ],
    '😓': [
        'Kylmänhiki',
        ':downcast_face_with_sweat:',
        'Kova Työ',
        'Surullinen Hiki Kasvot',
        'Kasvot kylmällä hiivalla',
        'hiki',
        'kylmä',
        'naama'
    ],
    '😩': [
        'Uupunut',
        ':weary_face:',
        'Taistele Kasvot',
        'Herätys',
        'naama',
        'poikki',
        'uupumus',
        'väsynyt'
    ],
    '😫': [
        'Väsyneet Kasvot',
        ':tired_face:',
        'Exhasted',
        'Fed Ylös',
        'Taistele Kasvot',
        'naama',
        'uupumus',
        'väsymys',
        'väsynyt'
    ],
    '😤': [
        'Kasvot Steam-kasvista nenästä',
        ':face_with_steam_from_nose:',
        'Epäkohtien ileminen',
        'Turhautunut',
        'Hullu Kasvot',
        'Höyryttäminen',
        'Huffing Anger Face',
        'höyry',
        'höyryä nenästä',
        'naama',
        'surullinen',
        'vihainen',
        'voittaja',
        'voitto'
    ],
    '😡': [
        'Kiinnitä Kasvot',
        'fuck',
        ':pouting_face:',
        'Vihainen Kasvot',
        'Grumpy Face',
        'Hullu Kasvot',
        'Punaiset Kasvot',
        ':red:',
        'mököttävä',
        'naama',
        'punainen',
        'raivo',
        'suuttunut',
        'vihainen'
    ],
    '😠': [
        'Vihainen Kasvot',
        ':angry_face:',
        'Vihainen',
        'Grumpy Face',
        'kiukku',
        'naama',
        'raivo',
        'suuttunut',
        'viha'
    ],
    '🤬': [
        'Kierretään',
        'fuck',
        ':swearing:',
        '@#$%&!',
        'Kasvot ja symbolit suun',
        'Hoitotyö',
        'Nostetaan',
        'Grawlix',
        'Kasvot Symbolit Yli Suun',
        'Vakava kasvot symbolit kaareva Suun',
        ':red:',
        'kasvot',
        'kiroilu',
        'sensuroitu suu',
        'sensuuri',
        'vihainen'
    ],
    '🥲': [
        'Hymyilevä kasvot ja repeämä',
        ':smiling_face_with_tear:',
        'helpottunut',
        'hymiö',
        'hymyilee',
        'hymyilevät kasvot ja kyynel',
        'itku',
        'kiitollinen',
        'kyynel',
        'liikuttunut',
        'ylpeä'
    ],
    '😮‍💨': [
        'Kasvojen Hengittäminen',
        ':face_exhaling:',
        'Reisi',
        'hämmästyä',
        'hämmästynyt',
        'haukkoa henkeään',
        'helpotus',
        'hymiö',
        'kuiskaus',
        'puhaltaa',
        'tupakointi',
        'uupunut',
        'vihellys'
    ],
    '😵‍💫': [
        'Kasvot spiraalisten silmien kanssa',
        ':face_with_spiral_eyes:',
        'Dizzy Face',
        'apua',
        'huimata',
        'hymiö',
        'hypnoosissa',
        'naama',
        'naama jolla spiraalisilmät',
        'ongelmia',
        'sekava',
        'spiraali'
    ],
    '😶‍🌫️': [
        'Kasvot pilvissä',
        'savua',
        ':face_in_clouds:',
        'Brain Fog',
        'Unohtuisa',
        'Sumua',
        'hajamielinen',
        'naama pilvissä',
        'naama sumussa',
        'pää pilvissä'
    ],
    '🥸': [
        'Peitetyt Kasvot',
        ':disguised_face:',
        'henkilö',
        'lasit',
        'naama',
        'naamio',
        'naamioitunut',
        'nenä',
        'tuntematon',
        'valepuku',
        'viikset'
    ],
    '🫠': [
        'Sulaminen Kasvot',
        ':melting_face:',
        'kadota',
        'kuuma',
        'liueta',
        'nolo',
        'pehmenevä',
        'sarkasmi',
        'sulaa',
        'sulava naama',
        'sulavat kasvot',
        'valuva'
    ],
    '🫢': [
        'Kasvot Open Eyes ja käsi yli Etelä',
        ':face_with_open_eyes_and_hand_over_mouth:',
        'ällikkä',
        'ällistys',
        'epäusko',
        'hämmästys',
        'nolo',
        'peloissaan',
        'silmät pyöreinä käsi suun edessä',
        'yllättyny',
        'yllättynyt'
    ],
    '🫣': [
        'Kasvot Peekingin silmän kanssa',
        ':face_with_peeking_eye:',
        'ihastunut',
        'kiehtova',
        'kurkistaa',
        'kurkistus sormien takaa',
        'kurkkia',
        'tiirata',
        'ujo',
        'vilkuilla'
    ],
    '🫡': [
        'Tervehdys Kasvot',
        ':saluting_face:',
        'Sotilaallinen',
        'Armeija',
        'RAF',
        'Laiva',
        'joukot',
        'käsi lippaan',
        'kunniatervehdys',
        'kunnioittava tervehdys',
        'kyllä',
        'ok',
        'palveluksessanne',
        'selvä'
    ],
    '🫥': [
        'Pisteviiva Kasvot',
        ':dotted_line_face:',
        ':transparent:',
        'haihtuva',
        'häviävä',
        'introvertti',
        'katkoviivalla piirretty naama',
        'katoava',
        'masentunut',
        'näkymätön',
        'piiloon'
    ],
    '🫤': [
        'Kasvot diagonaalisen suun kanssa',
        ':face_with_diagonal_mouth:',
        'epäilevä',
        'epävarma',
        'hämmentynyt',
        'naama suu vinossa',
        'pah',
        'pettynyt',
        'pyh',
        'skeptinen',
        'turhautunut'
    ],
    '🥹': [
        'Kasvot Pidossa Taaksepäin',
        ':face_holding_back_tears:',
        'hämmentynyt',
        'itku',
        'kiitollinen',
        'kyyneliä pidättelevä naama',
        'pidätellä itkua',
        'surullinen',
        'tunteellinen',
        'tunteet',
        'vihainen',
        'ylpeä'
    ],
    '🫨': [
        'Tärisevä',
        ':shaking_face:',
        'hymiö',
        'maanjäristys',
        'naama',
        'omg',
        'paniikki',
        'shokissa',
        'tärähdys',
        'vapiseva',
        'värisevä',
        'yllättynyt'
    ],
    '🙂‍↔️': [
        'Ravistaa päätä vaakasuunnassa',
        ':head_shaking_horizontally:',
        'ei',
        'pudistus'
    ],
    '🙂‍↕️': [
        'Ravistaa päätä pystysuunnassa',
        ':head_shaking_vertically:',
        'kyllä',
        'nyökkäys'
    ],
    '🫩': [
        'Silmäpussit',
        ':face_with_bags_under_eyes:',
        'bags',
        'bored',
        'exhausted',
        'eyes',
        'face',
        'fatigued',
        'late',
        'sleepy',
        'tired',
        'weary',
        'pussit silmien alla',
        'uninen',
        'uupunut',
        'väsynyt'
    ],
    '😈': [
        'Hymyilevä kasvot sarvten kanssa',
        ':smiling_face_with_horns:',
        'Devil',
        'Paha Sarvet',
        'Onnellinen Paholainen',
        'Violetti Paholainen',
        'Punainen Paholainen',
        ':purple:',
        'fantasia',
        'hymy',
        'naama',
        'piru',
        'pirullinen hymy ja sarvet',
        'sarvet',
        'satu'
    ],
    '👿': [
        'Vihainen kasvot sarvten kanssa',
        ':angry_face_with_horns:',
        'Devil',
        'Paha Sarvet',
        'Violetti Paholainen',
        'Violetti Goblin',
        'Surullinen Paholainen',
        'Imp',
        ':purple:',
        'demoni',
        'fantasia',
        'naama',
        'pikkupaholainen',
        'piru',
        'satu'
    ],
    '🤡': [
        'Kapina Kasvot',
        ':clown_face:',
        'Karmea Myrkkyä',
        'Paha Kynttilä',
        'Pelottava Kapina',
        'kasvot',
        'klovni',
        'pelle'
    ],
    '👽': [
        'Ulkomaalainen',
        ':alien:',
        'ET',
        'alien',
        'avaruusolio',
        'olio'
    ],
    '👾': [
        'Ulkomaalainen hirviö',
        ':alien_monster:',
        'Avaruusturva',
        'Videopeli Hirviö',
        'avaruushirviö',
        'avaruusmonsteri',
        'avaruusolio',
        'naama',
        'olio'
    ],
    '🤖': [
        'Robotti',
        ':robot:',
        'Robottien Kasvot',
        'hirviö',
        'naama',
        'robottinaama'
    ],
    '👹': [
        'Peikko',
        ':ogre:',
        'Maskin Kasvot',
        'Oni',
        'Punainen hirviö',
        'Japanilainen Ogre',
        ':red:',
        'fantasia',
        'hirviö',
        'japanilainen',
        'naama',
        'olio',
        'satu'
    ],
    '👻': [
        'Kummitus',
        ':ghost:',
        'Halloween',
        'fantasia',
        'hirviö',
        'naama',
        'olio',
        'satu'
    ],
    '🗣️': [
        'Puhuva Pää',
        ':speaking_head:',
        'Mansplaining',
        'Shout',
        'Huutaa',
        'Puhuminen Head in Silhouette',
        ':blue:',
        'naama',
        'pää',
        'puhu',
        'puhuminen',
        'siluetti'
    ],
    '👤': [
        'Rintasiluetti',
        ':bust_in_silhouette:',
        'Varjo',
        'Silhouette',
        'Käyttäjä',
        'Henkilön siluetti',
        ':blue:',
        'rintakuva',
        'siluetti'
    ],
    '🫂': [
        'Ihmiset Halaavat',
        ':people_hugging:',
        ':blue:',
        'hei',
        'kiitos',
        'näkemiin',
        'rakkaus',
        'ystävä'
    ],
    '👥': [
        'Kaksi rintasiluettia',
        ':busts_in_silhouette:',
        'Varjot',
        'Silhouettes',
        'Käyttäjät',
        'Kahden ihmisen siluetti',
        ':blue:',
        'rintakuva',
        'siluetti'
    ]
};
/*people*/
emojis_language[lang][3] = {
    '👶{{skin_tone}}': [
        'Vauva',
        ':baby:',
        'Lapsi',
        'Toddler',
        'nuori',
        'raskaana'
    ],
    '🧒{{skin_tone}}': [
        'Lapsi',
        ':child:',
        'Sukupuoli Neutraali Lapsi',
        'lapsuus',
        'nuori',
        'sukupuolineutraali'
    ],
    '👧{{skin_tone}}': [
        'Tyttö',
        ':girl:',
        ':woman:',
        'horoskooppi',
        'horoskooppimerkki',
        'neiti',
        'neito',
        'neitsyt',
        'nuori',
        'tytär'
    ],
    '👦{{skin_tone}}': [
        'Poika',
        ':boy:',
        ':man:',
        'bright-eyed',
        'child',
        'grandson',
        'kid',
        'son',
        'young',
        'younger',
        'miespuolinen',
        'nuori'
    ],
    '🧑{{skin_tone}}': [
        'Henkilö',
        ':person:',
        'Sukupuolen Neutraali Aikuinen',
        'Aikuinen',
        'aikaihminen',
        'aikuisuus',
        'keski-ikäinen',
        'sukupuolineutraali',
        'täysikasvuinen'
    ],
    '🧔{{skin_tone}}': [
        'Parrakas henkilö',
        ':person_beard:',
        'Beard',
        'Bearded Person',
        ':person:',
        'karvainen',
        'parta',
        'pulisongit',
        'sänki',
        'viikset'
    ],
    '🧑{{skin_tone}}‍🦰': [
        'Henkilö: Punainen Hiukset',
        ':person_red_hair:',
        'Inkivääri Henkilö',
        'Henkilö Punapää',
        'Henkilö Punaisella Hiudella',
        ':person:',
        'aikaihminen',
        'aikuinen',
        'aikuisuus',
        'keski-ikäinen',
        'punatukkainen',
        'sukupuolineutraali',
        'täysikasvuinen'
    ],
    '🧑{{skin_tone}}‍🦱': [
        'Henkilö: Hiukset',
        ':person_curly_hair:',
        'Henkilö Curly Hair',
        ':person:',
        'aikaihminen',
        'aikuinen',
        'aikuisuus',
        'keski-ikäinen',
        'kiharatukkainen',
        'sukupuolineutraali',
        'täysikasvuinen'
    ],
    '🧑{{skin_tone}}‍🦳': [
        'Henkilö: Valkoiset Hiukset',
        ':person_white_hair:',
        'Henkilö Harmaa Hiusten Kanssa',
        ':person:',
        'aikaihminen',
        'aikuinen',
        'aikuisuus',
        'keski-ikäinen',
        'sukupuolineutraali',
        'täysikasvuinen',
        'valkotukkainen'
    ],
    '🧑{{skin_tone}}‍🦲': [
        'Henkilö: Kalju',
        ':person_bald:',
        'Henkilö Ei Hiuksia',
        ':person:',
        'aikaihminen',
        'aikuinen',
        'aikuisuus',
        'kalju',
        'keski-ikäinen',
        'sukupuolineutraali',
        'täysikasvuinen'
    ],
    '👱{{skin_tone}}': [
        'Henkilö: Blond Hiukset',
        ':person_blond_hair:',
        'Henkilö Blonden Hiusten Kanssa',
        ':person:',
        'blondi',
        'hiukset',
        'vaalea',
        'vaaleahiuksinen henkilö',
        'vaaleatukkainen henkilö'
    ],
    '👨{{skin_tone}}': [
        'Mies',
        ':man:',
        'Moustache Man',
        'miespuolinen'
    ],
    '🧔{{skin_tone}}‍♂️': [
        'Mies: Karkea',
        ':man_beard:',
        'Koru',
        'Suunta Mies',
        'Suunta Henkilö',
        ':man:',
        'mies',
        'parrakas mies',
        'parta'
    ],
    '👨{{skin_tone}}‍🦰': [
        'Mies: Punainen Hiukset',
        ':man_red_hair:',
        'Inkivääri Mies',
        'Man Redhead',
        'Mies Punaisella Hiudella',
        ':man:',
        'mies',
        'miespuolinen',
        'punatukkainen'
    ],
    '👨{{skin_tone}}‍🦱': [
        'Mies: Curly Hiukset',
        ':man_curly_hair:',
        'Mies Curly Hiusten Kanssa',
        ':man:',
        'kiharatukkainen',
        'mies',
        'miespuolinen'
    ],
    '👨{{skin_tone}}‍🦳': [
        'Mies: Valkoiset Hiukset',
        ':man_white_hair:',
        'Mies Harmaan Hiusten Kanssa',
        ':man:',
        'mies',
        'miespuolinen',
        'valkotukkainen'
    ],
    '👨{{skin_tone}}‍🦲': [
        'Miehet: Kalju',
        ':man_bald:',
        'Mies Ei Hiuksia',
        ':man:',
        'kalju',
        'mies',
        'miespuolinen'
    ],
    '👱{{skin_tone}}‍♂️': [
        'Mies: Blond Hair',
        ':man_blond_hair:',
        'Mies Kanssa Blondi Hiukset',
        ':man:',
        'blondi',
        'hiukset',
        'mies',
        'vaalea',
        'vaaleahiuksinen mies',
        'vaaleatukkainen mies'
    ],
    '👩{{skin_tone}}': [
        'Nainen',
        ':woman:',
        'Lady',
        'Keltainen Nainen',
        'aikuinen',
        'naispuolinen'
    ],
    '🧔{{skin_tone}}‍♀️': [
        'Nainen: Suunta',
        ':woman_beard:',
        'Koru',
        'Korkea Nainen',
        ':woman:',
        'nainen',
        'parrakas nainen',
        'parta'
    ],
    '👩{{skin_tone}}‍🦰': [
        'Nainen: Punainen Hius',
        ':woman_red_hair:',
        'Inkivääri Nainen',
        'Woman Redhead',
        'Nainen Punaisella Hiudella',
        ':woman:',
        'aikuinen',
        'nainen',
        'naispuolinen',
        'punatukkainen'
    ],
    '👩{{skin_tone}}‍🦱': [
        'Nainen: kihara Hiukset',
        ':woman_curly_hair:',
        'Nainen Curly Hair',
        ':woman:',
        'aikuinen',
        'kiharatukkainen',
        'nainen',
        'naispuolinen'
    ],
    '👩{{skin_tone}}‍🦳': [
        'Nainen: Valkoinen Hiukset',
        ':woman_white_hair:',
        'Nainen Harmaa Hiukset',
        ':woman:',
        'aikuinen',
        'nainen',
        'naispuolinen',
        'valkotukkainen'
    ],
    '👩{{skin_tone}}‍🦲': [
        'Nainen: Kalju',
        ':woman_bald:',
        'Nainen Ei Hiuksia',
        ':woman:',
        'aikuinen',
        'kalju',
        'nainen',
        'naispuolinen'
    ],
    '👱{{skin_tone}}‍♀️': [
        'Nainen: Blond Hair',
        ':woman_blond_hair:',
        'Nainen Blondi Hiukset',
        ':woman:',
        'blondi',
        'hiukset',
        'nainen',
        'vaalea',
        'vaaleahiuksinen nainen',
        'vaaleatukkainen nainen'
    ],
    '👴{{skin_tone}}': [
        'Vanhempi Mies',
        ':older_man:',
        ':older:',
        'Iäkkäät Mies',
        'Grandpa',
        'Vanha Mies',
        ':man:',
        'mies',
        'vanha'
    ],
    '👵{{skin_tone}}': [
        'Vanhempi Nainen',
        ':older_woman:',
        ':older:',
        'Iäkkäät Nainen',
        'Isoäiti',
        'Nanna',
        'Vanha Lady',
        'Vanha Nainen',
        ':woman:',
        'mummi',
        'mummo',
        'nainen',
        'vanha'
    ],
    '🧓{{skin_tone}}': [
        'Vanhempi Henkilö',
        ':older_person:',
        ':older:',
        'Sukupuolen Neutraali Vanhemmat Aikuiset',
        ':person:',
        'ikäihminen',
        'seniori',
        'sukupuolineutraali',
        'vanha',
        'vanhus'
    ],
    '👼{{skin_tone}}': [
        'Vauvan Enkeli',
        ':baby_angel:',
        'Enkeli',
        'Cherub',
        'Cupid',
        'Putto',
        'fantasia',
        'naama',
        'satu',
        'vauva',
        'vauvaenkeli'
    ],
    '🎅{{skin_tone}}': [
        'Joulupukki',
        ':santa_claus:',
        'Saint Nicholas',
        'Sinterklaas',
        'Father Christmas',
        ':man:',
        'fantasia',
        'joulu',
        'juhla',
        'satu'
    ],
    '🤶{{skin_tone}}': [
        'Joulupukin muori',
        ':mrs_claus:',
        'Mother Christmas',
        ':woman:',
        'joulu',
        'muori'
    ],
    '🧑{{skin_tone}}‍🎄': [
        'Tonttu',
        ':mx_clause:',
        'Henkilö Joulu',
        ':person:',
        'joulu',
        'joulupukki',
        'joulutonttu',
        'xmas'
    ],
    '🤴{{skin_tone}}': [
        'Prinssi',
        ':price:',
        ':man:',
        'fantasia',
        'kruunu',
        'kuninkaallinen',
        'satuprinssi'
    ],
    '👸{{skin_tone}}': [
        'Prinsessa',
        ':pricess:',
        'Blondi Tyttö',
        'Tyttö Crown',
        'Tyttö Tiaran Kanssa',
        ':woman:',
        'fantasia',
        'kruunu',
        'kuninkaallinen',
        'satuprinsessa'
    ],
    '🫅{{skin_tone}}': [
        'Henkilö jolla on kruunu',
        ':person_with_crown:',
        ':person:',
        'aatelinen',
        'kruunupäinen',
        'kuningas',
        'kuningatar',
        'kuninkaallinen',
        'monarkki',
        'ruhtinaallinen'
    ],
    '👳{{skin_tone}}‍♂️': [
        'Mies Käyttää Turbania',
        ':man_wearing_turban:',
        ':wearing_turban:',
        'Arabialainen',
        'Muslimi',
        'Sikh',
        'Turbaani',
        ':man:',
        'mies'
    ],
    '👳{{skin_tone}}‍♀️': [
        'Nainen Käyttää Turbania',
        ':woman_wearing_turban:',
        ':wearing_turban:',
        'Arabialainen',
        'Muslimi',
        'Sikh',
        'Turbaani',
        ':woman:',
        'nainen'
    ],
    '👳{{skin_tone}}': [
        'Henkilö Käyttää Turbania',
        ':person_wearing_turban:',
        ':wearing_turban:',
        'Arabialainen',
        'Muslimi',
        'Sikh',
        'Turbaani',
        ':person:',
        'henkilö'
    ],
    '👲{{skin_tone}}': [
        'Henkilö Skullcapin Kanssa',
        ':person_with_skullcap:',
        'Aasialainen Mies',
        'Mies Kiinalaisen Suojan Kanssa',
        'Man with Gua Pi Mao',
        ':person:',
        'gua pi mao',
        'hattu',
        'mies',
        'mies ja kiinalainen hattu'
    ],
    '🧕{{skin_tone}}': [
        'Naiset, joilla on huivi',
        ':woman_with_headscarf:',
        'Hijab',
        'Henkilö jolla on huivi',
        ':woman:',
        'huivipäinen nainen',
        'khimār',
        'mantilja',
        'pääliina',
        'silkkihuivi',
        'tichel'
    ],
    '🤵{{skin_tone}}‍♀️': [
        'Nainen Tuxedossa',
        ':woman_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Nainen Puvussa',
        'Häät',
        ':woman:',
        'nainen',
        'smokki',
        'smokkipukuinen nainen'
    ],
    '🤵{{skin_tone}}‍♂️': [
        'Tuxedon mies',
        ':man_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Mies Maassa',
        'Häät',
        ':man:',
        'mies',
        'smokki',
        'smokkipukuinen mies'
    ],
    '🤵{{skin_tone}}': [
        'Tuxedossa oleva henkilö',
        ':person_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Henkilö Puku',
        'Häät',
        ':person:',
        'henkilö',
        'smokki',
        'smokkipukuinen henkilö'
    ],
    '👰{{skin_tone}}‍♂️': [
        'Miehen kanssa Veilissä',
        ':man_with_veil:',
        ':veil:',
        'Häät',
        'Sulhanen',
        'Avioliitto',
        ':man:',
        'huntu',
        'mies',
        'mies ja huntu'
    ],
    '👰{{skin_tone}}‍♀️': [
        'Nainen kanssa Veilin',
        ':woman_with_veil:',
        ':veil:',
        'Häät',
        'Morsian',
        'Morsian Veilin kanssa',
        'Avioliitto',
        ':woman:',
        'huntu',
        'nainen',
        'nainen ja huntu'
    ],
    '👰{{skin_tone}}': [
        'Henkilö Veilin Kanssa',
        ':person_with_veil:',
        ':veil:',
        'Häät',
        'Avioliitto',
        ':person:',
        'huntu',
        'huntupäinen henkilö'
    ],
    '👨{{skin_tone}}‍🍼': [
        'Ihmisen Ruokinta Vauva',
        ':man_feeding_baby:',
        ':feeding_baby:',
        ':man:',
        'imettävä',
        'isä',
        'mies',
        'syöttävä',
        'vastasyntynyt',
        'vauva'
    ],
    '👩{{skin_tone}}‍🍼': [
        'Naisen Ruokinta Vauva',
        ':woman_feeding_baby:',
        ':feeding_baby:',
        ':woman:',
        'äiti',
        'imettävä',
        'nainen',
        'syöttävä',
        'vauva'
    ],
    '🧑{{skin_tone}}‍🍼': [
        'Henkilön Ruokinta Vauva',
        ':person_feeding_baby:',
        ':feeding_baby:',
        ':person:',
        'henkilö',
        'imettävä',
        'imetys',
        'isä',
        'syöttävä',
        'vanhempi',
        'vastasyntynyt',
        'vauva',
        'vauvaa imettävä henkilö'
    ],
    '🥷{{skin_tone}}': [
        'Ninja',
        ':ninja:',
        'piilossa',
        'sotilas',
        'soturi',
        'taistelija',
        'väijyy'
    ],
    '🫃{{skin_tone}}': [
        'Raskaana Oleva Mies',
        ':pregnant_man:',
        ':pregnant:',
        'Raskaus',
        ':man:',
        'maha',
        'masu',
        'paisunut',
        'täynnä',
        'täysi',
        'turvonnut'
    ],
    '🤰{{skin_tone}}': [
        'Raskaana Oleva Nainen',
        ':pregnant_woman:',
        ':pregnant:',
        'Raskaus',
        ':woman:',
        'maha',
        'masu',
        'nainen',
        'paisunut',
        'raskaana',
        'täynnä',
        'täysi',
        'turvonnut'
    ],
    '🫄{{skin_tone}}': [
        'Raskaana Oleva Henkilö',
        ':pregnant_person:',
        ':pregnant:',
        'Raskaus',
        ':person:',
        'maha',
        'masu',
        'paisunut',
        'täynnä',
        'täysi',
        'turvonnut'
    ],
    '🤱{{skin_tone}}': [
        'Imetys',
        ':breast-feeding:',
        ':breast_feeding:',
        'Breastfeeding',
        'äiti',
        'imettää',
        'rintamaito',
        'ruokkia',
        'syöttää',
        'vauva'
    ],
    '🦸{{skin_tone}}‍♂️': [
        'Man Supersankari',
        ':man_superhero:',
        ':superhero:',
        ':man:',
        'hyvä',
        'hyvis',
        'miessupersankari',
        'sankari',
        'supervoimat'
    ],
    '🦸{{skin_tone}}‍♀️': [
        'Nainen Supersankari',
        ':woman_superhero:',
        ':superhero:',
        ':woman:',
        'hyvä',
        'hyvis',
        'naissupersankari',
        'sankari',
        'sankaritar',
        'supervoimat'
    ],
    '🦸{{skin_tone}}': [
        'Henkilö Supersankari',
        ':person_superhero:',
        ':superhero:',
        ':person:',
        'batman',
        'hyvä',
        'hyvis',
        'sankari',
        'sankaritar',
        'supermies',
        'supervoimat'
    ],
    '🦹{{skin_tone}}‍♂️': [
        'Mies Supervillain',
        ':man_supervillain:',
        ':supervillain:',
        ':man:',
        'kelmi',
        'konna',
        'miessuperpahis',
        'paha',
        'rikollinen',
        'roisto',
        'supervoimat'
    ],
    '🦹{{skin_tone}}‍♀️': [
        'Nainen Supervillain',
        ':woman_supervillain:',
        ':supervillain:',
        ':woman:',
        'kelmi',
        'konna',
        'naissuperpahis',
        'paha',
        'rikollinen',
        'roisto',
        'supervoimat'
    ],
    '🦹{{skin_tone}}': [
        'Henkilö Supervillain',
        ':person_supervillain:',
        ':supervillain:',
        ':person:',
        'kelmi',
        'konna',
        'paha',
        'rikollinen',
        'roisto',
        'superpahis',
        'supervoimat'
    ],
    '🧙{{skin_tone}}‍♂️': [
        'Miehen Mage',
        ':man_mage:',
        ':mage:',
        'Sorcerer',
        'Velho',
        ':man:',
        'maagi',
        'miesvelho',
        'noita',
        'sauva',
        'taikasauva',
        'taikavoima',
        'taikuri',
        'tietäjä'
    ],
    '🧙{{skin_tone}}‍♀️': [
        'Nainen Mage',
        ':woman_mage:',
        ':mage:',
        'Noita',
        'Surullisuus',
        'Velho',
        ':woman:',
        'maagi',
        'naisvelho',
        'sauva',
        'taikasauva',
        'taikavoima',
        'taikuri',
        'tietäjä'
    ],
    '🧙{{skin_tone}}': [
        'Henkilö Mage',
        ':person_mage:',
        ':mage:',
        'Velho',
        ':person:',
        'fantasia',
        'loitsu',
        'maagi',
        'noita',
        'roolileikki',
        'sauva',
        'taikasanat',
        'taikasauva',
        'taikavoima',
        'taikuri',
        'taikuus',
        'tietäjä'
    ],
    '🧚{{skin_tone}}‍♂️': [
        'Mies Fairy',
        ':man_fairy:',
        ':fairy:',
        ':man:',
        'hyönteismäinen',
        'mieskeiju',
        'Oberon',
        'Puck',
        'siivet'
    ],
    '🧚{{skin_tone}}‍♀️': [
        'Nainen Fairy',
        ':woman_fairy:',
        ':fairy:',
        ':woman:',
        'ilmatar',
        'keijukainen',
        'keijukuningatar',
        'luonnotar',
        'metsänneito',
        'naiskeiju',
        'Titania'
    ],
    '🧚{{skin_tone}}': [
        'Henkilö Fairy',
        ':person_fairy:',
        ':fairy:',
        ':person:',
        'fantasia',
        'hyönteismäinen',
        'keijukainen',
        'luonnotar',
        'menninkäinen',
        'myytti',
        'satu',
        'siivet',
        'tarina',
        'taru'
    ],
    '🧛{{skin_tone}}‍♂️': [
        'Man Vampyyri',
        ':man_vampire:',
        ':vampire:',
        'Dracula',
        ':man:',
        'elävä kuollut',
        'hampaat',
        'miesvampyyri',
        'torahammas',
        'verenhimo',
        'verenimijä'
    ],
    '🧛{{skin_tone}}‍♀️': [
        'Nainen Vampyyri',
        ':woman_vampire:',
        ':vampire:',
        ':woman:',
        'elävä kuollut',
        'hampaat',
        'naisvampyyri',
        'torahammas',
        'verenhimo',
        'verenimijä'
    ],
    '🧛{{skin_tone}}': [
        'Henkilö Vampyyri',
        ':person_vampire:',
        ':vampire:',
        ':person:',
        'Dracula',
        'elävä kuollut',
        'halloween',
        'hampaat',
        'naamiaisasu',
        'pelottava',
        'torahammas',
        'verenhimo',
        'verenimijä',
        'veri',
        'yliluonnollinen'
    ],
    '🧜{{skin_tone}}‍♂️': [
        'Merenmies',
        ':merman:',
        'Merboy',
        ':man:',
        'Ahti',
        'kalanpyrstö',
        'merenhaltija',
        'merenväki',
        'Triton',
        'vedenhaltija',
        'vetehinen'
    ],
    '🧜{{skin_tone}}‍♀️': [
        'Merenneito',
        ':mermaid:',
        'Mergirl',
        ':woman:',
        'kalanpyrstö',
        'merenväki',
        'pyrstö',
        'seireeni',
        'vedenväki'
    ],
    '🧜{{skin_tone}}': [
        'Merenväki',
        ':merperson:',
        ':person:',
        'Ahti',
        'kalanpyrstö',
        'merenhaltija',
        'pyrstö',
        'vedenhaltija',
        'vetehinen'
    ],
    '🧝{{skin_tone}}‍♂️': [
        'Miehen Elf',
        ':man_elf:',
        ':elf:',
        ':man:',
        'alf',
        'haltia',
        'keiju',
        'Legolas',
        'mieshaltia',
        'suippokorva'
    ],
    '🧝{{skin_tone}}‍♀️': [
        'Nainen Härkä',
        ':woman_elf:',
        ':elf:',
        ':woman:',
        'alf',
        'Galadriel',
        'haltia',
        'haltiatar',
        'keiju',
        'suippokorva'
    ],
    '🧝{{skin_tone}}': [
        'Henkilö Elf',
        ':person_elf:',
        ':elf:',
        ':person:',
        'fantasia',
        'haltia',
        'haltija',
        'kansanperinne',
        'keiju',
        'keijukainen',
        'mystinen',
        'myyttinen',
        'suippokorva'
    ],
    '🧞‍♂️': [
        'Mieshenki',
        ':man_genie:',
        ':genie:',
        ':man:',
        'genius',
        'henki',
        'jinni',
        'lamppu'
    ],
    '🧞‍♀️': [
        'Naishenki',
        ':woman_genie:',
        ':genie:',
        ':woman:',
        'henki',
        'juno',
        'lamppu'
    ],
    '🧞': [
        'Henkilö Genie',
        ':person_genie:',
        ':genie:',
        ':person:',
        'fantasia',
        'genius',
        'hiero lamppua',
        'jinni',
        'juno',
        'lamppu',
        'lampunhenki',
        'mystinen',
        'myyttinen',
        'toive'
    ],
    '🕵{{skin_tone}}‍♂️': [
        'Miesetsivä',
        ':man_detective:',
        ':detective:',
        'Yksityinen Silmä',
        'Sleuth',
        'Vakooja',
        'Man Sleuth',
        'Sleuto tai vakooja',
        '007',
        'Tarkastaja',
        ':man:',
        'etsivä',
        'mies',
        'salapoliisi'
    ],
    '🕵{{skin_tone}}‍♀️': [
        'Nainen Havaitseva',
        ':woman_detective:',
        ':detective:',
        'Yksityinen Silmä',
        'Sleuth',
        'Vakooja',
        'Naisen SleuthName',
        'Sleuto tai vakooja',
        '007',
        'Tarkastaja',
        ':woman:',
        'etsivä',
        'nainen',
        'salapoliisi'
    ],
    '🕵{{skin_tone}}': [
        'Henkilö Havaitseva',
        ':person_detective:',
        ':detective:',
        'Yksityinen Silmä',
        'Sleuth',
        'Vakooja',
        'Henkilö Sleuth',
        'Sleuto tai vakooja',
        '007',
        'Tarkastaja',
        ':person:',
        'salapoliisi'
    ],
    '💂{{skin_tone}}‍♂️': [
        'Mies: Vartija',
        ':man_guard:',
        ':guard:',
        'Brittiläinen Guardsman',
        'Jalkojen Suojaus',
        ':man:',
        'mies',
        'vartija'
    ],
    '💂{{skin_tone}}‍♀️': [
        'Nainen: Guard',
        ':woman_guard:',
        ':guard:',
        'Brittiläinen Guardsman',
        'Jalkojen Suojaus',
        ':woman:',
        'nainen',
        'vartija'
    ],
    '💂{{skin_tone}}': [
        'Henkilö: Vartija',
        ':person_guard:',
        ':guard:',
        'Brittiläinen Guardsman',
        'Jalkojen Suojaus',
        ':person:',
        'vartija'
    ],
    '👮{{skin_tone}}‍♂️': [
        'Poliisin Päällikkö',
        ':man_police_officer:',
        ':police_officer:',
        'Cop',
        'Poliisi',
        ':man:',
        'etsivä',
        'konstaapeli',
        'kyttä',
        'laki',
        'mies'
    ],
    '👮{{skin_tone}}‍♀️': [
        'Naisen Poliisin Toimittaja',
        ':woman_police_officer:',
        ':police_officer:',
        'Cop',
        'Poliisi',
        ':woman:',
        'etsivä',
        'konstaapeli',
        'kyttä',
        'laki',
        'nainen'
    ],
    '👮{{skin_tone}}': [
        'Poliisin Päällikkö',
        ':person_police_officer:',
        ':police_officer:',
        'Cop',
        'Poliisi',
        ':person:',
        'etsivä',
        'konstaapeli',
        'kyttä',
        'laki'
    ],
    '👨{{skin_tone}}‍🚒': [
        'Mies Palomiehen',
        ':man_firefighter:',
        ':firefighter:',
        ':man:',
        'mies',
        'palomies',
        'tulipalo',
        'tulitaistelija'
    ],
    '👩{{skin_tone}}‍🚒': [
        'Nainen Palomiehen',
        ':woman_firefighter:',
        ':firefighter:',
        ':woman:',
        'nainen',
        'palonainen',
        'tulipalo',
        'tulitaistelija'
    ],
    '🧑{{skin_tone}}‍🚒': [
        'Henkilö Palomiehen',
        ':person_firefighter:',
        ':firefighter:',
        ':person:',
        'paloauto',
        'pelastaja'
    ],
    '👨{{skin_tone}}‍✈️': [
        'Miehen Pilotti',
        ':man_pilot:',
        ':pilot:',
        ':man:',
        'lentäjä',
        'lentokone',
        'mies',
        'miespilotti',
        'pilotti'
    ],
    '👩{{skin_tone}}‍✈️': [
        'Nainen Pilot',
        ':woman_pilot:',
        ':pilot:',
        ':woman:',
        'lentäjä',
        'lentokone',
        'nainen',
        'naispilotti',
        'pilotti'
    ],
    '🧑{{skin_tone}}‍✈️': [
        'Henkilö Pilot',
        ':person_pilot:',
        ':pilot:',
        ':person:',
        'lentäjä',
        'lentokone',
        'pilotti'
    ],
    '👨{{skin_tone}}‍💻': [
        'IT-mies',
        ':man_technologist:',
        ':technologist:',
        'Man Technologist',
        ':man:',
        'IT',
        'koodaus',
        'mies',
        'tietokone'
    ],
    '👩{{skin_tone}}‍💻': [
        'Naisen Teknologia',
        ':woman_technologist:',
        ':technologist:',
        ':woman:',
        'IT',
        'IT-nainen',
        'koodaus',
        'nainen',
        'tietokone'
    ],
    '🧑{{skin_tone}}‍💻': [
        'Henkilön Teknologia',
        ':person_technologist:',
        ':technologist:',
        ':person:',
        'IT-työntekijä',
        'kehittäjä',
        'keksijä',
        'koodari',
        'ohjelmisto'
    ],
    '👨{{skin_tone}}‍🎤': [
        'Miehen Laulaja',
        ':man_singer:',
        ':singer:',
        'Bowie',
        'Aladdin Sane',
        ':man:',
        'karaoke',
        'laulaja',
        'mies',
        'mieslaulaja',
        'mikki'
    ],
    '👩{{skin_tone}}‍🎤': [
        'Nainen Laulaja',
        ':woman_singer:',
        ':singer:',
        ':woman:',
        'karaoke',
        'laulaja',
        'mikki',
        'nainen',
        'naislaulaja'
    ],
    '🧑{{skin_tone}}‍🎤': [
        'Henkilö Laulaja',
        ':person_singer:',
        ':singer:',
        ':person:',
        'karaoke',
        'laulaja',
        'mikki'
    ],
    '👨{{skin_tone}}‍🎨': [
        'Man Artisti',
        ':man_artist:',
        ':artist:',
        ':man:',
        'maalari',
        'mies',
        'miesartisti',
        'miestaiteilija',
        'taide',
        'taiteilija'
    ],
    '👩{{skin_tone}}‍🎨': [
        'Nainen Esittäjä',
        ':woman_artist:',
        ':artist:',
        ':woman:',
        'kuvataiteilija',
        'maalari',
        'nainen',
        'naisartisti',
        'naistaiteilija',
        'taide',
        'taiteilija'
    ],
    '🧑{{skin_tone}}‍🎨': [
        'Henkilön Esittäjä',
        ':person_artist:',
        ':artist:',
        ':person:',
        'artisti',
        'paletti',
        'taiteilija'
    ],
    '👷{{skin_tone}}‍♂️': [
        'Rakennusmies',
        ':man_contruction_worker:',
        ':contruction_worker:',
        ':man:',
        'mies',
        'rakennustyöläinen',
        'raksa'
    ],
    '👷{{skin_tone}}‍♀️': [
        'Naisen Rakennustyöntekijä',
        ':woman_contruction_worker:',
        ':contruction_worker:',
        ':woman:',
        'kypärä',
        'nainen',
        'rakennus',
        'rakennustyöläinen',
        'raksa'
    ],
    '👷{{skin_tone}}': [
        'Henkilö Rakennustyöntekijä',
        ':person_contruction_worker:',
        ':contruction_worker:',
        ':person:',
        'hattu',
        'rakennus',
        'työmies'
    ],
    '👨{{skin_tone}}‍🚀': [
        'Mies Astronaut',
        ':man_astronaut:',
        ':astronaut:',
        'Man Cosmonaut',
        ':man:',
        'astronautti',
        'avaruus',
        'mies',
        'miesastronautti'
    ],
    '👩{{skin_tone}}‍🚀': [
        'Nainen Astronaut',
        ':woman_astronaut:',
        ':astronaut:',
        'Nainen Cosmonaut',
        ':woman:',
        'astronautti',
        'avaruus',
        'nainen',
        'naisastronautti'
    ],
    '🧑{{skin_tone}}‍🚀': [
        'Henkilö Astronaut',
        ':person_astronaut:',
        ':astronaut:',
        'Henkilö Cosmonaut',
        ':person:',
        'astronautti',
        'raketti'
    ],
    '👨{{skin_tone}}‍🔬': [
        'Miehen Tutkija',
        ':man_scientist:',
        ':scientist:',
        ':man:',
        'biologi',
        'matemaatikko',
        'mies',
        'miestutkija',
        'tiede',
        'tutkija'
    ],
    '👩{{skin_tone}}‍🔬': [
        'Naisen Tutkija',
        ':woman_scientist:',
        ':scientist:',
        ':woman:',
        'nainen',
        'naistutkija',
        'tiede',
        'tutkija'
    ],
    '🧑{{skin_tone}}‍🔬': [
        'Henkilö Tutkija',
        ':person_scientist:',
        ':scientist:',
        ':person:',
        'biologi',
        'insinööri',
        'kemisti',
        'lääkäri',
        'tiede',
        'tutkija'
    ],
    '👨{{skin_tone}}‍💼': [
        'Miestoimistotyöntekijä',
        ':man_office_worker:',
        ':office_worker:',
        'Toimitusjohtaja',
        'Liikemies',
        ':man:',
        'mies',
        'pomo',
        'toimisto',
        'työntekijä',
        'valkokaulus'
    ],
    '👩{{skin_tone}}‍💼': [
        'Naisen Toimistotyöntekijä',
        ':woman_office_worker:',
        ':office_worker:',
        'Yrittäjä',
        'Toimitusjohtaja',
        ':woman:',
        'nainen',
        'naistoimistotyöntekijä',
        'toimisto',
        'työntekijä',
        'valkokaulus'
    ],
    '🧑{{skin_tone}}‍💼': [
        'Henkilön Toimistotyöntekijä',
        ':person_office_worker:',
        ':office_worker:',
        'Liiketoiminta',
        'Toimitusjohtaja',
        ':person:',
        'arkkitehti',
        'toimisto',
        'toimistotyöntekijä',
        'valkokaulus',
        'yritys'
    ],
    '👨{{skin_tone}}‍🏭': [
        'Miestehdastyöntekijä',
        ':man_factory_worker:',
        ':factory_worker:',
        ':man:',
        'hitsaaja',
        'mies',
        'tehdas',
        'työntekijä'
    ],
    '👩{{skin_tone}}‍🏭': [
        'Naisen Tehdastyöntekijä',
        ':woman_factory_worker:',
        ':factory_worker:',
        ':woman:',
        'hitsaaja',
        'nainen',
        'naistehdastyöntekijä',
        'tehdas',
        'työntekijä'
    ],
    '🧑{{skin_tone}}‍🏭': [
        'Henkilö Tehtaantyöntekijä',
        ':person_factory_worker:',
        ':factory_worker:',
        ':person:',
        'kokoaminen',
        'tehdas',
        'tehdastyöntekijä',
        'teollisuus',
        'työntekijä'
    ],
    '👨{{skin_tone}}‍🔧': [
        'Man Mekaniikka',
        ':man_mechanic:',
        ':mechanic:',
        ':man:',
        'jakoavain',
        'mekaanikko',
        'mies',
        'miesmekaanikko',
        'työkalu'
    ],
    '👩{{skin_tone}}‍🔧': [
        'Nainen Mekaaninen',
        ':woman_mechanic:',
        ':mechanic:',
        ':woman:',
        'jakoavain',
        'mekaanikko',
        'nainen',
        'naismekaanikko',
        'työkalu'
    ],
    '🧑{{skin_tone}}‍🔧': [
        'Henkilö Mekaaninen',
        ':person_mechanic:',
        ':mechanic:',
        ':person:',
        'mekaanikko',
        'putkiasentaja',
        'sähköasentaja',
        'työkalu'
    ],
    '👨{{skin_tone}}‍🍳': [
        'Mies Cook',
        ':man_cook:',
        ':cook:',
        'Miehen Kokki',
        ':man:',
        'kokki',
        'mies',
        'mieskokki',
        'paistinpannu',
        'ruoka'
    ],
    '👩{{skin_tone}}‍🍳': [
        'Nainen Kypsä',
        ':woman_cook:',
        ':cook:',
        'Nainen Kokki',
        'Naisen Kokki',
        ':woman:',
        'kokki',
        'nainen',
        'naiskokki',
        'paistinpannu',
        'ruoka'
    ],
    '🧑{{skin_tone}}‍🍳': [
        'Henkilö Cook',
        ':person_cook:',
        ':cook:',
        'Henkilön Kokki',
        ':person:',
        'keittiömestari',
        'kokki'
    ],
    '👨{{skin_tone}}‍🌾': [
        'Mies Viljelijä',
        ':man_farmer:',
        ':farmer:',
        ':man:',
        'maanviljelijä',
        'mies',
        'miesmaanviljelijä',
        'puutarhuri',
        'sato'
    ],
    '👩{{skin_tone}}‍🌾': [
        'Nainen Maanviljelijä',
        ':woman_farmer:',
        ':farmer:',
        ':woman:',
        'maanviljelijä',
        'nainen',
        'naismaanviljelijä',
        'puutarhuri',
        'sato'
    ],
    '🧑{{skin_tone}}‍🌾': [
        'Henkilö Maanviljelijä',
        ':person_farmer:',
        ':farmer:',
        ':person:',
        'farmari',
        'maanviljelijä',
        'puutarhuri'
    ],
    '👨{{skin_tone}}‍⚖️': [
        'Miestuomari',
        ':man_judge:',
        ':judge:',
        ':man:',
        'laki',
        'mies',
        'oikeus',
        'tuomari'
    ],
    '👩{{skin_tone}}‍⚖️': [
        'Naistuomari',
        ':woman_judge:',
        ':judge:',
        ':woman:',
        'laki',
        'nainen',
        'oikeus',
        'tuomari'
    ],
    '🧑{{skin_tone}}‍⚖️': [
        'Tuomari',
        ':person_judge:',
        ':judge:',
        ':person:',
        'vaaka'
    ],
    '👨{{skin_tone}}‍🏫': [
        'Miesopettaja',
        ':man_teacher:',
        ':teacher:',
        ':man:',
        'koulu',
        'mies',
        'ohjaaja',
        'opettaja'
    ],
    '👩{{skin_tone}}‍🏫': [
        'Naisopettaja',
        ':woman_teacher:',
        ':teacher:',
        ':woman:',
        'koulu',
        'nainen',
        'opettaja'
    ],
    '🧑{{skin_tone}}‍🏫': [
        'Opettaja',
        ':person_teacher:',
        ':teacher:',
        ':person:',
        'koulu'
    ],
    '👨{{skin_tone}}‍🎓': [
        'Ihmisen Opiskelija',
        ':man_student:',
        ':student:',
        ':man:',
        'lakki',
        'mies',
        'miesopiskelija',
        'opiskelu',
        'valmistujaiset'
    ],
    '👩{{skin_tone}}‍🎓': [
        'Nainen Opiskelija',
        ':woman_student:',
        ':student:',
        ':woman:',
        'lakki',
        'nainen',
        'naisopiskelija',
        'opiskelija',
        'opiskelu',
        'valmistujaiset',
        'valmistunut'
    ],
    '🧑{{skin_tone}}‍🎓': [
        'Henkilö Opiskelija',
        ':person_student:',
        ':student:',
        ':person:',
        'lakki',
        'opiskelija',
        'opiskelu',
        'valmistujaiset'
    ],
    '👨{{skin_tone}}‍⚕️': [
        'Miehen Terveystyöntekijä',
        ':man_health_worker:',
        ':health_worker:',
        'Miehen Lääkäri',
        'Mies Sairaanhoitaja',
        ':man:',
        'lääkäri',
        'mies',
        'mieshoitotyöntekijä',
        'sairaanhoitaja',
        'terapeutti',
        'terveydenhuolto'
    ],
    '👩{{skin_tone}}‍⚕️': [
        'Nainen Terveydenhuollon Työntekijä',
        ':woman_health_worker:',
        ':health_worker:',
        'Naisen Lääkäri',
        'Naisen Sairaanhoitaja',
        ':woman:',
        'lääkäri',
        'nainen',
        'naishoitotyöntekijä',
        'sairaanhoitaja',
        'terapeutti',
        'terveydenhuollon naisammattilainen',
        'terveydenhuolto'
    ],
    '🧑{{skin_tone}}‍⚕️': [
        'Hoitotyöntekijä',
        ':person_health_worker:',
        ':health_worker:',
        'Person Doctor',
        'Person Nurse',
        ':person:',
        'lääkäri',
        'sairaanhoitaja',
        'terapeutti',
        'terveydenhoito'
    ],
    '🤷{{skin_tone}}‍♂️': [
        'Mies Kuivuminen',
        ':man_shrugging:',
        ':shrugging:',
        'idk mies',
        'dunno',
        ':man:',
        'ehkä',
        'ei välitä',
        'en tiedä',
        'epäilys',
        'epävarmuus',
        'ihan sama',
        'kohauttaa olkapäitään',
        'niin kai',
        'olankohautus',
        'tietämättömyys',
        'välinpitämättömyys'
    ],
    '🤷{{skin_tone}}‍♀️': [
        'Nainen Kuivuminen',
        ':woman_shrugging:',
        ':shrugging:',
        'idk nainen',
        'dunno',
        ':woman:',
        'ehkä',
        'ei välitä',
        'en tiedä',
        'epäilys',
        'epävarmuus',
        'ihan sama',
        'kohauttaa olkapäitään',
        'niin kai',
        'olankohautus',
        'tietämättömyys',
        'välinpitämättömyys'
    ],
    '🤷{{skin_tone}}': [
        'Henkilö Kuivuminen',
        ':person_shrugging:',
        ':shrugging:',
        'idk henkilö',
        'dunno',
        ':person:',
        'ehkä',
        'ei välitä',
        'en tiedä',
        'epäilys',
        'epävarmuus',
        'ihan sama',
        'kohauttaa olkapäitään',
        'niin kai',
        'olankohautus',
        'tietämättömyys',
        'välinpitämättömyys'
    ],
    '🤦{{skin_tone}}‍♂️': [
        'Ihmisen Kasvopalmulointi',
        ':man_facepalming:',
        ':facepalming:',
        ':man:',
        'epäusko',
        'käsi',
        'kasvonsa kädellä peittävä mies',
        'kasvot',
        'mies',
        'pettymys',
        'smh'
    ],
    '🤦{{skin_tone}}‍♀️': [
        'Nainen Facepalming',
        ':woman_facepalming:',
        ':facepalming:',
        ':woman:',
        'käsi',
        'kasvonsa kädellä peittävä nainen',
        'kasvot',
        'nainen',
        'pettymys'
    ],
    '🤦{{skin_tone}}': [
        'Henkilö Kasvot',
        ':person_facepalming:',
        ':facepalming:',
        ':person:',
        'ei taas',
        'epätoivo',
        'epäusko',
        'facepalm',
        'ihminen',
        'järkytys',
        'käsi',
        'kasvot',
        'omg',
        'peittää kasvot kädellä',
        'peittää kasvot kämmenellä',
        'pettymys',
        'turhautuneisuus',
        'voi ei'
    ],
    '🙇{{skin_tone}}‍♂️': [
        'Syvään kumartava mies',
        ':man_bowing:',
        ':bowing:',
        ':man:',
        'anteeksipyyntö',
        'ele',
        'kumarrus',
        'mies'
    ],
    '🙇{{skin_tone}}‍♀️': [
        'Syvään kumartava nainen',
        ':woman_bowing:',
        ':bowing:',
        ':woman:',
        'anteeksipyyntö',
        'ele',
        'kumarrus',
        'nainen',
        'pahoillaan'
    ],
    '🙇{{skin_tone}}': [
        'Henkilö Soutaminen',
        ':person_bowing:',
        ':bowing:',
        ':person:',
        'anteeksi',
        'anteeksipyyntö',
        'ele',
        'kumarrus',
        'kumartava henkilö'
    ],
    '🧏{{skin_tone}}‍♂️': [
        'Kuuro mies',
        ':deaf_man:',
        ':deaf:',
        ':man:',
        'kuuro',
        'mies'
    ],
    '🧏{{skin_tone}}‍♀️': [
        'Kuuro nainen',
        ':deaf_woman:',
        ':deaf:',
        ':woman:',
        'kuuro',
        'nainen'
    ],
    '🧏{{skin_tone}}': [
        'Deaf Henkilö',
        ':deaf_person:',
        ':deaf:',
        ':person:',
        'esteettömyys',
        'korva',
        'kuulo',
        'kuuro'
    ],
    '🙋{{skin_tone}}‍♂️': [
        'Viittaava mies',
        ':man_raising_hand:',
        'Happy Man Raising One Hand',
        ':raising_hand:',
        ':man:',
        'ele',
        'käsi',
        'mies',
        'viittaus'
    ],
    '🙋{{skin_tone}}‍♀️': [
        'Nainen Nousu Käsi',
        ':woman_raising_hand:',
        'Onnellinen Nainen Nousu Yksi Käsi',
        ':raising_hand:',
        ':woman:',
        'käsi',
        'nainen',
        'viittaava nainen',
        'viittaus'
    ],
    '🙋{{skin_tone}}': [
        'Henkilö Käden Nousu',
        ':person_raising_hand:',
        'Iloinen Henkilö Yhdelle Kädelle',
        ':raising_hand:',
        ':person:',
        'ele',
        'iloinen',
        'iloinen henkilö viittaa',
        'käsi',
        'nostettu',
        'viittaa'
    ],
    '💁{{skin_tone}}‍♂️': [
        'Miehen Tippaus Käsi',
        ':man_tipping_hand:',
        'Information Desk Man',
        ':tipping_hand:',
        ':man:',
        'kämmentä ylöspäin näyttävä mies',
        'käsi',
        'mies',
        'nenäkäs'
    ],
    '💁{{skin_tone}}‍♀️': [
        'Naisen Tippaus Käsi',
        ':woman_tipping_hand:',
        'Information Desk Nainen',
        ':tipping_hand:',
        ':woman:',
        'kämmentä ylöspäin näyttävä nainen',
        'käsi',
        'nainen',
        'nenäkäs'
    ],
    '💁{{skin_tone}}': [
        'Henkilö Tippaus Käsi',
        ':person_tipping_hand:',
        'Tietopisteen Henkilö',
        ':tipping_hand:',
        ':person:',
        'apu',
        'info',
        'kämmentä ylöspäin näyttävä henkilö',
        'käsi',
        'nenäkäs'
    ],
    '🙆{{skin_tone}}‍♂️': [
        'Ok-merkkiä näyttävä mies',
        ':man_gesturing_ok:',
        ':gesturing_ok:',
        ':man:',
        'ele',
        'kyllä',
        'mies',
        'ok'
    ],
    '🙆{{skin_tone}}‍♀️': [
        'Nainen Eletään OK',
        ':woman_gesturing_ok:',
        ':gesturing_ok:',
        ':woman:',
        'ele',
        'kyllä',
        'nainen',
        'ok',
        'ok-merkkiä näyttävä nainen'
    ],
    '🙆{{skin_tone}}': [
        'Henkilö Eleet OK',
        ':person_gesturing_ok:',
        ':gesturing_ok:',
        ':person:',
        'ele',
        'harjoittelu',
        'käsi',
        'nainen',
        'ok',
        'ok-ele'
    ],
    '🙅{{skin_tone}}‍♂️': [
        'Miehen Ele Ei',
        ':man_gesturing_no:',
        ':gesturing_no:',
        ':man:',
        'ei',
        'ei käy -merkkiä näyttävä mies',
        'ele',
        'kielletty',
        'mies'
    ],
    '🙅{{skin_tone}}‍♀️': [
        'Naisen Eleen Ei',
        ':woman_gesturing_no:',
        ':gesturing_no:',
        ':woman:',
        'ei',
        'ei käy -merkkiä näyttävä nainen',
        'ele',
        'kielletty',
        'nainen'
    ],
    '🙅{{skin_tone}}': [
        'Henkilö Eleen Nro',
        ':person_gesturing_no:',
        ':gesturing_no:',
        ':person:',
        'ei',
        'ei-ele',
        'ele',
        'käsi',
        'kielletty'
    ],
    '🙎{{skin_tone}}‍♂️': [
        'Miehen Kiinnitys',
        ':man_pouting:',
        ':pouting:',
        ':man:',
        'ele',
        'harmi',
        'mies',
        'mököttävä mies',
        'mökötys'
    ],
    '🙎{{skin_tone}}‍♀️': [
        'Mököttävä nainen',
        ':woman_pouting:',
        ':pouting:',
        ':woman:',
        'harmi',
        'mökötys',
        'nainen'
    ],
    '🙎{{skin_tone}}': [
        'Henkilö Suunta',
        ':person_pouting:',
        ':pouting:',
        ':person:',
        'ele',
        'mököttävä',
        'mököttävä henkilö'
    ],
    '🙍{{skin_tone}}‍♂️': [
        'Surullinen mies',
        ':man_frowining:',
        ':frowining:',
        ':man:',
        'ele',
        'harmi',
        'mies',
        'suru'
    ],
    '🙍{{skin_tone}}‍♀️': [
        'Nainen Frowning',
        ':woman_frowining:',
        ':frowining:',
        ':woman:',
        'harmi',
        'nainen',
        'suru',
        'surullinen nainen'
    ],
    '🙍{{skin_tone}}': [
        'Henkilö Frowning',
        ':person_frowining:',
        ':frowining:',
        ':person:',
        'ele',
        'surullinen',
        'surullinen henkilö'
    ],
    '🧟‍♂️': [
        'Mieszombi',
        ':man_zombie:',
        ':zombie:',
        ':man:',
        'elävä kuollut',
        'tahdoton',
        'voodoo',
        'zombie'
    ],
    '🧟‍♀️': [
        'Naiszombi',
        ':woman_zombie:',
        ':zombie:',
        ':woman:',
        'elävä kuollut',
        'tahdoton',
        'voodoo',
        'zombie'
    ],
    '🧟': [
        'Henkilö Zombi',
        ':person_zombie:',
        ':zombie:',
        ':person:',
        'elävä kuollut',
        'halloween',
        'kauhu',
        'maailmanloppu',
        'pelottava',
        'tahdoton',
        'voodoo',
        'zombie'
    ],
    '🚶{{skin_tone}}‍♂️': [
        'Miehen Kävely',
        ':man_walking:',
        ':walking:',
        ':man:',
        'kävelevä mies',
        'kävely',
        'mies',
        'patikointi'
    ],
    '🚶{{skin_tone}}‍♀️': [
        'Nainen Kävely',
        ':woman_walking:',
        ':walking:',
        ':woman:',
        'kävelevä nainen',
        'kävely',
        'nainen',
        'patikointi'
    ],
    '🚶{{skin_tone}}': [
        'Henkilö Kävely',
        ':person_walking:',
        ':walking:',
        ':person:',
        'ihminen',
        'kävelijä',
        'kävellä',
        'kävely',
        'patikointi'
    ],
    '🚶{{skin_tone}}‍♂️‍➡️': [
        'Kävelevä mies: kohti oikeaa',
        ':man_walking_facing_right:',
        ':walking:',
        ':man:',
        'kävelevä mies',
        'kävely',
        'kohti',
        'mies',
        'oikeaa',
        'patikointi'
    ],
    '🚶{{skin_tone}}‍♀️‍➡️': [
        'Kävelevä nainen: kohti oikeaa',
        ':woman_walking_facing_right:',
        ':walking:',
        ':woman',
        'kävelevä nainen',
        'kävely',
        'kohti',
        'nainen',
        'oikeaa',
        'patikointi'
    ],
    '🚶{{skin_tone}}‍➡️': [
        'Jalankulkija: kohti oikeaa',
        ':person_walking_facing_right:',
        ':walking:',
        ':person:',
        'ihminen',
        'kävelijä',
        'kävellä',
        'kävely',
        'kohti',
        'oikeaa',
        'patikointi'
    ],
    '🧍{{skin_tone}}‍♂️': [
        'Mies Seisoo',
        ':man_standing:',
        ':standing:',
        ':man:',
        'mies',
        'seisova'
    ],
    '🧍{{skin_tone}}‍♀️': [
        'Nainen Seisoo',
        ':woman_standing:',
        ':standing:',
        ':woman:',
        'nainen',
        'seisova'
    ],
    '🧍{{skin_tone}}': [
        'Henkilö Seisoi',
        ':person_standing:',
        ':standing:',
        ':person:',
        'ihminen',
        'seisoa',
        'seisova'
    ],
    '🧎{{skin_tone}}‍♂️': [
        'Mies Kneeling',
        ':man_kneeling:',
        ':kneeling:',
        ':man:',
        'mies',
        'polvistuva'
    ],
    '🧎{{skin_tone}}‍♀️': [
        'Nainen Kneeling',
        ':woman_kneeling:',
        ':kneeling:',
        ':woman:',
        'nainen',
        'polvistuva'
    ],
    '🧎{{skin_tone}}': [
        'Henkilö Kneelink',
        ':person_kneeling:',
        ':kneeling:',
        ':person:',
        'ihminen',
        'polvi',
        'polvillaan',
        'polvistua',
        'polvistuminen'
    ],
    '🧎{{skin_tone}}‍♂️‍➡️': [
        'Polvistuva mies: kohti oikeaa',
        ':man_kneeling_facing_right:',
        ':kneeling:',
        ':man:',
        'kohti',
        'mies',
        'oikeaa',
        'polvistuva'
    ],
    '🧎{{skin_tone}}‍♀️‍➡️': [
        'Polvistuva nainen: kohti oikeaa',
        ':woman_kneeling_facing_right:',
        ':kneeling:',
        ':woman:',
        'kohti',
        'nainen',
        'oikeaa',
        'polvistuva'
    ],
    '🧎{{skin_tone}}‍➡️': [
        'Polvistuva ihminen: kohti oikeaa',
        ':person_kneeling_facing_right:',
        ':kneeling:',
        ':person:',
        'ihminen',
        'kohti',
        'oikeaa',
        'polvi',
        'polvillaan',
        'polvistua',
        'polvistuminen'
    ],
    '👨{{skin_tone}}‍🦯': [
        'Mies valkoisella ruokalajilla',
        ':man_with_white_cane:',
        ':white_cane:',
        ':man:',
        'esteettömyys',
        'mies',
        'sokea',
        'valkoinen keppi'
    ],
    '👩{{skin_tone}}‍🦯': [
        'Nainen kanssa White Cane',
        ':woman_with_white_cane:',
        ':white_cane:',
        ':woman:',
        'esteettömyys',
        'nainen',
        'nainen ja valkoinen keppi',
        'sokea'
    ],
    '🧑{{skin_tone}}‍🦯': [
        'Henkilö jolla on valkoinen ruokalaji',
        ':person_with_white_cane:',
        ':white_cane:',
        ':person:',
        'esteettömyys',
        'henkilö ja valkoinen keppi',
        'sokea'
    ],
    '👨{{skin_tone}}‍🦯‍➡️': [
        'Mies ja valkoinen keppi: kohti oikeaa',
        ':man_with_white_cane_facing_right:',
        ':white_cane:',
        ':man:',
        'esteettömyys',
        'kohti',
        'mies',
        'oikeaa',
        'sokea',
        'valkoinen keppi'
    ],
    '👩{{skin_tone}}‍🦯‍➡️': [
        'Nainen ja valkoinen keppi: kohti oikeaa',
        ':woman_with_white_cane_facing_right:',
        ':white_cane:',
        ':woman:',
        'esteettömyys',
        'kohti',
        'nainen',
        'nainen ja valkoinen keppi',
        'oikeaa',
        'sokea'
    ],
    '🧑{{skin_tone}}‍🦯‍➡️': [
        'Henkilö ja valkoinen keppi: kohti oikeaa',
        ':person_with_white_cane_facing_right:',
        ':white_cane:',
        ':person:',
        'esteettömyys',
        'henkilö ja valkoinen keppi',
        'kohti',
        'oikeaa',
        'sokea'
    ],
    '👨{{skin_tone}}‍🦼': [
        'Mies moottoroidussa pyörätuolissa',
        ':man_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':man:',
        'esteettömyys',
        'mies',
        'pyörätuoli'
    ],
    '👩{{skin_tone}}‍🦼': [
        'Nainen moottoroidussa pyörätuolissa',
        ':woman_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':woman:',
        'esteettömyys',
        'nainen',
        'pyörätuoli'
    ],
    '🧑{{skin_tone}}‍🦼': [
        'Moottorikäyttöisessä pyörätuolissa oleva henkilö',
        ':person_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':person:',
        'esteettömyys',
        'henkilö moottoroidussa pyörätuolissa',
        'pyörätuoli'
    ],
    '👨{{skin_tone}}‍🦼‍➡️': [
        'Mies moottoroidussa pyörätuolissa: kohti oikeaa',
        ':man_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':man:',
        'esteettömyys',
        'kohti',
        'mies',
        'mies moottoroidussa pyörätuolissa',
        'oikeaa',
        'pyörätuoli'
    ],
    '👩{{skin_tone}}‍🦼‍➡️': [
        'Nainen moottoroidussa pyörätuolissa: kohti oikeaa',
        ':woman_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':woman:',
        'esteettömyys',
        'kohti',
        'nainen',
        'nainen moottoroidussa pyörätuolissa',
        'oikeaa',
        'pyörätuoli'
    ],
    '🧑{{skin_tone}}‍🦼‍➡️': [
        'Henkilö moottoroidussa pyörätuolissa: kohti oikeaa',
        ':person_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':person:',
        'esteettömyys',
        'henkilö moottoroidussa pyörätuolissa',
        'kohti',
        'oikeaa',
        'pyörätuoli'
    ],
    '👨{{skin_tone}}‍🦽': [
        'Miehen käsikäyttöinen pyörätuoli',
        ':man_manual_wheelchair:',
        ':manual_wheelchair:',
        ':man:',
        'esteettömyys',
        'mies',
        'mies käsikäyttöisessä pyörätuolissa',
        'pyörätuoli'
    ],
    '👩{{skin_tone}}‍🦽': [
        'Nainen käsikirjassa pyörätuoli',
        ':woman_manual_wheelchair:',
        ':manual_wheelchair:',
        ':woman:',
        'esteettömyys',
        'nainen',
        'nainen käsikäyttöisessä pyörätuolissa',
        'pyörätuoli'
    ],
    '🧑{{skin_tone}}‍🦽': [
        'Henkilö, käsikäyttöinen pyörätuoli',
        ':person_manual_wheelchair:',
        ':manual_wheelchair:',
        ':person:',
        'esteettömyys',
        'henkilö käsikäyttöisessä pyörätuolissa',
        'pyörätuoli'
    ],
    '👨{{skin_tone}}‍🦽‍➡️': [
        'Mies käsikäyttöisessä pyörätuolissa: kohti oikeaa',
        ':man_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':man:',
        'esteettömyys',
        'kohti',
        'mies',
        'mies käsikäyttöisessä pyörätuolissa',
        'oikeaa',
        'pyörätuoli'
    ],
    '👩{{skin_tone}}‍🦽‍➡️': [
        'Nainen käsikäyttöisessä pyörätuolissa: kohti oikeaa',
        ':woman_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':woman:',
        'esteettömyys',
        'kohti',
        'nainen',
        'nainen käsikäyttöisessä pyörätuolissa',
        'oikeaa',
        'pyörätuoli'
    ],
    '🧑{{skin_tone}}‍🦽‍➡️': [
        'Henkilö käsikäyttöisessä pyörätuolissa: kohti oikeaa',
        ':person_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':person:',
        'esteettömyys',
        'henkilö käsikäyttöisessä pyörätuolissa',
        'kohti',
        'oikeaa',
        'pyörätuoli'
    ],
    '👯{{skin_tone}}‍♂️': [
        'Miehet, joilla on pupu korva',
        ':men_with_bunny_hears:',
        ':bunny_ears:',
        ':man:',
        'bff',
        'juhla',
        'juhlat',
        'nainen',
        'pupu',
        'tanssi',
        'tanssija'
    ],
    '👯{{skin_tone}}‍♀️': [
        'Naiset Bunny Ears',
        ':women_with_bunny_hears:',
        ':bunny_ears:',
        ':woman:',
        'juhlat',
        'mies',
        'pupu',
        'tanssija',
        'tanssivat puputytöt'
    ],
    '👯{{skin_tone}}': [
        'Henkilöt, joilla on Bunny Ears',
        ':people_with_bunny_hears:',
        ':bunny_ears:',
        ':person:',
        'korva',
        'nainen',
        'pupu',
        'puputytöt',
        'tanssija',
        'tyttö'
    ],
    '🕴{{skin_tone}}': [
        'Suvun asukas Levitating',
        ':person_in_suit_levitating:',
        'Ihmisten Suojaaminen',
        'Rude Boy',
        'Walt Jabsco',
        'Man in Business Suit Levitating',
        ':person:',
        'bisnes',
        'levitoiva mies puvussa',
        'mies',
        'puku'
    ],
    '🧖{{skin_tone}}‍♂️': [
        'Mies höyryssä huoneessa',
        ':man_in_steamy_room:',
        ':steamy_room:',
        'Saunan mies',
        ':man:',
        'höyry',
        'kiuas',
        'löyly',
        'mies saunassa',
        'sauna'
    ],
    '🧖{{skin_tone}}‍♀️': [
        'Nainen höyryssä huoneessa',
        ':woman_in_steamy_room:',
        ':steamy_room:',
        'Nainen saunassa',
        ':woman:',
        'höyry',
        'kiuas',
        'löyly',
        'sauna'
    ],
    '🧖{{skin_tone}}': [
        'Henkilö vaimeassa huoneessa',
        ':person_in_steamy_room:',
        ':steamy_room:',
        'Henkilö Saunassa',
        ':person:',
        'hemmotella',
        'höyry',
        'kiuas',
        'kylpylä',
        'löyly',
        'löylyhuone',
        'nautinto',
        'rentoutua',
        'sauna',
        'spa'
    ],
    '👫{{skin_tone}}': [
        'Nainen ja mies kädet',
        ':woman_and_man_holding_hands:',
        ':holding_hands:',
        'Heteroseksuaalinen Pari',
        'Suora Pari',
        'Mies ja nainen Holding kädet',
        ':woman:',
        'kädestä pitäminen',
        'käsi',
        'mies',
        'mies ja nainen käsi kädessä',
        'nainen',
        'pariskunta'
    ],
    '👬{{skin_tone}}': [
        'Miehet Pidossa Kädet',
        ':holding_hands:',
        ':men_holding_hands:',
        'Gay Pari',
        'Kaksi Miehtä Holding Kädet',
        ':man:',
        'kädestä pitäminen',
        'kaksoset',
        'käsi',
        'miehet',
        'pariskunta',
        'veljet'
    ],
    '👭{{skin_tone}}': [
        'Naiset Kädet Pidossa',
        ':holding_hands:',
        ':women_holding_hands:',
        'Lesbian Pariskunta',
        'Kaksi Naista Kädet',
        ':woman:',
        'kädestä pitäminen',
        'kaksoset',
        'käsi',
        'naiset',
        'pariskunta',
        'sisaret'
    ],
    '🧑{{skin_tone}}‍🤝‍🧑{{skin_tone}}': [
        'Kädet Pidettävät Ihmiset',
        ':holding_hands:',
        ':people_holding_hands:',
        'Kaksi Ihmiset Pitävät Kädet',
        'Sukupuoli Inclusive Pariskunta',
        'Sukupuoli Neutraali Pariskunta',
        'Sukupuoli Vaatimaton Pari',
        ':person:',
        'käsi',
        'pari',
        'pariskunta',
        'pitää',
        'pitää toisiaan käsistä'
    ],
    '🧑‍🧑‍🧒': [
        'Perhe: aikuinen, aikuinen, lapsi',
        ':family_adult_adult_child:',
        'Family: Person, Person, Child',
        'aikuinen',
        'lapsi',
        'perhe: aikuinen'
    ],
    '👨‍👩‍👦': [
        'Perhe Äitillä, Isällä ja Pojalla',
        ':family_with_mother_father_and_son:',
        'Perhe: Mies, Nainen, Poika',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'nainen',
        'perhe',
        'poika'
    ],
    '👨‍👩‍👧': [
        'Perhe Äidin, Isän ja Tyttären kanssa',
        ':family_with_mother_father_and_daughter:',
        'Perhe: Mies, Nainen, Tyttö',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'nainen',
        'perhe',
        'tyttö'
    ],
    '👨‍👨‍👦': [
        'Perhe kahden Isän ja Pojan kanssa',
        ':family_with_two_fathers_and_son:',
        'Perhe: Mies, Mies, Poika',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'poika'
    ],
    '👨‍👨‍👧': [
        'Perhe kahden Isän ja Tyttären kanssa',
        ':family_with_two_fathers_and_daughter:',
        'Perhe: Mies, Mies, Tyttö',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'tyttö'
    ],
    '👩‍👩‍👦': [
        'Perhe kaksi äitiä ja poika',
        ':family_with_two_mothers_and_son:',
        'Perhe: Nainen, Nainen, Poika',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'poika'
    ],
    '👩‍👩‍👧': [
        'Perhe kahden äidin ja tyttären kanssa',
        ':family_with_two_mothers_and_daughter:',
        'Perhe: Nainen, Nainen, Tyttö',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'tyttö'
    ],
    '🧑‍🧑‍🧒‍🧒': [
        'Perhe: aikuinen, aikuinen, lapsi, lapsi',
        ':family_adult_adult_child_child:',
        'Family: Person, Person, Child, Child',
        'aikuinen',
        'lapsi',
        'perhe: aikuinen'
    ],
    '👨‍👩‍👧‍👦': [
        'Perhe Äitien, Isän, Pojan ja Tyttären kanssa',
        ':family_with_mother_father_son_and_daughter:',
        'Perhe: Mies, Nainen, Tyttö, Poika',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'nainen',
        'perhe',
        'poika',
        'tyttö'
    ],
    '👨‍👩‍👦‍👦': [
        'Perhe Äitien, Isän ja kahden Pojan kanssa',
        ':family_with_mother_father_and_two_sons:',
        'Perhe: Mies, Nainen, Poja, Poika',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'nainen',
        'perhe',
        'poika'
    ],
    '👨‍👩‍👧‍👧': [
        'Perhe Äidin, Isän ja kahden Tyttären kanssa',
        ':family_with_mother_father_and_two_daughters:',
        'Perhe: Mies, Nainen, Tyttö, Tyttö',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'nainen',
        'perhe',
        'tyttö'
    ],
    '👨‍👨‍👧‍👦': [
        'Perhe kahden Isän, Pojan ja Tyttären kanssa',
        ':family_with_two_fathers_son_and_daughter:',
        'Perhe: Mies, Mies, Tyttö, Poika',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'poika',
        'tyttö'
    ],
    '👨‍👨‍👦‍👦': [
        'Perhe kahden Isän ja kahden Pojan kanssa',
        ':family_with_two_fathers_and_two_sons:',
        'Perhe: Mies, Mies, poika, Poika',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'poika'
    ],
    '👨‍👨‍👧‍👧': [
        'Perhe kahden Isän ja kahden Tyttären kanssa',
        ':family_with_two_fathers_and_two_daughters:',
        'Perhe: Mies, Mies, Tyttö, Tyttö',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'tyttö'
    ],
    '👩‍👩‍👧‍👦': [
        'Perhe kahden äidin kanssa, poika ja tytär',
        ':family_with_two_mothers_son_and_daughter:',
        'Perhe: Nainen, Nainen, Tyttö, Poika',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'poika',
        'tyttö'
    ],
    '👩‍👩‍👦‍👦': [
        'Perhe kaksi äitiä ja kaksi poikaa',
        ':family_with_two_mothers_and_two_sons:',
        'Perhe: Nainen, Nainen, Poja, Poika',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'poika'
    ],
    '👩‍👩‍👧‍👧': [
        'Perhe kahden äidin ja kahden tyttären kanssa',
        ':family_with_two_mothers_and_two_daughters:',
        'Perhe: Nainen, Nainen, Tyttö, Tyttö',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'tyttö'
    ],
    '🧑‍🧒': [
        'Perhe: aikuinen, lapsi',
        ':family_adult_child:',
        'Family: Person, Child',
        'aikuinen',
        'lapsi',
        'perhe'
    ],
    '👨‍👦': [
        'Perhe Isän ja Pojan kanssa',
        ':family_with_father_and_son:',
        'Perhe: Mies, Poika',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'poika'
    ],
    '👨‍👧': [
        'Perhe Isän ja tyttären kanssa',
        ':family_with_father_and_daughter:',
        'Perhe: Mies, Tyttö',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'tyttö'
    ],
    '👩‍👧': [
        'Perhe Äiti ja tytär',
        ':family_with_mother_and_daughter:',
        'Perhe: Nainen, Tyttö',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'tyttö'
    ],
    '👨‍👧‍👧': [
        'Perhe Isän ja kahden Tyttären kanssa',
        ':family_with_father_and_two_daughters:',
        'Perhe: Mies, Tyttö, Tyttö',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'tyttö'
    ],
    '🧑‍🧒‍🧒': [
        'Perhe: aikuinen, lapsi, lapsi',
        ':family_adult_child_child:',
        'Family: Person, Child, Child',
        'aikuinen',
        'lapsi',
        'perhe'
    ],
    '👨‍👦‍👦': [
        'Perhe Isän ja kahden Pojan kanssa',
        ':family_with_father_and_two_sons:',
        'Perhe: Mies, poika, Poika',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'poika'
    ],
    '👨‍👧‍👦': [
        'Perhe Isän, Pojan ja Tyttären kanssa',
        ':family_with_father_son_and_daughter:',
        'Perhe: Mies, Tyttö, Poika',
        ':man:',
        'äiti',
        'isä',
        'lapsi',
        'mies',
        'perhe',
        'poika',
        'tyttö'
    ],
    '👩‍👦': [
        'Perhe Äidin ja Pojan kanssa',
        ':family_with_mother_and_son:',
        'Perhe: Nainen, Poika',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'poika'
    ],
    '👩‍👦‍👦': [
        'Perhe Äiti ja kaksi poikaa',
        ':family_with_mother_and_two_sons:',
        'Perhe: Nainen, Poja, Poika',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'poika'
    ],
    '👩‍👧‍👦': [
        'Perhe Äidin, Pojan ja Tyttären kanssa',
        ':family_with_mother_son_and_daughter:',
        'Perhe: Nainen, Tyttö, Poika',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'poika',
        'tyttö'
    ],
    '👩‍👧‍👧': [
        'Perhe Äiti ja kaksi tytärtä',
        ':family_with_mother_and_two_daughters:',
        'Perhe: Nainen, Tyttö, Tyttö',
        ':woman:',
        'äiti',
        'isä',
        'lapsi',
        'nainen',
        'perhe',
        'tyttö'
    ],
    '👪': [
        'Perhe',
        ':family:',
        'Families',
        'child',
        'äiti',
        'isä',
        'lapsi'
    ],
    '💑{{skin_tone}}': [
        'Pariskunta Sydämessä',
        ':couple_with_heart:',
        'Pari Rakkaudessa',
        'Rakastava Pariskunta',
        'Sukupuoli Neutraali Pariskunta',
        ':person:',
        'pariskunta',
        'pariskunta ja sydän',
        'rakkaus',
        'romantiikka',
        'sydän'
    ],
    '👩{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        'Ihminen ja nainen sydämen kanssa',
        ':man_and_woman_with_heart:',
        'Pari Rakkaudessa',
        'Rakastava Pariskunta',
        'Pariskunta Sydämessä',
        'mies',
        'nainen',
        'pariskunta',
        'pariskunta ja sydän',
        'rakkaus',
        'romantiikka',
        'sydän'
    ],
    '👨{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        'Kaksi Miehtä Sydämellä',
        ':two_men_with_heart:',
        'Pariskunta sydämen kanssa: mies, mies',
        ':man:',
        'mies',
        'pariskunta',
        'pariskunta ja sydän',
        'rakkaus',
        'romantiikka',
        'sydän'
    ],
    '👩{{skin_tone}}‍❤️‍👩{{skin_tone}}': [
        'Kaksi Naiset Sydämessä',
        ':two_women_with_heart:',
        'Pari sydämen kanssa: Nainen, Nainen',
        ':woman:',
        'nainen',
        'pariskunta',
        'pariskunta ja sydän',
        'rakkaus',
        'romantiikka',
        'sydän'
    ],
    '💏{{skin_tone}}': [
        'Pariskunta Suudella',
        ':couple_kissing:',
        'Suudelma',
        'Sukupuoli Neutraali Pariskunta Kissing',
        ':person:',
        'pariskunta',
        'pusu',
        'romantiikka'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        'Mies ja nainen Kissing',
        ':man_and_woman_kissing:',
        'mies',
        'nainen',
        'pariskunta',
        'pusu',
        'romantiikka'
    ],
    '👨{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        'Kaksi Miehen Kissing',
        ':two_men_kissing:',
        'Mies ja Man Kissing',
        ':man:',
        'mies',
        'pariskunta',
        'pusu',
        'romantiikka'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👩{{skin_tone}}': [
        'Kaksi Naista Kissing',
        ':two_women_kissing:',
        'Nainen ja nainen Kissing',
        ':woman:',
        'nainen',
        'pariskunta',
        'pusu',
        'romantiikka'
    ],
    '💆{{skin_tone}}‍♂️': [
        'Miehen Pään Hieronta',
        ':man_getting_head_massage:',
        ':getting_head_massage:',
        ':man:',
        'hieronta',
        'mies',
        'pääkipu',
        'rentoutuminen',
        'salonki'
    ],
    '💆{{skin_tone}}‍♀️': [
        'Nainen Päähieronta',
        ':woman_getting_head_massage:',
        ':getting_head_massage:',
        ':woman:',
        'hieronnassa oleva nainen',
        'hieronta',
        'nainen'
    ],
    '💆{{skin_tone}}': [
        'Henkilö Päähieron Saaminen',
        ':person_getting_head_massage:',
        ':getting_head_massage:',
        ':person:',
        'henkilö',
        'hieroja',
        'kasvot',
        'pääkipu',
        'salonki'
    ],
    '💇{{skin_tone}}‍♂️': [
        'Mies Hiusleikkuu',
        ':man_getting_haircut:',
        ':getting_haircut:',
        ':man:',
        'hiukset',
        'hiustenhoito',
        'mies',
        'parturi',
        'parturissa oleva mies'
    ],
    '💇{{skin_tone}}‍♀️': [
        'Nainen Saada Hiusleikkauksia',
        ':woman_getting_haircut:',
        ':getting_haircut:',
        ':woman:',
        'hiukset',
        'hiustenhoito',
        'kampaaja',
        'kampaajalla oleva nainen',
        'nainen'
    ],
    '💇{{skin_tone}}': [
        'Henkilö Hiustenleikkuun Saaminen',
        ':person_getting_haircut:',
        ':getting_haircut:',
        ':person:',
        'hiustenleikkaus',
        'kauneus',
        'parturi',
        'salonki'
    ],
    '🛌{{skin_tone}}': [
        'Nukkuva Majoitus',
        'väsynyt',
        ':sleeping_accommodation:',
        'Henkilö sängyssä',
        'Henkilö Nukkuminen',
        'hotelli',
        'nukkua',
        'sänky',
        'uni',
        'yö'
    ],
    '🛀{{skin_tone}}': [
        'Kylvöä Ottava Henkilö',
        'Uiminen',
        ':bath:',
        ':person_taking_bath:',
        'Kuuma Kylpy',
        'Henkilö joka ottaa kylvyn',
        'Kylpy',
        'Suihku',
        'Saippua',
        'Tidy',
        'Clean',
        'Scrub',
        'kylpijä',
        'kylpyamme'
    ],
    '🧌': [
        'Trolli',
        ':troll:',
        'fantasia',
        'hirviö',
        'mörkö',
        'mörökölli',
        'peikko',
        'rölli',
        'satuolento',
        'trollata'
    ],
    '👺': [
        'Hiisi',
        ':goblin:',
        'Pitkä Nenäkasvot',
        'Punainen Maski',
        'Tengu',
        'Japanilainen Goblin',
        'fantasia',
        'hirviö',
        'japanilainen',
        'menninkäinen',
        'naama',
        'olio',
        'satu'
    ]
};
/*animals*/
emojis_language[lang][4] = {
    '😺': [
        'Grinning Kissa',
        ':happy_cat:',
        ':smiling_cat:',
        '::):',
        'Onnellinen Kissa',
        'Hymyilevä Kissa',
        'Onnellinen Kissa Kasvot',
        'Hymyilevä kissa kasvot Open Mouth',
        'auki',
        'hymy',
        'kissa',
        'leveästi hymyilevä kissa',
        'naama',
        'suu'
    ],
    '😸': [
        'Grinning kissa kanssa hymyilevät silmät',
        ':grinning_cat:',
        '::D:',
        'Grinning Kissa',
        'Onnellinen Kissa',
        'Grinning Kissa Kasvot',
        'hymy',
        'kissa',
        'naama',
        'silmä',
        'virnistävä kissa ja hymyilevät silmät',
        'virnistys'
    ],
    '😹': [
        'Kissa kanssa Tears of Joy',
        ':laughing_cat:',
        '::):',
        'Onnellinen Kissa',
        'Nauraa Kissa',
        'ilo',
        'kissa',
        'kissa ja naurunkyyneleet',
        'kissanaama ja naurunkyyneleet',
        'kyyneleet',
        'naama',
        'nauru'
    ],
    '😻': [
        'Hymyilevä kissa sydämen silmin',
        ':heart_eyes_cat:',
        ':*.*:',
        'Sydän Silmät Kissa',
        'Rakastava Kissa',
        'Hymyilevä kissa kasvot sydämen muotoiset silmät',
        'hymy',
        'kissa',
        'kissa ja sydänsilmät',
        'kissanaama ja sydänsilmät',
        'naama',
        'rakkaus',
        'silmä',
        'sydän'
    ],
    '😼': [
        'Kissa jossa Wry Smile',
        ':cat_with_wry_smile:',
        'Smirking Kissa',
        'Kissan Kasvot',
        'Cat Face with Wry Smile',
        'hymy',
        'ironinen',
        'kissa',
        'naama',
        'vino',
        'vinosti hymyilevä kissa'
    ],
    '😽': [
        'Suudella Kissa',
        ':kissing_cat:',
        '::*:',
        'Kissing Cat Face',
        'Kissing Cat kasvot suljettujen silmien kanssa',
        'kissa',
        'kissan pusunaama ja suljetut silmät',
        'naama',
        'pusu',
        'silmä',
        'suukko'
    ],
    '🙀': [
        'Weary Kissa',
        ':weary_cat:',
        '::O:',
        'Häikäisevä Kissa',
        'Kissa Huutaa',
        'Kissan kasvojen huumaaminen pelossa',
        'Weary Kissa Kasvot',
        'eläin',
        'kissa',
        'naama',
        'oho',
        'yllättynyt'
    ],
    '😿': [
        'Kissa Yritetään',
        ':crying_cat:',
        '::(:',
        'Surullinen Kissa',
        'Crying Kissa Kasvot',
        'itkevä kissa',
        'itku',
        'kissa',
        'kyynel',
        'naama',
        'surullinen'
    ],
    '😾': [
        'Kiinnitetään Kissa',
        ':pouting_cat:',
        'Grumpy Cat',
        'Kiinnityskissan Kasvot',
        'kissa',
        'mököttävä',
        'naama'
    ],
    '🙈': [
        'Katso Ei-Evil Apina',
        'Apina',
        ':see-no-evil_mokey:',
        ':see_no_evil_mokey:',
        ':monkey:',
        'Mizaru',
        'Monkey Covering Silmät',
        'ei',
        'ele',
        'en näe pahaa',
        'kielletty',
        'paholainen',
        'pelokas'
    ],
    '🙉': [
        'Hear-No-Evil Apina',
        'Apina',
        ':hear-no-evil_monkey:',
        ':hear_no_evil_monkey:',
        ':monkey:',
        'Kikazaru',
        'Apina Kattavat Korvat',
        'ei',
        'ele',
        'en kuule pahaa',
        'kielletty'
    ],
    '🙊': [
        'Puhu Ei Evil Apina',
        'Apina',
        ':speak-no-evil_monkey:',
        ':speak_no_evil_monkey:',
        ':monkey:',
        'Iwazaru',
        'Monkey Covering Mouth',
        'Ei Puhumista',
        'eläin',
        'en puhu pahaa',
        'hiljaa',
        'hups',
        'kielletty'
    ],
    '🐵': [
        'Apina Kasvot',
        ':monkey_face:',
        'Apina',
        'Apina Päähaara',
        'banaani',
        'eläin',
        'naama'
    ],
    '🐒': [
        'Apina',
        ':monkey:',
        'Cheeky Apina',
        'banaani',
        'eläin'
    ],
    '🦍': [
        'Gorilla',
        ':gorilla:',
        'eläin'
    ],
    '🐶': [
        'Koiran Kasvot',
        ':dog_face:',
        'Koira',
        'Pennu',
        'lemmikki',
        'naama',
        'pentu'
    ],
    '🐕': [
        'Koira',
        ':dog:',
        'Doggo',
        'Akita Inu',
        'lemmikki'
    ],
    '🦮': [
        'Silmien Koiran Seeing',
        ':seeing_eye_dog:',
        'Opas Koira',
        'eläin',
        'esteettömyys',
        'koira',
        'opas',
        'sokea'
    ],
    '🐕‍🦺': [
        'Palvelun Koira',
        ':service_dog:',
        'apu',
        'esteettömyys',
        'palveluskoira'
    ],
    '🐩': [
        'Villakoira',
        ':poodle:',
        'Koira',
        'Miniatyyri Poodle',
        'Vakio Poodle',
        'Lelu Poodle',
        'eläin',
        'puudeli'
    ],
    '🐺': [
        'Susi',
        ':wolf:',
        'Susien Kasvot',
        ':gray:',
        ':grey:',
        'naama',
        'suden naama'
    ],
    '🦊': [
        'Kettu',
        ':fox:',
        'Kettu Kasvot',
        ':orange:',
        'eläin',
        'ketun naama'
    ],
    '🦝': [
        'Rokotus',
        ':raccoon:',
        'ovela',
        'pesukarhu',
        'supi',
        'utelias',
        'viekas'
    ],
    '🐱': [
        'Kissa Kasvot',
        ':cat_face:',
        ':3',
        'Kitten',
        'Kitty',
        'kissa',
        'kissan naama',
        'lemmikki',
        'naama'
    ],
    '🐈': [
        'Kissa',
        ':cat:',
        'Kissa Kotimaa',
        'Kenttä',
        'Talo',
        'eläin',
        'kissanpentu',
        'lemmikki'
    ],
    '🐈‍⬛': [
        'Musta Kissa',
        ':black_cat:',
        ':black:',
        'eläin',
        'epäonni',
        'kissa',
        'musta'
    ],
    '🦁': [
        'Leijona',
        ':lion:',
        'Lion Face',
        'horoskooppi',
        'horoskooppimerkki',
        'leijonan naama',
        'naama'
    ],
    '🐯': [
        'Tiikerin Kasvot',
        ':tiger_face:',
        'Söpö Tiikeri',
        'naama',
        'tiikeri',
        'tiikerin naama'
    ],
    '🐅': [
        'Tiikeri',
        ':tiger:',
        'Bengal Tiger',
        'eläin',
        'eläintarha',
        'iso kissa',
        'kissapeto',
        'peto'
    ],
    '🐆': [
        'Leopardi',
        ':leopard:',
        'Afrikan Leopardi',
        'Jaguar'
    ],
    '🐴': [
        'Hevosen Kasvot',
        ':horse_face:',
        'Hevosen Pää',
        'hevonen',
        'hevosen naama',
        'naama'
    ],
    '🐎': [
        'Hevonen',
        ':horse:',
        'Soiva Hevonen',
        'Racehorse',
        'kilpa',
        'kilpahevonen',
        'ratsastaja',
        'ratsu',
        'ratsuhevonen',
        'ravihevonen',
        'ravit'
    ],
    '🦄': [
        'Yksisarvinen',
        ':unicorn:',
        'Yksisarvinen Kasvot',
        'naama',
        'yksisarvisen naama'
    ],
    '🦓': [
        'Seepra',
        ':zebra:',
        'Zebra Kasvot',
        ':white:',
        ':black:',
        'nisäkäs',
        'raidallinen',
        'raidat',
        'valkomusta'
    ],
    '🦌': [
        'Peura',
        ':deer:',
        'Buck',
        'Poro',
        'Stag',
        'eläin',
        'hirvi'
    ],
    '🐮': [
        'Lehmän Kasvot',
        ':cow_face:',
        'Lehmä',
        'Onnellinen Lehmä',
        'lehmän naama',
        'naama'
    ],
    '🐂': [
        'Härkä',
        ':ox:',
        'Bull',
        'Bullock',
        'Hapen',
        'Hehku',
        'eläin',
        'horoskooppi',
        'horoskooppimerkki',
        'maatila'
    ],
    '🐃': [
        'Vesi Buffalo',
        ':water_buffalo:',
        'Buffalo',
        'Kotimaan Vesi Buffalo',
        'puhveli',
        'vesi',
        'vesipuhveli'
    ],
    '🐄': [
        'Lehmä',
        ':cow:',
        'Maidon Lehmä',
        'läikikäs',
        'maatila',
        'muu',
        'nauta'
    ],
    '🐷': [
        'Sian Kasvot',
        ':pig_fase:',
        'Sika',
        'Sian Pää',
        ':pink:',
        'eläin',
        'naama',
        'possu'
    ],
    '🐖': [
        'Sika',
        ':pig:',
        'Hog',
        'Sow',
        ':pink:',
        'emakko',
        'pekoni',
        'porsas',
        'possu'
    ],
    '🐗': [
        'Karju',
        ':boar:',
        'Warthog',
        'Villi Boar',
        'Luonnonvarainen Sika',
        'eläin',
        'possu',
        'sika'
    ],
    '🐽': [
        'Sika Nose',
        ':pig_nose:',
        'kärsä',
        'naama',
        'nenä',
        'sian kärsä',
        'sika'
    ],
    '🐏': [
        'Pässi',
        ':ram:',
        'Lammas',
        'horoskooppi',
        'horoskooppimerkki',
        'oinas'
    ],
    '🐑': [
        'Lammas',
        ':ewe:',
        'Lamb',
        'naispuolinen',
        'uuhi'
    ],
    '🐐': [
        'Vuohi',
        ':goat:',
        'horoskooppi',
        'horoskooppimerkki',
        'kauris',
        'maatila',
        'maito'
    ],
    '🐪': [
        'Kameli',
        ':camel:',
        'Arabian Kameli',
        'Dromedary Camel',
        'Yhden Bump Camel',
        'dromedaari',
        'kyttyrä',
        'yksikyttyräinen'
    ],
    '🐫': [
        'KaksiHump Camel',
        ':two-hump_camel:',
        ':two_hump_camel:',
        'Aasian Kameli',
        'Bactrian Camel',
        'kaksikyttyräinen',
        'kameli',
        'kyttyrä'
    ],
    '🦙': [
        'Laama',
        ':llama:',
        'Alpaca',
        'alpakka',
        'guanako',
        'vikunja',
        'villa'
    ],
    '🦒': [
        'Kirahvi',
        ':giraffe:',
        'Giraffe Face',
        'läikät'
    ],
    '🐘': [
        'Norsu',
        ':elephant:',
        'elefantti'
    ],
    '🦏': [
        'Sarvikuono',
        ':rhinoceros:',
        'Rhino',
        'eläin'
    ],
    '🦛': [
        'Virtahepo',
        ':hippopotamus:',
        'Hippo',
        'eläin'
    ],
    '🐭': [
        'Hiiren Kasvot',
        ':mouse_face:',
        'Hiiri',
        'hiiren naama',
        'naama'
    ],
    '🐁': [
        'Hiiri',
        ':mouse:',
        'Dormouse',
        'Jyrkkä',
        'Hiiret',
        'valkoinen'
    ],
    '🐀': [
        'Arvo',
        ':rat:',
        'Jyrkkä',
        'eläin',
        'harmaa'
    ],
    '🐹': [
        'hamsteri',
        ':hamster:',
        'hamsterin Kasvot',
        'hamsterin naama',
        'lemmikki',
        'naama'
    ],
    '🐰': [
        'Jäniksen Kasvot',
        ':rabbit_face:',
        'Pääsiäispupu',
        'jäniksen naama',
        'jänis',
        'kani',
        'lemmikki',
        'naama',
        'pupu'
    ],
    '🐇': [
        'Kani',
        'Bunny',
        ':rabbit:',
        'Pupu Kani',
        'eläin',
        'lemmikki',
        'pupu'
    ],
    '🐿️': [
        'Maaorava',
        ':chipmunk:',
        'Orava'
    ],
    '🦔': [
        'Siili',
        ':hedgehog:',
        'eläin',
        'piikikäs'
    ],
    '🦇': [
        'Lepakko',
        ':bat:',
        'Batman',
        ':black:',
        'eläin',
        'vampyyri'
    ],
    '🐻': [
        'Karhu',
        ':bear:',
        'Karhu Kasvot',
        'Teddy Karhu',
        ':brown:',
        'karhun naama',
        'naama'
    ],
    '🐨': [
        'Koala',
        ':koala:',
        'Koalan Kasvot',
        'karhu'
    ],
    '🐼': [
        'Panda',
        ':panda:',
        'Panda Kasvot',
        'bambu',
        'naama',
        'pandan naama'
    ],
    '🦘': [
        'Kenguru',
        ':kangaroo:',
        'Roo',
        'Australia',
        'hypätä',
        'loikata',
        'pussieläin'
    ],
    '🦡': [
        'Mäyrä',
        ':badger:',
        'eläin',
        'mesimäyrä'
    ],
    '🦃': [
        'Turkki',
        ':turkey:',
        'Kiitospäivä Turkki',
        'Luonnonvaraiset Turkki',
        'kalkkuna',
        'lintu'
    ],
    '🐔': [
        'Kana',
        ':chicken:',
        'Hen',
        'eläin',
        'lintu',
        'muna'
    ],
    '🐓': [
        'Kukko',
        ':cock:',
        'Rooster',
        'Piparjuuret',
        'lintu'
    ],
    '🐣': [
        'Haetaan Chickiä',
        ':hatching_chick:',
        'Vauva Kana',
        'Chick Hatching',
        'Egg',
        ':yellow:',
        'kananpoika',
        'kuoriutuva',
        'lintu',
        'tipu'
    ],
    '🥚': [
        'Kananmuna',
        ':egg:',
        'ruoka'
    ],
    '🐤': [
        'Vauvan Chick',
        ':baby_chick:',
        'Keltainen Lintu',
        ':yellow:',
        'kananpoika',
        'lintu',
        'tipu'
    ],
    '🐥': [
        'Etupuoli Vauva Chick',
        ':front_baby_chick:',
        'Vauvan Chick',
        'Seisova Chick',
        ':yellow:',
        'kananpoika',
        'lintu',
        'tipu',
        'tipu edestäpäin'
    ],
    '🐦': [
        'Lintu',
        ':bird:',
        'pikkulintu',
        'turkoosi'
    ],
    '🐧': [
        'Pingviini',
        ':penguin:',
        'lintu'
    ],
    '🕊️': [
        'Kyyhky',
        ':Dove:',
        'Rauhan kyyhky',
        ':white:',
        'lentää',
        'lintu',
        'rauha'
    ],
    '🦅': [
        'Kotka',
        ':Eagle:',
        'Kalju Eagle',
        'lintu'
    ],
    '🦆': [
        'Ankka',
        ':Duck:',
        'lintu',
        'sorsa'
    ],
    '🦢': [
        'Joutsen',
        ':swan:',
        ':white:',
        'eläin',
        'lintu',
        'ruma ankanpoikanen'
    ],
    '🦉': [
        'Pöllö',
        ':owl:',
        ':brown:',
        'lintu',
        'viisas'
    ],
    '🦚': [
        'Riikinkukko',
        ':peacock:',
        'eläin',
        'komeileva',
        'lintu',
        'mahtaileva',
        'pramea',
        'värikäs',
        'ylpeä'
    ],
    '🦜': [
        'Papukaija',
        ':parrot:',
        'lintu',
        'merirosvo',
        'puhe',
        'puhuva'
    ],
    '🐸': [
        'Sammakko',
        ':frog:',
        'Toad',
        'Sammakko Kasvot',
        ':green:',
        'naama',
        'sammakon naama'
    ],
    '🐊': [
        'Krokotiili',
        ':crocodile:',
        'Alligaattori',
        'Croc',
        ':green:',
        'eläin',
        'eläintarha'
    ],
    '🐢': [
        'Kilpikonna',
        ':turtle:',
        'Tortoise',
        ':green:'
    ],
    '🦎': [
        'Lzard',
        ':lizard:',
        'Gecko',
        ':green:',
        'lisko',
        'matelija'
    ],
    '🐍': [
        'Käärme',
        ':snake:',
        'horoskooppi',
        'horoskooppimerkki',
        'käärmeenkantaja',
        'viestintuoja'
    ],
    '🐲': [
        'Lohikäärmeen Kasvot',
        ':dragon_face:',
        'Lohikäärmeen Pää',
        'lohikäärme',
        'lohikäärmeen naama',
        'naama',
        'satu'
    ],
    '🐉': [
        'Lohikäärme',
        ':dragon:',
        'satu'
    ],
    '🦕': [
        'Sauropodi',
        ':sauropod:',
        'Brachiosaurus',
        'Brontosaurus',
        'Dinosaur',
        'dinosaurus',
        'eläin'
    ],
    '🦖': [
        'Tyrannosaurus rex',
        ':t-rex:',
        ':t_rex:',
        'dinosaurus',
        'eläin',
        'hirmulisko',
        'rex'
    ],
    '🐳': [
        'Suihkuttava valas',
        ':spouting_whale:',
        'Söpö Whale',
        'naama',
        'suihkuttaa',
        'valas',
        'valtameri',
        'vesi'
    ],
    '🐋': [
        'Valas',
        ':whale:',
        'eläin',
        'valtameri'
    ],
    '🐬': [
        'Delfiini',
        ':dolphin:',
        'eläin',
        'flipper',
        'meri',
        'pyöriäinen'
    ],
    '🫍': [
        'Miekkavalas',
        ':orca:',
        'marine',
        'ocean',
        'whale',
        'merellinen',
        'meri',
        'valas'
    ],
    '🐟': [
        'Kala',
        ':fish:',
        'Makean veden Kala',
        'horoskooppi',
        'horoskooppimerkki',
        'kalat'
    ],
    '🐠': [
        'Trooppinen Kala',
        ':tropical_fish:',
        'Kala',
        'Keltasininen Kala',
        'trooppinen'
    ],
    '🐡': [
        'Pallokala',
        ':blowfish:',
        'Fugu',
        'kala',
        'pallo'
    ],
    '🦈': [
        'Hai',
        ':shark:',
        'Suuri Valkoinen Hai',
        'kala'
    ],
    '🐙': [
        'Meritursaat',
        ':octopus:',
        'eläin',
        'meri',
        'valtameri'
    ],
    '🐚': [
        'Spiraalinen Tulkki',
        ':spiral_shell:',
        'Seashell',
        'Kuori',
        'eläin',
        'koraali'
    ],
    '🐌': [
        'Etana',
        ':snail:',
        'Slug',
        'Puutarhan Etana',
        'eläin',
        'luonto'
    ],
    '🦋': [
        'Perhonen',
        ':butterfly:',
        'hyönteinen',
        'kaunis',
        'sievä'
    ],
    '🐛': [
        'Bugi',
        ':bug:',
        'Caterpillar',
        'Hyönteinen',
        'puutarha'
    ],
    '🐜': [
        'Muurahainen',
        ':ant:',
        'Bugi',
        'Hyönteinen',
        'murkku',
        'puutarha'
    ],
    '🐝': [
        'Hunajamehiläinen',
        ':honeybee:',
        'Mehiläinen',
        'Bumblebee',
        ':yellow:',
        ':black:',
        'ampiainen',
        'hyönteinen',
        'kimalainen',
        'luonto',
        'pörriäinen'
    ],
    '🐞': [
        'Lady Punajuuri',
        ':lady_beetle:',
        'Ladybird',
        'Ladybug',
        'Bugi',
        'hyönteinen',
        'leppäkerttu'
    ],
    '🦗': [
        'Kriketti',
        ':cricket:',
        'Grasshopper',
        'heinäsirkka',
        'sirkka'
    ],
    '🕷️': [
        'Hämähäkki',
        ':spider:',
        'hyönteinen'
    ],
    '🦂': [
        'Skorpioni',
        ':scorpion:',
        'horoskooppi',
        'horoskooppimerkki'
    ],
    '🦟': [
        'Hyttynen',
        ':mosquito:',
        ':black:',
        'hyönteinen',
        'kuume',
        'malaria',
        'sääski',
        'sairaus',
        'tauti',
        'virus'
    ],
    '🦀': [
        'Taskurapu',
        ':crab:',
        ':red:',
        'horoskooppi',
        'horoskooppimerkki',
        'rapu'
    ],
    '🦞': [
        'Hummeri',
        ':lobster:',
        'äyriäinen',
        'äyriäiset',
        'äyriäiskeitto',
        'merenelävät',
        'sakset'
    ],
    '🦐': [
        'Katkarapu',
        ':shrimp:',
        'Prawn',
        'äyriäiset',
        'ruoka'
    ],
    '🦑': [
        'Kalmari',
        ':squid:',
        'mustekala',
        'ruoka'
    ],
    '🦧': [
        'Oranki',
        ':orangutan:',
        'apina',
        'eläin'
    ],
    '🦥': [
        'Hidas',
        ':sloth:',
        'laiska',
        'laiskiainen'
    ],
    '🦦': [
        'Saukko',
        ':otter:',
        'kalastaja',
        'kalastus',
        'leikkisä'
    ],
    '🦨': [
        'Iho',
        ':skunk:',
        'eläin',
        'haista',
        'haju'
    ],
    '🦬': [
        'Biisoni',
        ':bison:',
        'eläin',
        'lauma',
        'puhveli',
        'visentti'
    ],
    '🦣': [
        'Mammutti',
        ':mammoth:',
        ':brown:',
        'eläin',
        'sukupuutto',
        'suuri',
        'torahammas',
        'villainen'
    ],
    '🦫': [
        'Majakka',
        ':beaver:',
        'eläin',
        'hampaat',
        'pato'
    ],
    '🐻‍❄️': [
        'Polar Karhu',
        ':polar_bear:',
        ':white:',
        'arktinen',
        'jääkarhu',
        'karhu',
        'valkoinen'
    ],
    '🦤': [
        'Dodo',
        ':dodo:',
        'eläin',
        'lentokyvytön',
        'lintu',
        'Mauritius',
        'sukupuutto'
    ],
    '🦭': [
        'Sinetti',
        ':seal:',
        'eläin',
        'meri',
        'merileijona'
    ],
    '🪲': [
        'Kuoriainen',
        ':beetle:',
        'hyönteinen',
        'koppakuoriainen',
        'ötökkä'
    ],
    '🪳': [
        'Torakka',
        ':cockroach:',
        'hyönteinen',
        'russakka',
        'tuholainen'
    ],
    '🪰': [
        'Lento',
        ':fly:',
        'eläin',
        'mätänevä',
        'sairaus',
        'tauti',
        'toukka',
        'tuholainen'
    ],
    '🪱': [
        'Mato',
        ':worm:',
        'eläin',
        'kastemato',
        'loinen'
    ],
    '🦩': [
        'Flamingo',
        ':flamingo:',
        'pramea',
        'trooppinen'
    ],
    '🪹': [
        'Tyhjä Pesä',
        ':empty_nest:',
        'Linnut',
        'Koti',
        'linnunpesä',
        'pesä',
        'pesiminen',
        'pesintä'
    ],
    '🪺': [
        'Pesä munilla',
        ':nest_with_eggs:',
        'Linnut',
        'Koti',
        'linnunpesä',
        'muna',
        'munat',
        'muninta',
        'pesiminen',
        'pesintä'
    ],
    '🫏': [
        'Aasi',
        ':donkey:',
        ':grey:',
        ':gray:',
        'eläin',
        'itsepäinen',
        'luonto',
        'muuli',
        'muuliaasi',
        'nisäkäs',
        'potku'
    ],
    '🫎': [
        'Hirvi',
        ':moose:',
        'Moose Face',
        ':brown:',
        'eläin',
        'luonto',
        'nisäkäs',
        'sarvet'
    ],
    '🪿': [
        'Hanhi',
        ':goose:',
        ':white:',
        'eläin',
        'hanhen huuto',
        'hassu',
        'lintu',
        'luonto',
        'siivekäs'
    ],
    '🪼': [
        'Meduusa',
        ':jellyfish:',
        ':blue:',
        'auts',
        'eläin',
        'hyytelö',
        'kirvely',
        'lonkero',
        'luonto',
        'meri',
        'pistävä',
        'polte',
        'selkärangaton'
    ],
    '🐦‍⬛': [
        'Mustarastas',
        ':black_bird:',
        ':raven:',
        'Raven',
        'Crow',
        'Rook',
        ':black:',
        'eläin',
        'korppi',
        'lintu',
        'luonto',
        'musta',
        'mustavaris',
        'nokka',
        'siivekäs',
        'varis'
    ],
    '🐦‍🔥': [
        'Feeniks',
        'Fire',
        'Reborn',
        ':phoenix:',
        ':red:',
        'fantasia',
        'jälleensyntymä',
        'jälleensyntynyt',
        'kuolematon',
        'muuttua',
        'reinkarnaatio',
        'tulilintu',
        'uudelleensyntynyt',
        'uudistuminen'
    ]
};
/*symbols*/
emojis_language[lang][5] = {
    '💘': [
        'Sydämen kanssa nuoli',
        ':heart_with_arrow:',
        'Nuoli Cupid',
        'Lovestruck',
        ':pink:',
        'amor',
        'nuoli',
        'romantiikka',
        'sydän',
        'sydän ja nuoli'
    ],
    '💝': [
        'Sydän nauhan kanssa',
        ':heart_with_ribbon:',
        'Suklaa Laatikko',
        'Lahja Laatikko',
        'Lahjan Sydän',
        ':red:',
        'nauha',
        'rakkaus',
        'sydän',
        'sydän ja lahjanauha',
        'vuosipäivä',
        'ystävänpäivä'
    ],
    '💖': [
        'Kimaltava sydän',
        ':sparkling_heart:',
        'Sparkle Sydän',
        'Sparkly Sydän',
        'Tähdet Sydän',
        ':pink:',
        'innostunut',
        'kimalle',
        'sydän'
    ],
    '💗': [
        'Kasvava Sydän',
        ':growing_heart:',
        'Useita Sydämiä',
        'Kolmen Sydän',
        ':pink:',
        'hermostunut',
        'innostunut',
        'kasvava',
        'sydämen syke',
        'sydän'
    ],
    '💓': [
        'Syö Sydän',
        ':beating_heart:',
        'Sydän Hälytys',
        'Heartbeat',
        'Wifi Sydän',
        ':pink:',
        'sydän',
        'syke',
        'sykkiä',
        'sykkivä'
    ],
    '💞': [
        'Kehittyvät Sydämet',
        ':revolving_hearts:',
        'Kaksi Sydäntä',
        ':pink:',
        'pyörivä',
        'sydän',
        'toisiaan kiertävät sydämet'
    ],
    '💕': [
        'Kaksi Sydäntä',
        ':two_hearts:',
        'Pienet Sydämet',
        'Kaksi Vaaleanpunaista Sydäntä',
        ':pink:',
        'kaksi',
        'merkkipäivä',
        'rakkaus',
        'sydän',
        'xoxo'
    ],
    '💟': [
        'Sydän Koristelu',
        ':heart_decoration:',
        ':purple:',
        '143',
        'sydän',
        'sydänkoriste',
        'tunne'
    ],
    '❣️': [
        'Sydän Exklamaatio',
        ':heart_exclamation:',
        'Sydän Yläpuolella Pisteet',
        'Punainen sydän kuin Exclamation Mark',
        'Raskas Sydän Exclamation Mark Koriste',
        ':red:',
        'huutomerkki',
        'sydän',
        'sydänhuutomerkki',
        'välimerkit'
    ],
    '💔': [
        'Rikkinäinen Sydän',
        ':broken_heart:',
        'Sydämen Murtuminen',
        'Rikkinäinen',
        'Sydän Rikkinäinen',
        ':red:',
        'särkyä',
        'särkynyt',
        'suru',
        'sydän',
        'tunne',
        'yksin'
    ],
    '❤️‍🩹': [
        'Sydämen Meneminen',
        ':mending_heart:',
        'Kallistettu Sydän',
        'Parantava Sydän',
        'Murtumaton Sydän',
        ':red:',
        'elpyvä',
        'hyvinvoiva',
        'parantuminen',
        'parantuva',
        'parantuva sydän',
        'tervehtyvä',
        'toipuminen'
    ],
    '❤️‍🔥': [
        'Sydän tulessa',
        ':heart_on_fire:',
        ':red:',
        'himo',
        'liekki',
        'palaa',
        'palava sydän',
        'pyhä sydän',
        'rakkaus',
        'sydän'
    ],
    '❤️': [
        'Rakastan Sinua',
        ':red_heart:',
        'Punainen Sydän',
        'Sydän',
        'Rakasta Sydäntä',
        ':red:',
        'punainen',
        'rakkaus',
        'tunne'
    ],
    '🧡': [
        'Oranssi Sydän',
        ':orange_heart:',
        'Rakastan Sinua',
        ':orange:',
        'oranssi',
        'sydän'
    ],
    '💛': [
        'Keltainen Sydän',
        ':yellow_heart:',
        '#1 BF Snapchat',
        'Kultainen Sydän',
        'Rakastan Sinua',
        ':yellow:',
        'keltainen',
        'sydän'
    ],
    '💚': [
        'Vihreä Sydän',
        ':green_heart:',
        'Mustasukkainen Sydän',
        'Rakastan Sinua',
        ':green:',
        'sydän',
        'vihreä'
    ],
    '💙': [
        'Sininen Sydän',
        ':blue_heart:',
        'Rakastan Sinua',
        ':blue:',
        'rakkaus',
        'romanssi',
        'sininen',
        'sydän',
        'tunne'
    ],
    '💜': [
        'Violetti Sydän',
        ':purple_heart:',
        'Rakastan Sinua',
        ':purple:',
        'sydän',
        'violetti'
    ],
    '🖤': [
        'Musta Sydän',
        ':black_heart:',
        'Tumma Sydän',
        'Rakastan Sinua',
        ':black:',
        'musta',
        'sydän'
    ],
    '🤍': [
        'Valkoinen Sydän',
        ':white_heart:',
        'Rakastan Sinua',
        ':white:',
        'sydän',
        'valkoinen'
    ],
    '🤎': [
        'Ruskea Sydän',
        ':brown_heart:',
        'Rakastan Sinua',
        ':brown:',
        'ruskea',
        'sydän'
    ],
    '🩷': [
        'Pinkki sydän',
        ':pink_heart:',
        'I Love You',
        ':pink:',
        'pinkki',
        'rakkaus',
        'söpö',
        'sydän',
        'tunne',
        'tykkäys',
        'vaaleanpunainen'
    ],
    '🩵': [
        'Vaaleansininen sydän',
        ':lightblue_heart:',
        'I Love You',
        ':blue:',
        'rakkaus',
        'sinivihreä',
        'syaani',
        'sydän',
        'tunne',
        'vaaleansininen'
    ],
    '🩶': [
        'Harmaa sydän',
        'Gray Heart',
        ':grey_heart:',
        ':gray_heart:',
        'I Love You',
        ':gray:',
        ':grey:',
        'harmaa',
        'hopea',
        'rakkaus',
        'siniharmaa',
        'sydän',
        'tunne'
    ],
    '💯': [
        'Saavutetut Pisteet',
        ':hundred_points:',
        '100',
        '%',
        'Pidä 100',
        'Täydellinen Pistemäärä',
        'Sata Pisteitä Symboli',
        'pisteet',
        'sata pistettä',
        'täydet'
    ],
    '💬': [
        'Puheen Ilmapallo',
        ':speech_balloon:',
        'Keskustelun Kupla',
        'Puheen Kupla',
        ':white:',
        'ilmapallo',
        'keskustelu',
        'kupla',
        'puhe',
        'puhekupla',
        'sarjakuva'
    ],
    '💭': [
        'Ajatus Ilmapallo',
        ':thought_balloon:',
        'Ajatteleva Kupla',
        'Ajatteli Kupla',
        ':white:',
        'ajatus',
        'ajatuskupla',
        'haaveet',
        'ilmapallo',
        'kupla',
        'sarjakuva'
    ],
    '💤': [
        'Zzz',
        ':zzz:',
        'Nukkumaanmenoaika',
        'Kyllästys',
        'Lepotila',
        'Nukkuva Kyltti',
        'Nukkuva Symboli',
        'sänky',
        'sarjakuva',
        'uni',
        'väsynyt',
        'yö'
    ],
    '♠️': [
        'Spade Puku',
        ':spade_suit:',
        'Spades',
        'Black Spade Suit',
        'kortti',
        'korttipeli',
        'maa',
        'pata'
    ],
    '♥️': [
        'Sydän Puku',
        ':heart_suit:',
        'Kortti Sydämessä',
        'Sydän',
        'Musta Sydän Puku',
        'hertta',
        'kortti',
        'korttipeli',
        'maa'
    ],
    '♦️': [
        'Timantti Puku',
        ':diamond_suit:',
        'Timantit',
        'Musta Timantti Puku',
        'kortti',
        'korttipeli',
        'maa',
        'peli',
        'ruutu',
        'timantti'
    ],
    '♣️': [
        'Klubin Puku',
        ':club_suit:',
        'Klubit',
        'Musta Klubi Puku',
        'kortti',
        'korttipeli',
        'maa',
        'risti'
    ],
    '🏧': [
        'ATM Allekirjoitus',
        ':atm_sign:',
        'ATM',
        'Automatisoitu Telleer Machine',
        ':blue:',
        'automaatti',
        'otto',
        'pankki',
        'pankkiautomaatti'
    ],
    '🎧': [
        'Kuuloke',
        ':headphone:',
        'iPod',
        'Kuulokkeet',
        'korvanappi',
        'nappi',
        'nappikuuloke'
    ],
    '🎵': [
        'Musiikillinen Muistiinpano',
        ':musical_note:',
        'Kahdeksannen Huomautuksen Parametrit',
        'Kavioparit (Beamed Parit)',
        'Musiikin Muistiinpano',
        'musiikki',
        'nuotti'
    ],
    '🎶': [
        'Musikaaliset Muistilaput',
        ':musical_notes:',
        'Musiikki',
        'Musiikin Muistiinpanot',
        'Laulaminen',
        'Useita Muistia Muistia',
        'nuotteja',
        'nuotti'
    ],
    '🔔': [
        'Äänimerkki',
        ':bell:',
        'Liberty Bell',
        'Ringer',
        'Hääkello',
        ':yellow:',
        'ääni',
        'kello',
        'kirkonkello',
        'sointi'
    ],
    '🔕': [
        'Kello ja Slash',
        ':bell_with_slash:',
        'Ilmoitukset',
        'Soittoääni: Ei Käytössä',
        'Mykistetty Kello',
        'Kello peruutus Stroke',
        ':yellow:',
        'äänetön',
        'hiljaisuus',
        'kello',
        'kielto',
        'mykistys'
    ],
    '🔈': [
        'Kaiutin Matala Äänenvoimakkuus',
        ':speaker_low_volum:',
        'Tilavuus',
        'Kaiutin',
        'äänenvoimakkuus',
        'alhainen',
        'hiljainen kaiutin'
    ],
    '🔉': [
        'Kaiutin Keskipitkä Äänenvoimakkuus',
        ':speaker_medium_volume:',
        'Vähennä Äänenvoimakkuutta',
        'Kaiutin Keskipitkällä Äänenvoimakkuudella',
        'One Sound Wave kaiutin',
        'äänenvoimakkuus',
        'äänet',
        'kaiutin',
        'kaiutin normaalilla äänenvoimakkuudella'
    ],
    '🔊': [
        'Kaiutin Korkea Äänenvoimakkuus',
        ':speaker_high_volume:',
        'Lisää Äänenvoimakkuutta',
        'Kolme ääniaaltoa sisältävä kaiutin',
        'äänekäs kaiutin',
        'äänenvoimakkuus',
        'kaiutin',
        'kovempaa',
        'lisää'
    ],
    '🔇': [
        'Mykistetty Kaiutin',
        ':muted_speaker:',
        'Mykistä Äänenvoimakkuus',
        'Kaiutin peruutus Stroke',
        'äänenvoimakkuus',
        'äänetön',
        'hiljaa',
        'kaiutin',
        'mykistys'
    ],
    '📢': [
        'Kovaääninen',
        ':loudspeaker:',
        'Ilmoitus',
        'PA Järjestelmä',
        'Julkinen Osoite Loudkaiutin',
        'ääni',
        'huomio',
        'keskusradio',
        'kova'
    ],
    '⛔': [
        'Ei Merkintää',
        ':no_entry:',
        ':red:',
        'ajosuunta',
        'ei',
        'kielletty',
        'liikenne',
        'sallittu'
    ],
    '🚫': [
        'Kielletty',
        ':prohibited:',
        'Estetty',
        'Ympyrän Takaisinviiva',
        'Ei',
        'Punainen Ympyrä Ristikko',
        'Rajoitettu',
        'Ei Merkintöä',
        ':red:',
        'liikenne',
        'pääsy'
    ],
    '🚳': [
        'Ei Polkupyöriä',
        ':no_bicycles:',
        'Ei Polkupyörien Allekirjoitusta',
        ':red:',
        ':black:',
        'ei polkupyörille',
        'kielletty',
        'liikenne',
        'polkupyörä',
        'polkupyörällä ajo kielletty',
        'pyörä'
    ],
    '🚭': [
        'Ei Tupakointia',
        ':no_smoking:',
        'Ei Tupakointitunnusta',
        ':red:',
        ':black:',
        'kielletty',
        'tupakka',
        'tupakointi'
    ],
    '🚯': [
        'Ei Littering',
        ':no_littering:',
        'Älä Älä Litter Symboli',
        ':red:',
        ':black:',
        'kielletty',
        'roska',
        'roskaaminen kielletty',
        'sotku'
    ],
    '🚱': [
        'Ei-Juotollinen Vesi',
        ':non-potable_water:',
        ':non_potable_water:',
        'Ei Vettä',
        'Ei Juomavettä',
        'Ei-Potable Water Symboli',
        ':red:',
        ':black:',
        'ei juomakelpoinen',
        'juomakelvoton',
        'juominen kielletty',
        'kielto',
        'pilaantunut vesi',
        'vesi',
        'vesi ei juomakelpoista'
    ],
    '🚷': [
        'Ei Jalankulkijoita',
        ':no_pedestrians:',
        'Ei Ihmisiä',
        'Ei Kävely',
        ':red:',
        ':black:',
        'jalankulkija',
        'jalankulku kielletty',
        'kielletty'
    ],
    '🔞': [
        'Ei Alle kahdeksantoista',
        ':no_one_under_18:',
        'NSFW',
        'Ei Yhtään Alle kahdeksantoista Symboli',
        '18',
        ':red:',
        ':black:',
        'ikäraja',
        'ikärajoitus',
        'kielletty',
        'kielletty alaikäisiltä',
        'täysi-ikäinen'
    ],
    '📵': [
        'Ei Matkapuhelimia',
        ':no_mobile_phones:',
        'Ei Solupuhelimia',
        'Ei Puhelimia',
        'Ei Älypuhelimia',
        ':red:',
        ':black:',
        'kielletty',
        'matkapuhelin',
        'puhelin'
    ],
    '☢️': [
        'Säteilyvaara',
        ':radioactive:',
        'Kansainvälinen Säteilymboli',
        'Ydinvoima',
        'Radioaktiivinen Kyltti',
        ':orange:',
        'radioaktiivinen',
        'säteily',
        'vaara',
        'ydinsäteily'
    ],
    '☣️': [
        'Biovaara',
        ':biohazard:',
        'Biovaaran Merkki',
        ':orange:',
        'biologinen',
        'vaara'
    ],
    '⬆️': [
        'Nuolinäppäin Ylöspäin',
        ':up_arrow_button:',
        'Nuoli Pisteytys Ylös',
        'Musta Nuoli Ylöspäin',
        ':blue:',
        'ilmansuunta',
        'nuoli',
        'nuoli ylös',
        'pääilmansuunta',
        'pohjoinen'
    ],
    '↗️': [
        'Nuolinäppäin Oikealle',
        ':up-right_arrow_button:',
        ':up_right_arrow_button:',
        'Vino Oikealle Ylöspäin',
        'Kaakkoinen Nuoli',
        ':blue:',
        'ilmansuunta',
        'koillinen',
        'nuoli',
        'nuoli yläoikealle',
        'väli-ilmansuunta'
    ],
    '➡️': [
        'Nuolinäppäin Oikealle',
        ':right_arrow_button:',
        'Nuoli Osoittaa Oikealle',
        'Musta Oikeakulmainen Nuoli',
        ':blue:',
        'ilmansuunta',
        'itä',
        'nuoli',
        'nuoli oikealle',
        'pääilmansuunta'
    ],
    '↘️': [
        'Alaoikealla Nuolinäppäin',
        ':down-right_arrow_button:',
        ':down_right_arrow_button:',
        'Vino Alas Oikea Nuoli',
        'Kaakkoinen Nuoli',
        ':blue:',
        'ilmansuunta',
        'kaakko',
        'nuoli',
        'nuoli alaoikealle',
        'väli-ilmansuunta'
    ],
    '⬇️': [
        'Nuolinäppäin Alas',
        ':down_arrow_button:',
        'Nuoli Pisteytys Alas',
        'Musta Nuoli Alaspäin',
        ':blue:',
        'etelä',
        'ilmansuunta',
        'nuoli',
        'nuoli alas',
        'pääilmansuunta'
    ],
    '↙️': [
        'Alas Vasen Nuolinäppäin',
        ':down-left_arrow_button:',
        ':down_left_arrow_button:',
        'Vino Alas Vasen Nuoli',
        'Lounainen Nuoli',
        ':blue:',
        'ilmansuunta',
        'lounas',
        'nuoli',
        'nuoli alavasemmalle',
        'väli-ilmansuunta'
    ],
    '⬅️': [
        'Nuolinäppäin Vasemmalle',
        ':left_arrow_button:',
        'Nuoli Osoittaa Vasemmalle',
        'Vasen Musta Nuoli',
        ':blue:',
        'ilmansuunta',
        'länsi',
        'nuoli',
        'nuoli vasemmalle',
        'pääilmansuunta'
    ],
    '↖️': [
        'Ylösvasen Nuolinäppäin',
        ':up-left_arrow_button:',
        ':up_left_arrow_button:',
        'Vino Ylösvasen Nuoli',
        'Lounainen Nuoli',
        ':blue:',
        'ilmansuunta',
        'luode',
        'nuoli',
        'nuoli ylävasemmalle',
        'väli-ilmansuunta'
    ],
    '↕️': [
        'Nuolinäppäin Ylöspäin',
        ':up-down_arrow_button:',
        ':up_down_arrow_button:',
        'Pystysuorat Nuolet',
        'Nuoli Ylös Alas',
        ':blue:',
        'nuoli',
        'nuoli ylös ja alas',
        'suunta'
    ],
    '↔️': [
        'Nuolinäppäin Vasen Oikealle',
        ':left-right_arrow_button:',
        ':left_right_arrow_button:',
        'Vaakasuorat Nuolet',
        'Sivutiet Nuolet',
        'Nuoli Vasemmalle Oikealle',
        ':blue:',
        'nuoli',
        'nuoli oikealle ja vasemmalle',
        'suunta'
    ],
    '↩️': [
        'Oikea Nuoli Kaareva Vasen Painike',
        ':right_arrow_curving_left_button:',
        'Lähetä Vastaus',
        'Vasen Kaareva Nuoli',
        'Vasen nuoli koukulla',
        ':blue:',
        'nuoli',
        'vasemmalle kääntyvä nuoli'
    ],
    '↪️': [
        'Nuolinäppäin Kaaree Oikealle',
        ':left_arrow_curving_right_button:',
        'Sähköposti Eteenpäin',
        'Oikea Kaareva Nuoli',
        'Nuoli oikealla koukulla',
        ':blue:',
        'nuoli',
        'oikea',
        'oikealle kääntyvä nuoli'
    ],
    '⤴️': [
        'Nuolinäppäin Kaaree Ylös',
        ':right_arrow_curving_up_button:',
        'Nuoli Osoittaa Oikealle Sitten Kaareva Ylöspäin',
        ':blue:',
        'nuoli',
        'ylös',
        'ylös kääntyvä nuoli'
    ],
    '⤵️': [
        'Oikea Nuoli Kaareva Alas Painike',
        ':right_arrow_curving_down_button:',
        'Kaareva Nuoli',
        'Nuoli Osoittaa Oikealle Sitten Kaareva Alaspäin',
        ':blue:',
        'alas',
        'alas kääntyvä nuoli',
        'nuoli'
    ],
    '🔃': [
        'Pystysuora Nuolinäppäin Clockwise',
        ':clockwise_vertical_button:',
        'Myötäpäivään alaspäin ja ylöspäin avoimet nuolet',
        ':blue:',
        'myötäpäivään',
        'nuoli',
        'päivitä',
        'pystynuolet myötäpäivään'
    ],
    '🔄': [
        'Vastapäivään Nuolinäppäin',
        ':counterclockwise_button:',
        'Päivitä',
        'Kierrä',
        'Vaihda',
        'Vastapäivään Nuolet',
        'Anticlockwise alaspäin ja ylöspäin avoimet nuolet',
        ':blue:',
        'nuolet vastapäivään',
        'nuoli',
        'uudelleen',
        'vastapäivään'
    ],
    '🔙': [
        'Nuoli Takaisin',
        ':back_arrow:',
        'Takaisin',
        'Takaisin vasemmalla nuoli yläpuolella',
        ':black:',
        'BACK-nuoli',
        'nuoli'
    ],
    '🔚': [
        'Nuoli Lopussa',
        ':end_arrow:',
        'Loppu',
        'Lopeta vasemmalla nuoli yläpuolella',
        ':black:',
        'END-nuoli',
        'lopeta',
        'nuoli'
    ],
    '🔛': [
        'Päällä! Nuoli',
        ':on_arrow:',
        'Päällä',
        'On kanssa Exclamation Mark vasen oikea nuoli yläpuolella',
        ':black:',
        'nuoli',
        'ON!-nuoli'
    ],
    '🔜': [
        'Pian Nuoli',
        ':soon_arrow:',
        'Pian',
        'Pian oikealla nuoli yläpuolella',
        ':black:',
        'nuoli',
        'SOON-nuoli',
        'tulossa'
    ],
    '🔝': [
        'Nuoli Yläpuolella',
        ':top_arrow:',
        'Ylhäällä',
        'Ylhäällä ylös nuoli yläpuolella',
        ':black:',
        'alkuun',
        'nuoli',
        'TOP-nuoli',
        'ylös'
    ],
    '🛐': [
        'Palvonnan paikka',
        ':place_of_worship:',
        'Uskonnollinen Rakentaminen',
        ':purple:',
        'palvonta',
        'palvontapaikka',
        'pyhä rakennus',
        'pyhäkkö',
        'uskonto'
    ],
    '⚛️': [
        'Atomin Symboli',
        ':atom_symbol:',
        ':purple:',
        'ateisti',
        'atomi'
    ],
    '🕉️': [
        'Om Symboli',
        ':om_symbol:',
        'Om',
        'Aumkara',
        'Omkara',
        'Pranava',
        ':purple:',
        'hindu',
        'hindulaisuus',
        'om-tavu',
        'symboli',
        'tavu',
        'uskonto'
    ],
    '✡️': [
        'Daavidin tähti',
        ':star_of_david:',
        'Magen David',
        ':purple:',
        'Daavid',
        'daavidintähti',
        'juutalaisuus',
        'tähti',
        'uskonto'
    ],
    '☸️': [
        'Dharman pyörä',
        ':wheel_of_dharma:',
        'Helmi',
        ':purple:',
        'buddha',
        'buddhalaisuus',
        'dharma',
        'dharma-pyörä',
        'pyörä',
        'ratas',
        'uskonto'
    ],
    '☯️': [
        'Jin ja jang',
        ':yin_yang:',
        ':purple:',
        'jang',
        'jin',
        'tao',
        'taolaisuus',
        'uskonto',
        'vaikea'
    ],
    '✝️': [
        'Latinalainen Risti',
        ':latin_cross:',
        'Kristillinen Risti',
        ':purple:',
        'kristinusko',
        'risti',
        'uskonto'
    ],
    '☦️': [
        'Ortodoksinen Risti',
        ':orthodox_cross:',
        ':purple:',
        'kristinusko',
        'ortodoksiristi',
        'ortodoksisuus',
        'risti',
        'uskonto'
    ],
    '☪️': [
        'Tähti ja puolikuu',
        ':star_and_crescent:',
        ':purple:',
        'islam',
        'kuu',
        'kuunsirppi ja tähti',
        'muslimi',
        'tähti',
        'uskonto'
    ],
    '☮️': [
        'Rauhan Symboli',
        ':peace:',
        'Rauhan Allekirjoitus',
        ':purple:',
        'rauha',
        'rauhansymboli',
        'symboli'
    ],
    '🕎': [
        'MenoraName',
        ':menorah:',
        'Candelabrum',
        'Kynttilät',
        'Chanukia',
        'Menorah yhdeksän haaran kanssa',
        ':purple:',
        'juutalaisuus',
        'kynttilä',
        'menora',
        'seitsenhaarainen',
        'uskonto'
    ],
    '🔯': [
        'Pilkullinen Kuusipisteinen Tähti',
        ':dotted_six-pointed_star:',
        ':dotted_six_pointed_star:',
        'Kuusi Pointed tähti keskipisteellä',
        ':purple:',
        'kuusisakarainen tähti pisteellä',
        'onnentähti',
        'tähti',
        'uskonto'
    ],
    '🪯': [
        'Khanda',
        ':khanda:',
        'Sikhism',
        ':purple:',
        'khalsa',
        'sikhi',
        'sikhiläinen',
        'sikhismi',
        'symboli',
        'uskonto',
        'veljeys'
    ],
    '⏸️': [
        'Pysäytä',
        ':pause_button:',
        'Pause',
        'bar',
        'button',
        'double',
        'vertical',
        '2',
        'nappi',
        'painike',
        'palkki',
        'tauko'
    ],
    '⏺️': [
        'Tallenna',
        ':record_button:',
        'Record',
        'button',
        'circle',
        'äänitä',
        'nappi',
        'nauhoita',
        'painike',
        'ympyrä'
    ],
    '♈': [
        'Oinas',
        ':aries:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'oinas-merkki'
    ],
    '♉': [
        'Härkä-merkki',
        ':taurus:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'härkä',
        'horoskooppi',
        'horoskooppimerkki'
    ],
    '♊': [
        'Kaksonen-merkki',
        ':gemini:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'kaksonen',
        'kaksoset'
    ],
    '♋': [
        'Syöpä',
        ':cancer:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'rapu',
        'rapu-merkki'
    ],
    '♌': [
        'Leijona-merkki',
        ':leo:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'leijona'
    ],
    '♍': [
        'Neitsyt',
        ':virgo:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'neitsyt-merkki'
    ],
    '♎': [
        'Vaakat',
        ':libra:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'Libra',
        'vaaka',
        'vaaka-merkki'
    ],
    '♏': [
        'Skorpio',
        ':scorpio:',
        ':zodiac:',
        'Skorpius',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'skorpioni',
        'skorpioni-merkki'
    ],
    '♐': [
        'Jousimies-merkki',
        ':sagittarius:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'jousimies'
    ],
    '♑': [
        'Kauris',
        ':capricorn:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'kauris-merkki'
    ],
    '♒': [
        'Vesimies',
        ':aquarius:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'vesimies-merkki'
    ],
    '♓': [
        'Kalat-merkki',
        ':pisces:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'kalat'
    ],
    '⛎': [
        'Käärmeenkantaja',
        ':ophiuchus:',
        ':zodiac:',
        'Zodiaakki',
        ':purple:',
        'horoskooppi',
        'horoskooppimerkki',
        'käärme',
        'ophiuchus',
        'tähtikuvio'
    ],
    '⏭️': [
        'Ohita Eteenpäin -symboli',
        'Musta Oikea-pisteinen kaksoiskolmio pystysuoralla palkilla',
        ':skip_forward_button:',
        'Seuraava Kappaleen Painike',
        ':blue:',
        'eteen',
        'kolmiot',
        'nappi',
        'painike',
        'seuraava',
        'seuraava kappale',
        'siirry'
    ],
    '⏮️': [
        'Ohita Taaksepäin',
        'Musta vasemmanpuoleinen kaksoiskolmio ja pystysuora palkki',
        ':skip_backward_button:',
        'Viimeisin Kappaleen Painike',
        'Edellinen Kappale',
        ':blue:',
        'edellinen',
        'kolmiot',
        'nappi',
        'painike',
        'siirry',
        'taakse'
    ],
    '⏯️': [
        'Toista tai keskeytä painike',
        'Musta Oikea-pisteinen kolmio kaksinkertaisella pystysuoralla',
        ':play_button:',
        ':pause_button:',
        ':play_or_pause_button:',
        'Pelaa Symboli',
        'Keskeytä Symboli',
        ':blue:',
        'aloita',
        'kolmio',
        'nappi',
        'painike',
        'pysäytä',
        'tauko',
        'toista/pysäytä',
        'toisto'
    ],
    '🔀': [
        'Sekoita Kappaleiden Painike',
        ':shuffle_tracks_button:',
        'Kierretyt Oikeanpuoleiset Nuolet',
        ':blue:',
        'nappi',
        'nuoli',
        'painike',
        'ristissä',
        'sekoitus'
    ],
    '🔁': [
        'Toista Painike',
        ':repeat_button:',
        'Silmukan Symboli',
        'Yritä Uudelleen',
        'Kelloittain oikeanpuoleiset ja vasen avoimet nuolet',
        ':blue:',
        'myötäpäivään',
        'nappi',
        'nuoli',
        'painike',
        'toista uudelleen',
        'uudestaan'
    ],
    '🔂': [
        'Toista Yksi Painike',
        ':repeat_single_button:',
        'Nuolet Numerolla 1',
        'Silmukka Kerran Symboli',
        'Toista Yksi Kappaleen Symboli',
        'Kelloittain oikeanpuoleiset ja vasen avoin ympyrä nuolet Circled yksi peitto',
        ':blue:',
        'kerran',
        'myötäpäivään',
        'nappi',
        'nuoli',
        'painike',
        'toista kerran'
    ],
    '▶️': [
        'Toista Painike',
        ':play_button:',
        'Oikea Kolmio',
        'Oikeanpuoleinen Kolmio',
        'Musta Oikea-Pisteen Kolmio',
        ':blue:',
        'aloita',
        'kolmio',
        'nappi',
        'oikealle',
        'painike',
        'toista',
        'toisto'
    ],
    '◀️': [
        'Käänteinen Painike',
        ':reverse_button:',
        'Vasen Kolmio',
        'Vasen Pisteytys Kolmio',
        'Musta Vasen Pisteytys Kolmio',
        ':blue:',
        'kelaa hitaasti taakse',
        'kelaus',
        'kolmio',
        'nappi',
        'painike',
        'taakse'
    ],
    '🔼': [
        'Ylöspäin Painike',
        ':upwards_button:',
        'Ylös Kolmio',
        'Yläpisteytys Kolmio',
        'Ylös-Pisteytys Pieni Punainen Kolmio',
        ':blue:',
        'kolmio',
        'nappi',
        'painike',
        'ylös'
    ],
    '🔽': [
        'Alaspäin -Painike',
        ':downwards_button:',
        'Alas Kolmio',
        'Down Pisteytys Kolmio',
        'Ala-Pisteytys Pieni Punainen Kolmio',
        ':blue:',
        'alas',
        'kolmio',
        'nappi',
        'painike'
    ],
    '⏩': [
        'Pika-Eteenpäin -Painike',
        ':fast-forward_button:',
        ':fast_forward_button:',
        'Nopea Eteenpäin',
        'Nopea Eteenpäin -Symboli',
        'Musta Oikea-Pisteytys Kaksoiskolmio',
        ':blue:',
        '2',
        'eteen',
        'kelaa eteenpäin',
        'kelaus',
        'nappi',
        'nuoli',
        'painike'
    ],
    '⏪': [
        'Kelaa taaksepäin',
        ':fast_reverse_button:',
        'Rewind',
        'Rewind Symboli',
        'Musta Vasemmanpuoleinen Kaksoiskolmio',
        ':blue:',
        '2',
        'kelaus',
        'nappi',
        'nuoli',
        'painike',
        'taakse'
    ],
    '⏫': [
        'Nopea Ylös -Painike',
        ':fast_up_button:',
        'Kaksinkertaisen Kolmion Ylös',
        'Musta Ylöspäin Kaksoiskolmio',
        ':blue:',
        '2',
        'kolmio',
        'nappi',
        'nopeasti ylös',
        'painike',
        'ylös'
    ],
    '⏬': [
        'Nopea Alas Painike',
        ':fast_down_button:',
        'Down Pisteytys Kaksoiskolmio',
        'Musta Alas Pisteytys Kaksoiskolmio',
        ':blue:',
        '2',
        'alas',
        'kolmio',
        'nappi',
        'nopeasti alas',
        'painike'
    ],
    '⏹️': [
        'Pysäytä Painike',
        ':stop_button:',
        'Pysäytä',
        'Pysäytä Symboli',
        'Musta neliö pysäyttääksesi',
        ':blue:',
        'lopeta',
        'nappi',
        'neliö',
        'painike'
    ],
    '⏏️': [
        'Poista Painike',
        ':eject_button:',
        'Eject Symbol',
        ':blue:',
        'anna',
        'avaus',
        'nappi',
        'painike',
        'poista'
    ],
    '🎦': [
        'Elokuva',
        ':cinema_button:',
        'Elokuva Näyttö',
        'Elokuvat',
        'Elokuvan Symboli',
        'Nauhoitetaan',
        ':blue:',
        'kamera',
        'kuvata',
        'video',
        'videokuva'
    ],
    '📶': [
        'Antennin Baarit',
        ':antenna_bars_button:',
        'Vastaanottopalkkit',
        'Signaalin Vahvuus',
        'Stairs',
        'Signaalin Vahvuus Symboli',
        'Antenni ja tangot',
        ':blue:',
        'kenttä',
        'kuuluvuus',
        'kuuluvuuspalkit',
        'matkapuhelin',
        'palkki',
        'puhelin',
        'signaali'
    ],
    '✖️': [
        'Kerrotaan',
        ':multiply:',
        'Kerrat',
        'Kerroksen Symboli',
        'Raskas Kerros X',
        ':black:',
        '×',
        'kertolasku',
        'kertomerkki',
        'merkki',
        'peruuta',
        'x'
    ],
    '➕': [
        'Plusmerkki',
        ':plus:',
        'Plus Symboli',
        'Raskas Plus -kyltti',
        ':black:',
        '+',
        'matematiikka',
        'plus'
    ],
    '➖': [
        'Miinusmerkki',
        ':minus:',
        'Minus Symbol',
        'Raskas Minus Allekirjoitus',
        ':black:',
        '-',
        'matematiikka',
        'miinus',
        'vähennys'
    ],
    '➗': [
        'Jaa',
        ':divide:',
        'Divisioonan Symboli',
        'Raskas Division Allekirjoitus',
        ':black:',
        '/',
        'jako',
        'jakomerkki',
        'jakoviiva',
        'matematiikka'
    ],
    '🟰': [
        'Raskas Yhtäsuuri Allekirjoitus',
        ':heavy_equals_sign:',
        'Yhtäsuuri',
        'Tulos',
        ':black:',
        'matematiikka',
        'paksu yhtäsuuruusmerkki',
        'vastaus',
        'yhtä kuin',
        'yhtäsuuruus'
    ],
    '♾️': [
        'Loputon',
        ':infinity:',
        'Pysyvä Paperimerkki',
        'ääretön',
        'äärettömyys',
        'aina',
        'ikuinen',
        'rajaton',
        'universaali'
    ],
    '‼️': [
        'Kaksinkertaisen Exklamaation Merkki',
        ':double_exclamation_mark:',
        'Punainen Kaksinkertainen Exklamaatio Merkki',
        ':red:',
        '2',
        'huutomerkki',
        'kaksoishuutomerkki',
        'merkki',
        'välimerkki'
    ],
    '⁉️': [
        'Exklamaation Kysymysmerkki',
        ':exclamation_question_mark:',
        'Punainen Exclamation Mark ja kysymysmerkki',
        ':red:',
        '2',
        'huuto-kysymysmerkki',
        'huutomerkki',
        'kysymysmerkki',
        'merkki',
        'välimerkki'
    ],
    '❓': [
        'Kysymys Merkki',
        ':question_mark:',
        'Punainen Kysymysmerkki',
        'Musta Kyselymerkki Koriste',
        ':red:',
        'kysymysmerkki',
        'merkki',
        'välimerkki'
    ],
    '❔': [
        'Valkoinen Kysymysmerkki',
        ':white_question_mark:',
        ':question_mark:',
        'Valkoinen Kysymys Merkitse Koriste',
        ':white:',
        'kysymysmerkki',
        'merkki',
        'välimerkki'
    ],
    '❗': [
        'Exklamaation Merkki',
        ':exclamation_mark:',
        'Punaisen Exklamaation Merkki',
        'Raskas Exclamation Mark Symboli',
        ':red:',
        'huutomerkki',
        'merkki',
        'välimerkki'
    ],
    '❕': [
        'Valkoinen Exklamaation Merkki',
        ':white_exclamation_mark:',
        ':exclamation_mark:',
        'Valkoinen Exclamation Mark Koriste',
        ':white:',
        'huutomerkki',
        'merkki',
        'välimerkki',
        'valkoinen'
    ],
    '⭕': [
        'Ontto Punainen Ympyrä',
        ':hollow_red_circle:',
        'Ympyrä',
        'Oikea',
        'Punainen Ympyrä',
        'Ympyrän Merkki',
        'Raskas Suuri Ympyrä',
        ':red:',
        'O',
        'suuri ympyrä'
    ],
    '☑️': [
        'Tarkista laatikko tarkistetulla',
        ':check_box_with_check:',
        'V',
        'Valintaruutu',
        'Tarkista Merkitse Kohteeseen',
        'Tarkistettu Ballot Box',
        'merkki',
        'punainen valintamerkki',
        'rasti',
        'tarkistusmerkki'
    ],
    '✔️': [
        'Tarkista Merkki',
        ':check_mark:',
        'V',
        'Tarkista',
        'Kerää',
        'Checkmark',
        'Raskas Tarkastusmerkki',
        ':black:',
        'merkki',
        'oikein',
        'paksu valintamerkki',
        'tarkistusmerkki',
        'valintamerkki'
    ],
    '❌': [
        'Ristijälki',
        ':cross_mark:',
        'Risti',
        'X',
        ':red:',
        'kertolasku',
        'merkki',
        'peruuta',
        'punainen rastimerkki'
    ],
    '✅': [
        'Tarkista Merkkipainike',
        ':check_mark_button:',
        'V',
        'Vihreä Tarkista Merkki',
        'Vihreä Tick',
        'Tarkista Merkki',
        'Valkoinen Raskas Tarkastusmerkki',
        ':green:',
        'merkki',
        'oikein',
        'rasti',
        'tarkistusmerkki',
        'valkoinen valintamerkki',
        'valmis'
    ],
    '❎': [
        'Ristijäljen Painike',
        ':cross_mark_button:',
        'Risti',
        'X',
        'X Merkki',
        'Negatiivinen Ristimerkki',
        ':green:',
        'kertolasku',
        'laatikko',
        'merkki',
        'peruuta',
        'rastimerkki'
    ],
    '#️⃣': [
        'Näppäimistön Numero Allekirjoitus',
        ':hash_key:',
        '#',
        'Hash Key',
        'Hashtag',
        'Lokakuutio',
        'Pound Key',
        'Numero Allekirjoitus',
        ':blue:',
        'näppäin'
    ],
    '*️⃣': [
        'Näppäin: *',
        ':asterisk:',
        'Tähden Näppäinkorkki',
        ':blue:',
        'näppäin'
    ],
    '0️⃣': [
        'Numero 0',
        ':number_0:',
        'Keycap Digit Zero',
        '0',
        'näppäin',
        'nolla'
    ],
    '1️⃣': [
        'Numero 1',
        ':number_1:',
        'Keycap Digit One',
        '1',
        'näppäin',
        'yksi'
    ],
    '2️⃣': [
        'Numero 2',
        ':number_2:',
        'Keycap Digit 2',
        '2',
        'kaksi',
        'näppäin'
    ],
    '3️⃣': [
        'Numero 3',
        ':number_3:',
        'Keycap Digit Kolme',
        '3',
        'kolme',
        'näppäin'
    ],
    '4️⃣': [
        'Numero 4',
        ':number_4:',
        'Keycap Digit Neljä',
        '4',
        'näppäin',
        'neljä'
    ],
    '5️⃣': [
        'Numero 5',
        ':number_5:',
        'Keycap Digit Five',
        '5',
        'näppäin',
        'viisi'
    ],
    '6️⃣': [
        'Numero 6',
        ':number_6:',
        'Keycap Digit Kuusi',
        '6',
        'kuusi',
        'näppäin'
    ],
    '7️⃣': [
        'Numero 7',
        ':number_7:',
        'Keycap Digit Seven',
        '7',
        'näppäin',
        'seitsemän'
    ],
    '8️⃣': [
        'Numero 8',
        ':number_8:',
        'Keycap Digit Eight',
        '8',
        'kahdeksan',
        'näppäin'
    ],
    '9️⃣': [
        'Numero 9',
        ':number_9:',
        'Keycap Digit Yhdeksän',
        '9',
        'näppäin',
        'yhdeksän'
    ],
    '🔟': [
        'Numero 10',
        ':number_10:',
        'Keycap: 10',
        '10',
        'Keycap Digit Kymmenen',
        'näppäin'
    ],
    '🔠': [
        'Syötä isoja kirjaimia',
        ':input_latin_uppercase:',
        'ABCD',
        'Isot',
        'Sisääntulon symboli isoille kirjaimille',
        'Sisääntulon tunnus latinalaiselle pääkirjalle',
        ':blue:',
        'aakkoset',
        'kirjaimet',
        'latinalaiset',
        'syötä'
    ],
    '🔡': [
        'Syötä pieniä kirjaimia',
        ':input_latin_lowercase:',
        'abcd',
        'Pienet Kirjaimet',
        'Sisääntulon tunnus pienikokoisille kirjaimille',
        'Syöttötunnuksen latinalaiseen pieneen kirjaimeen',
        ':blue:',
        'aakkoset',
        'kirjaimet',
        'latinalaiset',
        'pienet',
        'syötä'
    ],
    '🔢': [
        'Syötä numeroja',
        ':input_numbers:',
        '1234',
        'Numerot',
        'Numeric Input',
        'Numeroiden sisääntulon tunnus',
        ':blue:',
        'syötä'
    ],
    '🔣': [
        'Sisääntulon symboli symbolit',
        ':input_symbols:',
        'Symbolit',
        'Symboli Sisääntulo',
        ':blue:',
        'merkit',
        'syötä',
        'syötä merkkejä'
    ],
    '🔤': [
        'Syötä kirjaimia',
        ':input_latin_letters:',
        'abc',
        'Aakkoset',
        'Kirjaimet',
        'Sisääntulon tunnus kirjaimille',
        'Sisääntulon tunnus latinalaisissa kirjaimissa',
        ':blue:',
        'latinalaiset',
        'syötä'
    ],
    '🅰️': [
        'A Painike (loodityyppi)',
        ':a_blood:',
        'Veren Tyyppi A',
        'Kirje A',
        'Negatiivinen Latinalaisen Pääoman Kirje A',
        ':red:',
        'a',
        'A-veriryhmä',
        'veriryhmä'
    ],
    '🆎': [
        'Ab-Painike (loodityyppi)',
        ':ab_blood:',
        'Kirjaimet AB',
        'Verityyppi AB',
        'Negatiivinen Squared AB',
        ':red:',
        'ab',
        'AB-veriryhmä',
        'veriryhmä'
    ],
    '🅱️': [
        'B Painike (loodityyppi)',
        ':b_blood:',
        'Kirje B',
        'Verityyppi B',
        'Negatiivinen Latinalaisen Pääoman Kirje B',
        ':red:',
        'b',
        'B-veriryhmä',
        'veriryhmä'
    ],
    '🆑': [
        'CL Painike',
        ':cl_button:',
        'Tyhjennä',
        'Tyhjennä Painike',
        'CL Allekirjoitus',
        'Neliöity CL',
        'Kirjaimet CL',
        ':red:',
        'cl',
        'kumita',
        'pyyhi',
        'pyyhi-näppäin'
    ],
    '🆒': [
        'Viileä Painike',
        ':cool_button:',
        'Kylmä Neliö',
        'Viileä Kyltti',
        'Squared Cool',
        ':blue:',
        'COOL',
        'laatikko',
        'siistiä',
        'teksti'
    ],
    '🆓': [
        'Ilmainen Painike',
        ':free_button:',
        'Ilmainen',
        'Ilmainen Allekirjoitus',
        'Neliöity Vapaa',
        ':blue:',
        'FREE',
        'laatikko',
        'painike',
        'teksti',
        'vapaa'
    ],
    'ℹ️': [
        'Tiedot',
        ':info_button:',
        'Tietoa',
        'Pienet Kirjaimet I',
        'Matkailun Tiedot',
        'Tiedon Lähde',
        ':blue:',
        'i',
        'info',
        'info-piste',
        'tietoja'
    ],
    '🆔': [
        'Tunnuksen Painike',
        ':id_button:',
        'ID',
        'Tunnistaminen',
        'Tunniste Allekirjoitus',
        'Neliön Tunnus',
        ':purple:',
        'henkilöllisyystodistus',
        'identiteetti'
    ],
    '🆕': [
        'Uusi Painike',
        ':new_button:',
        'Uusi',
        'Uusi Allekirjoitus',
        'Neliöity Uusi',
        ':blue:',
        'laatikko',
        'NEW',
        'painike',
        'teksti',
        'uutta'
    ],
    '🅾️': [
        'O Painike (loodityyppi)',
        ':0_blood:',
        'Veren Tyyppi O',
        '0',
        'Negatiivinen Latinalaisen Pääoman Kirje',
        'Kirjain O',
        ':red:',
        'o',
        'O-veriryhmä',
        'veriryhmä'
    ],
    '🆗': [
        'OK Painike',
        ':ok_button:',
        'OK',
        'Okei',
        'Neliö',
        'OK Allekirjoitus',
        'Neliöity OK',
        ':blue:',
        'laatikko',
        'okay',
        'selvä'
    ],
    '🅿️': [
        'P Painike',
        ':p_button:',
        ':parking_sign:',
        'Pysäköinti Allekirjoitus',
        'Negatiivinen Latinalaisen Pääoman Kirje',
        'Kirje P',
        ':blue:',
        'merkki',
        'P',
        'parkkipaikka',
        'pysäköinti'
    ],
    '🆘': [
        'Sos Painike',
        ':sos_button:',
        'Hätäsignaali',
        'Hätätila',
        'SOS',
        'Sos Allekirjoitus',
        'Neliöidyt SOS',
        'Ohje',
        ':red:',
        'apua',
        'hätämerkki',
        'merkki'
    ],
    '🆙': [
        'Ylhäältä! Painike',
        ':up_button:',
        'Taso Ylös',
        'Ylös',
        'Ylös Allekirjoitus',
        'Squared Up with Exclamation Mark',
        ':blue:',
        'huutomerkki',
        'merkki',
        'päivitys',
        'up',
        'UP!',
        'uutta'
    ],
    '🆚': [
        'VS -painike',
        ':vs_button:',
        'Neljäs Vs',
        ':orange:',
        'merkki',
        'versus',
        'vs'
    ],
    '🆖': [
        'Ng Painike',
        ':ng_button:',
        'Neliöity NG',
        'Ei Hyvä Allekirjoitus',
        'Ei Hyvä',
        ':ng:',
        'Blooper',
        ':blue:',
        'good',
        'moka',
        'ng',
        'no',
        'teksti'
    ],
    '🔴': [
        'Punainen Ympyrä',
        ':red_circle:',
        'Suuri Punainen Ympyrä',
        ':red:',
        'muoto',
        'punainen',
        'ympyrä'
    ],
    '🟠': [
        'Oranssi Ympyrä',
        ':orange_circle:',
        'Suuri Oranssi Ympyrä',
        ':orange:',
        'oranssi',
        'ympyrä'
    ],
    '🟡': [
        'Keltainen Ympyrä',
        ':yellow_circle:',
        'Suuri Keltainen Ympyrä',
        ':yellow:',
        'keltainen',
        'ympyrä'
    ],
    '🟢': [
        'Vihreä Ympyrä',
        ':green_circle:',
        'Suuri Vihreä Ympyrä',
        ':green:',
        'vihreä',
        'ympyrä'
    ],
    '🔵': [
        'Sininen Ympyrä',
        ':blue_circle:',
        'Suuri Sininen Ympyrä',
        ':blue:',
        'muoto',
        'sininen',
        'ympyrä'
    ],
    '🟣': [
        'Violetti Ympyrä',
        ':purple_circle:',
        'Suuri Violetti Ympyrä',
        ':purple:',
        'violetti',
        'ympyrä'
    ],
    '🟤': [
        'Ruskea Ympyrä',
        ':brown_circle:',
        'Suuri Ruskea Ympyrä',
        ':brown:',
        'ruskea',
        'ympyrä'
    ],
    '⚫': [
        'Musta Ympyrä',
        ':black_circle:',
        'Keskikokoinen Musta Ympyrä',
        ':black:',
        'muoto',
        'musta',
        'ympyrä'
    ],
    '⚪': [
        'Valkoinen Ympyrä',
        ':white_circle:',
        'Keskikokoinen Valkoinen Ympyrä',
        ':white:',
        'muoto',
        'ympyrä'
    ],
    '🟥': [
        'Punainen Neliö',
        ':red_square:',
        'Suuri Punainen Neliö',
        ':red:',
        'neliö',
        'punainen'
    ],
    '🟧': [
        'Oranssi Neliö',
        ':orange_square:',
        'Suuri Oranssi Neliö',
        ':orange:',
        'neliö',
        'oranssi'
    ],
    '🟨': [
        'Keltainen Neliö',
        ':yellow_square:',
        'Suuri Keltainen Neliö',
        ':yellow:',
        'keltainen',
        'neliö'
    ],
    '🟩': [
        'Vihreä Neliö',
        ':green_square:',
        'Suuri Vihreä Neliö',
        ':green:',
        'neliö',
        'vihreä'
    ],
    '🟦': [
        'Sininen Neliö',
        ':blue_square:',
        'Suuri Sininen Neliö',
        ':blue:',
        'neliö',
        'sininen'
    ],
    '🟪': [
        'Violetti Neliö',
        ':purple_square:',
        'Suuri Violetti Neliö',
        ':purple:',
        'neliö',
        'violetti'
    ],
    '🟫': [
        'Ruskea Neliö',
        ':brown_square:',
        'Suuri Ruskea Neliö',
        ':brown:',
        'neliö',
        'ruskea'
    ],
    '⬛': [
        'Musta Suuri Neliö',
        ':black_large_square:',
        ':black:',
        'iso musta neliö',
        'muoto',
        'neliö'
    ],
    '⬜': [
        'Valkoinen Suuri Neliö',
        ':white_large_square:',
        ':white:',
        'iso valkoinen neliö',
        'muoto',
        'neliö',
        'valkoinen'
    ],
    '◼️': [
        'Musta Keskikokoinen Neliö',
        ':black_medium_square:',
        ':black:',
        'keskikokoinen musta neliö',
        'muoto',
        'neliö'
    ],
    '◻️': [
        'Valkoinen Keskikokoinen Neliö',
        ':white_medium_square:',
        ':white:',
        'keskikokoinen valkoinen neliö',
        'muoto',
        'neliö'
    ],
    '◾': [
        'Musta Keskikokoinen Pieni Neliö',
        ':black_medium_small_square:',
        ':black:',
        'muoto',
        'musta',
        'neliö',
        'pienehkö musta neliö'
    ],
    '◽': [
        'Valkoinen Keskikokoinen Pieni Neliö',
        ':white_medium_small_square:',
        ':white:',
        'muoto',
        'neliö',
        'pienehkö valkoinen neliö',
        'valkoinen'
    ],
    '▪️': [
        'Musta Pieni Neliö',
        ':black_small_square:',
        ':black:',
        'muoto',
        'musta',
        'neliö',
        'pieni musta neliö'
    ],
    '▫️': [
        'Valkoinen Pieni Neliö',
        ':white_small_square:',
        ':white:',
        'muoto',
        'neliö',
        'pieni valkoinen neliö',
        'valkoinen'
    ],
    '💠': [
        'Timantti muoto, jossa Dot sisällä',
        ':diamond_shape_with_dot:',
        'Ruoansulatus',
        'Timantti Kukka',
        'Kavaiji',
        'kukka',
        'muoto',
        'vinoneliö',
        'vinoneliö/kukka'
    ],
    '🔶': [
        'Suuri Oranssi Timantti',
        ':large_orange_diamond:',
        ':orange:',
        'iso oranssi vinoneliö',
        'muoto',
        'oranssi',
        'vinoneliö'
    ],
    '🔷': [
        'Suuri Sininen Timantti',
        ':large_blue_diamond:',
        ':blue:',
        'iso sininen vinoneliö',
        'muoto',
        'sininen',
        'vinoneliö'
    ],
    '🔸': [
        'Pieni Oranssi Timantti',
        ':small_orange_diamond:',
        ':orange:',
        'muoto',
        'oranssi',
        'pieni oranssi vinoneliö',
        'vinoneliö'
    ],
    '🔹': [
        'Pieni Sininen Timantti',
        ':small_blue_diamond:',
        ':blue:',
        'muoto',
        'pieni sininen vinoneliö',
        'sininen',
        'vinoneliö'
    ],
    '🔺': [
        'Punainen Kolmio Pointed Ylös',
        ':red_triangle_pointed_up:',
        'Ylös Pisteytys Punainen Kolmio',
        ':red:',
        'kolmio',
        'muoto',
        'punainen',
        'punainen kolmio kärki ylös'
    ],
    '🔻': [
        'Punainen Kolmio Pointed Alas',
        ':red_triangle_pointed_down:',
        'Down Pisteytys Punainen Kolmio',
        ':red:',
        'kolmio',
        'muoto',
        'punainen',
        'punainen kolmio kärki alas'
    ],
    '🔳': [
        'Valkoinen Neliön Painike',
        ':white_square_button:',
        ':white:',
        ':black:',
        'muoto',
        'neliö',
        'valinta',
        'valintaruutu',
        'valkoinen neliöruutu'
    ],
    '🔲': [
        'Musta Neliöpainike',
        ':black_square_button:',
        ':white:',
        ':black:',
        'muoto',
        'musta neliöruutu',
        'neliö',
        'valinta',
        'valintaruutu'
    ],
    '©️': [
        'Tekijänoikeus',
        ':copyright:',
        ':c:',
        'Tekijänoikeus Allekirjoitus',
        'C',
        'tekijänoikeusmerkki'
    ],
    '®️': [
        'Rekisteröity',
        ':registered:',
        ':r:',
        'Rekisteröity Allekirjoitus',
        'R',
        'rekisteröity-merkki'
    ],
    '™️': [
        'Kauppanimi',
        ':trade_mark:',
        ':tm:',
        'Tavaramerkki',
        'Tavaramerkin Allekirjoitus',
        'merkki',
        'TM'
    ],
    '🛅': [
        'Vasen Matkatavarat',
        ':left_luggage:',
        'Pussi Avain',
        'Lukitut Matkalaukut',
        ':blue:',
        'matkatavarat',
        'säilytys',
        'säilytyslokero',
        'tavarasäilytys'
    ],
    '🛄': [
        'Matkatavaroiden Lunastaminen',
        ':baggage_claim:',
        ':blue:',
        'hihna',
        'luovutus',
        'matkatavarat'
    ],
    '🛃': [
        'Tulli',
        ':customs:',
        ':blue:',
        'paketti'
    ],
    '🛂': [
        'Passin Valvonta',
        ':passport_control:',
        'Reunan Ohjaus',
        ':blue:',
        'passi',
        'passintarkastus',
        'tarkastus'
    ],
    '🛜': [
        'Langaton',
        ':wireless:',
        ':wifi:',
        ':wi_fi:',
        'Wifi',
        'wi-fi',
        'wireless connection',
        ':blue:',
        'internet',
        'laajakaista',
        'netti',
        'symboli',
        'tietokone',
        'verkko'
    ],
    '🚰': [
        'Potable Water Symboli',
        ':potable_water_symbol:',
        'Joni',
        'Juudas',
        'Vesi Napautus',
        'Vesihuolto',
        'hana',
        'juoma',
        'juomakelpoista vettä',
        'juomavesi',
        'juotava',
        'vesi'
    ],
    '🇦': [
        'Kirje A',
        ':letter_a:',
        ':a:',
        'Alueellisen Indikaattorin Tunnuskirjain A'
    ],
    '🇧': [
        'Kirje B',
        ':letter_b:',
        ':b:',
        'Alueellisen Indikaattorin Merkkikirje B'
    ],
    '🇨': [
        'Kirje C',
        ':letter_c:',
        ':c:',
        'Alueellisen Indikaattorin Merkkikirjain C'
    ],
    '🇩': [
        'Kirje D',
        ':letter_d:',
        ':d:',
        'Alueellisen Indikaattorin Tunnuskirjain D'
    ],
    '🇪': [
        'Kirje E',
        ':letter_e:',
        ':e:',
        'Alueellisen Indikaattorin Merkkikirjain E'
    ],
    '🇫': [
        'Kirje F',
        ':letter_f:',
        ':f:',
        'Alueellisen Indikaattorin Merkkikirjain F'
    ],
    '🇬': [
        'Kirje G',
        ':letter_g:',
        ':g:',
        'Alueellisen Indikaattorin Tunnuskirjain G'
    ],
    '🇭': [
        'Kirje H',
        ':letter_h:',
        ':h:',
        'Alueellisen Indikaattorin Tunnuskirjain H'
    ],
    '🇮': [
        'Kirje I',
        ':letter_i:',
        ':i:',
        'Alueellisen Indikaattorin Merkkikirjain I'
    ],
    '🇯': [
        'Kirje J',
        ':letter_j:',
        ':j:',
        'Alueellinen Indikaattori Symbol Letter J'
    ],
    '🇰': [
        'Kirje K',
        ':letter_k:',
        ':k:',
        'Alueellinen Indikaattori Symbol Letter K'
    ],
    '🇱': [
        'Kirjain L',
        ':letter_l:',
        ':l:',
        'Alueellisen Indikaattorin Merkkikirjain L'
    ],
    '🇲': [
        'Kirje M',
        ':letter_m:',
        ':m:',
        'Alueellisen Indikaattorin Merkkikirjain M'
    ],
    '🇳': [
        'Kirje N',
        ':letter_n:',
        ':n:',
        'Alueellisen Indikaattorin Tunnuskirjain N'
    ],
    '🇴': [
        'Kirjain O',
        ':letter_o:',
        ':o:',
        'Alueellisen Indikaattorin Tunnuskirjain O'
    ],
    '🇵': [
        'Kirje P',
        ':letter_p:',
        ':p:',
        'Alueellisen Indikaattorin Tunnuskirjain P'
    ],
    '🇶': [
        'Kirje Q',
        ':letter_q:',
        ':q:',
        'Alueellinen Merkkijonokirjain Q'
    ],
    '🇷': [
        'Kirje R',
        ':letter_r:',
        ':r:',
        'Alueellinen Merkkijonomerkki R'
    ],
    '🇸': [
        'Kirje S',
        ':letter_s:',
        ':s:',
        'Alueellisen Indikaattorin Merkkikirjain S'
    ],
    '🇹': [
        'Kirje T',
        ':letter_t:',
        ':t:',
        'Alueellinen Merkkijonomerkki T'
    ],
    '🇺': [
        'Kirje U',
        ':letter_u:',
        ':u:',
        'Alueellinen Indikaattori Symbol Letter U'
    ],
    '🇻': [
        'Kirje V',
        ':letter_v:',
        ':v:',
        'Alueellinen Merkkijonomerkki V'
    ],
    '🇼': [
        'Kirje W',
        ':letter_w:',
        ':w:',
        'Alueellinen Indikaattorin Merkkikirje W'
    ],
    '🇽': [
        'Kirje X',
        ':letter_x:',
        ':x:',
        'Alueellisen Indikaattorin Merkkikirje X'
    ],
    '🇾': [
        'Kirje Y',
        ':letter_y:',
        ':y:',
        'Alueellinen Indikaattorin Merkkikirjain Y'
    ],
    '🇿': [
        'Kirje Z',
        ':letter_z:',
        ':z:',
        'Alueellisen Indikaattorin Symbolin Kirje Z'
    ],
    '💌': [
        'Rakkaus Kirje',
        ':love_letter:',
        'Sydän Kirjekuori',
        'Rakasta Muistiinpano',
        'kirje',
        'posti',
        'rakkaus',
        'rakkauskirje',
        'romantiikka',
        'sydän'
    ],
    '🚮': [
        'Laita pentue sen paikka symboli',
        ':put_litter_in_bing_sign:',
        'Pehmeä Bin Kirjaudu sisään',
        'Laita Vieras Roskakoriin',
        'Henkilö Roskakorilla',
        'roska',
        'roskakori',
        'roskat-merkki'
    ],
    '♿': [
        'Pyörätuolin Symboli',
        ':wheelchair_symbol:',
        'Esteetön Kylpyhuone',
        'esteettömyys',
        'pyörätuoli'
    ],
    '🚹': [
        'Miesten Symboli',
        ':mens_symbol:',
        'Miesten WC',
        'Miehen Restroom',
        'Miehen WC',
        ':blue:',
        'miestenhuone',
        'vessa',
        'wc'
    ],
    '🚺': [
        'Naisten Symboli',
        ':womens_symbol:',
        'Naisten WC',
        'Naisen Restroom',
        'Famale WC',
        ':purple:',
        ':pink:',
        'naistenhuone',
        'vessa',
        'wc'
    ],
    '🚻': [
        'Wc',
        ':restroom:',
        'Kylpyhuoneen Allekirjoitus',
        'WC:n Allekirjoitus',
        'WC Allekirjoitus',
        ':blue:',
        'saniteetti',
        'vessa'
    ],
    '🚼': [
        'Vauvan Symboli',
        ':baby_symbol:',
        'Vauvan Muutosasema',
        'Vauvan Muutoksen Symboli',
        'Taimitarha',
        ':orange:',
        'lapsenhoito',
        'vaipanvaihto',
        'vauva',
        'vauva-merkki'
    ],
    '🚾': [
        'Veden Suljin',
        ':wc:',
        'WC',
        'WC WC',
        ':blue:',
        'huussi',
        'käymälä',
        'vessa'
    ],
    '⚠️': [
        'Varoitus Merkki',
        ':warning_sign:',
        'Hälytyksen Symboli',
        ':yellow:',
        'muu vaara',
        'tiedote',
        'vaara',
        'varoitus'
    ],
    '🚸': [
        'Lasten Risteys',
        ':children_crossing:',
        'Koulun Ristiretki',
        ':yellow:',
        'jalankulkija',
        'lapsi',
        'lapsia liikenteessä',
        'liikenne',
        'suojatie',
        'ylitys'
    ],
    '🔅': [
        'Matalan Kirkkauden Symboli',
        ':low_brightness_symbol:',
        'Himmennä Painike',
        'Vähennä Kirkkautta',
        'himmennä',
        'kirkkaus',
        'nappi',
        'painike',
        'vähennä'
    ],
    '🔆': [
        'Korkea Kirkkaus Symboli',
        ':high_brightness_symbol:',
        'Lisää Kirkkautta',
        'Kirkas Painike',
        'kirkasta',
        'kirkkaus',
        'lisää',
        'nappi',
        'painike'
    ],
    '📳': [
        'Värinä Tila',
        ':vibration_mode:',
        'Puhelimen Sydän',
        'Äänetön Tila',
        ':orange:',
        'äänetön',
        'hiljainen',
        'kännykkä',
        'matkapuhelin',
        'puhelin',
        'värinä',
        'värinätila'
    ],
    '📴': [
        'Mobiilipuhelin Pois Käytöstä',
        ':mobile_phone_off:',
        ':orange:',
        'kielletty',
        'matkapuhelin',
        'matkapuhelin suljettava',
        'pois',
        'puhelin'
    ],
    '〰️': [
        'Aalto',
        'Wavy Dash',
        ':wave:',
        'aaltoileva',
        'aaltoviiva',
        'välimerkki',
        'viiva'
    ],
    '💱': [
        'Valuutan Valuutta',
        ':currency_exchange:',
        'pankki',
        'raha',
        'vaihto',
        'valuutanvaihto',
        'valuutta'
    ],
    '💲': [
        'Raskaan Dollarin Allekirjoitus',
        ':dollar_symbol:',
        'Dollari',
        'Dollarin Allekirjoitus',
        'paksu dollarimerkki',
        'raha',
        'valuutta'
    ],
    '♻️': [
        'Musta Universal Kierrätys Symboli',
        ':recycling_symbol:',
        'Kierrätystunnus',
        'Kierrätä Logo',
        ':green:',
        'kierrättää',
        'kierrätys',
        'kierrätyssymboli'
    ],
    '🔱': [
        'Trident Tunnus',
        ':trident_emblem:',
        'Pitchfork',
        'Trident',
        'ankkuri',
        'atrain',
        'kolme',
        'kolmikärki',
        'laiva',
        'meri'
    ],
    '📛': [
        'Nimen Merkki',
        ':name_badge:',
        'Tofu Tulessa',
        'Nimi Tagi',
        'Tuli Tagi',
        'kyltti',
        'lappu',
        'nimi',
        'nimikyltti'
    ],
    '🔰': [
        'Japanin tunnus aloittelijalle',
        ':japanese_symbol_beginner:',
        'Shoshinsha Merkki',
        'Keltainen Vihreä Kilpi',
        ':green:',
        ':yellow:',
        'ajokortti',
        'aloittelija',
        'auto',
        'japani',
        'japanilainen symboli aloittelijalle',
        'shoshinsha',
        'vihreä'
    ],
    '➰': [
        'Curly Silmukka',
        ':curly_loop:',
        'Curling Silmukka',
        'Silmukka',
        'kaareva silmukka'
    ],
    '➿': [
        'Kaksinkertainen Kiertosilmukka',
        ':double_curly_loop:',
        'KaksoisCurling Silmukka',
        'Vastaaja',
        '2',
        'kaksoissilmukka',
        'nauhuri',
        'silmukka'
    ],
    '〽️': [
        'Osan Vaihtoehdon Merkki',
        ':part_alternation_mark:',
        'M',
        'McDonalds',
        'ioriten',
        'japani',
        'merkki',
        'osanvaihtomerkki'
    ],
    '✳️': [
        'Kahdeksan Poimittua Asteriskia',
        ':eight_spoked_asterisk:',
        ':green:',
        '8',
        'asteriski',
        'kahdeksanpiikkinen tähtimerkki',
        'tähti',
        'tähtimerkki'
    ],
    '✴️': [
        'Kahdeksan Osoitettua Musta Tähti',
        ':eight_pointed_star:',
        'Oranssi Tähti',
        'Kahdeksan Osoitettua Tähti',
        ':orange:',
        '8',
        'asteriski',
        'kahdeksankärkinen tähti',
        'tähti',
        'tähtimerkki'
    ],
    '❇️': [
        'Kipinä',
        ':sparkle:',
        ':green:',
        'säihke',
        'tähti'
    ],
    'Ⓜ️': [
        'Kierretty M',
        'Circled Latin Capital Letter M',
        ':circled_m:',
        'Metro',
        ':blue:',
        'm',
        'm ympyrässä',
        'ympyrä'
    ],
    '🈁': [
        'Japanin Sana Allekirjoitus Merkitys Täällä',
        'Squared Katakana Koko',
        ':japanese_here:',
        'Tässä',
        'Kohde',
        ':blue:',
        'japani',
        'katakana',
        'kirjoitusmerkki',
        'täällä-kirjainmerkki'
    ],
    '🈂️': [
        'Japanilainen viittomamerkintä Palvelu tai palvelumaksu',
        'Squared Katakana Sa',
        ':japanese_service:',
        ':blue:',
        'japani',
        'katakana',
        'kirjoitusmerkki',
        'palvelumaksu-kirjainmerkki'
    ],
    '🈷️': [
        'Japanin Allekirjoituksen Merkitys Kuukausittainen Määrä',
        'CJK Yhtenäinen Ideograph-6708',
        ':japanese_monthly_amouny:',
        'Radikaali 74',
        '月',
        ':orange:',
        'japani',
        'kirjoitusmerkki',
        'kuukausittainen määrä',
        'kuukausittainen määrä -kirjainmerkki'
    ],
    '🈶': [
        'Japanilainen viittomamerkki, joka ei ole maksuton',
        'CJK Yhtenäinen Ideograph-6709',
        ':japanese_own:',
        'Oma',
        '有',
        ':orange:',
        'ei ilmainen',
        'japani',
        'kirjoitusmerkki',
        'maksullinen-kirjainmerkki'
    ],
    '🈯': [
        'Japanilainen Allekirjoituksen Merkitys Varattu',
        'CJK Yhtenäinen Ideograph-6307',
        ':japanese_reserved:',
        'Sormen Piste',
        '指',
        ':green:',
        'japani',
        'kirjoitusmerkki',
        'varattu-kirjainmerkki'
    ],
    '🉐': [
        'Japanilainen Allekirjoituksen Merkitys',
        'Kierretyn Ideografin Edut',
        ':japanese_acquire:',
        'Hanki',
        '得',
        ':red:',
        'hyvä ostos',
        'hyvä ostos -kirjainmerkki',
        'japani',
        'kirjoitusmerkki'
    ],
    '🈹': [
        'Japanin Allekirjoituksen Merkitys Alennus',
        'CJK Yhtenäinen Ideograph-5272',
        ':japanese_discount:',
        'Bargain Myynti',
        '割',
        ':red:',
        'alennus',
        'alennus-kirjoitusmerkki',
        'japani',
        'kirjoitusmerkki'
    ],
    '🈚': [
        'Japanilainen kyltti Merkitys ilmaiseksi',
        'Neljäs CJK Unified Ideograph-7121',
        ':japanese_lacking:',
        'Puuttuu',
        '無',
        ':orange:',
        'japani',
        'kirjoitusmerkki',
        'maksuton-kirjainmerkki'
    ],
    '🈲': [
        'Japanilainen Merkki Merkitys Kielletty',
        'Yhtenäinen CJK Unified Ideograph-7981',
        ':japanese_prohibited:',
        'Forbid',
        '禁',
        ':red:',
        'japani',
        'kielletty-kirjoitusmerkki',
        'kirjoitusmerkki'
    ],
    '🉑': [
        'Japanin Allekirjoituksen Merkitys Hyväksyttävä',
        'Kierretty Ideograph Hyväksy',
        ':japanese_accept:',
        'Hyväksy',
        ':orange:',
        'hyväksyttävä-kirjoitusmerkki',
        'japani',
        'kiina',
        'kirjoitusmerkki'
    ],
    '🈸': [
        'Japanilainen Allekirjoituksen Merkitys Sovellus',
        'CJK Yhtenäinen Ideograph-7533',
        ':japanese_application_form:',
        'Sovelluslomake',
        'Apina',
        'Pyyntö',
        '申',
        ':orange:',
        'hakemus',
        'hakemus-kirjoitusmerkki',
        'japani',
        'kiina',
        'kirjoitusmerkki'
    ],
    '🈴': [
        'Japanilainen Allekirjoituksen Merkitys Syöttäminen (Luokka)',
        'CJK Yhtenäinen Ideograph-5408',
        ':japanese_agreement:',
        'Sopimus',
        '合',
        ':red:',
        'hyväksytty arvosana -kirjoitusmerkki',
        'japani',
        'kiina',
        'kirjoitusmerkki'
    ],
    '🈳': [
        'Japanilainen Merkitys Vacancy',
        'Yhtenäinen CJK Unified Ideograph-7a7A',
        ':japanese_available:',
        'Tyhjä ja käytettävissä',
        '空',
        ':blue:',
        'japani',
        'kiina',
        'kirjoitusmerkki',
        'tyhjä-kirjoitusmerkki'
    ],
    '㊗️': [
        'Onnittelut Japanilaiselle Allekirjoitukselle',
        'Kierretty Ideograph Onnittelut',
        ':japanese_congratulations:',
        ':red:',
        'japani',
        'kirjoitusmerkki',
        'onnittelut-kirjoitusmerkki'
    ],
    '㊙️': [
        'Kierretty Ideograph Salaisuus',
        ':japanese_secret:',
        'Japanilainen Allekirjoituksen Salaisuus',
        'Salainen',
        ':red:',
        'ideogrammi',
        'japani',
        'käsitemerkki',
        'kirjoitusmerkki',
        'salainen-kirjoitusmerkki'
    ],
    '🈺': [
        'Japanilainen viittomamerkintä Open for Business',
        'Neljäs CJK Unified Ideograph-55b6',
        ':japanese_open_for_business:',
        'Työ',
        '営',
        ':orange:',
        'avoinna',
        'avoinna-kirjoitusmerkki',
        'japani',
        'kirjoitusmerkki'
    ],
    '🈵': [
        'Japanilainen Merkitys Täysi; Ei Vacancy',
        'Yhtenäinen CJK Unified Ideograph-6e80',
        ':japanese_full:',
        'Täysi',
        '満',
        ':red:',
        'japani',
        'kirjoitusmerkki',
        'täynnä-kirjoitusmerkki'
    ],
    '🔘': [
        'Radion Painike',
        ':radio_button:',
        'muoto',
        'valinta',
        'valintanappi',
        'valintaruutu',
        'ympyrä'
    ],
    '🛑': [
        'Pysäytä Allekirjoitus',
        ':stop_sign:',
        'Oktatiivinen Kyltti',
        ':red:',
        'merkki',
        'pysähtyä',
        'stop'
    ],
    '⚕️': [
        'Lääketieteellinen Symboli',
        ':medical_symbol:',
        'Aesculapius',
        'Asklepios',
        'Asclepius-suvun sauva',
        'Aesculapiuksen henkilöstö',
        'Asklepioksen sauva',
        'lääketiede',
        'lääketieteen symboli'
    ],
    '🛗': [
        'Hissi',
        ':elevator:',
        ':lift:',
        'esteettömyys'
    ],
    '⚧️': [
        'Transsukupuolinen Symboli',
        ':transgender_sign:',
        'trans',
        'transsukupuolinen',
        'transsymboli'
    ],
    '♂️': [
        'Miehen Allekirjoitus',
        ':male_sign:',
        'Man Symboli',
        'Mars Symboli',
        'Mars-symboli',
        'miessymboli'
    ],
    '♀️': [
        'Naisen Allekirjoitus',
        ':female_sign:',
        'Nainen Symboli',
        'Venus Symbol',
        'naissymboli',
        'Venus-symboli'
    ]
};
/*food and drinks*/
emojis_language[lang][6] = {
    '🍇': [
        'Rypäleet',
        ':grapes:',
        'Viinirypäleet',
        ':purple:',
        'hedelmä',
        'kasvi',
        'rypäle',
        'viinirypäle'
    ],
    '🍈': [
        'Meloni',
        ':melon:',
        'Cantaloupe',
        'Honeydew',
        'Muskmeloni',
        'hedelmä',
        'kasvi'
    ],
    '🍉': [
        'Vesimeloni',
        ':watermelon:',
        ':red:',
        'hedelmä',
        'kasvi'
    ],
    '🍊': [
        'Mandariini',
        ':tangerine:',
        'Mandarin',
        ':orange:',
        'appelsiini',
        'c-vitamiini',
        'hedelmä',
        'kasvi'
    ],
    '🍋': [
        'Sitruuna',
        ':lemon:',
        'Sitruunahappo',
        ':yellow:',
        'hedelmä',
        'kasvi',
        'sitrus'
    ],
    '🍌': [
        'Banaani',
        ':banana:',
        'Plantain',
        ':yellow:',
        'hedelmä',
        'kasvi'
    ],
    '🍍': [
        'Ananas',
        ':pineapple:',
        'hedelmä',
        'kasvi'
    ],
    '🥭': [
        'Mango',
        ':mango:',
        'hedelmä',
        'ruoka',
        'tehosekoitin',
        'trooppinen'
    ],
    '🍎': [
        'Punainen Apple',
        ':red_apple:',
        ':apple:',
        'Red Herkullinen Omena',
        ':red:',
        'hedelmä',
        'kasvi',
        'omena',
        'punainen'
    ],
    '🍏': [
        'Vihreä Osa',
        ':green_apple:',
        ':apple:',
        'Golden Delicious Omena',
        'Granny Smith Apple',
        ':green:',
        'hedelmä',
        'kasvi',
        'omena',
        'vihreä'
    ],
    '🍐': [
        'Päärynät',
        ':pear:',
        'hedelmä',
        'kasvi',
        'päärynä'
    ],
    '🍑': [
        'Persikka',
        ':peach:',
        'Alhaalla',
        'Butt',
        ':orange:',
        ':pink:',
        'hedelmä',
        'kasvi'
    ],
    '🍒': [
        'Kirsikat',
        ':cherry:',
        'Kirsikka',
        'Luonnonvaraiset Kirsikat',
        ':red:',
        'hedelmä',
        'kasvi'
    ],
    '🍓': [
        'Mansikka',
        ':strawberry:',
        ':red:',
        'hedelmä',
        'kasvi',
        'marja'
    ],
    '🥝': [
        'Kiivihedelmät',
        ':kiwi:',
        'Kiinalainen Karviainen',
        'Kiivit',
        ':green:',
        'hedelmä',
        'kiivi',
        'ruoka'
    ],
    '🍅': [
        'Tomaatti',
        ':tomato:',
        ':red:',
        'kasvi',
        'kasvis',
        'vihannes'
    ],
    '🥥': [
        'Kookospähkinä',
        ':coconut:',
        'Cocoanut',
        'palmu',
        'piña colada'
    ],
    '🥑': [
        'Avokado',
        ':avocado:',
        ':green:',
        'hedelmä',
        'ruoka'
    ],
    '🍆': [
        'Munakoiso',
        ':eggplant:',
        ':aubergine:',
        'Aubergine',
        'Phallinen',
        'Violetti Kasvikset',
        ':purple:',
        'kasvi',
        'kasvis',
        'vihannes'
    ],
    '🥔': [
        'Peruna',
        ':potato:',
        'Kypsän Peruna',
        'Idahon Peruna',
        'ruoka',
        'vihannes'
    ],
    '🥕': [
        'Porkkana',
        ':carrot:',
        ':orange:',
        'ruoka',
        'vihannes'
    ],
    '🌽': [
        'Maissin korva',
        ':ear_of_corn:',
        'Maissi',
        'Maissi Cob',
        'kasvi',
        'maissintähkä',
        'tähkä'
    ],
    '🌶️': [
        'Kuuma Pippuri',
        ':hot_pepper:',
        'Chilipippuri',
        'Mausteena',
        ':red:',
        'jalapeno',
        'kasvi',
        'kuuma',
        'paprika',
        'tulinen'
    ],
    '🥒': [
        'Kurkku',
        ':cucumber:',
        'Pikkukurkku',
        'Papeli',
        ':green:',
        'ruoka',
        'vihannes'
    ],
    '🥬': [
        'Lehtivihreä',
        ':leafy_green:',
        'Bok Choy',
        'Kiinalainen Kaali',
        'Cos Lettuce',
        'Romaine Lettuce',
        'Lehtivihreät',
        ':green:',
        'kaali',
        'lehtivihannes',
        'pinaattikiinankaali',
        'salaatinlehti',
        'salaatti'
    ],
    '🥦': [
        'Parsakaalit',
        ':broccoli:',
        ':green:',
        'broccoli',
        'vihannes'
    ],
    '🍋‍🟩': [
        'Limetti',
        ':lime:',
        ':green:',
        'cocktail',
        'hapan',
        'hedelmä',
        'kirpeä',
        'koriste',
        'lime',
        'margarita',
        'mojito',
        'raikas',
        'salsa',
        'sitrus',
        'tequila',
        'trooppinen',
        'vihreä'
    ],
    '🫜': [
        'Juures',
        ':root_vegetable:',
        'beet',
        'food',
        'garden',
        'radish',
        'root',
        'salad',
        'turnip',
        'vegetable',
        'vegetarian',
        'juuri',
        'juurikas',
        'kasvis',
        'kasvissyöjä',
        'nauris',
        'puutarha',
        'retiisi',
        'ruoka',
        'salaatti'
    ],
    '🍄': [
        'Sieni',
        ':mushroom:',
        'Paikka',
        'Toadstool',
        'rihmasto'
    ],
    '🍄‍🟫': [
        'Ruskea herkkusieni',
        ':brown_mushroom:',
        'Mushroom',
        'Shroom',
        'Toadstool',
        ':brown:',
        'itiö',
        'kasvis',
        'kasvissyöjä',
        'luonto',
        'pizzan täytteet',
        'portobello',
        'ruoka',
        'ruskea sieni',
        'sieni',
        'siitake',
        'tryffeli',
        'vegetaristi',
        'vihannes'
    ],
    '🥜': [
        'Maapähkinä',
        ':peanuts:',
        'Pähkinät',
        ':brown:',
        'pähkinä',
        'ruoka',
        'vihannes'
    ],
    '🌰': [
        'Kastanja',
        ':chestnut:',
        'Acorn',
        'Nut',
        ':brown:',
        'kasvi',
        'pähkinä'
    ],
    '🍞': [
        'Leipä',
        ':bread:',
        'Leipäkuori (leivät)',
        ':brown:',
        'aamiainen',
        'paahtoleipä',
        'pala',
        'ravintola',
        'vehnä'
    ],
    '🥐': [
        'Voisarvi',
        ':croissant:',
        ':brown:',
        'croissant',
        'leipä',
        'ranskalainen',
        'ruoka'
    ],
    '🥖': [
        'Baguette Leipä',
        ':baguette_bread:',
        'Ranskalainen Leipä',
        'Baguette',
        ':brown:',
        'leipä',
        'patonki',
        'ranskalainen',
        'ruoka'
    ],
    '🥨': [
        'Rinkilä',
        ':pretzel:',
        ':brown:',
        'kierretty',
        'pretzel'
    ],
    '🥯': [
        'Vesirinkeli',
        ':bagel:',
        ':brown:',
        'aamiainen',
        'aamupala',
        'bagel',
        'bageli',
        'leivonnainen',
        'rinkeli'
    ],
    '🥞': [
        'Pannukakut',
        ':pancakes:',
        'Kreeta',
        'Pikkukakut',
        ':yellow:',
        'lettu',
        'letut',
        'ohukainen',
        'pannukakku',
        'ruoka'
    ],
    '🧀': [
        'Juuston Häät',
        ':cheese_wedge:',
        'Muikku',
        ':yellow:',
        'juusto',
        'palanen'
    ],
    '🍖': [
        'Luun liha',
        ':meat_on_bone:',
        'BBQ',
        'Grilli',
        'Mangan Liha',
        ':red:',
        'liha',
        'lihaa luineen',
        'luu'
    ],
    '🍗': [
        'Kanankoipi',
        ':poultry_leg:',
        'Drumstick',
        'Turkin Jalka',
        ':red:',
        'kana',
        'koipi',
        'luu',
        'ruoka',
        'siipikarja'
    ],
    '🥩': [
        'Lihan leikkaus',
        ':cut_of_meat:',
        'Liha',
        'Pihvi',
        ':red:',
        'kyljys',
        'lampaankyljys',
        'lihanpala',
        'porsaankyljys'
    ],
    '🥓': [
        'Pekoni',
        ':bacon:',
        'Rashers',
        ':red:',
        'aamiainen',
        'liha',
        'porsas',
        'ruoka'
    ],
    '🍔': [
        'Hampurilainen',
        ':hamburger:',
        'Burger',
        'Juustojäte',
        'burgeri',
        'hamppari',
        'jauhelihapihvi'
    ],
    '🍟': [
        'Ranskalainen Fries',
        ':french_fries:',
        'Sirut',
        'Omenat',
        'McDonalds Fries',
        ':yellow:',
        'peruna',
        'ranskikset',
        'tikkuperunat'
    ],
    '🍕': [
        'Pizza',
        ':pizza:',
        'Pepperoni Pizza',
        'Pizzan viipale',
        ':red:',
        'juusto',
        'pepperoni',
        'siivu',
        'viipale'
    ],
    '🌭': [
        'Kuuma Koira',
        ':hot_dog:',
        'Potkoira',
        'Makkara',
        ':red:',
        'hodari',
        'hot dog',
        'nakki',
        'sämpylä'
    ],
    '🥪': [
        'Voileipä',
        ':sandwich:',
        'aamiainen',
        'kerrosleipä',
        'leipä',
        'ruoka',
        'sandwich',
        'täyte'
    ],
    '🌮': [
        'Taco',
        ':taco:',
        'meksikolainen',
        'tortilla'
    ],
    '🌯': [
        'Burrito',
        ':burrito:',
        'Rivitys',
        'meksikolainen'
    ],
    '🥙': [
        'Täytetty Taskukakku',
        ':stuffed_flatbread:',
        'Doner Kebab',
        'Gyro',
        'Shawarma',
        'Pita Sandwich',
        'falafel',
        'gyros',
        'kebab',
        'leipä',
        'pita',
        'ruoka',
        'täyte'
    ],
    '🍳': [
        'Ruoanlaitto',
        ':cooking:',
        'Aamiainen',
        'Paistettu Muna',
        'Panimo Pan',
        'kananmuna',
        'paistinpannu',
        'ruoka'
    ],
    '🥘': [
        'Matala Pan of Food',
        ':shallow_pan_of_food:',
        'Paella',
        'Ruoan pauna',
        'pata',
        'pataruoka',
        'ruoka'
    ],
    '🍲': [
        'Ruuan laatikko',
        ':pot_of_food:',
        'Kulho Ruoka',
        'Keitto',
        'Varsi',
        'pata',
        'ruokakulho'
    ],
    '🥣': [
        'Kulho ja lusikka',
        ':bowl_with_spoon:',
        'Viljakulho',
        'aamiainen',
        'congee',
        'murot',
        'puuro'
    ],
    '🥗': [
        'Vihreä Salaatti',
        ':green_salad:',
        'Salaatti',
        ':green:',
        'ruoka',
        'vihreä'
    ],
    '🍿': [
        'Popcorn',
        ':popcorn:',
        'Popping Maissi',
        'elokuva',
        'leffa',
        'maissi',
        'popparit'
    ],
    '🧂': [
        'Suola',
        ':salt:',
        'Suola Shaker',
        ':white:',
        'mauste',
        'sirotin',
        'suolasirotin'
    ],
    '🥫': [
        'Säilötty Ruoka',
        ':canned_food:',
        'Voi ruokaa',
        'Tin Voi',
        'Säilötyt Ruoat',
        'purkki',
        'ruoka',
        'säilykepurkki',
        'tölkki'
    ],
    '🍱': [
        'Bento-rasia',
        ':bento_box:',
        'Lounas Laatikko',
        'bento',
        'rasia'
    ],
    '🍘': [
        'Riisin Haltija',
        ':rice_cracker:',
        'Haltija',
        'keksi',
        'riisi',
        'riisikakku'
    ],
    '🍙': [
        'Riisin Pallo',
        ':rice_ball:',
        'Onigiri',
        'japanilainen',
        'pallo',
        'riisi',
        'ruoka'
    ],
    '🍚': [
        'Kypsennetty Riisi',
        ':cooked_rice:',
        'Keitetty Riisi',
        'Riisi',
        'Riisin Kulho',
        'Höyrytetty Riisi',
        'keitetty'
    ],
    '🍛': [
        'Curry Riisi',
        ':curry_rice:',
        'Curry',
        'Intialainen Ruoka',
        'Curry ja riisi',
        'curry-riisi',
        'riisi'
    ],
    '🍜': [
        'Höyryttävä Kulho',
        ':steaming_bowl:',
        'Nuudelit',
        'Nuudelit Pikkutikkuilla',
        'Ramen',
        'höyryävä',
        'kulho',
        'kuuma',
        'nuudeli'
    ],
    '🍝': [
        'Spagetti',
        ':spaghetti:',
        'Pasta',
        'lihapullat',
        'ravintola',
        'ruoka'
    ],
    '🍠': [
        'Paahdettu Makea Peruna',
        ':roasted_sweet_potato:',
        'Herkullinen Peruna',
        'Jamssit',
        'bataatti',
        'paahdettu',
        'paistettu bataatti',
        'uunipaahdettu'
    ],
    '🍢': [
        'Oden',
        ':oden:',
        'Kebab',
        'Skewer',
        'merenelävät',
        'ravintola',
        'ruoka',
        'tikku',
        'varras'
    ],
    '🍣': [
        'Sushi',
        ':sushi:',
        'Sashimi',
        'Merenkulku',
        ':pink:',
        'raaka kala',
        'riisi',
        'ruoka'
    ],
    '🍤': [
        'Paistettu Katkarapu',
        ':fried_shrimp:',
        'Katkarapu Tempura',
        'katkarapu',
        'paistettu',
        'tempura'
    ],
    '🍥': [
        'Kalakakku ja pyörre',
        ':fish_cake_with_swirl:',
        'Fishcake',
        'Pink Swirl',
        'kakku',
        'kala',
        'leivonnainen',
        'ravintola'
    ],
    '🥮': [
        'Kuun Kakku',
        ':moon_cake:',
        'juhla',
        'kuukakku',
        'syksy',
        'yuèbĭng'
    ],
    '🍡': [
        'Dango',
        ':dango:',
        'Jälkiruoka Kiinni',
        'Vaaleanpunainen Valkoinen Pallot',
        'jälkiruoka',
        'japanilainen',
        'makea',
        'tikku'
    ],
    '🥟': [
        'Taikinanyytti',
        ':dumpling:',
        'Empanada',
        'Pierogi',
        'gyoza',
        'myky',
        'nyytti',
        'pelmeni',
        'ruoka'
    ],
    '🥠': [
        'Onnenkeksi',
        ':fortune_cookie:',
        'ennustus'
    ],
    '🥡': [
        'Yritysosto Laatikko',
        ':takeout_box:',
        'Kiinalainen Elintarvikelaatikko',
        'Oyster Pail',
        'noutoruoka',
        'ruoka',
        'syömäpuikot'
    ],
    '🍦': [
        'Pehmeä Jäätelö',
        ':soft_ice_cream:',
        'Whippy',
        'Pehmeä Palvelin',
        'jää',
        'jäätelö',
        'jälkiruoka',
        'kerma',
        'makea',
        'pehmeä',
        'pehmis'
    ],
    '🍧': [
        'Ravistettu Jää',
        ':shaved_ice:',
        'Lumi Cone',
        'herkku',
        'jää',
        'jäähile',
        'jäähilejälkiruoka',
        'jälkiruoka',
        'makea'
    ],
    '🍨': [
        'Jäätelö',
        ':ice_cream:',
        'Kulho Jäätelöä',
        'Jälkiruoka',
        'kerma',
        'makea',
        'ravintola',
        'ruoka'
    ],
    '🍩': [
        'Donitsi',
        ':doughnut:',
        'Donut',
        'jälkiruoka',
        'makea',
        'munkki',
        'munkkirinkeli'
    ],
    '🍪': [
        'Eväste',
        ':cookie:',
        'Keksit',
        'Suklaa Chip Eväste',
        ':brown:',
        'jälkiruoka',
        'makea',
        'suklaa'
    ],
    '🎂': [
        'Syntymäpäivä Kakku',
        ':birthday_cake:',
        'Syntymäpäivä',
        'Kakku',
        'Kakku Kynttilällä',
        'jälkiruoka',
        'juhla',
        'leivonnainen',
        'makea',
        'syntymäpäiväkakku'
    ],
    '🍰': [
        'Pikanäppäin',
        ':shortcake:',
        'Kakku',
        'Kakku Kappale',
        'Mansikan Shortcake',
        'jälkiruoka',
        'kakkupala',
        'leivonnainen',
        'makea',
        'pala'
    ],
    '🧁': [
        'Vuokaleivos',
        ':cupcake:',
        'Fairy Kakku',
        'kuppikakku',
        'leivonnainen',
        'leivos',
        'makea'
    ],
    '🥧': [
        'Pieni',
        ':pie:',
        'leivonnainen',
        'piirakka',
        'täyte'
    ],
    '🍫': [
        'Suklaa Pylväs',
        ':chocolate_bar:',
        'Karkkipalkki',
        'Suklaa',
        ':brown:',
        'jälkiruoka',
        'makea',
        'patukka',
        'suklaapatukka'
    ],
    '🍬': [
        'Karkki',
        ':candy:',
        'Lolly',
        'Suloinen',
        'jälkiruoka',
        'makea'
    ],
    '🍭': [
        'Tikkari',
        ':lollipop:',
        'Ikäri',
        'jälkiruoka',
        'karkki',
        'makea'
    ],
    '🍮': [
        'Vanukas',
        ':custard:',
        'Creme Caramel',
        'Jälkiruoka',
        'Flantti',
        'Pudding',
        'makea'
    ],
    '🍯': [
        'Hunaja-ruoka',
        ':honey_pot:',
        'Hunaja',
        'Potti',
        ':yellow:',
        'makea'
    ],
    '🍼': [
        'Vauvan Pullo',
        ':baby_bottle:',
        'Pullon Ruokinta',
        'juoda',
        'maito',
        'pullo',
        'tuttipullo',
        'vauva'
    ],
    '🥛': [
        'Maidon lasia',
        ':glass_of_milk:',
        'Maito',
        ':white:',
        'juoma',
        'lasi',
        'maitolasi'
    ],
    '☕': [
        'Kuuma Juoma',
        ':hot_beverage:',
        'Kahvi',
        'Espresso',
        'Kuuma Suklaa',
        'Tee',
        'höyryävä',
        'juoda',
        'juoma',
        'kuuma'
    ],
    '🍵': [
        'Opettaja Ilman Kahvaa',
        ':green_tea:',
        'Vihreä Tee',
        'Matcha',
        'Vihreä Matcha Tea',
        ':green:',
        'juoda',
        'juoma',
        'korvaton teekuppi',
        'kuppi',
        'tee',
        'teekuppi'
    ],
    '🍶': [
        'Sake',
        ':sake:',
        'Pullo',
        'Riisi Viini',
        'Sake Bottle ja Cup',
        'baari',
        'juoma',
        'kuppi',
        'riisiviini'
    ],
    '🍾': [
        'Pullo Popping Corkin kanssa',
        ':champagne:',
        'Juhla',
        'Champagne',
        'Kuohuviini',
        'baari',
        'juoda',
        'korkki',
        'poksauttaa',
        'pullo',
        'pullo ja korkin poksautus'
    ],
    '🍷': [
        'Viini Lasi',
        ':wine_glass:',
        'Alkoholi',
        'Punaviini',
        'Viini',
        'baari',
        'juoda',
        'juoma',
        'lasi',
        'viinilasi'
    ],
    '🍸': [
        'Cocktail Lasi',
        ':cocktail_glass:',
        'Cocktail',
        'Martini',
        'baari',
        'cocktaillasi',
        'juoda',
        'lasi'
    ],
    '🍹': [
        'Trooppinen Juoma',
        ':tropical_drink:',
        'HedelmÃ¤n Punkki',
        'Tiki-juoma',
        'baari',
        'drinkki',
        'juoda',
        'lasi',
        'trooppinen'
    ],
    '🍺': [
        'Oluen Muki',
        ':beer_mug:',
        'Olut',
        'Olut Stein',
        ':yellow:',
        'alkoholi',
        'baari',
        'juoda',
        'kalja',
        'tuoppi'
    ],
    '🍻': [
        'Clinking Olut Mukit',
        ':clinking_beer_mugs:',
        'Oluet',
        'Huijaukset',
        'baari',
        'juoda',
        'juoma',
        'kalja',
        'kippis',
        'olut',
        'tuoppi'
    ],
    '🥂': [
        'Ohjattavat Lasit',
        ':clinking_glasses:',
        'Juhla',
        'Samppanjan Lasit',
        'Huijaukset',
        'juhlia',
        'juoda',
        'kilistää',
        'kippis',
        'lasi',
        'pikarit',
        'skumppa'
    ],
    '🥃': [
        'Tuuletin Lasi',
        ':tumbler_glass:',
        'Bourbon',
        'Liquor',
        'Rum',
        'Whiskey',
        'Whisky',
        'juomalasi',
        'paukku',
        'viina',
        'viski'
    ],
    '🥤': [
        'Cupin kanssa olki',
        ':cup_with_straw:',
        'Milkshake',
        'Smoothie',
        'Sooda Pop',
        'Pehmeä Juo',
        'juoma',
        'limsa',
        'mehu',
        'pilli',
        'vesi'
    ],
    '🥢': [
        'Pikkutikkuja',
        ':chopsticks:',
        'aterimet',
        'ruokailu',
        'syömäpuikot'
    ],
    '🍽️': [
        'Haarukka ja veitsi levyllä',
        ':fork_and_knife_with_plate:',
        'Illallinen',
        ':white:',
        ':gray:',
        ':grey:',
        'aterimet',
        'haarukka',
        'lautanen',
        'ruokailu',
        'veitsi'
    ],
    '🍴': [
        'Haarukka ja veitsi',
        ':fork_and_knife:',
        'Aterimet',
        'Veitsi Ja haarukka',
        'Hopeaohjelmisto',
        ':gray:',
        ':grey:',
        'haarukka',
        'ruokailu',
        'veitsi'
    ],
    '🥄': [
        'Lusikka',
        ':spoon:',
        ':gray:',
        ':grey:',
        'aterimet',
        'ruokailu'
    ],
    '🧄': [
        'Valkosipuli',
        ':garlic:',
        'mauste'
    ],
    '🧅': [
        'Kepasipuli',
        ':onion:',
        'mauste',
        'sipuli'
    ],
    '🧇': [
        'Vohveli',
        ':waffle:',
        'aamiainen',
        'aamupala',
        'vohvelirauta'
    ],
    '🧆': [
        'Falafel',
        ':falafel:',
        'kasvispyörykkä',
        'kikherne'
    ],
    '🧈': [
        'Voi',
        ':butter:',
        'maitotuote'
    ],
    '🦪': [
        'Osteri',
        ':oyster:',
        'helmi',
        'sukellus'
    ],
    '🧃': [
        'Juoma Laatikko',
        ':beverage_box:',
        'Mehiläislaatikko',
        'juomat',
        'mehu',
        'pillijuoma',
        'tetra'
    ],
    '🧉': [
        'Mate Juo',
        ':mate_drink:',
        'Krimin niemimaa',
        'Cimarrón',
        'Yerba Mate',
        'juoma',
        'mate'
    ],
    '🫒': [
        'Oliivit',
        ':olive:',
        ':green:',
        'oliivi',
        'ruoka'
    ],
    '🫐': [
        'Pensasmustikat',
        ':blueberries:',
        ':blue:',
        'marja',
        'mustikat',
        'mustikka',
        'sininen'
    ],
    '🫑': [
        'Äänimerkki Pepperi',
        ':bell_pepper:',
        ':green:',
        'capsicum',
        'paprika',
        'vihannes'
    ],
    '🫓': [
        'Taskuleipä',
        ':flatbread:',
        'arepa',
        'lavash',
        'leipä',
        'naan',
        'pita',
        'ruoka'
    ],
    '🫔': [
        'Tamali',
        ':tamale:',
        'Tamaali',
        'käärö',
        'meksikolainen'
    ],
    '🫕': [
        'Fondue',
        ':fondue:',
        'juusto',
        'pata',
        'ruoka',
        'suklaa',
        'sulatettu',
        'sveitsiläinen'
    ],
    '🧋': [
        'Kupla Tea',
        ':boba:',
        'Boba',
        'helmi',
        'juoma',
        'kupla',
        'maito',
        'ruoka',
        'taiwan',
        'tee'
    ],
    '🧊': [
        'Jääkuutio',
        ':ice_cube:',
        'jää',
        'jääpala',
        'kylmä'
    ],
    '🫘': [
        'Pavut',
        'Flatulence',
        ':beans:',
        'Kahvipavut (silpimättömät)',
        'Spill the beans',
        'munuainen',
        'palkokasvi',
        'papu',
        'pieru',
        'ruoka',
        'tarhapapu'
    ],
    '🫗': [
        'Nesteen kaataminen',
        ':puring_liquid:',
        'Pouring Drink',
        'Vesi',
        'juoma',
        'kaataminen',
        'läikyttää',
        'lasi',
        'tyhjä',
        'vahinko',
        'valuttaa'
    ]
};
/*flags*/
emojis_language[lang][7] = {
    '🏁': [
        'Huijatut Liput',
        ':chequered_flag:',
        'Checkered Flag',
        'Ruudukko Tyttö',
        'Kilpailun Lippu',
        ':black:',
        ':white:',
        'kilpa-ajot',
        'ruutukuvio',
        'ruutulippu'
    ],
    '🚩': [
        'Kolmikulmainen Lippu',
        ':triangular_flag:',
        'Liputa kyynärpää',
        'Punainen Lippu',
        'Kolmikulmainen lippu postitse',
        ':red:',
        'golf',
        'kolmiolippu',
        'lippu'
    ],
    '🎌': [
        'Risteytetyt Liput',
        ':crossed_flags:',
        'Kaksi Lippua',
        'Japani',
        'juhla',
        'liput ristissä',
        'ristityt'
    ],
    '🏴': [
        'Musta Lippu',
        ':black_flag:',
        'Aaltoileva Musta Lippu',
        ':black:',
        'liehuva',
        'lippu',
        'musta'
    ],
    '🏳️': [
        'Valkoinen Lippu',
        ':white_flag:',
        'Aaltoileva Valkoinen Lippu',
        ':white:',
        'liehuva',
        'lippu',
        'valkoinen'
    ],
    '🏳️‍🌈': [
        'Sateenkaaren Lippu',
        ':rainbow_flag:',
        'Pride Flag',
        'LGBT',
        'LGBTQIA+',
        'Gay',
        'Transsukupuolinen',
        'Lesbian',
        'Aseksaalinen',
        'Queer',
        'biseksuaali',
        'hlbt',
        'hlbtq',
        'hlbtqia',
        'homo',
        'lesbo',
        'lhbt',
        'lhbtq',
        'lhbtqia',
        'liehuva',
        'lippu',
        'sateenkaari',
        'sateenkaarilippu',
        'trans'
    ],
    '🏳️‍⚧️': [
        'Transsukupuolinen Lippu',
        ':transgender_flag:',
        'Sininen, vaaleanpunainen, valkoinen lippu',
        'Trans Lippu',
        'Blue',
        'Pink',
        'lippu',
        'trans',
        'translippu',
        'transsukupuolinen'
    ],
    '🏴‍☠️': [
        'Merirosvo Lippu',
        ':pirate_flag:',
        'Jolly Roger',
        ':black:',
        'Corsair',
        'Privateer',
        'Buccaneer',
        'aarre',
        'lippu',
        'merirosvolippu',
        'pääkallolippu',
        'rosvous',
        'ryöstö'
    ],
    '🇺🇳': [
        'Yhdistyneiden Kansakuntien lippu',
        ':un:',
        'Lippu: Yhdistyneet Kansakunnat',
        'lippu'
    ],
    '🇪🇺': [
        'Euroopan unionin lippu',
        ':eu:',
        'Lippu: Euroopan Unioni',
        'EU Flag',
        'lippu'
    ],
    '🇦🇨': [
        'Ascension Islandin lippu',
        ':ac:',
        'lippu'
    ],
    '🇦🇩': [
        'Andorran lippu',
        ':ad:',
        'Andorran Flag',
        'lippu'
    ],
    '🇦🇪': [
        'Arabiemiirikuntien lippu',
        ':ae:',
        'Emirati Flag',
        'lippu'
    ],
    '🇦🇫': [
        'Afganistanin lippu',
        ':af:',
        'Afghan Flag',
        'lippu'
    ],
    '🇦🇬': [
        'Antigua & Barbudan lippu',
        ':ag:',
        'lippu'
    ],
    '🇦🇮': [
        'Anguillan lippu',
        ':ai:',
        'lippu'
    ],
    '🇦🇱': [
        'Albanian lippu',
        ':al:',
        'lippu'
    ],
    '🇦🇲': [
        'Armenian lippu',
        ':am:',
        'lippu'
    ],
    '🇦🇴': [
        'Angolan lippu',
        ':ao:',
        'lippu'
    ],
    '🇦🇶': [
        'Antarktiksen lippu',
        ':aq:',
        'lippu'
    ],
    '🇦🇷': [
        'Argentiinan lippu',
        ':ar:',
        'lippu'
    ],
    '🇦🇸': [
        'Amerikan Samoan lippu',
        ':as:',
        'American Samoan Flag',
        'lippu'
    ],
    '🇦🇹': [
        'Itävallan lippu',
        ':at:',
        'Austrian Flag',
        'lippu'
    ],
    '🇦🇺': [
        'Australian lippu',
        ':au:',
        'Aussie Lippu',
        'lippu'
    ],
    '🇦🇼': [
        'Aruban lippu',
        ':aw:',
        'lippu'
    ],
    '🇦🇽': [
        'AŽanninsaarten lippu',
        ':ax:',
        'Maan Lippu',
        'lippu'
    ],
    '🇦🇿': [
        'Azerbaidžanin lippu',
        ':az:',
        'lippu'
    ],
    '🇧🇦': [
        'Bosnia ja Hertsegovinan lippu',
        ':ba:',
        'lippu'
    ],
    '🇧🇧': [
        'Barbadosin lippu',
        ':bb:',
        'Barbadianin Lippu',
        'Bajan Lippu',
        'lippu'
    ],
    '🇧🇩': [
        'Bangladeshin lippu',
        ':bd:',
        'Bangladeshi Flag',
        'lippu'
    ],
    '🇧🇪': [
        'Belgian lippu',
        ':be:',
        'lippu'
    ],
    '🇧🇫': [
        'Burkina Fason lippu',
        ':bf:',
        'Burkinaben Lippu',
        'lippu'
    ],
    '🇧🇬': [
        'Bulgarian lippu',
        ':bg:',
        'lippu'
    ],
    '🇧🇭': [
        'Bahrainin lippu',
        ':bh:',
        'Bahraanin Lippu',
        'lippu'
    ],
    '🇧🇮': [
        'Burundin lippu',
        ':bi:',
        'Burundian Flag',
        'lippu'
    ],
    '🇧🇯': [
        'Beninin lippu',
        ':bj:',
        'lippu'
    ],
    '🇧🇱': [
        'Saint Barthe- lemaatin lippu',
        ':bl:',
        'Lippu: St. Barthež lemy',
        'lippu'
    ],
    '🇧🇲': [
        'Bermudan lippu',
        ':bm:',
        'Bermudan Flag',
        'lippu'
    ],
    '🇧🇳': [
        'Brunein lippu',
        ':bn:',
        'lippu'
    ],
    '🇧🇴': [
        'Bolivian lippu',
        ':bo:',
        'Bolivian Flag',
        'lippu'
    ],
    '🇧🇶': [
        'Alankomaiden Karibian lippu',
        ':bq:',
        'Bonaire',
        'lippu'
    ],
    '🇧🇷': [
        'Brasilian lippu',
        ':br:',
        'lippu'
    ],
    '🇧🇸': [
        'Bahaman lippu',
        ':bs:',
        'lippu'
    ],
    '🇧🇹': [
        'Bhutanin lippu',
        ':bt:',
        'Bhutanilainen Lippu',
        'lippu'
    ],
    '🇧🇻': [
        'Bouvet Islandin lippu',
        ':bv:',
        'Lippu: Bouvet Island',
        'lippu'
    ],
    '🇧🇼': [
        'Botswanan lippu',
        ':bw:',
        'Batswana Flag',
        'lippu'
    ],
    '🇧🇾': [
        'Valko-Venäjän lippu',
        ':by:',
        'Valkovenäjän Lippu',
        'lippu'
    ],
    '🇧🇿': [
        'Belizen lippu',
        ':bz:',
        'Belizean Flag',
        'lippu'
    ],
    '🇨🇦': [
        'Kanadan lippu',
        ':ca:',
        'lippu'
    ],
    '🇨🇨': [
        'Cocoksen (Keeling) saarten lippu',
        ':cc:',
        'lippu'
    ],
    '🇨🇩': [
        'Lippu: Kongon demokraattinen tasavalta',
        ':cd:',
        'lippu'
    ],
    '🇨🇫': [
        'Keski-Afrikan tasavallan lippu',
        ':cf:',
        'Keski-Afrikan Lippu',
        'lippu'
    ],
    '🇨🇬': [
        'Kongon lippu - Brazzaville',
        ':cg:',
        'lippu'
    ],
    '🇨🇭': [
        'Sveitsin lippu',
        ':ch:',
        'Punainen Risti',
        'lippu'
    ],
    '🇨🇮': [
        'Norsunluurannikon lippu',
        ':ci:',
        'Flag: Côte d’Ivoire',
        'lippu'
    ],
    '🇨🇰': [
        'Cookinsaarten lippu',
        ':ck:',
        'Cook Islanderin Lippu',
        'lippu'
    ],
    '🇨🇱': [
        'Chilen lippu',
        ':cl:',
        'lippu'
    ],
    '🇨🇲': [
        'Kamerunin lippu',
        ':cm:',
        'lippu'
    ],
    '🇨🇳': [
        'Kiinan lippu',
        ':cn:',
        'lippu'
    ],
    '🇨🇴': [
        'Kolumbian lippu',
        ':co:',
        'lippu'
    ],
    '🇨🇵': [
        'Clipperton Islandin lippu',
        ':cp:',
        'Lippu: Clipperton Island',
        'lippu'
    ],
    '🇨🇷': [
        'Costa Rican lippu',
        ':cr:',
        'lippu'
    ],
    '🇨🇺': [
        'Kuuban lippu',
        ':cu:',
        'lippu'
    ],
    '🇨🇻': [
        'Kap Verden lippu',
        ':cv:',
        'Kap Verdian Lippu',
        'lippu'
    ],
    '🇨🇼': [
        'Curac- aon lippu',
        ':cw:',
        'Curaçaoan Flag',
        'lippu'
    ],
    '🇨🇽': [
        'Joulusaaren lippu',
        ':cx:',
        'lippu'
    ],
    '🇨🇾': [
        'Kyproksen lippu',
        ':cy:',
        'lippu'
    ],
    '🇨🇿': [
        'Tšekin lippu',
        ':cz:',
        'lippu'
    ],
    '🇩🇪': [
        'Saksan lippu',
        ':de:',
        'Deutsch Flag',
        'lippu'
    ],
    '🇩🇬': [
        'Diego Garcian lippu',
        ':dg:',
        'Lippu: Diego Garcia',
        'lippu'
    ],
    '🇩🇯': [
        'Djiboutin lippu',
        ':dj:',
        'Djibouti Flag',
        'Djiboutian Flag',
        'lippu'
    ],
    '🇩🇰': [
        'Tanskan lippu',
        ':dk:',
        'lippu'
    ],
    '🇩🇲': [
        'Dominican lippu',
        ':dm:',
        'lippu'
    ],
    '🇩🇴': [
        'Dominikaanisen tasavallan lippu',
        ':do:',
        'Dom Rep -lippu',
        'Dominikaaninen Lippu',
        'lippu'
    ],
    '🇩🇿': [
        'Algerian lippu',
        ':dz:',
        'Algerian Flag',
        'lippu'
    ],
    '🇪🇦': [
        'Ceutan ja Melillan lippu',
        ':ea:',
        'Melillan lippu',
        'Ceutan lippu',
        'Flag: Ceuta & Melilla',
        'lippu'
    ],
    '🇪🇨': [
        'Ecuadorin lippu',
        ':ec:',
        'Ecuadorian Flag',
        'lippu'
    ],
    '🇪🇪': [
        'Viron lippu',
        ':ee:',
        'lippu'
    ],
    '🇪🇬': [
        'Egyptin lippu',
        ':eg:',
        'lippu'
    ],
    '🇪🇭': [
        'Länsi-Saharan lippu',
        ':eh:',
        'lippu'
    ],
    '🇪🇷': [
        'Eritrean lippu',
        ':er:',
        'Eritrean Flag',
        'lippu'
    ],
    '🇪🇹': [
        'Etiopian lippu',
        ':et:',
        'Ethiopian Flag',
        'lippu'
    ],
    '🇪🇸': [
        'Espanjan lippu',
        ':es:',
        'lippu'
    ],
    '🇫🇮': [
        'Suomen lippu',
        ':fi:',
        'lippu'
    ],
    '🇫🇯': [
        'Fidžin lippu',
        ':fj:',
        'Fijian Flag',
        'lippu'
    ],
    '🇫🇰': [
        'Falklandin saarten lippu',
        ':fk:',
        'Falklanderin Lippu',
        'lippu'
    ],
    '🇫🇲': [
        'Mikronesian lippu',
        ':fm:',
        'lippu'
    ],
    '🇫🇴': [
        'Färsaarten lippu',
        ':fo:',
        'Faroe Islander Flag',
        'lippu'
    ],
    '🇫🇷': [
        'Ranskan lippu',
        ':fr:',
        'lippu'
    ],
    '🇬🇦': [
        'Gabonin lippu',
        ':ga:',
        'lippu'
    ],
    '🇬🇧': [
        'Ison-Britannian lippu',
        ':gb:',
        'Britannian Lippu',
        'Yhdistynyt Kuningaskunta',
        'Union Jack',
        'Iso-Britannia',
        'lippu'
    ],
    '🏴󠁧󠁢󠁥󠁮󠁧󠁿': [
        'Lippu: Englanti',
        ':england:',
        'St Georges Cross',
        'English Flag',
        'lippu'
    ],
    '🏴󠁧󠁢󠁷󠁬󠁳󠁿': [
        'Lippu: Wales',
        ':wales:',
        'Welsh Flag',
        'Red Dragon',
        'Baner Cymru',
        'Y Ddraig Goch',
        'lippu'
    ],
    '🏴󠁧󠁢󠁳󠁣󠁴󠁿': [
        'Lippu: Skotlanti',
        ':scotland:',
        'Scottish Flag',
        'St Andrews Cross',
        'Saltire',
        'lippu'
    ],
    '🇬🇩': [
        'Grenadan lippu',
        ':gd:',
        'Grenadian Lippu',
        'lippu'
    ],
    '🇬🇪': [
        'Georgian lippu',
        ':ge:',
        'lippu'
    ],
    '🇬🇫': [
        'Ranskan Guyanan lippu',
        ':gf:',
        'Ranskan Guinean Lippu',
        'lippu'
    ],
    '🇬🇬': [
        'Guernseyn lippu',
        ':gg:',
        'Guernsey Flag',
        'lippu'
    ],
    '🇬🇭': [
        'Ghanan lippu',
        ':gh:',
        'lippu'
    ],
    '🇬🇮': [
        'Gibraltarin lippu',
        ':gi:',
        'lippu'
    ],
    '🇬🇱': [
        'Grönlannin lippu',
        ':gl:',
        'Greenlandic Flag',
        'lippu'
    ],
    '🇬🇲': [
        'Gambian lippu',
        ':gm:',
        'Gambian Flag',
        'lippu'
    ],
    '🇬🇳': [
        'Guinean lippu',
        ':gn:',
        'Guinean Flag',
        'lippu'
    ],
    '🇬🇵': [
        'Guadeloupen lippu',
        ':gp:',
        'Guadeloupean Lippu',
        'lippu'
    ],
    '🇬🇶': [
        'Päiväntasaajan Guinean lippu',
        ':gq:',
        'Equatorial Guinean Flag',
        'Equatoguinean Lippu',
        'lippu'
    ],
    '🇬🇷': [
        'Kreikan lippu',
        ':gr:',
        'lippu'
    ],
    '🇬🇸': [
        'Etelä-Georgian ja eteläisten Sandwichsaarten lippu',
        ':gs:',
        'lippu'
    ],
    '🇬🇹': [
        'Guatemalan lippu',
        ':gt:',
        'Guatemalan Flag',
        'lippu'
    ],
    '🇬🇺': [
        'Guamin lippu',
        ':gu:',
        'Guayanan Lippu',
        'Chamorron Lippu',
        'lippu'
    ],
    '🇬🇼': [
        'Guinea-Bissaun lippu',
        ':gw:',
        'Guinea-Bissau Flag',
        'lippu'
    ],
    '🇬🇾': [
        'Guyanan lippu',
        ':gy:',
        'lippu'
    ],
    '🇭🇰': [
        'Hongkongin erityishallintoalueen Kiinan lippu',
        ':hk:',
        'Hongkongin Lippu',
        'lippu'
    ],
    '🇭🇲': [
        'Heard & McDonald saarten lippu',
        ':hm:',
        'Lippu: Heard & McDonald Saaret',
        'lippu'
    ],
    '🇭🇳': [
        'Hondurasin lippu',
        ':hn:',
        'lippu'
    ],
    '🇭🇷': [
        'Kroatian lippu',
        ':hr:',
        'lippu'
    ],
    '🇭🇹': [
        'Haitin lippu',
        ':ht:',
        'Haitian Flag',
        'lippu'
    ],
    '🇭🇺': [
        'Unkarin lippu',
        ':hu:',
        'lippu'
    ],
    '🇮🇨': [
        'Kanariansaarten lippu',
        ':ic:',
        'lippu'
    ],
    '🇮🇩': [
        'Indonesian lippu',
        ':id:',
        'lippu'
    ],
    '🇮🇪': [
        'Irlannin lippu',
        ':ie:',
        'lippu'
    ],
    '🇮🇱': [
        'Israelin lippu',
        ':il:',
        'lippu'
    ],
    '🇮🇲': [
        'Mansaaren lippu',
        ':im:',
        'Manx Flag',
        'lippu'
    ],
    '🇮🇳': [
        'Intian lippu',
        ':in:',
        'lippu'
    ],
    '🇮🇴': [
        'Brittiläisen Intian valtameren alueen lippu',
        ':io:',
        'Brittiläinen Intian Valtameren Alueen Lippu',
        'lippu'
    ],
    '🇮🇶': [
        'Irakin lippu',
        ':iq:',
        'Iraqi Flag',
        'lippu'
    ],
    '🇮🇷': [
        'Iranin lippu',
        ':ir:',
        'lippu'
    ],
    '🇮🇸': [
        'Islannin lippu',
        ':is:',
        'lippu'
    ],
    '🇮🇹': [
        'Italian lippu',
        ':it:',
        'lippu'
    ],
    '🇯🇪': [
        'Jerseyn lippu',
        ':je:',
        'lippu'
    ],
    '🇯🇲': [
        'Jamaikan lippu',
        ':jm:',
        'lippu'
    ],
    '🇯🇴': [
        'Jordanian lippu',
        ':jo:',
        'lippu'
    ],
    '🇯🇵': [
        'Japanin lippu',
        ':jp:',
        'lippu'
    ],
    '🇰🇪': [
        'Kenian lippu',
        ':ke:',
        'lippu'
    ],
    '🇰🇬': [
        'Kirgisian lippu',
        ':kg:',
        'Kyrgyzstani Flag',
        'lippu'
    ],
    '🇰🇭': [
        'Kambodžan lippu',
        ':kh:',
        'lippu'
    ],
    '🇰🇮': [
        'Kiribatin lippu',
        ':ki:',
        'I-Kiribatin Lippu',
        'lippu'
    ],
    '🇰🇲': [
        'Komorien lippu',
        ':km:',
        'lippu'
    ],
    '🇰🇳': [
        'Saint Kitts & Nevisin lippu',
        ':kn:',
        'lippu'
    ],
    '🇰🇵': [
        'Pohjois-Korean lippu',
        ':kp:',
        'lippu'
    ],
    '🇰🇷': [
        'Etelä-Korean lippu',
        ':kr:',
        'lippu'
    ],
    '🇰🇼': [
        'Kuwaitin lippu',
        ':kw:',
        'Kuwaiti Flag',
        'lippu'
    ],
    '🇰🇾': [
        'Caymansaarten lippu',
        ':ky:',
        'Caymanian Lippu',
        'lippu'
    ],
    '🇰🇿': [
        'Kazakstanin lippu',
        ':kz:',
        'Kazakhstani Flag',
        'Kazakh Flag',
        'lippu'
    ],
    '🇱🇦': [
        'Laosin lippu',
        ':la:',
        'Laotian Lippu',
        'Lao Lippu',
        'lippu'
    ],
    '🇱🇧': [
        'Libanonin lippu',
        ':lb:',
        'lippu'
    ],
    '🇱🇨': [
        'Saint Lucian lippu',
        ':lc:',
        'lippu'
    ],
    '🇱🇮': [
        'Liechtensteinin lippu',
        ':lt:',
        'lippu'
    ],
    '🇱🇰': [
        'Sri Lankan lippu',
        ':lk:',
        'lippu'
    ],
    '🇱🇷': [
        'Liberian lippu',
        ':lr:',
        'lippu'
    ],
    '🇱🇸': [
        'Lippu: Lesotho',
        ':ls:',
        'Basotho Flag',
        'lippu'
    ],
    '🇱🇹': [
        'Liettuan lippu',
        ':lt:',
        'lippu'
    ],
    '🇱🇺': [
        'Luxemburgin lippu',
        ':lu:',
        'lippu'
    ],
    '🇱🇻': [
        'Latvian lippu',
        ':lv:',
        'lippu'
    ],
    '🇱🇾': [
        'Libyan lippu',
        ':ly:',
        'lippu'
    ],
    '🇲🇦': [
        'Marokon lippu',
        ':ma:',
        'lippu'
    ],
    '🇲🇨': [
        'Monacon lippu',
        ':mc:',
        'Rahan arvon gaskin lippu',
        'lippu'
    ],
    '🇲🇩': [
        'Moldovan lippu',
        ':md:',
        'lippu'
    ],
    '🇲🇪': [
        'Montenegron lippu',
        ':me:',
        'lippu'
    ],
    '🇲🇫': [
        'Saint Martinin lippu',
        ':mf:',
        'Flag: St. Martin',
        'lippu'
    ],
    '🇲🇬': [
        'Madagaskarin lippu',
        ':mg:',
        'Madagascan Flag',
        'lippu'
    ],
    '🇲🇭': [
        'Marshallinsaarten lippu',
        ':mh:',
        'Marshallin Lippu',
        'lippu'
    ],
    '🇲🇰': [
        'Makedonian lippu',
        ':mk:',
        'lippu'
    ],
    '🇲🇱': [
        'Malin lippu',
        ':ml:',
        'lippu'
    ],
    '🇲🇲': [
        'Myanmarin lippu (Burma)',
        ':mm:',
        'Myanmarin Lippu',
        'Lippu Burmaan',
        'Burman Lippu',
        'lippu'
    ],
    '🇲🇳': [
        'Mongolian lippu',
        ':mn:',
        'lippu'
    ],
    '🇲🇴': [
        'Macau Sar Kiinan lippu',
        ':mo:',
        'Macaon Lippu',
        'lippu'
    ],
    '🇲🇵': [
        'Pohjoisen Marianan lippu',
        ':mp:',
        'Mikronesian Lippu',
        'lippu'
    ],
    '🇲🇶': [
        'Martiniquen lippu',
        ':mq:',
        'Martiniquen käärmelippu',
        'Martiniquais Lippu',
        'lippu'
    ],
    '🇲🇷': [
        'Mauritanian lippu',
        ':mr:',
        'lippu'
    ],
    '🇲🇸': [
        'Lippu: Montserrat',
        ':ms:',
        'Montserratian Flag',
        'lippu'
    ],
    '🇲🇹': [
        'Maltan lippu',
        ':mt:',
        'Maltese Flag',
        'lippu'
    ],
    '🇲🇺': [
        'Lippu: Mauritius',
        ':mu:',
        'Mauritian Lippu',
        'lippu'
    ],
    '🇲🇻': [
        'Malediivien lippu',
        ':mv:',
        'lippu'
    ],
    '🇲🇼': [
        'Malawin lippu',
        ':mw:',
        'Malawian Flag',
        'lippu'
    ],
    '🇲🇽': [
        'Meksikon lippu',
        ':mx:',
        'lippu'
    ],
    '🇲🇾': [
        'Malesian lippu',
        ':my:',
        'Malaysian Flag',
        'lippu'
    ],
    '🇲🇿': [
        'Mosambikin lippu',
        ':mz:',
        'lippu'
    ],
    '🇳🇦': [
        'Namibian lippu',
        ':na:',
        'Namibian Flag',
        'lippu'
    ],
    '🇳🇨': [
        'Uuden-Kaledonian lippu',
        ':nc:',
        'Uusi Kaledonin Lippu',
        'lippu'
    ],
    '🇳🇪': [
        'Nigerin lippu',
        ':ne:',
        'lippu'
    ],
    '🇳🇫': [
        'Norfolk Islandin lippu',
        ':nf:',
        'Norfolkin Saaren Lippu',
        'lippu'
    ],
    '🇳🇬': [
        'Nigerian lippu',
        ':ng:',
        'lippu'
    ],
    '🇳🇮': [
        'Lippu: Nicaragua',
        ':ni:',
        'Nicaraguan Flag',
        'lippu'
    ],
    '🇳🇱': [
        'Alankomaiden lippu',
        ':nl:',
        'Hollanti',
        'lippu'
    ],
    '🇳🇴': [
        'Norjan lippu',
        ':no:',
        'lippu'
    ],
    '🇳🇵': [
        'Nepalin lippu',
        ':np:',
        'lippu'
    ],
    '🇳🇷': [
        'Naurun lippu',
        ':nr:',
        'Nauruan Flag',
        'lippu'
    ],
    '🇳🇺': [
        'Niuen lippu',
        ':nu:',
        'Niuean Flag',
        'lippu'
    ],
    '🇳🇿': [
        'Uuden-Seelannin lippu',
        ':nz:',
        'Kiivi-lippu',
        'lippu'
    ],
    '🇴🇲': [
        'Omanin lippu',
        ':om:',
        'lippu'
    ],
    '🇵🇦': [
        'Panaman lippu',
        ':pa:',
        'lippu'
    ],
    '🇵🇪': [
        'Perun lippu',
        ':pe:',
        'lippu'
    ],
    '🇵🇫': [
        'Ranskan Polynesian lippu',
        ':pf:',
        'lippu'
    ],
    '🇵🇬': [
        'Papua-Uuden-Guinean lippu',
        ':pg:',
        'Png Lippu',
        'Papua New Guinean Flag',
        'lippu'
    ],
    '🇵🇭': [
        'Filippiinien lippu',
        ':ph:',
        'lippu'
    ],
    '🇵🇰': [
        'Pakistanin lippu',
        ':pk:',
        'lippu'
    ],
    '🇵🇱': [
        'Puolan lippu',
        ':pl:',
        'lippu'
    ],
    '🇵🇲': [
        'Saint Pierre ja Miquelonin lippu',
        ':pm:',
        'lippu'
    ],
    '🇵🇳': [
        'Pitcairnin lippu',
        ':pn:',
        'lippu'
    ],
    '🇵🇷': [
        'Puerto Ricon lippu',
        ':pr:',
        'Puerto Rican Lippu',
        'lippu'
    ],
    '🇵🇸': [
        'Palestiinalaisalueiden lippu',
        ':ps:',
        'Palestine',
        'lippu'
    ],
    '🇵🇹': [
        'Portugalin lippu',
        ':pt:',
        'lippu'
    ],
    '🇵🇼': [
        'Palaun lippu',
        ':pw:',
        'Palauan Lippu',
        'lippu'
    ],
    '🇵🇾': [
        'Paraguayn lippu',
        ':py:',
        'Paraguayan Flag',
        'lippu'
    ],
    '🇶🇦': [
        'Qatarin lippu',
        ':qa:',
        'lippu'
    ],
    '🇷🇪': [
        'Unionin lippu',
        ':re:',
        'Unionnais lippu',
        'lippu'
    ],
    '🇷🇴': [
        'Romanian lippu',
        ':ro:',
        'lippu'
    ],
    '🇷🇸': [
        'Serbian lippu',
        ':rs:',
        'lippu'
    ],
    '🇷🇺': [
        'Venäjän lippu',
        ':ru:',
        'lippu'
    ],
    '🇷🇼': [
        'Lippu: Ruanda',
        ':rw:',
        'Rwandan Flag',
        'lippu'
    ],
    '🇸🇦': [
        'Saudi-Arabian lippu',
        ':sa:',
        'lippu'
    ],
    '🇸🇧': [
        'Salomonsaarten lippu',
        ':sb:',
        'Salomonsaaren Lippu',
        'lippu'
    ],
    '🇸🇨': [
        'Seychellien lippu',
        ':sc:',
        'Seychellois Flag',
        'lippu'
    ],
    '🇸🇩': [
        'Sudanin lippu',
        ':sd:',
        'Sudanese Flag',
        'lippu'
    ],
    '🇸🇪': [
        'Ruotsin lippu',
        ':se:',
        'lippu'
    ],
    '🇸🇬': [
        'Singaporen lippu',
        ':sg:',
        'lippu'
    ],
    '🇸🇭': [
        'Saint Helenan lippu',
        ':sh:',
        'lippu'
    ],
    '🇸🇮': [
        'Slovenian lippu',
        ':si:',
        'lippu'
    ],
    '🇸🇯': [
        'Huippuvuorten ja Jan Mayenin lippu',
        ':sj:',
        'lippu'
    ],
    '🇸🇰': [
        'Slovakian lippu',
        ':sk:',
        'Slovakian Flag',
        'lippu'
    ],
    '🇨🇶': [
        'Lippu: Sark',
        ':sark:',
        'Sark Flag',
        'flag',
        'lippu'
    ],
    '🇸🇱': [
        'Sierra Leonen lippu',
        ':sl:',
        'Sierra Leonean Flag',
        'lippu'
    ],
    '🇸🇲': [
        'San Marinon lippu',
        ':sm:',
        'Sammariinin Lippu',
        'lippu'
    ],
    '🇸🇳': [
        'Senegalin lippu',
        ':sn:',
        'Sengalin Lippu',
        'lippu'
    ],
    '🇸🇴': [
        'Somalian lippu',
        ':so:',
        'Somalian Flag',
        'lippu'
    ],
    '🇸🇷': [
        'Surinamin lippu',
        ':sr:',
        'Surinameerin Lippu',
        'lippu'
    ],
    '🇸🇸': [
        'Etelä-Sudanin lippu',
        ':ss:',
        'lippu'
    ],
    '🇸🇹': [
        'Lippu on SaŽo Tome- & PriŽncipe',
        ':st:',
        'lippu'
    ],
    '🇸🇻': [
        'El Salvadorin lippu',
        ':sv:',
        'El Salvador Lippu',
        'lippu'
    ],
    '🇸🇽': [
        'Sint Maartenin lippu',
        ':sx:',
        'lippu'
    ],
    '🇸🇾': [
        'Syyrian lippu',
        ':sy:',
        'lippu'
    ],
    '🇸🇿': [
        'Swazimaan lippu',
        ':sz:',
        'Eswatinin Lippu',
        'lippu'
    ],
    '🇹🇦': [
        'Lippu: Tristan da Cunha',
        ':ta:',
        'lippu'
    ],
    '🇹🇨': [
        'Turks- ja Caicossaarten lippu',
        ':tc:',
        'lippu'
    ],
    '🇹🇩': [
        'Tšadin lippu',
        ':td:',
        'lippu'
    ],
    '🇹🇫': [
        'Ranskan eteläisten alueiden lippu',
        ':tf:',
        'Ranskan Eteläisten Maiden Lippu',
        'lippu'
    ],
    '🇹🇬': [
        'Togon lippu',
        ':tg:',
        'Togolese Flag',
        'lippu'
    ],
    '🇹🇭': [
        'Thaimaan lippu',
        ':th:',
        'lippu'
    ],
    '🇹🇯': [
        'Tadžikistanin lippu',
        ':tj:',
        'lippu'
    ],
    '🇹🇰': [
        'Tokelaun lippu',
        ':tk:',
        'Tokelauan Lippu',
        'lippu'
    ],
    '🇹🇱': [
        'Itä-Timorin ja Lesteen lippu',
        ':tl:',
        'Itä-Timorin Lippu',
        'lippu'
    ],
    '🇹🇲': [
        'Turkmenistanin lippu',
        ':tm:',
        'Turkmen Flag',
        'lippu'
    ],
    '🇹🇳': [
        'Tunisian lippu',
        ':tn:',
        'lippu'
    ],
    '🇹🇴': [
        'Tongan lippu',
        ':to:',
        'Tongan Flag',
        'lippu'
    ],
    '🇹🇷': [
        'Turkin lippu',
        ':tr:',
        'lippu'
    ],
    '🇹🇹': [
        'Trinidad ja Tobagon lippu',
        ':tt:',
        'lippu'
    ],
    '🇹🇻': [
        'Tuvalun lippu',
        ':tv:',
        'Tuvaluan Lippu',
        'lippu'
    ],
    '🇹🇼': [
        'Taiwanin lippu',
        ':tw:',
        'lippu'
    ],
    '🇹🇿': [
        'Tansanian lippu',
        ':tz:',
        'Tanzanian Flag',
        'lippu'
    ],
    '🇺🇦': [
        'Ukrainan lippu',
        ':ua:',
        'lippu'
    ],
    '🇺🇬': [
        'Ugandan lippu',
        ':ug:',
        'lippu'
    ],
    '🇺🇲': [
        'Lippu: Yhdysvaltain Erillissaaret',
        ':um:',
        'lippu'
    ],
    '🇺🇸': [
        'Amerikan yhdysvaltojen lippu',
        ':us:',
        'Amerikan Lippu',
        'Yhdysvaltain Lippu',
        'lippu'
    ],
    '🇺🇾': [
        'Lippu: Uruguay',
        ':uy:',
        'Uruguayan Flag',
        'lippu'
    ],
    '🇺🇿': [
        'Lippu: Uzbekistan',
        ':uz:',
        'Uzbekistani Flag',
        'Uzbek Flag',
        'lippu'
    ],
    '🇻🇦': [
        'Pyhän istuimen lippu',
        ':va:',
        'Vanticanien Lippu',
        'lippu'
    ],
    '🇻🇨': [
        'Saint Vincent & Grenadiinien lippu',
        ':vc:',
        'lippu'
    ],
    '🇻🇪': [
        'Venezuelan lippu',
        ':ve:',
        'lippu'
    ],
    '🇻🇬': [
        'Brittiläisten Neitsytsaarten lippu',
        ':vg:',
        'Brittiläisen Neitsytsaaren Lippu',
        'lippu'
    ],
    '🇻🇮': [
        'Yhdysvaltain Neitsytsaarten lippu',
        ':vi:',
        'Yhdysvaltain Neitsytsaaren Lippu',
        'lippu'
    ],
    '🇻🇳': [
        'Vietnamin lippu',
        ':vn:',
        'lippu'
    ],
    '🇻🇺': [
        'Lippu: Vanuatu',
        ':vu:',
        'Ni-Vanuatu Flag',
        'lippu'
    ],
    '🇼🇫': [
        'Wallis & Futunan lippu',
        ':wf:',
        'lippu'
    ],
    '🇼🇸': [
        'Samoan lippu',
        ':ws:',
        'Samoan Flag',
        'lippu'
    ],
    '🇽🇰': [
        'Kosovon lippu',
        ':xk:',
        'Kosovar Flag',
        'lippu'
    ],
    '🇾🇪': [
        'Jemenin lippu',
        ':ye:',
        'lippu'
    ],
    '🇾🇹': [
        'Mayotten lippu',
        ':yt:',
        'lippu'
    ],
    '🇿🇦': [
        'Etelä-Afrikan lippu',
        ':za:',
        'lippu'
    ],
    '🇿🇲': [
        'Sambian lippu',
        ':zm:',
        'Zambian Flag',
        'lippu'
    ],
    '🇿🇼': [
        'Zimbabwen lippu',
        ':zw:',
        'Zim Lippu',
        'lippu'
    ]
};
/*sports*/
emojis_language[lang][8] = {
    '🧗{{skin_tone}}‍♂️': [
        'Mies Kiipeily',
        ':man_climbing:',
        ':climbing:',
        'Mies Rock Climber',
        'Mies Kiipeilijä',
        ':man:',
        'kallio',
        'kiipeily',
        'mieskiipeilijä',
        'seinämä',
        'vuori'
    ],
    '🧗{{skin_tone}}‍♀️': [
        'Nainen Kiipeily',
        ':woman_climbing:',
        ':climbing:',
        'Nainen Rock Climber',
        'Nainen Kiipeilijä',
        ':woman:',
        'kallio',
        'kiipeily',
        'naiskiipeilijä',
        'seinä',
        'vuori'
    ],
    '🧗{{skin_tone}}': [
        'Henkilö Kiipeily',
        ':person_climbing:',
        ':climbing:',
        'Henkilö Rock Climber',
        'Henkilö Climber',
        ':person:',
        'ihminen kiipeilee',
        'kallio',
        'kalliokiipeilijä',
        'kiipeily',
        'kiivetä ylös',
        'seinä',
        'vuori'
    ],
    '🏇{{skin_tone}}': [
        'Hevonen Racing',
        ':horse_racing:',
        'Hevosen Rotu',
        'Pitsi',
        'eläin',
        'hevonen',
        'jockey',
        'kilparatsastus',
        'ravit'
    ],
    '⛷️': [
        'Hiihtäjä',
        ':skier:',
        'ski',
        'snow',
        'hiihto',
        'lumi',
        'sauvat',
        'sukset'
    ],
    '🏂{{skin_tone}}': [
        'Lumilautailija',
        ':snowboarder:',
        'laskettelu',
        'lumi',
        'lumilauta'
    ],
    '🏌{{skin_tone}}‍♂️': [
        'Golfaajamies',
        ':man_golfer:',
        ':golfer:',
        ':man:',
        'golf',
        'mies'
    ],
    '🏌{{skin_tone}}‍♀️': [
        'Nainen Golfer',
        ':woman_golfer:',
        ':golfer:',
        ':woman:',
        'golf',
        'golfaajanainen',
        'nainen'
    ],
    '🏌{{skin_tone}}': [
        'Henkilö Golfer',
        ':person_golfer:',
        ':golfer:',
        ':person:',
        'birdie',
        'golf',
        'harjoituslyöntialue',
        'pallo',
        'pga',
        'putata',
        'tii',
        'viheriö'
    ],
    '🏄{{skin_tone}}‍♂️': [
        'Ihmisen Surferi',
        ':man_surfer:',
        ':surfer:',
        ':man:',
        'lainelautailu',
        'mies',
        'surffaajamies',
        'surffaus'
    ],
    '🏄{{skin_tone}}‍♀️': [
        'Nainen Surfer',
        ':woman_surfer:',
        ':surfer:',
        ':woman:',
        'lainelautailu',
        'nainen',
        'surffaajanainen',
        'surffaus'
    ],
    '🛶': [
        'Kanootti',
        ':canoe:',
        'Sports',
        'Boat',
        'vene'
    ],
    '🛹': [
        'Rullalauta',
        ':skateboard:',
        'Sports',
        'board',
        'skate',
        'skater',
        'wheels',
        'skeittilauta'
    ],
    '🏄{{skin_tone}}': [
        'Henkilö Surfer',
        ':person_surfer:',
        ':surfer:',
        ':person:',
        'lauta',
        'surffaaja',
        'surffaus'
    ],
    '🚣{{skin_tone}}‍♂️': [
        'Miehen Soutuvene',
        ':man_rowing_boat:',
        ':rowing_boat:',
        ':man:',
        'mies',
        'soutaja',
        'soutava mies'
    ],
    '🚣{{skin_tone}}‍♀️': [
        'Nainen Soutuvene',
        ':woman_rowing_boat:',
        ':rowing_boat:',
        ':woman:',
        'järvi',
        'joki',
        'nainen',
        'soutaja'
    ],
    '🚣{{skin_tone}}': [
        'Henkilö Soutuvene',
        ':person_rowing_boat:',
        ':rowing_boat:',
        ':person:',
        'meri',
        'soutaa',
        'soutaja',
        'soutuvene',
        'vene'
    ],
    '🏊{{skin_tone}}‍♂️': [
        'Miehen Uinti',
        ':man_swimming:',
        ':swimming:',
        'Mies Uima',
        ':man:',
        'mies',
        'uija',
        'uimari',
        'uiva mies'
    ],
    '🏊{{skin_tone}}‍♀️': [
        'Nainen Uinti',
        ':woman_swimming:',
        ':swimming:',
        'Nainen Uima',
        ':woman:',
        'nainen',
        'uija',
        'uimari',
        'urheilu'
    ],
    '🏊{{skin_tone}}': [
        'Henkilö Uinti',
        ':person_swimming:',
        ':swimming:',
        'Henkilö Uimari',
        ':person:',
        'uimari',
        'uinti'
    ],
    '⛹{{skin_tone}}‍♂️': [
        'Miehen Pallo',
        ':man_bouncing_ball:',
        ':bouncing_ball:',
        'Man Koripallo Pelaaja',
        ':man:',
        'palloilija',
        'pallomies',
        'pallotteleva mies',
        'poika'
    ],
    '⛹{{skin_tone}}‍♀️': [
        'Nainen Bouncing Ball',
        ':woman_bouncing_ball:',
        ':boucing_ball:',
        'Nainen Koripallo Pelaaja',
        ':woman:',
        'palloilija',
        'pallonainen',
        'pallotteleva nainen',
        'tyttö'
    ],
    '⛹{{skin_tone}}': [
        'Henkilö Bouncing Ball',
        ':person_bouncing_ball:',
        ':boucing_ball:',
        'Henkilö Koripallo Pelaaja',
        ':person:',
        'pallo',
        'pallottelija'
    ],
    '🏋{{skin_tone}}‍♂️': [
        'Mies Nostopainot',
        ':man_lifting_weights:',
        ':lifting_weights:',
        'Miehen Painonnostin',
        ':man:',
        'mies',
        'painonnostajamies',
        'painonnosto'
    ],
    '🏋{{skin_tone}}‍♀️': [
        'Naisen Nostopainot',
        ':woman_lifting_weights:',
        ':lifting_weights:',
        'Naisen Painonnostaja',
        ':woman:',
        'nainen',
        'painonnostajanainen',
        'painonnosto'
    ],
    '🏋{{skin_tone}}': [
        'Henkilö Nostopainot',
        ':person_lifting_weights:',
        ':lifting_weights:',
        'Henkilö Painonnostaja',
        ':person:',
        'kehonrakennus',
        'painonnostaja',
        'painot',
        'treeni'
    ],
    '🚴{{skin_tone}}‍♂️': [
        'Miehen Pyöräily',
        ':man_biking:',
        ':biking:',
        'Man Cyclist',
        ':man:',
        'mies',
        'pyöräilevä mies',
        'pyöräilijä'
    ],
    '🚴{{skin_tone}}‍♀️': [
        'Nainen Pyöräily',
        ':woman_biking:',
        ':biking:',
        'Nainen Syklisti',
        'Naisen Syklisti',
        ':woman:',
        'nainen',
        'pyöräilijä',
        'urheilu'
    ],
    '🚴{{skin_tone}}': [
        'Henkilön Pyöräily',
        ':person_biking:',
        ':biking:',
        'Henkilö Pyöräilijä',
        ':person:',
        'polkupyörä',
        'pyörä',
        'pyöräilijä'
    ],
    '🚵{{skin_tone}}‍♂️': [
        'Miehen Vuorten Pyöräily',
        ':man_mountain_bike:',
        ':mountain_bike:',
        'Man Mountain Biker',
        ':man:',
        'maastopyöräilevä mies',
        'mies',
        'pyöräilijä',
        'vuori'
    ],
    '🚵{{skin_tone}}‍♀️': [
        'Naisen Vuorten Pyöräily',
        ':woman_mountain_bike:',
        ':mountain_bike:',
        'Nainen Vuorikiipeilijä',
        ':woman:',
        'maastopyöräily',
        'nainen',
        'pyöräilijä',
        'vuori'
    ],
    '🚵{{skin_tone}}': [
        'Henkilö Vuorten Pyöräily',
        ':person_mountain_bike:',
        ':mountain_bike:',
        'Henkilö Vuorikiipeilijä',
        ':person:',
        'maasto',
        'maastopyöräilijä',
        'polkupyörä',
        'pyörä',
        'pyöräilijä'
    ],
    '🤸{{skin_tone}}‍♂️': [
        'Kärrynpyörää tekevä mies',
        ':man_cartwheeling:',
        ':cartwheeling:',
        'Man Doing Cartwheel',
        ':man:',
        'kärrynpyörä',
        'mies'
    ],
    '🤸{{skin_tone}}‍♀️': [
        'Naisen Rintapyöräily',
        ':woman_cartwheeling:',
        ':cartwheeling:',
        'Nainen Ajopyörä',
        ':woman:',
        'kärrynpyörä',
        'nainen',
        'urheilu'
    ],
    '🤸{{skin_tone}}': [
        'Henkilö Pyöräily',
        ':person_cartwheeling:',
        ':cartwheeling:',
        'Henkilö Ostoskori',
        ':person:',
        'aktiivinen',
        'ihminen',
        'iloinen',
        'innostunut',
        'kuperkeikka',
        'liikunta',
        'urheilu',
        'voimistelu',
        'voltti'
    ],
    '🤼{{skin_tone}}‍♂️': [
        'Miehet Paini',
        ':men_wrestling:',
        ':wrestling:',
        'Paini',
        'Painit',
        ':man:',
        'judo',
        'kamppailu',
        'miehet',
        'painivat miehet'
    ],
    '🤼{{skin_tone}}‍♀️': [
        'Naiset Paini',
        ':women_wrestling:',
        ':wrestling:',
        'Paini',
        'Painit',
        ':woman:',
        'judo',
        'kamppailu',
        'naiset',
        'painivat naiset'
    ],
    '🤼{{skin_tone}}': [
        'Ihmiset Paini',
        ':people_wrestling:',
        ':wrestling:',
        'Paini',
        'Painit',
        ':person:',
        'ihmiset',
        'kaksintaistelu',
        'kamppailu',
        'kehässä',
        'liikunta',
        'painia',
        'painija',
        'painijat',
        'painiturnaus',
        'urheilu'
    ],
    '🤽{{skin_tone}}‍♂️': [
        'Mies Playing Water Polo',
        ':man_playing_water_polo:',
        ':playing_water_polo:',
        ':man:',
        'mies',
        'uinti',
        'vesipallo'
    ],
    '🤽{{skin_tone}}‍♀️': [
        'Nainen Leikkii Vesi Polo',
        ':woman_playing_water_polo:',
        ':playing_water_polo:',
        ':woman:',
        'nainen',
        'uinti',
        'vesipallo'
    ],
    '🤽{{skin_tone}}': [
        'Henkilö Leikkii Vesi Polo',
        ':person_playing_water_polo:',
        ':playing_water_polo:',
        ':person:',
        'ihminen',
        'liikunta',
        'pallo',
        'uinti',
        'urheilu',
        'vesi',
        'vesipallo',
        'vesiurheilu'
    ],
    '🤾{{skin_tone}}‍♂️': [
        'Mies Soi Käsipallo',
        ':man_playing_handball:',
        ':playing_handball:',
        ':man:',
        'käsipallo',
        'käsipalloa pelaava mies',
        'mies'
    ],
    '🤾{{skin_tone}}‍♀️': [
        'Nainen Pelaa Käsipalloa',
        ':woman_playing_handball:',
        ':playing_handball:',
        ':woman:',
        'käsipallo',
        'nainen',
        'urheilu'
    ],
    '🤾{{skin_tone}}': [
        'Henkilö Käsipallon Pelissä',
        ':person_playing_handball:',
        ':playing_handball:',
        ':person:',
        'heittää',
        'heitto',
        'ihminen',
        'käsipallo',
        'kenttä',
        'liikunta',
        'ottaa koppi',
        'pallo',
        'urheilu',
        'viskata'
    ],
    '🤹{{skin_tone}}‍♂️': [
        'Mies Juggling',
        ':man_juggling:',
        ':juggling:',
        'Mies Juggler',
        ':man:',
        'jongleeraus',
        'mies',
        'pallot',
        'tasapainoilla'
    ],
    '🤹{{skin_tone}}‍♀️': [
        'Nainen Juggling',
        ':woman_juggling:',
        ':juggling:',
        'Nainen Juggler',
        ':woman:',
        'jongleeraus',
        'nainen',
        'pallot',
        'tasapainoilla'
    ],
    '🤹{{skin_tone}}': [
        'Henkilö Juggling',
        ':person_juggling:',
        ':juggling:',
        'Henkilö Juggler',
        ':person:',
        'hallita',
        'ihminen',
        'jongleerata',
        'jongleeraus',
        'jonglöörata',
        'jonglööraus',
        'multitaskaus',
        'pitää käsissä',
        'taito',
        'tasapainoilu'
    ],
    '🧘{{skin_tone}}‍♂️': [
        'Mies Lotussijainnissa',
        ':man_lotus_position:',
        ':lotus_position:',
        'Meditaatio',
        'Zen',
        'Ristikko jalkainen',
        'Jooga',
        ':man:',
        'mies lootusasennossa',
        'mietiskely'
    ],
    '🧘{{skin_tone}}‍♀️': [
        'Nainen Lotus-asennossa',
        ':woman_lotus_position:',
        ':lotus_position:',
        'Meditaatio',
        'Zen',
        'Ristikko jalkainen',
        'Jooga',
        ':woman:',
        'mietiskely',
        'nainen lootusasennossa'
    ],
    '🧘{{skin_tone}}': [
        'Henkilö Lotus-asennossa',
        ':person_lotus:_sijainti',
        ':lotus_position:',
        'Meditaatio',
        'Zen',
        'Ristikko jalkainen',
        'Jooga',
        ':person:',
        'jalat ristissä',
        'joogi',
        'mietiskely',
        'rauha',
        'rento',
        'rentoutua',
        'risti-istunta'
    ],
    '🏃{{skin_tone}}‍♂️': [
        'Mies Käynnissä',
        ':man_running:',
        ':running:',
        ':man:',
        'juokseminen',
        'juokseva mies',
        'juoksija',
        'lenkki',
        'mies'
    ],
    '🏃{{skin_tone}}‍♀️': [
        'Nainen Käynnissä',
        ':woman_running:',
        ':running:',
        ':woman:',
        'juokseminen',
        'juoksija',
        'lenkki',
        'nainen',
        'urheilu'
    ],
    '🏃{{skin_tone}}': [
        'Henkilö Käynnissä',
        ':person_running:',
        ':running:',
        ':person:',
        'juokseminen',
        'maratoni',
        'urheilu'
    ],
    '🏃{{skin_tone}}‍♂️‍➡️': [
        'Juokseva mies: kohti oikeaa',
        ':man_running_facing_right:',
        ':running:',
        ':man:',
        'juokseminen',
        'juokseva mies',
        'juoksija',
        'kohti',
        'lenkki',
        'mies',
        'oikeaa'
    ],
    '🧑{{skin_tone}}‍🩰': [
        'Balettitanssija',
        ':ballet_dancer:',
        'ballet',
        'dancer',
        'baletti',
        'tanssija'
    ],
    '🏃{{skin_tone}}‍♀️‍➡️': [
        'Juokseva nainen: kohti oikeaa',
        'woman_running_facing_right:',
        ':running:',
        ':woman:',
        'juokseminen',
        'juoksija',
        'kohti',
        'lenkki',
        'nainen',
        'oikeaa',
        'urheilu'
    ],
    '🏃{{skin_tone}}‍➡️': [
        'Juoksija: kohti oikeaa',
        ':person_running_facing_right:',
        ':running:',
        ':person:',
        'juokseminen',
        'kohti',
        'maratoni',
        'oikeaa',
        'urheilu'
    ],
    '🕺{{skin_tone}}': [
        'Mies Tanssi',
        ':man_dancing:',
        ':dancing:',
        ':man:',
        'mies',
        'mies tanssii',
        'salsa',
        'tango',
        'tanssi'
    ],
    '💃{{skin_tone}}': [
        'Nainen Tanssi',
        ':woman_dancing:',
        ':dancing:',
        ':woman:',
        'juhlat',
        'nainen',
        'salsa',
        'tanssi',
        'tanssija'
    ],
    '🤺': [
        'Henkilö Miekkailu',
        ':person_fencing:',
        'Fancer',
        ':fencing:',
        'liikunta',
        'miekka',
        'miekkailija',
        'miekkailu',
        'urheilu'
    ],
    '🏆': [
        'Palkinto',
        ':trophy:',
        'Mestaruus',
        'Voittaja',
        ':gold:',
        ':yellow:',
        'kisat',
        'pokaali',
        'urheilu'
    ],
    '🏅': [
        'Urheilu Mitali',
        ':sports_medal:',
        ':medal:',
        ':gold:',
        ':yellow:',
        'mitali',
        'urheilumitali'
    ],
    '🥇': [
        '1. Paikkamitali',
        ':first_place_medal:',
        ':gold_medal:',
        'Ensimmäisen Paikan Mitali',
        'Kultainen Mitali',
        ':yellow:',
        ':gold:',
        'ensimmäinen',
        'kulta',
        'kultamitali',
        'mitali',
        'voittaja'
    ],
    '🥈': [
        '2. Paikka Mitali',
        ':second_place_medal:',
        ':silver_medal:',
        'Toisen Paikan Mitali',
        'Hopea Mitaali',
        ':gray:',
        ':grey:',
        ':silver:',
        'hopea',
        'hopeamitali',
        'mitali',
        'toinen'
    ],
    '🥉': [
        'Kolmas Paikkamitali',
        ':third_place_medal:',
        ':bronze_medal:',
        'Kolmannen Paikan Mitali',
        'Pronssimitali',
        ':brown:',
        ':bronze:',
        'kolmas',
        'mitali',
        'pronssi'
    ],
    '⚽': [
        'Jalkapallo',
        ':football:',
        ':white:',
        ':black:',
        'pallo',
        'urheilu'
    ],
    '⚾': [
        'Pesäpallo',
        ':baseball:',
        'Pehmeäpallo',
        ':white:',
        'baseball',
        'pallo',
        'urheilu'
    ],
    '🥎': [
        'Pehmeäpallo',
        ':softball:',
        ':yellow:',
        'hanska',
        'pallo',
        'räpylä',
        'softball',
        'urheilu'
    ],
    '🏀': [
        'Koripallo',
        ':basketball:',
        ':orange:',
        'Koripallo ja koukku',
        'pallo',
        'urheilu'
    ],
    '🏐': [
        'Lentopallo',
        ':volleyball:',
        ':white:',
        'ottelu'
    ],
    '🏈': [
        'Amerikkalainen Jalkapallo',
        ':american_football:',
        'Jalkapallo',
        'Gridiron',
        'Yläkulho',
        ':brown:',
        'pallo',
        'super bowl',
        'urheilu'
    ],
    '🏉': [
        'Rugby Jalkapallo',
        ':rugby:',
        'Jalkapallo',
        'Liiga',
        'Rugby',
        'Unioni',
        'pallo',
        'rugby-pallo',
        'urheilu'
    ],
    '🎾': [
        'Tennis',
        ':tennis:',
        ':ball:',
        'Pallo',
        'Racket',
        'Racquet',
        ':yellow:',
        'tennispallo',
        'urheilu'
    ],
    '🥏': [
        'Lentävä Levy',
        ':flying_disk:',
        'Frisbee',
        'kiekko',
        'liitokiekko',
        'ultimate'
    ],
    '🎳': [
        'Keilailu',
        ':bowling:',
        'Pinssit',
        'Sarjakuvat',
        'Keilailu Kymmenen Pin-Keilausta',
        'keila',
        'keilapallo',
        'pallo',
        'peli'
    ],
    '🏏': [
        'Kriketti',
        ':cricket:',
        'Lepakko',
        'Pallo',
        'maila',
        'ottelu'
    ],
    '🏑': [
        'Kenttä Jääkiekko',
        ':field_hockey:',
        'Pallo',
        'Kiinni',
        'hockey',
        'maahockey',
        'maila',
        'ottelu',
        'peli'
    ],
    '🏒': [
        'Jääkiekko Jääkiekko',
        ':ice_hockey:',
        'Pallo',
        'Kiinni',
        'jää',
        'jääkiekko',
        'jääkiekko ja maila',
        'kiekko',
        'maila',
        'ottelu',
        'peli'
    ],
    '🥍': [
        'Lacrosse',
        ':lacrosse:',
        'Pallo',
        'Kiinni',
        ':red:',
        'haavipallo',
        'maali',
        'maila',
        'urheilu'
    ],
    '🏓': [
        'Pingis',
        ':ping_pong:',
        ':table_tennis:',
        'Taulukko Tennis',
        'Pallo',
        'Paddle',
        'maila',
        'ottelu',
        'pingispallo',
        'pöytätennis'
    ],
    '🏸': [
        'Sulkapallo',
        ':badminton:',
        'Sulkumäki',
        'Racquet',
        'maila',
        'ottelu',
        'sulka',
        'sulkapallomaila'
    ],
    '🥊': [
        'Nyrkkeilyhanska',
        ':boxing_glove:',
        ':red:',
        'hanska',
        'liikunta',
        'nyrkkeily',
        'urheilu'
    ],
    '🥋': [
        'Kamppailulajiasu',
        ':martial_arts_uniform:',
        ':judo:',
        ':karate:',
        ':kung_fu:',
        'Judo',
        'Karaatti',
        'Kung fu',
        'asu',
        'kamppailulajit',
        'karate',
        'taekwondo',
        'urheilu'
    ],
    '⛳': [
        'Merkitse aukkoon',
        ':flag_in_hole:',
        ':golf_flag:',
        'Golf Lippu',
        'golf',
        'lippu',
        'lippu reiän päällä',
        'reikä'
    ],
    '⛸️': [
        'Jään Luistelu',
        ':ice_skate:',
        'Luistelu',
        'jää',
        'luistin'
    ],
    '🎣': [
        'Kalastus',
        ':fishing:',
        'Pole',
        'Kala',
        'Turskan Kalastustangot',
        'onki',
        'onkivapa',
        'virveli'
    ],
    '🎽': [
        'Juoksu Paita',
        ':running_shirt:',
        'Singlet',
        'Jakso',
        'juokseminen',
        'juoksupaita',
        'nauha',
        'paita',
        'urheilu'
    ],
    '🎿': [
        'Sketit',
        ':skis:',
        'Hiihto',
        'Käynnistys',
        'lumi',
        'sauvat',
        'sukset'
    ],
    '🛷': [
        'Kelkka',
        ':sled:',
        'kouru',
        'lasku',
        'liukuri',
        'pulkkamäki'
    ],
    '🥌': [
        'Curling Kivi',
        ':curling_stone:',
        'curling-kivi',
        'jää',
        'kivi',
        'peli'
    ],
    '🎯': [
        'Suora Osuma',
        ':direct_hit:',
        'Jousiammunta',
        'Bullseye',
        'Tikka',
        'darts',
        'häränsilmä',
        'kymmenen',
        'napakymppi',
        'tikkataulu'
    ],
    '🎱': [
        'Pool 8 -pallo',
        ':pool_8_ball:',
        'Cue Pallo',
        'Torkutin',
        'Biljardi',
        ':black:',
        '8',
        'biljardipallo',
        'kahdeksan',
        'kasipallo',
        'pallo',
        'peli'
    ],
    '🎮': [
        'Videopeliohjain',
        ':video_game_controller:',
        ':playstation:',
        ':xbox:',
        'Playstaatio',
        'Xbox',
        'Peliohjain',
        'Wii U',
        'ohjain',
        'peli',
        'videopeli'
    ],
    '♟️': [
        'Musta Shakki Sotilas',
        ':black_chess_pawn:',
        ':black:',
        'nappula',
        'pelinappula',
        'punapaita',
        'šakki',
        'šakkipelin sotilas',
        'sotilas',
        'uhrattavissa'
    ],
    '🏹': [
        'Jousi ja nuoli',
        ':arch:',
        'Kaari',
        'ase',
        'horoskooppi',
        'horoskooppimerkki',
        'jousiammunta',
        'jousimies',
        'jousipyssy',
        'työkalu'
    ],
    '🥅': [
        'Tavoite Netto',
        ':goal_net:',
        'liikunta',
        'maali',
        'maaliverkko',
        'urheilu'
    ],
    '🀄': [
        'Mahjong Punainen Lohikäärme',
        ':mahjong:',
        'Mahjong',
        'Mahjong Tile',
        '中',
        'Mahjong Tile Red Dragon',
        'keskusta',
        'lohikäärme',
        'peli',
        'punainen'
    ],
    '🎴': [
        'Kukka Pelikortit',
        ':flower_playing_cards:',
        'Korttien Paketti',
        'Hanafuda',
        'Hwatu',
        'Toistetaan Kortteja',
        'Japani',
        'kortti',
        'korttipeli',
        'kukat',
        'kukkapelikortit'
    ]
};
/*travel and places*/
emojis_language[lang][9] = {
    '🚂': [
        'Steamin Veturi',
        ':steam_train:',
        'Steamin Juna',
        'Rautateiden Veturi',
        'ajoneuvo',
        'juna',
        'rautatie',
        'veturi'
    ],
    '🚃': [
        'Rautateiden Autot',
        ':railway_car:',
        'Rautatie',
        'Raideliikenteen Autot',
        'Rautateiden Kuljetus',
        'Rautatievaunu Reg.',
        'ajoneuvo',
        'juna',
        'junavaunu',
        'raitiovaunu'
    ],
    '🚄': [
        'Suurnopeusjuna',
        ':high_speed_train:',
        'ajoneuvo',
        'juna',
        'luotijuna',
        'pikajuna',
        'rautatie',
        'shinkansen'
    ],
    '🚅': [
        'Luotien Juna',
        ':bullet_train:',
        'Shinkansen',
        'Suurnopeusjuna Bullet Nose -laitteella',
        'ajoneuvo',
        'juna',
        'luotijuna',
        'luotipikajuna',
        'rautatie'
    ],
    '🚆': [
        'Juna',
        ':train:',
        'ajoneuvo',
        'rautatie',
        'saapunut'
    ],
    '🚇': [
        'Maanalainen',
        ':underground:',
        'Putki',
        'Metro',
        'ajoneuvo',
        'matkailu'
    ],
    '🚈': [
        'Kevyt Rautatie',
        ':light_rail:',
        'Juna',
        'ajoneuvo',
        'kevytraidejuna',
        'rautatie'
    ],
    '🚊': [
        'Raitiovaunut',
        ':tram:',
        'ajoneuvo',
        'raiteet',
        'raitioliikenne'
    ],
    '🚝': [
        'Monorail',
        ':monorail:',
        'Juna',
        'ajoneuvo',
        'raide',
        'yksiraidejuna'
    ],
    '🚞': [
        'Vuorten Rautatie',
        ':mountain_railway:',
        'Funicular',
        'Juna Ja Vuori',
        'ajoneuvo',
        'funikulaari',
        'juna',
        'matka',
        'rautatie'
    ],
    '🚋': [
        'Raitiovaunu Auto',
        ':tram_car:',
        'ajoneuvo',
        'raiteet',
        'ratikka',
        'spora'
    ],
    '🚌': [
        'Bussi',
        ':bus:',
        'Valmentaja',
        'ajoneuvo',
        'auto',
        'linja-auto'
    ],
    '🚍': [
        'Saapuva Väylä',
        ':front_of_bus:',
        'Linja-autoliikenteen ETU',
        'ajoneuvo',
        'auto',
        'bussi',
        'linja-auto',
        'saapuva bussi'
    ],
    '🚎': [
        'Vaunu',
        ':trolleybus:',
        'Elektroninen Väylä',
        'ajoneuvo',
        'auto',
        'johdinauto',
        'johdinbussi'
    ],
    '🚐': [
        'Minibussi',
        ':minibus:',
        'Minivini',
        'Ihmiset-Mover',
        'ajoneuvo',
        'auto',
        'bussi',
        'linja-auto',
        'pikkubussi'
    ],
    '🚑': [
        'Ambulanssi',
        ':ambulance:',
        'ajoneuvo',
        'auto'
    ],
    '🚒': [
        'Tulimoottori',
        ':fire_engine:',
        'Tuli Osasto',
        'Kuorma-auto Reg.',
        'ajoneuvo',
        'auto',
        'paloauto',
        'tulipalo'
    ],
    '🚓': [
        'Poliisi Auto',
        ':police_car:',
        'Cop Auto',
        'Police Car Side',
        'ajoneuvo',
        'auto',
        'poliisi',
        'poliisiauto'
    ],
    '🚔': [
        'Tuleva Poliisiauto',
        ':front_of_police_car:',
        'Poliisiauton etuosa',
        'Cop Auto',
        'ajoneuvo',
        'auto',
        'poliisi',
        'saapuva poliisiauto',
        'vastaantuleva'
    ],
    '🚕': [
        'Taksi',
        ':taxi:',
        'New York Taksi',
        'Taksin Sivu',
        'ajoneuvo',
        'auto',
        'kyyti'
    ],
    '🚖': [
        'Taksi',
        ':front_of_taxi:',
        'Saapuva Taksi',
        'Taksin etupuoli',
        'ajoneuvo',
        'auto'
    ],
    '🚗': [
        'Auto',
        ':car:',
        'Punainen Auto',
        'Auton Sivu',
        'ajoneuvo'
    ],
    '🚘': [
        'Saapuva Automobile',
        ':front_of_car:',
        'Punainen Auto',
        'Auton Etupuoli',
        'ajoneuvo',
        'auto',
        'saapuva auto'
    ],
    '🚚': [
        'Toimitus Truck',
        ':lorry:',
        'Kuorma',
        'ajoneuvo',
        'auto',
        'kuorma-auto',
        'rekka'
    ],
    '🚛': [
        'Nivelöity Kuorma',
        ':articulated_lorry:',
        'Vihreä Kuorma-auto',
        'ajoneuvo',
        'auto',
        'kuorma-auto',
        'rekka'
    ],
    '🚜': [
        'Traktori',
        ':tractor:',
        'Maatila',
        'ajoneuvo',
        'auto'
    ],
    '🛻': [
        'Nouto Truck',
        ':pickup_truck:',
        'auto',
        'avolava',
        'kuljetus',
        'kuorma-auto'
    ],
    '🏎️': [
        'Kilpa-auto',
        ':racing_car:',
        'F1',
        'Kaava 1',
        'auto',
        'kilpa-ajot'
    ],
    '🏍️': [
        'Moottoripyörä',
        ':motorbike:',
        'kilpa-ajot',
        'liikenne'
    ],
    '🛵': [
        'Moottoripotkulauta',
        ':motor_scooter:',
        'Vespa',
        'Moottoripyörä',
        'ajoneuvo',
        'skootteri'
    ],
    '🛺': [
        'Automaattinen Rickshaw',
        ':auto_rickshaw:',
        'Tuk Tuk',
        'autorikša',
        'tuktuk'
    ],
    '🚲': [
        'Polkupyörä',
        ':bike:',
        'Pyörä',
        'ajoneuvo'
    ],
    '🛴': [
        'Potkulauta',
        ':kick_scooter:',
        'lauta',
        'potku',
        'skuutti'
    ],
    '⛵': [
        'Purjevene',
        ':sailboat:',
        'Dinghy',
        'Jahti',
        'ajoneuvo',
        'alus',
        'meri',
        'vene'
    ],
    '🚤': [
        'Nopeusvene',
        ':speedboat:',
        'Moottorivene',
        'ajoneuvo',
        'meri',
        'pikavene',
        'vene'
    ],
    '🛳️': [
        'Matkustajan Alus',
        ':passenger_ship:',
        'ajoneuvo',
        'alus',
        'laiva',
        'matkustajalaiva',
        'meri',
        'vene'
    ],
    '⛴️': [
        'Lautta',
        ':ferry:',
        'ajoneuvo',
        'alus',
        'laiva',
        'meri'
    ],
    '🛥️': [
        'Moottorivene',
        ':motor_boat:',
        'ajoneuvo',
        'meri',
        'pikavene',
        'vene'
    ],
    '🚢': [
        'Risteilyalus',
        ':cruise_ship:',
        'ajoneuvo',
        'alus',
        'meri',
        'vene'
    ],
    '✈️': [
        'Lentokone',
        ':airplane:',
        'Aeroplane',
        'ajoneuvo',
        'matkailu',
        'suihkukone'
    ],
    '🌁': [
        'Sumuinen',
        ':foggy:',
        'Travel',
        'fog',
        'sää',
        'sumu'
    ],
    '🌉': [
        'Silta yöllä',
        ':bridge_at_night:',
        'Travel',
        'at',
        'bridge',
        'night',
        'sää',
        'silta',
        'yö'
    ],
    '🚙': [
        'Katumaasturi',
        ':sport_utility_vehicle:',
        'Travel',
        'SUV',
        'car',
        'drive',
        'recreational',
        'sport',
        'sportutility',
        'utility',
        'vehicle',
        'ajoneuvo',
        'auto'
    ],
    '🛩️': [
        'Pieni Lentokone',
        ':small_airplane:',
        'ajoneuvo',
        'lentokone',
        'pienkone'
    ],
    '🚁': [
        'Helikopteri',
        ':helicopter:',
        'ajoneuvo'
    ],
    '🚟': [
        'Keskeytys Rautatie',
        ':suspension_railway:',
        'ajoneuvo',
        'juna',
        'kisko',
        'rata',
        'rautatie',
        'riippurata'
    ],
    '🚠': [
        'Vuoristoköysirata',
        ':mountain_cableway:',
        'ajoneuvo',
        'gondoli',
        'gondolihissi',
        'hissi',
        'kaapeli',
        'kabiini',
        'vuori'
    ],
    '🚡': [
        'Köysirata',
        ':aerial_tramway:',
        'Kaapelin Auto',
        'Gondola',
        'Ropeway',
        'ajoneuvo',
        'gondoli',
        'hissi',
        'kaapeli',
        'rata'
    ],
    '🛰️': [
        'Satelliitti',
        ':satellite:',
        'avaruus',
        'tekokuu'
    ],
    '🚀': [
        'Raketti',
        ':rocket:',
        'Avaruussulku',
        'ajoneuvo',
        'avaruus'
    ],
    '🛸': [
        'Lentävä Saucer',
        ':flying_saucer:',
        'UFO',
        'lentävä lautanen'
    ],
    '🚉': [
        'Junan Asema',
        ':train_station:',
        'Juna Alusta',
        'ajoneuvo',
        'asema',
        'juna',
        'rautatie'
    ],
    '🚏': [
        'Bussin Pysäytys',
        ':bus_stop:',
        'asema',
        'bussi',
        'pysäkki'
    ],
    '🛣️': [
        'Moottoritie',
        ':motorway:',
        'Tie',
        'Valtatie',
        'Interstate',
        'pikatie'
    ],
    '🛤️': [
        'Rautateiden Rata',
        ':railway_track:',
        'juna',
        'raide',
        'rautatie'
    ],
    '🛫': [
        'Lentokoneen Lähtö',
        ':airplane_departure:',
        'Ota Pois',
        'ajoneuvo',
        'lähtevä',
        'lähtö',
        'lentokone'
    ],
    '🛬': [
        'Lentokoneen Saapuminen',
        ':airplane_arrival:',
        'Lentokone Saapuminen',
        'Lasku',
        'ajoneuvo',
        'laskeutuminen',
        'lentokone',
        'saapuva'
    ],
    '🗾': [
        'Japanin kartta',
        ':map_of_japan:',
        'Japani',
        'kartta'
    ],
    '⛰️': [
        'Vuori',
        ':mountain:',
        'vuoristo'
    ],
    '🛘': [
        'Maanvyörymä',
        ':landslide:',
        'avalanche',
        'danger',
        'disaster',
        'earthquake',
        'mountain',
        'mudslide',
        'rocks',
        'kivet',
        'maanjäristys',
        'mutavyöry',
        'onnettomuus',
        'vaara',
        'vuori',
        'vyöry'
    ],
    '🏔️': [
        'Lumikivitetty Vuori',
        ':snow_capped_mountain:',
        'kylmä',
        'lumi',
        'lumihuippuinen vuori',
        'vuori'
    ],
    '🌋': [
        'Tulivuori',
        ':volcano:',
        'sää',
        'tulivuorenpurkaus',
        'vuori'
    ],
    '🗻': [
        'Yhdistä Fuji',
        ':mount_fuji:',
        'Fuji-san',
        'Fuji',
        'Fuji-vuori',
        'vuori'
    ],
    '🏕️': [
        'Telttailu',
        ':camping:',
        'Leirintäalue',
        'leiri',
        'teltta'
    ],
    '🏖️': [
        'Ranta Sateenvarjo',
        ':beach_with_umbrella:',
        'aurinkovarjo',
        'ranta',
        'ranta ja aurinkovarjo'
    ],
    '🏜️': [
        'Autiomaa',
        ':desert:',
        'aavikko',
        'kaktus'
    ],
    '🏝️': [
        'Aavikko Saari',
        ':desert_island:',
        'autio',
        'autiosaari',
        'saari'
    ],
    '🏞️': [
        'Kansallispuisto',
        ':national_park:',
        'puisto'
    ],
    '🏟️': [
        'Stadion',
        ':stadium:',
        'Isokasvi',
        'Urheilu Stadium',
        'urheilukatsomo'
    ],
    '🏛️': [
        'Klassinen Rakennus',
        ':classical_building:',
        'Kreikka',
        'Rooma',
        'antiikki',
        'klassismi',
        'rakennus'
    ],
    '🏗️': [
        'Rakennusten Rakentaminen',
        ':building_construction:',
        'Nosturi',
        'rakennus',
        'rakennustyömaa',
        'työmaa'
    ],
    '🧱': [
        'Tiili',
        ':brick:',
        'Construction',
        'bricks',
        'clay',
        'mortar',
        'wall',
        'laasti',
        'muuri',
        'savi',
        'seinä',
        'tiilet'
    ],
    '🏘️': [
        'Talot Rakennukset',
        ':houses_building:',
        'Talon ryhmä',
        'rakennus',
        'talo',
        'taloryhmä'
    ],
    '🏚️': [
        'Derelict House -rakennus',
        ':old_house:',
        'Hylätty Talo',
        'Vanha Talo',
        'Haunattu Talo',
        'autiotalo',
        'hylätty',
        'rakennus',
        'talo',
        'tyhjä'
    ],
    '🏠': [
        'Koti',
        ':home:',
        'Talon Rakennus',
        'asumus',
        'rakennus'
    ],
    '🏡': [
        'Talo Puutarhalla',
        ':house_with_garden:',
        'Talo Ja Puu',
        'puutarha',
        'rakennus',
        'talo',
        'talo ja puutarha'
    ],
    '🏢': [
        'Toimiston Rakennus',
        ':office_building:',
        'Kaupungin Rakennus',
        'Korkea Nousu',
        'rakennus',
        'toimisto',
        'toimistorakennus'
    ],
    '🏣': [
        'Japanin Postitoimisto',
        ':japanese_post_office:',
        'Japanin Postimerkki',
        'Japani',
        'japanilainen postitoimisto',
        'posti',
        'rakennus'
    ],
    '🏤': [
        'Posti Toimisto',
        ':european_post_office:',
        'Euroopan Postitoimisto',
        'posti',
        'postitoimisto',
        'rakennus'
    ],
    '🏥': [
        'Sairaala',
        ':hospital:',
        'ER',
        'A&E',
        'Hätätila',
        'Onnettomuus Ja Hätätilanne',
        'Punainen Risti',
        'Lääketieteellinen',
        'ensiapu',
        'hoito',
        'lääkäri',
        'rakennus'
    ],
    '🏦': [
        'Pankki',
        ':bank:',
        'BK',
        'Bakkureru',
        'Pankin Sivukonttori',
        'rakennus'
    ],
    '🏨': [
        'Hotelli',
        ':hotel:',
        'Majoitus',
        'H Rakennus',
        'rakennus'
    ],
    '🏩': [
        'Rakkaus Hotelli',
        ':love_hotel:',
        'Love Heart Hotel',
        'hotelli',
        'rakennus',
        'tunti',
        'tuntihotelli'
    ],
    '🏪': [
        'Kätevä Kauppa',
        ':convenience_store:',
        '24-Tunnin Kauppa',
        '7–11',
        'Kulma Kauppa',
        'Kwik-E-Mart',
        'kauppa',
        'ostokset',
        'rakennus'
    ],
    '🏫': [
        'Koulu',
        ':school:',
        'Kellon Torni',
        'Elementary High Middle',
        'oppi',
        'rakennus'
    ],
    '🏬': [
        'Osaston Kauppa',
        ':department_store:',
        'Ostoskeskus (Kauppakeskus)',
        'Kauppa',
        'rakennus',
        'tavaratalo'
    ],
    '🏭': [
        'Tehdas',
        ':factory:',
        'Teollisuus',
        'Saasteet',
        'Savu',
        'rakennus',
        'tuotanto'
    ],
    '🏯': [
        'Japanin Linna',
        ':japanese_castle:',
        'Linnoitus',
        'Japani',
        'japanilainen linna',
        'linna',
        'rakennus'
    ],
    '🏰': [
        'Eurooppalainen Linna',
        ':european_castle:',
        'Turrets',
        'eurooppalainen',
        'länsimainen',
        'rakennus'
    ],
    '💒': [
        'Kirkon Sydän',
        ':church_heart:',
        'Kirkon Häät',
        'Avioliitto',
        'häät',
        'kappeli',
        'romantiikka',
        'vihkiminen'
    ],
    '🗼': [
        'Tokion Torni',
        ':tokyo_tower:',
        'Eiffel-torni',
        'Punainen Torni',
        'Japani',
        'rakennus',
        'Tokio',
        'Tokyo Tower',
        'torni'
    ],
    '🗽': [
        'Vapauden patsas',
        ':statue_of_liberty:',
        'New York',
        'patsas',
        'USA',
        'vapaus',
        'yhdysvallat'
    ],
    '⛪': [
        'Kirkon Rakennus',
        ':church_building:',
        'Risti',
        'kirkko',
        'kristinusko',
        'rakennus',
        'uskonto'
    ],
    '🕌': [
        'Moski',
        ':mosque:',
        'Kuorittu Katto',
        'Minaret',
        'islam',
        'moskeija',
        'muslimi',
        'rakennus',
        'uskonto'
    ],
    '🛕': [
        'Hindu Temppeli',
        ':hindu_temple:',
        'hindu',
        'hindutemppeli',
        'temppeli'
    ],
    '🕍': [
        'Synagoga',
        ':synagogue:',
        'Juutalainen',
        'Synagog',
        'Temppeli',
        'juutalaisuus',
        'rakennus',
        'uskonto'
    ],
    '⛩️': [
        'Shinto-temppeli',
        ':shinto_shrine:',
        'Kami-no-michi',
        'rakennus',
        'shintolaisuus',
        'uskonto'
    ],
    '🕋': [
        'Kaaba',
        ':kaaba:',
        'Mecca',
        'islam',
        'muslimi',
        'rakennus',
        'uskonto'
    ],
    '🏙️': [
        'Kaupunkimaisema',
        ':cityscape:',
        'kaupunki',
        'rakennus'
    ],
    '⛱️': [
        'Sateenvarjo maassa',
        ':beach_umbrella:',
        'Ranta Sateenvarjo',
        'aurinko',
        'kesä',
        'ranta',
        'sää',
        'varjo'
    ],
    '🌄': [
        'Auringonnousu Vuorten Yli',
        ':sunrise_over_mountains:',
        'Aamu',
        'Auringonnousu',
        'auringonnousu vuorten takaa',
        'aurinko',
        'sää'
    ],
    '🌅': [
        'Auringonnousu',
        ':sunrise:',
        ':sunset:',
        'Auringonlasku',
        'aamu',
        'aurinko',
        'sää'
    ],
    '🌆': [
        'Kaupunkimaisema illanhämärässä',
        ':cityscape_at_dusk:',
        'Orange Sky City',
        'Dusk City',
        'aurinko',
        'ilta',
        'kaupunki',
        'sää'
    ],
    '🌇': [
        'Auringonlasku Rakennusten Yli',
        ':sunset_over_buildings:',
        'Kaupungin Auringonlasku',
        'auringonlasku',
        'aurinko',
        'ilta',
        'sää'
    ],
    '🌃': [
        'Yö tähtien kanssa',
        ':night_with_stars:',
        'Kaupunki Yöllä',
        'Tähtikäs Yö',
        'sää',
        'tähti',
        'tähtitaivas',
        'yö'
    ],
    '🗿': [
        'Moai',
        ':moai:',
        'Pääsiäissaaren Patsas',
        'Ihmisen Rock Veistäminen',
        'Moyain Patsas',
        'kasvot',
        'kivipatsas',
        'moait',
        'Pääsiäissaari',
        'patsas'
    ],
    '🌠': [
        'Ammunta Tähti',
        ':shooting_star:',
        'Kun Haluat Tähtiä',
        'Meteoroidi',
        'avaruus',
        'tähdenlento',
        'tähti',
        'toive'
    ],
    '🌌': [
        'Linnunrata',
        ':milky_way:',
        'Galaksi',
        'Yö Taivas',
        'Tila',
        'Tähdet',
        'Maailmankaikkeus',
        'avaruus',
        'sää'
    ],
    '🎑': [
        'Kuu Katselee Seremonia',
        ':moon_viewing_ceremony:',
        'Ruohot, huopat ja kuu',
        'Kerää Kuu',
        'Syksyn Välijuhlat',
        'Tsukimi',
        'juhla',
        'juhlamenot',
        'kuu',
        'kuuseremonia'
    ],
    '🛖': [
        'Mökki',
        ':hut:',
        'jurtta',
        'koti',
        'savimaja',
        'talo'
    ],
    '🎢': [
        'Vuoristorata',
        ':roller_coaster:',
        'Rollercoaster',
        'Teemapuisto (teemapuisto)',
        'huvipuisto'
    ],
    '🛝': [
        'Leikkikenttä Liu\'uta',
        ':playground_slide:',
        'Vauva',
        'Lapset',
        'leikki',
        'leikkiä',
        'leikkipuisto',
        'liukua'
    ]
};
/*technologies (smartphones, laptops, etc.) and office*/
emojis_language[lang][10] = {
    '⌚': [
        'Tarkkaile',
        ':watch:',
        'Aikaväli',
        'Omenan Kello',
        'ranne',
        'rannekello'
    ],
    '⏰': [
        'Hälytys Kello',
        ':alarm_clock:',
        'herätys',
        'kello',
        'myöhä'
    ],
    '⏱️': [
        'Sekuntikello',
        ':stopwatch:',
        'aika',
        'ajanotto',
        'kello'
    ],
    '⏲️': [
        'Ajastimen Kello',
        ':timer_clock:',
        'ajastus',
        'ajoitus',
        'kello',
        'munakello'
    ],
    '🕰️': [
        'Mantelpiece Kello',
        ':mantelpiece_clock:',
        'kello',
        'pöytäkello',
        'takanreunus'
    ],
    '🧭': [
        'Kompassi',
        ':compass:',
        'magneettinen',
        'navigointi',
        'suunnistus'
    ],
    '🕹️': [
        'PeliohjainName',
        ':joystick:',
        'joystick',
        'ohjain',
        'sauvaohjain',
        'videopeli'
    ],
    '🎙️': [
        'Studio Mikrofoni',
        ':studio_microphone:',
        'äänitys',
        'levytys',
        'mikrofoni',
        'musiikki',
        'studiomikrofoni'
    ],
    '🎚️': [
        'Tason Liukusäädin',
        ':level_slider:',
        'liu’utin',
        'liukusäädin',
        'musiikki',
        'valitsin',
        'voimakkuus'
    ],
    '🎛️': [
        'Ohjaus Nyörät',
        ':control_knobs:',
        'musiikki',
        'nuppi',
        'säädin',
        'säätimet'
    ],
    '📻': [
        'Radio',
        ':radio:',
        'Digitaalinen Radio',
        'Langaton',
        'vastaanotin',
        'viihde'
    ],
    '📱': [
        'Matkapuhelin Puhelin',
        ':mobile_phone:',
        'Älypuhelin',
        'iPhone',
        'Solun Puhelin',
        'Device',
        'kännykkä',
        'matkapuhelin',
        'mobiili',
        'mobiililaite',
        'puhelin'
    ],
    '📲': [
        'Matkapuhelin, jossa oikealla nuoli vasemmalla',
        ':phone_call:',
        'Puhelin Puhelu',
        'Osoitetaan Puhelimeen',
        'kännykkä ja nuoli',
        'matkapuhelin',
        'nuoli',
        'puhelin',
        'puhelu',
        'saapuva'
    ],
    '☎️': [
        'Musta Puhelin',
        ':rotary_phone:',
        'Pyörivä Puhelin',
        ':red:',
        'lankapuhelin',
        'puhelin'
    ],
    '📞': [
        'Puhelimen Vastaanottaja',
        ':phone:',
        'Handset',
        'Puhelin',
        ':black:',
        'Device',
        'kuuloke',
        'luuri'
    ],
    '📟': [
        'Hakulaite',
        ':pager:',
        'Piipuri',
        'Nukkuja'
    ],
    '📠': [
        'Faksi Kone',
        ':fax_machine:',
        'Facsimile',
        'Faksi',
        'faksilaite',
        'viestintä'
    ],
    '🔋': [
        'Akku',
        ':battery:',
        'Aa Akku',
        'Puhelimen Akku',
        'akkuvirta',
        'paristo'
    ],
    '🔌': [
        'Sähköpistoke',
        ':power_cable:',
        'AC Adaptor',
        'Virtakaapeli',
        'Virtapistoke',
        'pistoke',
        'sähkö',
        'sähkötöpseli',
        'töpseli'
    ],
    '💻': [
        'Kannettava',
        ':laptop:',
        ':computer:',
        'Notebook',
        'Personal Computer',
        'PC',
        'MacBook',
        'Surface',
        'Device',
        'kannetava',
        'läppäri',
        'tietokone',
        'toimisto'
    ],
    '🖥️': [
        'Työpöydän Tietokone',
        ':desktop_computer:',
        ':computer:',
        'iMac',
        'PC',
        'Device',
        'näyttö',
        'pöytäkone',
        'tietokone'
    ],
    '🖨️': [
        'Tulostin',
        ':printer:',
        'Device',
        'printteri',
        'tietokone'
    ],
    '⌨️': [
        'Näppäimistö',
        ':keyboard:',
        ':computer_keyboard:',
        'näppäimet',
        'näppis',
        'tietokone'
    ],
    '🖱️': [
        'Tietokoneen Hiiri',
        ':computer_mouse:',
        'Kolmen Painikkeen Hiiri',
        'hiiri',
        'tietokone'
    ],
    '🖲️': [
        'Ohjauspallo',
        ':trackball:',
        'hiiri',
        'tietokone'
    ],
    '💽': [
        'Tietokone Levy',
        ':blu_ray:',
        'Minidisc',
        'CD',
        'DVD',
        'Blu-ray',
        'BD',
        'levy',
        'minidisk',
        'tietokone'
    ],
    '💾': [
        'Levyke Levy',
        ':floppy_disk:',
        '3,5′′ Levy',
        'Levy',
        'disketti',
        'korppu',
        'levyke',
        'tietokone'
    ],
    '💿': [
        'Optinen Levy',
        ':cd:',
        'CD',
        'CD-ROM',
        'Kompakti Levy',
        'blu-ray',
        'dvd',
        'levy',
        'tietokone'
    ],
    '📀': [
        'DVD',
        'DVD-ROM',
        ':dvd:',
        'Dvd-Video',
        'blu-ray',
        'cd',
        'levy',
        'tietokone'
    ],
    '🎥': [
        'Elokuvan Kamera',
        ':movie_camera:',
        'Hollywood',
        'Elokuva',
        'elokuvakamera',
        'kamera',
        'kuvaukset'
    ],
    '🎞️': [
        'Elokuvan Kehykset',
        ':film_frames:',
        'elokuva',
        'filminauha',
        'filmirulla'
    ],
    '📽️': [
        'Elokuvaprojektori',
        ':film_projector:',
        'elokuva',
        'elokuvakone',
        'projektori',
        'video'
    ],
    '📺': [
        'Televisio',
        ':tv:',
        'telkkari',
        'tv',
        'video'
    ],
    '📷': [
        'Digitaalinen Kamera',
        ':digital_camera:',
        'instagram',
        'kamera',
        'video'
    ],
    '📸': [
        'Kamera salamalla',
        ':camera_flash:',
        'kamera',
        'kamera ja salama',
        'salama',
        'video'
    ],
    '📹': [
        'Videon Kamera',
        ':video_camera:',
        'Videokamera',
        'kamera',
        'video'
    ],
    '📼': [
        'Videokasetti',
        ':vhs:',
        'VHS',
        'VCR',
        'Videon Nauha',
        'nauha',
        'video',
        'videonauha'
    ],
    '💳': [
        'Luottokortti',
        ':credit_card:',
        'Debet Kortti',
        'AMEX',
        'Diners Club',
        'American Express',
        'Mastercard',
        'VISA Kortti',
        'kortti',
        'luotto',
        'pankki',
        'raha'
    ],
    '📧': [
        'Sähköposti',
        ':email:',
        'e-mail',
        'email',
        'kirje',
        'sähköpostiviesti',
        'viesti'
    ],
    '📨': [
        'Saapuva Kirjekuori',
        ':incoming_envelope:',
        'Kirjekuori Rivillä',
        'Nopea Kirjekuori',
        'e-mail',
        'saapuva',
        'sähköposti',
        'sähköpostiviesti',
        'viesti'
    ],
    '📩': [
        'Kirjekuori alaspäin nuoli yläpuolella',
        ':insert_in_envelope:',
        'Nuolen Kirjekuori Alas',
        'Lisää Kirjekuoreen',
        'e-mail',
        'kirjekuori',
        'kirjekuori ja nuoli',
        'lähetetty',
        'lähtevä',
        'posti',
        'sähköposti',
        'sähköpostiviesti',
        'viesti'
    ],
    '📤': [
        'Lähtevä Kaukalo',
        ':outbox_tray:',
        'e-mail',
        'lähettää',
        'lähtevät',
        'postilaatikko',
        'sähköposti'
    ],
    '📥': [
        'Saapuneet-Kansion Kaukalo',
        ':inbox_tray:',
        'e-mail',
        'postilaatikko',
        'saapuvat',
        'sähköposti',
        'vastaanottaa'
    ],
    '📮': [
        'Postilaatikko',
        ':postbox:',
        'posti'
    ],
    '📁': [
        'Tiedosto Kansio',
        ':file_folder:',
        'Kansio',
        'Hakemisto',
        'Suljettu Tiedostokansio',
        'tiedosto',
        'tiedostokansio'
    ],
    '📂': [
        'Avaa Tiedostokansio',
        ':open_file_folder:',
        'Hakemisto',
        'avoin',
        'avoin tiedostokansio',
        'kansio',
        'tiedosto'
    ],
    '🗂️': [
        'Korttiindeksin Jakajat',
        ':card_index_dividers:',
        'arkisto',
        'kortisto',
        'kortiston välilehdet',
        'kortti',
        'välilehti'
    ],
    '📅': [
        'Kalenteri',
        ':calendar:',
        '17. Heinäkuuta',
        'Maailman Emoji-Päivä',
        'päivämäärä'
    ],
    '🗓️': [
        'Spiral Kalenteri Pad',
        ':spiral_calendar_pad:',
        'kalenteri',
        'kierre',
        'kierrekalenteri',
        'lehtiö'
    ],
    '📆': [
        'Tear-Off Kalenteri',
        ':day_calendar:',
        'Päivän Kalenteri',
        'Työpöydän Kalenteri',
        'kalenteri',
        'päiväkalenteri'
    ],
    '📈': [
        'Kaavion Kasvaminen',
        ':increasing_chart:',
        'Positiivinen Kaavio',
        'Ylös Pisteytys Kaavio',
        'Kaavio ylöspäin -suuntauksella',
        'kaavio',
        'kasvu',
        'käyrä',
        'nouseva käyrä',
        'nousu',
        'suuntaus',
        'trendi'
    ],
    '📉': [
        'Kaavion Vähentyminen',
        ':decreasing_chart:',
        'Negatiivinen Kaavio',
        'Alas Pisteytys Kaavio',
        'Kaavio alaspäin suuntauksella',
        'kaavio',
        'käyrä',
        'laskeva käyrä',
        'lasku',
        'suuntaus'
    ],
    '📊': [
        'Palkki Kaavio',
        ':bar_chart:',
        'Palkin Kaavio',
        'kaavio',
        'pylväs',
        'pylväskaavio',
        'tilasto'
    ],
    '📌': [
        'Nuppineula',
        ':pushpin:',
        'Thumb Tack',
        ':red:'
    ],
    '📋': [
        'Leikepöytä',
        ':clipboard:',
        'levy',
        'paperinpidike'
    ],
    '📍': [
        'Pyöreä Pushpin',
        ':round_pushpin:',
        'Pudotettu PIN-koodi',
        'Kartta PIN-koodi',
        'Kiinnitä',
        'Punainen Pin',
        ':red:',
        'karttanaula',
        'nasta',
        'naula',
        'neula',
        'pyöreä nasta'
    ],
    '📎': [
        'Paperiliitin',
        ':paperclip:',
        'Clippy',
        'klemmari',
        'liitin'
    ],
    '📏': [
        'Suora Rullaus',
        ':straight_ruler:',
        'suora',
        'viivain',
        'viivoitin'
    ],
    '📐': [
        'Kolmikulmainen Ruler',
        ':triangular_ruler:',
        'Kolmio Ruler',
        'kolmio',
        'kolmioviivain',
        'viivain',
        'viivotin'
    ],
    '✂️': [
        'Sakset',
        ':scissors:',
        'Leikkaus',
        'työkalu'
    ],
    '✏️': [
        'Kynä',
        ':pencil:',
        'Lyijykynä'
    ],
    '✒️': [
        'Musta Nib',
        ':black_nib:',
        'Kynä Nib',
        'Suihkulähde Kynä',
        'kynä',
        'musta kynänkärki',
        'mustekynä'
    ],
    '🖋️': [
        'Suihkulähde Kynä',
        ':fountain_pen:',
        'Alempi Vasen Lähdekoodi Kynä',
        'kynä',
        'mustekynä',
        'täytekynä'
    ],
    '🖊️': [
        'Kynä',
        ':pen:',
        'Alempi Vasemman Ballpoint Pen',
        'Ballpoint Pen',
        'kuulakärkikynä'
    ],
    '🖌️': [
        'Maalinharja',
        ':paintbrush:',
        'Siveli',
        'Alavasen Paintbrush',
        'maalaaminen',
        'maali',
        'maalisuti',
        'sivellin'
    ],
    '🖍️': [
        'Väriliitu',
        ':crayon:',
        'Alempi Vasen Ripustus',
        'liitu',
        'väri'
    ],
    '📝': [
        'Muistio',
        ':memo:',
        'Memorandum',
        'Huomautus',
        'Kynsiili Ja Paperi',
        'lyijykynä',
        'muistiinpanot'
    ],
    '🗑️': [
        'Jätepaperin Kori',
        ':wastepaper_basket:',
        'Roskat Voi',
        'Rubbish Bin',
        'Roskakori Voi',
        'roskakori',
        'roskis'
    ],
    '📡': [
        'Satelliitti Antenni',
        ':satellite_antenna:',
        'antenni',
        'lautanen',
        'lautasantenni',
        'satelliitti',
        'satelliittiantenni'
    ],
    '🔭': [
        'Kaukoputki',
        ':telescope:',
        'Tärkkelys',
        'teleskooppi',
        'työkalu'
    ],
    '🔬': [
        'Mikroskooppi',
        ':microscope:',
        'Magnify',
        'Tiede',
        'koe',
        'työkalu'
    ],
    '📭': [
        'Avaa postilaatikko alaspäin lipulla',
        ':open_mailbox_lowered:',
        'alhaalla',
        'auki',
        'avoin postilaatikko',
        'avoin postilaatikko, lippu alhaalla',
        'lippu alhaalla',
        'postilaatikko'
    ],
    '📬': [
        'Avaa kansio korotetulla lipulla',
        ':open_mailbox_raised:',
        'Avaa Postilaatikko',
        'auki',
        'avoin postilaatikko',
        'avoin postilaatikko, lippu ylhäällä',
        'lippu ylhäällä',
        'postilaatikko'
    ],
    '📪': [
        'Suljettu postilaatikko pienennetyllä lipulla',
        ':closed_mailbox_lowered:',
        'alhaalla',
        'lippu alhaalla',
        'postilaatikko',
        'suljettu',
        'suljettu postilaatikko, lippu alhaalla'
    ],
    '📫': [
        'Suljettu postilaatikko lisäämällä lippu',
        ':closed_mailbox_raised:',
        'lähtevä',
        'lippu ylhäällä',
        'postilaatikko',
        'suljettu',
        'suljettu postilaatikko, lippu ylhäällä'
    ],
    '📰': [
        'Sanomalehti',
        ':newspaper:',
        'lehti',
        'uutiset'
    ],
    '🗞️': [
        'Valssattu Sanomalehti',
        ':rolled_up_newspaper:',
        'Sanomalehtien Toimitus',
        'lehti',
        'rulla',
        'sanomalehti',
        'sanomalehti rullalla',
        'uutiset'
    ],
    '📄': [
        'Sivu Ylös',
        ':printed_page:',
        'Tulostettu Sivu',
        'asiakirja',
        'dokumentti',
        'sivu'
    ],
    '📜': [
        'Vieritä',
        ':scroll:',
        'Taso',
        'Parchment',
        'käärö',
        'kirjakäärö',
        'paperi'
    ],
    '📃': [
        'Käännetty sivu',
        ':curled_page:',
        'Curled Page',
        'Curly Page',
        'asiakirja',
        'dokumentti',
        'sivu'
    ],
    '📓': [
        'Muistikirja',
        ':notebook:',
        'Musta Ja Valkoinen Kirja',
        'kirja',
        'lehtiö',
        'muistio'
    ],
    '📔': [
        'Muistikirja ja koriste kansi',
        ':notebook_decorative_cover:',
        'kansi',
        'kirja',
        'kirjoitus',
        'koristeellinen muistikirja',
        'koulu',
        'lehtiö',
        'muistikirja',
        'muistio'
    ],
    '📕': [
        'Suljettu Kirja',
        ':closed_book:',
        'Punainen Kirja',
        'Punainen Oppikirja',
        ':red:',
        'kirja',
        'suljettu'
    ],
    '📖': [
        'Avaa Kirja',
        ':open_book:',
        'Kirja',
        'Uusi',
        'avoin'
    ],
    '📗': [
        'Vihreä Kirja',
        ':green_book:',
        'Vihreä Oppikirja',
        ':green:',
        'kirja',
        'vihreä'
    ],
    '📘': [
        'Sininen Kirja',
        ':blue_book:',
        'Sininen Oppikirja',
        ':blue:',
        'kirja',
        'sininen'
    ],
    '📙': [
        'Oranssi Kirja',
        ':orange_book:',
        'Oranssi Oppikirja',
        ':orange:',
        'kirja',
        'oranssi'
    ],
    '📚': [
        'Kirjat',
        ':books:',
        'Pileä Kirjoja',
        'Kirjojen Pino',
        'kirja',
        'kirjapino',
        'kirjoja'
    ],
    '🗳️': [
        'Ballot Box Ballot',
        ':ballot_box:',
        'Ääni Laatikko',
        'Äänestys',
        'äänestyslippu',
        'ääni',
        'ääniuurna',
        'uurna',
        'vaali'
    ],
    '🗄️': [
        'Tiedostokaappi',
        ':file_cabinet:',
        'Hakemuskaappi',
        'arkistokaappi',
        'kaappi',
        'kortisto',
        'mappi'
    ],
    '🗃️': [
        'Kortin Tiedostolaatikko',
        ':card_file_box:',
        'arkistolaatikko',
        'kortisto',
        'laatikko',
        'mappi'
    ],
    '🖇️': [
        'Linkitetyt Paperiliittimet',
        ':linked_paperclips:',
        ':gray:',
        ':grey:',
        'klemmari',
        'klemmarit yhdessä',
        'liitin',
        'paperiliitin',
        'yhdessä'
    ]
};
/*clothes and accessories*/
emojis_language[lang][11] = {
    '👣': [
        'Jalanjäljet',
        ':footprints:',
        'Jalat',
        'Jalanaskelmat',
        'jalanjäljki',
        'jälki',
        'vaatteet',
        'vartalo'
    ],
    '👓': [
        'Silmälasit',
        ':glasses:',
        'silmä',
        'vaatteet'
    ],
    '🕶️': [
        'Aurinkolasit',
        ':sunglasses:',
        'lasit',
        'silmä',
        'silmälasit',
        'tumma'
    ],
    '🥽': [
        'Suojalasit',
        ':goggles:',
        'hitsaus',
        'silmien suojelu',
        'uimalasit'
    ],
    '🥼': [
        'Lab Takki',
        ':lab_coat:',
        'koe',
        'lääkärintakki',
        'laboratoriotakki',
        'tohtori',
        'tutkija'
    ],
    '👔': [
        'Solmio',
        ':necktie:',
        'Business Paita',
        'Paita Ja Solmio',
        'asuste',
        'kravatti',
        'vaatteet'
    ],
    '👕': [
        'T-Paita',
        ':t_shirt:',
        ':t-shirt:',
        'Tee Paita',
        'Polo Paita',
        'paita',
        'vaatteet'
    ],
    '👖': [
        'Farkut',
        ':jeans:',
        'Denim',
        'Housut',
        'vaatteet'
    ],
    '🧣': [
        'Huivi',
        ':scarf:',
        'asuste',
        'kaula',
        'kaulaliina',
        'niska'
    ],
    '🧤': [
        'Käsineet',
        ':gloves:',
        'asuste',
        'hansikkaat',
        'hanskat',
        'kädet'
    ],
    '🧥': [
        'Takki',
        ':coat:',
        'hrr',
        'päällysvaate',
        'pusero',
        'vaatteet'
    ],
    '🧦': [
        'Sukat',
        ':socks:',
        'vaatteet',
        'villasukka'
    ],
    '👗': [
        'Mekko',
        ':dress:',
        'Hame',
        'Gown',
        'leninki',
        'ostokset',
        'vaatteet'
    ],
    '👘': [
        'Kimono',
        ':kimono:',
        'Dressing Gown',
        'Japanilainen Mekko',
        'japanilainen',
        'vaatteet'
    ],
    '👙': [
        'Bikinit',
        ':bikini:',
        'Uimarit',
        'Uimapuku',
        'ranta',
        'uida',
        'vaatteet',
        'vesi'
    ],
    '🩱': [
        'Yksiosainen Uimapuku',
        'one_piece_swimpuku',
        'uima-asu',
        'uimapuku'
    ],
    '👚': [
        'Naisten Vaatteet',
        ':womans_clothes:',
        'Blouse',
        'Vaaleanpunainen Paita',
        'nainen',
        'naistenvaatteet',
        'ostokset',
        'paita',
        'vaatteet'
    ],
    '👛': [
        'Kukkaro',
        ':purse:',
        'Lompakko',
        'asuste',
        'kolikko',
        'rahakukkaro'
    ],
    '👜': [
        'Käsilaukku',
        ':handbag:',
        'asuste',
        'laukku',
        'ostokset'
    ],
    '👝': [
        'Kytkin Pussi',
        ':clutch_bag:',
        'Kytkin',
        'Pieni Laukku',
        'Pouch',
        'asuste',
        'iltalaukku',
        'kirjekuorilaukku',
        'laukku'
    ],
    '🎒': [
        'Reppu',
        ':backpack:',
        'Pussi',
        'Koulun Laukku',
        'Koulun Satchel',
        'Rucksack',
        'koulu',
        'koululaukku',
        'koulureppu',
        'laukku'
    ],
    '👞': [
        'Miehen kenkä',
        ':mans_shoe:',
        'Mans Shoe',
        'Kenkä',
        'Ruskea Sarja',
        'Mekko Näytä',
        'mies',
        'vaatteet'
    ],
    '👟': [
        'Juoksukenkä',
        ':athletic_shoe:',
        'Käynnissä Oleva Kengä',
        'Sneaker',
        'Juoksija',
        'Kouluttaja',
        'Tenniskenkä',
        'kenkä',
        'lenkkarit',
        'urheilu',
        'vaatteet'
    ],
    '🥾': [
        'Vaelluksen Käynnistys',
        ':hiking_boot:',
        'erävaellus',
        'kenkä',
        'patikointi',
        'retkeily',
        'telttailu',
        'vaelluskenkä'
    ],
    '🥿': [
        'Tasainen Kengä',
        ':flat_shoe:',
        'balettitossu',
        'balleriina',
        'kenkä',
        'lipokas',
        'tossu'
    ],
    '👠': [
        'Korkea Kengä',
        ':high_heeled_shoe:',
        ':high_heel:',
        'Stiletto',
        'Korkeat Korot',
        'kenkä',
        'korko',
        'korkokenkä',
        'nainen',
        'vaatteet'
    ],
    '👡': [
        'Naiset Sandaali',
        ':womans_sandal:',
        'Kallistettu Sandaali',
        'Sandaalit',
        'Sandal',
        'kenkä',
        'nainen',
        'naisen sandaali',
        'sandaali',
        'vaatteet'
    ],
    '👢': [
        'Naisten Saappaat',
        ':womans_boots_',
        'Cowgirl Saappaat',
        'Polven Korkeat Saappaat',
        'Kuoritut Saappaat',
        'kenkä',
        'nainen',
        'naisen saapas',
        'ostokset',
        'saapas',
        'vaatteet'
    ],
    '👑': [
        'Kruunu',
        ':crown:',
        'Kuningas',
        'Kuningatar',
        'Prinssi',
        'Kuninkaallinen',
        'Prinsessa',
        ':gold:',
        ':yellow:',
        'asuste'
    ],
    '👒': [
        'Hattu',
        ':hat:',
        'Naisten Hattu',
        'Hattu Jousella',
        'Naiset Hattu',
        'nainen',
        'naisen hattu',
        'vaatteet'
    ],
    '🎩': [
        'Ylhäällä Hattu',
        ':top_hat:',
        'Muodollinen Kuluminen',
        'Groom',
        ':black:',
        'hattu',
        'silinteri',
        'taikuri',
        'vaatteet'
    ],
    '🎓': [
        'Valmistumisen Suoja',
        ':graduation_cap:',
        'Kollegio',
        'Graduate',
        'Laastari Lauta',
        'Yliopisto',
        'Square Akateeminen Kanta',
        ':black:',
        'hattu',
        'juhla',
        'lakki',
        'vaatteet',
        'valmistujaiset',
        'valmistujaislakki'
    ],
    '🧢': [
        'Laskutettu Kanta',
        ':billed_cap:',
        'Baseball Kanta',
        'hattu',
        'lakki',
        'lippalakki',
        'vaatteet'
    ],
    '⛑️': [
        'Kypärä valkoisella ristillä',
        ':helmet_with_white_cross:',
        ':helmet_with_cross:',
        ':rescue_worker_helmet:',
        ':rescue_workers_helmet:',
        'Pelastustyöntekijöiden Kypärä',
        ':red:',
        ':white:',
        'apu',
        'hattu',
        'jossa valkoinen risti',
        'kypärä',
        'kypärä, jossa valkoinen risti',
        'naama',
        'risti'
    ],
    '💼': [
        'Salkku',
        ':briefcase:',
        'Matkalaukku',
        'toimisto'
    ],
    '🎖️': [
        'Sotilasmitali',
        ':military_medal:',
        ':medal:',
        'Mitali',
        'Keskitaso',
        'Sotilaallinen Koristelu',
        'armeija',
        'juhla',
        'kunniamerkki'
    ],
    '📿': [
        'Rukous Helmet',
        ':prayer_beads:',
        'Dhikr Helmet',
        'Rosary Helmet',
        'asuste',
        'helmet',
        'helminauha',
        'rukous',
        'rukoushelmet',
        'uskonto'
    ],
    '🎗️': [
        'Muistutus Ribbo',
        ':reminder_ribbo:',
        'merkkipäivä',
        'muistutus',
        'nauha',
        'tietoisuus',
        'tietoisuusnauha'
    ],
    '🤿': [
        'Sukellusnaamio',
        ':diving_mask:',
        'snorkkelisetti',
        'snorklaus',
        'sukellus',
        'sukellusmaski'
    ],
    '🦺': [
        'Turvallisuus Vest',
        ':safety_vest:',
        'hätä',
        'hätätilanne',
        'liivi',
        'turvaliivi',
        'turvallisuus'
    ],
    '🥻': [
        'Sari',
        ':sari:',
        'Saareva',
        'Shari',
        'mekko',
        'vaate'
    ],
    '🩲': [
        'Lyhyet',
        ':briefs:',
        'Undies',
        'Underwear',
        'Underpants',
        'Jocks',
        'Panties',
        'alushousut',
        'uima-asu',
        'uimahousut',
        'vaatteet'
    ],
    '🩳': [
        'Shortsit',
        ':shorts:',
        'alushousut',
        'uimahousut',
        'uimashortsit',
        'uinti'
    ],
    '🛼': [
        'Rullan Luistelu',
        ':roller_skate:',
        'Inline Luistelu',
        'Roller Derby',
        'luistin',
        'urheilu'
    ],
    '🩴': [
        'Käännä Flop',
        ':flip_flop:',
        'Thong Sandal',
        'flip flop',
        'rantasandaalit',
        'sandaalit',
        'tossut',
        'varvassandaali',
        'varvassandaalit',
        'varvastossut'
    ],
    '🪖': [
        'Sotilaallinen Kypärä',
        ':military_helmet:',
        'armeija',
        'kypärä',
        'sotilaallinen',
        'sotilas',
        'sotilaskypärä'
    ],
    '🩰': [
        'Ballet Kengät',
        ':ballet_shoes:',
        'Pointe Shoe',
        'baletti',
        'balettitossut',
        'tanssi'
    ],
    '🩼': [
        'Kainalosauva',
        ':crutch:',
        'keppi',
        'liikkumisen apuväline',
        'rajoite',
        'sauva',
        'vamma'
    ]
};
/*hands and parts of body*/
emojis_language[lang][12] = {
    '👋{{skin_tone}}': [
        'Waving Käsi -kyltti',
        ':wave:',
        ':waving_hand:',
        'Hyvästi',
        'Käsi Aalto',
        'Hei',
        'Hi',
        'heilautus',
        'käden heilautus',
        'käsi',
        'vartalo',
        'vilkuttaa',
        'vilkutus'
    ],
    '🖐{{skin_tone}}': [
        'Käsi sormien kanssa Splayed',
        ':hand_splayed:',
        ':raised_hand_with_fingers_splayed:',
        ':hand_with_fingers_splayed:',
        'Viisi Käsi',
        'Pelattu Käsi',
        'Raised käsi kanssa Fingers Splayed',
        'käsi',
        'levitetty',
        'nostettu käsi ja sormet erillään',
        'sormi',
        'vartalo'
    ],
    '🤚{{skin_tone}}': [
        'Kämmenselkä koholla',
        ':raised_back_of_hand:',
        ':back_of_hand:',
        'Tausta',
        'kädenselkä',
        'kädenselkä koholla',
        'kohotettu'
    ],
    '✋{{skin_tone}}': [
        'Nostettu Käsi',
        ':raised_hand:',
        ':hand:',
        'Korkea Viisi',
        'Pysäytä',
        'käsi',
        'vartalo'
    ],
    '🖖{{skin_tone}}': [
        'Vulkanilaisten tervehdys',
        ':vulcan_salute:',
        'Spock',
        'Tähti Trek',
        'Raised Hand kanssa Osa Välillä keski-ja rengas Fingers',
        'käsi',
        'sormi',
        'vartalo',
        'vulkanilainen'
    ],
    '👌{{skin_tone}}': [
        'Ok Käsi Allekirjoitus',
        ':ok_hand:',
        'Okei',
        'Täydellinen',
        'Kyllä',
        'käsi',
        'ok',
        'ok-sormiele',
        'vartalo'
    ],
    '✌{{skin_tone}}': [
        'Voitto Käsi',
        ':victory_hand:',
        'Ilmaa Koskevat Lainaukset',
        'Rauhan Allekirjoitus',
        'V Allekirjoitus',
        'käsi',
        'v',
        'vartalo',
        'voitonmerkki',
        'voitto'
    ],
    '🤞{{skin_tone}}': [
        'Risteytetyt Sormet',
        ':crossed_fingers:',
        'Sormien Risteytys',
        'Onnea',
        'Käsi indeksin ja Middle Fingers Crossed',
        'käsi',
        'narrata',
        'onni',
        'risti',
        'sormet ristissä',
        'sormi'
    ],
    '🤟{{skin_tone}}': [
        'Love-You Eleet',
        ':love_you_gesture:',
        ':i_love_you_hand_sign:',
        'Rakastan Sinua Käsi Allekirjoitus',
        'fanitus',
        'käsi',
        'kolme sormea',
        'rakastan sinua -ele',
        'rakkaus'
    ],
    '🤘{{skin_tone}}': [
        'Sarvten merkki',
        ':the_horns:',
        ':sign_of_the_horns:',
        ':metal:',
        'Devil Fingers',
        'Raskas Metalli',
        'Rock Päällä',
        'käsi',
        'rock',
        'sarvet',
        'sarviele',
        'sormi',
        'vartalo'
    ],
    '🤙{{skin_tone}}': [
        'Soita Minulle Käsi Allekirjoitus',
        ':call_me_hand:',
        ':call_me:',
        'Puhelimen Käsi',
        'Shaka',
        'käsi',
        'puhelu',
        'soita',
        'soita minulle'
    ],
    '🤏{{skin_tone}}': [
        'Puristava Käsi',
        ':pinching_hand:',
        'hippunen',
        'nipistävä käsi',
        'nipistys',
        'nipistysote',
        'pieni määrä',
        'sormet',
        'vähäinen määrä',
        'vähän'
    ],
    '👈{{skin_tone}}': [
        'Taustahakemisto Osoittaa Vasemmalle',
        ':backhand_index_pointing_left:',
        ':point_left:',
        'Valkoinen Vasemmalle Osoittaen Taustan Indeksi',
        'etusormi',
        'kämmenselkä',
        'käsi',
        'osoittaa',
        'sormi',
        'vartalo',
        'vasemmalle osoittava etusormi kämmenselkä katsojaan päin'
    ],
    '👉{{skin_tone}}': [
        'Taustahakemisto Osoittaa Oikealle',
        ':backhand_index_pointing_right:',
        ':point_right:',
        'Valkoinen Oikea Osoittaa Taustan Indeksi',
        'etusormi',
        'kämmenselkä',
        'käsi',
        'oikealle osoittava etusormi kämmenselkä katsojaan päin',
        'osoittaa',
        'sormi',
        'vartalo'
    ],
    '👆{{skin_tone}}': [
        'Taustaindeksin Pisteytys Ylös',
        ':point_up_2:',
        ':backhand_index_pointing_up:',
        'Valkoinen Ylös Pointing Backhand Indeksi',
        'Keski Sormi',
        'etusormi',
        'kämmenselkä',
        'käsi',
        'osoittaa',
        'sormi',
        'vartalo',
        'ylös',
        'ylös osoittava etusormi kämmenselkä katsojaan päin'
    ],
    '👇{{skin_tone}}': [
        'Taustan Indeksi Pointing Alas',
        ':point_down:',
        ':backhand_index_pointing_down:',
        'Valkoinen Alas Pisteytys Backhand Indeksi',
        'Pisteytys Alas',
        'alas',
        'alas osoittava etusormi kämmenselkä katsojaan päin',
        'etusormi',
        'kämmenselkä',
        'käsi',
        'osoittaa',
        'sormi',
        'vartalo'
    ],
    '☝{{skin_tone}}': [
        'Indeksoi Sormen Pisteytys Ylös',
        ':point_up:',
        ':index_pointing_up:',
        'Valkoinen Ylös Pisteytys Indeksi',
        'Salainen',
        'etusormi',
        'käsi',
        'osoittaa',
        'sormi',
        'vartalo',
        'ylös',
        'ylös osoittava etusormi'
    ],
    '🖕{{skin_tone}}': [
        'Keski Sormi',
        ':middle_finger:',
        'Flipping The Bird',
        'Rude Sormi',
        'Käänteinen käsi keski-sormella laajennettu',
        'käsi',
        'keskari',
        'keskisormi',
        'sormi',
        'vartalo'
    ],
    '👍{{skin_tone}}': [
        'Peukalot Ylös Kirjaudu',
        ':thumbs_up_sign:',
        'Tykkää',
        'Kyllä',
        '+1',
        'käsi',
        'peukalo',
        'peukku',
        'vartalo',
        'ylös'
    ],
    '👎{{skin_tone}}': [
        'Peukalot Alas Allekirjoitus',
        ':thumbs_down_sign:',
        'Huono',
        'Dislike',
        'Ei',
        '-1',
        'alas',
        'käsi',
        'peukalo',
        'vartalo'
    ],
    '✊{{skin_tone}}': [
        'Nostettu Fist',
        ':raised_fist:',
        'Fist Pumppu',
        'isku',
        'käsi',
        'nostettu nyrkki',
        'nyrkki',
        'puristettu',
        'vartalo'
    ],
    '👊{{skin_tone}}': [
        'Saapuva Fist',
        ':oncoming_fist:',
        'Bro Fist',
        'Brofist',
        'Fist Bump',
        'Isku',
        'Suljettu Fist',
        'Nyrkkeilyn Käsi Allekirjoitus',
        'käsi',
        'kohti tuleva nyrkki',
        'nyrkki',
        'puristettu',
        'vartalo'
    ],
    '🤛{{skin_tone}}': [
        'Vasen Nyrkki Pumppu',
        ':left_fist_bump:',
        'nyrkki',
        'nyrkki vasemmalle',
        'vasen'
    ],
    '🤜{{skin_tone}}': [
        'Oikea Fist Bump',
        ':right_fist:bump:',
        'nyrkki',
        'nyrkki oikealle',
        'oikea'
    ],
    '🤌{{skin_tone}}': [
        'Puristetut Sormet',
        ':pinched_fingers:',
        'Ma Che Vuoi',
        'Sormen Kukkaro',
        'käsi supussa',
        'käsiele',
        'kuulustelu',
        'mitä',
        'sarkastinen',
        'sormet',
        'supussa'
    ],
    '👏{{skin_tone}}': [
        'Papimisen Käsien Kyltti',
        ':cap:',
        ':clapping_hands:',
        'Suosionosoituksia',
        'Clap',
        'Taputus',
        'Golf Clap',
        'Pyöreä Suosionosoituksia',
        'käsi',
        'käsien taputus',
        'taputtaa',
        'vartalo'
    ],
    '🙌{{skin_tone}}': [
        'Henkilö nostaa molemmat kädet juhlissa',
        ':raised_hands:',
        ':raising_hands:',
        'Käsien nostaminen',
        'Aseet Ilmassa',
        'Banzai',
        'Festivus Ihme',
        'Hallelujah',
        'Kehua Kädet',
        'Kaksi Kättä',
        'ele',
        'hurraa',
        'juhla',
        'käsi',
        'nostettu',
        'nousevat kädet',
        'vartalo'
    ],
    '👐{{skin_tone}}': [
        'Avaa Käsien Allekirjoitus',
        ':open_hands_sign:',
        'Halaus',
        'Jazz Kädet',
        'avoimet kädet',
        'avoin',
        'käsi',
        'vartalo'
    ],
    '🤲{{skin_tone}}': [
        'Palmut Ylös Yhdessä',
        ':palms_up_together:',
        'Dua',
        'anelu',
        'kämmenet',
        'kämmenet vierekkäin',
        'toive'
    ],
    '🤝{{skin_tone}}': [
        'Kädenpuristus',
        ':handshake:',
        'Ravistus Kädet',
        'käsi',
        'kätellä',
        'sopimus',
        'tapaaminen'
    ],
    '🙏{{skin_tone}}': [
        'Taitettu Kädet',
        ':folded_hands:',
        'Namaste',
        'Ole hyvä',
        'Rukous',
        'Kiitos Olet',
        'Henkilö, jolla on taitettu kädet',
        'kämmenet',
        'kämmenet yhdessä',
        'kiitos',
        'kumarrus',
        'pliis',
        'pyyntö',
        'yläfemma'
    ],
    '✍{{skin_tone}}': [
        'Kirjoitetaan Käsi',
        ':writing_hand:',
        'käsi',
        'kirjoittaa',
        'kirjoittava käsi',
        'vartalo'
    ],
    '🫱{{skin_tone}}': [
        'Oikeanpuoleinen Käsi',
        ':rightwards_hand:',
        'kädenojennus',
        'käsi',
        'oikea käsi',
        'oikealle',
        'oikealle ojentuva käsi'
    ],
    '🫲{{skin_tone}}': [
        'Vasen Käsi',
        ':leftwards_hand:',
        'kädenojennus',
        'käsi',
        'vasemmalle',
        'vasemmalle ojentuva käsi',
        'vasen'
    ],
    '🫳{{skin_tone}}': [
        'Palm Alas Käsi',
        ':palm_down_hand:',
        'ei kelpaa',
        'hätistää',
        'hätyyttää',
        'hus',
        'hylätä',
        'käsi kämmen alaspäin',
        'nostaa',
        'noutaa',
        'pudottaa',
        'tarttua'
    ],
    '🫴{{skin_tone}}': [
        'Palm ylös Käsi',
        ':palm_up_hand:',
        'houkutella',
        'käsi',
        'käsi kämmen ylöspäin',
        'kutsua',
        'nostaa',
        'pidellä',
        'pyydystää',
        'tarjota',
        'viittilöidä',
        'viittoa'
    ],
    '🫰{{skin_tone}}': [
        'Hand with Index Finger ja peukalo Crossed',
        ':hand_with_index_finger_and_thumb_crossed:',
        'anna rahaa',
        'etusormi ja peukalo ristissä',
        'hinta',
        'kallis',
        'napsautus',
        'raha',
        'rakkaus',
        'sydän'
    ],
    '🫵{{skin_tone}}': [
        'Hakemisto osoittaa katsojan',
        ':index_pointing_at_the_viewer:',
        'etusormi osoittaa katsojaa',
        'osoittaa',
        'sinä',
        'sinä siinä'
    ],
    '🫶{{skin_tone}}': [
        'Sydän Kädet',
        ':heart_hands:',
        'Rakkaus',
        'rakas',
        'rakastaa',
        'rakastan sinua',
        'sydän',
        'sydänkädet',
        'sydänkuvio käsillä'
    ],
    '💪{{skin_tone}}': [
        'Pullistettu hauis',
        ':flexed_biceps:',
        'Taipuisat Varren Lihakset',
        'Musle',
        'Vahva',
        'hauis',
        'lihas',
        'pullistaa',
        'sarjakuva',
        'vartalo'
    ],
    '🦵{{skin_tone}}': [
        'Jalka',
        ':leg:',
        'alaraaja',
        'potkaista',
        'potku',
        'raaja'
    ],
    '🦶{{skin_tone}}': [
        'Jalka',
        ':foot:',
        'jalkaterä',
        'potkaista',
        'potku',
        'tallata',
        'töminä'
    ],
    '👂{{skin_tone}}': [
        'Korva',
        ':ear:',
        'Korvat',
        'Kuulemistilaisuus',
        'Kuunteleminen',
        'kuulo',
        'kuunnella',
        'pää',
        'vartalo'
    ],
    '👃{{skin_tone}}': [
        'Nenä',
        ':nose:',
        'Hajuvesi',
        'Nuuskinta',
        'Stinky',
        'haju',
        'pää',
        'tuoksu',
        'vartalo'
    ],
    '🦻{{skin_tone}}': [
        'Kuulo-apua sisältävä korva',
        ':ear_with_hearing_aid:',
        'esteettömyys',
        'huonokuuloinen',
        'kuulolaite',
        'kuulolaite korvassa',
        'kuulonalenema'
    ],
    '🧠': [
        'Aivot',
        ':brain:',
        ':pink:',
        'äly',
        'pää',
        'vartalo',
        'viisas'
    ],
    '🦷': [
        'Hammas',
        ':tooth:',
        ':white:',
        'hammaslääkäri',
        'hampaisto',
        'lääkäri'
    ],
    '👀': [
        'Silmät',
        ':eyes:',
        'Silmämunat',
        'Shifty Silmät',
        'Viisas Silmä',
        'naama',
        'silmä',
        'vartalo'
    ],
    '👁️': [
        'Silmä',
        ':eye:',
        'Yksittäinen Silmä',
        'pää',
        'vartalo'
    ],
    '👅': [
        'Kieli Ulos',
        ':tongue_out:',
        ':red:',
        'kieli',
        'pää',
        'suu',
        'uhma',
        'vartalo'
    ],
    '👄': [
        'Suun',
        ':mouth:',
        'Suuteltavat Huulet',
        'Huulet',
        ':red:',
        'pää',
        'suu',
        'vartalo'
    ],
    '🫦': [
        'Purentava Huuli',
        ':biting_lip:',
        'Huulet',
        ':red:',
        'flirttaileva',
        'hermostunut',
        'huolestunut',
        'huuli',
        'huulipuna',
        'kiusaantunut',
        'pelokas',
        'purra huulta',
        'seksikäs',
        'vaivautunut'
    ],
    '🫀': [
        'Anatominen Sydän',
        ':anatomical_heart:',
        ':red:',
        'elin',
        'kardiologia',
        'pulssi',
        'sydän',
        'syke',
        'verenkierto'
    ],
    '🫁': [
        'Keuhkot',
        ':lungs:',
        ':red:',
        'elin',
        'hengitys',
        'henkäisy'
    ],
    '🦾': [
        'Mekaaninen Varsi',
        ':mechanical_arm:',
        'Vahva',
        ':gray:',
        ':grey:',
        'esteettömyys',
        'tekokäsi'
    ],
    '🦿': [
        'Mekaaninen Jalka',
        ':mechanical_leg:',
        ':gray:',
        ':grey:',
        'esteettömyys',
        'tekojalka'
    ],
    '💅{{skin_tone}}': [
        'Kynsilakka',
        ':nail_polish:',
        'Sormentimet',
        'Manicure',
        'Nonchalant',
        'kosmetiikka',
        'kynsi',
        'kynsihuolto',
        'lakka',
        'manikyyri',
        'vartalo'
    ],
    '🤳{{skin_tone}}': [
        'Selfie',
        ':selfie:',
        'Puhelimen Kamera',
        'Selfie Käsi',
        'kamera',
        'omakuva',
        'puhelin'
    ],
    '🫸{{skin_tone}}': [
        'Oikealle työntävä käsi',
        ':rightwards_pushing_hand:',
        'käsi',
        'kieltäytyä',
        'odota',
        'oikealle',
        'seis',
        'stop',
        'työntö',
        'vartalo',
        'ylävitonen'
    ],
    '🫷{{skin_tone}}': [
        'Vasemmalle työntävä käsi',
        ':leftwards_pushing_hand:',
        'käsi',
        'kieltäytyä',
        'odota',
        'seis',
        'stop',
        'työntö',
        'vartalo',
        'vasemmalle',
        'ylävitonen'
    ],
    '🫆': [
        'Sormenjälki',
        ':fingerprint:',
        'clue',
        'crime',
        'detective',
        'forensics',
        'identity',
        'mystery',
        'print',
        'safety',
        'trace',
        'henkilöllisyys',
        'johtolanka',
        'rikostutkinta',
        'turvallisuus'
    ]
};
/*other*/
emojis_language[lang][13] = {
    '💩': [
        'Poon kasvi',
        ':pile_of_poo:',
        'Koiran Multa',
        'Hymyilevä Katto',
        ':brown:',
        'hirviö',
        'kakka',
        'kakkakasa',
        'lanta',
        'naama',
        'sarjakuva',
        'sonta'
    ],
    '💋': [
        'Suudelman Merkki',
        ':kiss_mark:',
        'Suuteltavat Huulet',
        ':red:',
        'huulet',
        'huulipunajälki',
        'jälki',
        'pusu'
    ],
    '🦴': [
        'Lu',
        ':bone:',
        'koira',
        'luu',
        'luuranko',
        'luusto'
    ],
    '🧳': [
        'Matkatavarat',
        ':luggage:',
        'Matkalaukku',
        'matka',
        'matkatavara',
        'matkustus',
        'pakkaaminen'
    ],
    '🌂': [
        'Suljettu Sateenvarjo',
        ':closed_umbrella:',
        'Tiivistetty Sateenvarjo',
        'Vaaleanpunainen Sateenvarjo',
        ':pink:',
        ':purple:',
        'asuste',
        'sää',
        'sade',
        'sateenvarjo'
    ],
    '☂️': [
        'Sateenvarjo',
        ':umbrella:',
        ':purple:',
        'asuste',
        'sää',
        'sade'
    ],
    '☔': [
        'Sateenvarjo ja sadepisarat',
        ':umbrella_with_rain_drops:',
        ':umbrella:',
        'Saavutus',
        'Rainy',
        'asuste',
        'pisara',
        'sää',
        'sade',
        'sateenvarjo',
        'sateenvarjo ja pisarat'
    ],
    '🧵': [
        'Säikeen poiminta',
        ':spool_of_thread:',
        'lanka',
        'lankarulla',
        'neula',
        'ompelu',
        'rulla',
        'rullalanka'
    ],
    '🧶': [
        'Lanan pallo',
        ':ball_of_yarn:',
        'kerä',
        'kutominen',
        'lanka',
        'lankakerä',
        'neulominen',
        'virkkaus'
    ],
    '💄': [
        'Huulipuna',
        ':lipstick:',
        'Huule Kiilto',
        'Meikki',
        ':red:',
        'kosmetiikka',
        'kosmetiikkaa',
        'meikit'
    ],
    '💍': [
        'Soita',
        ':ring:',
        'Diamond Ring',
        'Sitoutumismekanismi',
        'häissä',
        'kihlat',
        'romantiikka',
        'sormus',
        'timantti'
    ],
    '💎': [
        'Gem kivi',
        ':gem_stone:',
        'Timantti',
        'Jalokivi',
        'Korianteri',
        ':blue:',
        'romantiikka'
    ],
    '💥': [
        'Törmäyksen Symboli',
        ':collision_symbol:',
        'Bang',
        'Räjäytä',
        'Vaikutus',
        'Punainen Spark',
        'Räjähdys',
        'pum',
        'sarjakuva',
        'törmäys'
    ],
    '💫': [
        'Dizzy Symboli',
        ':dizzy_symbol:',
        'Ympyrä Ja Tähti',
        ':yellow:',
        'pyörryttävä',
        'sarjakuva',
        'tähti'
    ],
    '💦': [
        'Splashing Hiki Symboli',
        'sweat_drops',
        'sweat_droplets',
        'Plewdit',
        'Roiskeva Vesi',
        'Vesipisarat',
        ':blue:',
        'hiki',
        'hikipisarat',
        'sarjakuva',
        'vesi'
    ],
    '💨': [
        'Viihdytys Poissa',
        ':dashing_away:',
        'Nopea',
        'Höyry',
        'Vappaus',
        'Tuuli',
        'Dash Symboli',
        'Tuulen puristus',
        'juoksu',
        'pikalähtö',
        'sarjakuva'
    ],
    '🌬️': [
        'Tuulen Kasvot',
        ':wind_face:',
        'Puhallettava Tuuli',
        'Luontoäiti',
        'Tuulen Kirkastaminen Kasvot',
        ':white:',
        'pilvi',
        'puhuri',
        'puuska',
        'sää',
        'tuuli'
    ],
    '🐾': [
        'Sotilaan Tulosteet',
        ':paw_prints:',
        'Kissa Sovitustulosteet',
        'Koiran Paw Tulostaa',
        'Kitten Paw Prints',
        'Puppy Sow Tulostaa',
        'jalka',
        'jälki',
        'käpälä',
        'tassu',
        'tassunjäljet'
    ],
    '🕸️': [
        'Hämähäkki Web',
        ':spider_web:',
        'Cobweb',
        'Verkko',
        'Spiderweb',
        'hämähäkin seitti',
        'hämähäkki',
        'seitti'
    ],
    '🦠': [
        'Mikrobi',
        ':microbe:',
        'Solu',
        'Koronavirus',
        'COVID-19',
        'Germ',
        'Mikro-organismi',
        'Virus',
        ':green:',
        'ameba',
        'bakteeri',
        'sairaus',
        'tiede'
    ],
    '💐': [
        'Kukkakimppu Kukat',
        ':bouquet_of_flowers:',
        'kasvi',
        'kimppu',
        'kukka',
        'romantiikka',
        'treffit'
    ],
    '🌍': [
        'Globe Näyttää Euroopan Ja Afrikan',
        ':globe_showing_europe_africa:',
        ':earth_africa:',
        'Maa',
        'Globe',
        'Planeetta',
        'Maailma',
        'Globe Showing Europe and Africa',
        ':blue:',
        'Afrikka',
        'Eurooppa',
        'maapallo',
        'maapallo jossa näkyy Eurooppa ja Afrikka'
    ],
    '🌎': [
        'Maapallo jossa näkyy Amerikka',
        ':globe_showing_americas:',
        ':earth_americas:',
        'Maa',
        'Globe',
        'Planeetta',
        'Maailma',
        ':blue:',
        'Amerikka',
        'maapallo'
    ],
    '🌏': [
        'Globe Näyttää Aasia-Australia',
        ':globe_showing_asia_australia:',
        ':earth_asia:',
        'Maa',
        'Globe',
        'Planeetta',
        'Maailma',
        'Globe Showing Asia and Australia',
        ':blue:',
        'Aasia',
        'Australia',
        'maapallo',
        'maapallo jossa näkyy Aasia ja Australia'
    ],
    '🌐': [
        'Globe ja Meridians',
        ':globe_with_meridians:',
        'Internet',
        'Maailman Laaja Verkko',
        'WWW',
        'maailma',
        'maapallo',
        'netti',
        'pituuspiirit'
    ],
    '🌑': [
        'Uusi Kuu Symboli',
        ':new_moon:',
        'Tumma Kuu',
        'Varjo Kuu',
        'Solar Eclipse',
        ':black:',
        'kuu',
        'pimeä',
        'sää',
        'taivaankappale',
        'uusikuu'
    ],
    '🌒': [
        'Kasvava Kuun Symboli',
        ':waxing_crescent_moon:',
        ':yellow:',
        ':black:',
        'kasvava',
        'kasvava kuunsirppi',
        'kuu',
        'sää',
        'sirppi',
        'taivaankappale'
    ],
    '🌓': [
        'Ensimmäisen Neljännen Kuun Symboli',
        ':first_quarter_moon:',
        ':yellow:',
        ':black:',
        'ensimmäinen neljänneskuu',
        'kuu',
        'puolikuu',
        'sää',
        'taivaankappale'
    ],
    '🌔': [
        'Kasvava Kuu Symboli',
        ':moon:',
        ':waxing_gibbous_moon:',
        ':yellow:',
        ':black:',
        'kasvava',
        'kasvava puolikuu',
        'kuu',
        'sää',
        'taivaankappale'
    ],
    '🌕': [
        'Full Moon Symboli',
        ':full_moon:',
        ':yellow:',
        'kuu',
        'sää',
        'taivaankappale',
        'täysi',
        'täysikuu'
    ],
    '🌖': [
        'Haluava Gibbous Kuu Symboli',
        ':waning_gibbous_moon:',
        ':yellow:',
        ':black:',
        'kuu',
        'sää',
        'taivaankappale',
        'vähenevä',
        'vähenevä puolikuu'
    ],
    '🌗': [
        'Viimeinen Neljännesvuosi Kuu Symboli',
        ':last_quarter_moon:',
        ':yellow:',
        ':black:',
        'kuu',
        'puolikuu',
        'sää',
        'taivaankappale',
        'viimeinen neljänneskuu'
    ],
    '🌘': [
        'Haluava Kuun Symboli',
        ':waning_crescent_moon:',
        ':yellow:',
        ':black:',
        'kuu',
        'sää',
        'sirppi',
        'taivaankappale',
        'vähenevä',
        'vähenevä kuunsirppi'
    ],
    '🌙': [
        'Kuu Crescent',
        ':crescent_moon:',
        ':yellow:',
        'kuu',
        'kuunsirppi',
        'sää',
        'sirppi',
        'taivaankappale'
    ],
    '🌚': [
        'Uusi kuu kasvoilla',
        ':new_moon_with_face:',
        'Hiipivä Kuu',
        'Tumma Kuu Kasvot',
        'Nuorempi Kuu',
        ':black:',
        ':gray:',
        ':grey:',
        'kasvot',
        'kuu',
        'sää',
        'taivaankappale',
        'uudenkuun kasvot'
    ],
    '🌝': [
        'Täysi kuu kasvoilla',
        ':full_moon_with_face:',
        'Moonface',
        'Smiley Moon',
        'Hymyyttävä Kuu',
        ':yellow:',
        'kasvot',
        'kirkas',
        'kuu',
        'sää',
        'täysikuu kasvoilla',
        'valo'
    ],
    '🌛': [
        'Ensimmäinen neljäsosa Moon kasvoilla',
        ':first_quarter_moon_with_face:',
        ':first_quarter_moon_face:',
        ':yellow:',
        'kasvava puolikuu kasvoilla',
        'kasvot',
        'kuu',
        'puolikuu',
        'sää',
        'taivaankappale'
    ],
    '🌜': [
        'Viimeinen neljäsosa Moon kasvoilla',
        ':last_quarter_moon_with_face:',
        ':last_quarter_moon_face:',
        ':yellow:',
        'kasvot',
        'kuu',
        'puolikuu',
        'sää',
        'taivaankappale',
        'vähenevä puolikuu kasvoilla'
    ],
    '🌞': [
        'Aurinko kasvoilla',
        ':sun_with_face:',
        'Hymy Su',
        'Sunface',
        'Hymyilevä Aurinko',
        ':yellow:',
        'aurinko',
        'kasvot',
        'kuu',
        'paiste',
        'sää',
        'valo'
    ],
    '☀️': [
        'Su',
        ':sun:',
        'Auringonpaiste',
        ':yellow:',
        'helle',
        'kirkas',
        'paiste',
        'sää',
        'säteet'
    ],
    '⭐': [
        'Tähti',
        ':star:',
        'Valkoinen Keskipitkä Tähti',
        ':yellow:',
        'tähtitiede'
    ],
    '🌟': [
        'Hehkuva Tähti',
        ':glowing_star:',
        'Shining Star',
        ':yellow:',
        'loistava tähti',
        'loiste',
        'säihke',
        'tähti',
        'valo'
    ],
    '☁️': [
        'Pilvi',
        ':cloud:',
        'Pilvinen',
        'Pilvistä',
        ':white:',
        'sää'
    ],
    '⛅': [
        'Aurinko Pilven Takana',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        ':white:',
        'aurinko',
        'aurinko pilvessä',
        'pilvi',
        'sää'
    ],
    '⛈️': [
        'Pilvi Lightning ja sade',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        'Thunder Cloud ja sade',
        ':white:',
        'pilvi',
        'sää',
        'sade',
        'salama',
        'ukkonen',
        'ukkospilvi ja sade'
    ],
    '🌤️': [
        'Valkoinen aurinko, jossa pieni pilvi',
        ':mostly_sunny:',
        ':sun_behind_small_cloud:',
        ':sun_small_cloud:',
        ':white_sun_small_cloud:',
        ':white_sun_with_small_cloud:',
        ':white:',
        'aurinko',
        'aurinko ja pieni pilvi',
        'pilvi',
        'sää'
    ],
    '🌥️': [
        'Aurinko Suuren Pilven Takana',
        ':sun_behind_large_cloud:',
        'Valkoinen Aurinko Pilven Takana',
        ':white:',
        'aurinko',
        'aurinko ja suuri pilvi',
        'pilvi',
        'sää'
    ],
    '🌦️': [
        'Valkoinen aurinko pilven takana sateella',
        ':sun_behind_rain_cloud:',
        ':partly_sunny_rain:',
        ':white_sun_rain_cloud:',
        ':white_sun_behind_cloud_with_rain:',
        ':white:',
        'aurinko',
        'aurinko sadepilvessä',
        'pilvi',
        'sää',
        'sade'
    ],
    '🌧️': [
        'Pilvi sateella',
        ':cloud_with_rain:',
        ':white:',
        'pilvi',
        'sää',
        'sade',
        'sadepilvi'
    ],
    '🌨️': [
        'Pilvi lunta',
        ':cloud_with_snow:',
        ':white:',
        'lumi',
        'lumisade',
        'lumisadepilvi',
        'pilvi',
        'pyry',
        'sää'
    ],
    '🌩️': [
        'Pilvi Lightning kanssa',
        ':cloud_with_lightning:',
        ':white:',
        'pilvi',
        'sää',
        'salama',
        'ukkonen',
        'ukkospilvi'
    ],
    '🌪️': [
        'Hurrikaani',
        ':tornado:',
        'Pilvi Tornadon kanssa',
        'hirmumyrsky',
        'sää',
        'tornado'
    ],
    '🌫️': [
        'Sumu',
        ':fag:',
        ':white:',
        ':gray:',
        ':grey:',
        'sää',
        'usva',
        'utu'
    ],
    '🌈': [
        'Sateenkaari',
        ':rainbow:',
        'Gay Pride',
        'Ensisijainen Sateenkaari',
        'LGBTQIA+',
        'LGBT+',
        'biseksuali',
        'genderqueer',
        'hlbt',
        'hlbtq',
        'hlbtqia',
        'homo',
        'lesbo',
        'queer',
        'sää',
        'sade',
        'trans'
    ],
    '❄️': [
        'Lumihiutale',
        ':snowflake:',
        'Lumi',
        'Torni',
        ':white:',
        'hiutale',
        'kylmä',
        'sää'
    ],
    '🌀': [
        'Syklooni',
        ':cyclone:',
        'Hurrikaani',
        'Spiraali',
        'Pyöritä',
        'Tornado',
        'hirmumyrsky',
        'pyörre',
        'pyörremyrsky',
        'sää',
        'sykloni'
    ],
    '⚡': [
        'Korkea Jännitetunnus',
        ':high_voltage_sign:',
        'Salama Bolt',
        'Ukkospultti',
        'Korkea Jännite',
        'korkeajännite',
        'sähkö',
        'sähköisku',
        'vaara',
        'virta'
    ],
    '☃️': [
        'Lumiukko',
        ':snowman:',
        'Lumiukko Lumihiutaleilla',
        ':white:',
        'kylmä',
        'lumi',
        'sää'
    ],
    '⛄': [
        'Lumiukko Ilman Lumiukkoa',
        'lumiukko_without_snow',
        ':snowman:',
        'Upea Lumiukko',
        'Olaf',
        'Lumiukko',
        ':white:',
        'kylmä',
        'lumi',
        'lumiukko ilman lunta',
        'sää'
    ],
    '☄️': [
        'Komeetta',
        ':comet:',
        'avaruus',
        'pyrstötähti'
    ],
    '🔥': [
        'Tulipalo',
        ':fire:',
        'Liekki',
        'Kuuma',
        'Lit',
        'Snapstreak',
        ':red:',
        'lieska',
        'nuotio',
        'tuli'
    ],
    '💧': [
        'Pisara',
        ':droplet:',
        'Vesi',
        'Vesipisara',
        ':blue:',
        'hiki',
        'sää',
        'tippa'
    ],
    '✨': [
        'Säihke',
        ':sparkles:',
        'Glitter',
        'Shiny',
        'Uusi',
        'loiste',
        'tähti',
        'taika'
    ],
    '🫟': [
        'Roiske',
        ':splatter:',
        'drip',
        'holi',
        'ink',
        'liquid',
        'mess',
        'paint',
        'spill',
        'stain',
        'maali',
        'tahra'
    ],
    '🌊': [
        'Veden Aallo',
        ':water_wave:',
        'Ranta',
        'Valtameren Aalto',
        'Meri',
        ':blue:',
        'aalto',
        'tyrsky',
        'valtameri',
        'vesi'
    ],
    '🎄': [
        'Joulukuusi',
        'joulupuut',
        'Joulu',
        'Xmas Puu',
        ':green:',
        'joulupuu',
        'juhla',
        'kuusi'
    ],
    '🎃': [
        'Jack-O-Lyhty',
        'jack_o_lyhty',
        'Halloween',
        'Kurpitsa',
        ':orange:',
        'juhla',
        'kaivertaa',
        'kurpitsalyhty'
    ],
    '🌻': [
        'Auringonkukka',
        ':sunflower:',
        'Keltainen Kukka',
        ':yellow:',
        'aurinko',
        'kasvi',
        'kukka'
    ],
    '🌼': [
        'Kukinta',
        ':blossom:',
        'Kukkiva Kukka',
        'Daisy',
        'Keltainen Kukka',
        ':yellow:',
        'kasvi',
        'kukka'
    ],
    '🌷': [
        'Tulppaani',
        ':tulip:',
        ':pink:',
        'kasvi',
        'kukka'
    ],
    '🌹': [
        'Ruusu Kukka',
        ':rose_flower:',
        'Punainen Ruusu',
        ':red:',
        'kasvi',
        'kukka',
        'ruusu'
    ],
    '☘️': [
        'Kolmiapila',
        ':shamrock:',
        'Apila',
        'Trefoil',
        ':green:',
        'kasvi'
    ],
    '🍀': [
        'Neljä Lehtisapila',
        ':four_leaf_clover:',
        'Apila',
        'Irlanti',
        'Onnekas',
        'Fortune',
        ':green:',
        'kasvi',
        'lehti',
        'neliapila',
        'nelilehtinen',
        'neljä'
    ],
    '🌸': [
        'Kirsikankukka',
        ':cherry_blossom:',
        'Vaaleanpunainen Kukka',
        'Sakura',
        ':pink:',
        'kasvi',
        'kirsikka',
        'kukka'
    ],
    '💮': [
        'Valkoinen Kukka',
        ':white_flower:',
        'Cherry Blossom',
        'Paperi Doilis',
        'Hyvin Tehty Leima',
        ':white:',
        'kukka'
    ],
    '🌺': [
        'Kiinanruusu',
        ':hibiscus:',
        ':red:',
        'kasvi',
        'kukka'
    ],
    '🏵️': [
        'Rosetti',
        ':rosette:',
        ':orange:',
        ':yellow:',
        'kasvi',
        'ruusuke'
    ],
    '🥀': [
        'Nuutunut kukka',
        ':wilted_rose:',
        'Wilted Flower',
        ':rose:',
        ':wilted_flower:',
        'Dying Flower',
        'Dead Flower',
        ':red:',
        'dying',
        'flower',
        'wilted',
        'kukka',
        'nuutunut'
    ],
    '🌱': [
        'Taimi',
        ':seedling:',
        'Kevät',
        'Sprout',
        'Itäminen',
        ':green:',
        'kasvi',
        'verso'
    ],
    '🌲': [
        'Evergreen Puu',
        ':evergreen_tree:',
        'Fir Puu',
        'Mänty Puu',
        ':green:',
        'joulukuusi',
        'kasvi',
        'metsä',
        'puu'
    ],
    '🌳': [
        'Lehtipuu',
        ':deciduous_tree:',
        'Pyöristetty Puu',
        ':green:',
        'kasvi',
        'palmu',
        'puu'
    ],
    '🪾': [
        'Lehdetön puu',
        ':leafless_tree:',
        'bare',
        'barren',
        'branches',
        'dead',
        'drought',
        'leafless',
        'tree',
        'trunk',
        'winter',
        'wood',
        'kelo',
        'kuivuus',
        'lehdetön',
        'oksat',
        'paljas',
        'talvi'
    ],
    '🌴': [
        'Palm Puu',
        ':palm_tree:',
        'Kookospuu',
        ':green:',
        'kasvi',
        'palmu',
        'puu'
    ],
    '🎋': [
        'Tanabata Puu',
        ':tanabata_tree:',
        'Tanabata',
        'Toiveluu',
        'bambu',
        'Japani',
        'juhla',
        'puu',
        'tanabatapuu'
    ],
    '🎍': [
        'Mänty Koristelu',
        ':pine_decoration:',
        'Bambu',
        'Kadomatsu',
        'Uuden Vuoden Koristelu',
        'havu',
        'Japani',
        'juhla',
        'puukoriste'
    ],
    '🌵': [
        'Kaktus',
        ':cactus:',
        'Desert',
        ':green:',
        'kasvi'
    ],
    '🌾': [
        'Riisin Sheaf',
        ':sheaf_of_rice:',
        'Rajaa',
        'Viljely',
        'Vehnä',
        'Riisin korva',
        'kasvi',
        'riisi',
        'riisikasvi',
        'tähkä'
    ],
    '🌿': [
        'Yrtti',
        ':herb:',
        'Rajaa',
        'Kasvi',
        ':green:',
        'lehti'
    ],
    '🍁': [
        'Vaahteran Lehti',
        ':maple_leaf:',
        'Kanada',
        'Kanadalainen',
        'Vaahto',
        ':brown:',
        'kasvi',
        'lehti',
        'putoava',
        'vaahtera',
        'vaahteranlehti'
    ],
    '🍂': [
        'Kaasunainen Lehti',
        ':fallen_leaf:',
        'Syksyn Lehti',
        'Syksyn Lehdet',
        'Ruskeat Lehdet',
        'Pudonta Lehdet',
        'Kaatuneet Lehdet',
        ':brown:',
        'kasvi',
        'lehti',
        'pudonnut lehti',
        'putoava'
    ],
    '🍃': [
        'Lehti tuulessa',
        ':leaf_fluttering_in_wind:',
        ':leaves:',
        'Vihreät Lehdet',
        'Kevät',
        ':green:',
        'kasvi',
        'lehti',
        'puhaltaa',
        'tuuli'
    ],
    '🪴': [
        'Pottettu Kasvi',
        ':potted_plant:',
        ':green:',
        'hoivata',
        'hyödytön',
        'kasvaa',
        'kasvi',
        'kokousfiikus',
        'koriste',
        'koti',
        'tylsä'
    ],
    '🪸': [
        'Koralli',
        ':coral:',
        'Ilmastonmuutos',
        'koralliriutta',
        'meri',
        'riutta'
    ],
    '🪷': [
        'Lootus',
        ':lotus:',
        'Puhtaus',
        'Kauneus',
        'Rauhallisuus',
        'Tietoisuus',
        'buddhalaisuus',
        'hindulaisuus',
        'Intia',
        'kukka',
        'rauhallinen',
        'viattomuus'
    ],
    '🪻': [
        'Hyasintti',
        ':hyacinth:',
        'Purple flower',
        ':purple:',
        'kasvi',
        'kukka',
        'laventeli',
        'leijonankita',
        'luonto',
        'lupiini',
        'sinilupiini',
        'syreeni',
        'violetti'
    ],
    '🫛': [
        'Herneenpalko',
        ':pea_pod:',
        ':green:',
        'edamame',
        'herne',
        'palko',
        'palkokasvi',
        'pavut',
        'ruoka',
        'vihannes'
    ],
    '🫚': [
        'Inkivääri',
        ':ginger:',
        'Spice',
        'Flavour',
        ':brown:',
        'juuri',
        'mauste',
        'olut',
        'ruoka'
    ],
    '🔑': [
        'Avain',
        ':key:',
        'Kultainen Avain',
        ':gold:',
        ':yellow:',
        'lukittu',
        'salasana'
    ],
    '🗝️': [
        'Vanha Avain',
        ':old_key:',
        ':brown:',
        'avain',
        'lukko',
        'vanha',
        'vihje'
    ],
    '🔨': [
        'Vasara',
        ':hammer:',
        'Claw Vasara',
        'Handyman',
        'Työkalu',
        'korjaus'
    ],
    '⛏️': [
        'Valitse',
        ':pick:',
        'Hakku',
        'kaivaa',
        'kaivos',
        'työkalu'
    ],
    '🪓': [
        'Kirves',
        ':axe:',
        'palomiehen',
        'hakata',
        'halkoa',
        'metsä',
        'pilkkoa',
        'puu'
    ],
    '🪚': [
        'Kirvesmiehen Saha',
        ':carpentry_saw:',
        'käsisaha',
        'puuseppä',
        'saha',
        'sahatavara',
        'työkalu'
    ],
    '🪛': [
        'Ruuvitalvi',
        ':screwdriver:',
        'meisseli',
        'ruuvi',
        'ruuvimeisseli',
        'taltta',
        'työkalu'
    ],
    '🪝': [
        'Koukku',
        ':hook:',
        'haka',
        'koukuttaa'
    ],
    '🪠': [
        'Viemäripumppu',
        ':plunger:',
        'imukuppi',
        'kakka',
        'putkimies',
        'WC'
    ],
    '🪣': [
        'Ämpäri',
        ':bucket:',
        'sanko'
    ],
    '🔩': [
        'Nut ja Bolt',
        ':nut_and_bolt:',
        'Bolt',
        'Ruuvi',
        ':gray:',
        ':grey:',
        'mutteri',
        'ruuvi ja mutteri',
        'työkalu'
    ],
    '🗜️': [
        'Klamppu',
        ':clamp:',
        'Taulukko Vice',
        'WinZip',
        'Pakkaus',
        ':gray:',
        ':grey:',
        'puristin',
        'ruuvipenkki',
        'ruuvipuristin',
        'työkalu'
    ],
    '🔒': [
        'Lukittu',
        ':locked:',
        'Suljettu Lukitus',
        'Padlock',
        'kiinni',
        'lukko',
        'yksityinen'
    ],
    '🔓': [
        'Avattu',
        ':unlocked:',
        'Avaa Padlock',
        'Avaa Lukitus',
        'auki',
        'avata',
        'lukko'
    ],
    '🔏': [
        'Lukittu kynillä',
        ':locked_with_pen:',
        'Lukitse Ja Kynä',
        'Lukitse Lähdekynä Kanssa',
        'Lukitse mustekynällä',
        'kirjoittaa',
        'lukko',
        'lukko ja kynä',
        'mustekynä',
        'suojaus'
    ],
    '🔐': [
        'Lukittu avaimella',
        ':locked_with_key:',
        'Suljettu lukitus avaimella',
        'avain',
        'avain ja lukko kiinni',
        'kiinni',
        'lukko',
        'pyörä',
        'turva'
    ],
    '🗡️': [
        'Tikari',
        ':dagger:',
        'Veitsi Aseen',
        ':gray:',
        ':grey:',
        'ase',
        'miekka',
        'teräase',
        'veitsi'
    ],
    '⚔️': [
        'Ristetyt Miekat',
        ':crossed_swords:',
        ':gray:',
        ':grey:',
        'ase',
        'miekat ristissä',
        'miekka',
        'risti'
    ],
    '🔫': [
        'Vesipyssy',
        ':pistol:',
        'Gun',
        'Revolveri',
        'Squirt Gun',
        'Veden Aseet',
        'Veden Pistooli',
        'pistooli',
        'pyssy'
    ],
    '🧰': [
        'Työkalupakki',
        ':toolbox:',
        ':red:',
        'laatikko',
        'mekaaninen',
        'pakki',
        'työkalu',
        'työkalulaatikko'
    ],
    '🧲': [
        'Magneetti',
        ':magnet:',
        ':red:',
        'hevosenkenkä',
        'magneettinen',
        'negatiivinen',
        'positiivinen',
        'puoleensavetävä'
    ],
    '💉': [
        'Ruisku',
        ':syringe:',
        'Veren Lahjoitus',
        'Veren Testaus',
        'Neula',
        'Rokotus',
        'veri',
        'sairas',
        'ill',
        'lääkäri',
        'lääke',
        'piikki',
        'rokote',
        'tauti',
        'työkalu'
    ],
    '🧬': [
        'Dna',
        ':dna:',
        'Dna Double Helix',
        'biologi',
        'evoluutio',
        'geeni',
        'genetiikka',
        'perimä'
    ],
    '🧪': [
        'Testaa Putki',
        ':test_tube:',
        ':green:',
        'kemia',
        'kemisti',
        'koe',
        'koeputki',
        'laboratorio',
        'tiede'
    ],
    '🛏️': [
        'Sänky',
        ':bed:',
        'Makuuhuone',
        'hotelli',
        'nukkua',
        'uni'
    ],
    '🛋️': [
        'Kupongi ja lamppu',
        ':couch_and_lamp:',
        'Lounge',
        'Settee',
        'Sohva',
        'hotelli',
        'lamppu',
        'sohva ja lamppu'
    ],
    '🪑': [
        'Tuoli',
        ':chair:',
        'istua',
        'istuin',
        'istumapaikka'
    ],
    '🚪': [
        'Ovi',
        ':door:',
        'Oviaukko',
        'Edessä Ovi'
    ],
    '🪟': [
        'Ikkuna',
        ':window:',
        'aukko',
        'kehys',
        'läpinäkyvä',
        'näkymä',
        'raikas ilma'
    ],
    '🪜': [
        'Tikkaat',
        ':ladder:',
        'askelma',
        'kiivetä',
        'tikapuut'
    ],
    '🪞': [
        'Peilaa',
        ':mirror:',
        'heijastus',
        'meikkaus',
        'peilata',
        'peili'
    ],
    '🚽': [
        'WC',
        ':toilet:',
        'Kylpyhuone',
        'Loo',
        'Restroom',
        ':white:',
        'vessa',
        'vessanpönttö'
    ],
    '🚿': [
        'Suihku',
        ':shower:',
        'Suihkun Päähaara',
        'vesi'
    ],
    '🛁': [
        'Kylpyamme,',
        ':bathtub:',
        'Kupla Kylpy',
        ':shower:',
        'amme',
        'kylpy',
        'kylpyamme'
    ],
    '🧴': [
        'Hoitoainepullo',
        ':location_bottle:',
        'aurinkovoide',
        'hoitoaine',
        'kosteusvoide',
        'sampoo',
        'shampoo'
    ],
    '🧷': [
        'Turvallinen PIN-koodi',
        ':safety_pin:',
        ':gray:',
        ':grey:',
        'hakaneula',
        'punk',
        'punkkari',
        'vaippa'
    ],
    '🧺': [
        'Kori',
        ':basket:',
        ':brown:',
        'maatalous',
        'piknik',
        'pyykki',
        'pyykkikori'
    ],
    '🧻': [
        'Paperin asema',
        ':roll_of_paper:',
        'WC-paperi',
        ':white:',
        'paperipyyhkeet',
        'paperirulla',
        'talouspaperi',
        'vessapaperi'
    ],
    '🧼': [
        'Saippuan baari',
        ':bar_of_soap:',
        'Tidy',
        'Clean',
        'Scrub',
        'kylpy',
        'palasaippua',
        'peseytyminen',
        'saippua',
        'saippuavaahto',
        'siivous'
    ],
    '🧽': [
        'Sieni',
        ':sponge:',
        ':yellow:',
        'huokoinen',
        'imukykyinen',
        'pesu',
        'pesusieni',
        'siivous'
    ],
    '🧯': [
        'Palonsammutin',
        ':fire_extinguisher:',
        ':red:',
        'palosammutin',
        'sammutin',
        'sammuttaa',
        'sammutusväline',
        'tuli',
        'tulipalo'
    ],
    '🚬': [
        'Savuke',
        ':cigarette:',
        'Savun Symboli',
        'tupakointi'
    ],
    '⚰️': [
        'Kahvi',
        ':coffin:',
        'Casket',
        'Hautajaiset',
        ':brown:',
        'arkku',
        'kuolema',
        'ruumisarkku',
        'vampyyri'
    ],
    '⚱️': [
        'Hautajaiset Urn',
        ':funeral_urn:',
        'Maljakko',
        'hautajaiset',
        'kuolema',
        'tuhkauurna',
        'uurna'
    ],
    '🛡️': [
        'Kilpi',
        ':shield:',
        'ase'
    ],
    '⚙️': [
        'Vaihde',
        ':gear:',
        'Asetukset',
        'Valinnat',
        ':gray:',
        ':grey:',
        'hammasratas',
        'työkalu'
    ],
    '⚒️': [
        'Hakku ja vasara',
        ':hammer_and_pick:',
        'Tools',
        'hammer',
        'pick',
        'tool',
        'hakku',
        'työkalu',
        'vasara'
    ],
    '🛠️': [
        'Jakoavain ja vasara',
        ':hammer_and_wrench:',
        'Tools',
        'hammer',
        'spanner',
        'tool',
        'wrench',
        'jakoavain',
        'työkalu',
        'vasara'
    ],
    '🔧': [
        'Jakoavain',
        ':wrench:',
        'Tools',
        'home',
        'improvement',
        'spanner',
        'tool',
        'työkalu'
    ],
    '📒': [
        'Tilikirja',
        ':ledger:',
        'Office',
        'notebook',
        'kirja',
        'kirjanpito',
        'lehtiö'
    ],
    '💹': [
        'Yen ja nouseva käyrä',
        ':chart_increasing_with_yen:',
        'Office',
        'bank',
        'chart',
        'currency',
        'graph',
        'growth',
        'increasing',
        'market',
        'money',
        'rise',
        'trend',
        'upward',
        'yen',
        'kasvu',
        'käyrä',
        'markkinat',
        'nousu',
        'pankki',
        'raha',
        'valuutta'
    ],
    '✉️': [
        'Kirjekuori',
        ':envelope:',
        'Office',
        'Email',
        'e-mail',
        'letter',
        'kirje',
        'sähköposti',
        'viesti'
    ],
    '🗒️': [
        'Kierrelehtiö',
        ':spiral_notepad:',
        'Office',
        'note',
        'notepad',
        'pad',
        'spiral',
        'kierre',
        'lehtiö',
        'muistio'
    ],
    '⚖️': [
        'Saldon Mittakaava',
        ':balance_scale:',
        'Oikeusasioiden laajuus',
        'horoskooppi',
        'horoskooppimerkki',
        'oikeus',
        'punnus',
        'työkalu',
        'vaaka'
    ],
    '⛓️': [
        'Ketjut',
        ':chains:',
        'ketju'
    ],
    '🔗': [
        'Linkki',
        ':link:',
        'Ketju',
        'Hyperlinkki',
        'Linkitetty Ketju',
        ':gray:',
        ':grey:',
        'lenkki'
    ],
    '⛓️‍💥': [
        'Katkennut ketju',
        ':broken_chain:',
        'Chain',
        'Hyperlink',
        'Linked Chain',
        'Unlinked chain',
        ':gray:',
        ':grey:',
        'irti kahleista',
        'käsiraudat',
        'katketa',
        'ketju',
        'vapaus'
    ],
    '💀': [
        'Pääkallo',
        ':skull:',
        'Kuolema',
        'Harmaa Pääkallo',
        'Luuranko',
        ':white:',
        'hirviö',
        'naama',
        'ruumis',
        'satu'
    ],
    '☠️': [
        'Kallo ja ristiluut',
        ':skull_and_crossbones:',
        ':white:',
        'hirviö',
        'kuolema',
        'myrkyllinen',
        'naama',
        'pääkallo',
        'pääkallo ja reisiluut',
        'reisiluut',
        'ruumis'
    ],
    '🎡': [
        'Maailmanpyörä',
        ':ferris_wheel:',
        'Iso Pyörä',
        'Fairgroundl',
        'Havaintopyörä',
        'huvipuisto'
    ],
    '⛽': [
        'Polttoaineen Pumppu',
        'polttoaine_pumppu:',
        'Öljy',
        'Bensiini',
        'Kaasu',
        ':red:',
        'asema',
        'bensapumppu',
        'polttoaine'
    ],
    '🚨': [
        'Poliisiautot Kehittyvä Valo',
        ':rotating_light:',
        ':police_police_car:',
        'Hätävalo',
        'Vilkkuva Vaalea',
        'Siren',
        ':red:',
        'hälytys',
        'poliisi',
        'valo',
        'vilkku'
    ],
    '🚥': [
        'Vaakasuora Liikenne Valo',
        ':horizontal_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        'liikenne',
        'liikennevalo',
        'vaakasuuntaiset liikennevalot',
        'valo'
    ],
    '🚦': [
        'Pystysuora Liikennettä Koskeva Valo',
        ':vertical_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        'ajaa',
        'liikenne',
        'liikennevalo',
        'risteys',
        'valo'
    ],
    '⚓': [
        'Admiralty Kuvio Ankkuri',
        ':anchor:',
        'Kalastaja',
        'alus',
        'ankkuri',
        'laiva',
        'merenkulku',
        'meri'
    ],
    '🚧': [
        'Rakentamisen Allekirjoitus',
        ':construction_sign:',
        'Musta Ja Keltainen Raidallinen Kyltti',
        ':yellow:',
        ':black:',
        'este',
        'rakennustyömaa',
        'tietyö',
        'tietyömaa'
    ],
    '🪂': [
        'Laskuvarjo',
        ':parachute:',
        'laskuvarjohyppy',
        'riippuliito',
        'varjoliito'
    ],
    '💺': [
        'Istuin',
        ':seat:',
        'Bussin Lentokone Junan Lentokone',
        'lentokone',
        'tuoli'
    ],
    '🪐': [
        'Saturnus',
        ':saturn:',
        'rengasplaneetta'
    ],
    '🎆': [
        'Ilotulitus',
        ':fireworks:',
        'Räjähdys',
        'juhla'
    ],
    '🎇': [
        'Tähtisadetikku',
        ':senko_hanabi:',
        'Ilotulitus Sparkler',
        'ilotulite',
        'juhla',
        'tähtisade'
    ],
    '💷': [
        'Puntaseteli',
        ':pound:',
        ':pound_banknote:',
        '20 £ Huomautus',
        'Kaksikymmentä Quid-muistiota',
        'Seteli, jossa on punta',
        ':purple:',
        'Money',
        'pankki',
        'punta',
        'raha',
        'seteli',
        'valuutta'
    ],
    '💶': [
        'Euroseteli',
        ':euro:',
        ':euro_banknote:',
        '100 € Muistiinpano',
        'Seteli, jossa on Euro Sign',
        ':blue:',
        'Money',
        'euro',
        'pankki',
        'raha',
        'seteli',
        'valuutta'
    ],
    '💵': [
        'Dollari Banknote',
        ':dollar:',
        ':dollar_banknote:',
        '$1 Huomautus',
        'Seteli, jossa on dollarimerkki',
        'Dollarin Lasku',
        'American Dollari',
        ':green:',
        'Money',
        'dollari',
        'dollariseteli',
        'pankki',
        'raha',
        'seteli',
        'valuutta'
    ],
    '💴': [
        'Yen-seteli',
        ':yen:',
        ':yen_banknote:',
        '¼ 1000 Huomautus',
        'Jeni Huomautus',
        'Seteli, jossa on Yen Sign',
        ':yellow:',
        'Money',
        'pankki',
        'raha',
        'seteli',
        'valuutta',
        'yen'
    ],
    '⛺': [
        'Teltta',
        ':camping_tent:',
        'leirintä',
        'telttailu'
    ],
    '⛲': [
        'Suihkulähde',
        ':fountain:',
        'Veden Ominaisuus',
        'Veden Suihku',
        'Puisto',
        'suihku',
        'vesi'
    ],
    '💰': [
        'Raha Pussi',
        ':money_bag:',
        'Moneybags',
        'Rikas',
        '$',
        'raha',
        'rahapussi',
        'rahasäkki',
        'säkki'
    ],
    '🪎': [
        'Aarrearkku',
        ':treasure_chest:',
        'gem',
        'gold',
        'jewels',
        'loot',
        'money',
        'prize',
        'silver',
        'valuables',
        'wealth',
        'arvoesineet',
        'hopea',
        'jalokivi',
        'korut',
        'kulta',
        'palkinto',
        'raha',
        'ryöstösaalis',
        'vauraus'
    ],
    '💸': [
        'Raha siipeillä',
        ':money_with_wings:',
        'Lentävä Raha',
        ' Menettää Rahaa',
        'pankki',
        'raha',
        'rahalla on siivet',
        'seteli',
        'siivet',
        'valuutta'
    ],
    '🏷️': [
        'Tunnisteen Tagi',
        ':label_tag:',
        'etiketti',
        'kortti',
        'lappu',
        'lipuke'
    ],
    '🔖': [
        'Kirjanmerkki',
        ':bookmark:',
        'Hinnan Tunniste',
        'Tunniste',
        'merkki'
    ],
    '📑': [
        'Lisää Välilehdet Kirjanmerkkeihin',
        ':bookmark_tabs:',
        ':white:',
        'kirjanmerkki',
        'kirjanmerkkivälilehdet',
        'merkki',
        'välilehti'
    ],
    '📯': [
        'Postinumero',
        ':postal_horn:',
        'Bugle',
        'Ranskan Sarvi',
        'posti',
        'postitorvi',
        'soitin',
        'torvi'
    ],
    '🪁': [
        'Leija',
        ':kite:',
        ':purple:',
        'leijailla',
        'lennättää'
    ],
    '🪀': [
        'Jo-Yo',
        ':yo_yo:',
        ':yo-yo:',
        'jojo',
        'jojoilla',
        'lelu'
    ],
    '🎊': [
        'Konfettipallo',
        ':confetti_ball:',
        'Confetti',
        'juhla',
        'konfetti',
        'koristepaperi'
    ],
    '🎉': [
        'Puolueen Popperi',
        ':party_popper:',
        'Juhla',
        'Juhlahattu',
        'hurraa',
        'paukkuserpentiini',
        'yllätys'
    ],
    '🎈': [
        'Ilmapallo',
        ':balloon:',
        'Juhlat',
        'Punainen Ilmapallo',
        ':red:',
        'juhla'
    ],
    '🌡️': [
        'Lämpömittari',
        ':thermometer:',
        'Kuuma Sää',
        'Lämpötila',
        ':red:',
        'sää'
    ],
    '🛢️': [
        'Öljyä Rumpu',
        ':oil_drum:',
        'öljy',
        'öljytynnyri',
        'tynnyri'
    ],
    '💣': [
        'Pommi',
        ':bomb:',
        'puomi',
        'räjähdys',
        'sarjakuva'
    ],
    '🔪': [
        'Keittiö Veitsi',
        ':kitchen_knife:',
        'Veitsi',
        'Butchers Veitsi',
        'Hocho',
        'keittiöveitsi',
        'leikkuuveitsi',
        'ruoanlaitto',
        'teräase',
        'työkalu'
    ],
    '🏺': [
        'Amfora',
        ':amphora:',
        'Purkki',
        'Maljakko',
        'horoskooppi',
        'horoskooppimerkki',
        'juoma',
        'kannu',
        'ruoanlaitto',
        'vesimies'
    ],
    '🗺️': [
        'Maailman Kartta',
        ':world_map:',
        'kartta',
        'maailma',
        'maailmankartta'
    ],
    '🎼': [
        'Musikaalinen Pisteet',
        ':musical_score:',
        'Sheet Musiikki',
        'Treble Clef',
        'musiikki',
        'nuotti',
        'nuottiavain',
        'nuottiviivasto'
    ],
    '🎬': [
        'Tappajan Lauta',
        ':clapper_board:',
        'Leikkaa',
        'Toiminto',
        'Johtaja',
        'Elokuvaliuske (filmi)',
        'elokuva',
        'klaffi',
        'klaffitaulu',
        'kuvaukset',
        'toiminta'
    ],
    '🎻': [
        'Violiini',
        ':violin:',
        'Jousikvartetti',
        'Maailmat Pienin Violiini',
        'instrumentti',
        'jousi',
        'musiikki',
        'viulu'
    ],
    '🎺': [
        'Trumpetti',
        ':trumpet:',
        'Sarvi',
        'Jazz',
        'instrumentti',
        'musiikki',
        'torvi'
    ],
    '🪊': [
        'Pasuuna',
        ':trombone:',
        'brass',
        'instrument',
        'jazz',
        'music',
        'sad',
        'slide',
        'instrumentti',
        'liukua',
        'musiikki',
        'surullinen',
        'vaski'
    ],
    '🎸': [
        'Kitara',
        ':guitar:',
        'Akustinen Kitara',
        'Basso Kitara',
        'Sähkökitara',
        'instrumentti',
        'musiikki'
    ],
    '🎷': [
        'Saksofoni',
        ':saxophone:',
        'Jazz',
        'Sax',
        'instrumentti',
        'musiikki'
    ],
    '🥁': [
        'Rumpu',
        ':drum:',
        'Rumpuja ja rumpuja',
        'musiikki',
        'rumpukapula'
    ],
    '🎹': [
        'Koskettimet',
        ':piano:',
        'Musikaalinen Näppäimistö',
        ':white:',
        ':black:',
        'instrumentti',
        'musiikki',
        'piano',
        'syntikka'
    ],
    '🪕': [
        'Banjo',
        ':banjo:',
        'kielisoitin',
        'musiikki'
    ],
    '🪗': [
        'Haitari',
        ':accordion:',
        'hanuri',
        'harmonikka'
    ],
    '🪘': [
        'Pitkä Rumpu',
        ':long_drum:',
        'conga',
        'congarumpu',
        'kongo',
        'rumpu',
        'rytmi',
        'soitin'
    ],
    '🪉': [
        'Harppu',
        ':harp:',
        'cupid',
        'instrument',
        'love',
        'music',
        'orchestra',
        'musiikki',
        'orkesteri',
        'rakkaus',
        'soitin'
    ],
    '🫈': [
        'Karvainen otus',
        ':harp:',
        'Music',
        'Instrument',
        'bigfoot',
        'cryptid',
        'forest',
        'giant',
        'hairy',
        'sasquatch',
        'woodwose',
        'yeti',
        'isojalka',
        'jätti',
        'karvainen',
        'kryptidi',
        'lumimies',
        'metsä',
        'villi-ihminen'
    ],
    '🎨': [
        'Taiteilija Paletti',
        ':artist_palette:',
        'Taide',
        'Maalaus',
        'maalari',
        'maali',
        'taiteilijan paletti'
    ],
    '🧩': [
        'Pulmapala',
        ':puzzle_piece:',
        'Palapelipala Palapelipala',
        ':green:',
        'arvoitus',
        'pala',
        'palapeli',
        'vihje',
        'yhteenliittynyt',
        'yhteensopiva'
    ],
    '🎲': [
        'Peli Die',
        ':game_die:',
        'Dice',
        ':white:',
        'noppa',
        'noppakuutio',
        'peli',
        'viihde'
    ],
    '🎭': [
        'Esittäminen Taide',
        'performing_arts',
        'Teatteri',
        'Draama Maskit',
        'Kreikkalainen Teatterin Maskit',
        'Tragedy and Comedy Masks',
        'Venetsia',
        'naamio',
        'näytelmä',
        'näyttämö',
        'näyttämötaiteet',
        'shakespeare',
        'taide'
    ],
    '🔍': [
        'Suurennuslasi Kallistettu Vasemmalle',
        ':mag:',
        ':magnifying_glass_tilted_left:',
        'Magnifier',
        'Etsi Kuvake',
        'Vasemmanpuoleinen Suurennuslasi',
        'Etsi',
        ':transparent:',
        'haku',
        'lasi',
        'suurennuslasi',
        'suurennuslasi vasemmalle',
        'työkalu'
    ],
    '🔎': [
        'Suurennuslasi Kallistettu Oikealle',
        ':mag_right:',
        ':magnifying_glass_tilted_right:',
        'Magnifier',
        'Etsi Kuvake',
        'Oikea-Pisteen Suurennuslasi',
        'Etsi',
        ':transparent:',
        'haku',
        'lasi',
        'suurennuslasi',
        'suurennuslasi oikealle',
        'työkalu'
    ],
    '⌛': [
        'Hourglass Valmis',
        ':hourglass:',
        ':hourglass_done:',
        'Hourglass',
        'Time',
        'Egg timer',
        'Empty',
        'Ended',
        'Finished',
        'Sand Clock',
        'ajanotto',
        'hiekka',
        'tiimalasi'
    ],
    '⏳': [
        'Tuntilasi Ei Valmis',
        ':hourglass_flowing_sand:',
        ':hourglass_not_done:',
        'Hourglass kanssa virtaava hiekka',
        'Busy',
        'Time',
        'Egg timer',
        'Flowing',
        'Sand Clock',
        'ajanotto',
        'hiekka',
        'tiimalasi',
        'valuva tiimalasi'
    ],
    '🕐': [
        'Yksi Kello',
        ':clock1:',
        ':one_oclock:',
        'Kello Kasvot Yksi Kello',
        ':gray:',
        ':grey:',
        'Time',
        '1',
        '1.00',
        '13',
        '13.00',
        'aika',
        'kello',
        'kello yksi',
        'kellonaika'
    ],
    '🕜': [
        'Kello Kasvot Kolmekymmentä',
        ':clock130:',
        ':one_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '1.30',
        '13.30',
        '30',
        'aika',
        'kello',
        'kellonaika',
        'puoli kaksi'
    ],
    '🕑': [
        'Kaksi OKelloa',
        ':clock2:',
        ':two_oclock:',
        'Kello Kasvot Kaksi OKello',
        ':gray:',
        ':grey:',
        'Time',
        '14',
        '14.00',
        '2',
        '2.00',
        'aika',
        'kello',
        'kello kaksi',
        'kellonaika'
    ],
    '🕝': [
        'Kello Kasvot Kaksi-kolmekymmentä',
        ':clock230:',
        ':two_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '14.30',
        '2.30',
        '30',
        'aika',
        'kello',
        'kellonaika',
        'puoli kolme'
    ],
    '🕒': [
        'Kolme OClock',
        ':clock3:',
        ':three_oclock:',
        'Kello Kasvot Kolme OKello',
        ':gray:',
        ':grey:',
        'Time',
        '15',
        '15.00',
        '3',
        '3.00',
        'aika',
        'kello',
        'kello kolme',
        'kellonaika'
    ],
    '🕞': [
        'Kello Kasvot Kolme-kolmekymmentä',
        ':clock330:',
        ':three_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '15.30',
        '3.30',
        '30',
        'aika',
        'kello',
        'kellonaika',
        'puoli neljä'
    ],
    '🕓': [
        'Neljä OClock',
        ':clock4:',
        ':four_oclock:',
        'Kello Kasvot Neljä OKello',
        ':gray:',
        ':grey:',
        'Time',
        '16',
        '16.00',
        '4',
        '4.00',
        'aika',
        'kello',
        'kello neljä',
        'kellonaika'
    ],
    '🕟': [
        'Kello Kasvot Neljä-kolmekymmentä',
        ':clock430:',
        ':four_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '16.30',
        '30',
        '4.30',
        'aika',
        'kello',
        'kellonaika',
        'puoli viisi'
    ],
    '🕔': [
        'Viisi OKelloa',
        ':clock5:',
        ':five_oclock:',
        'Kello Kasvot Viisi OKello',
        ':gray:',
        ':grey:',
        'Time',
        '17',
        '17.00',
        '5',
        '5.00',
        'aika',
        'kello',
        'kello viisi',
        'kellonaika'
    ],
    '🕠': [
        'Kello Kasvot Viisi-kolmekymmentä',
        ':clock530:',
        ':five_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '17.30',
        '30',
        '5.30',
        'aika',
        'kello',
        'kellonaika',
        'puoli kuusi'
    ],
    '🕕': [
        'Kuusi OKello',
        ':clock6:',
        ':size_oclock:',
        'Kello Kasvot Kuusi OClock',
        ':gray:',
        ':grey:',
        'Time',
        '18',
        '18.00',
        '6',
        '6.00',
        'aika',
        'kello',
        'kello kuusi',
        'kellonaika'
    ],
    '🕡': [
        'Kello Kasvot Kuusi Kolmaskymmenes',
        ':clock630:',
        ':six_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '18.30',
        '30',
        '6.30',
        'aika',
        'kello',
        'kellonaika',
        'puoli seitsemän'
    ],
    '🕖': [
        'Seitsemän OClock',
        ':clock7:',
        ':seven_oclock:',
        'Kello Kasvot Seitsemän OClock',
        ':gray:',
        ':grey:',
        'Time',
        '19',
        '7',
        '7.00',
        'aika',
        'kello',
        'kello seitsemän',
        'kellonaika'
    ],
    '🕢': [
        'Kello Kasvot Seitsemän-kolmekymmentä',
        ':clock730:',
        ':sever_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '19.30',
        '30',
        '7.30',
        'aika',
        'kello',
        'kellonaika',
        'puoli kahdeksan'
    ],
    '🕗': [
        'Kahdeksan Kello',
        ':clock8:',
        ':eight_oclock:',
        'Kello Kasvot Kahdeksan Kello',
        ':gray:',
        ':grey:',
        'Time',
        '20',
        '20.00',
        '8',
        '8.00',
        'aika',
        'kello',
        'kello kahdeksan',
        'kellonaika'
    ],
    '🕣': [
        'Kello Kasvot Kahdeksan–kolmekymmentä',
        ':clock830:',
        ':eight_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '20.30',
        '30',
        '8.30',
        'aika',
        'kello',
        'kellonaika',
        'puoli yhdeksän'
    ],
    '🕘': [
        'Yhdeksän OClock',
        ':clock9:',
        ':nine_clock:',
        'Kello Kasvot Yhdeksän OClock',
        ':gray:',
        ':grey:',
        'Time',
        '21',
        '21.00',
        '9',
        '9.00',
        'aika',
        'kello',
        'kello yhdeksän',
        'kellonaika'
    ],
    '🕤': [
        'Kello Kasvot Yhdeksän-kolmekymmentä',
        ':clock930:',
        ':nine_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '21.30',
        '30',
        '9.30',
        'aika',
        'kello',
        'kellonaika',
        'puoli kymmenen'
    ],
    '🕙': [
        'Kymmenen OKello',
        ':clock10:',
        ':ten_oclock:',
        'Kello Kymmenen Kasvoa Kello',
        ':gray:',
        ':grey:',
        'Time',
        '10',
        '10.00',
        '22',
        '22.00',
        'aika',
        'kello',
        'kello kymmenen',
        'kellonaika'
    ],
    '🕥': [
        'Kello Kasvot Kymmenen Kolmekymmentä',
        ':clock1030:',
        ':ten_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '10.30',
        '22.30',
        '30',
        'aika',
        'kello',
        'kellonaika',
        'puoli yksitoista'
    ],
    '🕚': [
        'Kello yksitoista',
        ':click11:',
        ':eleven_oclock:',
        'Kello Kasvot Yksin OKello',
        ':gray:',
        ':grey:',
        'Time',
        '11',
        '11.00',
        '23',
        '23.00',
        'aika',
        'kello',
        'kellonaika'
    ],
    '🕦': [
        'Kello Kasvot Eleven-kolmekymmentä',
        ':clock1130:',
        ':eleven_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '11.30',
        '23.30',
        '30',
        'aika',
        'kello',
        'kellonaika',
        'puoli kaksitoista'
    ],
    '🕛': [
        'Kaksitoista OKello',
        ':clock12:',
        ':twelve_oclock:',
        'Kello Kasvot Kaksitoista OKello',
        ':gray:',
        ':grey:',
        'Time',
        '00.00',
        '12',
        '12.00',
        '24.00',
        'aika',
        'kello',
        'kello kaksitoista',
        'kellonaika'
    ],
    '🕧': [
        'Kello Kasvot Kaksoiskolmekymmentä',
        ':clock1230:',
        ':twelve_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '00.30',
        '12.30',
        '30',
        'aika',
        'kello',
        'kellonaika',
        'puoli yksi'
    ],
    '♨️': [
        'Kuumat Lähteet',
        ':hot_springs:',
        'Onsen',
        'Höyry',
        ':red:',
        'kuuma',
        'kylpylä',
        'lähde',
        'vesi'
    ],
    '💈': [
        'Kuoripavut (silvityt)',
        ':barber_pole:',
        'Barber Kauppa',
        'Barbers Stripes',
        'Kampaamo',
        ':blue:',
        ':red:',
        'kampaaja',
        'parturi',
        'punasiniraitainen pylväs',
        'raidat'
    ],
    '🎪': [
        'Circus Teltta',
        ':circus_tent:',
        'Suuri Ylhäällä',
        'Sirkus',
        'sirkusteltta',
        'teltta'
    ],
    '💢': [
        'Anger Symboli',
        ':anger_symbol:',
        'Viha Allekirjoitus',
        'Vein Pop',
        ':red:',
        'pettynyt',
        'sarjakuva',
        'viha',
        'vihainen'
    ],
    '🫯': [
        'Tappelupilvi',
        ':fight_cloud:',
        'argument',
        'brawl',
        'debate',
        'disagreement',
        'fight',
        'ruckus',
        'wrestle',
        'argumentti',
        'erimielisyys',
        'metakka',
        'nujakka',
        'paini',
        'tappelu',
        'väittely'
    ],
    '🗯️': [
        'Oikea Viha Kupla',
        ':right_anger_bubble:',
        ':anger_right:',
        'Zig Zag Bubble',
        'Angry Speech Bubble',
        ':white:',
        'ilmapallo',
        'kupla',
        'oikea vihainen puhekupla',
        'puhekupla',
        'vihainen'
    ],
    '🗨️': [
        'Vasemman Puheen Kupla',
        ':left_speech_bubble:',
        ':speech_left:',
        'keskustelu',
        'puhe',
        'vasen puhekupla'
    ],
    '💊': [
        'Pilleri',
        ':pill:',
        'Kapseli',
        'Tabletti',
        'Huumausaineet',
        'Sairas',
        'ill',
        ':yellow:',
        ':red:',
        'lääkäri',
        'lääke',
        'lääketiede',
        'tauti'
    ],
    '🎎': [
        'Nuket',
        ':dolls:',
        'Hinamatsuri',
        'Imperiaaliset Nuket',
        'Japanin Nuket',
        'Japani',
        'japanilaiset nuket',
        'juhlinta',
        'nukke'
    ],
    '🎏': [
        'Carp StreamerComment',
        ':carp_streamer:',
        'Kalojen Lippu',
        'Koinobori',
        'Tuuli Sukat',
        'juhla',
        'karppi',
        'karppiviiri',
        'viiri'
    ],
    '🎐': [
        'Tuulikalkki',
        ':wind_chime:',
        'Furin',
        'Pilkkupagelli',
        'Tuulen Äänimerkki',
        'juhla',
        'kello',
        'tuuli',
        'tuulikello'
    ],
    '🎀': [
        'Rusetti',
        ':ribbon_bow:',
        'Vaaleanpunainen Jousi',
        'Jousi',
        ':pink:',
        'juhla',
        'lahjanaru',
        'ruusuke'
    ],
    '🎁': [
        'Kääritty Lahja',
        ':wrapped_gift:',
        'Syntymäpäivä Lahja',
        'Joulun Lahja',
        'Lahja',
        'Lahja Laatikko',
        'Läsnä',
        'Wrapped Present',
        'juhla',
        'käärepaperi',
        'lahjapaketti',
        'paketti'
    ],
    '🎫': [
        'Tukipyyntö',
        ':ticket:',
        'Tukipyynnön Nuppi',
        'Maailman Kiertomatka Lippu',
        'lippu',
        'sisäänpääsylippu'
    ],
    '🃏': [
        'Jokeri',
        ':joker:',
        'Joker-kortti',
        'Pelikortin Musta Jokeri',
        'kortti',
        'korttipeli',
        'peli'
    ],
    '💡': [
        'Vaalea Kupu',
        ':light_bulb:',
        'Idea',
        'Sähköinen Kevyt Kupu',
        'ajatus',
        'hehkulamppu',
        'lamppu',
        'sähkö',
        'valo'
    ],
    '🔦': [
        'Taskulamppu',
        ':flashlight:',
        'Lamppu',
        'Sähköinen Lamppu',
        'sähkö',
        'työkalu',
        'valo'
    ],
    '🏮': [
        'Punainen Paperi Lyhty',
        ':izakaya_lantern:',
        ':lantern:',
        ':red_paper_lantern:',
        'Aasian Lyhty',
        'Japanilainen Lyhty',
        'Punainen Lyhty',
        'Izakaja Lyhty',
        ':red:',
        'baari',
        'Japani',
        'lyhty',
        'punainen',
        'punainen paperilyhty',
        'valo'
    ],
    '📦': [
        'Paketti',
        ':package:',
        'Laatikko',
        ':brown:',
        'lähetys',
        'pakkaus'
    ],
    '📇': [
        'Indeksoi Kortti',
        ':card_index:',
        'Rolodeksi',
        'Järjestelmän Kortti',
        'Kortin Indeksi',
        'kortisto',
        'kortti',
        'rolodex'
    ],
    '🕳️': [
        'Reikä',
        ':hole:',
        ':black:',
        'musta',
        'musta aukko',
        'pallo'
    ],
    '👁️‍🗨️': [
        'MINÄ OLEN Todistus',
        ':eye_in_speech_bubble:',
        ':eye_speech_bubble:',
        ':eye-in-speech-bubble:',
        'Silmä puhetta Bubble',
        'puhekupla',
        'puhekuplasilmä',
        'silmä',
        'silminnäkijä',
        'todistaja'
    ],
    '⚜️': [
        'Ranskan lilja',
        ':fleur_de_lis:',
        'Scoutit',
        'New Orleans Saints',
        'fleur-de-lis',
        'heraldinen lilja',
        'lilja',
        'ranskanlilja'
    ],
    '⚗️': [
        'Tislauskolvi',
        ':alembic:',
        'kemia',
        'työkalu'
    ],
    '🕯️': [
        'Kynttilä',
        ':candle:',
        ':white:',
        'valo'
    ],
    '🖼️': [
        'Kehystetty Kuva',
        ':framed_picture:',
        'Maalaus',
        'Kuvan Kehys',
        'Kehys kuvan kanssa',
        'kehys',
        'kuva kehyksissä',
        'museo',
        'taide',
        'taulu'
    ],
    '🛍️': [
        'Ostoskassit',
        ':shopping_bags:',
        'kauppakassi',
        'laukku',
        'shoppailu'
    ],
    '🛒': [
        'Ostoskori',
        ':shopping_cart:',
        'Ostosvaunu',
        ':shopping_trolley:',
        ':gray:',
        ':grey:',
        'Market',
        'kärryt',
        'ostaminen',
        'ostokset',
        'ostoskärryt'
    ],
    '🎟️': [
        'Pääsylippuja',
        ':admission_tickets:',
        'Theater',
        'Theatre',
        'Party',
        'lippu',
        'pääsylippu',
        'sisäänpääsylippu'
    ],
    '🛎️': [
        'Soittokello',
        ':bellhop_bell:',
        ':yellow:',
        ':gold:',
        'Hotel',
        'Reception',
        'hotelli',
        'hotellipoika',
        'kello'
    ],
    '🧾': [
        'Kuitti',
        ':receipt:',
        ':white:',
        'Bill',
        'kirjanpito',
        'kulut',
        'tilinpito',
        'todistus',
        'tosite'
    ],
    '🧮': [
        'Helmitaulu',
        ':abacus:',
        'koulu',
        'laskeminen'
    ],
    '🧫': [
        'Petri Ruoka',
        ':petri_dish:',
        'bakteerikasvusto',
        'bakteerit',
        'biologi',
        'laboratorio',
        'petrimalja',
        'viljely'
    ],
    '🧹': [
        'Lumi',
        ':broom:',
        'Siveli',
        'Pyyhkäise',
        ':yellow:',
        'Tidy',
        'Clean',
        'harja',
        'lakaisu',
        'luuta',
        'noita',
        'siivous'
    ],
    '🎰': [
        'Paikka Kone',
        ':slot_machine:',
        'Kasino',
        'Hedelmäkone',
        'Uhkapeli',
        'Pokeri Kone',
        'kolikko',
        'pelikone',
        'rahapeli'
    ],
    '🦽': [
        'Manuaalinen Pyörätuoli',
        ':manual_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        'esteettömyys',
        'pyörätuoli'
    ],
    '🦼': [
        'Moottoroitu Pyörätuoli',
        ':motorized_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        'esteettömyys',
        'pyörätuoli'
    ],
    '🪔': [
        'Diya Lamppu',
        ':diya_lamp:',
        'diya',
        'lamppu',
        'öljy',
        'öljylamppu',
        'savilamppu'
    ],
    '🦯': [
        'Valkoinen keppi',
        ':whie_cane:',
        'esteettömyys',
        'sokea'
    ],
    '🩸': [
        'Veren pudotus',
        ':drop_of_blood:',
        ':red:',
        'kuukautiset',
        'lääketiede',
        'vamma',
        'verenluovutus',
        'veripisara'
    ],
    '🩹': [
        'Liimaa Sandage',
        ':adhesive_bandage:',
        'haava',
        'hoito',
        'laastari'
    ],
    '🩺': [
        'Stetoskooppi',
        ':stethoscope:',
        'kuuntelu',
        'lääkäri',
        'sydän'
    ],
    '🪶': [
        'Sulka',
        ':feather:',
        'Animal',
        'höyhen',
        'keveä',
        'lento',
        'lintu'
    ],
    '🪤': [
        'Hiiren Ansa',
        ':mouse_trap:',
        'ansa',
        'hiirenloukku',
        'hiiri',
        'juusto',
        'loukku',
        'syötti'
    ],
    '🫖': [
        'Teepannu',
        ':teapot:',
        'juoda',
        'juoma',
        'pannu',
        'ruoka',
        'tee'
    ],
    '🪨': [
        'Kivi',
        ':rock:',
        ':gray:',
        ':grey:',
        'kallio',
        'lohkare',
        'painava'
    ],
    '🪵': [
        'Puu',
        ':wood:',
        ':brown:',
        'metsä',
        'pölkky',
        'puutavara'
    ],
    '🪄': [
        'Taikasauva',
        ':magin_wand:',
        'noita',
        'taika',
        'taikuri',
        'velho'
    ],
    '🔮': [
        'Kristallin Pallo',
        ':crystal_ball:',
        'Clairvoyant',
        'Fortune Teller',
        'Psyykkinen',
        'Violetti Kristalli',
        ':purple:',
        'ennustaja',
        'ennustus',
        'kristalli',
        'kristallipallo',
        'povaus',
        'taika',
        'tulevaisuus'
    ],
    '🪅': [
        'Tynttiäata',
        ':pinata:',
        ':piñata:',
        'juhla',
        'juhlat',
        'juhlinta',
        'karkki',
        'meksiko',
        'pinada',
        'pinata',
        'piñata'
    ],
    '🪆': [
        'Nestävät Nuket',
        ':nesting_dolls:',
        'Matryoshka',
        'maatuska',
        'maatuskanuket',
        'nukke',
        'venäläinen'
    ],
    '🪡': [
        'Ompelulanka',
        ':swing_needle:',
        'käsinompelu',
        'kirjonta',
        'neula',
        'ompelu',
        'ompeluneula',
        'parsiminen',
        'silmäneula',
        'tikit'
    ],
    '🪢': [
        'Solmu',
        ':knot:',
        ':red:',
        ':blue:',
        'kiinnittää',
        'köysi',
        'naru',
        'solmulla'
    ],
    '🪙': [
        'Kolikko',
        ':coin:',
        'aarre',
        'hopea',
        'kulta',
        'metalli',
        'raha'
    ],
    '🪃': [
        'Bumerangi',
        ':boomerang:',
        ':brown:',
        'ase',
        'australia',
        'kimmota takaisin',
        'seuraus'
    ],
    '🪥': [
        'Hammasharja',
        ':toothbrush:',
        'hampaat',
        'harja',
        'hygienia',
        'kylpyhuone',
        'puhdas'
    ],
    '🪦': [
        'Päänkivi',
        ':headstone:',
        ':gray:',
        ':grey:',
        'hauta',
        'hautakivi',
        'hautausmaa',
        'kuolema',
        'muisto'
    ],
    '🪧': [
        'Kyltti',
        ':placard:',
        'kortti',
        'mielenosoitus',
        'protesti'
    ],
    '🪒': [
        'Partaveitsi',
        ':razor:',
        'ajaa parta',
        'terävä'
    ],
    '🫙': [
        'Purkki',
        ':jar:',
        ':transparent:',
        'astia',
        'höyste',
        'kastike',
        'mauste',
        'säilytys',
        'tyhjä'
    ],
    '🛞': [
        'Pyörä',
        ':wheel:',
        'Ajoneuvot',
        'Autot',
        ':black:',
        'ajoneuvo',
        'auto',
        'autonrengas',
        'kääntyminen'
    ],
    '🛟': [
        'Soittoääni',
        ':ring_buoy:',
        'Elämänsuojelija',
        'Elämän Rengas',
        'Veneet',
        'Turvallisuus',
        'Vesi',
        'Elämäntapa',
        ':red:',
        ':white:',
        'hengenpelastus',
        'kelluminen',
        'pelastaa',
        'pelastaminen',
        'uiminen'
    ],
    '🪬': [
        'Hamsa',
        ':hamsa:',
        'Islam',
        'Juutalaisuus',
        'Buddhism',
        'Kristinusko',
        'Uskonnot',
        'Onnea',
        'Suojaus',
        'Ohjeet',
        'Feminiininen Teho',
        'Usko',
        ':blue:',
        'amuletti',
        'ennustus',
        'Fatima',
        'kämmen',
        'käsi',
        'Maria',
        'Miriam',
        'suoja',
        'suojelu'
    ],
    '🪩': [
        'Peili Pallo',
        ':mirror_ball:',
        'Discon Pallo',
        'bileet',
        'disco',
        'disko',
        'diskopallo',
        'glitter',
        'juhlat',
        'peilipallo',
        'tanssi'
    ],
    '🪫': [
        'Akku Matalassa',
        ':low_battery:',
        ':red:',
        'Energia',
        'Punainen',
        'Device',
        'Smartphone',
        'Computer',
        'Console',
        'akku',
        'akku vähissä',
        'sähkö',
        'tyhjä',
        'virta vähissä'
    ],
    '🩻': [
        'Röntgen',
        ':x_ray:',
        ':x-ray:',
        ':blue:',
        'lääkäri',
        'lääketiede',
        'luuranko',
        'luut'
    ],
    '🫧': [
        'Kuplat',
        ':bubbles:',
        'Saippua Suolat',
        'Hiilto',
        'Tarkkaileva Persoonallisuus',
        ':transparent:',
        'helmi',
        'kupla',
        'leijua',
        'pinnanalainen',
        'puhdas',
        'röyhtäisy',
        'saippua',
        'vedenalainen'
    ],
    '🪪': [
        'Tunnistuskortti',
        ':identification_card:',
        'Identiteetti',
        'Passi',
        'ID',
        'Country',
        'Security',
        'Travel',
        'ajokortti',
        'henkilökortti',
        'henkilötodistus',
        'henkkarit',
        'kortti',
        'kulkulupa',
        'tunnistus',
        'turvallisuus'
    ],
    '🧿': [
        'Nazar-amuletti',
        ':nazar_amulet:',
        'Paha Silmä',
        ':blue:',
        'amuletti',
        'helmi',
        'taikakalu',
        'talismaani'
    ],
    '🧸': [
        'Teddy Karhu',
        ':teddy_bear:',
        'Lelu',
        ':brown:',
        'Baby',
        'Child',
        'Children',
        'nalle',
        'pehmolelu',
        'täytetty',
        'teddykarhu'
    ],
    '🪽': [
        'Siipi',
        ':wing:',
        'Fly',
        ':white:',
        'enkeli',
        'lentää',
        'lentäminen',
        'liitää',
        'lintu',
        'mytologia'
    ],
    '🪭': [
        'Taittuva käsiviuhka',
        ':folding_hand_fan:',
        'Fan',
        'Manual fan',
        'Summer',
        ':red:',
        'arka',
        'jäähdytys',
        'kuuma',
        'lepatus',
        'tanssi',
        'ujo',
        'viilentää',
        'viuhka'
    ],
    '🪮': [
        'Selvityskampa',
        ':hair_pick:',
        'Black culture',
        'Black pride',
        ':black:',
        'afrokampaus',
        'esine',
        'harva',
        'hiukset',
        'kampa',
        'tukka'
    ],
    '🪈': [
        'Huilu',
        ':flute:',
        'Plastic flute',
        'Metal plute',
        'Bamboo flute',
        'Musical instrument',
        ':brown:',
        'esine',
        'instrumentti',
        'musiikki',
        'nokkahuilu',
        'orkesteri',
        'pilli',
        'puupuhallin',
        'säkkipilli',
        'soitin',
        'urkupilli'
    ],
    '🪇': [
        'Marakassit',
        ':maracas:',
        'esine',
        'instrumentti',
        'kalina',
        'lyömäsoittimet',
        'musiikki',
        'rämistä',
        'ravista',
        'ravistaa',
        'soitin'
    ],
    '🪏': [
        'Lapio',
        ':wampum_belt:',
        'Indigenous people',
        'Iroquois',
        'Native Americans',
        'Wampum',
        'bury',
        'dig',
        'garden',
        'hole',
        'plant',
        'scoop',
        'shovel',
        'snow',
        'spade',
        'haudata',
        'kaivaa',
        'kasvi',
        'kuoppa',
        'puutarha'
    ],
    '🧨': [
        'Sähikäinen',
        ':firecracker:',
        'Party',
        'dynamite',
        'explosive',
        'fire',
        'fireworks',
        'light',
        'pop',
        'popping',
        'spark',
        'dynamiitti',
        'ilotulitus',
        'räjähde',
        'raketti',
        'tykinlaukaus'
    ],
    '🧧': [
        'Punainen kirjekuori',
        ':red_envelope:',
        'Gift',
        'envelope',
        'good',
        'hóngbāo',
        'lai',
        'luck',
        'money',
        'red',
        'see',
        'lahja',
        'lai see',
        'onni',
        'raha'
    ],
    '📣': [
        'Megafoni',
        ':megaphone:',
        'Announcement',
        'cheering',
        'sound',
        'ääni',
        'huomio',
        'kovaääninen',
        'suosionosoitus'
    ],
    '🎤': [
        'Mikrofoni',
        ':microphone:',
        'Music',
        'karaoke',
        'mic',
        'sing',
        'sound',
        'mikki'
    ],
    '🎠': [
        'Karusellihevonen',
        ':carousel_horse:',
        'Travel',
        'carousel',
        'entertainment',
        'horse',
        'hevonen',
        'karuselli'
    ]
};
