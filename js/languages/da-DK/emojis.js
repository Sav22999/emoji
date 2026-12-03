// descriptions took from Emojipedia.org
lang = 'da';
//use i18n language code of the browser, more details: https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/i18n/LanguageCode
titles_language[lang] = {
    '🔍': 'Resultater',
    '🕒': 'Mest anvendte emojis',
    '😀': 'Smileys',
    '🙋': 'Personer',
    '🦊': 'Dyr',
    '🅰️': 'Symboler',
    '🍎': 'Mad og drikkevarer',
    '🏳️‍🌈': 'Flag',
    '🏊': 'Sport',
    '✈️': 'Rejser og steder',
    '🖱️': 'Teknologier og kontor',
    '👗': 'Tøj og tilbehør',
    '🖐️': 'Hænder og dele til karrosseriet',
    '🛎️': 'Andet'
};
emojis_language[lang] = [];
/*search*/
emojis_language[lang][0] = {};
/*smileys*/
emojis_language[lang][2] = {
    '😀': [
        'Grinning Ansigt',
        ':grinning:',
        ':grinning_face:',
        '::):',
        'Glad Ansigt',
        'Smiley Ansigt',
        'ansigt',
        'glad',
        'grinende ansigt',
        'smilende ansigt',
        'smiley'
    ],
    '😃': [
        'Grinning ansigt med store øjne',
        ':smiley:',
        ':grinning_face_with_big_eyes:',
        '::D:',
        'Glad Ansigt',
        'Smiley Ansigt',
        'Smilende ansigt med Open Mouth',
        'åben mund',
        'ansigt',
        'glad',
        'grin',
        'grinende ansigt med store øjne',
        'smiler',
        'smiley',
        'store øjne'
    ],
    '😄': [
        'Grinning Ansigt med Smilende Øjne',
        ':smile:',
        ':grinning_face_with_smiling_eyes:',
        'Glad Ansigt',
        'Smiley Ansigt',
        'Grinning Ansigt Med Squinting Øjne',
        'Smilende ansigt med Open Mouth og Smiling Øjne',
        'ansigt',
        'glad',
        'grinende ansigt med smilende øjne',
        'smil',
        'smileøjne',
        'smiley'
    ],
    '😁': [
        'Lysende ansigt med Smilende øjne',
        ':grin:',
        ':beaming_face_with_smiling_eyes:',
        'Grinning Ansigt med Smilende Øjne',
        'ansigt',
        'glad',
        'grin',
        'grinende',
        'smilende øjne',
        'smiley',
        'strålende',
        'tænder',
        'tandsmil'
    ],
    '😆': [
        'Grinning Squinting Ansigt',
        ':grinning_squinting_face:',
        ':xD:',
        ':><:',
        'Stor Grin',
        'Lukket-Øjne Smile',
        'Lating',
        'Grinning Ansigt Med Stærkt Lukkede Øjne',
        'Smilende ansigt med åben Mouth og stramt lukkede øjne',
        'åben mund',
        'ansigt',
        'glad',
        'grin',
        'grinende',
        'grineren',
        'hahaha',
        'lol',
        'lukkede øjne',
        'morsomt',
        'sjovt',
        'smil',
        'stort smil'
    ],
    '😅': [
        'Grinning Ansigt med Sved',
        ':happy_sweat:',
        'Motion',
        'Glad Sved',
        'Grinning Ansigt med Squinting Øjne og Sweat Drop',
        'Smilende ansigt med åben Mouth og kold sved',
        'åben mund',
        'ansigt',
        'grine',
        'grinende ansigt med sveddråbe',
        'lettet',
        'smilende ansigt med åben mund og koldsved',
        'stress',
        'stresset',
        'sved'
    ],
    '🤣': [
        'Ruller rundt på gulvet af grin',
        ':rofl:',
        'Rullende på gulvet Lating',
        'ansigt',
        'græder af grin',
        'griner',
        'gulv',
        'hahaha',
        'hylende morsomt',
        'ler',
        'lol',
        'morsomt',
        'ruller',
        'sjovt'
    ],
    '😂': [
        'Ansigt med Tears af Glæde',
        ':lol:',
        'Lating',
        'Lating Græder',
        'Latende Tårer',
        'LOL',
        'ansigt',
        'ansigt med glædestårer',
        'glad',
        'glæde',
        'græder af grin',
        'grineren',
        'haha',
        'hahaha',
        'hylende morsomt',
        'morsomt',
        'sjov',
        'tårer'
    ],
    '🙂': [
        'Lidt Smilende Ansigt',
        ':smile:',
        '::):',
        'Lidt Glad',
        'Dette Er Fint',
        'ansigt',
        'let smilende ansigt',
        'smil'
    ],
    '🙃': [
        'Upside-Down Ansigt',
        ':upside-down_face:',
        ':upside_down_face:',
        'Sarcasm',
        'Silly',
        'Upside Nedad Ansigt',
        'ansigt',
        'omvendt',
        'på hovedet'
    ],
    '😉': [
        'Vinkende Ansigt',
        ':winking:',
        ':;):',
        'Vink',
        'Vink Ansigt',
        'Blinke Ansigt',
        'ansigt',
        'ansigt der blinker',
        'blink',
        'blink med øjet',
        'blinkende ansigt',
        'flirt'
    ],
    '😊': [
        'Smilende ansigt med Smilende øjne',
        ':smiling_face:',
        ':^^:',
        'Glad Ansigt',
        'Smil',
        'Smiley Ansigt',
        'ansigt',
        'smil med smileøjne',
        'smilende ansigt og øjne',
        'smileøjne'
    ],
    '😇': [
        'Smilende ansigt med Halo',
        ':smiling_angel:',
        'Engel',
        'Halo',
        'glorie',
        'smil',
        'smilende ansigt med glorie',
        'uskyldig'
    ],
    '🥰': [
        'Smilende ansigt med hjerter',
        ':smiling_hearts:',
        'I Kærlighed Ansigt',
        'Smilende ansigt med Smilende øjne og tre hjerter',
        'ansigt',
        'elsker',
        'forelsket',
        'forgude',
        'kærlighed',
        'smilende ansigt med tre hjerter',
        'være lun på'
    ],
    '😍': [
        'Smilende ansigt med hjerte - øjne',
        'kærlighed',
        ':smiling_heart-eyes:',
        ':smiling_heart_eyes:',
        ':*.*:',
        'Hjerte Øjne',
        'Hjerte Ansigt',
        'Smilende ansigt med hjerteformet øjne',
        'ansigt',
        'forelsket',
        'hjerteøjne',
        'hjerter',
        'smilende ansigt med hjerteøjne'
    ],
    '🤩': [
        'Stjerne-Struck',
        ':star_eyes:',
        'Ophævet',
        'Stjerne Øjne',
        'Stjerneklar Eyed',
        'Wow Ansigt',
        'Ansigt Med Starry Eyes',
        'Grinning Ansigt med Star Eyes',
        'ansigt',
        'benovet',
        'fantastisk',
        'leende',
        'øjne',
        'stjerne'
    ],
    '😘': [
        'Ansigt blæser et kys',
        'kærlighed',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Blæse Et Kys',
        'Blæsende Kys',
        'Kysser',
        'Ansigt Kaste et kys',
        'ansigt',
        'kyssende ansigt',
        'sender kys'
    ],
    '😗': [
        'Kysser Ansigt',
        'kys',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Ænder Ansigt',
        'Kissy Face',
        'Fløjtning',
        'ansigt',
        'kysseansigt',
        'kysser'
    ],
    '☺️': [
        'Smilende Ansigt',
        ':smiling_face:',
        'Glad Ansigt',
        'Smiley Ansigt',
        'Smilende',
        'Hvid Smilende Ansigt',
        'afslappet',
        'smil',
        'tilpas'
    ],
    '😚': [
        'Kys ansigt med lukkede øjne',
        ':kissing_face:',
        'Kys Ansigt',
        'Kissy Face',
        'ansigt',
        'kys',
        'kysseansigt med lukkede øjne',
        'lukkede øjne'
    ],
    '😙': [
        'Kys ansigt med Smilende Øjne',
        ':kissing_face:',
        'Kys Ansigt',
        'Kissy',
        'Fløjt',
        'Fløjtning',
        'ansigt',
        'kys',
        'kysseansigt med smilende øjne',
        'smilende øjne'
    ],
    '😋': [
        'Ansigt Besparelse Mad',
        ':savoring_face:',
        'Goofy',
        'Sulten',
        'Smilende Ansigt Licking Læber',
        'Ansigt At Gemme Lækker Mad',
        'Yum Yum',
        'ansigt',
        'god mad',
        'lækkert',
        'mæt',
        'nydende ansigt',
        'smil'
    ],
    '😛': [
        'Ansigt med tunge',
        ':tongue_face:',
        '::P:',
        'Cheeky',
        'Tunge Ansigt',
        'Tongue-Out',
        'Ansigt med Stuck-Out tunge',
        'ansigt',
        'ansigt med tungen ude',
        'række tunge'
    ],
    '😜': [
        'Blinke ansigt med tunge',
        ':winking:',
        ':;P:',
        'Skøre',
        'Skøre Ansigt',
        'Bølger Ansigt Med Stuck-Out Tunge',
        'Ansigt med Stuck-Out tunge og Winking Øje',
        'ansigt med tungen ude og blinkende øje',
        'blink',
        'blinke',
        'drille',
        'række tunge'
    ],
    '🤪': [
        'Skørt ansigt',
        ':crazy_face:',
        'Skøre Øjne',
        'Ophævet',
        'Vilde',
        'Goofy Face',
        'Grinning ansigt med en stor og en lille øje',
        'ansigt',
        'fjoget',
        'fjollet',
        'lille',
        'øje',
        'stort'
    ],
    '😝': [
        'Kæmpende ansigt med tunge',
        ':tongue_face:',
        ':xP:',
        'Tunge Ud',
        'Ansigt med Stuck Out tunge og stramt lukket øjne',
        'Ansigt med Stuck-Out tunge og Stærkt lukket øjne',
        'ansigt',
        'ansigt med tungen ude og sammenknebne øjne',
        'rækker tunge'
    ],
    '🤑': [
        'Money-Mouth Ansigt',
        ':money-mouth_face:',
        ':money_mouth_face:',
        '::$:',
        'Dollar Sign Eyes',
        'Penge Ansigt',
        'Rig',
        'ansigt',
        'ansigt med dollartegn',
        'mund',
        'penge'
    ],
    '🤗': [
        'Graver Ansigt',
        ':hugging_face:',
        'Kniv',
        'Gravning',
        'Bugserbåde',
        'Glad Ansigt Med Hugging Hænder',
        'ansigt',
        'knus',
        'knuser',
        'kram',
        'kramme',
        'krammende ansigt'
    ],
    '🤭': [
        'Ups',
        ':oops:',
        'Ansigt med hånd over Mouth',
        'Smilende ansigt med Smilende øjne og hånd dækker Mouth',
        'ansigt',
        'ansigt med hånd over munden',
        'fnis',
        'hihi',
        'overrasket'
    ],
    '🤫': [
        'Tyssende ansigt',
        ':shushing_face:',
        'Skub',
        'Lukker Ansigt',
        'Formand',
        'Stille',
        'Tavshed',
        'Lydløs',
        'Ansigt med Finger dækker lukkede læber',
        'ansigt',
        'shh',
        'tysse'
    ],
    '🤔': [
        'Hvad',
        ':thinking_face:',
        '?',
        'Hmm',
        'Tænker Ansigt',
        'Chin Tommelfinger',
        'Tænker',
        'Kaste Skygge',
        'ansigt',
        'spekulerer',
        'tænkende',
        'tanker'
    ],
    '🤐': [
        'Postnummer',
        'lydløs',
        'stilhed',
        ':zip_face:',
        'Zipper-Mouth Ansigt',
        'Læber Forseglet',
        'Forseglede Læber',
        'Zip Det',
        'Ansigt med en lynlås Mouth',
        'ansigt',
        'ansigt med lynlåsmund',
        'hemmelighed',
        'lynlås',
        'mund',
        'mund lukket',
        'siger intet',
        'stille',
        'tavs'
    ],
    '🤨': [
        'Ansigt med hævet øjenbryn',
        ':face_with_raised_eyebrow:',
        'Colbert',
        'Klippen',
        'Ansigt med Én Øjenbryg Hævet',
        'ansigt',
        'elevatorblik',
        'hævet øjenbryn',
        'hmm',
        'løftede øjenbryn',
        'mistro',
        'overrasket',
        'skepsis',
        'skeptisk'
    ],
    '😐': [
        'Neutral Ansigt',
        ':neutral_face:',
        ':|',
        'Ansigt Med Lige Mundhed',
        'Lige Ansigt',
        'ansigt',
        'ikke sjovt',
        'ingen kommentar',
        'neutralt ansigt',
        'pokeransigt',
        'udtryksløst',
        'uimponeret'
    ],
    '😑': [
        'Udtryksfri Ansigt',
        ':expressionless_face:',
        '-_-',
        'Ansigt Med Lige Mundhed',
        'Lige Ansigt',
        'ansigt',
        'ikke glad',
        'ingen kommentar',
        'nej',
        'pokeransigt',
        'udtryksløst ansigt',
        'uimponeret',
        'whatever',
        'wtf'
    ],
    '😶': [
        'Ansigt Uden Mundhed',
        ':face_without_mouth:',
        'Tom Ansigt',
        'Mundløs',
        'Tavshed',
        'Lydløs',
        'ansigt',
        'ansigt uden mund',
        'mund',
        'stille',
        'tavs'
    ],
    '😏': [
        'Smirkende Ansigt',
        ':smirking_face:',
        'Flirtende',
        'Seksuel Ansigt',
        'Smug Ansigt',
        'Foreslået Smil',
        'ansigt',
        'ansigt med smørret grin',
        'smørret'
    ],
    '😒': [
        'Unamused Ansigt',
        ':unamused_face:',
        'Utilfreds',
        'Meh',
        'Side-Øje',
        'Uimponeret',
        'ansigt',
        'ikke glad',
        'sur',
        'whatever'
    ],
    '🙄': [
        'Ansigt med rullende øjne',
        ':face_with_rolling_eye:',
        ':eye_roll:',
        'Eye Roll',
        'ansigt',
        'det hvide ud af øjnene',
        'øjne',
        'okay så',
        'rullende'
    ],
    '😬': [
        'Grimacing Ansigt',
        ':awkward:',
        'Akavet',
        'Eek',
        'Fod I Bjerget',
        'Nervesystemet',
        'Snapchat Mutual #1 Bedste Ven',
        'ansigt',
        'lave grimasse',
        'sammenbidt ansigt'
    ],
    '🤥': [
        'Liggende Ansigt',
        ':lying_face:',
        'Liar',
        'Lang Næse',
        'Pinocchio',
        'ansigt',
        'løgn',
        'løgneransigt',
        'lyver'
    ],
    '😌': [
        'Lettet ansigt',
        ':relieved_face:',
        'Indhold',
        'Forpagtet',
        'ansigt',
        'fred',
        'lettelse',
        'ro'
    ],
    '😔': [
        'Beklager',
        ':sad_face:',
        'Pensive Ansigt',
        'Pensive',
        'Trist',
        'Sadface',
        'Sorg',
        'Trist Pensiv Ansigt',
        'ansigt',
        'eftertænksom',
        'eftertænksomt ansigt',
        'nedslået'
    ],
    '😪': [
        'Søvnfuld Ansigt',
        ':sleepy_face:',
        'Side-Riv',
        'Snot Boble',
        'ansigt',
        'dyb søvn',
        'græder',
        'ked af det',
        'søvnigt ansigt',
        'træt'
    ],
    '🤤': [
        'Savlende ansigt',
        ':saliva_face:',
        'Drooling Face',
        'Drool',
        'ansigt',
        'savl',
        'savler'
    ],
    '😴': [
        'Søvn Ansigt',
        ':sleeping_face:',
        ':zzz:',
        'Zzz',
        'Snorken',
        'Zzz Ansigt',
        'ansigt',
        'godnat',
        'sengetid',
        'sove',
        'sovende ansigt',
        'søvn',
        'søvnig',
        'træt'
    ],
    '🥱': [
        'Gaben Ansigt',
        'træt',
        ':yawning_face:',
        'ansigt',
        'gab',
        'gabende ansigt',
        'godnat',
        'i seng',
        'kedeligt',
        'søvnig',
        'uinteresseret',
        'zz',
        'zzz',
        'zzzz'
    ],
    '😷': [
        'Ansigt med medicinsk maske',
        'syg',
        'doc',
        ':face_with_medical_mask:',
        'Coronavirus',
        'COVID-19',
        'Maske Ansigt',
        'Kirurgisk Maske',
        'ill',
        'ansigt med mundbind',
        'doktor',
        'forkølet',
        'læge',
        'maske',
        'mundbind'
    ],
    '🤒': [
        'Ansigt med termometer',
        ':face_with_thermometer:',
        ':sick:',
        ':ill:',
        'Ill',
        'Syg',
        'ansigt',
        'termometer'
    ],
    '🤕': [
        'Ansigt med head-bandage',
        'hospital',
        'syg',
        ':face_with_head-bandage:',
        ':face_with_head_bandage:',
        'Båndet Hoved',
        'Klumse',
        'Tilfældet',
        'ill',
        'ansigt',
        'ansigt med bandage',
        'bandage',
        'skade',
        'smerte'
    ],
    '🤢': [
        'Kvalme Ansigt',
        'syg',
        ':nauseated_face:',
        'Afsky',
        'Grøn Ansigt',
        'Opkast',
        ':green:',
        'ill',
        'ansigt med kvalme',
        'bræk',
        'kaste op',
        'kvalme'
    ],
    '🤮': [
        'Ansigt Opkastning',
        'syg',
        ':face_vomiting:',
        'Spew',
        'Bleah',
        'Bleurgh',
        'Yuk',
        'Yuck',
        'Øv',
        'Kaster Op',
        'Opkast',
        'Ansigt med åben Mouth Opkastning',
        'ill',
        'ad',
        'ansigt, der kaster op',
        'bræk',
        'brække sig',
        'kaste op',
        'knække sig',
        'ulækkert'
    ],
    '🤧': [
        'Nysen Ansigt',
        'syg',
        ':sneezing_face:',
        'Gesundheit',
        'ill',
        'forkølet',
        'lommetørklæde',
        'nys',
        'nysende ansigt',
        'nyser',
        'prosit',
        'pudser næse',
        'sygdom'
    ],
    '🥵': [
        'Varmt Ansigt',
        ':hot_face:',
        'Overophedet Ansigt',
        ':red:',
        'feber',
        'hedeslag',
        'rød i hovedet',
        'svede',
        'svedende ansigt',
        'varm'
    ],
    '🥶': [
        'Koldt Ansigt',
        ':cold_face:',
        'Kølig',
        'Kuldegysning',
        'Frysende Ansigt',
        ':blue:',
        'blåfrossen',
        'forfrysning',
        'fryse',
        'istap',
        'kold'
    ],
    '🥴': [
        'Woozy Ansigt',
        ':woozy_face:',
        'Drik Ansigt',
        'Ansigt med Une Øjne og Wavy Mouth',
        'beruset',
        'bølget mund',
        'fuld',
        'ørt ansigt',
        'småfuld',
        'svimmel',
        'uens øjne'
    ],
    '😵': [
        'Svimmelt ansigt',
        ':dizzy_face:',
        'Kryds Øjne Ansigt',
        'Spiral Øjne Ansigt',
        'ansigt',
        'ør',
        'svimmel'
    ],
    '🤯': [
        'Eksploderende Hoved',
        'boom',
        ':exploding_head:',
        'Sind Blown',
        'Chokket ansigt med eksploderende hoved',
        'chokeret',
        'eksploderer',
        'hoved',
        'no way',
        'overrasket',
        'what'
    ],
    '🤠': [
        'Cowboy Hat Ansigt',
        ':cowboy_hat_face:',
        'Cowboy',
        'Cowboy Ansigt',
        'Ansigt med Cowboy Hat',
        'ansigt',
        'ansigt med cowboyhat',
        'cowboyhat',
        'cowgirl',
        'hat'
    ],
    '🥳': [
        'Fest Ansigt',
        ':partying_face:',
        'Ansigt med Party Horn og Party Hat',
        'fejring',
        'fest',
        'festansigt',
        'fødselsdag',
        'hat',
        'højt humør',
        'hurra',
        'nytår',
        'tillykke',
        'truthorn'
    ],
    '😎': [
        'Smilende ansigt med solbriller',
        ':smiling_face_with_sunglasses:',
        'Kølig',
        'Gensidig Bedste Venner (Snapchat)',
        'Solbriller',
        'cool',
        'sej',
        'smil med solbriller'
    ],
    '🤓': [
        'Nerd Ansigt',
        ':nerd_face:',
        'Nerdy',
        'ansigt',
        'briller',
        'ekspert',
        'fjollet',
        'intelligent',
        'klog',
        'nørd',
        'nørdansigt',
        'smiley',
        'talentfuld'
    ],
    '🧐': [
        'Ansigt med Monocle',
        ':face_with_monocle:',
        'ansigt med monokel',
        'gammeldags',
        'monokel',
        'rig',
        'skeptisk'
    ],
    '😕': [
        'Forvirret Ansigt',
        ':confused_face:',
        '::/:',
        '::S:',
        'Ikke-plukket',
        'Puslespil',
        'ansigt',
        'ikke sikker',
        'undskyld',
        'utilfreds'
    ],
    '😟': [
        'Bekymret Ansigt',
        ':worried_face:',
        '::(:',
        'Trist',
        'Sadface',
        'ansigt',
        'bekymret',
        'bekymring'
    ],
    '🙁': [
        'Lidt Svende Ansigt',
        ':slightly_frowning_face:',
        '::(:',
        'Lidt Trist',
        'ansigt',
        'ked af det',
        'lidt trist ansigt',
        'trist'
    ],
    '☹️': [
        'Svimmelhed Ansigt',
        ':frowning_face:',
        '::(:',
        'Megafrown',
        'Hvid Krævende Ansigt',
        'ansigt',
        'ked af det',
        'sur',
        'trist'
    ],
    '😮': [
        'Ansigt med åben mund',
        ':wow:',
        '::O:',
        'Åh mig!',
        'Ansigt med Open Mouth',
        'Åbn Mundhed',
        'Overrasket Ansigt Med Open Mouth',
        'åben mund',
        'ansigt',
        'chokeret',
        'måbe',
        'overrasket',
        'ubegribeligt',
        'utroligt',
        'wow'
    ],
    '😯': [
        'Neddæmpet Ansigt',
        ':husked_face:',
        '::O:',
        'Overraskelse',
        'Overrasket Ansigt',
        'ansigt',
        'forbavset',
        'overrasket',
        'stille ansigt',
        'tavst ansigt'
    ],
    '😲': [
        'Chokket Ansigt',
        ':shocked_face:',
        '::O:',
        'Wow',
        'Fortryllet Ansigt',
        'Drik Ansigt',
        'Gasping Ansigt',
        'åh nej',
        'chokeret',
        'omg',
        'overrasket ansigt'
    ],
    '😳': [
        'Skyllet Ansigt',
        ':flushed_face:',
        '::$:',
        'Blushing Ansigt',
        'Embarrasse',
        'Skam',
        'Ansigt Med Bredt Åbne Øjne',
        'omtumlet',
        'ør',
        'røde kinder',
        'rødme',
        'rødmende ansigt'
    ],
    '🫪': [
        'Forvrænget ansigt',
        ':distorted_face:',
        'anxiety',
        'bloated',
        'panic',
        'shocked',
        'surprised',
        'vulnerable',
        'ængstelig',
        'angst',
        'chokeret',
        'oppustet',
        'overrasket',
        'panik',
        'sårbar'
    ],
    '🥺': [
        'Pleading Ansigt',
        ':pleading_face:',
        '::(:',
        'Begynder',
        'Glansfulde Øjne',
        'Simp',
        'Ansigt med Pleading Eyes',
        'ansigt',
        'barmhjertighed',
        'bede',
        'bønfaldende ansigt',
        'hundeøjne',
        'trygle'
    ],
    '😦': [
        'Bekæmpelse af ansigt med åben Mouth',
        ':frowning_face_with_open_mouth:',
        ':D::',
        'Gaben',
        'åben mund',
        'ansigt',
        'måbende ansigt med åben mund',
        'overrasket'
    ],
    '😧': [
        'Forpint ansigt',
        ':anguished_face:',
        ':anguished:',
        ':D::',
        'Pained Face',
        'ansigt',
        'lider',
        'overrasket',
        'smerte',
        'utilfreds'
    ],
    '😨': [
        'Bange ansigt',
        ':scared:',
        ':D::',
        'Fearful Ansigt',
        'Overrasket',
        'åh nej',
        'ansigt',
        'bekymret',
        'frygt'
    ],
    '😰': [
        'Angst ansigt med sved',
        ':anxious_face_with_sweat:',
        'Blå Ansigt',
        'Bekymret Ansigt',
        'Nervøsitet Ansigt',
        'Ansigt med Open Mouth og Kold Sweat',
        'åben mund',
        'ansigt med åben mund og koldsved',
        'blå i ansigtet',
        'koldsved'
    ],
    '😥': [
        'Trist, men levet ansigt',
        ':sad_but_relieved_face:',
        '::(:',
        'Øjenbrynet Sved',
        'Skuffet men levet ansigt',
        'ansigt',
        'ked',
        'lettet',
        'nervøs',
        'puha',
        'skuffet',
        'skuffet men lettet',
        'tæt på'
    ],
    '😢': [
        'Græder Ansigt',
        ':crying_face:',
        '::(:',
        'Råber',
        'Riv',
        'ansigt',
        'grædende ansigt',
        'ked af det',
        'tårer'
    ],
    '😭': [
        'Kraftigt Grædende Ansigt',
        ':loudly_crying_face:',
        'Bawling',
        'Råber',
        'Trist Tårer',
        'Sobbing',
        'græde',
        'hulke',
        'stortude',
        'stortudende ansigt',
        'ulykkelig'
    ],
    '😱': [
        'Ansigt Screaming i frygt',
        ':face_screaming_in_fear:',
        'Hjem Alene',
        'Skrue',
        'Screaming Ansigt',
        'angst',
        'skrigende ansigt',
        'skriget'
    ],
    '😖': [
        'Konfunderet Ansigt',
        ':confounded_face:',
        'Bedragende Mundhed',
        'Skrab Ansigt',
        'ansigt',
        'forbandet',
        'forbistret ansigt',
        'forvirret',
        'frustreret',
        'ked af det',
        'vred'
    ],
    '😣': [
        'Vedvarende Ansigt',
        ':persevering_face:',
        'Hjælpless Ansigt',
        'Skrab Øjne',
        'ansigt',
        'hovedpine',
        'koncentration',
        'stædigt ansigt',
        'udholdenhed'
    ],
    '😞': [
        'Skuffet Ansigt',
        ':disappointed_face:',
        '::(:',
        'Trist',
        'Sadface',
        'ansigt',
        'ked af det'
    ],
    '😓': [
        'Downcast Ansigt med Sved',
        ':downcast_face_with_sweat:',
        'Hårdt Arbejde',
        'Trist Svedtendens Ansigt',
        'Ansigt med kold sved',
        'ansigt',
        'ansigt med koldsved',
        'bange',
        'ked',
        'nervøs'
    ],
    '😩': [
        'Weary Ansigt',
        ':weary_face:',
        'Horisontal Ansigt',
        'Wailing',
        'ansigt',
        'græde',
        'nej',
        'trist',
        'udkørt',
        'udmattet',
        'ulykkelig'
    ],
    '😫': [
        'Træt Ansigt',
        ':tired_face:',
        'Udmattet',
        'Fed Op',
        'Horisontal Ansigt',
        'ansigt',
        'fortvivlet',
        'gabe',
        'nyse'
    ],
    '😤': [
        'Ansigt med Steam fra næse',
        ':face_with_steam_from_nose:',
        'Luftning af Grievances',
        'Frustreret',
        'Gal Ansigt',
        'Dæmpning',
        'Huffing Med Vrede Ansigt',
        'fnysende ansigt',
        'hånligt ansigt',
        'jeg vandt',
        'rasende',
        'sur',
        'vred'
    ],
    '😡': [
        'Kør Ansigt',
        'fuck',
        ':pouting_face:',
        'Vred Ansigt',
        'Grumpy Ansigt',
        'Gal Ansigt',
        'Rød Ansigt',
        ':red:',
        'rasende',
        'rød',
        'surt ansigt',
        'vred',
        'vredt ansigt'
    ],
    '😠': [
        'Vred Ansigt',
        ':angry_face:',
        'Vred',
        'Grumpy Ansigt',
        'ansigt',
        'vredt ansigt'
    ],
    '🤬': [
        'Kløende',
        'fuck',
        ':swearing:',
        '@#$%&!',
        'Ansigt med symboler på Mouth',
        'Forbandelse',
        'Kusser',
        'Grawlix',
        'Ansigt Med Symboler Over Mouth',
        'Seriøs ansigt med symboler dækker Mouth',
        ':red:',
        'ansigt',
        'ansigt med symboler på munden',
        'bande',
        'bandeord',
        'svovle'
    ],
    '🥲': [
        'Smilende ansigt med rive',
        ':smiling_face_with_tear:',
        'glad',
        'lettet',
        'rørt',
        'smilende',
        'smilende ansigt med tåre',
        'smiley',
        'stolt',
        'taknemmelig',
        'tåre'
    ],
    '😮‍💨': [
        'Ansigtsudånding',
        ':face_exhaling:',
        'Sigh',
        'ånde ud',
        'ansigt',
        'ekshalerende',
        'fløjt',
        'hvisken',
        'lettelse',
        'pift',
        'pyha',
        'smiley',
        'udåndende ansigt',
        'udånding',
        'udmattet'
    ],
    '😵‍💫': [
        'Ansigt med Spiral Eyes',
        ':face_with_spiral_eyes:',
        'Dizzy Face',
        'ansigt med spiraløjne',
        'hypnose',
        'hypnotiseret',
        'problemer',
        'spiral',
        'svimmel'
    ],
    '😶‍🌫️': [
        'Ansigt i skyer',
        'røg',
        ':face_in_clouds:',
        'Brain Fog',
        'Glædelig',
        'Tåge',
        'ansigt i sky',
        'fraværende',
        'hovedet i skyerne',
        'tåget',
        'ukoncentreret'
    ],
    '🥸': [
        'Forklædt Ansigt',
        ':disguised_face:',
        'ansigt',
        'briller',
        'maske',
        'maskeret',
        'moustache',
        'næse',
        'øjenbryn',
        'overskæg',
        'spion',
        'udklædning'
    ],
    '🫠': [
        'Smeltning Ansigt',
        ':melting_face:',
        'flov',
        'flydende',
        'forsvinde',
        'haha',
        'lol',
        'opløse',
        'pinlig',
        'pinlig berørt',
        'pinligt',
        'sarkasme',
        'sarkastisk',
        'smelte',
        'smeltende ansigt',
        'smelter',
        'varm',
        'varme'
    ],
    '🫢': [
        'Ansigt med Open Eyes og Hand Over Mouth',
        ':face_with_open_eyes_and_hand_over_mouth:',
        'ærefrygt',
        'bange',
        'chok',
        'forbavset',
        'forbløffet',
        'gisp',
        'omg',
        'overraskelse',
        'pinlig',
        'stille',
        'utroligt'
    ],
    '🫣': [
        'Ansigt med Peeking Eye',
        ':face_with_peeking_eye:',
        'angst',
        'ansigt',
        'bange',
        'fascineret',
        'flov',
        'gemme',
        'genert',
        'kigge frem',
        'kigge ud',
        'pinlig',
        'skjule',
        'smugkigger',
        'stirre'
    ],
    '🫡': [
        'Hilsen Ansigt',
        ':saluting_face:',
        'Militær',
        'Hær',
        'RAF',
        'Flåden',
        'ansigt',
        'ansigt, der gør honnør',
        'der gør honnør',
        'gøre honnør',
        'held og lykke',
        'hilsen',
        'honnør',
        'ja',
        'ja frøken',
        'ja frue',
        'ja hr',
        'javel frøken',
        'javel frue',
        'javel hr',
        'ok',
        'respekt',
        'solskin'
    ],
    '🫥': [
        'Påsat Linje Ansigt',
        ':dotted_line_face:',
        ':transparent:',
        'deprimeret',
        'forsvinde',
        'gemme',
        'introvert',
        'lige meget',
        'ligeglad',
        'skjule',
        'skjult',
        'stiplet linje ansigt',
        'tja',
        'usynlig',
        'whatever'
    ],
    '🫤': [
        'Ansigt med Diagonal Mouth',
        ':face_with_diagonal_mouth:',
        'forvirret',
        'frustreret',
        'ligeglad',
        'nåh',
        'skeptisk',
        'skrå',
        'skuffet',
        'tja',
        'tvivl',
        'uimponeret',
        'usikker'
    ],
    '🥹': [
        'Ansigt Holding Tilbage Tører',
        ':face_holding_back_tears:',
        'beundre',
        'flov',
        'følelser',
        'glædestårer',
        'græde',
        'modstå',
        'nårh',
        'pinligt',
        'stolt',
        'taknemmelig',
        'tårer',
        'trist'
    ],
    '🫨': [
        'Rystende ansigt',
        ':shaking_face:',
        'ansigt',
        'chok',
        'jordskælv',
        'omg',
        'overraskelse',
        'panik',
        'ryster',
        'skør',
        'vibrer',
        'vibrerer',
        'wow'
    ],
    '🙂‍↔️': [
        'Ryster på hovedet vandret',
        ':head_shaking_horizontally:',
        'hovedrysten',
        'nej'
    ],
    '🙂‍↕️': [
        'Ryster på hovedet lodret',
        ':head_shaking_vertically:',
        'ja',
        'nikke'
    ],
    '🫩': [
        'Ansigt med poser under øjnene',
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
        'ansigt',
        'øjne',
        'poser',
        'søvnig',
        'træt',
        'udmattet'
    ],
    '😈': [
        'Smilende ansigt med horn',
        ':smiling_face_with_horns:',
        'Djævel',
        'Djævelhorn',
        'Glad Djævelen',
        'Lilla Djævel',
        'Rød Djævel',
        ':purple:',
        'fantasi',
        'glad lilla djævel',
        'griner',
        'smil',
        'smilende djævel'
    ],
    '👿': [
        'Vred ansigt med horn',
        ':angry_face_with_horns:',
        'Djævel',
        'Djævelhorn',
        'Lilla Djævel',
        'Lilla Goblin',
        'Trist Djævel',
        'Imp',
        ':purple:',
        'dæmon',
        'horn',
        'sur',
        'sur lilla djævel'
    ],
    '🤡': [
        'Klovt Ansigt',
        ':clown_face:',
        'Uhyggelig Klovn',
        'Evil Clown',
        'Scary Klovn',
        'ansigt',
        'klovn',
        'klovneansigt'
    ],
    '👽': [
        'Udlænding',
        ':alien:',
        'ET',
        'alien',
        'rumvæsen',
        'ufo'
    ],
    '👾': [
        'Alien-monster',
        ':alien_monster:',
        'Mellemrum Invader',
        'Video Spil Monster',
        'alien',
        'monster',
        'rummet',
        'rumvæsen',
        'ufo'
    ],
    '🤖': [
        'Robot',
        ':robot:',
        'Robot Ansigt',
        'ansigt',
        'monster',
        'robotansigt'
    ],
    '👹': [
        'Uhyre',
        ':ogre:',
        'Maske Ansigt',
        'Oni',
        'Rødt Monster',
        'Japansk Ogre',
        ':red:',
        'djævel',
        'maske',
        'monster',
        'trold'
    ],
    '👻': [
        'Spøgelse',
        ':ghost:',
        'Halloween',
        'ansigt',
        'eventyr',
        'fantasi',
        'farlig',
        'fjollet',
        'gespenst',
        'monster',
        'væsen'
    ],
    '🗣️': [
        'Højttaler Hoved',
        ':speaking_head:',
        'Mansplaining',
        'Replik',
        'Områb',
        'Taler hoved i Silhouette',
        ':blue:',
        'ansigt',
        'hoved',
        'silhuet',
        'tale',
        'talende'
    ],
    '👤': [
        'Buste i Silhouette',
        ':bust_in_silhouette:',
        'Skygge',
        'Silhouette',
        'Bruger',
        'Personens silhuet',
        ':blue:',
        'buste',
        'buste i silhuet'
    ],
    '🫂': [
        'Folk Hugging',
        ':people_hugging:',
        ':blue:',
        'farvel',
        'goddag',
        'hej',
        'knus',
        'kram',
        'omfavne',
        'tak',
        'trøste',
        'venskab'
    ],
    '👥': [
        'Buster i Silhouette',
        ':busts_in_silhouette:',
        'Skygger',
        'Silhouettes',
        'Brugere',
        'Silhouette af to mennesker',
        ':blue:',
        'buster',
        'buster i silhuet'
    ]
};
/*people*/
emojis_language[lang][3] = {
    '👶{{skin_tone}}': [
        'Baby',
        ':baby:',
        'Barn',
        'Toddler',
        'dreng',
        'menneske',
        'nyfødt'
    ],
    '🧒{{skin_tone}}': [
        'Barn',
        ':child:',
        'Køn Neutral Barn',
        'ungt menneske'
    ],
    '👧{{skin_tone}}': [
        'Pige',
        ':girl:',
        ':woman:',
        'barn',
        'menneske',
        'person',
        'ung'
    ],
    '👦{{skin_tone}}': [
        'Dreng',
        ':boy:',
        ':man:',
        'bright-eyed',
        'child',
        'grandson',
        'kid',
        'son',
        'young',
        'younger',
        'barn',
        'menneske',
        'person',
        'ung'
    ],
    '🧑{{skin_tone}}': [
        'Voksen',
        ':person:',
        'Køn Neutral Voksen',
        'person'
    ],
    '🧔{{skin_tone}}': [
        'Person med skæg',
        ':person_beard:',
        'Beard',
        'Bearded Person',
        ':person:',
        'fuldskæg',
        'mand',
        'mand med skæg',
        'person',
        'skæg'
    ],
    '🧑{{skin_tone}}‍🦰': [
        'Person: Rød Hår',
        ':person_red_hair:',
        'Ingefær Person',
        'Person Rødhåret',
        'Person Med Rød Hår',
        ':person:',
        'person',
        'rødt hår',
        'voksen'
    ],
    '🧑{{skin_tone}}‍🦱': [
        'Person: Krøllet Hår',
        ':person_curly_hair:',
        'Person Med Krøllet Hår',
        ':person:',
        'krøllet hår',
        'person',
        'voksen'
    ],
    '🧑{{skin_tone}}‍🦳': [
        'Person: Hvide Hår',
        ':person_white_hair:',
        'Person Med Grå Hår',
        ':person:',
        'hvidt hår',
        'person',
        'voksen'
    ],
    '🧑{{skin_tone}}‍🦲': [
        'Person: Skald',
        ':person_bald:',
        'Person, Uden Hår',
        ':person:',
        'person',
        'skaldet',
        'voksen'
    ],
    '👱{{skin_tone}}': [
        'Person: Blond Hår',
        ':person_blond_hair:',
        'Person Med Blonde Hår',
        ':person:',
        'ansigt',
        'blond',
        'hår',
        'lyshåret',
        'menneske',
        'person'
    ],
    '👨{{skin_tone}}': [
        'Mand',
        ':man:',
        'Moustache Mand',
        'menneske',
        'person'
    ],
    '🧔{{skin_tone}}‍♂️': [
        'Mennesk: Skæg',
        ':man_beard:',
        'Skæg',
        'Bjørnet Mand',
        'Medbragt Person',
        ':man:',
        'fuldskæg',
        'mand',
        'mand med skæg'
    ],
    '👨{{skin_tone}}‍🦰': [
        'Man: Rød Hår',
        ':man_red_hair:',
        'Ingefær Mand',
        'Man Redhead',
        'Mand Med Røde Hår',
        ':man:',
        'mand',
        'menneske',
        'person',
        'rødt hår'
    ],
    '👨{{skin_tone}}‍🦱': [
        'Mand: Krøllet Hår',
        ':man_curly_hair:',
        'Mand Med Krøllet Hår',
        ':man:',
        'krøllet hår',
        'mand',
        'menneske',
        'person'
    ],
    '👨{{skin_tone}}‍🦳': [
        'Mand: Hvide Hår',
        ':man_white_hair:',
        'Mand Med Grå Hår',
        ':man:',
        'hvidt hår',
        'mand',
        'menneske',
        'person'
    ],
    '👨{{skin_tone}}‍🦲': [
        'Mand: Skald',
        ':man_bald:',
        'Mand Med Ingen Hår',
        ':man:',
        'mand',
        'menneske',
        'person',
        'skaldet'
    ],
    '👱{{skin_tone}}‍♂️': [
        'Man: Blond Hår',
        ':man_blond_hair:',
        'Mand Med Blonde Hår',
        ':man:',
        'blond',
        'lyshåret',
        'mand'
    ],
    '👩{{skin_tone}}': [
        'Kvinde',
        ':woman:',
        'Klar',
        'Gul Kvinde',
        'menneske',
        'person'
    ],
    '🧔{{skin_tone}}‍♀️': [
        'Kvinde: Skæg',
        ':woman_beard:',
        'Skæg',
        'Bjørnet Kvinde',
        ':woman:',
        'fuldskæg',
        'kvinde',
        'kvinde med skæg'
    ],
    '👩{{skin_tone}}‍🦰': [
        'Kvinde: Rød Hår',
        ':woman_red_hair:',
        'Ingefær Kvinde',
        'Woman Redhead',
        'Kvinde Med Rød Hår',
        ':woman:',
        'kvinde',
        'menneske',
        'person',
        'rødt hår'
    ],
    '👩{{skin_tone}}‍🦱': [
        'Kvinde: Krøllet Hår',
        ':woman_curly_hair:',
        'Kvinde Med Krøllet Hår',
        ':woman:',
        'krøllet hår',
        'kvinde',
        'menneske',
        'person'
    ],
    '👩{{skin_tone}}‍🦳': [
        'Kvinder: Hvidt Hår',
        ':woman_white_hair:',
        'Kvinde Med Grå Hår',
        ':woman:',
        'hvidt hår',
        'kvinde',
        'menneske',
        'person'
    ],
    '👩{{skin_tone}}‍🦲': [
        'Kvinde: Sikket',
        ':woman_bald:',
        'Kvinde Med Ingen Hår',
        ':woman:',
        'kvinde',
        'menneske',
        'person',
        'skaldet'
    ],
    '👱{{skin_tone}}‍♀️': [
        'Kvinde: Blond Hår',
        ':woman_blond_hair:',
        'Kvinde Med Blonde Hår',
        ':woman:',
        'blond kvinde',
        'blondine',
        'kvinde',
        'lyshåret'
    ],
    '👴{{skin_tone}}': [
        'Ældre Mand',
        ':older_man:',
        ':older:',
        'Grandpa',
        'Gammel Mand',
        ':man:',
        'mand',
        'menneske'
    ],
    '👵{{skin_tone}}': [
        'Ældre Kvinde',
        ':older_woman:',
        ':older:',
        'Bedstemor',
        'Nanna',
        'Gammel Dame',
        'Gammel Kvinde',
        ':woman:',
        'farmor',
        'kvinde',
        'menneske',
        'mormor'
    ],
    '🧓{{skin_tone}}': [
        'Ældre Person',
        ':older_person:',
        ':older:',
        'Køn Neutral Ældre Voksne',
        ':person:',
        'ældre menneske',
        'gammel person',
        'voksen'
    ],
    '👼{{skin_tone}}': [
        'Baby Engel',
        ':baby_angel:',
        'Engel',
        'Cherub',
        'Amor',
        'Putto',
        'baby',
        'babyengel'
    ],
    '🎅{{skin_tone}}': [
        'Julemand',
        ':santa_claus:',
        'Saint Nicholas',
        'Sinterklaas',
        'Father Christmas',
        ':man:',
        'eventyr',
        'fantasi',
        'jul',
        'nisse',
        'nissehue'
    ],
    '🤶{{skin_tone}}': [
        'Julemandens kone',
        ':mrs_claus:',
        'Mother Christmas',
        ':woman:',
        'dame',
        'fru julemand',
        'jul',
        'julekvinde',
        'kvinde'
    ],
    '🧑{{skin_tone}}‍🎄': [
        'Julenisse',
        ':mx_clause:',
        'Person Jul',
        ':person:',
        'glædelig jul',
        'god jul',
        'jul',
        'julemand',
        'nisse',
        'nissehue',
        'person'
    ],
    '🤴{{skin_tone}}': [
        'Prins',
        ':price:',
        ':man:',
        'kongelig',
        'kongesøn',
        'krone',
        'royal'
    ],
    '👸{{skin_tone}}': [
        'Prinsesse',
        ':pricess:',
        'Blonde Pige',
        'Pige Med Krone',
        'Pige Med Tiara',
        ':woman:',
        'dronning',
        'eventyr',
        'krone',
        'menneske'
    ],
    '🫅{{skin_tone}}': [
        'Person med krone',
        ':person_with_crown:',
        ':person:',
        'adelig',
        'dronning',
        'konge',
        'kongelig',
        'krone',
        'monark',
        'royal'
    ],
    '👳{{skin_tone}}‍♂️': [
        'Mand Iført Turban',
        ':man_wearing_turban:',
        ':wearing_turban:',
        'Arabisk',
        'Muslimsk',
        'Sikh',
        'Turban',
        ':man:',
        'mand',
        'mand med turban'
    ],
    '👳{{skin_tone}}‍♀️': [
        'Kvinde Iført Turban',
        ':woman_wearing_turban:',
        ':wearing_turban:',
        'Arabisk',
        'Muslimsk',
        'Sikh',
        'Turban',
        ':woman:',
        'kvinde',
        'kvinde med turban'
    ],
    '👳{{skin_tone}}': [
        'Person, Iført Turban',
        ':person_wearing_turban:',
        ':wearing_turban:',
        'Arabisk',
        'Muslimsk',
        'Sikh',
        'Turban',
        ':person:',
        'person',
        'person med turban'
    ],
    '👲{{skin_tone}}': [
        'Person Med Skullcap',
        ':person_with_skullcap:',
        'Asiatisk Mand',
        'Mand Med Kinesisk Hætte',
        'Mand med Gua Pi Mao',
        ':person:',
        'mand med kinesisk hat',
        'menneske'
    ],
    '🧕{{skin_tone}}': [
        'Kvinde med tørklæde',
        ':woman_with_headscarf:',
        'Hijab',
        'Person med tørklæde',
        ':woman:',
        'tørklæde'
    ],
    '🤵{{skin_tone}}‍♀️': [
        'Kvinde i Tuxedo',
        ':woman_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Kvinde I Jakkesæt',
        'Bryllup',
        ':woman:',
        'kvinde',
        'kvinde i smoking',
        'smoking'
    ],
    '🤵{{skin_tone}}‍♂️': [
        'Mand i Tuxedo',
        ':man_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Mand I Jakkesæt',
        'Bryllup',
        ':man:',
        'mand',
        'mand i smoking',
        'smoking'
    ],
    '🤵{{skin_tone}}': [
        'Person i Tuxedo',
        ':person_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Person I Suit',
        'Bryllup',
        ':person:',
        'brudgom',
        'festdeltager',
        'festtøj',
        'gom',
        'person',
        'person i smoking',
        'smoking'
    ],
    '👰{{skin_tone}}‍♂️': [
        'Mand med slør',
        ':man_with_veil:',
        ':veil:',
        'Bryllup',
        'Brudegroom',
        'Ægteskab',
        ':man:',
        'brud',
        'brudeslør',
        'brudgom',
        'mand',
        'mand med brudeslør',
        'mandlig brud'
    ],
    '👰{{skin_tone}}‍♀️': [
        'Kvinde med slør',
        ':woman_with_veil:',
        ':veil:',
        'Bryllup',
        'Brud',
        'Brud med slør',
        'Ægteskab',
        ':woman:',
        'brudeslør',
        'kvinde',
        'kvinde med brudeslør',
        'slør'
    ],
    '👰{{skin_tone}}': [
        'Person, Med Slør',
        ':person_with_veil:',
        ':veil:',
        'Bryllup',
        'Ægteskab',
        ':person:',
        'brud',
        'brud med slør',
        'brudeslør',
        'person',
        'person med brudeslør',
        'slør'
    ],
    '👨{{skin_tone}}‍🍼': [
        'Mand Fodring Baby',
        ':man_feeding_baby:',
        ':feeding_baby:',
        ':man:',
        'amme',
        'baby',
        'der mader baby',
        'far',
        'made',
        'mand',
        'mand, der mader baby',
        'nyfødt',
        'person'
    ],
    '👩{{skin_tone}}‍🍼': [
        'Kvinde Feeding Baby',
        ':woman_feeding_baby:',
        ':feeding_baby:',
        ':woman:',
        'amme',
        'baby',
        'der mader baby',
        'kvinde',
        'kvinde, der mader baby',
        'made',
        'nyfødt',
        'person',
        'sutteflaske'
    ],
    '🧑{{skin_tone}}‍🍼': [
        'Person Fodring Baby',
        ':person_feeding_baby:',
        ':feeding_baby:',
        ':person:',
        'amme',
        'baby',
        'der mader baby',
        'made',
        'nyfødt',
        'person',
        'person, der mader baby',
        'sutteflaske'
    ],
    '🥷{{skin_tone}}': [
        'Ninja',
        ':ninja:',
        'hemmelig',
        'krig',
        'kriger',
        'liste',
        'maske',
        'ninjakriger',
        'person',
        'skjult',
        'soldat',
        'stealth'
    ],
    '🫃{{skin_tone}}': [
        'Gravid Mand',
        ':pregnant_man:',
        ':pregnant:',
        'Graviditet',
        ':man:',
        'gravid',
        'mæt',
        'mand',
        'mave',
        'oppustet',
        'overspise',
        'overspisning'
    ],
    '🤰{{skin_tone}}': [
        'Gravid Kvinde',
        ':pregnant_woman:',
        ':pregnant:',
        'Graviditet',
        'Gravid Lady',
        ':woman:',
        'gravid',
        'kvinde',
        'mave',
        'mor',
        'vordende mor'
    ],
    '🫄{{skin_tone}}': [
        'Gravid Person',
        ':pregnant_person:',
        ':pregnant:',
        'Graviditet',
        ':person:',
        'gravid',
        'mæt',
        'mave',
        'oppustet',
        'overspise',
        'overspisning'
    ],
    '🤱{{skin_tone}}': [
        'Kvinde, der ammer',
        ':breast-feeding:',
        ':breast_feeding:',
        'Breastfeeding',
        'amme',
        'amning',
        'baby',
        'bryst',
        'der ammer',
        'kvinde'
    ],
    '🦸{{skin_tone}}‍♂️': [
        'Mand Superhero',
        ':man_superhero:',
        ':superhero:',
        ':man:',
        'god',
        'helt',
        'mand',
        'mandlig superhelt',
        'superkraft'
    ],
    '🦸{{skin_tone}}‍♀️': [
        'Kvinde Superhero',
        ':woman_superhero:',
        ':superhero:',
        ':woman:',
        'god',
        'helt',
        'heltinde',
        'kvinde',
        'kvindelig superhelt',
        'superkraft'
    ],
    '🦸{{skin_tone}}': [
        'Superhelt',
        ':person_superhero:',
        ':superhero:',
        ':person:',
        'god',
        'helt',
        'heltinde',
        'superheltinde',
        'superkræfter',
        'superkraft'
    ],
    '🦹{{skin_tone}}‍♂️': [
        'Mandlig superskurk',
        ':man_supervillain:',
        ':supervillain:',
        ':man:',
        'kriminel',
        'mand',
        'ond',
        'skurk',
        'superkraft'
    ],
    '🦹{{skin_tone}}‍♀️': [
        'Kvinde Supervillain',
        ':woman_supervillain:',
        ':supervillain:',
        ':woman:',
        'kriminel',
        'kvinde',
        'kvindelig superskurk',
        'ond',
        'skurk',
        'superkraft'
    ],
    '🦹{{skin_tone}}': [
        'Superskurk',
        ':person_supervillain:',
        ':supervillain:',
        ':person:',
        'kriminel',
        'ond',
        'person',
        'skurk',
        'superkræfter',
        'superkraft'
    ],
    '🧙{{skin_tone}}‍♂️': [
        'Mand Mage',
        ':man_mage:',
        ':mage:',
        'Sorcerer',
        'Guide',
        ':man:',
        'magi',
        'mand',
        'mandlig magiker'
    ],
    '🧙{{skin_tone}}‍♀️': [
        'Kvinde Mage',
        ':woman_mage:',
        ':mage:',
        'Heks',
        'Troldkarse',
        'Guide',
        ':woman:',
        'kvinde',
        'kvindelig magiker',
        'magi',
        'troldkvinde'
    ],
    '🧙{{skin_tone}}': [
        'Magiker',
        ':person_mage:',
        ':mage:',
        'Guide',
        ':person:',
        'fantasi',
        'fortrylle',
        'fortryllelse',
        'heks',
        'hidkalde',
        'magi',
        'mand',
        'rollespil',
        'troldmand'
    ],
    '🧚{{skin_tone}}‍♂️': [
        'Mand Fe',
        ':man_fairy:',
        ':fairy:',
        ':man:',
        'magi',
        'mand',
        'mandlig fe'
    ],
    '🧚{{skin_tone}}‍♀️': [
        'Kvinde Fe',
        ':woman_fairy:',
        ':fairy:',
        ':woman:',
        'kvinde',
        'kvindelig fe',
        'magi'
    ],
    '🧚{{skin_tone}}': [
        'Person Fe',
        ':person_fairy:',
        ':fairy:',
        ':person:',
        'eventyr',
        'fantasi',
        'fe',
        'magi',
        'myte',
        'sagn',
        'Titania',
        'vinger'
    ],
    '🧛{{skin_tone}}‍♂️': [
        'Man Vampyr',
        ':man_vampire:',
        ':vampire:',
        'Dracula',
        ':man:',
        'levende død',
        'mandlig vampyr'
    ],
    '🧛{{skin_tone}}‍♀️': [
        'Kvinde Vampyr',
        ':woman_vampire:',
        ':vampire:',
        ':woman:',
        'kvindelig vampyr',
        'levende død',
        'vampyr'
    ],
    '🧛{{skin_tone}}': [
        'Person Vampyr',
        ':person_vampire:',
        ':vampire:',
        ':person:',
        'blod',
        'Dracula',
        'farlig',
        'halloween',
        'hugtænder',
        'kostume',
        'levende død',
        'overnaturlig',
        'tænder',
        'udød',
        'uhyggelig',
        'vampyr'
    ],
    '🧜{{skin_tone}}‍♂️': [
        'Havmand',
        ':merman:',
        'Merboy',
        ':man:',
        'hav',
        'mand',
        'Triton'
    ],
    '🧜{{skin_tone}}‍♀️': [
        'Havfrue',
        ':mermaid:',
        'Mergirl',
        ':woman:',
        'hav',
        'kvinde'
    ],
    '🧜{{skin_tone}}': [
        'Havvæsen',
        ':merperson:',
        ':person:',
        'eventyr',
        'hav',
        'havfolk',
        'havfrue',
        'havmand',
        'havvæsener',
        'sagn',
        'sirene',
        'trefork',
        'under havet'
    ],
    '🧝{{skin_tone}}‍♂️': [
        'Mand Elf',
        ':man_elf:',
        ':elf:',
        ':man:',
        'elvermand',
        'magi',
        'mand'
    ],
    '🧝{{skin_tone}}‍♀️': [
        'Kvinde Elf',
        ':woman_elf:',
        ':elf:',
        ':woman:',
        'elverkvinde',
        'kvinde',
        'magi'
    ],
    '🧝{{skin_tone}}': [
        'Elver',
        ':person_elf:',
        ':elf:',
        ':person:',
        'alf',
        'fortryllende',
        'fortryllet',
        'legende',
        'magi',
        'myte',
        'mytisk',
        'sagn'
    ],
    '🧞‍♂️': [
        'Mandlig magisk ånd',
        ':man_genie:',
        ':genie:',
        ':man:',
        'lampeånd',
        'magi',
        'mand'
    ],
    '🧞‍♀️': [
        'Kvindelig magisk ånd',
        ':woman_genie:',
        ':genie:',
        ':woman:',
        'kvinde',
        'lampeånd',
        'magi'
    ],
    '🧞': [
        'Magisk ånd',
        ':person_genie:',
        ':genie:',
        ':person:',
        'ånden i lampen',
        'fantasi',
        'gnid på lampen',
        'lampe',
        'lampens ånd',
        'magi',
        'myte',
        'mytisk',
        'ønsker'
    ],
    '🕵{{skin_tone}}‍♂️': [
        'Mand Detektiv',
        ':man_detective:',
        ':detective:',
        'Privat Øje',
        'Sleuth',
        'Spy',
        'Man Sleuth',
        'Sleuth eller Spy',
        '007',
        'Inspektør',
        ':man:',
        'detektiv',
        'mand',
        'mandlig detektiv',
        'opdager',
        'spion'
    ],
    '🕵{{skin_tone}}‍♀️': [
        'Kvinde Detektiv',
        ':woman_detective:',
        ':detective:',
        'Privat Øje',
        'Sleuth',
        'Spy',
        'Kvinde Sleuth',
        'Sleuth eller Spy',
        '007',
        'Inspektør',
        ':woman:',
        'detektiv',
        'kvinde',
        'kvindelig detektiv',
        'opdager',
        'spion'
    ],
    '🕵{{skin_tone}}': [
        'Person Detektiv',
        ':person_detective:',
        ':detective:',
        'Privat Øje',
        'Sleuth',
        'Spy',
        'Person Sleuth',
        'Sleuth eller Spy',
        '007',
        'Inspektør',
        ':person:',
        'detektiv',
        'spion'
    ],
    '💂{{skin_tone}}‍♂️': [
        'Mand: Vagt',
        ':man_guard:',
        ':guard:',
        'Britisk Guardsman',
        'Fod Guard',
        ':man:',
        'bevogtning',
        'livgarde',
        'mand',
        'mandlig garder',
        'sikkerhed',
        'vagt'
    ],
    '💂{{skin_tone}}‍♀️': [
        'Kvinde: Vagt',
        ':woman_guard:',
        ':guard:',
        'Britisk Guardsman',
        'Fod Guard',
        ':woman:',
        'bevogtning',
        'kvinde',
        'kvindelig garder',
        'livgarde',
        'sikkerhed',
        'vagt'
    ],
    '💂{{skin_tone}}': [
        'Person: Vagt',
        ':person_guard:',
        ':guard:',
        'Britisk Guardsman',
        'Fod Guard',
        ':person:',
        'garder',
        'garderofficer',
        'gardist',
        'livgarde'
    ],
    '👮{{skin_tone}}‍♂️': [
        'Politibetjent',
        ':man_police_officer:',
        ':police_officer:',
        'Kop',
        'Politi',
        'Politikan',
        ':man:',
        'betjent',
        'mand',
        'mandlig politibetjent',
        'politimand'
    ],
    '👮{{skin_tone}}‍♀️': [
        'Kvinde Politiofficer',
        ':woman_police_officer:',
        ':police_officer:',
        'Kop',
        'Politi',
        'Politikvinden',
        ':woman:',
        'arrestere',
        'betjent',
        'bøde',
        'kvinde',
        'kvindelig politibetjent',
        'lov',
        'lovgivning',
        'politibetjent',
        'stoppet af politiet',
        'undercover'
    ],
    '👮{{skin_tone}}': [
        'Politibetjent',
        ':person_police_officer:',
        ':police_officer:',
        'Kop',
        'Politi',
        ':person:',
        'arrestere',
        'betjent',
        'bøde',
        'lov',
        'loven',
        'lovgivning',
        'stoppet af politiet',
        'undercover'
    ],
    '👨{{skin_tone}}‍🚒': [
        'Mand Brandmand',
        ':man_firefighter:',
        ':firefighter:',
        ':man:',
        'brand',
        'brandbil',
        'brandmand',
        'hjelm',
        'mand'
    ],
    '👩{{skin_tone}}‍🚒': [
        'Kvinde Brandmand',
        ':woman_firefighter:',
        ':firefighter:',
        ':woman:',
        'brand',
        'brandbil',
        'hjelm',
        'kvinde',
        'kvindelig brandmand'
    ],
    '🧑{{skin_tone}}‍🚒': [
        'Person Brandmand',
        ':person_firefighter:',
        ':firefighter:',
        ':person:',
        'brandbil',
        'brandfolk',
        'brandmand'
    ],
    '👨{{skin_tone}}‍✈️': [
        'Mandlig pilot',
        ':man_pilot:',
        ':pilot:',
        ':man:',
        'fly',
        'mand',
        'pilot'
    ],
    '👩{{skin_tone}}‍✈️': [
        'Kvinde Pilot',
        ':woman_pilot:',
        ':pilot:',
        ':woman:',
        'fly',
        'kvinde',
        'kvindelig pilot',
        'pilot'
    ],
    '🧑{{skin_tone}}‍✈️': [
        'Pilot',
        ':person_pilot:',
        ':pilot:',
        ':person:',
        'fly',
        'flyvemaskine',
        'luftkaptajn'
    ],
    '👨{{skin_tone}}‍💻': [
        'Mand Teknolog',
        ':man_technologist:',
        ':technologist:',
        ':man:',
        'computer',
        'it',
        'mand',
        'mandlig IT-medarbejder',
        'pc',
        'programmør',
        'skærm',
        'software',
        'teknologi',
        'udvikler'
    ],
    '👩{{skin_tone}}‍💻': [
        'Kvinde Teknolog',
        ':woman_technologist:',
        ':technologist:',
        ':woman:',
        'computer',
        'it',
        'kvinde',
        'kvindelig IT-medarbejder',
        'pc',
        'programmør',
        'skærm',
        'software',
        'udvikler'
    ],
    '🧑{{skin_tone}}‍💻': [
        'It-medarbejder',
        ':person_technologist:',
        ':technologist:',
        ':person:',
        'koder',
        'opfinder',
        'programmør',
        'software',
        'teknolog',
        'udvikler'
    ],
    '👨{{skin_tone}}‍🎤': [
        'Mand Singer',
        ':man_singer:',
        ':singer:',
        'Bowie',
        'Aladdin Sane',
        ':man:',
        'entertainer',
        'karaoke',
        'mand',
        'mandlig sanger',
        'rock',
        'sang',
        'sanger',
        'skuespiller',
        'stjerne',
        'synge'
    ],
    '👩{{skin_tone}}‍🎤': [
        'Kvinde Singer',
        ':woman_singer:',
        ':singer:',
        ':woman:',
        'entertainer',
        'karaoke',
        'kvinde',
        'rock',
        'sang',
        'sangerinde',
        'skuespiller',
        'stjerne',
        'synge'
    ],
    '🧑{{skin_tone}}‍🎤': [
        'Sanger',
        ':person_singer:',
        ':singer:',
        ':person:',
        'entertainer',
        'popsanger',
        'rock',
        'rocksanger',
        'sangsolist',
        'skuespiller',
        'stjerne'
    ],
    '👨{{skin_tone}}‍🎨': [
        'Mand Kunstner',
        ':man_artist:',
        ':artist:',
        ':man:',
        'billedkunstner',
        'kreativ',
        'kunstmaler',
        'mandlig kunstner',
        'palet',
        'pensler'
    ],
    '👩{{skin_tone}}‍🎨': [
        'Kvinde Kunstner',
        ':woman_artist:',
        ':artist:',
        ':woman:',
        'billedkunstner',
        'kunstmaler',
        'kvinde',
        'kvindelig kunstner',
        'palet',
        'pensler'
    ],
    '🧑{{skin_tone}}‍🎨': [
        'Personens Kunstner',
        ':person_artist:',
        ':artist:',
        ':person:',
        'kunstmaler',
        'kunstner',
        'maler',
        'palet'
    ],
    '👷{{skin_tone}}‍♂️': [
        'Mand Construction Worker',
        ':man_contruction_worker:',
        ':contruction_worker:',
        ':man:',
        'arbejder',
        'byggearbejder',
        'byggeri',
        'hammer',
        'mand',
        'mandlig bygningsarbejder'
    ],
    '👷{{skin_tone}}‍♀️': [
        'Kvinde Konstruktionsarbejder',
        ':woman_contruction_worker:',
        ':contruction_worker:',
        ':woman:',
        'arbejder',
        'byggeri',
        'bygningsarbejder',
        'hammer',
        'hjelm',
        'kvinde',
        'kvindelig bygningsarbejder'
    ],
    '👷{{skin_tone}}': [
        'Bygningsarbejder',
        ':person_contruction_worker:',
        ':contruction_worker:',
        ':person:',
        'arbejde',
        'arbejder',
        'bygge',
        'byggearbejde',
        'byggeri',
        'genopbygge',
        'hjelm',
        'ombygge',
        'person',
        'reparation',
        'reparere',
        'sikkerhedshjelm'
    ],
    '👨{{skin_tone}}‍🚀': [
        'Mandlig astronaut',
        ':man_astronaut:',
        ':astronaut:',
        'Man Cosmonaut',
        ':man:',
        'astronaut',
        'mand',
        'raket',
        'rumdragt',
        'rumfartøj',
        'rummet',
        'rumskib'
    ],
    '👩{{skin_tone}}‍🚀': [
        'Kvinde Astronaut',
        ':woman_astronaut:',
        ':astronaut:',
        'Kvinde Cosmonaut',
        ':woman:',
        'kvinde',
        'kvindelig astronaut',
        'raket',
        'rumdragt',
        'rumfartøj',
        'rummet',
        'rumskib'
    ],
    '🧑{{skin_tone}}‍🚀': [
        'Astronaut',
        ':person_astronaut:',
        ':astronaut:',
        'Person Cosmonaut',
        ':person:',
        'raket',
        'rummand'
    ],
    '👨{{skin_tone}}‍🔬': [
        'Mand Forsker',
        ':man_scientist:',
        ':scientist:',
        ':man:',
        'forsker',
        'mandlig forsker',
        'naturvidenskab',
        'naturvidenskabsmand',
        'videnskab',
        'videnskabsmand'
    ],
    '👩{{skin_tone}}‍🔬': [
        'Kvinde Videnskabsmand',
        ':woman_scientist:',
        ':scientist:',
        ':woman:',
        'kvinde',
        'kvindelig forsker',
        'naturvidenskab',
        'videnskab',
        'videnskabsmand'
    ],
    '🧑{{skin_tone}}‍🔬': [
        'Person Forsker',
        ':person_scientist:',
        ':scientist:',
        ':person:',
        'biolog',
        'forsker',
        'fysiker',
        'ingeniør',
        'kemiker',
        'naturvidenskabsmand',
        'videnskabsmand'
    ],
    '👨{{skin_tone}}‍💼': [
        'Mand Office Worker',
        ':man_office_worker:',
        ':office_worker:',
        'Direktør',
        'Forretningsmand',
        ':man:',
        'business',
        'jakkesæt',
        'kontor',
        'kontormand',
        'mandlig kontoransat',
        'mappe'
    ],
    '👩{{skin_tone}}‍💼': [
        'Kvinde Kontorarbejder',
        ':woman_office_worker:',
        ':office_worker:',
        'Forretningskvinde',
        'Direktør',
        ':woman:',
        'business',
        'kontor',
        'kvinde',
        'kvindelig kontoransat',
        'mappe'
    ],
    '🧑{{skin_tone}}‍💼': [
        'Personligt Kontorarbejde',
        ':person_office_worker:',
        ':office_worker:',
        'Forretning',
        'Direktør',
        ':person:',
        'arkitekt',
        'business',
        'forretningsmand',
        'funktionær',
        'kontor',
        'kontoransat',
        'kontormedarbejder'
    ],
    '👨{{skin_tone}}‍🏭': [
        'Mandlig fabriksarbejder',
        ':man_factory_worker:',
        ':factory_worker:',
        ':man:',
        'arbejder',
        'fabrik',
        'industri',
        'mand'
    ],
    '👩{{skin_tone}}‍🏭': [
        'Kvinde Factory Worker',
        ':woman_factory_worker:',
        ':factory_worker:',
        ':woman:',
        'arbejder',
        'fabrik',
        'industri',
        'kvinde',
        'kvindelig fabriksarbejder'
    ],
    '🧑{{skin_tone}}‍🏭': [
        'Fabriksarbejder',
        ':person_factory_worker:',
        ':factory_worker:',
        ':person:',
        'arbejder',
        'fabrik',
        'industri',
        'samlebånd'
    ],
    '👨{{skin_tone}}‍🔧': [
        'Mand Mekanisk',
        ':man_mechanic:',
        ':mechanic:',
        ':man:',
        'håndværker',
        'mand',
        'mandlig mekaniker',
        'mekaniker',
        'skruenøgle',
        'værktøj'
    ],
    '👩{{skin_tone}}‍🔧': [
        'Mekanisk Kvinde',
        ':woman_mechanic:',
        ':mechanic:',
        ':woman:',
        'håndværker',
        'kvinde',
        'kvindelig mekaniker',
        'mekaniker',
        'skruenøgle',
        'værktøj'
    ],
    '🧑{{skin_tone}}‍🔧': [
        'Mekaniker',
        ':person_mechanic:',
        ':mechanic:',
        ':person:',
        'elektriker',
        'håndværker',
        'skruenøgle',
        'vvs-tekniker',
        'vvs’er'
    ],
    '👨{{skin_tone}}‍🍳': [
        'Mand Kokken',
        ':man_cook:',
        ':cook:',
        'Mand Chef',
        'Mand Kok',
        ':man:',
        'kok',
        'madlavning',
        'mand',
        'mandlig kok',
        'stegepande'
    ],
    '👩{{skin_tone}}‍🍳': [
        'Kvinde Kokken',
        ':woman_cook:',
        ':cook:',
        'Kvinde Chef',
        'Kvindelig Chef',
        ':woman:',
        'kok',
        'kvinde',
        'kvindelig kok',
        'madlavning',
        'stegepande'
    ],
    '🧑{{skin_tone}}‍🍳': [
        'Kok',
        ':person_cook:',
        ':cook:',
        'Person Chef',
        ':person:',
        'køkkenchef'
    ],
    '👨{{skin_tone}}‍🌾': [
        'Mand Landmand',
        ':man_farmer:',
        ':farmer:',
        ':man:',
        'bonde',
        'bondemand',
        'gartner',
        'landmand',
        'mand'
    ],
    '👩{{skin_tone}}‍🌾': [
        'Kvinde Landmand',
        ':woman_farmer:',
        ':farmer:',
        ':woman:',
        'bonde',
        'gartner',
        'kvinde',
        'kvindelig landmand',
        'landmand'
    ],
    '🧑{{skin_tone}}‍🌾': [
        'Person Landmand',
        ':person_farmer:',
        ':farmer:',
        ':person:',
        'bonde',
        'bondemand',
        'gårdejer',
        'gartner',
        'landmand'
    ],
    '👨{{skin_tone}}‍⚖️': [
        'Mandlig dommer',
        ':man_judge:',
        ':judge:',
        ':man:',
        'jura',
        'lov',
        'mand',
        'retfærdighed'
    ],
    '👩{{skin_tone}}‍⚖️': [
        'Kvindelig dommer',
        ':woman_judge:',
        ':judge:',
        ':woman:',
        'jura',
        'kvinde',
        'lov',
        'retfærdighed'
    ],
    '🧑{{skin_tone}}‍⚖️': [
        'Dommer',
        ':person_judge:',
        ':judge:',
        ':person:',
        'domstol',
        'retfærdighed'
    ],
    '👨{{skin_tone}}‍🏫': [
        'Mandlig lærer',
        ':man_teacher:',
        ':teacher:',
        ':man:',
        'lærer',
        'mand',
        'professor',
        'underviser'
    ],
    '👩{{skin_tone}}‍🏫': [
        'Kvindelig lærer',
        ':woman_teacher:',
        ':teacher:',
        ':woman:',
        'kvinde',
        'lærerinde',
        'professor',
        'underviser'
    ],
    '🧑{{skin_tone}}‍🏫': [
        'Lærer',
        ':person_teacher:',
        ':teacher:',
        ':person:',
        'instruktor',
        'lektor',
        'professor',
        'skolelærer',
        'underviser'
    ],
    '👨{{skin_tone}}‍🎓': [
        'Mand Elev',
        ':man_student:',
        ':student:',
        ':man:',
        'dimittend',
        'eksamenshat',
        'mand',
        'mandlig studerende',
        'studerende'
    ],
    '👩{{skin_tone}}‍🎓': [
        'Kvinde Elev',
        ':woman_student:',
        ':student:',
        ':woman:',
        'dimittend',
        'eksamen',
        'eksamenshat',
        'kvinde',
        'kvindelig studerende',
        'studerende'
    ],
    '🧑{{skin_tone}}‍🎓': [
        'Studerende',
        ':person_student:',
        ':student:',
        ':person:',
        'dimittend',
        'kandidat',
        'student'
    ],
    '👨{{skin_tone}}‍⚕️': [
        'Mand Health Worker',
        ':man_health_worker:',
        ':health_worker:',
        'Mand Læge',
        'Mandlig Sygeplejerske',
        ':man:',
        'kittel',
        'læge',
        'mand',
        'mandlig sundhedsperson',
        'sygeplejerske'
    ],
    '👩{{skin_tone}}‍⚕️': [
        'Kvinde Health Worker',
        ':woman_health_worker:',
        ':health_worker:',
        'Kvinde Læge',
        'Kvinde Sygeplejerske',
        ':woman:',
        'kittel',
        'kvinde',
        'kvindelig sundhedsperson',
        'læge',
        'sygeplejerske'
    ],
    '🧑{{skin_tone}}‍⚕️': [
        'Sundhedspersonale',
        ':person_health_worker:',
        ':health_worker:',
        'Person Doctor',
        'Person Nurse',
        ':person:',
        'doktor',
        'læge',
        'specialist',
        'sundhed',
        'sundhedsvæsenet',
        'sygeplejerske',
        'terapeut'
    ],
    '🤷{{skin_tone}}‍♂️': [
        'Mand Shrugging',
        ':man_shrugging:',
        ':shrugging:',
        'idk mand',
        'dunno',
        ':man:',
        'anelse',
        'ingen',
        'ligeglad',
        'ligegyldighed',
        'mand',
        'måske',
        'muligvis',
        'pas',
        'skuldre',
        'tvivl',
        'uvidende'
    ],
    '🤷{{skin_tone}}‍♀️': [
        'Kvinde Shrugging',
        ':woman_shrugging:',
        ':shrugging:',
        'idk kvinde',
        'dunno',
        ':woman:',
        'aner det ikke',
        'ingen anelse',
        'jeg ved ikke',
        'kvinde',
        'kvinde trækker på skuldrene',
        'lige meget',
        'ligeglad',
        'ligegyldighed',
        'måske',
        'muligvis',
        'pas',
        'skuldre',
        'tvivl',
        'uvidende',
        'uvidenhed',
        'ved ikke'
    ],
    '🤷{{skin_tone}}': [
        'Personlig Skrugning',
        ':person_shrugging:',
        ':shrugging:',
        'idk person',
        'dunno',
        ':person:',
        'anelse',
        'ingen',
        'ligeglad',
        'ligegyldigt',
        'måske',
        'muligvis',
        'pas',
        'person',
        'skuldre',
        'tvivl',
        'uvidende'
    ],
    '🤦{{skin_tone}}‍♂️': [
        'Mand Facepalming',
        ':man_facepalming:',
        ':facepalming:',
        ':man:',
        'åh nej',
        'chok',
        'facepalm',
        'græmmes',
        'håndflade',
        'ikke igen',
        'irritation',
        'irriteret',
        'mand',
        'mand slår sig for panden',
        'omg',
        'skepsis',
        'skuffelse'
    ],
    '🤦{{skin_tone}}‍♀️': [
        'Kvinde Facepalming',
        ':woman_facepalming:',
        ':facepalming:',
        ':woman:',
        'chok',
        'facepalm',
        'græmmes',
        'håndflade',
        'irriteret',
        'kvinde',
        'nej',
        'omg',
        'panden',
        'skepsis',
        'skuffelse'
    ],
    '🤦{{skin_tone}}': [
        'Slå sig for panden',
        ':person_facepalming:',
        ':facepalming:',
        ':person:',
        'åh nej',
        'ansigt',
        'chok',
        'dumt',
        'facepalm',
        'hånd',
        'ikke igen',
        'irritation',
        'irriteret',
        'omg',
        'person',
        'ryster på hovedet',
        'skepsis',
        'slår sig for panden'
    ],
    '🙇{{skin_tone}}‍♂️': [
        'Mand bukker dybt',
        ':man_bowing:',
        ':bowing:',
        ':man:',
        'buk',
        'mand',
        'undskyld',
        'undskyldning'
    ],
    '🙇{{skin_tone}}‍♀️': [
        'Kvinde bukker dybt',
        ':woman_bowing:',
        ':bowing:',
        ':woman:',
        'buk',
        'kvinde',
        'meditation',
        'undskyld',
        'undskyldning'
    ],
    '🙇{{skin_tone}}': [
        'Person Bukning',
        ':person_bowing:',
        ':bowing:',
        ':person:',
        'bevægelse',
        'bukkende person',
        'bukker',
        'fortrudt',
        'fortryder',
        'gestus',
        'meditation',
        'meditere',
        'synd',
        'synd for',
        'tigger',
        'tilgiv',
        'tilgive',
        'undskyld'
    ],
    '🧏{{skin_tone}}‍♂️': [
        'Død Mand',
        ':deaf_man:',
        ':deaf:',
        ':man:',
        'døv',
        'mand'
    ],
    '🧏{{skin_tone}}‍♀️': [
        'Døv kvinde',
        ':deaf_woman:',
        ':deaf:',
        ':woman:',
        'døv',
        'kvinde'
    ],
    '🧏{{skin_tone}}': [
        'Død Person',
        ':deaf_person:',
        ':deaf:',
        ':person:',
        'døv',
        'døv person',
        'handicap',
        'høre',
        'øre',
        'tilgængelighed'
    ],
    '🙋{{skin_tone}}‍♂️': [
        'Mand med løftet hånd',
        ':man_raising_hand:',
        'Happy Man Raising One Hand',
        ':raising_hand:',
        ':man:',
        'gestus',
        'hej',
        'hilsen',
        'løftet hånd',
        'mand',
        'person'
    ],
    '🙋{{skin_tone}}‍♀️': [
        'Kvinde Håb',
        ':woman_raising_hand:',
        'Glædelig Kvinde Raising One Hand',
        ':raising_hand:',
        ':woman:',
        'gestus',
        'hej',
        'hilsen',
        'kvinde',
        'kvinde med løftet hånd',
        'løftet hånd'
    ],
    '🙋{{skin_tone}}': [
        'Person med løftet hånd',
        ':person_raising_hand:',
        'Glad Person Raising One Hand',
        ':raising_hand:',
        ':person:',
        'fingeren oppe',
        'hånd',
        'hej',
        'hilsen',
        'i vejret',
        'kvinde',
        'løftet hånd',
        'mand',
        'person',
        'spørgsmål',
        'svare',
        'vælg mig'
    ],
    '💁{{skin_tone}}‍♂️': [
        'Mand Tipper Hånd',
        ':man_tipping_hand:',
        'Information Skrivebordsmand',
        ':tipping_hand:',
        ':man:',
        'flabet',
        'hjælp',
        'information',
        'mand',
        'mand vender håndfladen op'
    ],
    '💁{{skin_tone}}‍♀️': [
        'Kvinde Tipping Hånd',
        ':woman_tipping_hand:',
        'Information Skrivebord Kvinde',
        ':tipping_hand:',
        ':woman:',
        'flabet',
        'håndflade',
        'hjælp',
        'information',
        'kvinde',
        'kvinde vender håndfladen op'
    ],
    '💁{{skin_tone}}': [
        'Person Drikkepenge Hånd',
        ':person_tipping_hand:',
        'Information Skrivebordsperson',
        ':tipping_hand:',
        ':person:',
        'fræk',
        'hjælp',
        'info',
        'information',
        'kaster håret tilbage',
        'kaster med håret',
        'ligeglad',
        'oplysninger',
        'person vender håndfladen op',
        'sarkasme',
        'sarkastisk',
        'seriøst',
        'sladder',
        'sladre'
    ],
    '🙆{{skin_tone}}‍♂️': [
        'Mand signalerer ok',
        ':man_gesturing_ok:',
        ':gesturing_ok:',
        ':man:',
        'gestus',
        'i orden',
        'mand',
        'mand er ok',
        'ok',
        'okay',
        'person signalerer ok',
        'signalerer ok'
    ],
    '🙆{{skin_tone}}‍♀️': [
        'Kvinde Gesturing OK',
        ':woman_gesturing_ok:',
        ':gesturing_ok:',
        ':woman:',
        'alt i orden',
        'gestus',
        'i orden',
        'kvinde',
        'kvinde signalerer ok',
        'ok',
        'okay',
        'person signalerer',
        'signalerer ok',
        'tilladt'
    ],
    '🙆{{skin_tone}}': [
        'Person Bevæger Ok',
        ':person_gesturing_ok:',
        ':gesturing_ok:',
        ':person:',
        'allright',
        'ansigt',
        'bevægelse',
        'gestus',
        'hånd',
        'ok',
        'okay',
        'øvelse',
        'person er ok',
        'person signalerer ok',
        'signalerer ok',
        'træning'
    ],
    '🙅{{skin_tone}}‍♂️': [
        'Mand Bevægelse Nr.',
        ':man_gesturing_no:',
        ':gesturing_no:',
        ':man:',
        'forbudt',
        'gestus',
        'ikke i orden',
        'mand',
        'mand signalerer nej',
        'nej'
    ],
    '🙅{{skin_tone}}‍♀️': [
        'Kvinde Bevægelse Nr.',
        ':woman_gesturing_no:',
        ':gesturing_no:',
        ':woman:',
        'forbudt',
        'gestus',
        'ikke i orden',
        'kvinde',
        'kvinde signalerer nej',
        'nej'
    ],
    '🙅{{skin_tone}}': [
        'Person Bevægelsesnr.',
        ':person_gesturing_no:',
        ':gesturing_no:',
        ':person:',
        'aldrig i livet',
        'bevægelse',
        'ekskludere',
        'forbudt',
        'forbyde',
        'hånd',
        'nej',
        'niks',
        'signalerer nej',
        'udelukke'
    ],
    '🙎{{skin_tone}}‍♂️': [
        'Mand Udflugt',
        ':man_pouting:',
        ':pouting:',
        ':man:',
        'mand',
        'sur',
        'surmule',
        'surmulende mand',
        'utilfreds'
    ],
    '🙎{{skin_tone}}‍♀️': [
        'Surmulende kvinde',
        ':woman_pouting:',
        ':pouting:',
        ':woman:',
        'kvinde',
        'sur',
        'surmule',
        'utilfreds'
    ],
    '🙎{{skin_tone}}': [
        'Person Udflugt',
        ':person_pouting:',
        ':pouting:',
        ':person:',
        'gestus',
        'grimasse',
        'klynke',
        'nedtrykt',
        'oprørt',
        'rynke panden',
        'skuffet',
        'skule',
        'surmule',
        'surmulende person'
    ],
    '🙍{{skin_tone}}‍♂️': [
        'Utilfreds mand',
        ':man_frowining:',
        ':frowining:',
        ':man:',
        'alvorlig',
        'mand',
        'mand med alvorlig mine',
        'panderynken',
        'utilfreds'
    ],
    '🙍{{skin_tone}}‍♀️': [
        'Kvinde Frowning',
        ':woman_frowining:',
        ':frowining:',
        ':woman:',
        'kvinde',
        'kvinde med alvorlig mine',
        'panderynken',
        'utilfreds'
    ],
    '🙍{{skin_tone}}': [
        'Utilfreds person',
        ':person_frowining:',
        ':frowining:',
        ':person:',
        'alvorlig',
        'frustreret',
        'gestus',
        'irriteret',
        'mut',
        'oprørt',
        'pande',
        'rynke',
        'skuffet',
        'udtryk',
        'utilfreds'
    ],
    '🧟‍♂️': [
        'Mandlig zombie',
        ':man_zombie:',
        ':zombie:',
        ':man:',
        'levende død',
        'mand'
    ],
    '🧟‍♀️': [
        'Kvindelig zombie',
        ':woman_zombie:',
        ':zombie:',
        ':woman:',
        'kvinde',
        'levende død'
    ],
    '🧟': [
        'Zombie',
        ':person_zombie:',
        ':zombie:',
        ':person:',
        'apokalypsen',
        'farlig',
        'gys',
        'halloween',
        'horror',
        'levende død',
        'udød',
        'uhyggelig',
        'walking dead'
    ],
    '🚶{{skin_tone}}‍♂️': [
        'Mand Går',
        ':man_walking:',
        ':walking:',
        ':man:',
        'fodgænger',
        'gå',
        'gang',
        'gåtur',
        'hike',
        'mand',
        'vandre',
        'vandretur',
        'vandring'
    ],
    '🚶{{skin_tone}}‍♀️': [
        'Kvinde Gå',
        ':woman_walking:',
        ':walking:',
        ':woman:',
        'fodgænger',
        'gå',
        'gang',
        'gåtur',
        'hike',
        'kvinde',
        'kvinde går',
        'vandre',
        'vandretur',
        'vandring'
    ],
    '🚶{{skin_tone}}': [
        'Person, Gåture',
        ':person_walking:',
        ':walking:',
        ':person:',
        'fodgænger',
        'gå',
        'gående',
        'gående person',
        'gang',
        'gåtur',
        'hike',
        'skridt',
        'slente',
        'tempo',
        'vandre',
        'vandring'
    ],
    '🚶{{skin_tone}}‍♂️‍➡️': [
        'Mand går: mod højre',
        ':man_walking_facing_right:',
        ':walking:',
        ':man:',
        'fodgænger',
        'gå',
        'gang',
        'gåtur',
        'hike',
        'højre',
        'mand',
        'mand går',
        'mod',
        'vandre',
        'vandretur',
        'vandring'
    ],
    '🚶{{skin_tone}}‍♀️‍➡️': [
        'Kvinde går: mod højre',
        ':woman_walking_facing_right:',
        ':walking:',
        ':woman',
        'fodgænger',
        'gå',
        'gang',
        'gåtur',
        'hike',
        'højre',
        'kvinde',
        'kvinde går',
        'mod',
        'vandre',
        'vandretur',
        'vandring'
    ],
    '🚶{{skin_tone}}‍➡️': [
        'Fodgænger: mod højre',
        ':person_walking_facing_right:',
        ':walking:',
        ':person:',
        'fodgænger',
        'gå',
        'gående',
        'gående person',
        'gang',
        'gåtur',
        'hike',
        'højre',
        'mod',
        'skridt',
        'slente',
        'tempo',
        'vandre',
        'vandring'
    ],
    '🧍{{skin_tone}}‍♂️': [
        'Mand Stående',
        ':man_standing:',
        ':standing:',
        ':man:',
        'mand',
        'stående',
        'står'
    ],
    '🧍{{skin_tone}}‍♀️': [
        'Kvinde Stående',
        ':woman_standing:',
        ':standing:',
        ':woman:',
        'kvinde',
        'stående',
        'står'
    ],
    '🧍{{skin_tone}}': [
        'Person Stående',
        ':person_standing:',
        ':standing:',
        ':person:',
        'person',
        'stå',
        'stående',
        'står'
    ],
    '🧎{{skin_tone}}‍♂️': [
        'Mand Kneeling',
        ':man_kneeling:',
        ':kneeling:',
        ':man:',
        'knælende mand',
        'mand'
    ],
    '🧎{{skin_tone}}‍♀️': [
        'Kvinde Kneeling',
        ':woman_kneeling:',
        ':kneeling:',
        ':woman:',
        'knælende kvinde',
        'kvinde'
    ],
    '🧎{{skin_tone}}': [
        'Knælende person',
        ':person_kneeling:',
        ':kneeling:',
        ':person:',
        'knælende',
        'på knæ'
    ],
    '🧎{{skin_tone}}‍♂️‍➡️': [
        'Knælende mand: mod højre',
        ':man_kneeling_facing_right:',
        ':kneeling:',
        ':man:',
        'højre',
        'knælende mand',
        'mand',
        'mod'
    ],
    '🧎{{skin_tone}}‍♀️‍➡️': [
        'Knælende kvinde: mod højre',
        ':woman_kneeling_facing_right:',
        ':kneeling:',
        ':woman:',
        'højre',
        'knælende kvinde',
        'kvinde',
        'mod'
    ],
    '🧎{{skin_tone}}‍➡️': [
        'Knælende person: mod højre',
        ':person_kneeling_facing_right:',
        ':kneeling:',
        ':person:',
        'højre',
        'knælende',
        'knælende person',
        'mod',
        'på knæ'
    ],
    '👨{{skin_tone}}‍🦯': [
        'Mand med Hvid sukkerrør',
        ':man_with_white_cane:',
        ':white_cane:',
        ':man:',
        'blind',
        'blindestok',
        'handicap',
        'mand',
        'mand med blindestok',
        'synshandicap',
        'tilgængelighed'
    ],
    '👩{{skin_tone}}‍🦯': [
        'Kvinde med hvid sukkerrør',
        ':woman_with_white_cane:',
        ':white_cane:',
        ':woman:',
        'blind',
        'blindestok',
        'handicap',
        'kvinde',
        'kvinde med blindestok',
        'synshandicap',
        'tilgængelighed'
    ],
    '🧑{{skin_tone}}‍🦯': [
        'Person med hvid sukkerrør',
        ':person_with_white_cane:',
        ':white_cane:',
        ':person:',
        'adgangsforhold',
        'blind',
        'handicap',
        'person med blindestok',
        'synshandicap'
    ],
    '👨{{skin_tone}}‍🦯‍➡️': [
        'Mand med blindestok: mod højre',
        ':man_with_white_cane_facing_right:',
        ':white_cane:',
        ':man:',
        'blind',
        'blindestok',
        'handicap',
        'højre',
        'mand',
        'mand med blindestok',
        'mod',
        'synshandicap',
        'tilgængelighed'
    ],
    '👩{{skin_tone}}‍🦯‍➡️': [
        'Kvinde med blindestok: mod højre',
        ':woman_with_white_cane_facing_right:',
        ':white_cane:',
        ':woman:',
        'blind',
        'blindestok',
        'handicap',
        'højre',
        'kvinde',
        'kvinde med blindestok',
        'mod',
        'synshandicap',
        'tilgængelighed'
    ],
    '🧑{{skin_tone}}‍🦯‍➡️': [
        'Person med blindestok: mod højre',
        ':person_with_white_cane_facing_right:',
        ':white_cane:',
        ':person:',
        'adgangsforhold',
        'blind',
        'handicap',
        'højre',
        'mod',
        'person med blindestok',
        'synshandicap'
    ],
    '👨{{skin_tone}}‍🦼': [
        'Mand i motoriseret kørestol',
        ':man_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':man:',
        'adgangsforhold',
        'handicap',
        'handikap',
        'kørestol',
        'mand',
        'mand i elektrisk kørestol',
        'mand i elkørestol',
        'rullestol',
        'tilgængelighed'
    ],
    '👩{{skin_tone}}‍🦼': [
        'Kvinde i motoriseret kørestol',
        ':woman_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':woman:',
        'adgangsforhold',
        'handicap',
        'handikap',
        'kørestol',
        'kvinde',
        'kvinde i elektrisk kørestol',
        'kvinde i elkørestol',
        'rullestol',
        'tilgængelighed'
    ],
    '🧑{{skin_tone}}‍🦼': [
        'Person i motoriseret kørestol',
        ':person_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':person:',
        'adgang',
        'adgangsforhold',
        'handicap',
        'kørestol',
        'person i elkørestol'
    ],
    '👨{{skin_tone}}‍🦼‍➡️': [
        'Mand i elektrisk kørestol: mod højre',
        ':man_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':man:',
        'adgangsforhold',
        'handicap',
        'handikap',
        'højre',
        'kørestol',
        'mand',
        'mand i elektrisk kørestol',
        'mand i elkørestol',
        'mod',
        'rullestol',
        'tilgængelighed'
    ],
    '👩{{skin_tone}}‍🦼‍➡️': [
        'Kvinde i elektrisk kørestol: mod højre',
        ':woman_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':woman:',
        'adgangsforhold',
        'handicap',
        'handikap',
        'højre',
        'kørestol',
        'kvinde',
        'kvinde i elektrisk kørestol',
        'kvinde i elkørestol',
        'mod',
        'rullestol',
        'tilgængelighed'
    ],
    '🧑{{skin_tone}}‍🦼‍➡️': [
        'Person i elkørestol: mod højre',
        ':person_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':person:',
        'adgang',
        'adgangsforhold',
        'handicap',
        'højre',
        'kørestol',
        'mod',
        'person i elkørestol'
    ],
    '👨{{skin_tone}}‍🦽': [
        'Mand i manuel kørestol',
        ':man_manual_wheelchair:',
        ':manual_wheelchair:',
        ':man:',
        'adgangsforhold',
        'handicap',
        'handikap',
        'kørestol',
        'mand',
        'rullestol',
        'tilgængelighed'
    ],
    '👩{{skin_tone}}‍🦽': [
        'Kvinde i manuel kørestol',
        ':woman_manual_wheelchair:',
        ':manual_wheelchair:',
        ':woman:',
        'adgangsforhold',
        'handicap',
        'handikap',
        'kørestol',
        'kvinde',
        'rullestol',
        'tilgængelighed'
    ],
    '🧑{{skin_tone}}‍🦽': [
        'Person i manuel kørestol',
        ':person_manual_wheelchair:',
        ':manual_wheelchair:',
        ':person:',
        'adgang',
        'adgangsforhold',
        'handicap',
        'kørestol'
    ],
    '👨{{skin_tone}}‍🦽‍➡️': [
        'Mand i manuel kørestol: mod højre',
        ':man_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':man:',
        'adgangsforhold',
        'handicap',
        'handikap',
        'højre',
        'kørestol',
        'mand',
        'mand i manuel kørestol',
        'mod',
        'rullestol',
        'tilgængelighed'
    ],
    '👩{{skin_tone}}‍🦽‍➡️': [
        'Kvinde i manuel kørestol: mod højre',
        ':woman_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':woman:',
        'adgangsforhold',
        'handicap',
        'handikap',
        'højre',
        'kørestol',
        'kvinde',
        'kvinde i manuel kørestol',
        'mod',
        'rullestol',
        'tilgængelighed'
    ],
    '🧑{{skin_tone}}‍🦽‍➡️': [
        'Person i manuel kørestol: mod højre',
        ':person_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':person:',
        'adgang',
        'adgangsforhold',
        'handicap',
        'højre',
        'kørestol',
        'mod',
        'person i manuel kørestol'
    ],
    '👯{{skin_tone}}‍♂️': [
        'Mænd med Bunny Ører',
        ':men_with_bunny_hears:',
        ':bunny_ears:',
        ':man:',
        'dans',
        'fest',
        'kaninører',
        'mænd',
        'mænd med kaninører'
    ],
    '👯{{skin_tone}}‍♀️': [
        'Kvinder med Bunny Ears',
        ':women_with_bunny_hears:',
        ':bunny_ears:',
        ':woman:',
        'dans',
        'fest',
        'kaninører',
        'kvinder',
        'kvinder med kaninører'
    ],
    '👯{{skin_tone}}': [
        'Folk med Bunny Ears',
        ':people_with_bunny_hears:',
        ':bunny_ears:',
        ':person:',
        'bff',
        'danser',
        'dobbelt',
        'fest',
        'identisk',
        'kaninører',
        'kvinder',
        'ører',
        'par',
        'soulmate',
        'tvillinger',
        'ven',
        'veninde'
    ],
    '🕴{{skin_tone}}': [
        'Person i Suit Levitating',
        ':person_in_suit_levitating:',
        'Vævende Mand',
        'Rude Dreng',
        'Walt Jabsco',
        'Mand i Business Suit Levitating',
        ':person:',
        'forretning',
        'forretningsmand',
        'jakkesæt',
        'mand',
        'svævende forretningsmand'
    ],
    '🧖{{skin_tone}}‍♂️': [
        'Mand i Steamy Room',
        ':man_in_steamy_room:',
        ':steamy_room:',
        'Mand i Sauna',
        ':man:',
        'dampbad',
        'mand',
        'mand i dampbad',
        'sauna'
    ],
    '🧖{{skin_tone}}‍♀️': [
        'Kvinde i dampet værelse',
        ':woman_in_steamy_room:',
        ':steamy_room:',
        'Kvinde i Sauna',
        ':woman:',
        'dampbad',
        'kvinde',
        'kvinde i dampbad',
        'sauna'
    ],
    '🧖{{skin_tone}}': [
        'Person i Steamy Room',
        ':person_in_steamy_room:',
        ':steamy_room:',
        'Person i Sauna',
        ':person:',
        'afslappende',
        'damp',
        'dampbad',
        'dampende',
        'forkæle',
        'forkælelse',
        'luksuriøst',
        'luksus',
        'person i dampbad',
        'sauna',
        'slapper af',
        'spa'
    ],
    '👫{{skin_tone}}': [
        'Kvinde og mand Holding hænder',
        ':woman_and_man_holding_hands:',
        ':holding_hands:',
        'Heteroseksuel Par',
        'Lige Par',
        'Mand og Kvinde Holding hænder',
        ':woman:',
        'flirt',
        'holde hånd',
        'kærlighed',
        'mand og kvinde hånd i hånd',
        'par',
        'venner'
    ],
    '👬{{skin_tone}}': [
        'Mænd Holding Hænder',
        ':holding_hands:',
        ':men_holding_hands:',
        'Gay-par',
        'To Mænd Holding Hænder',
        ':man:',
        'hånd i hånd',
        'kærlighed',
        'lgbt',
        'mænd',
        'par',
        'stjernetegn',
        'to mænd hånd i hånd',
        'tvillingen',
        'tvillinger'
    ],
    '👭{{skin_tone}}': [
        'Kvinder Holding Hænder',
        ':holding_hands:',
        ':women_holding_hands:',
        'Lesbisk Par',
        'To Kvinder Holding Hænder',
        ':woman:',
        'elsker',
        'kærlighed',
        'lesbisk',
        'lgbt',
        'par',
        'søstre',
        'to kvinder hånd i hånd',
        'veninder'
    ],
    '🧑{{skin_tone}}‍🤝‍🧑{{skin_tone}}': [
        'Folk Holding Hænder',
        ':holding_hands:',
        ':people_holding_hands:',
        'To Personer Holding Hænder',
        'Kønsinklusivt Par',
        'Køn Neutralt Par',
        'Køn Ikke-overensstemmende Par',
        ':person:',
        'hånd',
        'holde',
        'holde i hånd',
        'mennesker, der holder hånd',
        'par',
        'personer',
        'personer hånd i hånd',
        'to personer'
    ],
    '🧑‍🧑‍🧒': [
        'Familie: voksen, voksen, barn',
        ':family_adult_adult_child:',
        'Family: Person, Person, Child',
        'barn',
        'familie',
        'forældre',
        'menneske',
        'voksen',
        'voksne'
    ],
    '👨‍👩‍👦': [
        'Familie med mor, far og søn',
        ':family_with_mother_father_and_son:',
        'Familie: Mand, Kvinde, Dreng',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'mand',
        'menneske',
        'mor',
        'par'
    ],
    '👨‍👩‍👧': [
        'Familie med mor, far og datter',
        ':family_with_mother_father_and_daughter:',
        'Familie: Mand, Kvinde, Pige',
        'barn',
        'familie',
        'far',
        'kvinde',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👨‍👨‍👦': [
        'Familie med to fædre og Søn',
        ':family_with_two_fathers_and_son:',
        'Familie: Mand, Mand, Dreng',
        ':man:',
        'barn',
        'dreng',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par'
    ],
    '👨‍👨‍👧': [
        'Familie med to fædre og Datter',
        ':family_with_two_fathers_and_daughter:',
        'Familie: Mand, Mand, Pige',
        ':man:',
        'barn',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👩‍👩‍👦': [
        'Familie med to mødre og søn',
        ':family_with_two_mothers_and_son:',
        'Familie: Kvinde, Kvinde, Dreng',
        ':woman:',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par'
    ],
    '👩‍👩‍👧': [
        'Familie med to mødre og Datter',
        ':family_with_two_mothers_and_daughter:',
        'Familie: Kvinde, Kvinde, Pige',
        ':woman:',
        'barn',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '🧑‍🧑‍🧒‍🧒': [
        'Familie: voksen, voksen, barn, barn',
        ':family_adult_adult_child_child:',
        'Family: Person, Person, Child, Child',
        'barn',
        'børn',
        'familie',
        'forældre',
        'menneske',
        'to',
        'voksen',
        'voksne'
    ],
    '👨‍👩‍👧‍👦': [
        'Familie med mor, Fader, Søn og Datter',
        ':family_with_mother_father_son_and_daughter:',
        'Familie: Mand, Kvinde, Pige, Dreng',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👨‍👩‍👦‍👦': [
        'Familie med mor, far og to sønner',
        ':family_with_mother_father_and_two_sons:',
        'Familie: Mand, Kvinde, Dreng, Dreng',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'mand',
        'menneske',
        'mor',
        'par'
    ],
    '👨‍👩‍👧‍👧': [
        'Familie med mor, far og to døtre',
        ':family_with_mother_father_and_two_daughters:',
        'Familie: Mand, Kvinde, Pige, Pige',
        'barn',
        'familie',
        'far',
        'kvinde',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👨‍👨‍👧‍👦': [
        'Familie med to fædre, Søn og Datter',
        ':family_with_two_fathers_son_and_daughter:',
        'Familie: Mand, Mand, Girl, Dreng',
        ':man:',
        'barn',
        'dreng',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👨‍👨‍👦‍👦': [
        'Familie med to Fædre og to Sønner',
        ':family_with_two_fathers_and_two_sons:',
        'Familie: Mand, Mand, Dreng, Dreng',
        ':man:',
        'barn',
        'dreng',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par'
    ],
    '👨‍👨‍👧‍👧': [
        'Familie med to fædre og to døtre',
        ':family_with_two_fathers_and_two_daughters:',
        'Familie: Mand, Mand, Pige, Pige',
        ':man:',
        'barn',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👩‍👩‍👧‍👦': [
        'Familie med to mødre, Søn og Datter',
        ':family_with_two_mothers_son_and_daughter:',
        'Familie: Kvinde, Kvinde, Pige, Dreng',
        ':woman:',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👩‍👩‍👦‍👦': [
        'Familie med to mødre og to sønner',
        ':family_with_two_mothers_and_two_sons:',
        'Familie: Kvinde, Kvinde, Dreng, Dreng',
        ':woman:',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par'
    ],
    '👩‍👩‍👧‍👧': [
        'Familie med to mødre og to døtre',
        ':family_with_two_mothers_and_two_daughters:',
        'Familie: Kvinde, Kvinde, Pige, Pige',
        ':woman:',
        'barn',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '🧑‍🧒': [
        'Familie: voksen, barn',
        ':family_adult_child:',
        'Family: Person, Child',
        'barn',
        'familie',
        'forælder',
        'menneske',
        'voksen'
    ],
    '👨‍👦': [
        'Familie med Fader og Søn',
        ':family_with_father_and_son:',
        'Familie: Mand, Dreng',
        ':man:',
        'barn',
        'dreng',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par'
    ],
    '👨‍👧': [
        'Familie med Fader og Datter',
        ':family_with_father_and_daughter:',
        'Familie: Mand, Pige',
        ':man:',
        'barn',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👩‍👧': [
        'Familie med mor og Datter',
        ':family_with_mother_and_daughter:',
        'Familie: Kvinde, Pige',
        ':woman:',
        'barn',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👨‍👧‍👧': [
        'Familie med Fader og to Datters',
        ':family_with_father_and_two_daughters:',
        'Familie: Mand, Pige, Pige',
        ':man:',
        'barn',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '🧑‍🧒‍🧒': [
        'Familie: voksen, barn, barn',
        ':family_adult_child_child:',
        'Family: Person, Child, Child',
        'barn',
        'børn',
        'familie',
        'forælder',
        'menneske',
        'voksen'
    ],
    '👨‍👦‍👦': [
        'Familie med Fader og to sønner',
        ':family_with_father_and_two_sons:',
        'Familie: Mand, Dreng, Dreng',
        ':man:',
        'barn',
        'dreng',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par'
    ],
    '👨‍👧‍👦': [
        'Familie med Fader, Søn og Datter',
        ':family_with_father_son_and_daughter:',
        'Familie: Mand, Pige, Dreng',
        ':man:',
        'barn',
        'dreng',
        'familie',
        'far',
        'mand',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👩‍👦': [
        'Familie med mor og søn',
        ':family_with_mother_and_son:',
        'Familie: Kvinde, Dreng',
        ':woman:',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par'
    ],
    '👩‍👦‍👦': [
        'Familie med mor og to sønner',
        ':family_with_mother_and_two_sons:',
        'Familie: Kvinde, Dreng, Dreng',
        ':woman:',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par'
    ],
    '👩‍👧‍👦': [
        'Familie med mor, søn og datter',
        ':family_with_mother_son_and_daughter:',
        'Familie: Kvinde, Pige, Dreng',
        ':woman:',
        'barn',
        'dreng',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👩‍👧‍👧': [
        'Familie med Moder og to Dattere',
        ':family_with_mother_and_two_daughters:',
        'Familie: Kvinde, Pige, Pige',
        ':woman:',
        'barn',
        'familie',
        'far',
        'kvinde',
        'menneske',
        'mor',
        'par',
        'pige'
    ],
    '👪': [
        'Familie',
        ':family:',
        'Families',
        'child',
        'barn',
        'far',
        'menneske',
        'mor',
        'par'
    ],
    '💑{{skin_tone}}': [
        'Par Med Hjerte',
        ':couple_with_heart:',
        'Par I Kærlighed',
        'Kærlig Par',
        'Køn Neutralt Par',
        ':person:',
        'kærlighed',
        'romantik'
    ],
    '👩{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        'Mand og kvinde med hjerte',
        ':man_and_woman_with_heart:',
        'Par I Kærlighed',
        'Kærlig Par',
        'Par Med Hjerte',
        'kærlighed',
        'kvinde',
        'mand',
        'romantik'
    ],
    '👨{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        'To Mænd Med Hjerte',
        ':two_men_with_heart:',
        'Par med hjerte: Mand, Mand',
        ':man:',
        'kærlighed',
        'mand',
        'par med hjerte',
        'romantik'
    ],
    '👩{{skin_tone}}‍❤️‍👩{{skin_tone}}': [
        'To Kvinder Med Hjerte',
        ':two_women_with_heart:',
        'Par med hjerte: Kvinde, Kvinde',
        ':woman:',
        'kærlighed',
        'kvinde',
        'par med hjerte',
        'romantik'
    ],
    '💏{{skin_tone}}': [
        'Par Kissing',
        ':couple_kissing:',
        'Kys',
        'Køn Neutral Couple Kissing',
        ':person:',
        'årsdag',
        'kærlighed',
        'par med hjerte',
        'romantik'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        'Mand og kvinde kysse',
        ':man_and_woman_kissing:',
        'årsdag',
        'kærlighed',
        'kvinde',
        'kys',
        'mand',
        'par med hjerte',
        'romantik'
    ],
    '👨{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        'To Mænd Kysser',
        ':two_men_kissing:',
        'Mand og mand kysse',
        ':man:',
        'årsdag',
        'kærlighed',
        'kys',
        'mand',
        'par med hjerte',
        'romantik'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👩{{skin_tone}}': [
        'To Kvinder Kysser',
        ':two_women_kissing:',
        'Kvinde og kvinde kysse',
        ':woman:',
        'årsdag',
        'kærlighed',
        'kvinde',
        'kys',
        'par med hjerte',
        'romantik'
    ],
    '💆{{skin_tone}}‍♂️': [
        'Mand Henter Hovedmassage',
        ':man_getting_head_massage:',
        ':getting_head_massage:',
        ':man:',
        'ansigt',
        'mand',
        'mand får ansigtsmassage',
        'massage'
    ],
    '💆{{skin_tone}}‍♀️': [
        'Kvinde Getting Head Massage',
        ':woman_getting_head_massage:',
        ':getting_head_massage:',
        ':woman:',
        'ansigt',
        'kvinde',
        'kvinde får ansigtsmassage',
        'massage'
    ],
    '💆{{skin_tone}}': [
        'Ansigtsmassage',
        ':person_getting_head_massage:',
        ':getting_head_massage:',
        ':person:',
        'afslapning',
        'afslappende',
        'ansigt',
        'behandling',
        'hovedpine',
        'lindre',
        'massage',
        'person får massage',
        'salon',
        'slapper af',
        'spa',
        'spændinger',
        'terapi',
        'wellness'
    ],
    '💇{{skin_tone}}‍♂️': [
        'Mand Henter Haircut',
        ':man_getting_haircut:',
        ':getting_haircut:',
        ':man:',
        'frisør',
        'frisure',
        'hår',
        'klipning',
        'klippe',
        'mand',
        'mand bliver klippet'
    ],
    '💇{{skin_tone}}‍♀️': [
        'Kvinde Getting Haircut',
        ':woman_getting_haircut:',
        ':getting_haircut:',
        ':woman:',
        'frisør',
        'hår',
        'klipning',
        'klippe',
        'kvinde',
        'kvinde bliver klippet'
    ],
    '💇{{skin_tone}}': [
        'Person Henter Haircut',
        ':person_getting_haircut:',
        ':getting_haircut:',
        ':person:',
        'bliver klippet',
        'frisør',
        'frisure',
        'hår',
        'hårklipning',
        'klipning',
        'klippe hår',
        'kosmetik',
        'person bliver klippet',
        'saks',
        'salon',
        'skønhed'
    ],
    '🛌{{skin_tone}}': [
        'Sovende Overnatning',
        'træt',
        ':sleeping_accommodation:',
        'Person, der er i seng',
        'Person Søvn',
        'godnat',
        'hotel',
        'nat',
        'person i seng',
        'seng',
        'sengetid',
        'sove',
        'sover',
        'søvn',
        'zz',
        'zzz',
        'zzzz'
    ],
    '🛀{{skin_tone}}': [
        'Person Under Bad',
        'badning',
        ':bath:',
        ':person_taking_bath:',
        'Varmt Bad',
        'Den person, der tager et bad',
        'Bad',
        'Brusebad',
        'Sæbe',
        'Tidy',
        'Clean',
        'Scrub',
        'badekar',
        'karbad'
    ],
    '🧌': [
        'Trold',
        ':troll:',
        'eventyr',
        'fantasy',
        'monster',
        'provokation',
        'provokere',
        'troll',
        'troller',
        'trolling'
    ],
    '👺': [
        'Ånd',
        ':goblin:',
        'Lang Næseansigt',
        'Rød Maske',
        'Tengu',
        'Japansk Goblin',
        'ansigt',
        'maske',
        'monster',
        'vred'
    ]
};
/*animals*/
emojis_language[lang][4] = {
    '😺': [
        'Grinning Kat',
        ':happy_cat:',
        ':smiling_cat:',
        '::):',
        'Glad Kat',
        'Smilende Kat',
        'Glad Kat Ansigt',
        'Smilende kat ansigt med Open Mouth',
        'dyr'
    ],
    '😸': [
        'Grinning kat med Smiling Øjne',
        ':grinning_cat:',
        '::D:',
        'Grinning Kat',
        'Glad Kat',
        'Skynning Kat Ansigt',
        'dyr',
        'grinende kat',
        'kat'
    ],
    '😹': [
        'Kat med Tears af Glæde',
        ':laughing_cat:',
        '::):',
        'Glade Tårer Kat',
        'Latende Kat',
        'græder af grin',
        'kat',
        'kat med glædestårer'
    ],
    '😻': [
        'Smilende kat med Heart-Eyes',
        ':heart_eyes_cat:',
        ':*.*:',
        'Hjerte Øjne Kat',
        'Kærlig Kat',
        'Smilende kat ansigt med hjerteformet øjne',
        'glad kat med hjerteøjne',
        'kat smiler'
    ],
    '😼': [
        'Kat med Wry Smile',
        ':cat_with_wry_smile:',
        'Smirkende Kat',
        'Smirkende Kat Ansigt',
        'Kat ansigt med Wry Smile',
        'dyr',
        'ironisk kat',
        'kat med ironisk smil'
    ],
    '😽': [
        'Kysse Kat',
        ':kissing_cat:',
        '::*:',
        'Kys Kat Ansigt',
        'Kysse kat ansigt med lukkede øjne',
        'dyr',
        'kat',
        'kyssende kat',
        'kysser'
    ],
    '🙀': [
        'Weary Kat',
        ':weary_cat:',
        '::O:',
        'Scared Kat',
        'Screaming Kat',
        'Kat ansigt Screaming i frygt',
        'Weary Kat Ansigt',
        'chokeret kat',
        'dyr',
        'kat',
        'overrasket kat'
    ],
    '😿': [
        'Græder Kat',
        ':crying_cat:',
        '::(:',
        'Trist Kat',
        'Græder Kat Ansigt',
        'grædende kat',
        'kat græder'
    ],
    '😾': [
        'Kassér Kat',
        ':pouting_cat:',
        'Grumpy Cat',
        'Kattens Kat Ansigt',
        'dyr',
        'kattehoved',
        'sur kat',
        'surmulende kat'
    ],
    '🙈': [
        'See-No-Evil Abe',
        'Abe',
        ':see-no-evil_mokey:',
        ':see_no_evil_mokey:',
        ':monkey:',
        'Mizaru',
        'Abe Dækker Øjne',
        'dyr',
        'glemt',
        'hemmelighed',
        'ikke se',
        'pinlig',
        'skjule',
        'tre vise aber'
    ],
    '🙉': [
        'Ikke høre',
        'Abe',
        ':hear-no-evil_monkey:',
        ':hear_no_evil_monkey:',
        ':monkey:',
        'Kikazaru',
        'Abe Dækker Ører',
        'dyr',
        'hemmelighed',
        'lytter ikke',
        'tre vise aber'
    ],
    '🙊': [
        'Ikke tale',
        'Abe',
        ':speak-no-evil_monkey:',
        ':speak_no_evil_monkey:',
        ':monkey:',
        'Iwazaru',
        'Abe Dækker Mundhed',
        'Ingen Tale',
        'dyr',
        'hemmelighed',
        'tre vise aber'
    ],
    '🐵': [
        'Abe Ansigt',
        ':monkey_face:',
        'Abe',
        'Abe Hoved',
        'abehoved',
        'dyr',
        'hoved'
    ],
    '🐒': [
        'Abe',
        ':monkey:',
        'Cheeky Monkey',
        'banan',
        'dyr'
    ],
    '🦍': [
        'Gorilla',
        ':gorilla:',
        'abe',
        'dyr',
        'hoved'
    ],
    '🐶': [
        'Hund Ansigt',
        ':dog_face:',
        'Hund',
        'Hvalp',
        'dyr',
        'hoved',
        'hundehoved',
        'kæledyr'
    ],
    '🐕': [
        'Hund',
        ':dog:',
        'Doggo',
        'Akita Inu',
        'dyr',
        'kæledyr'
    ],
    '🦮': [
        'Se Øjenhund',
        ':seeing_eye_dog:',
        'Guide Hund',
        'blind',
        'dyr',
        'førerhund',
        'handikap',
        'hund',
        'tilgængelighed'
    ],
    '🐕‍🦺': [
        'Service Hund',
        ':service_dog:',
        'dyr',
        'førerhund',
        'hjælp',
        'hund',
        'servicehund',
        'tilgængelighed'
    ],
    '🐩': [
        'Pudle',
        ':poodle:',
        'Hund',
        'Miniaturepudle',
        'Standard Pudle',
        'Legetøjspudle',
        'dyr',
        'puddel',
        'puddelhund'
    ],
    '🐺': [
        'Ulv',
        ':wolf:',
        'Ulv Ansigt',
        ':gray:',
        ':grey:',
        'dyr',
        'ulvehoved'
    ],
    '🦊': [
        'Ræv',
        ':fox:',
        'Ræv Ansigt',
        ':orange:',
        'dyr',
        'rævehoved'
    ],
    '🦝': [
        'Rakao',
        ':raccoon:',
        'nysgerrig',
        'snu',
        'vaskebjørn'
    ],
    '🐱': [
        'Kat Ansigt',
        ':cat_face:',
        ':3',
        'Killing',
        'Kitty',
        'dyr',
        'hoved',
        'kat',
        'kattehoved'
    ],
    '🐈': [
        'Kat',
        ':cat:',
        'Indenlandsk Kat',
        'Feline',
        'Housecat',
        'dyr',
        'kæledyr',
        'killing'
    ],
    '🐈‍⬛': [
        'Sort Kat',
        ':black_cat:',
        ':black:',
        'dyr',
        'fastelavn',
        'kat',
        'miav',
        'mis',
        'sort',
        'sort uheld',
        'uheldig',
        'ulykke'
    ],
    '🦁': [
        'Løve',
        ':lion:',
        'Løve Ansigt',
        'hoved',
        'løvehoved',
        'løven',
        'stjernetegn'
    ],
    '🐯': [
        'Tiger Ansigt',
        ':tiger_face:',
        'Sød Tiger',
        'dyr',
        'hoved',
        'tiger',
        'tigerhoved'
    ],
    '🐅': [
        'Tiger',
        ':tiger:',
        'Bengal Tiger',
        'dyr'
    ],
    '🐆': [
        'Leopard',
        ':leopard:',
        'Afrikansk Leopard',
        'Jaguar',
        'dyr'
    ],
    '🐴': [
        'Heste Ansigt',
        ':horse_face:',
        'Heste Hoved',
        'dyr',
        'hest',
        'hestehoved'
    ],
    '🐎': [
        'Heste',
        ':horse:',
        'Galopende Hest',
        'Racehest',
        'dyr',
        'hest',
        'hestevæddeløb',
        'væddeløbshest'
    ],
    '🦄': [
        'Enhjørning',
        ':unicorn:',
        'Enhjørning Ansigt',
        'dyr',
        'enhjørningehoved',
        'hoved',
        'magi'
    ],
    '🦓': [
        'Zebra',
        ':zebra:',
        'Zebra Ansigt',
        ':white:',
        ':black:',
        'dyr',
        'striber'
    ],
    '🦌': [
        'Hjorte',
        ':deer:',
        'Fejl',
        'Rensdyr',
        'Stag',
        'dådyr',
        'gevir',
        'hjort',
        'rådyr'
    ],
    '🐮': [
        'Ko Ansigt',
        ':cow_face:',
        'Ko',
        'Glad Ko',
        'dyr',
        'hoved',
        'kohoved'
    ],
    '🐂': [
        'Okse',
        ':ox:',
        'Tyr',
        'Bullock',
        'Oxen',
        'Styr',
        'dyr'
    ],
    '🐃': [
        'Vand Buffalo',
        ':water_buffalo:',
        'Buffalo',
        'Indenlandsk Vandbuffalo',
        'bøffel',
        'dyr',
        'vandbøffel'
    ],
    '🐄': [
        'Ko',
        ':cow:',
        'Mejeriko',
        'dyr'
    ],
    '🐷': [
        'Pig Ansigt',
        ':pig_fase:',
        'Svin',
        'Pig Hoved',
        ':pink:',
        'bacon',
        'dyr',
        'gris',
        'grisehoved',
        'hoved'
    ],
    '🐖': [
        'Svin',
        ':pig:',
        'Tåge',
        'Sow',
        ':pink:',
        'dyr',
        'gris'
    ],
    '🐗': [
        'Vild',
        ':boar:',
        'Warthog',
        'Vildsvin',
        'Vildtlevende Svin',
        'dyr'
    ],
    '🐽': [
        'Grisetryne',
        ':pig_nose:',
        'dyr',
        'gris',
        'hoved',
        'tryne'
    ],
    '🐏': [
        'Vædder',
        ':ram:',
        'Får',
        'dyr',
        'stjernetegn',
        'vædderen'
    ],
    '🐑': [
        'Får',
        ':ewe:',
        'Lamb',
        'dyr',
        'mæh',
        'uld'
    ],
    '🐐': [
        'Geder',
        ':goat:',
        'dyr',
        'ged'
    ],
    '🐪': [
        'Kamel',
        ':camel:',
        'Arabisk Kamel',
        'Dromedary Kamel',
        'En-Bump Kamel',
        'dromedar',
        'dyr',
        'pukkel'
    ],
    '🐫': [
        'To-Hump Kamel',
        ':two-hump_camel:',
        ':two_hump_camel:',
        'Asiatisk Kamel',
        'Bactriansk Kamel',
        'dyr',
        'kamel',
        'to pukler'
    ],
    '🦙': [
        'Lama',
        ':llama:',
        'Alpaca',
        'alpaka',
        'dyr',
        'guanako',
        'uld',
        'vikunja'
    ],
    '🦒': [
        'Giraf',
        ':giraffe:',
        'Giraffe Face',
        'dyr',
        'pletter'
    ],
    '🐘': [
        'Elefant',
        ':elephant:',
        'dyr'
    ],
    '🦏': [
        'Næsehorn',
        ':rhinoceros:',
        'Rhino',
        'dyr',
        'horn'
    ],
    '🦛': [
        'Flodhest',
        ':hippopotamus:',
        'Hippo',
        'dyr'
    ],
    '🐭': [
        'Mus Ansigt',
        ':mouse_face:',
        'Mus',
        'dyr',
        'hoved',
        'musehoved'
    ],
    '🐁': [
        'Mus',
        ':mouse:',
        'Dormus',
        'Gnavere',
        'Mis',
        'dyr'
    ],
    '🐀': [
        'Rotte',
        ':rat:',
        'Gnavere',
        'dyr'
    ],
    '🐹': [
        'Hamsterhoved',
        ':hamster:',
        'Hamster Ansigt',
        'hamster',
        'kæledyr'
    ],
    '🐰': [
        'Kanin Ansigt',
        ':rabbit_face:',
        'Påske Kanin',
        'dyr',
        'hoved',
        'kanin',
        'kaninhoved'
    ],
    '🐇': [
        'Kanin',
        'Bunny',
        ':rabbit:',
        'Kanin Kanin',
        'dyr'
    ],
    '🐿️': [
        'Jordegern',
        ':chipmunk:',
        'Egern',
        'dyr'
    ],
    '🦔': [
        'Pindsvin',
        ':hedgehog:',
        'dyr',
        'pigge'
    ],
    '🦇': [
        'Flagermus',
        ':bat:',
        'Batman',
        ':black:',
        'dyr',
        'nat',
        'vampyr'
    ],
    '🐻': [
        'Bjørn',
        ':bear:',
        'Bjørne Ansigt',
        'Bamse Bjørn',
        ':brown:',
        'bamse',
        'bjørnehoved',
        'dyr',
        'honning'
    ],
    '🐨': [
        'Koala',
        ':koala:',
        'Koala Ansigt',
        'australien',
        'dyr',
        'pungdyr'
    ],
    '🐼': [
        'Pandahoved',
        ':panda:',
        'Panda Ansigt',
        'dyr',
        'panda'
    ],
    '🦘': [
        'Kænguru',
        ':kangaroo:',
        'Ro',
        'Australien',
        'dyr',
        'hop',
        'pungdyr'
    ],
    '🦡': [
        'Grævling',
        ':badger:',
        'dyr',
        'honninggrævling',
        'plage'
    ],
    '🦃': [
        'Tyrkiet',
        ':turkey:',
        'Thanksgiving Tyrkiet',
        'Vilde Kalkuner',
        'dyr',
        'fugl',
        'kalkun'
    ],
    '🐔': [
        'Kyllinger',
        ':chicken:',
        'Hen',
        'dyr',
        'høne',
        'kylling'
    ],
    '🐓': [
        'Hagl',
        ':cock:',
        'Rooster',
        'Cockerel',
        'dyr',
        'hane'
    ],
    '🐣': [
        'Nyudklækket kylling',
        ':hatching_chick:',
        'Baby Kylling',
        'Chick Hatching',
        'Egg',
        ':yellow:',
        'dyr',
        'kylling'
    ],
    '🥚': [
        'Æg',
        ':egg:',
        'mad'
    ],
    '🐤': [
        'Kylling',
        ':baby_chick:',
        'Gul Fugl',
        ':yellow:',
        'dyr',
        'kyllingehoved'
    ],
    '🐥': [
        'Kylling forfra',
        ':front_baby_chick:',
        'Baby Chick',
        'Stående Chick',
        ':yellow:',
        'dyr',
        'kylling set forfra'
    ],
    '🐦': [
        'Fugl',
        ':bird:',
        'dyr',
        'ornitologi'
    ],
    '🐧': [
        'Pingvin',
        ':penguin:',
        'antarktis',
        'dyr'
    ],
    '🕊️': [
        'Due',
        ':Dove:',
        'Fred due',
        ':white:',
        'dyr',
        'flyve',
        'fred',
        'fugl'
    ],
    '🦅': [
        'Ørne',
        ':Eagle:',
        'Bald Ørn',
        'dyr',
        'fugl',
        'ørn'
    ],
    '🦆': [
        'Ænder',
        ':Duck:',
        'and',
        'andrik',
        'dyr',
        'fugl',
        'svømmefugl'
    ],
    '🦢': [
        'Svane',
        ':swan:',
        ':white:',
        'dyr',
        'fugl',
        'grim ælling',
        'svaneunge'
    ],
    '🦉': [
        'Ugle',
        ':owl:',
        ':brown:',
        'dyr',
        'fugl',
        'klog',
        'klogskab',
        'vis',
        'visdom'
    ],
    '🦚': [
        'Påfugl',
        ':peacock:',
        'dyr',
        'fugl',
        'påfuglehøne',
        'prangende',
        'stolt'
    ],
    '🦜': [
        'Papegøje',
        ':parrot:',
        'dyr',
        'fugl',
        'pirat',
        'sørøver',
        'tale'
    ],
    '🐸': [
        'Frø',
        ':frog:',
        'Tudse',
        'Frø Ansigt',
        ':green:',
        'frøhoved'
    ],
    '🐊': [
        'Krokodille',
        ':crocodile:',
        'Alligator',
        'Croc',
        ':green:',
        'dyr'
    ],
    '🐢': [
        'skildpadde',
        ':turtle:',
        'Tortoise',
        ':green:',
        'dyr',
        'langsom'
    ],
    '🦎': [
        'Firben',
        ':lizard:',
        'Gecko',
        ':green:',
        'dyr',
        'krybdyr',
        'reptil'
    ],
    '🐍': [
        'Slange',
        ':snake:',
        'Serpent',
        'dyr'
    ],
    '🐲': [
        'Drage Ansigt',
        ':dragon_face:',
        'Drage Hoved',
        'drage',
        'dragehoved',
        'hoved'
    ],
    '🐉': [
        'Drage',
        ':dragon:',
        'eventyr',
        'kinesisk drage'
    ],
    '🦕': [
        'Sauropod',
        ':sauropod:',
        'Brachiosaurus',
        'Brontosaurus',
        'Dinosaur',
        'dinosaurus',
        'diplodocus'
    ],
    '🦖': [
        'T-Rex',
        ':t-rex:',
        ':t_rex:',
        'Tyrannosaurus Rex',
        'dinosaur',
        'dinosaurus'
    ],
    '🐳': [
        'Spouting Hvaler',
        ':spouting_whale:',
        'Sød Hvale',
        'blåhval',
        'dyr',
        'hav',
        'hval',
        'ocean',
        'vandsprøjt'
    ],
    '🐋': [
        'Hvaler',
        ':whale:',
        'dyr',
        'hval'
    ],
    '🐬': [
        'Delfin',
        ':dolphin:',
        'dyr'
    ],
    '🫍': [
        'Spækhugger',
        ':orca:',
        'marine',
        'ocean',
        'whale',
        'hav',
        'hval'
    ],
    '🐟': [
        'Fisk',
        ':fish:',
        'Ferskvand Fisk',
        'dyr'
    ],
    '🐠': [
        'Tropisk Fisk',
        ':tropical_fish:',
        'Fisk',
        'Gulblå Fisk',
        'dyr'
    ],
    '🐡': [
        'Kuglefisk',
        ':blowfish:',
        'Fugu',
        'Lundefisk',
        'dyr',
        'fisk'
    ],
    '🦈': [
        'Haj',
        ':shark:',
        'Stor Hvid Haj',
        'dyr',
        'fisk'
    ],
    '🐙': [
        'Blæksprutte',
        ':octopus:',
        'dyr'
    ],
    '🐚': [
        'Konkylie',
        ':spiral_shell:',
        'Seashell',
        'Skal',
        'dyr',
        'muslingeskal'
    ],
    '🐌': [
        'Snegle',
        ':snail:',
        'Snegl',
        'Have Snegle',
        'dyr',
        'langsom'
    ],
    '🦋': [
        'Sommerfugl',
        ':butterfly:',
        'dyr',
        'insekt',
        'sommer',
        'vinger'
    ],
    '🐛': [
        'Fejl',
        ':bug:',
        'Caterpillar',
        'Insekt',
        'dyr',
        'larve',
        'orm',
        'sommerfuglelarve',
        'tusindben'
    ],
    '🐜': [
        'Myre',
        ':ant:',
        'Fejl',
        'Insekt',
        'dyr'
    ],
    '🐝': [
        'Honningbi',
        ':honeybee:',
        'Bi',
        'Bumblebee',
        ':yellow:',
        ':black:',
        'dyr'
    ],
    '🐞': [
        'Lady Bille',
        ':lady_beetle:',
        'Ladybird',
        'Ladybug',
        'Fejl',
        'dyr',
        'mariehøne'
    ],
    '🦗': [
        'Fårekylling',
        ':cricket:',
        'Græshopper',
        'græshoppe',
        'insekt'
    ],
    '🕷️': [
        'Edderkop',
        ':spider:',
        'dyr',
        'insekt',
        'spindler'
    ],
    '🦂': [
        'Skorpion',
        ':scorpion:',
        'skorpionen',
        'stjernetegn'
    ],
    '🦟': [
        'Myg',
        ':mosquito:',
        ':black:',
        'feber',
        'insekt',
        'malaria',
        'sygdom',
        'virus'
    ],
    '🦀': [
        'Krabbe',
        ':crab:',
        ':red:',
        'krebsen',
        'stjernetegn'
    ],
    '🦞': [
        'Hummer',
        ':lobster:',
        'bisque',
        'kløer',
        'krebs',
        'skaldyr'
    ],
    '🦐': [
        'Rejer',
        ':shrimp:',
        'Prawn',
        'dyr',
        'havdyr',
        'mad',
        'reje',
        'skaldyr'
    ],
    '🦑': [
        'Blæksprutte',
        ':squid:',
        'arme',
        'blæk',
        'bløddyr',
        'flerarmet',
        'havdyr',
        'mad',
        'multitasking',
        'sprutte'
    ],
    '🦧': [
        'Orangutang',
        ':orangutan:',
        'abe',
        'dyr'
    ],
    '🦥': [
        'Dovendyr',
        ':sloth:',
        'doven',
        'dyr',
        'langsom'
    ],
    '🦦': [
        'Odder',
        ':otter:',
        'fisker',
        'legesyg'
    ],
    '🦨': [
        'Stinkdyr',
        ':skunk:',
        'dyr',
        'stank'
    ],
    '🦬': [
        'BisonName',
        ':bison:',
        'bison',
        'bøffel',
        'dyr',
        'flok'
    ],
    '🦣': [
        'Mammut',
        ':mammoth:',
        ':brown:',
        'dyr',
        'stødtænder',
        'stor',
        'uddød',
        'ulden'
    ],
    '🦫': [
        'Bæver',
        ':beaver:',
        'dæmning',
        'dyr',
        'gnaver',
        'tænder'
    ],
    '🐻‍❄️': [
        'Isbjørn',
        ':polar_bear:',
        ':white:',
        'Arktis',
        'bjørn',
        'hvid'
    ],
    '🦤': [
        'Dronte',
        ':dodo:',
        'dyr',
        'kæmpefugl',
        'Mauritius',
        'uddød',
        'udryddet'
    ],
    '🦭': [
        'Forsegl',
        ':seal:',
        'dyr',
        'hav',
        'ocean',
        'sæl',
        'søløve'
    ],
    '🪲': [
        'Bille',
        ':beetle:',
        'dyr',
        'insekt',
        'kryb'
    ],
    '🪳': [
        'Kokerlak',
        ':cockroach:',
        'dyr',
        'insekt',
        'kakerlak',
        'skadedyr'
    ],
    '🪰': [
        'Flyv',
        ':fly:',
        'dyr',
        'flue',
        'hestebremse',
        'insekt',
        'klæg',
        'maddike',
        'rådden',
        'spyflue',
        'stueflue',
        'sygdom',
        'tsetse'
    ],
    '🪱': [
        'Orm',
        ':worm:',
        'dyr',
        'ledorm',
        'parasit',
        'regnorm'
    ],
    '🦩': [
        'Flamingo',
        ':flamingo:',
        'dyr',
        'flamboyant',
        'pink',
        'tropisk'
    ],
    '🪹': [
        'Tom Nest',
        ':empty_nest:',
        'Fugle',
        'Hjem',
        'rede',
        'redebygning',
        'tom rede'
    ],
    '🪺': [
        'Reden med æg',
        ':nest_with_eggs:',
        'Fugle',
        'Hjem',
        'æg',
        'fugl',
        'rede',
        'rede med æg',
        'redebygning'
    ],
    '🫏': [
        'Æsel',
        ':donkey:',
        ':grey:',
        ':gray:',
        'dyr',
        'mulæsel',
        'muldyr',
        'pakæsel',
        'pattedyr',
        'stædig'
    ],
    '🫎': [
        'Elg',
        ':moose:',
        'Moose Face',
        ':brown:',
        'alces',
        'dyr',
        'elsdyr',
        'gevir',
        'pattedyr'
    ],
    '🪿': [
        'Gås',
        ':goose:',
        ':white:',
        'ænder',
        'and',
        'dyr',
        'fjerkræ',
        'fjollet',
        'fugl',
        'gæs',
        'skræp'
    ],
    '🪼': [
        'Gople',
        ':jellyfish:',
        ':blue:',
        'akvarium',
        'av',
        'brandmand',
        'dyr',
        'fangtråd',
        'hav',
        'havdyr',
        'havet',
        'hvirvelløs',
        'plankton',
        'svide',
        'tentakler'
    ],
    '🐦‍⬛': [
        'Sort fugl',
        ':black_bird:',
        ':raven:',
        'Raven',
        'Crow',
        'Rook',
        ':black:',
        'dyr',
        'fugl',
        'krage',
        'kragefugl',
        'næb',
        'råge',
        'ravn',
        'skræppe',
        'sort'
    ],
    '🐦‍🔥': [
        'Føniks',
        'Fire',
        'Reborn',
        ':phoenix:',
        ':red:',
        'fantasi',
        'forny',
        'fornyelse',
        'genfødsel',
        'genskabe',
        'genskabelse',
        'ildfugl',
        'opstige',
        'opstigning',
        'reinkarnation',
        'reinkarnere',
        'transformere',
        'udødelig'
    ]
};
/*symbols*/
emojis_language[lang][5] = {
    '💘': [
        'Hjerte med pil',
        ':heart_with_arrow:',
        'Amor Pil',
        'Lovestruck',
        ':pink:',
        'amor',
        'følelser',
        'hjerte',
        'kærlighed'
    ],
    '💝': [
        'Hjerte med bånd',
        ':heart_with_ribbon:',
        'Chokolade Kasse',
        'Gavekasse',
        'Gave Hjerte',
        ':red:',
        'bånd',
        'følelser',
        'hjerte',
        'kærlighed',
        'romantik'
    ],
    '💖': [
        'Hjerte med stjerner',
        ':sparkling_heart:',
        'Sparkle Hjerte',
        'Sparkly Hjerte',
        'Stjerner Hjerte',
        ':pink:',
        'følelser',
        'funkle',
        'kærlighed'
    ],
    '💗': [
        'Voksende Hjerte',
        ':growing_heart:',
        'Multipel Hjerte',
        'Tredobbelt Hjerte',
        ':pink:',
        'følelser',
        'hjerte',
        'kærlighed',
        'nervøs'
    ],
    '💓': [
        'Svævende Hjerte',
        ':beating_heart:',
        'Hjertealarm',
        'Heartbeat',
        'Wi-Fi Hjerte',
        ':pink:',
        'bankende hjerte',
        'hjerte',
        'kærlighed',
        'romantik'
    ],
    '💞': [
        'Revolverende Hjerter',
        ':revolving_hearts:',
        'To Hjerter',
        ':pink:',
        'følelser',
        'hjerter',
        'kærlighed',
        'roterende hjerter'
    ],
    '💕': [
        'To Hjerter',
        ':two_hearts:',
        'Små Hjerter',
        'To Lyserøde Hjerter',
        ':pink:',
        'kærlighed',
        'romantik'
    ],
    '💟': [
        'Hjertedekoration',
        ':heart_decoration:',
        ':purple:',
        'hjerte',
        'lilla hjerte'
    ],
    '❣️': [
        'Hjerte Præcisering',
        ':heart_exclamation:',
        'Hjerte Over Dot',
        'Red Heart as an Exclamation Mark',
        'Kraftig Hjerte Erklæringsmærke Ornament',
        ':red:',
        'hjerte',
        'hjerte som udråbstegn',
        'tegnsætning',
        'udråbstegn'
    ],
    '💔': [
        'Ødelagt Hjerte',
        ':broken_heart:',
        'Brydende Hjerte',
        'Brokenhearted',
        'Hjertebrud',
        ':red:',
        'hjerte',
        'itu',
        'kærlighed',
        'ked af det',
        'knust',
        'ulykkelig'
    ],
    '❤️‍🩹': [
        'Menderende Hjerte',
        ':mending_heart:',
        'Båndet Hjerte',
        'Helbredende Hjerte',
        'Ubrudt Hjerte',
        ':red:',
        'bedring',
        'helende hjerte',
        'hjerte',
        'plaster',
        'plaster på hjerte',
        'rask',
        'sundere'
    ],
    '❤️‍🔥': [
        'Hjerte på brand',
        ':heart_on_fire:',
        ':red:',
        'brændende hjerte',
        'brændende kærlighed',
        'hjerte med ild i',
        'ild',
        'kærlighed',
        'passion'
    ],
    '❤️': [
        'Jeg Elsker Dig',
        ':red_heart:',
        'Rødt Hjerte',
        'Hjerte',
        'Kærlighed Hjerte',
        ':red:',
        'følelse',
        'kærlighed'
    ],
    '🧡': [
        'Orange Hjerte',
        ':orange_heart:',
        'Jeg Elsker Dig',
        ':orange:',
        'følelser',
        'hjerte',
        'orange'
    ],
    '💛': [
        'Gult Hjerte',
        ':yellow_heart:',
        '#1 BF Snapchat',
        'Guld Hjerte',
        'Jeg Elsker Dig',
        ':yellow:',
        'følelser',
        'gul',
        'hjerte'
    ],
    '💚': [
        'Grøn Hjerte',
        ':green_heart:',
        'Jealous Hjerte',
        'Jeg Elsker Dig',
        ':green:',
        'følelser',
        'grøn',
        'grønt hjerte',
        'hjerte'
    ],
    '💙': [
        'Blåt Hjerte',
        ':blue_heart:',
        'Jeg Elsker Dig',
        ':blue:',
        'blå',
        'følelser',
        'hjerte'
    ],
    '💜': [
        'Lilla Hjerte',
        ':purple_heart:',
        'Jeg Elsker Dig',
        ':purple:',
        'følelser',
        'hjerte',
        'violet'
    ],
    '🖤': [
        'Sort Hjerte',
        ':black_heart:',
        'Mørkt Hjerte',
        'Jeg Elsker Dig',
        ':black:',
        'hjerte',
        'ondskab',
        'ondt',
        'sort'
    ],
    '🤍': [
        'Hvidt Hjerte',
        ':white_heart:',
        'Jeg Elsker Dig',
        ':white:',
        'hjerte',
        'hvid'
    ],
    '🤎': [
        'Brunt Hjerte',
        ':brown_heart:',
        'Jeg Elsker Dig',
        ':brown:',
        'brun',
        'hjerte'
    ],
    '🩷': [
        'Lyserødt hjerte',
        ':pink_heart:',
        'I Love You',
        ':pink:',
        'elsker',
        'følelse',
        'hjerte',
        'kærlighed',
        'lyserød',
        'nuttet',
        'pink',
        'særligt',
        'sødt',
        'synes om'
    ],
    '🩵': [
        'Lyseblåt hjerte',
        ':lightblue_heart:',
        'I Love You',
        ':blue:',
        'cyan',
        'elsker',
        'følelse',
        'grønblå',
        'himmelblå',
        'hjerte',
        'lyseblå',
        'nuttet',
        'særligt'
    ],
    '🩶': [
        'Gråt hjerte',
        'Gray Heart',
        ':grey_heart:',
        ':gray_heart:',
        'I Love You',
        ':gray:',
        ':grey:',
        'elsker',
        'følelse',
        'gråt',
        'hjerte',
        'særligt',
        'skifer',
        'sølv'
    ],
    '💯': [
        'Hundrede Point',
        ':hundred_points:',
        '100',
        '%',
        'Behold 100',
        'Perfekt Score',
        'Hundrede Point Symbol',
        'alle rigtige',
        'hundrede',
        'perfekt',
        'point',
        'rigtigt'
    ],
    '💬': [
        'Tale Ballon',
        ':speech_balloon:',
        'Chat Boble',
        'Tale Boble',
        ':white:',
        'tale',
        'taleboble'
    ],
    '💭': [
        'Tænkede Ballon',
        ':thought_balloon:',
        'Tænker Boble',
        'Tænkte Boble',
        ':white:',
        'tanke',
        'tankeboble'
    ],
    '💤': [
        'Søvnig',
        ':zzz:',
        'Sengetid',
        'Hjulkrone',
        'Sove',
        'Søvnskilt',
        'Sovende Symbol',
        'følelse',
        'godnat',
        'kedeligt',
        'snorke',
        'søvn',
        'træt',
        'zzz'
    ],
    '♠️': [
        'Spade Dragt',
        ':spade_suit:',
        'Spades',
        'Black Spade Suit',
        'es',
        'kort',
        'spar',
        'spil'
    ],
    '♥️': [
        'Hjertedragt',
        ':heart_suit:',
        'Kort Med Hjerte',
        'Hjerter',
        'Sort Hjertedragt',
        'hjerte',
        'kort',
        'spil'
    ],
    '♦️': [
        'Diamant Jakkesæt',
        ':diamond_suit:',
        'Diamanter',
        'Sort Diamant Dragt',
        'kort',
        'ruder',
        'spil'
    ],
    '♣️': [
        'Klub Jakkesæt',
        ':club_suit:',
        'Klubber',
        'Sort Klub Jakke',
        'klør',
        'kort',
        'spil'
    ],
    '🏧': [
        'ATM Skilt',
        ':atm_sign:',
        'ATM',
        'Automatiseret Telleer Machine',
        ':blue:',
        'dankortautomat',
        'hæve penge',
        'hæveautomat'
    ],
    '🎧': [
        'Hovedtelefon',
        ':headphone:',
        'Øretelefon',
        'iPod',
        'Hovedtelefoner',
        'høretelefon',
        'lyd',
        'lytte',
        'musik'
    ],
    '🎵': [
        'Musikalsk Note',
        ':musical_note:',
        'Beamed Par Af Ottende Noter',
        'Beamed Par Quavers',
        'Musik Note',
        'musik',
        'node'
    ],
    '🎶': [
        'Musikalske Noter',
        ':musical_notes:',
        'Musik',
        'Musik Noter',
        'Sang',
        'Flere Musikalske Noter',
        'node',
        'noder'
    ],
    '🔔': [
        'Klokke',
        ':bell:',
        'Frihed Bell',
        'Ringer',
        'Bryllup Bell',
        ':yellow:',
        'kirke'
    ],
    '🔕': [
        'Bell med skråstreg',
        ':bell_with_slash:',
        'Notifikationer',
        'Ringeren Er Deaktiveret',
        'Lydløs Klokke',
        'Bell med afbestillingsstop',
        ':yellow:',
        'ingen klokke',
        'ingen lyd',
        'klokke med streg over',
        'lydløs'
    ],
    '🔈': [
        'Højttaler Lav Lydstyrke',
        ':speaker_low_volum:',
        'Lydstyrke',
        'Højttaler',
        'lav'
    ],
    '🔉': [
        'Højttaler Mellem Lydstyrke',
        ':speaker_medium_volume:',
        'Reducér Lydstyrke',
        'Højttaler Med Mellem Lydstyrke',
        'Højttaler med én lydbølge',
        'højtaler med en lydbølge',
        'højttaler medium volumen',
        'lav volumen'
    ],
    '🔊': [
        'Højttaler Høj Lydstyrke',
        ':speaker_high_volume:',
        'Forøg Lydstyrke',
        'Højttaler med tre lydbølger',
        'høj volumen',
        'højtaler med høj volumen',
        'højttaler høj volumen'
    ],
    '🔇': [
        'Lydløs Højttaler',
        ':muted_speaker:',
        'Lydløs Lydstyrke',
        'Højttaler med afbestillingsstop',
        'højttaler',
        'højttaler fra',
        'lyd fra',
        'lydløs',
        'stille'
    ],
    '📢': [
        'Elektrisk megafon',
        ':loudspeaker:',
        'Meddelelse',
        'PA System',
        'Offentlig Adresse Højttaler',
        'højttaler',
        'megafon',
        'offentlig tale',
        'tale'
    ],
    '⛔': [
        'Ingen Indgang',
        ':no_entry:',
        ':red:',
        'adgang',
        'forbudt',
        'ingen adgang',
        'skilt',
        'trafik'
    ],
    '🚫': [
        'Forbudt',
        ':prohibited:',
        'Udelukket',
        'Cirkel Baglæns Skråstreg',
        'Nej',
        'Rød Cirkel Krydset',
        'Begrænset',
        'Ingen Indgangstegn',
        ':red:',
        'adgang forbudt',
        'ingen adgang'
    ],
    '🚳': [
        'Ingen Cykler',
        ':no_bicycles:',
        'Ingen Cykler Log',
        ':red:',
        ':black:',
        'cykler forbudt'
    ],
    '🚭': [
        'Rygning Ikke',
        ':no_smoking:',
        'Rygesymbol Ikke',
        ':red:',
        ':black:',
        'rygning forbudt',
        'rygning ikke tilladt'
    ],
    '🚯': [
        'Ingen Littering',
        ':no_littering:',
        'Ingen Littersymboler',
        ':red:',
        ':black:',
        'affald',
        'forbudt',
        'ikke tilladt',
        'smid ikke affald'
    ],
    '🚱': [
        'Ikke-Poterbart Vand',
        ':non-potable_water:',
        ':non_potable_water:',
        'Intet Vand',
        'Intet Drikkevand',
        'Non-Potable Water Symbol',
        ':red:',
        ':black:',
        'drik',
        'forbudt',
        'ikke drikkevand',
        'vand'
    ],
    '🚷': [
        'Ingen Fodgængere',
        ':no_pedestrians:',
        'Ingen Mennesker',
        'Ingen Gåture',
        ':red:',
        ':black:',
        'fodgænger',
        'forbudt'
    ],
    '🔞': [
        'Ingen Under Atten',
        ':no_one_under_18:',
        'NSFW',
        'Ingen Under Atten Symbol',
        '18',
        ':red:',
        ':black:',
        'aldersgrænse',
        'forbudt for børn',
        'forbudt for under 18',
        'ingen under 18',
        'mindst 18'
    ],
    '📵': [
        'Ingen Mobiltelefoner',
        ':no_mobile_phones:',
        'Ingen Telefoner',
        'Ingen Smartphones',
        ':red:',
        ':black:',
        'mobiltelefoner forbudt'
    ],
    '☢️': [
        'Radioaktiv',
        ':radioactive:',
        'Internationalt Strålingssymbol',
        'Nuklear',
        'Radioaktivt Skilt',
        ':orange:',
        'advarsel',
        'radioaktivitet',
        'risiko',
        'skilt'
    ],
    '☣️': [
        'Biologisk fare',
        ':biohazard:',
        'Biohazard Log',
        ':orange:',
        'advarsel',
        'biologisk',
        'fare',
        'risiko',
        'skilt'
    ],
    '⬆️': [
        'Pil Op',
        ':up_arrow_button:',
        'Pil Retter Op',
        'Opad Sort Pil',
        ':blue:',
        'nord',
        'opadvendt pil',
        'pil',
        'retning',
        'verdenshjørne'
    ],
    '↗️': [
        'Pil Op Til Højre',
        ':up-right_arrow_button:',
        ':up_right_arrow_button:',
        'Diagonal Op-Højre Pil',
        'Nordøstlig Pil',
        ':blue:',
        'nordøst',
        'opadvendt pil mod højre',
        'pil',
        'retning'
    ],
    '➡️': [
        'Knap Til Højre Pil',
        ':right_arrow_button:',
        'Pil Retter Højre',
        'Sort Højre Pil',
        ':blue:',
        'øst',
        'pil',
        'pil mod højre',
        'retning',
        'verdenshjørne'
    ],
    '↘️': [
        'Knappen Ned-Højre Pil',
        ':down-right_arrow_button:',
        ':down_right_arrow_button:',
        'Diagonal Ned-Højre Pil',
        'Sydøst Pil',
        ':blue:',
        'nedadvendt pil mod højre',
        'pil',
        'retning',
        'sydøst'
    ],
    '⬇️': [
        'Pil Knappen Ned',
        ':down_arrow_button:',
        'Pil Peger Ned',
        'Nedad Sort Pil',
        ':blue:',
        'ned',
        'nedadvendt pil',
        'pil',
        'retning',
        'syd',
        'verdenshjørne'
    ],
    '↙️': [
        'Knappen Down-Venstre',
        ':down-left_arrow_button:',
        ':down_left_arrow_button:',
        'Diagonal Ned-Venstre Pil',
        'Sydvestpil',
        ':blue:',
        'nedadvendt pil mod venstre',
        'pil',
        'retning',
        'sydvest'
    ],
    '⬅️': [
        'Venstre Pil Knap',
        ':left_arrow_button:',
        'Pil Retter Til Venstre',
        'Venstre Sort Pil',
        ':blue:',
        'pil',
        'pil mod venstre',
        'retning',
        'verdenshjørne',
        'vest'
    ],
    '↖️': [
        'Pil Op Til Venstre',
        ':up-left_arrow_button:',
        ':up_left_arrow_button:',
        'Diagonal Op-Venstre Pil',
        'Nordvestpil',
        ':blue:',
        'nordvest',
        'opadvendt pil mod venstre',
        'pil',
        'retning'
    ],
    '↕️': [
        'Pil Opad',
        ':up-down_arrow_button:',
        ':up_down_arrow_button:',
        'Lodrette Pile',
        'Pil Op Ned',
        ':blue:',
        'op- og nedadvendt pil',
        'pil'
    ],
    '↔️': [
        'Venstre-Højre Pil Knap',
        ':left-right_arrow_button:',
        ':left_right_arrow_button:',
        'Horisontale Pile',
        'Sidelænger Pile',
        'Venstre Højre Pil',
        ':blue:',
        'dobbeltpil',
        'pil',
        'pil mod venstre og højre'
    ],
    '↩️': [
        'Højre Pil Buede Venstre Knap',
        ':right_arrow_curving_left_button:',
        'E-Mail Svar',
        'Venstre Buet Pil',
        'Pil til venstre med krog',
        ':blue:',
        'pil',
        'pil mod højre med sving til venstre'
    ],
    '↪️': [
        'Venstre Pil Buede Højre Knap',
        ':left_arrow_curving_right_button:',
        'Email Fremad',
        'Højre Buet Pil',
        'Højrepilen med krog',
        ':blue:',
        'pil',
        'pil mod venstre med sving til højre'
    ],
    '⤴️': [
        'Knap Op Til Højre Pil',
        ':right_arrow_curving_up_button:',
        'Pil Retter Højre Derefter Bue Opad',
        ':blue:',
        'pil',
        'pil mod højre med sving opad'
    ],
    '⤵️': [
        'Knap Til Højre Pil Bukning Nedad',
        ':right_arrow_curving_down_button:',
        'Buet Pil Ned',
        'Pil Retter Højre Derefter Bue Nedad',
        ':blue:',
        'ned',
        'pil',
        'pil mod højre med sving nedad'
    ],
    '🔃': [
        'Med Uret Lodret Pile Knap',
        ':clockwise_vertical_button:',
        'Med uret Nedad og Opad Åbne Cirkel Pile',
        ':blue:',
        'cirkulære pile',
        'genindlæs',
        'lodrette cirkulære pile med uret',
        'lodrette pile',
        'med uret',
        'vertikale pile'
    ],
    '🔄': [
        'Mod Uret Pile Knap',
        ':counterclockwise_button:',
        'Opdater',
        'Rotér',
        'Skift',
        'Mod Uret Pile',
        'Antikret med uret Nedad og Opad Åbne Cirkel Pile',
        ':blue:',
        'cirkulære pile',
        'mod uret',
        'vandrette cirkulære pile mod uret',
        'vandrette pile'
    ],
    '🔙': [
        'Pil Tilbage',
        ':back_arrow:',
        'Tilbage',
        'Tilbage med venstre pil over',
        ':black:',
        'BACK-pil',
        'pil',
        'tilbage-pil',
        'venstrepil'
    ],
    '🔚': [
        'Afslut Pil',
        ':end_arrow:',
        'Slut',
        'Slut med venstre pil over',
        ':black:',
        'END-pil',
        'venstrepil'
    ],
    '🔛': [
        'Til! Pil',
        ':on_arrow:',
        'Til',
        'Til med fræsning Markér med venstre højre pil ovenfor',
        ':black:',
        'dobbeltpil',
        'ON!',
        'ON!-dobbeltpil',
        'ON!-pil'
    ],
    '🔜': [
        'Snart Pil',
        ':soon_arrow:',
        'Snart',
        'Snart med højre pil over',
        ':black:',
        'snart med højrepil',
        'snart-tegn',
        'SOON-pil'
    ],
    '🔝': [
        'Pil Top',
        ':top_arrow:',
        'Øverst',
        'Top med pil opad over',
        ':black:',
        'pil peger op',
        'TOP-pil',
        'toppil'
    ],
    '🛐': [
        'Sted for tilbedelse',
        ':place_of_worship:',
        'Religiøs Bygning',
        ':purple:',
        'bedested',
        'bøn',
        'religion'
    ],
    '⚛️': [
        'Atomsymbol',
        ':atom_symbol:',
        ':purple:',
        'ateist',
        'atom'
    ],
    '🕉️': [
        'Om',
        ':om_symbol:',
        'Aumkara',
        'Omkara',
        'Pranava',
        ':purple:',
        'hindu',
        'religion'
    ],
    '✡️': [
        'Davids stjerne',
        ':star_of_david:',
        'Magen David',
        ':purple:',
        'david',
        'davidsstjerne',
        'jøde',
        'jødisk',
        'religion',
        'stjerne'
    ],
    '☸️': [
        'Hjul til Dharma',
        ':wheel_of_dharma:',
        'Helm',
        ':purple:',
        'buddhist',
        'dharma',
        'dharma-hjul',
        'hjul',
        'religion'
    ],
    '☯️': [
        'Yin og yang',
        ':yin_yang:',
        ':purple:',
        'religion',
        'tao',
        'taoist',
        'yang',
        'yin'
    ],
    '✝️': [
        'Latinsk Kryds',
        ':latin_cross:',
        'Kristen Kors',
        ':purple:',
        'kors',
        'kristen',
        'latinsk kors',
        'religion'
    ],
    '☦️': [
        'Ortodokse Kryds',
        ':orthodox_cross:',
        ':purple:',
        'kors',
        'kristen',
        'ortodokst kors',
        'religion'
    ],
    '☪️': [
        'Stjerne og Halvmåne',
        ':star_and_crescent:',
        ':purple:',
        'islam',
        'muslim',
        'religion'
    ],
    '☮️': [
        'Fred Symbol',
        ':peace:',
        'Fred Skilt',
        ':purple:',
        'fred',
        'fredssymbol'
    ],
    '🕎': [
        'Syvarmet lysestage',
        ':menorah:',
        'Candelabrum',
        'Stearinlys',
        'Chanukiah',
        'Menorah',
        'Menorah med ni grene',
        ':purple:',
        'hanukkah',
        'jødisk',
        'lysestage',
        'niarmet lysestage',
        'religion'
    ],
    '🔯': [
        'Punkteret Six-Spids Stjerne',
        ':dotted_six-pointed_star:',
        ':dotted_six_pointed_star:',
        'Seks spidse stjerne med Midterste Dot',
        ':purple:',
        'davidsstjerne',
        'horoskop',
        'jødisk',
        'sekstakket stjerne med prik',
        'stjerne'
    ],
    '🪯': [
        'Khanda',
        ':khanda:',
        'Sikhism',
        ':purple:',
        'Deg Tegh Fateh',
        'khalsa',
        'religion',
        'sikh',
        'sikhisme',
        'tro'
    ],
    '⏸️': [
        'Pauseknap',
        ':pause_button:',
        'Pause',
        'bar',
        'button',
        'double',
        'vertical',
        'bjælke',
        'dobbelt',
        'lodret'
    ],
    '⏺️': [
        'Optageknap',
        ':record_button:',
        'Record',
        'button',
        'circle',
        'cirkel',
        'optage'
    ],
    '♈': [
        'Vædder',
        ':aries:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:',
        'vædderen'
    ],
    '♉': [
        'Tyren',
        ':taurus:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:'
    ],
    '♊': [
        'Tvillingen',
        ':gemini:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:'
    ],
    '♋': [
        'Kræft',
        ':cancer:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:',
        'krebsen'
    ],
    '♌': [
        'Løven',
        ':leo:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:'
    ],
    '♍': [
        'Jomfru:',
        ':virgo:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:',
        'jomfruen'
    ],
    '♎': [
        'Bibliotek',
        ':libra:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:',
        'vægten'
    ],
    '♏': [
        'Skorpio',
        ':scorpio:',
        ':zodiac:',
        'Skorpius',
        'Stjernetegn',
        ':purple:',
        'skorpionen'
    ],
    '♐': [
        'Skytten',
        ':sagittarius:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:'
    ],
    '♑': [
        'Stenbur',
        ':capricorn:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:',
        'stenbukken'
    ],
    '♒': [
        'Vandbærende',
        ':aquarius:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:',
        'vandmanden'
    ],
    '♓': [
        'Fisken',
        ':pisces:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:'
    ],
    '⛎': [
        'Slangebæreren',
        ':ophiuchus:',
        ':zodiac:',
        'Stjernetegn',
        ':purple:',
        'stjernebillede'
    ],
    '⏭️': [
        'Spring Fremad Symbol Over',
        'Sort højre-pegende dobbelt trekant med lodret bar',
        ':skip_forward_button:',
        'Næste Spor Knap',
        ':blue:',
        'knap til næste nummer',
        'næste nummer',
        'næste scene',
        'pil',
        'trekant'
    ],
    '⏮️': [
        'Spring Tilbage Symbol Over',
        'Sort venstre-pegende dobbelt trekant med lodret bjælke',
        ':skip_backward_button:',
        'Seneste Spor Knap',
        'Forrige Spor',
        ':blue:',
        'forrige nummer',
        'forrige scene',
        'knap til forrige nummer',
        'pil',
        'trekant'
    ],
    '⏯️': [
        'Afspil eller Pause knap',
        'Sort højre-pegende trekant med dobbelt lodret bar',
        ':play_button:',
        ':pause_button:',
        ':play_or_pause_button:',
        'Afspil Symbol',
        'Pause Symbol',
        ':blue:',
        'afspil',
        'højre',
        'knap til afspilning og pause',
        'pause',
        'pil',
        'play',
        'trekant'
    ],
    '🔀': [
        'Bland Spor Knap',
        ':shuffle_tracks_button:',
        'Swisted Højre Pile',
        ':blue:',
        'bland sange',
        'bland sange-knap',
        'krydsende pile',
        'mod højre',
        'pile for bland'
    ],
    '🔁': [
        'Gentag Knap',
        ':repeat_button:',
        'Loop Symbol',
        'Retweet',
        'Med uret Højre og venstre åbne cirkel pile',
        ':blue:',
        'gentag',
        'gentageknap',
        'med uret',
        'pil'
    ],
    '🔂': [
        'Gentag Enkelt Knap',
        ':repeat_single_button:',
        'Cirkel Pile Med Nummer 1',
        'Loop Once Symbol',
        'Gentag Single Track Symbol',
        'Med uret Højre og Venstre åbne cirkel pile med cirkel One Overlay',
        ':blue:',
        'én gang',
        'knap til én gentagelse',
        'med uret',
        'pil'
    ],
    '▶️': [
        'Knappen Afspil',
        ':play_button:',
        'Højre Trekant',
        'Højrepegende Trekant',
        'Sort Højrepegende Trekant',
        ':blue:',
        'afspil',
        'afspilning',
        'afspilningsknap',
        'højre',
        'pil',
        'play',
        'trekant'
    ],
    '◀️': [
        'Omvendt Knap',
        ':reverse_button:',
        'Venstre Trekant',
        'Venstrepegende Trekant',
        'Sort Venstrepegende Trekant',
        ':blue:',
        'baglæns',
        'knap til baglæns afspilning',
        'pil',
        'trekant',
        'venstre'
    ],
    '🔼': [
        'Knap opad',
        ':upwards_button:',
        'Trekant Op',
        'Up-Pointing Trekant',
        'Up-Pointing Lille Rød Trekant',
        ':blue:',
        'knap',
        'op-knap',
        'opad',
        'pil'
    ],
    '🔽': [
        'Knappen Nedad',
        ':downwards_button:',
        'Ned Trekant',
        'Down-Pointing Trekant',
        'Down-Pointing Lille Rød Trekant',
        ':blue:',
        'knap',
        'ned',
        'ned-knap',
        'nedad',
        'pil'
    ],
    '⏩': [
        'Knappen Hurtig-Fremad',
        ':fast-forward_button:',
        ':fast_forward_button:',
        'Hurtigt Fremad',
        'Symbol Hurtigt Fremad',
        'Sort Højrepegende Dobbelt Trekant',
        ':blue:',
        'dobbelt højrepil',
        'højre',
        'spol frem-knap'
    ],
    '⏪': [
        'Spol tilbage-knap',
        ':fast_reverse_button:',
        'Rewind',
        'Genvinds Symbol',
        'Sort Venstrepegende Dobbelt Trekant',
        ':blue:',
        'dobbelt venstrepil',
        'pil',
        'venstre'
    ],
    '⏫': [
        'Hurtig-Op Knap',
        ':fast_up_button:',
        'Up-Pointing Dobbelt Trekant',
        'Sort Up-Pointing Dobbelt Trekant',
        ':blue:',
        'dobbeltpil op',
        'hurtigt op-knap',
        'op'
    ],
    '⏬': [
        'Hurtig Ned Knap',
        ':fast_down_button:',
        'Down-Pointing Dobbelt Trekant',
        'Sort Down-Pointing Dobbelt Trekant',
        ':blue:',
        'dobbeltpil ned',
        'hurtigt ned-knap',
        'ned'
    ],
    '⏹️': [
        'Knappen Stop',
        ':stop_button:',
        'Stop',
        'Stop Symbol',
        'Sort firkant til Stop',
        ':blue:',
        'kvadrat',
        'stopknap'
    ],
    '⏏️': [
        'Skub Knap',
        ':eject_button:',
        'Eject Symbol',
        ':blue:',
        'eject',
        'skub ud',
        'udskubningsknap'
    ],
    '🎦': [
        'Biograf',
        ':cinema_button:',
        'Biograf Skærm',
        'Film',
        'Cinema Symbol',
        'Optager',
        ':blue:',
        'filme',
        'filmkamera',
        'teater',
        'videokamera'
    ],
    '📶': [
        'Antenne Barer',
        ':antenna_bars_button:',
        'Modtagelsesbjælker',
        'Signal Styrke',
        'Stairs',
        'Symbol For Signalstyrke',
        'Antenne med barer',
        ':blue:',
        'dækning',
        'mobilsignal',
        'signalstyrke'
    ],
    '✖️': [
        'Multiplikation',
        ':multiply:',
        'Tidspunkter',
        'Multiplikationssymbol',
        'Kraftig Multiplikation X',
        ':black:',
        '×',
        'annuller',
        'gange',
        'multiplikationstegn',
        'tegn',
        'x'
    ],
    '➕': [
        'Plus',
        ':plus:',
        'Plus Symbol',
        'Kraftig Plus-skilt',
        ':black:',
        '+',
        'matematik',
        'plustegn',
        'tegn'
    ],
    '➖': [
        'Minus',
        ':minus:',
        'Minus Symbol',
        'Kraftig Minusskilt',
        ':black:',
        '-',
        '−',
        'matematik',
        'minustegn',
        'tegn'
    ],
    '➗': [
        'Divider',
        ':divide:',
        'Division Symbol',
        'Kraftig Division Skilt',
        ':black:',
        '÷',
        'dividere',
        'division',
        'divisionstegn',
        'matematik',
        'tegn'
    ],
    '🟰': [
        'Svær Ligetegn',
        ':heavy_equals_sign:',
        'Lig',
        'Resultat',
        ':black:',
        'er lig med',
        'fedt lighedstegn',
        'lig med',
        'lighed',
        'lighedstegn',
        'matematik',
        'svar',
        'svare'
    ],
    '♾️': [
        'Uendelighed',
        ':infinity:',
        'Permanent Papirtegn',
        'ubegrænset',
        'uendelig',
        'uendelighedstegn',
        'universel'
    ],
    '‼️': [
        'Dobbelt Eksklusionsmærke',
        ':double_exclamation_mark:',
        'Red Double Exclamation Mark',
        ':red:',
        '!',
        '!!',
        'dobbelt udråbstegn',
        'tegnsætning',
        'udråbstegn'
    ],
    '⁉️': [
        'Exclamation Spørgsmål Mark',
        ':exclamation_question_mark:',
        'Red Exclamation Mark og spørgsmål Mark',
        ':red:',
        'spørgsmål',
        'spørgsmålstegn',
        'tegn',
        'tegnsætning',
        'udråbstegn',
        'udråbstegn og spørgsmålstegn'
    ],
    '❓': [
        'Markér Spørgsmål',
        ':question_mark:',
        'Rødt Spørgsmål Mark',
        'Sorte Spørgsmålstegn Ornament',
        ':red:',
        '?',
        'rødt spørgsmålstegn',
        'spørgsmål',
        'spørgsmålstegn',
        'tegn',
        'tegnsætning'
    ],
    '❔': [
        'Hvidt Spørgsmålstegn',
        ':white_question_mark:',
        ':question_mark:',
        'Hvide Spørgsmålstegn Ornament',
        ':white:',
        'omrids',
        'spørgsmål',
        'spørgsmålstegn',
        'tegn',
        'tegnsætning'
    ],
    '❗': [
        'Eksklusionsmærke',
        ':exclamation_mark:',
        'Rødt Eksklusionsmærke',
        'Kraftig Præcis Mærke Symbol',
        ':red:',
        '!',
        'rødt udråbstegn',
        'tegnsætning',
        'udråbstegn'
    ],
    '❕': [
        'Hvid Eksklusionsmærke',
        ':white_exclamation_mark:',
        ':exclamation_mark:',
        'Hvid Eksklusionsmærke Ornament',
        ':white:',
        'hvidt udråbstegn',
        'omrids',
        'tegnsætning',
        'udråb',
        'udråbstegn'
    ],
    '⭕': [
        'Hule Rød Cirkel',
        ':hollow_red_circle:',
        'Cirkel',
        'Korrekt',
        'Rød Cirkel',
        'Cirkel Markering',
        'Kraftig Stor Cirkel',
        ':red:',
        'bred',
        'kraftig',
        'o',
        'stor rød cirkel'
    ],
    '☑️': [
        'Tjek boks med tjek',
        ':check_box_with_check:',
        'V',
        'Afkrydsningsfelt',
        'Markér Markér I Boksen',
        'Afstemningsboks med kontrol',
        '✓',
        'afkrydsning',
        'afkrydsningsfelt med flueben',
        'felt',
        'flueben',
        'godkendt',
        'markering'
    ],
    '✔️': [
        'Markér Markér',
        ':check_mark:',
        'V',
        'Tjek',
        'Afkryds',
        'Checkmark',
        'Kraftig Markering',
        ':black:',
        '✓',
        'flueben',
        'markering'
    ],
    '❌': [
        'Krydsmarkering',
        ':cross_mark:',
        'Kryds',
        'X',
        ':red:',
        '×',
        'annuller',
        'forkert',
        'gange',
        'markering',
        'multiplikation'
    ],
    '✅': [
        'Markér Markeringsknap',
        ':check_mark_button:',
        'V',
        'Grøn Tjek Markering',
        'Grøn Tyk',
        'Markér Markér',
        'Hvidt Tung Tjek Markering',
        ':green:',
        'færdig',
        'hvidt flueben',
        'markering',
        'udført'
    ],
    '❎': [
        'Knap For Krydsmarkering',
        ':cross_mark_button:',
        'Kryds',
        'X',
        'X Markér',
        'Negativ Kvadreret Krydsmærke',
        ':green:',
        'gange',
        'krydsknap',
        'kvadrat',
        'mærke'
    ],
    '#️⃣': [
        'Keycap Nummer Skilt',
        ':hash_key:',
        '#',
        'Hash Nøgle',
        'Hashtag',
        'Oktober',
        'Pound Nøgle',
        'Nummer Skilt',
        ':blue:'
    ],
    '*️⃣': [
        'Keycap Asterisk',
        ':asterisk:',
        'Star Keycap',
        ':blue:'
    ],
    '0️⃣': [
        'Nummer 0',
        ':number_0:',
        'Keycap Digit Zero',
        '0',
        'keycap',
        'nul'
    ],
    '1️⃣': [
        'Nummer 1',
        ':number_1:',
        'Keycap Digit En',
        '1',
        'et',
        'keycap'
    ],
    '2️⃣': [
        'Nummer 2',
        ':number_2:',
        'Keycap Digit To',
        '2',
        'keycap',
        'to'
    ],
    '3️⃣': [
        'Nummer 3',
        ':number_3:',
        'Keycap Digit Tre',
        '3',
        'keycap',
        'tre'
    ],
    '4️⃣': [
        'Nummer 4',
        ':number_4:',
        'Keycap Digit Fire',
        '4',
        'fire',
        'keycap'
    ],
    '5️⃣': [
        'Nummer 5',
        ':number_5:',
        'Keycap Digit Fem',
        '5',
        'fem',
        'keycap'
    ],
    '6️⃣': [
        'Nummer 6',
        ':number_6:',
        'Keycap Digit Seks',
        '6',
        'keycap',
        'seks'
    ],
    '7️⃣': [
        'Nummer 7',
        ':number_7:',
        'Keycap Digit Seven',
        '7',
        'keycap',
        'syv'
    ],
    '8️⃣': [
        'Nummer 8',
        ':number_8:',
        'Keycap Digit Otte',
        '8',
        'keycap',
        'otte'
    ],
    '9️⃣': [
        'Nummer 9',
        ':number_9:',
        'Keycap Digit Ni',
        '9',
        'keycap',
        'ni'
    ],
    '🔟': [
        'Nummer 10',
        ':number_10:',
        'Keycap: 10',
        '10',
        'Keycap Digit Ti'
    ],
    '🔠': [
        'Store bogstaver',
        ':input_latin_uppercase:',
        'ABCD',
        'Store',
        'Input symbol for store bogstaver',
        'Input Symbol for Latin Capital Letters',
        ':blue:',
        'symbol for store bogstaver'
    ],
    '🔡': [
        'Små bogstaver',
        ':input_latin_lowercase:',
        'abcd',
        'Små',
        'Input symbol for små bogstaver',
        'Inputsymbol for små latinske bogstaver',
        ':blue:',
        'symbol for små bogstaver'
    ],
    '🔢': [
        'Tal',
        ':input_numbers:',
        '1234',
        'Numeric Input',
        'Input symbol for tal',
        ':blue:',
        'symbol for tal'
    ],
    '🔣': [
        'Input symbol for symboler',
        ':input_symbols:',
        'Symboler',
        'Symbol Input',
        ':blue:',
        'symbol for symboler'
    ],
    '🔤': [
        'Latinske alfabet',
        ':input_latin_letters:',
        'abc',
        'Alfabet',
        'Bogstaver',
        'Input symbol for bogstaver',
        'Input symbol for latinske bogstaver',
        ':blue:',
        'symbol for latinske alfabet'
    ],
    '🅰️': [
        'En Knap (Blood Type)',
        ':a_blood:',
        'Blodtype A',
        'Brev A',
        'Negativ Squared Latin Capital Letter A',
        ':red:',
        'A',
        'blod',
        'blodtype',
        'type A'
    ],
    '🆎': [
        'AB Knap (Blood Type)',
        ':ab_blood:',
        'Bogstaver AB',
        'Blood Type AB',
        'Negativ Kvadreret AB',
        ':red:',
        'AB',
        'blod',
        'blodtype',
        'type AB'
    ],
    '🅱️': [
        'B Knap (Blood Type)',
        ':b_blood:',
        'Brev B',
        'Blod Type B',
        'Negativ Squared Latin Capital Letter B',
        ':red:',
        'B',
        'blod',
        'blodtype',
        'type B'
    ],
    '🆑': [
        'Knappen CL',
        ':cl_button:',
        'Ryd',
        'Ryd Knap',
        'CL Log',
        'Kvadreret CL',
        'Bogstaver CL',
        ':red:',
        'CL',
        'CL-knap',
        'CL-tegn',
        'knap',
        'ryd-tegn'
    ],
    '🆒': [
        'Køl Knap',
        ':cool_button:',
        'Cool Firkant',
        'Cool Skilt',
        'Firkantede Køl',
        ':blue:',
        'cool',
        'COOL-knap',
        'cool-tegn'
    ],
    '🆓': [
        'Fri Knap',
        ':free_button:',
        'Gratis',
        'Gratis Skilt',
        'Firkantet Gratis',
        ':blue:',
        'FREE-knap',
        'gratis-tegn',
        'knap'
    ],
    'ℹ️': [
        'Information',
        ':info_button:',
        'Info',
        'Små Og Små I',
        'Turist Information',
        'Information Kilde',
        ':blue:',
        'i',
        'informationskilde',
        'turistinformation'
    ],
    '🆔': [
        'Id Knap',
        ':id_button:',
        'ID',
        'Identifikation',
        'Identifikationstegn',
        'Kvadreret ID',
        ':purple:',
        'ID-knap',
        'id-tegn',
        'knap'
    ],
    '🆕': [
        'Ny Knap',
        ':new_button:',
        'Ny',
        'Nyt Skilt',
        'Firkantet Ny',
        ':blue:',
        'knap',
        'NEW-knap',
        'nyhed',
        'nyt-tegn'
    ],
    '🅾️': [
        'O Knap (Blood Type)',
        ':0_blood:',
        'Blodtype O',
        '0',
        'Negativt Squared Latin Capital Letter',
        'Brev O',
        ':red:',
        'blod',
        'blodtype',
        'O',
        'type O'
    ],
    '🆗': [
        'Knappen Ok',
        ':ok_button:',
        'Ok',
        'Okay',
        'Kvadrat',
        'Ok Skilt',
        'Kvadreret OK',
        ':blue:',
        'OK-tegn'
    ],
    '🅿️': [
        'P Knap',
        ':p_button:',
        ':parking_sign:',
        'Parkering Skilt',
        'Negativt Squared Latin Capital Letter',
        'Brev P',
        ':blue:',
        'P-skilt',
        'parkering',
        'parkeringsplads'
    ],
    '🆘': [
        'Knappen SOS',
        ':sos_button:',
        'Nød Signal',
        'Nødsituation',
        'SOS',
        'SOS Signér',
        'Kvadrerede SOS',
        'Hjælp',
        ':red:',
        'SOS-signal',
        'SOS-tegn'
    ],
    '🆙': [
        'Op! Knap',
        ':up_button:',
        'Niveau Op',
        'Op',
        'Tilmeld Dig',
        'Kvadreret op med ekskreameringsmærke',
        ':blue:',
        'OP!-tegn',
        'UP!-knap',
        'UP!-tegn'
    ],
    '🆚': [
        'Vs-knap',
        ':vs_button:',
        'Firkantede V\'er',
        ':orange:',
        'knap',
        'versus',
        'versus-tegn',
        'vs.',
        'vs.-tegn'
    ],
    '🆖': [
        'Ng Knap',
        ':ng_button:',
        'Kvadreret NG',
        'Intet Godt Skilt',
        'Ingen God',
        ':ng:',
        'Blooper',
        ':blue:',
        'ikke godt',
        'ikke godt-tegn',
        'NG',
        'NG-knap',
        'NG-tegn'
    ],
    '🔴': [
        'Rød Cirkel',
        ':red_circle:',
        'Stor Rød Cirkel',
        ':red:',
        'cirkel',
        'geometrisk',
        'rød'
    ],
    '🟠': [
        'Orange Cirkel',
        ':orange_circle:',
        'Stor Orange Cirkel',
        ':orange:',
        'cirkel',
        'orange'
    ],
    '🟡': [
        'Gul Cirkel',
        ':yellow_circle:',
        'Stor Gul Cirkel',
        ':yellow:',
        'cirkel',
        'gul'
    ],
    '🟢': [
        'Grøn Cirkel',
        ':green_circle:',
        'Stor Grøn Cirkel',
        ':green:',
        'cirkel',
        'grøn'
    ],
    '🔵': [
        'Blå Cirkel',
        ':blue_circle:',
        'Stor Blå Cirkel',
        ':blue:',
        'blå',
        'cirkel',
        'geometrisk'
    ],
    '🟣': [
        'Lilla Cirkel',
        ':purple_circle:',
        'Stor Lilla Cirkel',
        ':purple:',
        'cirkel',
        'lilla'
    ],
    '🟤': [
        'Brun Cirkel',
        ':brown_circle:',
        'Stor Brun Cirkel',
        ':brown:',
        'brun',
        'cirkel'
    ],
    '⚫': [
        'Sort Cirkel',
        ':black_circle:',
        'Mellem Sort Cirkel',
        ':black:',
        'cirkel',
        'geometrisk'
    ],
    '⚪': [
        'Hvid Cirkel',
        ':white_circle:',
        'Mellemstor Hvid Cirkel',
        ':white:',
        'cirkel',
        'geometrisk'
    ],
    '🟥': [
        'Rød Kvadrat',
        ':red_square:',
        'Stor Rød Kvadrat',
        ':red:',
        'firkant',
        'kvadrat',
        'rød',
        'rødt kvadrat'
    ],
    '🟧': [
        'Orange Firkant',
        ':orange_square:',
        'Stor Orange Firkant',
        ':orange:',
        'firkant',
        'kvadrat',
        'orange'
    ],
    '🟨': [
        'Gul Kvadrat',
        ':yellow_square:',
        'Stor Gul Kvadrat',
        ':yellow:',
        'firkant',
        'gul',
        'gult',
        'kvadrat'
    ],
    '🟩': [
        'Grøn Kvadrat',
        ':green_square:',
        'Stor Grøn Plads',
        ':green:',
        'firkant',
        'grøn',
        'grønt',
        'kvadrat'
    ],
    '🟦': [
        'Blå Kvadrat',
        ':blue_square:',
        'Stor Blå Kvadrat',
        ':blue:',
        'blå',
        'blåt',
        'firkant',
        'kvadrat'
    ],
    '🟪': [
        'Lilla Kvadrat',
        ':purple_square:',
        'Stor Lilla Kvadrat',
        ':purple:',
        'firkant',
        'kvadrat',
        'lilla'
    ],
    '🟫': [
        'Brun Kvadrat',
        ':brown_square:',
        'Stor Brun Kvadrat',
        ':brown:',
        'brun',
        'brunt',
        'firkant',
        'kvadrat'
    ],
    '⬛': [
        'Sort Stor Kvadrat',
        ':black_large_square:',
        ':black:',
        'geometrisk',
        'kvadrat',
        'stort sort kvadrat'
    ],
    '⬜': [
        'Hvid Stor Kvadrat',
        ':white_large_square:',
        ':white:',
        'geometrisk',
        'kvadrat',
        'stort hvidt kvadrat'
    ],
    '◼️': [
        'Sort Mellemstor Firkant',
        ':black_medium_square:',
        ':black:',
        'geometrisk',
        'kvadrat',
        'mellemstort sort kvadrat'
    ],
    '◻️': [
        'Hvid Mellemstor Firkant',
        ':white_medium_square:',
        ':white:',
        'geometrisk',
        'kvadrat',
        'mellemstort hvidt kvadrat'
    ],
    '◾': [
        'Sort Medium Lille Kvadrat',
        ':black_medium_small_square:',
        ':black:',
        'geometrisk',
        'halvlille sort kvadrat',
        'kvadrat'
    ],
    '◽': [
        'Hvid Mellemstor Lille Kvadrat',
        ':white_medium_small_square:',
        ':white:',
        'geometrisk',
        'halvlille hvidt kvadrat',
        'kvadrat'
    ],
    '▪️': [
        'Sort Lille Kvadrat',
        ':black_small_square:',
        ':black:',
        'geometrisk',
        'kvadrat',
        'lille sort kvadrat'
    ],
    '▫️': [
        'Hvid Lille Kvadrat',
        ':white_small_square:',
        ':white:',
        'geometrisk',
        'kvadrat',
        'lille hvidt kvadrat'
    ],
    '💠': [
        'Diamant form med en Dot Inde',
        ':diamond_shape_with_dot:',
        'Nysgerrighed',
        'Diamant Blomst',
        'Kawaii',
        'geometisk',
        'ruder',
        'ruder med prik'
    ],
    '🔶': [
        'Stor Orange Diamant',
        ':large_orange_diamond:',
        ':orange:',
        'geometrisk',
        'orange',
        'ruder',
        'stor orange ruder'
    ],
    '🔷': [
        'Stor Blå Diamant',
        ':large_blue_diamond:',
        ':blue:',
        'blå',
        'geometrisk',
        'ruder',
        'stor blå ruder'
    ],
    '🔸': [
        'Lille Orange Diamant',
        ':small_orange_diamond:',
        ':orange:',
        'geometrisk',
        'lille orange ruder',
        'orange',
        'ruder'
    ],
    '🔹': [
        'Lille Blå Diamant',
        ':small_blue_diamond:',
        ':blue:',
        'blå',
        'geometrisk',
        'lille blå ruder',
        'ruder'
    ],
    '🔺': [
        'Rød Trekant Spids Op',
        ':red_triangle_pointed_up:',
        'Up-Pointing Rød Trekant',
        ':red:',
        'op',
        'op-trekant',
        'rød trekant',
        'trekant'
    ],
    '🔻': [
        'Rød Trekant Spids Ned',
        ':red_triangle_pointed_down:',
        'Down-Pointing Rød Trekant',
        ':red:',
        'ned',
        'ned-trekant',
        'rød trekant',
        'trekant'
    ],
    '🔳': [
        'Hvid Knap Knap',
        ':white_square_button:',
        ':white:',
        ':black:',
        'geometrisk',
        'hvid kvadratisk knap',
        'knap',
        'kvadrat',
        'omrids'
    ],
    '🔲': [
        'Sort Knap',
        ':black_square_button:',
        ':white:',
        ':black:',
        'geometrisk',
        'knap',
        'kvadrat',
        'sort kvadratisk knap'
    ],
    '©️': [
        'Ophavsret',
        ':copyright:',
        ':c:',
        'Copyright Log',
        'copyright',
        'copyright-tegn'
    ],
    '®️': [
        'Registreret',
        ':registered:',
        ':r:',
        'Registreret Skilt',
        'registreret varemærke'
    ],
    '™️': [
        'Handelsmærke',
        ':trade_mark:',
        ':tm:',
        'Varemærke',
        'Handel Mark Skilt',
        'TM'
    ],
    '🛅': [
        'Venstre Bagage',
        ':left_luggage:',
        'Kurv Med Nøgle',
        'Låst Kuffert',
        ':blue:',
        'bagageopbevaring',
        'locker',
        'rejsegods'
    ],
    '🛄': [
        'Påstand Om Bagage',
        ':baggage_claim:',
        ':blue:',
        'bagage',
        'bagageudlevering',
        'rejse'
    ],
    '🛃': [
        'Told',
        ':customs:',
        ':blue:'
    ],
    '🛂': [
        'Pas Kontrol',
        ':passport_control:',
        'Kant Kontrol',
        ':blue:',
        'pas',
        'paskontrol'
    ],
    '🛜': [
        'Trådløs',
        ':wireless:',
        ':wifi:',
        ':wi_fi:',
        'Wifi',
        'wi-fi',
        'wireless connection',
        ':blue:',
        'bredbånd',
        'computer',
        'forbindelse',
        'hotspot',
        'internet',
        'netværk',
        'router',
        'smartphone'
    ],
    '🚰': [
        'Drikkevand',
        ':potable_water_symbol:',
        'Tørst',
        'Vand Vandhane',
        'Vand Vandflugt',
        'drik',
        'vand',
        'vandhane'
    ],
    '🇦': [
        'Brev A',
        ':letter_a:',
        ':a:',
        'Regional Indikator Symbol Letter A'
    ],
    '🇧': [
        'Brev B',
        ':letter_b:',
        ':b:',
        'Regional Indikator Symbol Letter B'
    ],
    '🇨': [
        'Brev C',
        ':letter_c:',
        ':c:',
        'Regional Indikator Symbol Letter C'
    ],
    '🇩': [
        'Brev D',
        ':letter_d:',
        ':d:',
        'Regional Indikator Symbol Letter D'
    ],
    '🇪': [
        'Brev E',
        ':letter_e:',
        ':e:',
        'Regional Indikator Symbol Letter E'
    ],
    '🇫': [
        'Brev F',
        ':letter_f:',
        ':f:',
        'Regional Indikator Symbol Letter F'
    ],
    '🇬': [
        'Brev G',
        ':letter_g:',
        ':g:',
        'Regional Indikator Symbol Letter G'
    ],
    '🇭': [
        'Brev H',
        ':letter_h:',
        ':h:',
        'Regional Indikator Symbol Letter H'
    ],
    '🇮': [
        'Brev I',
        ':letter_i:',
        ':i:',
        'Regional Indikator Symbol Letter I'
    ],
    '🇯': [
        'Brev J',
        ':letter_j:',
        ':j:',
        'Regional Indikator Symbol Letter J'
    ],
    '🇰': [
        'Bogstav K',
        ':letter_k:',
        ':k:',
        'Regional Indikator Symbol Letter K'
    ],
    '🇱': [
        'Brev L',
        ':letter_l:',
        ':l:',
        'Regional Indikator Symbol Letter L'
    ],
    '🇲': [
        'Brev M',
        ':letter_m:',
        ':m:',
        'Regional Indikator Symbol Letter M'
    ],
    '🇳': [
        'Bogstav N',
        ':letter_n:',
        ':n:',
        'Regional Indikator Symbol Letter N'
    ],
    '🇴': [
        'Brev O',
        ':letter_o:',
        ':o:',
        'Regional Indikator Symbol Letter O'
    ],
    '🇵': [
        'Brev P',
        ':letter_p:',
        ':p:',
        'Regional Indikator Symbol Letter P'
    ],
    '🇶': [
        'Bogstav Q',
        ':letter_q:',
        ':q:',
        'Regional Indikator Symbol Letter Q'
    ],
    '🇷': [
        'Bogstav R',
        ':letter_r:',
        ':r:',
        'Regional Indikator Symbol Letter R'
    ],
    '🇸': [
        'Brev S',
        ':letter_s:',
        ':s:',
        'Regional Indikator Symbol Letter S'
    ],
    '🇹': [
        'Brev T',
        ':letter_t:',
        ':t:',
        'Regional Indikator Symbol Letter T'
    ],
    '🇺': [
        'Brev U',
        ':letter_u:',
        ':u:',
        'Regional Indikator Symbol Letter U'
    ],
    '🇻': [
        'Brev V',
        ':letter_v:',
        ':v:',
        'Regional Indikator Symbol Letter V'
    ],
    '🇼': [
        'Brev V',
        ':letter_w:',
        ':w:',
        'Regional Indikator Symbol Letter W'
    ],
    '🇽': [
        'Bogstav X',
        ':letter_x:',
        ':x:',
        'Regional Indikator Symbol Letter X'
    ],
    '🇾': [
        'Brev Y',
        ':letter_y:',
        ':y:',
        'Regional Indikator Symbol Letter Y'
    ],
    '🇿': [
        'Brev Z',
        ':letter_z:',
        ':z:',
        'Regional Indikator Symbol Letter Z'
    ],
    '💌': [
        'Kærlighed Brev',
        ':love_letter:',
        'Hjerte Konvolut',
        'Love Note',
        'brev med hjerte',
        'kærestebrev',
        'kærlighedsbrev'
    ],
    '🚮': [
        'Sæt kuld i sit stedsymbol',
        ':put_litter_in_bing_sign:',
        'Litter i Bin Log',
        'Sæt Litter I Papirkurv',
        'Person, Med Affald',
        'affald',
        'brug affaldsspanden',
        'skraldespand'
    ],
    '♿': [
        'Kørestol Symbol',
        ':wheelchair_symbol:',
        'Tilgængeligt Badeværelse',
        'handicap',
        'kørestol',
        'rullestol',
        'symbol for kørestol',
        'tilgængelighed'
    ],
    '🚹': [
        'Herre Symbol',
        ':mens_symbol:',
        'Herre Toilet',
        'Mand Restroom',
        'Mand WC',
        ':blue:',
        'herrer',
        'herretoilet',
        'toilet',
        'wc'
    ],
    '🚺': [
        'Dame Symbol',
        ':womens_symbol:',
        'Dame Toilet',
        'Kvinde Restroom',
        'Familie WC',
        ':purple:',
        ':pink:',
        'damer',
        'dametoilet',
        'toilet',
        'wc'
    ],
    '🚻': [
        'Toiletskilt',
        ':restroom:',
        'Badeværelse Skilt',
        'Signér Til Toilet',
        'WC Skilt',
        ':blue:',
        'toilet',
        'wc'
    ],
    '🚼': [
        'Babysymbol',
        ':baby_symbol:',
        'Baby Change Station',
        'Baby Skift Symbol',
        'Sygeplejerske',
        ':orange:',
        'baby',
        'babyskilt',
        'bleskift',
        'skifte'
    ],
    '🚾': [
        'Vand Lukning',
        ':wc:',
        'WC',
        'Toilet WC',
        ':blue:',
        'toilet'
    ],
    '⚠️': [
        'Advarselstegn',
        ':warning_sign:',
        'Alarm Symbol',
        ':yellow:',
        'advarsel',
        'advarselsskilt',
        'advarselstrekant'
    ],
    '🚸': [
        'Overførsel Af Børn',
        ':children_crossing:',
        'Kids Krydsning',
        'Kørsel Af Skole',
        ':yellow:',
        'børn',
        'børn krydser vej',
        'pas på børn'
    ],
    '🔅': [
        'Symbol For Lav Lysstyrke',
        ':low_brightness_symbol:',
        'Knappen Dæmp',
        'Formindsk Lysstyrke',
        'dæmpet lysstyrke',
        'lav lysstyrke'
    ],
    '🔆': [
        'Høj Lysstyrke Symbol',
        ':high_brightness_symbol:',
        'Forøg Lysstyrke',
        'Lyse Knap',
        'høj lysstyrke',
        'lysstyrke',
        'sol'
    ],
    '📳': [
        'Vibrationstilstand',
        ':vibration_mode:',
        'Telefon Hjerte',
        'Lydløs Tilstand',
        ':orange:',
        'mobil',
        'orange',
        'symbol',
        'vibration'
    ],
    '📴': [
        'Mobiltelefon Fra',
        ':mobile_phone_off:',
        ':orange:',
        'mobil',
        'mobil slået fra',
        'offline',
        'slukket'
    ],
    '〰️': [
        'Bølge',
        'Wavy Dash',
        ':wave:',
        'bølgestreg',
        'bølget',
        'tegn',
        'tegnsætning'
    ],
    '💱': [
        'Valutaveksling',
        ':currency_exchange:',
        'bank',
        'penge',
        'valuta',
        'veksling'
    ],
    '💲': [
        'Kraftige Dollartegn',
        ':dollar_symbol:',
        'Dollar',
        'Dollar Skilt',
        'dollartegn'
    ],
    '♻️': [
        'Genbrug',
        ':recycling_symbol:',
        'Genbrug Symbol',
        'Genbrug Logo',
        ':green:',
        'genbrugssymbol'
    ],
    '🔱': [
        'Trefork',
        ':trident_emblem:',
        'Pitchfork',
        'Trident',
        'havgud',
        'poseidon',
        'trefork-symbol'
    ],
    '📛': [
        'Navn Badge',
        ':name_badge:',
        'Tofu På Ild',
        'Navn Tag',
        'Brandmærke',
        'badge',
        'navn',
        'navneskilt',
        'skilt'
    ],
    '🔰': [
        'Japansk symbol for begyndere',
        ':japanese_symbol_beginner:',
        'Shoshinsha Mark',
        'Gult Grønt Skjold',
        ':green:',
        ':yellow:',
        'grønt og gult',
        'japansk begyndersymbol'
    ],
    '➰': [
        'Krøllet Løkke',
        ':curly_loop:',
        'Curling Loop',
        'Løkke',
        'krølle',
        'loop'
    ],
    '➿': [
        'Dobbelt Krøllet Løkke',
        ':double_curly_loop:',
        'Dobbelt Curling Loop',
        'Telefonsvarer',
        'dobbelt',
        'krølle',
        'løkke',
        'loop'
    ],
    '〽️': [
        'Del Alternationsmærke',
        ':part_alternation_mark:',
        'Læ',
        'McDonalds',
        'del',
        'japansk',
        'kommatering'
    ],
    '✳️': [
        'Otte Spoked Asterisk',
        ':eight_spoked_asterisk:',
        ':green:',
        '*',
        'asterisk',
        'ottetakket spids stjerne',
        'stjerne'
    ],
    '✴️': [
        'Otte Spids Sort Stjerne',
        ':eight_pointed_star:',
        'Orange Stjerne',
        'Otte Spids Stjerne',
        ':orange:',
        '*',
        'ottetakket stjerne',
        'stjerne'
    ],
    '❇️': [
        'Gnister',
        ':sparkle:',
        ':green:',
        '*',
        'funkle',
        'glimte'
    ],
    'Ⓜ️': [
        'Cirklet M',
        'Kredsløb Latin Capital Letter M',
        ':circled_m:',
        'Metro',
        ':blue:',
        'cirkel',
        'm',
        'm i cirkel'
    ],
    '🈁': [
        'Japansk Word-tegn Betydning Her',
        'Squared Katakana Koko',
        ':japanese_here:',
        'Her',
        'Bestemmelse',
        ':blue:',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk'
    ],
    '🈂️': [
        'Japansk tegn Betydning Service eller Service Charge',
        'Squared Katakana Sa',
        ':japanese_service:',
        ':blue:',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk',
        'serviceafgift'
    ],
    '🈷️': [
        'Japansk Skilt Betydning Månedlig Beløb',
        'Squared CJK Unified Ideograph-6708',
        ':japanese_monthly_amouny:',
        'Radikal 74',
        '月',
        ':orange:',
        'beløb',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk',
        'månedligt'
    ],
    '🈶': [
        'Japansk tegn betyder ikke Gratis for Charge',
        'Squared CJK Unified Ideograph-6709',
        ':japanese_own:',
        'Egen',
        '有',
        ':orange:',
        'betaling',
        'ideogram',
        'ikke gratis',
        'japansk',
        'knap',
        'kvadratisk'
    ],
    '🈯': [
        'Japansk Skilt Betydning Reserveret',
        'Kvadreret CJK Unified Ideograph-6307',
        ':japanese_reserved:',
        'Fingerpunkt',
        '指',
        ':green:',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk',
        'reserveret'
    ],
    '🉐': [
        'Japansk Tegn Betydning Bargain',
        'Cirklede Ideograph Fordel',
        ':japanese_acquire:',
        'Erhverv',
        '得',
        ':red:',
        'cirkulært',
        'ideogram',
        'japansk',
        'knap',
        'tilbud'
    ],
    '🈹': [
        'Japansk Tegn Betydning Rabat',
        'Squared CJK Unified Ideograph-5272',
        ':japanese_discount:',
        'Bargain Salg',
        '割',
        ':red:',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk',
        'rabat'
    ],
    '🈚': [
        'Japansk tegn betyder fri for betaling',
        'Squared CJK Unified Ideograph-7121',
        ':japanese_lacking:',
        'Mangler',
        '無',
        ':orange:',
        'gratis',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk'
    ],
    '🈲': [
        'Japansk Tegn Betydning Forbudt',
        'Kvadrerede CJK Unified Ideograph-7981',
        ':japanese_prohibited:',
        'Forbid',
        '禁',
        ':red:',
        'forbud',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk'
    ],
    '🉑': [
        'Japansk Tegn Betydning Acceptabel',
        'Circled Ideograph Accepter',
        ':japanese_accept:',
        'Accepter',
        ':orange:',
        'acceptabel',
        'cirkulært',
        'ideogram',
        'japansk',
        'knap'
    ],
    '🈸': [
        'Japansk Skilt Betydning Program',
        'Squared CJK Unified Ideograph-7533',
        ':japanese_application_form:',
        'Applikations Formular',
        'Abe',
        'Anmodning',
        '申',
        ':orange:',
        'anvendelse',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk'
    ],
    '🈴': [
        'Japansk Skilt Betydning Passing (Grad)',
        'Kvadreret CJK Unified Ideograph-5408',
        ':japanese_agreement:',
        'Aftale',
        '合',
        ':red:',
        'bestået',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk'
    ],
    '🈳': [
        'Japansk Skilt Betydning Ledig',
        'Kvadrerede CJK Unified Ideograph-7a7a',
        ':japanese_available:',
        'Tom og tilgængelig',
        '空',
        ':blue:',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk',
        'ledig'
    ],
    '㊗️': [
        'Japansk Tegn Betydning Tillykke',
        'Cirklet Ideograf Tillykke',
        ':japanese_congratulations:',
        ':red:',
        'cirkulært ideogram for lykønskning',
        'ideogram',
        'kinesisk',
        'lykønskning',
        'tillykke'
    ],
    '㊙️': [
        'Cirklet Ideograph Hemmelighed',
        ':japanese_secret:',
        'Japansk Skilt Betydende Hemmelighed',
        'Hemmelighed',
        ':red:',
        'cirkulær',
        'ideogram',
        'japansk',
        'knap'
    ],
    '🈺': [
        'Japansk tegn Betydning åben for erhvervslivet',
        'Squared CJK Unified Ideograph-55b6',
        ':japanese_open_for_business:',
        'Arbejde',
        '営',
        ':orange:',
        'åben',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk'
    ],
    '🈵': [
        'Japansk Skilt Betydning Full; Ingen Ledighed',
        'Squared CJK Unified Ideograph-6e80',
        ':japanese_full:',
        'Fuld',
        '満',
        ':red:',
        'ideogram',
        'japansk',
        'knap',
        'kvadratisk',
        'optaget'
    ],
    '🔘': [
        'Radioknap',
        ':radio_button:',
        'alternativknap',
        'knap'
    ],
    '🛑': [
        'Stop Signering',
        ':stop_sign:',
        'ottekantet Log',
        ':red:',
        'ottekant',
        'ottekantet',
        'skilt',
        'stop',
        'stopskilt'
    ],
    '⚕️': [
        'Medicinsk Symbol',
        ':medical_symbol:',
        'Aesculapius',
        'Asklepios',
        'Rod af Asclepius',
        'Personale i Aesculapius',
        'æskulap',
        'æskulapstav',
        'lægekunst',
        'lægevidenskab',
        'medicin',
        'medicinsymbol',
        'slange',
        'stav'
    ],
    '🛗': [
        'Elevator',
        ':elevator:',
        ':lift:',
        'Løft',
        'adgangsforhold',
        'handicapadgang',
        'handicapvenligt',
        'hejs',
        'tilgængelighed'
    ],
    '⚧️': [
        'Transkøns Symbol',
        ':transgender_sign:',
        'symbol for transkønnethed',
        'transkønnet'
    ],
    '♂️': [
        'Mand Signér',
        ':male_sign:',
        'Mand Symbol',
        'Mars Symbol',
        'mand',
        'mandesymbol',
        'mandetegn',
        'symbol',
        'tegn'
    ],
    '♀️': [
        'Kvindelig Signering',
        ':female_sign:',
        'Kvinde Symbol',
        'Venus Symbol',
        'kvinde',
        'kvindesymbol',
        'kvindetegn',
        'symbol',
        'tegn'
    ]
};
/*food and drinks*/
emojis_language[lang][6] = {
    '🍇': [
        'Druer',
        ':grapes:',
        'Drue',
        ':purple:',
        'frugt',
        'vin',
        'vindruer'
    ],
    '🍈': [
        'Melon',
        ':melon:',
        'Cantaloupe',
        'Honningdug',
        'Muskmelon',
        'frugt'
    ],
    '🍉': [
        'Vandmelon',
        ':watermelon:',
        ':red:',
        'frugt',
        'sommer'
    ],
    '🍊': [
        'Appelsin',
        ':tangerine:',
        'Mandarin',
        ':orange:',
        'citrus',
        'frugt'
    ],
    '🍋': [
        'Citron',
        ':lemon:',
        'Citronade',
        ':yellow:',
        'citrus',
        'frugt',
        'gul'
    ],
    '🍌': [
        'Banan',
        ':banana:',
        'Hisnit',
        ':yellow:',
        'frugt'
    ],
    '🍍': [
        'Ananas',
        ':pineapple:',
        'frugt'
    ],
    '🥭': [
        'Mango',
        ':mango:',
        'frugt',
        'tropisk'
    ],
    '🍎': [
        'Rød Æble',
        ':red_apple:',
        ':apple:',
        'Red Delicious Æble',
        ':red:',
        'æble',
        'frugt',
        'rød',
        'rødt æble'
    ],
    '🍏': [
        'Grønt Æble',
        ':green_apple:',
        ':apple:',
        'Golden Delicious Æble',
        'Bedstemor Smith Æble',
        ':green:',
        'æble',
        'frugt',
        'grøn'
    ],
    '🍐': [
        'Pære',
        ':pear:',
        'frugt'
    ],
    '🍑': [
        'Ferskner',
        ':peach:',
        'Bund',
        'Butt',
        ':orange:',
        ':pink:',
        'fersken',
        'frugt'
    ],
    '🍒': [
        'Kirsebær',
        ':cherry:',
        'Vild Kirsebær',
        ':red:',
        'frugt'
    ],
    '🍓': [
        'Jordbær',
        ':strawberry:',
        ':red:',
        'bær',
        'frugt'
    ],
    '🥝': [
        'Kiwifrugter',
        ':kiwi:',
        'Kinesisk Stikkelsbær',
        ':green:',
        'frugt',
        'kiwi',
        'kiwifrugt',
        'mad'
    ],
    '🍅': [
        'Tomat',
        ':tomato:',
        ':red:',
        'grøntsag'
    ],
    '🥥': [
        'Kokosnødder',
        ':coconut:',
        'Cocoanut',
        'kokos',
        'kokosnød',
        'palme'
    ],
    '🥑': [
        'Avokado',
        ':avocado:',
        ':green:',
        'avocado',
        'frugt',
        'mad'
    ],
    '🍆': [
        'Aubergine',
        ':eggplant:',
        ':aubergine:',
        'Phallisk',
        'Lilla Vegetabilske',
        ':purple:',
        'grøntsag'
    ],
    '🥔': [
        'Kartoffel',
        ':potato:',
        'Bagt Kartoffel',
        'Idaho Kartoffel',
        'grøntsag',
        'mad',
        'rodfrugt'
    ],
    '🥕': [
        'Gulerod',
        ':carrot:',
        ':orange:',
        'grøntsag',
        'mad',
        'rodfrugt'
    ],
    '🌽': [
        'Øre af majs',
        ':ear_of_corn:',
        'Majs',
        'Corn On The Cob',
        'majskolbe'
    ],
    '🌶️': [
        'Hot Peber',
        ':hot_pepper:',
        'Chili Peber',
        'Krydderier',
        ':red:',
        'chili',
        'grøntsag',
        'mad',
        'peber',
        'plante',
        'stærk'
    ],
    '🥒': [
        'Agurk',
        ':cucumber:',
        'Drueagurker',
        'Pickle',
        ':green:',
        'grøntsag',
        'mad'
    ],
    '🥬': [
        'Bladtræ Grøn',
        ':leafy_green:',
        'Bok Choy',
        'Kinesisk kål',
        'Cos Lettuce',
        'Romaine Salat',
        'Leafy Greens',
        ':green:',
        'bladgrønt',
        'grønkål',
        'kål',
        'pak choi',
        'salat'
    ],
    '🥦': [
        'Broccoli',
        ':broccoli:',
        ':green:',
        'grøntsag',
        'kål'
    ],
    '🍋‍🟩': [
        'Lime',
        ':lime:',
        ':green:',
        'citrus',
        'citrusfrugt',
        'cocktail',
        'forfriskende',
        'frugt',
        'grøn',
        'juice',
        'margarita',
        'mojito',
        'pynt',
        'salsa',
        'sur',
        'surhed',
        'syrlig',
        'tequila',
        'troperne',
        'tropisk'
    ],
    '🫜': [
        'Rodfrugt',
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
        'grøntsag',
        'have',
        'majroe',
        'rod',
        'roe'
    ],
    '🍄': [
        'Svamp',
        ':mushroom:',
        'Shroom',
        'Toadstool',
        'fluesvamp',
        'plante'
    ],
    '🍄‍🟫': [
        'Brun svamp',
        ':brown_mushroom:',
        'Mushroom',
        'Shroom',
        'Toadstool',
        ':brown:',
        'grøntsag',
        'ingrediens på pizza',
        'mad',
        'natur',
        'paddehat',
        'pizzaingrediens',
        'portobello',
        'svamp',
        'trøffel',
        'vegetar',
        'vegetarisk'
    ],
    '🥜': [
        'Jordnødder',
        ':peanuts:',
        'Nødder',
        ':brown:',
        'jordnød',
        'nød',
        'peanut',
        'peanuts',
        'snack'
    ],
    '🌰': [
        'Kastanje',
        ':chestnut:',
        'Acorn',
        'Møtrik',
        ':brown:',
        'plante'
    ],
    '🍞': [
        'Brød',
        ':bread:',
        'Loaf Af Brød',
        ':brown:',
        'bage',
        'toastbrød'
    ],
    '🥐': [
        'Croissant',
        ':croissant:',
        ':brown:',
        'brød',
        'fransk',
        'mad',
        'morgenbrød',
        'morgenmad'
    ],
    '🥖': [
        'Baguette Brød',
        ':baguette_bread:',
        'Fransk Brød',
        'Baguette',
        ':brown:',
        'brød',
        'flute',
        'franskbrød',
        'mad'
    ],
    '🥨': [
        'Kringle',
        ':pretzel:',
        ':brown:',
        'bager',
        'saltkringle'
    ],
    '🥯': [
        'Bagel',
        ':bagel:',
        ':brown:',
        'bagværk'
    ],
    '🥞': [
        'Pandekager',
        ':pancakes:',
        'Kløe per',
        'Hotcakes',
        ':yellow:',
        'crêpe',
        'mad',
        'pandekage'
    ],
    '🧀': [
        'Ost Kile',
        ':cheese_wedge:',
        'Ost',
        ':yellow:',
        'et stykke ost'
    ],
    '🍖': [
        'Kød på knogle',
        ':meat_on_bone:',
        'BBQ',
        'Grill',
        'Manga Kød',
        ':red:',
        'kød',
        'kødben'
    ],
    '🍗': [
        'Kyllingelår',
        ':poultry_leg:',
        'Trommeskind',
        'Tyrkiet Ben',
        ':red:',
        'fjerkræ',
        'kalkun',
        'kylling',
        'mad'
    ],
    '🥩': [
        'Klip af kød',
        ':cut_of_meat:',
        'Kød',
        'Bøf',
        ':red:',
        'kødudskæring',
        'kotelet',
        'lammekotelet',
        'rødt kød',
        'svinekotelet'
    ],
    '🥓': [
        'Bacon',
        ':bacon:',
        'Rashers',
        ':red:',
        'gris',
        'kød',
        'mad',
        'svinekød'
    ],
    '🍔': [
        'Hamburger',
        ':hamburger:',
        'Burger',
        'Osteburger',
        'mad'
    ],
    '🍟': [
        'Franske Frier',
        ':french_fries:',
        'Chips',
        'Frier',
        'McDonalds Fries',
        ':yellow:',
        'fastfood',
        'pomfrit',
        'pomfritter',
        'pommes frites'
    ],
    '🍕': [
        'Pizza',
        ':pizza:',
        'Pepperoni Pizza',
        'Skive af Pizza',
        ':red:',
        'mad',
        'pizzastykke',
        'stykke pizza'
    ],
    '🌭': [
        'Varm Hund',
        ':hot_dog:',
        'Hotdog',
        'Pølse',
        ':red:',
        'frankfurter'
    ],
    '🥪': [
        'Sandwich',
        ':sandwich:',
        'brød'
    ],
    '🌮': [
        'Taco',
        ':taco:',
        'mexicansk'
    ],
    '🌯': [
        'Burrito',
        ':burrito:',
        'Ombryd',
        'mexicansk',
        'wrap'
    ],
    '🥙': [
        'Fyldt Fladbrød',
        ':stuffed_flatbread:',
        'Doner Kebab',
        'Gyro',
        'Shawarma',
        'Pita Sandwich',
        'falafel',
        'fladbrød',
        'fyld',
        'fyldt pitabrød',
        'gyros',
        'kebab',
        'mad',
        'pita',
        'pitabrød'
    ],
    '🍳': [
        'Madlavning',
        ':cooking:',
        'Morgenmad',
        'Stegt Æg',
        'Fryser Pan',
        'æg',
        'spejlæg',
        'stegepande',
        'stegepande med æg'
    ],
    '🥘': [
        'Lavt fødevaregande',
        ':shallow_pan_of_food:',
        'Paella',
        'Pan af mad',
        'mad',
        'pande',
        'pande med mad',
        'pandestegt',
        'steger'
    ],
    '🍲': [
        'Krukke med mad',
        ':pot_of_food:',
        'Skål Med Fødevarer',
        'Suppe',
        'Gryde',
        'gryde med mad',
        'gryderet'
    ],
    '🥣': [
        'Skål med ske',
        ':bowl_with_spoon:',
        'Kornskål',
        'havregrød',
        'morgenmad',
        'mysli',
        'skål',
        'ske i skål'
    ],
    '🥗': [
        'Grøn Salat',
        ':green_salad:',
        'Salat',
        ':green:',
        'grøn',
        'mad'
    ],
    '🍿': [
        'Popcorn',
        ':popcorn:',
        'Popping Majs',
        'biograf',
        'film'
    ],
    '🧂': [
        'Salt',
        ':salt:',
        'Salt Shaker',
        ':white:',
        'krydderi',
        'saltbøsse'
    ],
    '🥫': [
        'Dåse Mad',
        ':canned_food:',
        'Dåse af mad',
        'Tin Dåse',
        'Tinned Mad',
        'dåse',
        'dåsemad',
        'konserves'
    ],
    '🍱': [
        'Bento Boks',
        ':bento_box:',
        'Frokost Boks',
        'bento',
        'bentoboks',
        'boks',
        'sushi',
        'sushiboks'
    ],
    '🍘': [
        'Ris Cracker',
        ':rice_cracker:',
        'Cracker',
        'kiks',
        'mad',
        'riskiks'
    ],
    '🍙': [
        'Ris Kugle',
        ':rice_ball:',
        'Onigiri',
        'japansk',
        'mad',
        'ris',
        'riskugle'
    ],
    '🍚': [
        'Tilberedt Ris',
        ':cooked_rice:',
        'Kogt Ris',
        'Ris',
        'Skål Af Ris',
        'Dampet Ris',
        'restaurant',
        'skål ris'
    ],
    '🍛': [
        'Karry Ris',
        ':curry_rice:',
        'Karry',
        'Indisk Mad',
        'Karry og ris',
        'karryret',
        'ris',
        'ris og karry'
    ],
    '🍜': [
        'Steamingskål',
        ':steaming_bowl:',
        'Nudler',
        'Nudler Med Chopsticks',
        'Ramen',
        'ramen-nudler',
        'restaurant',
        'skål nudler'
    ],
    '🍝': [
        'Spaghetti',
        ':spaghetti:',
        'Pastaprodukter',
        'pasta',
        'restaurant'
    ],
    '🍠': [
        'Brændt Sød Kartoffel',
        ':roasted_sweet_potato:',
        'Sød Kartoffel',
        'Yams',
        'kartoffel',
        'sød',
        'stegt'
    ],
    '🍢': [
        'Uden',
        ':oden:',
        'Kebab',
        'Skewer',
        'fisk',
        'grillspyd',
        'mad',
        'mad på spyd',
        'pind',
        'skaldyr',
        'spyd'
    ],
    '🍣': [
        'Sushi',
        ':sushi:',
        'Sashimi',
        'Seafood',
        ':pink:',
        'mad',
        'nigiri',
        'sushi-restaurant'
    ],
    '🍤': [
        'Stegt Rejer',
        ':fried_shrimp:',
        'Stegt Prawn',
        'Rejer Tempura',
        'dybstegt reje',
        'reje',
        'skaldyr'
    ],
    '🍥': [
        'Fisk kage med hvirvel',
        ':fish_cake_with_swirl:',
        'Fiskekage',
        'Pink Swirl',
        'fiskekage med spiral'
    ],
    '🥮': [
        'Måne Kage',
        ':moon_cake:',
        'Månekage',
        'efterår',
        'festival',
        'kage',
        'yuèbǐng'
    ],
    '🍡': [
        'Dango',
        ':dango:',
        'Dessert Stick',
        'Pink White Green Balls',
        'is',
        'iskugler',
        'japansk',
        'spyd'
    ],
    '🥟': [
        'Dumpling',
        ':dumpling:',
        'Empanada',
        'Pierogi',
        'gyōza',
        'jiaozi',
        'potsticker'
    ],
    '🥠': [
        'Lykkekage',
        ':fortune_cookie:',
        'spådom'
    ],
    '🥡': [
        'Takeout Boks',
        ':takeout_box:',
        'Kinesisk Food Box',
        'Oyster Pail',
        'china box',
        'kinaboks',
        'kinesisk takeaway',
        'takeaway'
    ],
    '🍦': [
        'Blød Is',
        ':soft_ice_cream:',
        'Whippy',
        'Blød Server',
        'is',
        'softice'
    ],
    '🍧': [
        'Barberet Is',
        ':shaved_ice:',
        'Sne Kone',
        'is',
        'isdessert',
        'slush ice',
        'slushice',
        'snow cone'
    ],
    '🍨': [
        'Is',
        ':ice_cream:',
        'Skål Af Is',
        'Dessert',
        'isdessert'
    ],
    '🍩': [
        'Tørrede',
        ':doughnut:',
        'Donut',
        'dessert',
        'kage'
    ],
    '🍪': [
        'Småkage',
        ':cookie:',
        'Kiks',
        'Chokolade Chip Cookie',
        ':brown:',
        'cookie',
        'kage'
    ],
    '🎂': [
        'Fødselsdag Kage',
        ':birthday_cake:',
        'Fødselsdag',
        'Kage',
        'Kage Med Stearinlys',
        'dessert',
        'fødselsdagskage',
        'lagkage',
        'til lykke',
        'tillykke'
    ],
    '🍰': [
        'Genkage',
        ':shortcake:',
        'Kage',
        'Stykke Af Kage',
        'Jordbær Shortcake',
        'et stykke kage',
        'lagkage'
    ],
    '🧁': [
        'Cupcake',
        ':cupcake:',
        'Fe Kage',
        'bagværk',
        'dessert',
        'kage',
        'kager',
        'muffin'
    ],
    '🥧': [
        'Tærte',
        ':pie:',
        'dessert',
        'fyld',
        'kage',
        'linse'
    ],
    '🍫': [
        'Chokolade Bar',
        ':chocolate_bar:',
        'Slik Bar',
        'Chokolade',
        ':brown:',
        'et stykke chokolade'
    ],
    '🍬': [
        'Slik',
        ':candy:',
        'Lolly',
        'Sød',
        'bolsje'
    ],
    '🍭': [
        'Slikkepind',
        ':lollipop:',
        'Sucker',
        'slik'
    ],
    '🍮': [
        'Dessert',
        ':custard:',
        'Creme Caramel',
        'Man',
        'Budding'
    ],
    '🍯': [
        'Honning Pot',
        ':honey_pot:',
        'Honning',
        'Gryde',
        ':yellow:',
        'bjørn',
        'honningkrukke',
        'krukke honning',
        'Peter Plys'
    ],
    '🍼': [
        'Baby Flaske',
        ':baby_bottle:',
        'Flaskefoder',
        'flaske',
        'mælk',
        'sutteflaske'
    ],
    '🥛': [
        'Glas af mælk',
        ':glass_of_milk:',
        'Mælk',
        ':white:',
        'drik',
        'drikke',
        'glas'
    ],
    '☕': [
        'Varmt Drikkevarer',
        ':hot_beverage:',
        'Kaffe',
        'Espresso',
        'Varmt Chokolade',
        'Te',
        'dampende',
        'drik',
        'drikkevare',
        'kakao',
        'varm'
    ],
    '🍵': [
        'Teacup Uden Håndtag',
        ':green_tea:',
        'Grøn Te',
        'Matcha',
        'Matcha Grøn Te',
        ':green:',
        'kop',
        'te',
        'tekrus',
        'varm te'
    ],
    '🍶': [
        'Sake',
        ':sake:',
        'Flaske',
        'Ris Vin',
        'Sake Flaske og Cup',
        'flaske sake',
        'sakeflaske',
        'sakekop'
    ],
    '🍾': [
        'Flaske med popping Cork',
        ':champagne:',
        'Fejring',
        'Champagne',
        'Mousserende Vin',
        'bar',
        'bobler',
        'cava',
        'drik',
        'flaske',
        'flaske med flyvende prop',
        'prop'
    ],
    '🍷': [
        'Vin Glas',
        ':wine_glass:',
        'Alkohol',
        'Rødvin',
        'Vin',
        'et glas vin',
        'glas',
        'hvidvin',
        'vinglas'
    ],
    '🍸': [
        'Cocktail Glas',
        ':cocktail_glass:',
        'Cocktail',
        'Martini',
        'cocktailglas'
    ],
    '🍹': [
        'Tropisk Drik',
        ':tropical_drink:',
        'Frugt Punch',
        'Tiki Drik',
        'cocktail',
        'tropisk drink'
    ],
    '🍺': [
        'Øl Krus',
        ':beer_mug:',
        'Øl',
        'Øl Stein',
        ':yellow:',
        'fadøl',
        'krus',
        'ølglas',
        'ølkrus'
    ],
    '🍻': [
        'Knipper Øl Krus',
        ':clinking_beer_mugs:',
        'Øl',
        'Hilsen',
        'fadøl',
        'krus',
        'krus øl',
        'ølglas',
        'ølkrus',
        'skål',
        'skålende ølkrus'
    ],
    '🥂': [
        'Knipper Briller',
        ':clinking_glasses:',
        'Fejring',
        'Champagne Briller',
        'Hilsen',
        'champagne',
        'drikke',
        'glas',
        'skål',
        'skåle'
    ],
    '🥃': [
        'Tumbler Glas',
        ':tumbler_glass:',
        'Bourbon',
        'Liquor',
        'Rum',
        'Whiskey',
        'Whisky',
        'fladbundet glas',
        'shotglas',
        'shots',
        'spiritus',
        'sprut'
    ],
    '🥤': [
        'Kop med Straw',
        ':cup_with_straw:',
        'Milkshake',
        'Smoothie',
        'Soda Pop',
        'Blød Drik',
        'bæger',
        'bæger med sugerør',
        'glas med sugerør',
        'sugerør'
    ],
    '🥢': [
        'Spisepinde',
        ':chopsticks:',
        'asiatisk'
    ],
    '🍽️': [
        'Gaffel og kniv med plade',
        ':fork_and_knife_with_plate:',
        'Middag',
        ':white:',
        ':gray:',
        ':grey:',
        'gaffel',
        'kniv',
        'kniv og gaffel med tallerken',
        'madlavning',
        'tallerken'
    ],
    '🍴': [
        'Gafler og kniv',
        ':fork_and_knife:',
        'Bestik',
        'Kniv Og Gaffel',
        'Sølvvarer',
        ':gray:',
        ':grey:',
        'gaffel',
        'kniv',
        'mad',
        'madlavning',
        'menu',
        'restaurant',
        'spise',
        'sulten'
    ],
    '🥄': [
        'Ske',
        ':spoon:',
        ':gray:',
        ':grey:',
        'bestik'
    ],
    '🧄': [
        'Hvidløg',
        ':garlic:',
        'smag'
    ],
    '🧅': [
        'Løg',
        ':onion:',
        'give smag',
        'smag'
    ],
    '🧇': [
        'Vaffel',
        ':waffle:',
        'jern',
        'ubeslutsom',
        'vaffeljern'
    ],
    '🧆': [
        'Falafel',
        ':falafel:',
        'kikært',
        'kødbolle'
    ],
    '🧈': [
        'Smør',
        ':butter:',
        'mejeriprodukt'
    ],
    '🦪': [
        'Østers',
        ':oyster:',
        'dykke',
        'gourmet',
        'perle'
    ],
    '🧃': [
        'Drikkeboks',
        ':beverage_box:',
        'Juice Boks',
        'brik',
        'juice',
        'juicebrik'
    ],
    '🧉': [
        'Mate Drik',
        ':mate_drink:',
        'Chimarraţo',
        'Cimarrón',
        'Yerba- Mate',
        'Argentina',
        'drik',
        'mate'
    ],
    '🫒': [
        'Oliven',
        ':olive:',
        ':green:',
        'gren',
        'mad',
        'olie'
    ],
    '🫐': [
        'Blåbær',
        ':blueberries:',
        ':blue:',
        'bær',
        'blå',
        'frugt',
        'mad',
        'solbær'
    ],
    '🫑': [
        'Klokke Peber',
        ':bell_pepper:',
        ':green:',
        'grøn peber',
        'grøntsag',
        'mad',
        'paprika',
        'peber',
        'peberfrugt'
    ],
    '🫓': [
        'Fladbrød',
        ':flatbread:',
        'arepas',
        'lavash',
        'mad',
        'naan',
        'nan',
        'pita',
        'pitabrød'
    ],
    '🫔': [
        'Tamales',
        ':tamale:',
        'Tamal',
        'mad',
        'mexicansk',
        'wraps'
    ],
    '🫕': [
        'Fondue',
        ':fondue:',
        'chokolade',
        'gryde',
        'ost',
        'schweizisk',
        'smeltet'
    ],
    '🧋': [
        'Boble Te',
        ':boba:',
        'Boba',
        'bobler',
        'boblete',
        'bubble tea',
        'mad',
        'mælk',
        'perler',
        'te'
    ],
    '🧊': [
        'Isterning',
        ':ice_cube:',
        'is',
        'isbjerg',
        'kold'
    ],
    '🫘': [
        'Bønner',
        'Flatulence',
        ':beans:',
        'Kaffebønner',
        'Spill the beans',
        'bælgfrugt',
        'kidney',
        'lille',
        'mad',
        'små'
    ],
    '🫗': [
        'Farvning Flydende',
        ':puring_liquid:',
        'Perledrik Drikke',
        'Vand',
        'drik',
        'glas',
        'hælde',
        'spilde',
        'tom',
        'uheld',
        'ups'
    ]
};
/*flags*/
emojis_language[lang][7] = {
    '🏁': [
        'Snydt Flag',
        ':chequered_flag:',
        'Checkeret Flag',
        'Gitter Pige',
        'Racing Flag',
        ':black:',
        ':white:',
        'flag',
        'mål',
        'motorsport',
        'ternet'
    ],
    '🚩': [
        'Trekantet Flag',
        ':triangular_flag:',
        'Markér på pol',
        'Rød Flag',
        'Trekantet flag på indlæg',
        ':red:',
        'flag',
        'golf',
        'post'
    ],
    '🎌': [
        'Krydsede Flag',
        ':crossed_flags:',
        'To Flag',
        'fejring',
        'japanske flag',
        'kryds',
        'to krydsede flag'
    ],
    '🏴': [
        'Sort Flag',
        ':black_flag:',
        'Bølger Sort Flag',
        ':black:',
        'blafrende'
    ],
    '🏳️': [
        'Hvid Flag',
        ':white_flag:',
        'Bølger Hvid Flag',
        ':white:',
        'blafrende',
        'hvidt flag'
    ],
    '🏳️‍🌈': [
        'Regnbue Flag',
        ':rainbow_flag:',
        'Pride Flag',
        'LGBT',
        'LGBTQIA+',
        'Gay',
        'Transkøn',
        'Lesbian',
        'Aseksuel',
        'Queer',
        'lgbtq',
        'pride',
        'regnbue',
        'regnbueflag'
    ],
    '🏳️‍⚧️': [
        'Transkøns Flag',
        ':transgender_flag:',
        'Blå, Pink, og hvid flag',
        'Trans Flag',
        'Blue',
        'Pink',
        'flag',
        'transkønnet'
    ],
    '🏴‍☠️': [
        'Pirat Flag',
        ':pirate_flag:',
        'Jolly Roger',
        ':black:',
        'Corsair',
        'Privateer',
        'Buccaneer',
        'pirat',
        'piratflag',
        'plyndre',
        'skat',
        'sørøver',
        'sørøverflag'
    ],
    '🇺🇳': [
        'De Forenede Nationers flag',
        ':un:',
        'Flag: Forenede Nationer'
    ],
    '🇪🇺': [
        'Den Europæiske Unions flag',
        ':eu:',
        'Flag: Den Europæiske Union',
        'EU Flag'
    ],
    '🇦🇨': [
        'Flag af Ascension Island',
        ':ac:'
    ],
    '🇦🇩': [
        'Andorras flag',
        ':ad:',
        'Andorran Flag'
    ],
    '🇦🇪': [
        'De Forenede Arabiske Emiraters flag',
        ':ae:',
        'Emirati Flag',
        'Forenede Arabiske Emirater Flag'
    ],
    '🇦🇫': [
        'Flag i Afghanistan',
        ':af:',
        'Afghan Flag'
    ],
    '🇦🇬': [
        'Markering af Antigua & Barbuda',
        ':ag:'
    ],
    '🇦🇮': [
        'Markering af Anguilla',
        ':ai:',
        'Anguillansk Flag'
    ],
    '🇦🇱': [
        'Flag i Albanien',
        ':al:',
        'Albansk Flag'
    ],
    '🇦🇲': [
        'Markering af Armenien',
        ':am:',
        'Armenien Flag'
    ],
    '🇦🇴': [
        'Angolas flag',
        ':ao:',
        'Angolansk Flag'
    ],
    '🇦🇶': [
        'Flag af Antarktis',
        ':aq:',
        'Antarktiske Flag'
    ],
    '🇦🇷': [
        'Argentinas flag',
        ':ar:',
        'Argentinsk Flag'
    ],
    '🇦🇸': [
        'Markering af Amerikansk Samoa',
        ':as:',
        'American Samoan Flag'
    ],
    '🇦🇹': [
        'Flag i Østrig',
        ':at:',
        'Austrian Flag'
    ],
    '🇦🇺': [
        'Flag i Australien',
        ':au:',
        'Aussie Flag',
        'Australsk Flag'
    ],
    '🇦🇼': [
        'Arubas flag',
        ':aw:',
        'Aruban Flag'
    ],
    '🇦🇽': [
        'Flagene på de øer, der er beliggende i det franske land',
        ':ax:',
        'Bland Flag'
    ],
    '🇦🇿': [
        'Aserbajdsjans flag',
        ':az:',
        'Aserbajdsjansk Flag'
    ],
    '🇧🇦': [
        'Flag i Bosnien-Hercegovina',
        ':ba:'
    ],
    '🇧🇧': [
        'Markering af Barbados',
        ':bb:',
        'Barbadiansk Flag',
        'Bajansk Flag'
    ],
    '🇧🇩': [
        'Bangladeshs flag',
        ':bd:',
        'Bangladeshi Flag'
    ],
    '🇧🇪': [
        'Belgiens flag',
        ':be:',
        'Belgisk Flag'
    ],
    '🇧🇫': [
        'Flag af Burkina Faso',
        ':bf:',
        'Burkinabe Flag'
    ],
    '🇧🇬': [
        'Bulgariens flag',
        ':bg:',
        'Bulgarsk Flag'
    ],
    '🇧🇭': [
        'Flag Bahrain',
        ':bh:',
        'Bahrani Flag',
        'Bahrainsk Flag'
    ],
    '🇧🇮': [
        'Burundis flag',
        ':bi:',
        'Burundian Flag'
    ],
    '🇧🇯': [
        'Benins flag',
        ':bj:',
        'Beninesisk Flag'
    ],
    '🇧🇱': [
        'Flag af Sankt Bartheţlemy',
        ':bl:',
        'Flag: St. Bartheślemy'
    ],
    '🇧🇲': [
        'Bermudas flag',
        ':bm:',
        'Bermudan Flag'
    ],
    '🇧🇳': [
        'Flag af Brunei',
        ':bn:',
        'Bruneiansk Flag'
    ],
    '🇧🇴': [
        'Flag af Bolivia',
        ':bo:',
        'Bolivian Flag'
    ],
    '🇧🇶': [
        'Flag i Caribien Holland',
        ':bq:',
        'Bonaire'
    ],
    '🇧🇷': [
        'Brasiliens flag',
        ':br:',
        'Brasiliansk Flag'
    ],
    '🇧🇸': [
        'Flag af Bahamas',
        ':bs:',
        'Bahamansk Flag'
    ],
    '🇧🇹': [
        'Bhutans flag',
        ':bt:',
        'Bhutansk Flag'
    ],
    '🇧🇻': [
        'Flag af Bouvet Island',
        ':bv:',
        'Flag: Bouvet Island'
    ],
    '🇧🇼': [
        'Flag af Botswana',
        ':bw:',
        'Batswana Flag'
    ],
    '🇧🇾': [
        'Flag i Belarus',
        ':by:',
        'Hviderussisk Flag'
    ],
    '🇧🇿': [
        'Markering af Belize',
        ':bz:',
        'Belizean Flag'
    ],
    '🇨🇦': [
        'Canadas flag',
        'Canadisk Flag',
        ':ca:'
    ],
    '🇨🇨': [
        'Flag på Cocos (Keeling) Islands',
        ':cc:'
    ],
    '🇨🇩': [
        'Flag of Congo - Kinshasa',
        ':cd:'
    ],
    '🇨🇫': [
        'Den Centralafrikanske Republiks flag',
        ':cf:',
        'Centralafrikansk Flag'
    ],
    '🇨🇬': [
        'Flag Congo - Brazzaville',
        ':cg:'
    ],
    '🇨🇭': [
        'Markering af Schweiz',
        ':ch:',
        'Røde Kors',
        'Schweizisk Flag'
    ],
    '🇨🇮': [
        'Markering af Elfenbenskysten',
        ':ci:',
        'Flag: Côte d’Ivoire'
    ],
    '🇨🇰': [
        'Markering af Cookøerne',
        ':ck:',
        'Kok Islander Flag'
    ],
    '🇨🇱': [
        'Chiles flag',
        ':cl:',
        'Chilensk Flag'
    ],
    '🇨🇲': [
        'Flag af Cameroun',
        ':cm:',
        'Camerounsk Flag'
    ],
    '🇨🇳': [
        'Markering af Kina',
        ':cn:',
        'Kinesisk Flag'
    ],
    '🇨🇴': [
        'Colombias flag',
        ':co:',
        'Colombiansk Flag'
    ],
    '🇨🇵': [
        'Flag af Clipperton Island',
        ':cp:',
        'Flag: Clipperton Island'
    ],
    '🇨🇷': [
        'Markering af Costa Rica',
        ':cr:',
        'Costa Rica Flag'
    ],
    '🇨🇺': [
        'Cubas flag',
        ':cu:',
        'Cubansk Flag'
    ],
    '🇨🇻': [
        'Kap Verdes flag',
        ':cv:',
        'Kap Verdisk Flag'
    ],
    '🇨🇼': [
        'Markering af Curaçao',
        ':cw:',
        'Curaçaoan Flag'
    ],
    '🇨🇽': [
        'Juleøens flag',
        ':cx:',
        'Christmas Island Flag'
    ],
    '🇨🇾': [
        'Cyperns flag',
        ':cy:',
        'Cypriotisk Flag'
    ],
    '🇨🇿': [
        'Markering af Tjekkiet',
        ':cz:',
        'Tjekkisk Flag'
    ],
    '🇩🇪': [
        'Tysk flag',
        ':de:',
        'Deutsch Flag'
    ],
    '🇩🇬': [
        'Markering af Diego Garcia',
        ':dg:',
        'Flag: Diego Garcia'
    ],
    '🇩🇯': [
        'Flag Djibouti',
        ':dj:',
        'Djibouti Flag',
        'Djiboutian Flag'
    ],
    '🇩🇰': [
        'Danmarks flag',
        ':dk:',
        'Dansk Flag'
    ],
    '🇩🇲': [
        'Markering af Dominica',
        ':dm:'
    ],
    '🇩🇴': [
        'Den Dominikanske Republiks flag',
        ':do:',
        'Dom Rep Flag',
        'Dominikanske Flag'
    ],
    '🇩🇿': [
        'Markering af Algeriet',
        ':dz:',
        'Algerian Flag'
    ],
    '🇪🇦': [
        'Ceuta & Melillas flag',
        ':ea:',
        'Flag af Melilla',
        'Ceuta flag.',
        'Flag: Ceuta & Melilla'
    ],
    '🇪🇨': [
        'Ecuadors flag',
        ':ec:',
        'Ecuadorian Flag'
    ],
    '🇪🇪': [
        'Estlands flag',
        ':ee:',
        'Estisk Flag'
    ],
    '🇪🇬': [
        'Egyptens flag',
        ':eg:',
        'Egyptisk Flag'
    ],
    '🇪🇭': [
        'Markering af Vestsahara',
        ':eh:',
        'Vestsaharansk Flag'
    ],
    '🇪🇷': [
        'Eritreas flag',
        ':er:',
        'Eritrean Flag'
    ],
    '🇪🇹': [
        'Etiopiens flag',
        ':et:',
        'Ethiopian Flag'
    ],
    '🇪🇸': [
        'Spaniens flag',
        ':es:',
        'Spansk Flag'
    ],
    '🇫🇮': [
        'Finlands flag',
        ':fi:',
        'Finsk Flag'
    ],
    '🇫🇯': [
        'Fijis flag',
        ':fj:',
        'Fijian Flag'
    ],
    '🇫🇰': [
        'Flag på Falklandsøerne',
        ':fk:',
        'Falklander Flag'
    ],
    '🇫🇲': [
        'Flag af Mikronesien',
        ':fm:',
        'Mikronesisk Flag'
    ],
    '🇫🇴': [
        'Flag på Færøerne',
        ':fo:',
        'Faroe Islander Flag'
    ],
    '🇫🇷': [
        'Frankrigs flag',
        ':fr:',
        'Fransk Flag'
    ],
    '🇬🇦': [
        'Gabons flag',
        ':ga:',
        'Gabonesisk Flag'
    ],
    '🇬🇧': [
        'Det Forenede Kongeriges flag',
        ':gb:',
        'Britisk Flag',
        'Det Forenede Kongerige',
        'Union Jack',
        'UK'
    ],
    '🏴󠁧󠁢󠁥󠁮󠁧󠁿': [
        'Flag of England',
        ':england:',
        'St Georges Cross',
        'English Flag'
    ],
    '🏴󠁧󠁢󠁷󠁬󠁳󠁿': [
        'Flag of Wales',
        ':wales:',
        'Welsh Flag',
        'Red Dragon',
        'Baner Cymru',
        'Y Ddraig Goch'
    ],
    '🏴󠁧󠁢󠁳󠁣󠁴󠁿': [
        'Flag of Scotland',
        ':scotland:',
        'Scottish Flag',
        'St Andrews Cross',
        'Saltire'
    ],
    '🇬🇩': [
        'Grenadas flag',
        ':gd:',
        'Grenadisk Flag'
    ],
    '🇬🇪': [
        'Georgiens flag',
        ':ge:',
        'Georgisk Flag'
    ],
    '🇬🇫': [
        'Fransk Guyanas flag',
        ':gf:',
        'Fransk Guineansk Flag'
    ],
    '🇬🇬': [
        'Flag af Guernsey',
        ':gg:',
        'Guernsey Flag'
    ],
    '🇬🇭': [
        'Markering af Ghana',
        ':gh:',
        'Ghanisk Flag'
    ],
    '🇬🇮': [
        'Gibraltars flag',
        ':gi:',
        'Gibraltarisk Flag'
    ],
    '🇬🇱': [
        'Grønlands flag',
        ':gl:',
        'Greenlandic Flag'
    ],
    '🇬🇲': [
        'Markering af Gambia',
        ':gm:',
        'Gambian Flag'
    ],
    '🇬🇳': [
        'Markering af Guinea',
        ':gn:',
        'Guinean Flag'
    ],
    '🇬🇵': [
        'Markering af Guadeloupe',
        ':gp:',
        'Guadeloupean Flag'
    ],
    '🇬🇶': [
        'Ækvatorialguineas flag',
        ':gq:',
        'Equatorial Guinean Flag',
        'Equatoguineansk Flag'
    ],
    '🇬🇷': [
        'Grækenlands flag',
        ':gr:',
        'Græsk Flag'
    ],
    '🇬🇸': [
        'Flag South Georgia & South Sandwich Islands',
        ':gs:'
    ],
    '🇬🇹': [
        'Guatemalas flag',
        ':gt:',
        'Guatemalan Flag'
    ],
    '🇬🇺': [
        'Guams flag',
        ':gu:',
        'Guamansk Flag',
        'Chamorro Flag'
    ],
    '🇬🇼': [
        'Guinea-Bissaus flag',
        ':gw:',
        'Guinea-Bissau Flag'
    ],
    '🇬🇾': [
        'Guyanas flag',
        ':gy:',
        'Guyansk Flag'
    ],
    '🇭🇰': [
        'Flag af Hong Kong SAR Kina',
        ':hk:',
        'Hong Kong Flag'
    ],
    '🇭🇲': [
        'Flag of Heard & McDonald Islands',
        ':hm:',
        'Flag: Heard & McDonald Islands'
    ],
    '🇭🇳': [
        'Markering af Honduras',
        ':hn:',
        'Honduransk Flag'
    ],
    '🇭🇷': [
        'Kroatiens flag',
        ':hr:',
        'Kroatisk Flag'
    ],
    '🇭🇹': [
        'Markering af Haiti',
        ':ht:',
        'Haitian Flag'
    ],
    '🇭🇺': [
        'Ungarns flag',
        ':hu:',
        'Ungarsk Flag'
    ],
    '🇮🇨': [
        'De Kanariske Øers flag',
        ':ic:'
    ],
    '🇮🇩': [
        'Markering af Indonesien',
        ':id:',
        'Indonesisk Flag'
    ],
    '🇮🇪': [
        'Irlands flag',
        ':ie:',
        'Irsk Flag'
    ],
    '🇮🇱': [
        'Israels flag',
        ':il:',
        'Israelsk Flag'
    ],
    '🇮🇲': [
        'Flag af Isle of Man',
        ':im:',
        'Manx Flag'
    ],
    '🇮🇳': [
        'Flag i Indien',
        ':in:',
        'Indisk Flag'
    ],
    '🇮🇴': [
        'Markering af britiske områder i Det Indiske Ocean',
        ':io:',
        'Britisk Territorium I Det Indiske Ocean'
    ],
    '🇮🇶': [
        'Markering af Irak',
        ':iq:',
        'Iraqi Flag'
    ],
    '🇮🇷': [
        'Irans flag',
        ':ir:',
        'Iransk Flag'
    ],
    '🇮🇸': [
        'Markering af Island',
        ':is:',
        'Islandsk Flag'
    ],
    '🇮🇹': [
        'Markering af Italien',
        ':it:',
        'Italiensk Flag'
    ],
    '🇯🇪': [
        'Flag af Jersey',
        ':je:',
        'Jersey Flag'
    ],
    '🇯🇲': [
        'Jamaicas flag',
        ':jm:',
        'Jamaicansk Flag'
    ],
    '🇯🇴': [
        'Jordanas flag',
        ':jo:',
        'Jordansk Flag'
    ],
    '🇯🇵': [
        'Japans flag',
        ':jp:',
        'Japansk Flag'
    ],
    '🇰🇪': [
        'Kenyas flag',
        ':ke:',
        'Kenyansk Flag'
    ],
    '🇰🇬': [
        'Kirgisistans flag',
        ':kg:',
        'Kyrgyzstani Flag'
    ],
    '🇰🇭': [
        'Cambodjas flag',
        ':kh:',
        'Cambodjansk Flag'
    ],
    '🇰🇮': [
        'Kiribati flaget',
        ':ki:',
        'I-Kiribati Flag'
    ],
    '🇰🇲': [
        'Comorernes flag',
        ':km:',
        'Comorisk Flag'
    ],
    '🇰🇳': [
        'Saint Kitts & Nevis\' flag',
        ':kn:'
    ],
    '🇰🇵': [
        'Nordkoreas flag',
        ':kp:',
        'Nordkoreansk Flag'
    ],
    '🇰🇷': [
        'Sydkoreas flag',
        ':kr:',
        'Sydkoreansk Flag'
    ],
    '🇰🇼': [
        'Markering af Kuwait',
        ':kw:',
        'Kuwaiti Flag'
    ],
    '🇰🇾': [
        'Flag på Caymanøerne',
        ':ky:',
        'Caymanisk Flag'
    ],
    '🇰🇿': [
        'Kasakhstans flag',
        ':kz:',
        'Kazakhstani Flag',
        'Kazakh Flag'
    ],
    '🇱🇦': [
        'Markering af Laos',
        ':la:',
        'Laotisk Flag',
        'Lao Flag'
    ],
    '🇱🇧': [
        'Libanons flag',
        ':lb:',
        'Libanesisk Flag'
    ],
    '🇱🇨': [
        'Saint Lucias flag',
        ':lc:'
    ],
    '🇱🇮': [
        'Liechtensteins flag',
        ':lt:',
        'Liechtensteiner Flag'
    ],
    '🇱🇰': [
        'Sri Lankas flag',
        ':lk:',
        'Sri Lankansk Flag'
    ],
    '🇱🇷': [
        'Liberias flag',
        ':lr:',
        'Liberiansk Flag'
    ],
    '🇱🇸': [
        'Flag of Lesotho',
        ':ls:',
        'Basotho Flag'
    ],
    '🇱🇹': [
        'Litauens flag',
        ':lt:',
        'Litauisk Flag'
    ],
    '🇱🇺': [
        'Luxembourgs flag',
        ':lu:',
        'Luxembourger Flag'
    ],
    '🇱🇻': [
        'Letlands flag',
        ':lv:',
        'Lettisk Flag'
    ],
    '🇱🇾': [
        'Libyens flag',
        ':ly:',
        'Libysk Flag'
    ],
    '🇲🇦': [
        'Markering af Marokko',
        ':ma:',
        'Marokkansk Flag'
    ],
    '🇲🇨': [
        'Markering af Monaco',
        ':mc:',
        'Mone gasque Flag'
    ],
    '🇲🇩': [
        'Moldovas flag',
        ':md:',
        'Moldovisk Flag'
    ],
    '🇲🇪': [
        'Montenegros flag',
        ':me:'
    ],
    '🇲🇫': [
        'Saint Martins flag',
        ':mf:',
        'Flag: St. Martin'
    ],
    '🇲🇬': [
        'Madagaskars flag',
        ':mg:',
        'Madagascan Flag'
    ],
    '🇲🇭': [
        'Marshalløernes flag',
        ':mh:',
        'Marshallesisk Flag'
    ],
    '🇲🇰': [
        'Makedoniens flag',
        ':mk:',
        'Makedonsk Flag'
    ],
    '🇲🇱': [
        'Mali flag',
        ':ml:',
        'Maliansk Flag'
    ],
    '🇲🇲': [
        'Myanmars flag (Burma)',
        ':mm:',
        'Myanmarese Flag',
        'Flag For Burma',
        'Burmesisk Flag'
    ],
    '🇲🇳': [
        'Mongoliets flag',
        ':mn:',
        'Mongolsk Flag'
    ],
    '🇲🇴': [
        'Flag Macau Sar Kina',
        ':mo:',
        'Macanesisk Flag'
    ],
    '🇲🇵': [
        'Flag på Northern Mariana Islands',
        ':mp:',
        'Mikronesisk Flag'
    ],
    '🇲🇶': [
        'Markering af Martinique',
        ':mq:',
        'Slange flag af Martinique',
        'Martiniquais Flag'
    ],
    '🇲🇷': [
        'Mauretaniens flag',
        ':mr:',
        'Mauretansk Flag'
    ],
    '🇲🇸': [
        'Flag of Montserrat',
        ':ms:',
        'Montserratian Flag'
    ],
    '🇲🇹': [
        'Maltas flag',
        ':mt:',
        'Maltese Flag'
    ],
    '🇲🇺': [
        'Flag of Mauritius',
        ':mu:',
        'Mauritisk Flag'
    ],
    '🇲🇻': [
        'Markering af Maldiverne',
        ':mv:',
        'Maldiviansk Flag'
    ],
    '🇲🇼': [
        'Markering af Malawi',
        ':mw:',
        'Malawian Flag'
    ],
    '🇲🇽': [
        'Markering af Mexico',
        ':mx:',
        'Mexicansk Flag'
    ],
    '🇲🇾': [
        'Malaysias flag',
        ':my:',
        'Malaysian Flag'
    ],
    '🇲🇿': [
        'Markering af Mozambique',
        ':mz:',
        'Mozambiquisk Flag'
    ],
    '🇳🇦': [
        'Flag af Namibia',
        ':na:',
        'Namibian Flag'
    ],
    '🇳🇨': [
        'Flag af Ny Kaledonien',
        ':nc:',
        'Ny Kaledonien Flag'
    ],
    '🇳🇪': [
        'Niger flag flag',
        ':ne:',
        'Nigeriansk Flag'
    ],
    '🇳🇫': [
        'Flag af Norfolk Island',
        ':nf:',
        'Norfolk Island Flag'
    ],
    '🇳🇬': [
        'Nigerias flag',
        ':ng:',
        'Nigeriansk Flag'
    ],
    '🇳🇮': [
        'Flag of Nicaragua',
        ':ni:',
        'Nicaraguan Flag'
    ],
    '🇳🇱': [
        'Nederlandenes flag',
        ':nl:',
        'Hollandsk Flag',
        'Holland'
    ],
    '🇳🇴': [
        'Norges flag',
        ':no:',
        'Norsk Flag'
    ],
    '🇳🇵': [
        'Nepals flag',
        ':np:',
        'Nepalesisk Flag'
    ],
    '🇳🇷': [
        'Markering af Nauru',
        ':nr:',
        'Nauruan Flag'
    ],
    '🇳🇺': [
        'Niues flag',
        ':nu:',
        'Niuean Flag'
    ],
    '🇳🇿': [
        'Flag i New Zealand',
        ':nz:',
        'Kiwi-flag'
    ],
    '🇴🇲': [
        'Markering af Oman',
        ':om:',
        'Omani Flag'
    ],
    '🇵🇦': [
        'Markering af Panama',
        ':pa:',
        'Panamansk Flag'
    ],
    '🇵🇪': [
        'Perus flag',
        ':pe:',
        'Peruviansk Flag'
    ],
    '🇵🇫': [
        'Flag af Fransk Polynesien',
        ':pf:',
        'Fransk Polynesisk Flag'
    ],
    '🇵🇬': [
        'Markering af Papua Ny Guinea',
        ':pg:',
        'PNG Flag',
        'Papua New Guinean Flag'
    ],
    '🇵🇭': [
        'Filippinernes flag',
        ':ph:'
    ],
    '🇵🇰': [
        'Flag Pakistan',
        ':pk:',
        'Pakistansk Flag'
    ],
    '🇵🇱': [
        'Polens flag',
        ':pl:',
        'Polsk Flag'
    ],
    '🇵🇲': [
        'Saint Pierres og Miquelons flag',
        ':pm:'
    ],
    '🇵🇳': [
        'Flag af Pitcairn',
        ':pn:'
    ],
    '🇵🇷': [
        'Flag Puerto Rico',
        ':pr:',
        'Puerto Ricansk Flag'
    ],
    '🇵🇸': [
        'Flag af palæstinensiske områder',
        ':ps:',
        'Palestine'
    ],
    '🇵🇹': [
        'Portugals flag',
        ':pt:',
        'Portugesisk Flag'
    ],
    '🇵🇼': [
        'Palaus flag',
        ':pw:',
        'Palauansk Flag'
    ],
    '🇵🇾': [
        'Paraguay-flaget',
        ':py:',
        'Paraguayan Flag'
    ],
    '🇶🇦': [
        'Qatar-flaget',
        ':qa:',
        'Qataris Flag'
    ],
    '🇷🇪': [
        'Flag af Re-union',
        ':re:',
        'Ret unionnais Flag'
    ],
    '🇷🇴': [
        'Rumæniens flag',
        ':ro:',
        'Rumænsk Flag'
    ],
    '🇷🇸': [
        'Flag i Serbien',
        ':rs:',
        'Serbisk Flag'
    ],
    '🇷🇺': [
        'Markering af Rusland',
        ':ru:',
        'Russisk Flag'
    ],
    '🇷🇼': [
        'Flag of Rwanda',
        ':rw:',
        'Rwandan Flag'
    ],
    '🇸🇦': [
        'Flag Saudi-Arabien',
        ':sa:',
        'Saudi-Arabiens Flag'
    ],
    '🇸🇧': [
        'Salomonøernes flag',
        ':sb:',
        'Salomon Islander Flag'
    ],
    '🇸🇨': [
        'Seychellernes flag',
        ':sc:',
        'Seychellois Flag'
    ],
    '🇸🇩': [
        'Flag i Sudan',
        ':sd:',
        'Sudanese Flag'
    ],
    '🇸🇪': [
        'Flag af Sverige',
        ':se:',
        'Svensk Flag'
    ],
    '🇸🇬': [
        'Markering af Singapore',
        ':sg:',
        'Singaporeansk Flag'
    ],
    '🇸🇭': [
        'Sankt Helenas flag',
        ':sh:'
    ],
    '🇸🇮': [
        'Sloveniens flag',
        ':si:',
        'Slovensk Flag'
    ],
    '🇸🇯': [
        'Markering af Svalbard og Jan Mayen',
        ':sj:'
    ],
    '🇸🇰': [
        'Slovakiets flag',
        ':sk:',
        'Slovakisk Flag',
        'Slovakian Flag'
    ],
    '🇨🇶': [
        'Flag of Sark',
        ':sark:',
        'Sark Flag',
        'flag'
    ],
    '🇸🇱': [
        'Markering af Sierra Leone',
        ':sl:',
        'Sierra Leonean Flag'
    ],
    '🇸🇲': [
        'San Marinos flag',
        ':sm:',
        'Sammarinesisk Flag'
    ],
    '🇸🇳': [
        'Flag af Senegal',
        ':sn:',
        'Sengalesisk Flag'
    ],
    '🇸🇴': [
        'Somalias flag',
        ':so:',
        'Somalian Flag'
    ],
    '🇸🇷': [
        'Markering af Surinam',
        ':sr:',
        'Surinamer Flag'
    ],
    '🇸🇸': [
        'Det sydlige Sudans flag',
        ':ss:',
        'Sydsudansk Flag'
    ],
    '🇸🇹': [
        'Markering af Sařo Tomeřo og Priřncipe',
        ':st:'
    ],
    '🇸🇻': [
        'Flag El Salvador',
        ':sv:',
        'El Salvadoransk Flag'
    ],
    '🇸🇽': [
        'Markering af Sint Maarten',
        ':sx:'
    ],
    '🇸🇾': [
        'Syriens flag',
        ':sy:',
        'Syrisk Flag'
    ],
    '🇸🇿': [
        'Markering af Swaziland',
        ':sz:',
        'Eswatini Flag'
    ],
    '🇹🇦': [
        'Flag of Tristan Da Cunha',
        ':ta:'
    ],
    '🇹🇨': [
        'Tyrkisk flag og Caicosøerne',
        ':tc:'
    ],
    '🇹🇩': [
        'Flag af Tchad',
        ':td:',
        'Chadiansk Flag'
    ],
    '🇹🇫': [
        'Flag af franske sydlige områder',
        ':tf:',
        'Franske Sydlige Lands Flag'
    ],
    '🇹🇬': [
        'Togos flag',
        ':tg:',
        'Togolese Flag'
    ],
    '🇹🇭': [
        'Thailands flag',
        ':th:',
        'Thailandsk Flag'
    ],
    '🇹🇯': [
        'Tadsjikistans flag',
        ':tj:',
        'Tajikisk Flag'
    ],
    '🇹🇰': [
        'Markering af Tokelau',
        ':tk:',
        'Tokelausk Flag'
    ],
    '🇹🇱': [
        'Timor-Lestes flag',
        ':tl:',
        'Timor-Leste Flag',
        'Østtimors Flag'
    ],
    '🇹🇲': [
        'Markering af Turkmenistan',
        ':tm:',
        'Turkmen Flag'
    ],
    '🇹🇳': [
        'Tunesiens flag',
        ':tn:',
        'Tunesisk Flag'
    ],
    '🇹🇴': [
        'Tongas flag',
        ':to:',
        'Tongan Flag'
    ],
    '🇹🇷': [
        'Markering af Tyrkiet',
        ':tr:',
        'Tyrkisk Flag'
    ],
    '🇹🇹': [
        'Trinidad & Tobagos flag',
        ':tt:'
    ],
    '🇹🇻': [
        'Markering af Tuvalu',
        ':tv:',
        'Tuvaluansk Flag'
    ],
    '🇹🇼': [
        'Taiwans flag',
        ':tw:',
        'Taiwansk Flag'
    ],
    '🇹🇿': [
        'Flag af Tanzania',
        ':tz:',
        'Tanzanian Flag'
    ],
    '🇺🇦': [
        'Ukraines flag',
        ':ua:',
        'Ukrainsk Flag'
    ],
    '🇺🇬': [
        'Flag af Uganda',
        ':ug:',
        'Ugandisk Flag'
    ],
    '🇺🇲': [
        'Flag: Amerikanske Oversøiske Øer',
        ':um:'
    ],
    '🇺🇸': [
        'Markering af USA',
        ':us:',
        'Amerikansk Flag',
        'USA Flag'
    ],
    '🇺🇾': [
        'Flag of Uruguay',
        ':uy:',
        'Uruguayan Flag'
    ],
    '🇺🇿': [
        'Flag of Uzbekistan',
        ':uz:',
        'Uzbekistani Flag',
        'Uzbek Flag'
    ],
    '🇻🇦': [
        'Flag af Hellig Sjæl',
        ':va:',
        'Vanticanien Flag'
    ],
    '🇻🇨': [
        'Saint Vincent & Grenadinernes flag',
        ':vc:'
    ],
    '🇻🇪': [
        'Venezuelas flag',
        ':ve:',
        'Venezuelansk Flag'
    ],
    '🇻🇬': [
        'De Britiske Jomfruøers flag',
        ':vg:',
        'Britisk Jomfru Islander Flag'
    ],
    '🇻🇮': [
        'De Amerikanske Jomfruøers flag',
        ':vi:',
        'US Virgin Islander Flag'
    ],
    '🇻🇳': [
        'Markering af Vietnam',
        ':vn:',
        'Vietnamesisk Flag'
    ],
    '🇻🇺': [
        'Flag of Vanuatu',
        ':vu:',
        'Ni-Vanuatu Flag'
    ],
    '🇼🇫': [
        'Markering af Wallis & Futuna',
        ':wf:'
    ],
    '🇼🇸': [
        'Samoas flag',
        ':ws:',
        'Samoan Flag'
    ],
    '🇽🇰': [
        'Markering af Kosovo',
        ':xk:',
        'Kosovar Flag'
    ],
    '🇾🇪': [
        'Yemens flag',
        ':ye:'
    ],
    '🇾🇹': [
        'Markering af Mayotte',
        ':yt:',
        'Mayotte Flag'
    ],
    '🇿🇦': [
        'Sydafrikas flag',
        ':za:',
        'Sydafrikansk Flag'
    ],
    '🇿🇲': [
        'Zambias flag',
        ':zm:',
        'Zambian Flag'
    ],
    '🇿🇼': [
        'Zimbabwes flag',
        ':zw:',
        'Zimbabwisk Flag',
        'Zim Flag'
    ]
};
/*sports*/
emojis_language[lang][8] = {
    '🧗{{skin_tone}}‍♂️': [
        'Mand Klatring',
        ':man_climbing:',
        ':climbing:',
        'Mand Rock Climber',
        'Mand Klimber',
        ':man:',
        'bjerg',
        'klatring',
        'mand',
        'mandlig bjergbestiger'
    ],
    '🧗{{skin_tone}}‍♀️': [
        'Kvinde Klatring',
        ':woman_climbing:',
        ':climbing:',
        'Kvindelig Rock Climber',
        'Kvinde Klimber',
        ':woman:',
        'bjerg',
        'klatring',
        'kvinde',
        'kvindelig bjergbestiger'
    ],
    '🧗{{skin_tone}}': [
        'Person Klatring',
        ':person_climbing:',
        ':climbing:',
        'Person Rock Climber',
        'Person Climber',
        ':person:',
        'bestige',
        'bjerg',
        'bjergbestiger',
        'klatre',
        'klatre op',
        'klatrer',
        'klatring',
        'person klatrer'
    ],
    '🏇{{skin_tone}}': [
        'Hest Racing',
        ':horse_racing:',
        'Race For Heste',
        'Jockey',
        'galop',
        'hest',
        'hestesport',
        'hestevæddeløb',
        'væddeløbshest'
    ],
    '⛷️': [
        'Skiløber',
        ':skier:',
        'ski',
        'snow',
        'sne'
    ],
    '🏂{{skin_tone}}': [
        'Snowboarder',
        ':snowboarder:',
        'snowboard',
        'snowboarding',
        'sport'
    ],
    '🏌{{skin_tone}}‍♂️': [
        'Mandlig golfspiller',
        ':man_golfer:',
        ':golfer:',
        ':man:',
        'golf',
        'golfkølle',
        'mand'
    ],
    '🏌{{skin_tone}}‍♀️': [
        'Kvinde Golfer',
        ':woman_golfer:',
        ':golfer:',
        ':woman:',
        'golf',
        'golfkølle',
        'kvinde',
        'kvindelig golfspiller',
        'sport'
    ],
    '🏌{{skin_tone}}': [
        'Golfspiller',
        ':person_golfer:',
        ':golfer:',
        ':person:',
        'birdie',
        'bold',
        'caddie',
        'driving range',
        'golf',
        'green',
        'person med golfkølle',
        'pga',
        'putt',
        'tee'
    ],
    '🏄{{skin_tone}}‍♂️': [
        'Mand Surfer',
        ':man_surfer:',
        ':surfer:',
        ':man:',
        'mand',
        'mandlig surfer',
        'surfer',
        'surfing'
    ],
    '🏄{{skin_tone}}‍♀️': [
        'Kvinde Surfer',
        ':woman_surfer:',
        ':surfer:',
        ':woman:',
        'kvinde',
        'kvindelig surfer',
        'surfer',
        'surfing'
    ],
    '🛶': [
        'Kano',
        ':canoe:',
        'Sports',
        'Boat',
        'båd',
        'ro',
        'transportmiddel'
    ],
    '🛹': [
        'Skateboard',
        ':skateboard:',
        'Sports',
        'board',
        'skate',
        'skater',
        'wheels',
        'bræt',
        'hjul'
    ],
    '🏄{{skin_tone}}': [
        'Surfer',
        ':person_surfer:',
        ':surfer:',
        ':person:',
        'bølger',
        'hav',
        'havet',
        'person på surfbræt',
        'sport',
        'strand',
        'surfe',
        'surfing'
    ],
    '🚣{{skin_tone}}‍♂️': [
        'Mand Roning Båd',
        ':man_rowing_boat:',
        ':rowing_boat:',
        ':man:',
        'båd',
        'mand',
        'mand i robåd',
        'roer',
        'roning'
    ],
    '🚣{{skin_tone}}‍♀️': [
        'Kvinde Roning Båd',
        ':woman_rowing_boat:',
        ':rowing_boat:',
        ':woman:',
        'båd',
        'kvinde',
        'kvinde i robåd',
        'roer',
        'roning'
    ],
    '🚣{{skin_tone}}': [
        'Roer',
        ':person_rowing_boat:',
        ':rowing_boat:',
        ':person:',
        'åre',
        'båd',
        'flåde',
        'flod',
        'kano',
        'krydstogt',
        'pagaj',
        'person i en båd',
        'ro',
        'robåd',
        'sø',
        'tømmerflåde'
    ],
    '🏊{{skin_tone}}‍♂️': [
        'Mand Svømning',
        ':man_swimming:',
        ':swimming:',
        'Mand Svømmer',
        ':man:',
        'mand',
        'mandlig svømmer',
        'svømning'
    ],
    '🏊{{skin_tone}}‍♀️': [
        'Kvinde Svømning',
        ':woman_swimming:',
        ':swimming:',
        'Kvinde Svømmer',
        ':woman:',
        'kvinde',
        'kvindelig svømmer',
        'svømmepige',
        'svømning'
    ],
    '🏊{{skin_tone}}': [
        'Person Svømning',
        ':person_swimming:',
        ':swimming:',
        'Personlig Svømmer',
        ':person:',
        'freestyle',
        'sport',
        'svømme',
        'svømmende person',
        'svømmer',
        'svømning',
        'triatlon'
    ],
    '⛹{{skin_tone}}‍♂️': [
        'Mand, der dribler med en bold',
        ':man_bouncing_ball:',
        ':bouncing_ball:',
        'Man Basketball Spiller',
        ':man:',
        'basketball',
        'bold',
        'boldspil',
        'boldspiller',
        'drible',
        'dribler med en bold',
        'håndbold',
        'mand'
    ],
    '⛹{{skin_tone}}‍♀️': [
        'Kvinde Bouncing Ball',
        ':woman_bouncing_ball:',
        ':boucing_ball:',
        'Kvinde Basketball Player',
        ':woman:',
        'basket',
        'bold',
        'boldspil',
        'boldspiller',
        'der dribler med en bold',
        'håndbold',
        'kvinde',
        'kvinde, der dribler med en bold'
    ],
    '⛹{{skin_tone}}': [
        'Person, der dribler med en bold',
        ':person_bouncing_ball:',
        ':boucing_ball:',
        'Person Basketball- Spiller',
        ':person:',
        'atletik',
        'basketball',
        'basketballspiller',
        'bold',
        'drible',
        'dribler',
        'dribler med en bold',
        'mesterskab',
        'person'
    ],
    '🏋{{skin_tone}}‍♂️': [
        'Mand Løftning Vægter',
        ':man_lifting_weights:',
        ':lifting_weights:',
        'Mand Vægtløfter',
        ':man:',
        'løfte',
        'mand',
        'mandlig vægtløfter',
        'vægte',
        'vægtløftning'
    ],
    '🏋{{skin_tone}}‍♀️': [
        'Kvinde Løftevægte',
        ':woman_lifting_weights:',
        ':lifting_weights:',
        'Kvinde Vægtløfter',
        ':woman:',
        'kvinde',
        'kvindelig vægtløfter',
        'løfte',
        'vægte',
        'vægtløftning'
    ],
    '🏋{{skin_tone}}': [
        'Person Løftevægte',
        ':person_lifting_weights:',
        ':lifting_weights:',
        'Person Vægtløfter',
        ':person:',
        'bodybuilder',
        'dødløft',
        'løfter',
        'styrkeløft',
        'træning',
        'vægt',
        'vægtløfter',
        'vægtløftning',
        'vægtstang',
        'vægttræning'
    ],
    '🚴{{skin_tone}}‍♂️': [
        'Mand Cykling',
        ':man_biking:',
        ':biking:',
        'Mand Cyclist',
        ':man:',
        'cykelrytter',
        'cykle',
        'cyklist',
        'mand',
        'mandlig cyklist'
    ],
    '🚴{{skin_tone}}‍♀️': [
        'Kvinde Cykling',
        ':woman_biking:',
        ':biking:',
        'Kvinde Cykelliste',
        'Kvinde Cyklist',
        ':woman:',
        'cykelrytter',
        'cykle',
        'cyklist',
        'kvinde',
        'kvindelig cyklist'
    ],
    '🚴{{skin_tone}}': [
        'Person Cykling',
        ':person_biking:',
        ':biking:',
        'Person Cyclist',
        ':person:',
        'cykel',
        'cykelrytter',
        'cyklende person',
        'cykler',
        'cyklist',
        'person på cykel',
        'sport'
    ],
    '🚵{{skin_tone}}‍♂️': [
        'Mand Mountain Biking',
        ':man_mountain_bike:',
        ':mountain_bike:',
        'Mand Mountain Biker',
        ':man:',
        'cykelrytter',
        'mand',
        'mand på mountainbike',
        'mountainbike'
    ],
    '🚵{{skin_tone}}‍♀️': [
        'Kvinde Mountain Biking',
        ':woman_mountain_bike:',
        ':mountain_bike:',
        'Kvinde Mountain Biker',
        ':woman:',
        'cykelrytter',
        'kvinde',
        'kvinde på mountainbike',
        'mountainbike'
    ],
    '🚵{{skin_tone}}': [
        'Mountainbikerytter',
        ':person_mountain_bike:',
        ':mountain_bike:',
        'Person Mountain Biker',
        ':person:',
        'atletisk',
        'bjerg',
        'cykel',
        'cykelrytter',
        'cykle',
        'cykler',
        'cyklist',
        'mountainbike',
        'person på mountainbike',
        'sport'
    ],
    '🤸{{skin_tone}}‍♂️': [
        'Mand Kartwheeling',
        ':man_cartwheeling:',
        ':cartwheeling:',
        'Mand Doing Cartwheel',
        ':man:',
        'aktiv',
        'glad',
        'gymnast',
        'gymnastik',
        'mand',
        'mand slår vejrmøller',
        'spændt',
        'spring',
        'vejrmølle'
    ],
    '🤸{{skin_tone}}‍♀️': [
        'Kvinde Kartwheeling',
        ':woman_cartwheeling:',
        ':cartwheeling:',
        'Kvinde Doing Papirhjul',
        ':woman:',
        'aktiv',
        'glad',
        'gymnast',
        'gymnastik',
        'kvinde',
        'kvinde slår vejrmøller',
        'spændt',
        'spring',
        'vejrmølle'
    ],
    '🤸{{skin_tone}}': [
        'Personens Kartaksel',
        ':person_cartwheeling:',
        ':cartwheeling:',
        'Person Doing Cartwheel',
        ':person:',
        'aktiv',
        'glad',
        'gymnastik',
        'menneske',
        'person',
        'person slår vejrmølle',
        'spændt',
        'sport',
        'spring',
        'vejrmølle'
    ],
    '🤼{{skin_tone}}‍♂️': [
        'Mænd Brydning',
        ':men_wrestling:',
        ':wrestling:',
        'Brydning',
        'Brydere',
        ':man:',
        'brydeturnering',
        'kamp',
        'mænd',
        'mandlige brydere',
        'turnering',
        'wrestle',
        'wrestling'
    ],
    '🤼{{skin_tone}}‍♀️': [
        'Kvinders Brydning',
        ':women_wrestling:',
        ':wrestling:',
        'Brydning',
        'Brydere',
        ':woman:',
        'brydeturnering',
        'kamp',
        'konkurrence',
        'kvindelige brydere',
        'kvinder',
        'turnering',
        'wrestle',
        'wrestling'
    ],
    '🤼{{skin_tone}}': [
        'Folk Bryder',
        ':people_wrestling:',
        ':wrestling:',
        'Brydning',
        'Brydere',
        ':person:',
        'bryder',
        'brydeturnering',
        'kamp',
        'personer',
        'sport',
        'turnering',
        'wrestle',
        'wrestling'
    ],
    '🤽{{skin_tone}}‍♂️': [
        'Mand, Der Spiller Vand Polo',
        ':man_playing_water_polo:',
        ':playing_water_polo:',
        ':man:',
        'mand',
        'mandlig vandpolospiller',
        'sport',
        'svømning',
        'vandpolo',
        'vandpolospiller',
        'vandsport'
    ],
    '🤽{{skin_tone}}‍♀️': [
        'Kvinde Spille Vand Polo',
        ':woman_playing_water_polo:',
        ':playing_water_polo:',
        ':woman:',
        'kvinde',
        'kvindelig vandpolospiller',
        'svømning',
        'vandpolo',
        'vandpolospiller',
        'vandsport'
    ],
    '🤽{{skin_tone}}': [
        'Person, Der Spiller Vand Polo',
        ':person_playing_water_polo:',
        ':playing_water_polo:',
        ':person:',
        'person',
        'polo',
        'sport',
        'svømmer',
        'svømning',
        'vand',
        'vandpolo',
        'vandpolospiller',
        'vandsport'
    ],
    '🤾{{skin_tone}}‍♂️': [
        'Mand Afspiller Håndbold',
        ':man_playing_handball:',
        ':playing_handball:',
        ':man:',
        'håndbold',
        'håndboldspiller',
        'mand',
        'mandlig håndboldspiller'
    ],
    '🤾{{skin_tone}}‍♀️': [
        'Kvinde Spiller Håndbold',
        ':woman_playing_handball:',
        ':playing_handball:',
        ':woman:',
        'atletik',
        'bold',
        'gribe',
        'håndbold',
        'håndboldspiller',
        'kaste',
        'kvinde',
        'kvindelig håndboldspiller',
        'smide',
        'sport'
    ],
    '🤾{{skin_tone}}': [
        'Person, Der Spiller Håndbold',
        ':person_playing_handball:',
        ':playing_handball:',
        ':person:',
        'atletik',
        'bold',
        'gribe',
        'håndbold',
        'håndboldspiller',
        'kaste',
        'person',
        'sport'
    ],
    '🤹{{skin_tone}}‍♂️': [
        'Mand Jonglering',
        ':man_juggling:',
        ':juggling:',
        'Mand Jongler',
        ':man:',
        'balancere',
        'bolde',
        'håndtere',
        'jonglere',
        'mand',
        'mandlig jonglør',
        'multitaske',
        'multitasking'
    ],
    '🤹{{skin_tone}}‍♀️': [
        'Kvinde Juggling',
        ':woman_juggling:',
        ':juggling:',
        'Kvinde Jongler',
        ':woman:',
        'bolde',
        'jonglere',
        'kvinde',
        'kvindelig jonglør',
        'multitaske',
        'multitasking'
    ],
    '🤹{{skin_tone}}': [
        'Person Jonglering',
        ':person_juggling:',
        ':juggling:',
        'Person Jongler',
        ':person:',
        'balance',
        'balancere',
        'behændighed',
        'dygtighed',
        'håndtere',
        'jonglere',
        'jonglør',
        'menneske',
        'multitaske',
        'multitasking',
        'person'
    ],
    '🧘{{skin_tone}}‍♂️': [
        'Mand i Lotus Position',
        ':man_lotus_position:',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Kryds legged',
        'Yoga',
        ':man:',
        'mand',
        'mand i lotusstilling'
    ],
    '🧘{{skin_tone}}‍♀️': [
        'Kvinde i Lotus position',
        ':woman_lotus_position:',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Kryds legged',
        'Yoga',
        ':woman:',
        'kvinde',
        'kvinde i lotusstilling'
    ],
    '🧘{{skin_tone}}': [
        'Personen i Lotus position',
        ':person_lotus:_position',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Kryds legged',
        'Yoga',
        ':person:',
        'afslappende',
        'fred',
        'lotusstilling',
        'person i lotusstilling',
        'ro',
        'skrædderstilling',
        'slapper af',
        'yogi'
    ],
    '🏃{{skin_tone}}‍♂️': [
        'Mand Kører',
        ':man_running:',
        ':running:',
        ':man:',
        'løb',
        'løbetræning',
        'løbetur',
        'mand',
        'mand løber',
        'maraton'
    ],
    '🏃{{skin_tone}}‍♀️': [
        'Kvinde Kører',
        ':woman_running:',
        ':running:',
        ':woman:',
        'kvinde',
        'kvinde løber',
        'løb',
        'løbetræning',
        'løbetur',
        'maraton'
    ],
    '🏃{{skin_tone}}': [
        'Person Kører',
        ':person_running:',
        ':running:',
        ':person:',
        'bevægelse',
        'bevæger',
        'er på vej',
        'hastighed',
        'hurtig',
        'hurtigt',
        'kommer nu',
        'løb',
        'løbende person',
        'løber',
        'løbetræning',
        'maraton',
        'skynd dig',
        'sport',
        'tempo'
    ],
    '🏃{{skin_tone}}‍♂️‍➡️': [
        'Mand løber: mod højre',
        ':man_running_facing_right:',
        ':running:',
        ':man:',
        'højre',
        'løb',
        'løbetræning',
        'løbetur',
        'mand',
        'mand løber',
        'maraton',
        'mod'
    ],
    '🧑{{skin_tone}}‍🩰': [
        'Balletdanser',
        ':ballet_dancer:',
        'ballet',
        'dancer',
        'danser'
    ],
    '🏃{{skin_tone}}‍♀️‍➡️': [
        'Kvinde løber: mod højre',
        'woman_running_facing_right:',
        ':running:',
        ':woman:',
        'højre',
        'kvinde',
        'kvinde løber',
        'løb',
        'løbetræning',
        'løbetur',
        'maraton',
        'mod'
    ],
    '🏃{{skin_tone}}‍➡️': [
        'Løber: mod højre',
        ':person_running_facing_right:',
        ':running:',
        ':person:',
        'bevægelse',
        'bevæger',
        'er på vej',
        'hastighed',
        'højre',
        'hurtig',
        'hurtigt',
        'kommer nu',
        'løb',
        'løbende person',
        'løber',
        'løbetræning',
        'maraton',
        'mod',
        'skynd dig',
        'sport',
        'tempo'
    ],
    '🕺{{skin_tone}}': [
        'Mand Dansning',
        ':man_dancing:',
        ':dancing:',
        ':man:',
        'dans',
        'dansende mand',
        'danser',
        'mand'
    ],
    '💃{{skin_tone}}': [
        'Kvinde Dans',
        ':woman_dancing:',
        ':dancing:',
        ':woman:',
        'dans',
        'danser',
        'fest',
        'flamenco',
        'kvinde',
        'salsa',
        'tango'
    ],
    '🤺': [
        'Person Fægtning',
        ':person_fencing:',
        'Kræft',
        ':fencing:',
        'fægter',
        'fægtning',
        'person',
        'sport',
        'sværd'
    ],
    '🏆': [
        'Trofæ',
        ':trophy:',
        'Mesterskab',
        'Vinder',
        ':gold:',
        ':yellow:',
        'pokal',
        'præmie',
        'pris'
    ],
    '🏅': [
        'Sports Medalje',
        ':sports_medal:',
        ':medal:',
        ':gold:',
        ':yellow:',
        'guld',
        'medalje',
        'sportsmedalje',
        'vinder'
    ],
    '🥇': [
        '1. Sted Medalje',
        ':first_place_medal:',
        ':gold_medal:',
        'Første Sted Medalje',
        'Guld Medalje',
        ':yellow:',
        ':gold:',
        'førsteplads',
        'førstepræmie',
        'guld',
        'guldmedalje',
        'medalje',
        'vinder'
    ],
    '🥈': [
        '2. Sted Medalje',
        ':second_place_medal:',
        ':silver_medal:',
        'Andet Sted Medal',
        'Sølv Medalje',
        ':gray:',
        ':grey:',
        ':silver:',
        'andenplads',
        'andenpræmie',
        'medalje',
        'sølv',
        'sølvmedalje',
        'vinder'
    ],
    '🥉': [
        '3. Sted Medalje',
        ':third_place_medal:',
        ':bronze_medal:',
        'Tredje Sted Medal',
        'Bronze Medalje',
        ':brown:',
        ':bronze:',
        'bronze',
        'bronzemedalje',
        'medalje',
        'tredjeplads',
        'tredjepræmie',
        'vinder'
    ],
    '⚽': [
        'Fodbold',
        ':football:',
        ':white:',
        ':black:',
        'bold'
    ],
    '⚾': [
        'Baseball',
        ':baseball:',
        'Blød',
        ':white:',
        'bold',
        'sport'
    ],
    '🥎': [
        'Blød',
        ':softball:',
        ':yellow:',
        'bold',
        'handske',
        'softball',
        'sport'
    ],
    '🏀': [
        'Basketball',
        ':basketball:',
        ':orange:',
        'Basketball og Hoop',
        'bold',
        'sport'
    ],
    '🏐': [
        'Volleyball',
        ':volleyball:',
        ':white:',
        'bold',
        'spil',
        'sport'
    ],
    '🏈': [
        'Amerikansk Fodbold',
        ':american_football:',
        'Fodbold',
        'Gridiron',
        'Superbowl',
        ':brown:',
        'football',
        'sport'
    ],
    '🏉': [
        'Rugby Fodbold',
        ':rugby:',
        'Fodbold',
        'Liga',
        'Rugby',
        'Union',
        'bold',
        'rugbybold',
        'sport'
    ],
    '🎾': [
        'Tennis',
        ':tennis:',
        ':ball:',
        'Kugle',
        'Racket',
        'Racquet',
        ':yellow:',
        'bold',
        'sport',
        'tennisbold',
        'tennisbold og ketsjer'
    ],
    '🥏': [
        'Flyvende Disk',
        ':flying_disk:',
        'Frisbee',
        'ultimate'
    ],
    '🎳': [
        'Bowling',
        ':bowling:',
        'Stifter',
        'Skittles',
        'Ti Pin Bowling',
        'bowlingkugle',
        'spille'
    ],
    '🏏': [
        'Cricket',
        ':cricket:',
        'Flagermus',
        'Kugle',
        'bat',
        'bold',
        'spil',
        'sport'
    ],
    '🏑': [
        'Felt Hockey',
        ':field_hockey:',
        'Kugle',
        'Hold',
        'bold',
        'hockey',
        'spil',
        'sport',
        'stav'
    ],
    '🏒': [
        'Ishockey',
        ':ice_hockey:',
        'Kugle',
        'Hold',
        'hockey',
        'is',
        'ishockeystav og puck',
        'puck',
        'spil',
        'sport',
        'stav'
    ],
    '🥍': [
        'Lacrosse',
        ':lacrosse:',
        'Kugle',
        'Hold',
        ':red:',
        'bold',
        'mål',
        'stav'
    ],
    '🏓': [
        'Bordtennis',
        ':ping_pong:',
        ':table_tennis:',
        'Kugle',
        'Paddle',
        'bat',
        'bold',
        'bord',
        'pingpong',
        'spil',
        'sport',
        'tennis'
    ],
    '🏸': [
        'Badminton',
        ':badminton:',
        'Shuttlecock',
        'Racquet',
        'fjerbold',
        'ketsjer',
        'spil',
        'sport'
    ],
    '🥊': [
        'Boxing Handske',
        ':boxing_glove:',
        ':red:',
        'bokse',
        'boksehandske',
        'boksning',
        'handske',
        'sport'
    ],
    '🥋': [
        'Uniform For Kampsport',
        ':martial_arts_uniform:',
        ':judo:',
        ':karate:',
        ':kung_fu:',
        'Judo',
        'Karate',
        'Kung fu',
        'kampsport',
        'karatedragt',
        'sport',
        'taekwondo',
        'uniform'
    ],
    '⛳': [
        'Markér i hul',
        ':flag_in_hole:',
        ':golf_flag:',
        'Golf Flag',
        'golf',
        'golfhul med flag',
        'sport'
    ],
    '⛸️': [
        'Is Skate',
        ':ice_skate:',
        'Skøjteløb',
        'is',
        'skøjte'
    ],
    '🎣': [
        'Fiskeri',
        ':fishing:',
        'Stang',
        'Fisk',
        'Fiskerestel',
        'fiskestang',
        'fiskestang med fisk',
        'sport'
    ],
    '🎽': [
        'Kørende Skjorte',
        ':running_shirt:',
        'Singlet',
        'Bånd',
        'atletik',
        'løbe',
        'løbetrøje',
        'løbetrøje med bånd'
    ],
    '🎿': [
        'Ski',
        ':skis:',
        'Skiløb',
        'Start',
        'skisport',
        'sne',
        'sport'
    ],
    '🛷': [
        'Kælk',
        ':sled:',
        'slæde'
    ],
    '🥌': [
        'Krøllende Sten',
        ':curling_stone:',
        'curling',
        'curlingsten',
        'spil',
        'sport',
        'sten'
    ],
    '🎯': [
        'Direkte Hit',
        ':direct_hit:',
        'Bueskydning',
        'Bullseye',
        'Dart',
        'mål',
        'plet',
        'pletskud'
    ],
    '🎱': [
        'Billard',
        ':pool_8_ball:',
        'Cue Ball',
        'Snooker',
        ':black:',
        'billardkugle',
        'pool'
    ],
    '🎮': [
        'Videospil Controller',
        ':video_game_controller:',
        ':playstation:',
        ':xbox:',
        'Afspilningsstation',
        'Xbox',
        'Gamepad',
        'Wii U',
        'controller',
        'håndcontroller',
        'videospil'
    ],
    '♟️': [
        'Sort Skak Bonde',
        ':black_chess_pawn:',
        ':black:',
        'bonde',
        'skak',
        'skakbrik',
        'undværlig'
    ],
    '🏹': [
        'Bue og pil',
        ':arch:',
        'Arch',
        'bue',
        'bueskytte',
        'pil',
        'skytten',
        'stjernetegn',
        'våben'
    ],
    '🥅': [
        'Mål Netto',
        ':goal_net:',
        'mål',
        'målnet',
        'net',
        'sport'
    ],
    '🀄': [
        'Mahjong Rød Drage',
        ':mahjong:',
        'Mahjong',
        'Mahjong Tile',
        '中',
        'Mahjong Tile Rød Drage',
        'drage',
        'mahjong-brik',
        'rød drage'
    ],
    '🎴': [
        'Blomster Afspilningskort',
        ':flower_playing_cards:',
        'Dæk Kort',
        'Hanafuda',
        'Hwatu',
        'Afspiller Kort',
        'japansk',
        'kortspil',
        'spillekort med blomster'
    ]
};
/*travel and places*/
emojis_language[lang][9] = {
    '🚂': [
        'Steam Lokomotiv',
        ':steam_train:',
        'Steam Tog',
        'Lokomotiv Til Jernbane',
        'damplokomotiv',
        'lokomotiv',
        'tog'
    ],
    '🚃': [
        'Jernbane Bil',
        ':railway_car:',
        'Jernbane',
        'Jernbanetransport',
        'Jernbanevogn',
        'sporvogn',
        'tog',
        'togvogn',
        'vogn'
    ],
    '🚄': [
        'Højhastighedstog',
        ':high_speed_train:',
        'jernbane',
        'lyntog',
        'tog'
    ],
    '🚅': [
        'Bullet Tog',
        ':bullet_train:',
        'Shinkansen',
        'Højhastighedstog med kuglenæse',
        'højhastighedstog',
        'tog'
    ],
    '🚆': [
        'Tog',
        ':train:',
        'jernbane',
        'køretøj'
    ],
    '🚇': [
        'Underjordisk',
        ':underground:',
        'Rør',
        'Metro',
        'Undervej',
        'køretøj',
        'undergrund',
        'undergrundsbane'
    ],
    '🚈': [
        'Let Skinner',
        ':light_rail:',
        'Tog',
        'køretøj',
        'letbane'
    ],
    '🚊': [
        'Sporvogn',
        ':tram:',
        'køretøj',
        'letbane',
        'trolleybus'
    ],
    '🚝': [
        'Monorail',
        ':monorail:',
        'Tog',
        'køretøj'
    ],
    '🚞': [
        'Bjergbaner',
        ':mountain_railway:',
        'Funicular',
        'Tog Og Bjerg',
        'bjerg',
        'bjergbane',
        'jernbane',
        'svævebane',
        'tog'
    ],
    '🚋': [
        'Sporvogn Bil',
        ':tram_car:',
        'køretøj',
        'sporvogn',
        'trolleybus',
        'vogn'
    ],
    '🚌': [
        'Bus',
        ':bus:',
        'Træner',
        'køretøj',
        'skolebus'
    ],
    '🚍': [
        'Kommende Bus',
        ':front_of_bus:',
        'Buskens Front',
        'bus',
        'forfra',
        'kørende',
        'køretøj'
    ],
    '🚎': [
        'Trolleybus',
        ':trolleybus:',
        'Elektrisk Bus',
        'bus',
        'køretøj',
        'letbane',
        'sporvogn',
        'trolley'
    ],
    '🚐': [
        'Minibus',
        ':minibus:',
        'Minivan',
        'Menneske-Mover',
        'bus',
        'varevogn'
    ],
    '🚑': [
        'Ambulance',
        ':ambulance:',
        'køretøj',
        'nødsituation'
    ],
    '🚒': [
        'Brand Motor',
        ':fire_engine:',
        'Brand Afdeling',
        'Brandbil',
        'brand',
        'køretøj'
    ],
    '🚓': [
        'Politi Bil',
        ':police_car:',
        'Cop Bil',
        'Side Af Politi Bil',
        'politi',
        'politibil'
    ],
    '🚔': [
        'Kommende Politibil',
        ':front_of_police_car:',
        'Front of Politi Car',
        'Cop Bil',
        'kørende politibil',
        'politi',
        'politibil forfra'
    ],
    '🚕': [
        'Taxa',
        ':taxi:',
        'New York Taxi',
        'Side Af Taxi',
        'bil',
        'køretøj',
        'taxi'
    ],
    '🚖': [
        'Taxa',
        ':front_of_taxi:',
        'Kommende Taxa',
        'Front of Taxi',
        'kørende taxa',
        'taxa forfra',
        'taxi'
    ],
    '🚗': [
        'Bil',
        ':car:',
        'Rød Bil',
        'Side Af Bil',
        'køretøj'
    ],
    '🚘': [
        'Kommende Automobil',
        ':front_of_car:',
        'Rød Bil',
        'Bil Front',
        'bil',
        'bil forfra',
        'fartøj',
        'kørende'
    ],
    '🚚': [
        'Levering Lastbil',
        ':lorry:',
        'Lastbil',
        'køretøj',
        'levering',
        'transport',
        'truck',
        'varevogn'
    ],
    '🚛': [
        'Leddelt Lastbil',
        ':articulated_lorry:',
        'Grøn Lastbil',
        'køretøj',
        'lastbil',
        'lastvogn',
        'levering',
        'transport',
        'truck'
    ],
    '🚜': [
        'Traktor',
        ':tractor:',
        'Gård',
        'køretøj'
    ],
    '🛻': [
        'Afhentning Lastbil',
        ':pickup_truck:',
        'åbent lad',
        'bil',
        'køretøj',
        'ladvogn',
        'lastbil',
        'pickup',
        'pickup truck',
        'transport',
        'varevogn'
    ],
    '🏎️': [
        'Racing Bil',
        ':racing_car:',
        'F1',
        'Formel 1',
        'Race Bil',
        'bil',
        'racerbil',
        'racerløb'
    ],
    '🏍️': [
        'Motorcykel',
        ':motorbike:',
        'racerløb'
    ],
    '🛵': [
        'Scooter',
        ':motor_scooter:',
        'Vespa',
        'Motor Cykel',
        'knallert',
        'transportmiddel'
    ],
    '🛺': [
        'Automatisk Rickshaw',
        ':auto_rickshaw:',
        'Tuk Tuk',
        'motor-rickshaw',
        'rickshaw'
    ],
    '🚲': [
        'Cykel',
        ':bike:',
        'drengecykel',
        'herrecykel',
        'tohjulet'
    ],
    '🛴': [
        'Spark Løbehjul',
        ':kick_scooter:',
        'løbehjul',
        'transportmiddel'
    ],
    '⛵': [
        'Sejlbåde',
        ':sailboat:',
        'Dinghy',
        'Yacht',
        'båd',
        'sejlbåd',
        'skib'
    ],
    '🚤': [
        'Speedbåd',
        ':speedboat:',
        'Motorbåd',
        'Kraftbåd',
        'båd'
    ],
    '🛳️': [
        'Passagerskib',
        ':passenger_ship:',
        'færge',
        'fartøj',
        'passager',
        'skib'
    ],
    '⛴️': [
        'Færge',
        ':ferry:',
        'båd'
    ],
    '🛥️': [
        'Motor Båd',
        ':motor_boat:',
        'båd',
        'fartøj',
        'motorbåd'
    ],
    '🚢': [
        'Krydstogtskib',
        ':cruise_ship:',
        'færge',
        'fartøj',
        'rejse',
        'skib',
        'titanic'
    ],
    '✈️': [
        'Fly',
        ':airplane:',
        'Aeroplane',
        'flyvemaskine',
        'rejse'
    ],
    '🌁': [
        'Tåget',
        ':foggy:',
        'Travel',
        'fog',
        'tåge'
    ],
    '🌉': [
        'Bro i mørke',
        ':bridge_at_night:',
        'Travel',
        'at',
        'bridge',
        'night',
        'bro',
        'bro i natten',
        'nat'
    ],
    '🚙': [
        'Firehjulstrækker',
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
        'bil',
        'fritid',
        'jeep',
        'køretøj'
    ],
    '🛩️': [
        'Lille Fly',
        ':small_airplane:',
        'fly',
        'flyvemaskine',
        'flyver',
        'lille flyvemaskine'
    ],
    '🚁': [
        'Helikopter',
        ':helicopter:',
        'fartøj'
    ],
    '🚟': [
        'Suspension Af Jernbaner',
        ':suspension_railway:',
        'fartøj',
        'hængende',
        'luftbane',
        'svævebane',
        'togbane'
    ],
    '🚠': [
        'Kabelbane',
        ':mountain_cableway:',
        'bjerg',
        'fartøj',
        'gondol',
        'kabel',
        'lift'
    ],
    '🚡': [
        'Antenne Tramway',
        ':aerial_tramway:',
        'Kabel Bil',
        'Gondola',
        'Ropeway',
        'fartøj',
        'gondol',
        'kabel',
        'lift',
        'svæve',
        'svævebane'
    ],
    '🛰️': [
        'Satellit',
        ':satellite:',
        'fartøj',
        'rummet'
    ],
    '🚀': [
        'Raket',
        ':rocket:',
        'Mellemrum Shuttle',
        'fartøj',
        'rumfartøj',
        'rummet',
        'rumskib'
    ],
    '🛸': [
        'Flyvende Saucer',
        ':flying_saucer:',
        'UFO',
        'flyvende tallerken',
        'marsmand',
        'rummet',
        'rumvæsen'
    ],
    '🚉': [
        'Togstation',
        ':train_station:',
        'Platform Af Tog',
        'jernbane',
        'station',
        'tog'
    ],
    '🚏': [
        'Busstoppested',
        ':bus_stop:',
        'bus',
        'stoppested'
    ],
    '🛣️': [
        'Motorvej',
        ':motorway:',
        'Vej',
        'Interstate'
    ],
    '🛤️': [
        'Jernbane Spor',
        ':railway_track:',
        'jernbane',
        'spor',
        'tog',
        'togspor'
    ],
    '🛫': [
        'Flyafgang',
        ':airplane_departure:',
        'Aftagning',
        'afgang',
        'afrejse',
        'fartøj',
        'fly',
        'indtjekning'
    ],
    '🛬': [
        'Fly Ankomst',
        ':airplane_arrival:',
        'Fly Ankommer',
        'Landing',
        'ankomme',
        'ankomst',
        'fartøj',
        'fly',
        'flyankomst'
    ],
    '🗾': [
        'Kort over Japan',
        ':map_of_japan:',
        'Japan',
        'kort',
        'landkort'
    ],
    '⛰️': [
        'Bjerg',
        ':mountain:'
    ],
    '🛘': [
        'Jordskred',
        ':landslide:',
        'avalanche',
        'danger',
        'disaster',
        'earthquake',
        'mountain',
        'mudslide',
        'rocks',
        'bjerg',
        'fare',
        'jordskælv',
        'katastrofe',
        'klipper',
        'lavine',
        'mudderskred',
        'sten',
        'ulykke'
    ],
    '🏔️': [
        'Sne Cappet Mountain',
        ':snow_capped_mountain:',
        'bjerg',
        'koldt',
        'sne',
        'sneklædt bjerg',
        'tinde'
    ],
    '🌋': [
        'Vulkan',
        ':volcano:',
        'vulkanudbrud'
    ],
    '🗻': [
        'Montér Fuji',
        ':mount_fuji:',
        'Fuji-san',
        'bjerg',
        'Fuji',
        'Fuji-bjerget'
    ],
    '🏕️': [
        'Camping',
        ':camping:',
        'Campingplads',
        'telt'
    ],
    '🏖️': [
        'Strand Med Paraply',
        ':beach_with_umbrella:',
        'parasol',
        'strand',
        'strand med parasol'
    ],
    '🏜️': [
        'Ørken',
        ':desert:',
        'kaktus',
        'sol'
    ],
    '🏝️': [
        'Ørken Ø',
        ':desert_island:',
        'ø',
        'øde',
        'palme'
    ],
    '🏞️': [
        'Nationalpark',
        ':national_park:',
        'park'
    ],
    '🏟️': [
        'Stadion',
        ':stadium:',
        'Grandstand',
        'Sport Stadion',
        'sport'
    ],
    '🏛️': [
        'Klassisk Bygning',
        ':classical_building:',
        'Græsk',
        'Rom',
        'bygning',
        'klassisk',
        'søjler',
        'tempel'
    ],
    '🏗️': [
        'Byggeri Konstruktion',
        ':building_construction:',
        'Krane',
        'byggeplads',
        'byggeri',
        'bygning',
        'konstruktion',
        'kran'
    ],
    '🧱': [
        'Mursten',
        ':brick:',
        'Construction',
        'bricks',
        'clay',
        'mortar',
        'wall',
        'ler',
        'mørtel',
        'mur',
        'væg'
    ],
    '🏘️': [
        'Huse Bygninger',
        ':houses_building:',
        'Gruppe af huse',
        'by',
        'bygning',
        'hus',
        'huse'
    ],
    '🏚️': [
        'Faldefærdigt hus',
        ':old_house:',
        'Forladt Hus',
        'Det Gamle Hus',
        'Hjemsøgt Hus',
        'bygning',
        'faldefærdig',
        'hus'
    ],
    '🏠': [
        'Hjem',
        ':home:',
        'Husets Bygning',
        'bygning',
        'hus',
        'villa'
    ],
    '🏡': [
        'Hus Med Have',
        ':house_with_garden:',
        'Hus Og Træ',
        'have',
        'hjem',
        'hus',
        'villa'
    ],
    '🏢': [
        'Kontor Bygning',
        ':office_building:',
        'Byens Bygning',
        'High-Rise Building',
        'bygning',
        'kontor',
        'kontorbygning'
    ],
    '🏣': [
        'Japansk Indlægskontor',
        ':japanese_post_office:',
        'Japansk Postmærke',
        'japansk',
        'posthus',
        'postkontor'
    ],
    '🏤': [
        'Indlæg Kontor',
        ':european_post_office:',
        'Det Europæiske Postkontor',
        'bygning',
        'europæisk posthus',
        'post',
        'posthus',
        'postkontor'
    ],
    '🏥': [
        'Hospital',
        ':hospital:',
        'ER',
        'A&E',
        'Nødlokalet',
        'Ulykke Og Nødsituation',
        'Røde Kors',
        'Medicinsk',
        'bygning',
        'doktor',
        'læge',
        'medicin',
        'sygehus'
    ],
    '🏦': [
        'Bank',
        ':bank:',
        'BK',
        'Bakkureru',
        'Bank Branch',
        'bygning',
        'pengeinstitut'
    ],
    '🏨': [
        'Hotel',
        ':hotel:',
        'Overnatning',
        'H Bygning',
        'bygning'
    ],
    '🏩': [
        'Kærlighed Hotel',
        ':love_hotel:',
        'Kærlighed Heart Hotel',
        'hotel',
        'kærlighedshotel',
        'romantik'
    ],
    '🏪': [
        'Bekvemmelighed Butik',
        ':convenience_store:',
        '24-Timers Butik',
        '7-11',
        'Hjørne Shop',
        'Kwik-E-Mart',
        'døgnåben',
        'døgnkiosk',
        'kiosk',
        'købmand'
    ],
    '🏫': [
        'Skole',
        ':school:',
        'Ur Tårn',
        'Elementær Høj Middel',
        'bygning'
    ],
    '🏬': [
        'Afdeling Butik',
        ':department_store:',
        'Shopping Center',
        'Butik',
        'forretning',
        'stormagasin',
        'varehus'
    ],
    '🏭': [
        'Fabrik',
        ':factory:',
        'Industrien',
        'Industri',
        'Forurening',
        'Smog',
        'bygning'
    ],
    '🏯': [
        'Japansk Slot',
        ':japanese_castle:',
        'Fort',
        'bygning',
        'slot'
    ],
    '🏰': [
        'Europæisk Slot',
        ':european_castle:',
        'Turrets',
        'borg',
        'bygning',
        'Europa',
        'europæisk',
        'slot'
    ],
    '💒': [
        'Kirke Hjerte',
        ':church_heart:',
        'Bryllup Kirke',
        'Ægteskab',
        'bryllup',
        'kærlighed',
        'kirke',
        'romantik'
    ],
    '🗼': [
        'Tokyo Tower',
        ':tokyo_tower:',
        'Eiffeltårnet',
        'Rødt Tårn',
        'Japan',
        'tårn',
        'Tokyo'
    ],
    '🗽': [
        'Statue af frihed',
        ':statue_of_liberty:',
        'New York',
        'frihed',
        'Frihedsgudinden',
        'gudinde',
        'Statue of Liberty'
    ],
    '⛪': [
        'Kirke Bygning',
        ':church_building:',
        'Kryds',
        'bygning',
        'kirke',
        'kors',
        'kristen',
        'religion'
    ],
    '🕌': [
        'Moské',
        ':mosque:',
        'Domed Tag',
        'Minaret',
        'islam',
        'muslim',
        'religion'
    ],
    '🛕': [
        'Hindu Tempel',
        ':hindu_temple:',
        'hindu',
        'hindutempel',
        'tempel'
    ],
    '🕍': [
        'Synagoge',
        ':synagogue:',
        'Jødisk',
        'Synagog',
        'Tempel',
        'jøde',
        'religion'
    ],
    '⛩️': [
        'Shinto-helligdom',
        ':shinto_shrine:',
        'Kami-no-michi',
        'alter',
        'religion',
        'shinto'
    ],
    '🕋': [
        'Kabaen',
        ':kaaba:',
        'Mecca',
        'islam',
        'muslim',
        'religion'
    ],
    '🏙️': [
        'Bylandskab',
        ':cityscape:',
        'by',
        'bygning',
        'højhus',
        'skyline',
        'storby'
    ],
    '⛱️': [
        'Paraply på jorden',
        ':beach_umbrella:',
        'Strand Paraply',
        'paraply',
        'parasol',
        'regn',
        'sol',
        'vejr'
    ],
    '🌄': [
        'Solopgang Over Bjerge',
        ':sunrise_over_mountains:',
        'Morgen',
        'Solopgang',
        'bjerge',
        'morgensol'
    ],
    '🌅': [
        'Solopgang',
        ':sunrise:',
        ':sunset:',
        'Solnedgang',
        'morgensol'
    ],
    '🌆': [
        'Bybillede på Dusk',
        ':cityscape_at_dusk:',
        'Orange Sky City',
        'Dusk By',
        'aften',
        'by',
        'by i solnedgang',
        'højhuse',
        'solnedgang'
    ],
    '🌇': [
        'Solnedgang Over Bygninger',
        ':sunset_over_buildings:',
        'By Solnedgang',
        'by',
        'højhuse',
        'skumring',
        'skyline',
        'solnedgang',
        'solnedgang bag bygninger',
        'storby'
    ],
    '🌃': [
        'Nat med stjerner',
        ':night_with_stars:',
        'By Om Natten',
        'Stjerneklar Nat',
        'nat',
        'skyline',
        'stjernehimmel',
        'stjerner',
        'storby'
    ],
    '🗿': [
        'Statue',
        ':moai:',
        'Påskeøens Statue',
        'Human Rock Carving',
        'Moyai Statue',
        'Moai',
        'Moai-statue',
        'stenstatue'
    ],
    '🌠': [
        'Skydning Stjerne',
        ':shooting_star:',
        'Når Du Ønsker Efter En Stjerne',
        'Meteoroid',
        'stjerne',
        'stjerneskud'
    ],
    '🌌': [
        'Mælkevej',
        ':milky_way:',
        'Galakse',
        'Nat Himmel',
        'Mellemrum',
        'Stjerner',
        'Univers',
        'mælkevejen'
    ],
    '🎑': [
        'Måne Visning Ceremony',
        ':moon_viewing_ceremony:',
        'Græs, Dumplings og Månen',
        'Høst Måne',
        'Midtefterårsfestival',
        'Tsukimi',
        'ceremoni',
        'fejring',
        'måne',
        'måneceremoni'
    ],
    '🛖': [
        'Høm',
        ':hut:',
        'hus',
        'hytte',
        'jurte',
        'rundhus'
    ],
    '🎢': [
        'Rulle Coaster',
        ':roller_coaster:',
        'Rollercoaster',
        'Tema Park',
        'forlystelse',
        'forlystelsespark',
        'rutsjebane',
        'tivoli'
    ],
    '🛝': [
        'Legeplads Dias',
        ':playground_slide:',
        'Baby',
        'Børn',
        'forlystelsespark',
        'glide',
        'leg',
        'lege',
        'legeplads',
        'legeplads-rutsjebane',
        'rutsje',
        'rutsjebane'
    ]
};
/*technologies (smartphones, laptops, etc.) and office*/
emojis_language[lang][10] = {
    '⌚': [
        'Se',
        ':watch:',
        'Tidsstykke',
        'Apple Watch',
        'armbåndsur',
        'ur'
    ],
    '⏰': [
        'Alarm Ur',
        ':alarm_clock:',
        'alarm',
        'ur',
        'vækkeur'
    ],
    '⏱️': [
        'Stopur',
        ':stopwatch:',
        'tid',
        'ur'
    ],
    '⏲️': [
        'Timer Ur',
        ':timer_clock:',
        'æggeur',
        'tidtager',
        'ur'
    ],
    '🕰️': [
        'Mantelpiece Ur',
        ':mantelpiece_clock:',
        'pynteur',
        'ur'
    ],
    '🧭': [
        'Kompas',
        ':compass:',
        'magnetisk',
        'navigation',
        'orientering',
        'verdenshjørne'
    ],
    '🕹️': [
        'Joystick',
        ':joystick:',
        'spil',
        'videospil'
    ],
    '🎙️': [
        'Studio Mikrofon',
        ':studio_microphone:',
        'mikrofon',
        'musik',
        'studie',
        'studiemikrofon'
    ],
    '🎚️': [
        'Niveau Slider',
        ':level_slider:',
        'lydstyrke',
        'musik',
        'volumenkontrol'
    ],
    '🎛️': [
        'Kontrolknapper',
        ':control_knobs:',
        'knapper',
        'musik'
    ],
    '📻': [
        'Radio',
        ':radio:',
        'Digital Radio',
        'Trådløs',
        'æteren'
    ],
    '📱': [
        'Mobiltelefon',
        ':mobile_phone:',
        'Smartphone',
        'iPhone',
        'Device',
        'mobil'
    ],
    '📲': [
        'Mobiltelefon med højre pil på venstre side',
        ':phone_call:',
        'Telefon Opkald',
        'Peger Til Telefon',
        'indgående opkald',
        'lav et opkald',
        'mobil med pil',
        'modtag et opkald'
    ],
    '☎️': [
        'Sort Telefon',
        ':rotary_phone:',
        'Roterende Telefon',
        ':red:',
        'fastnet',
        'telefon'
    ],
    '📞': [
        'Telefon Modtager',
        ':phone:',
        'Handset',
        'Telefon',
        ':black:',
        'Device',
        'kommunikation',
        'telefonrør'
    ],
    '📟': [
        'Personsøger',
        ':pager:',
        'Bieper',
        'Bleeper',
        'bipper',
        'kommunikation'
    ],
    '📠': [
        'Fax Maskine',
        ':fax_machine:',
        'Facsimile',
        'Fax',
        'faxmaskine',
        'kommunikation',
        'telefax'
    ],
    '🔋': [
        'Batteri',
        ':battery:',
        'AA Batteri',
        'Telefon Batteri',
        'opladet',
        'opladning'
    ],
    '🔌': [
        'Elektrisk Plug',
        ':power_cable:',
        'AC Adaptor',
        'Strømkabel',
        'Strøm Plug',
        'elektricitet',
        'elektrisk',
        'ledning',
        'stik'
    ],
    '💻': [
        'Bærbar',
        ':laptop:',
        ':computer:',
        'Notebook',
        'Personal Computer',
        'PC',
        'MacBook',
        'Surface',
        'Device',
        'bærbar computer',
        'computer',
        'laptop'
    ],
    '🖥️': [
        'Stationær computer',
        ':desktop_computer:',
        ':computer:',
        'iMac',
        'PC',
        'Device',
        'computer',
        'skærm',
        'stationær'
    ],
    '🖨️': [
        'Printer',
        ':printer:',
        'Device',
        'computer',
        'stationær'
    ],
    '⌨️': [
        'Tastatur',
        ':keyboard:',
        ':computer_keyboard:',
        'computer',
        'keyboard'
    ],
    '🖱️': [
        'Computer Mus',
        ':computer_mouse:',
        'Tre Knap Mus',
        'computer',
        'computermus',
        'knap',
        'mus'
    ],
    '🖲️': [
        'Trackball',
        ':trackball:',
        'computer'
    ],
    '💽': [
        'Cd-rom',
        ':blu_ray:',
        'Minidisc',
        'Cd',
        'Dvd',
        'Blu-ray',
        'BD',
        'computer',
        'disk',
        'minidisk'
    ],
    '💾': [
        'Diskettedrev',
        ':floppy_disk:',
        '3.5′′ Disk',
        'Disk',
        'computer',
        'diskette'
    ],
    '💿': [
        'Optisk Disk',
        ':cd:',
        'Cd',
        'Cd- ROM',
        'Kompakt Disk',
        'blu-ray',
        'computer',
        'disk',
        'dvd'
    ],
    '📀': [
        'Dvd',
        'DVD- ROM',
        ':dvd:',
        'Dvd Video',
        'blu-ray',
        'cd',
        'computer',
        'disk',
        'optisk'
    ],
    '🎥': [
        'Film Kamera',
        ':movie_camera:',
        'Hollywood',
        'Film',
        'biograf',
        'filme',
        'filmkamera'
    ],
    '🎞️': [
        'Film Rammer',
        ':film_frames:',
        'biograf',
        'film',
        'filmstrimmel',
        'strimmel'
    ],
    '📽️': [
        'Filmprojektor',
        ':film_projector:',
        'biograf',
        'film',
        'projektor',
        'video'
    ],
    '📺': [
        'Fjernsyn',
        ':tv:',
        'Tv'
    ],
    '📷': [
        'Digitalt Kamera',
        ':digital_camera:',
        'foto',
        'instagram',
        'kamera',
        'selfie',
        'snapshot',
        'video'
    ],
    '📸': [
        'Kamera med Flash',
        ':camera_flash:',
        'blitz',
        'kamera',
        'kamera med blitz',
        'video'
    ],
    '📹': [
        'Videokamera',
        ':video_camera:',
        'kamera',
        'video'
    ],
    '📼': [
        'Videokassette',
        ':vhs:',
        'VHS',
        'VCR',
        'Video- Bånd',
        'bånd',
        'gammeldags',
        'video',
        'videobånd'
    ],
    '💳': [
        'Kreditkort',
        ':credit_card:',
        'Debet Kort',
        'AMEX',
        'Diners Club',
        'Amerikansk Express',
        'Mastercard',
        'VISA-kort',
        'bank',
        'kort',
        'kredit',
        'penge'
    ],
    '📧': [
        'Mail',
        ':email:',
        'E-mail',
        'brev',
        'kommunikation'
    ],
    '📨': [
        'Indgående Konvolut',
        ':incoming_envelope:',
        'Konvolut Med Linjer',
        'Hurtig Konvolut',
        'brev',
        'e-mail',
        'indgående post',
        'konvolut',
        'modtag',
        'modtaget post',
        'post'
    ],
    '📩': [
        'Konvolut med nedadgående pil over',
        ':insert_in_envelope:',
        'Pil Konvolut Ned',
        'Indsæt I Konvolut',
        'brev',
        'e-mail',
        'konvolut',
        'post',
        'send',
        'sendt post',
        'udgående post'
    ],
    '📤': [
        'Udbakke',
        ':outbox_tray:',
        'kommunikation',
        'sendt'
    ],
    '📥': [
        'Indbakke',
        ':inbox_tray:',
        'kommunikation',
        'modtaget'
    ],
    '📮': [
        'Postkasse',
        ':postbox:',
        'post'
    ],
    '📁': [
        'Fil Mappe',
        ':file_folder:',
        'Mappe',
        'Lukket Filmappe',
        'dokument',
        'filer'
    ],
    '📂': [
        'Åbn Filmappe',
        ':open_file_folder:',
        'Mappe',
        'åben mappe',
        'dokument',
        'filer'
    ],
    '🗂️': [
        'Kartotekskort',
        ':card_index_dividers:',
        'kartotek',
        'kort'
    ],
    '📅': [
        'Kalender',
        ':calendar:',
        '17. Juli',
        'Verden Emoji-dag',
        'dato'
    ],
    '🗓️': [
        'Spiral Kalender Pad',
        ':spiral_calendar_pad:',
        'blok',
        'kalender',
        'spiral',
        'spiralkalender'
    ],
    '📆': [
        'Tear-Off Kalender',
        ':day_calendar:',
        'Dag Kalender',
        'Skrivebordskalender',
        'afrivningskalender',
        'dato',
        'kalender',
        'kalenderblok'
    ],
    '📈': [
        'Forøgelse Af Diagram',
        ':increasing_chart:',
        'Positivt Diagram',
        'Retning Af Graf',
        'Diagram med opadgående tendens',
        'diagram',
        'graf',
        'opadgående graf',
        'tendens'
    ],
    '📉': [
        'Kortnedgang',
        ':decreasing_chart:',
        'Negativ Diagram',
        'Grafen For Punkter',
        'Diagram med nedadgående tendens',
        'diagram',
        'graf',
        'nedadgående graf',
        'tendens'
    ],
    '📊': [
        'Bjælke Diagram',
        ':bar_chart:',
        'Linje Graf',
        'diagram',
        'graf',
        'søjlediagram'
    ],
    '📌': [
        'Tegnestift',
        ':pushpin:',
        'Thumb Tack',
        ':red:',
        'stift'
    ],
    '📋': [
        'Udklipsholder',
        ':clipboard:',
        'clipboard',
        'noter',
        'skriveunderlag'
    ],
    '📍': [
        'Rund Pushpin',
        ':round_pushpin:',
        'Dropped Pin',
        'Kort Pin',
        'Fastgør',
        'Rød Stift',
        ':red:',
        'nål',
        'rund tegnestift',
        'stift',
        'tegnestift'
    ],
    '📎': [
        'Papirclip',
        ':paperclip:',
        'Clippy',
        'clips',
        'papirclips'
    ],
    '📏': [
        'Lige Hersker',
        ':straight_ruler:',
        'lige kant',
        'lineal',
        'matematik'
    ],
    '📐': [
        'Trekantet Hersker',
        ':triangular_ruler:',
        'Trekantlineal',
        'matematik',
        'tegnetrekant',
        'vinkel',
        'vinkelmåler'
    ],
    '✂️': [
        'Saks',
        ':scissors:',
        'Klip',
        'klippe',
        'papir',
        'værktøj'
    ],
    '✏️': [
        'Blyant',
        ':pencil:',
        'Lead Blyant',
        'skrive'
    ],
    '✒️': [
        'Sort Nib',
        ':black_nib:',
        'Pen Nib',
        'Springvand Pen',
        'fyldepen',
        'pen',
        'sort fyldepen'
    ],
    '🖋️': [
        'Springvand Pen',
        ':fountain_pen:',
        'Nederste Venstre Springvand Pen',
        'fyldepen',
        'pen'
    ],
    '🖊️': [
        'Kuglepen',
        ':pen:',
        'Nederste Venstre Kuglepen',
        'Kuglepen Pen',
        'pen'
    ],
    '🖌️': [
        'Pensel',
        ':paintbrush:',
        'Børste',
        'Nedre Venstre Pensel',
        'maleri',
        'malerpensel',
        'maling'
    ],
    '🖍️': [
        'Farvekridt',
        ':crayon:',
        'Nedre Venstre Crayon',
        'farveblyant',
        'fedtfarve'
    ],
    '📝': [
        'Notat',
        ':memo:',
        'Memorandum',
        'Bemærkning',
        'Blyant Og Papir',
        'blyant',
        'kommunikation',
        'memo'
    ],
    '🗑️': [
        'Indkøbskurv',
        ':wastepaper_basket:',
        'Skrald Dåse',
        'Rubbish Bin',
        'Papirkurven Dåse',
        'papirkurv',
        'skraldespand'
    ],
    '📡': [
        'Satellit Antenne',
        ':satellite_antenna:',
        'aliens',
        'antenne',
        'parabol',
        'parabolantenne',
        'radioteleskop',
        'rumvæsner',
        'satellit'
    ],
    '🔭': [
        'Teleskop',
        ':telescope:',
        'Stjernekigger',
        'astronomi',
        'redskab',
        'stjernekikkert',
        'værktøj',
        'videnskab'
    ],
    '🔬': [
        'Mikroskop',
        ':microscope:',
        'Magnify',
        'Videnskab',
        'naturfag',
        'redskab',
        'værktøj'
    ],
    '📭': [
        'Åbn postkasse med sænket flag',
        ':open_mailbox_lowered:',
        'åben postkasse',
        'åben postkasse med sænket flag',
        'brev',
        'post',
        'postkasse'
    ],
    '📬': [
        'Åbn postkasse med hævet flag',
        ':open_mailbox_raised:',
        'Åbn Postkasse',
        'åben postkasse med hævet flag',
        'brev',
        'post',
        'postkasse',
        'postkasse med brev'
    ],
    '📪': [
        'Lukket postkasse med sænket flag',
        ':closed_mailbox_lowered:',
        'brev',
        'post',
        'postkasse',
        'postkasse med flag nede'
    ],
    '📫': [
        'Lukket postkasse med hævet flag',
        ':closed_mailbox_raised:',
        'brev',
        'post',
        'postkasse',
        'postkasse med flag op'
    ],
    '📰': [
        'Avis',
        ':newspaper:',
        'nyheder'
    ],
    '🗞️': [
        'Rolled-Up Avis',
        ':rolled_up_newspaper:',
        'Avis Levering',
        'avis',
        'nyheder',
        'sammenrullet'
    ],
    '📄': [
        'Side Vender Op',
        ':printed_page:',
        'Trykt Side',
        'dokument',
        'side'
    ],
    '📜': [
        'Rul',
        ':scroll:',
        'Grad',
        'Parchment',
        'papir',
        'skriftrulle'
    ],
    '📃': [
        'Side med Curl',
        ':curled_page:',
        'Curled Page',
        'Curly Page',
        'ark',
        'dokument',
        'papir',
        'side',
        'side med fold'
    ],
    '📓': [
        'Notesbog',
        ':notebook:',
        'Sort Og Hvid Bog',
        'noter'
    ],
    '📔': [
        'Notesbog med dekorativ omslag',
        ':notebook_decorative_cover:',
        'notesbog',
        'notesbog med udsmykning'
    ],
    '📕': [
        'Lukket Bog',
        ':closed_book:',
        'Rød Bog',
        'Rød Tekstbog',
        ':red:',
        'bog'
    ],
    '📖': [
        'Åbn Bog',
        ':open_book:',
        'Bog',
        'Novel',
        'åben bog',
        'læse'
    ],
    '📗': [
        'Grøn Bog',
        ':green_book:',
        'Grønt Tekstbog',
        ':green:',
        'bog'
    ],
    '📘': [
        'Blå Bog',
        ':blue_book:',
        'Blå Tekstbog',
        ':blue:',
        'bibliotek',
        'bog',
        'læse',
        'læsning',
        'skolebog',
        'uddannelse'
    ],
    '📙': [
        'Orange Bog',
        ':orange_book:',
        'Orange Tekstbog',
        ':orange:',
        'bog'
    ],
    '📚': [
        'Bøger',
        ':books:',
        'Bøger Pile',
        'Stak Af Bøger',
        'bibliotek',
        'bog',
        'læse',
        'læsning',
        'romaner',
        'skole',
        'studie',
        'uddannelse'
    ],
    '🗳️': [
        'Ballot Box med Ballot',
        ':ballot_box:',
        'Stemmeboks',
        'Afstemning',
        'boks',
        'kasse',
        'stemme',
        'urne',
        'valgurne med stemmeseddel'
    ],
    '🗄️': [
        'Filkabinet',
        ':file_cabinet:',
        'Indkapsling Kabinet',
        'arkiv',
        'arkivskab',
        'skab'
    ],
    '🗃️': [
        'Kort Fil Boks',
        ':card_file_box:',
        'arkiv',
        'arkivkasse',
        'kasse',
        'pap'
    ],
    '🖇️': [
        'Sammenkædede Paperclips',
        ':linked_paperclips:',
        ':gray:',
        ':grey:',
        'clips',
        'papirclip',
        'sammensat',
        'sammensatte papirclips'
    ]
};
/*clothes and accessories*/
emojis_language[lang][11] = {
    '👣': [
        'Fodspor',
        ':footprints:',
        'Fod',
        'Fodtrin',
        'fødder'
    ],
    '👓': [
        'Briller',
        ':glasses:',
        'Eveybriller',
        'beklædning',
        'solbriller'
    ],
    '🕶️': [
        'Solbriller',
        ':sunglasses:',
        'briller',
        'mørk',
        'øje'
    ],
    '🥽': [
        'Sikkerhedsbriller',
        ':goggles:',
        'beskyttelsesbriller',
        'dykkerbriller',
        'øjenbeskyttelse',
        'svejse',
        'svømme'
    ],
    '🥼': [
        'Lab Frakke',
        ':lab_coat:',
        'eksperiment',
        'forsker',
        'kittel',
        'laboratorie',
        'læge',
        'videnskabsmand'
    ],
    '👔': [
        'Slips',
        ':necktie:',
        'Forretningshirt',
        'Shirt And Tie',
        'beklædning',
        'skjorte'
    ],
    '👕': [
        'T-shirt',
        ':t_shirt:',
        ':t-shirt:',
        'Tee Shirt',
        'Polo Shirt',
        'beklædning',
        'bluse',
        'trøje'
    ],
    '👖': [
        'Bukser',
        ':jeans:',
        'Denim',
        'beklædning',
        'jeans',
        'tøj'
    ],
    '🧣': [
        'Halstørklæde',
        ':scarf:',
        'beklædning',
        'hals',
        'vinter'
    ],
    '🧤': [
        'Handsker',
        ':gloves:',
        'beklædning',
        'hånd',
        'vanter',
        'vinter'
    ],
    '🧥': [
        'Frakke',
        ':coat:',
        'beklædning',
        'dynejakke',
        'jakke',
        'vinter'
    ],
    '🧦': [
        'Sokker',
        ':socks:',
        'beklædning',
        'strømper'
    ],
    '👗': [
        'Kjole',
        ':dress:',
        'Nederdel',
        'Ned',
        'beklædning'
    ],
    '👘': [
        'Kimono',
        ':kimono:',
        'Dressing Gown',
        'Japansk Kjole',
        'beklædning',
        'kåbe'
    ],
    '👙': [
        'Bikini',
        ':bikini:',
        'badende',
        'Badedragt',
        'badetøj',
        'beklædning',
        'pool',
        'strand'
    ],
    '🩱': [
        'Ét Stykke Svømning',
        'one_piece_badedragt',
        'Enstykke_badedragt',
        'badedragt',
        'badetøj'
    ],
    '👚': [
        'Kvinde Tøj',
        ':womans_clothes:',
        'Blouse',
        'Lyserød Skjorte',
        'beklædning',
        'bluse'
    ],
    '👛': [
        'Pung',
        ':purse:',
        'Tegnebog',
        'pengepung'
    ],
    '👜': [
        'Håndtaske',
        ':handbag:',
        'taske'
    ],
    '👝': [
        'Koblingspose',
        ':clutch_bag:',
        'Kobling',
        'Lille Taske',
        'Pouch',
        'clutch',
        'pung',
        'taske'
    ],
    '🎒': [
        'Rygsæk',
        ':backpack:',
        'Pose',
        'Skoletaske',
        'Skole Satchel',
        'Rucksack',
        'skole',
        'taske'
    ],
    '👞': [
        'Herresko',
        ':mans_shoe:',
        'Mans Shoe',
        'Sko',
        'Brun Serie',
        'Kjole Vis'
    ],
    '👟': [
        'Atletisk Sko',
        ':athletic_shoe:',
        'Kørende Sko',
        'Sneaker',
        'Løber',
        'Træner',
        'Tennis Sko',
        'fritidssko',
        'gummisko',
        'løbesko',
        'sko',
        'sneakers',
        'tennissko'
    ],
    '🥾': [
        'Vandretur Boot',
        ':hiking_boot:',
        'backpacking',
        'camping',
        'friluft',
        'støvle',
        'vandre',
        'vandrestøvle'
    ],
    '🥿': [
        'Flad Sko',
        ':flat_shoe:',
        'ballerina',
        'ballerinasko',
        'damesko',
        'slippers'
    ],
    '👠': [
        'High-Heeled Sko',
        ':high_heeled_shoe:',
        ':high_heel:',
        'Stiletto',
        'Høje Hæle',
        'højhælet sko',
        'sko',
        'stiletter'
    ],
    '👡': [
        'Kvinde Sandal',
        ':womans_sandal:',
        'Hæklet Sandal',
        'Sandaler',
        'Sandal',
        'damesandal',
        'sko'
    ],
    '👢': [
        'Kvinde Støvler',
        ':womans_boots_',
        'Cowgirl Støvler',
        'Høje Støvler I Knæ',
        'Hælede Støvler',
        'damestøvle',
        'sko',
        'støvler'
    ],
    '👑': [
        'Krone',
        ':crown:',
        'Konge',
        'Dronning',
        'Prins',
        'Kongelig',
        'Prinsesse',
        ':gold:',
        ':yellow:',
        'diadem'
    ],
    '👒': [
        'Hat',
        ':hat:',
        'Kvinde Hat',
        'Hat Med Bue',
        'Dame Hat',
        'beklædning',
        'damehat',
        'festhat'
    ],
    '🎩': [
        'Høj hat',
        ':top_hat:',
        'Formelt Slid',
        'Groom',
        ':black:',
        'hat',
        'sort hat',
        'tryllekunstner'
    ],
    '🎓': [
        'Graduering Cap',
        ':graduation_cap:',
        'Kollegiet',
        'Graduate',
        'Mørtel Bræt',
        'Universitet',
        'Firkantet Akademisk Cap',
        ':black:',
        'eksamen',
        'eksamenshat',
        'hat'
    ],
    '🧢': [
        'Faktureret Hætte',
        ':billed_cap:',
        'Baseball Cap',
        'baseballkasket',
        'cap',
        'kasket'
    ],
    '⛑️': [
        'Hjelm med hvid kors',
        ':helmet_with_white_cross:',
        ':helmet_with_cross:',
        ':rescue_worker_helmet:',
        ':rescue_workers_helmet:',
        'Redningsarbejdere Hjelm',
        ':red:',
        ':white:',
        'ansigt',
        'hjelm',
        'hjelm med hvidt kors',
        'kors',
        'nødhjælp'
    ],
    '💼': [
        'Kort',
        ':briefcase:',
        'Kuffert',
        'attachémappe',
        'mappe'
    ],
    '🎖️': [
        'Militær Medalje',
        ':military_medal:',
        ':medal:',
        'Medalje',
        'Medaljon',
        'Militær Dekoration',
        'dekoreret',
        'fejring',
        'militær',
        'militærmedalje'
    ],
    '📿': [
        'Bøn Perler',
        ':prayer_beads:',
        'Dhikr Perler',
        'Rosenkrans',
        'bedekrans',
        'bøn',
        'halskæde',
        'påklædning',
        'perler',
        'religion'
    ],
    '🎗️': [
        'Påmindelse Ribbo',
        ':reminder_ribbo:',
        'bånd',
        'fejring',
        'minde',
        'mindebånd'
    ],
    '🤿': [
        'Dykning Maske',
        ':diving_mask:',
        'dykke',
        'dykkermaske',
        'maske',
        'snorkel'
    ],
    '🦺': [
        'Sikkerhed Vest',
        ':safety_vest:',
        'nødsituation',
        'sikkerhed',
        'sikkerhedsvest',
        'vest'
    ],
    '🥻': [
        'Sari',
        ':sari:',
        'Saree',
        'Shari',
        'kjole',
        'tøj'
    ],
    '🩲': [
        'Korte',
        ':briefs:',
        'Undies',
        'Underwear',
        'Underpants',
        'Jocks',
        'Panties',
        'badebukser',
        'badetøj',
        'bikiniunderdel',
        'undertøj'
    ],
    '🩳': [
        'Korte',
        ':shorts:',
        'badebukser',
        'shorts',
        'underbukser'
    ],
    '🛼': [
        'Rulle Skate',
        ':roller_skate:',
        'Inline Skate',
        'Rulle Derby',
        'rulle',
        'rulleskøjte',
        'skøjte',
        'sport'
    ],
    '🩴': [
        'Vend Flop',
        ':flip_flop:',
        'Trusse Sandal',
        'badesandaler',
        'ferie',
        'klipklapper',
        'sandaler',
        'strand',
        'strandsandaler',
        'zōri'
    ],
    '🪖': [
        'Militær Hjelm',
        ':military_helmet:',
        'hær',
        'hjelm',
        'krig',
        'kriger',
        'militær',
        'militærhjelm',
        'soldat'
    ],
    '🩰': [
        'Ballet Sko',
        ':ballet_shoes:',
        'Pointe Sko',
        'ballerina',
        'ballet',
        'balletsko',
        'dans',
        'danserinde'
    ],
    '🩼': [
        'Krykke',
        ':crutch:',
        'handicap',
        'hjælp',
        'hjælp til førlighed',
        'hjælpe',
        'invaliditet',
        'skadet',
        'stok'
    ]
};
/*hands and parts of body*/
emojis_language[lang][12] = {
    '👋{{skin_tone}}': [
        'Venter Håndskilt',
        ':wave:',
        ':waving_hand:',
        'Farvel',
        'Hånd Bølge',
        'Hej',
        'Hi',
        'hallo',
        'hånd',
        'hilsen',
        'vi ses',
        'vink',
        'vinker'
    ],
    '🖐{{skin_tone}}': [
        'Hånd med Fingers Splayed',
        ':hand_splayed:',
        ':raised_hand_with_fingers_splayed:',
        ':hand_with_fingers_splayed:',
        'Fem Hånd',
        'Splayed Hand',
        'Raised Hand med Fingers Splayed',
        'finger',
        'hånd',
        'hånd med spredte fingre',
        'krop',
        'spredte',
        'stop'
    ],
    '🤚{{skin_tone}}': [
        'Startet bagside af hånd',
        ':raised_back_of_hand:',
        ':back_of_hand:',
        'Baghånd',
        'bagside af hånd',
        'hånd',
        'håndryg',
        'løftet hånd',
        'løftet håndryg'
    ],
    '✋{{skin_tone}}': [
        'Forhøjet Hånd',
        ':raised_hand:',
        ':hand:',
        'Høj Fem',
        'Stop',
        'hævet hånd',
        'hånd',
        'high five',
        'krop',
        'løftet hånd'
    ],
    '🖖{{skin_tone}}': [
        'Vulcan-hilsen',
        ':vulcan_salute:',
        'Spock',
        'Stjerne Trek',
        'Hævet hånd med del mellem midterste og Ring Fingers',
        'finger',
        'hånd',
        'krop',
        'vulcan'
    ],
    '👌{{skin_tone}}': [
        'OK Hånd Signér',
        ':ok_hand:',
        'Okay',
        'Perfekt',
        'Ja',
        'aftale',
        'fino',
        'forstået',
        'godt',
        'i orden',
        'OK',
        'OK-håndtegn',
        'OK-tegn',
        'super'
    ],
    '✌{{skin_tone}}': [
        'Sejr Hånd',
        ':victory_hand:',
        'Luft Tilbud',
        'Fred Skilt',
        'V Skilt',
        'fred',
        'sejr',
        'v-tegn',
        'yeah'
    ],
    '🤞{{skin_tone}}': [
        'Krydsede Fingre',
        ':crossed_fingers:',
        'Fingre Krydset',
        'Held Og Lykke',
        'Hånd med indeks og mellemste Fingers krydsede',
        'finger',
        'håb',
        'hånd',
        'krop',
        'krydser fingre'
    ],
    '🤟{{skin_tone}}': [
        'Kærlighed-You Bevægelse',
        ':love_you_gesture:',
        ':i_love_you_hand_sign:',
        'Jeg Elsker Dig Håndskilt',
        'elsker dig',
        'elsker dig-gestus',
        'hånd',
        'håndtegn',
        'tre fingre'
    ],
    '🤘{{skin_tone}}': [
        'Signering af hornene',
        ':the_horns:',
        ':sign_of_the_horns:',
        ':metal:',
        'Devil Fingre',
        'Kraftig Metal',
        'Rock Til',
        'djævletegn',
        'finger',
        'fingre',
        'hånd',
        'heavy metal',
        'horn',
        'metal',
        'rock'
    ],
    '🤙{{skin_tone}}': [
        'Ring Til Mig Hånd',
        ':call_me_hand:',
        ':call_me:',
        'Telefon Hånd',
        'Shaka',
        'hånd',
        'krop',
        'opringning',
        'ring til mig-hånd',
        'ringer',
        'telefonhånd'
    ],
    '🤏{{skin_tone}}': [
        'Knib Hånd',
        ':pinching_hand:',
        'en smule',
        'fingre',
        'hånd',
        'lidt',
        'lille smule',
        'mængde',
        'nive',
        'pegefinger',
        'tommelfinger'
    ],
    '👈{{skin_tone}}': [
        'Bagside Indeks Retning Til Venstre',
        ':backhand_index_pointing_left:',
        ':point_left:',
        'Hvidt Venstrepegende Baghåndsindeks',
        'finger',
        'finger peger til venstre',
        'pegefinger',
        'peger mod venstre',
        'peger til venstre'
    ],
    '👉{{skin_tone}}': [
        'Bagside Indeks Retter Højre',
        ':backhand_index_pointing_right:',
        ':point_right:',
        'Hvidt Højrepegende Baghåndindeks',
        'finger',
        'finger peger til højre',
        'pegefinger',
        'peger mod højre',
        'peger til højre'
    ],
    '👆{{skin_tone}}': [
        'Bagside Indeks Retning Op',
        ':point_up_2:',
        ':backhand_index_pointing_up:',
        'White Up Pointing Backhand Index',
        'Midterste Finger',
        'finger',
        'finger peger op',
        'pegefinger',
        'peger op',
        'peger opad'
    ],
    '👇{{skin_tone}}': [
        'Bagside Indeks Retning Ned',
        ':point_down:',
        ':backhand_index_pointing_down:',
        'White Down Pointing Backhand Index',
        'Retter Ned',
        'finger',
        'finger peger ned',
        'pegefinger',
        'peger ned',
        'peger nedad'
    ],
    '☝{{skin_tone}}': [
        'Indeks Fingerpegning Op',
        ':point_up:',
        ':index_pointing_up:',
        'White Up Pointing Indeks',
        'Hemmelighed',
        'finger',
        'hånd',
        'krop',
        'op',
        'pege',
        'pegefinger',
        'rækker finger op'
    ],
    '🖕{{skin_tone}}': [
        'Midterste Finger',
        ':middle_finger:',
        'Vend Fuglen',
        'Rude Finger',
        'Omvendt hånd med Midterfinger udvidet',
        'finger',
        'fuck',
        'hånd',
        'krop',
        'langefinger'
    ],
    '👍{{skin_tone}}': [
        'Thumbs Up Tilmeld',
        ':thumbs_up_sign:',
        'Ligesom',
        'Ja',
        'forstået',
        'godt',
        'håndtegn',
        'ok',
        'okay',
        'super',
        'thumbs up',
        'tommelfinger op',
        'yes'
    ],
    '👎{{skin_tone}}': [
        'Tommelfinger Ned Skilt',
        ':thumbs_down_sign:',
        'Dårlig',
        'Dislike',
        'Nej',
        'dårligt',
        'håndtegn',
        'ikke okay',
        'nedstemt',
        'tommelfinger ned'
    ],
    '✊{{skin_tone}}': [
        'Hævet knytnæve',
        ':raised_fist:',
        'Næppe Pumpe',
        'hånd',
        'knytnæve',
        'knyttet',
        'løftet knytnæve',
        'slå',
        'solidaritet'
    ],
    '👊{{skin_tone}}': [
        'Kommende Næse',
        ':oncoming_fist:',
        'Bro Fist',
        'Brofist',
        'Næppe Hop',
        'Stanse',
        'Lukket Knæve',
        'Fisted Håndskilt',
        'hånd',
        'knytnæve',
        'knyttet hånd'
    ],
    '🤛{{skin_tone}}': [
        'Venstre Nederst',
        ':left_fist_bump:',
        'hånd',
        'hånd knyttet mod venstre',
        'knytnæve',
        'knyttet hånd',
        'venstre',
        'venstrevendt'
    ],
    '🤜{{skin_tone}}': [
        'Højre Fist Hop',
        ':right_fist:bump:',
        'hånd',
        'hånd knyttet mod højre',
        'højre',
        'højrevendt',
        'knytnæve',
        'knyttet hånd'
    ],
    '🤌{{skin_tone}}': [
        'Sammensatte Fingre',
        ':pinched_fingers:',
        'Ma Che Vuoi',
        'Fingerpung',
        'fingre',
        'gestus',
        'håndtegn',
        'kom nu',
        'samlede fingre',
        'sammenknebne',
        'sarkastisk',
        'udspørge'
    ],
    '👏{{skin_tone}}': [
        'Clapping Hænder Signering',
        ':cap:',
        ':clapping_hands:',
        'Bifald',
        'Clap',
        'Klemme',
        'Golf Klap',
        'Runde Bifald',
        'applaus',
        'klap',
        'klappende hænder',
        'klapper',
        'klapsalve'
    ],
    '🙌{{skin_tone}}': [
        'Person Raising begge hænder i fejring',
        ':raised_hands:',
        ':raising_hands:',
        'Stigende Hænder',
        'Våben I Luften',
        'Banzai',
        'Festivus Mirakel',
        'Hallelujah',
        'Hæv Hænder',
        'To Hænder',
        'begge hænder oppe',
        'hænderne over hovedet',
        'hurra',
        'juhu',
        'løftede hænder'
    ],
    '👐{{skin_tone}}': [
        'Åbn Hænder Signering',
        ':open_hands_sign:',
        'Kniv',
        'Jazz Hænder',
        'åbne hænder',
        'åbne hænder-tegn',
        'håndtegn'
    ],
    '🤲{{skin_tone}}': [
        'Palmer Op Sammen',
        ':palms_up_together:',
        'Dua',
        'bede',
        'bøn',
        'håndflader samlet og løftet',
        'ønske'
    ],
    '🤝{{skin_tone}}': [
        'Håndtryk',
        ':handshake:',
        'Rystende Hænder',
        'aftale',
        'enighed',
        'hænder',
        'hilsen',
        'mødes'
    ],
    '🙏{{skin_tone}}': [
        'Foldede Hænder',
        ':folded_hands:',
        'Namaste',
        'Venligst',
        'Bøn',
        'Tak',
        'Person med foldede hænder',
        'bede',
        'high five',
        'namasté'
    ],
    '✍{{skin_tone}}': [
        'Brænder Hånd',
        ':writing_hand:',
        'hånd',
        'skrive',
        'skrivende hånd'
    ],
    '🫱{{skin_tone}}': [
        'Højre Hånd',
        ':rightwards_hand:',
        'give hånd',
        'hånd',
        'hånd til højre',
        'håndtryk',
        'højre',
        'holde',
        'nå',
        'række ud',
        'rækkevidde'
    ],
    '🫲{{skin_tone}}': [
        'Venstre Hånd',
        ':leftwards_hand:',
        'give hånd',
        'hånd',
        'hånd til venstre',
        'håndtryk',
        'holde',
        'nå',
        'række ud',
        'rækkevidde',
        'venstre'
    ],
    '🫳{{skin_tone}}': [
        'Palm Ned Hånd',
        ':palm_down_hand:',
        'afslå',
        'afvise',
        'genne væk',
        'hånd',
        'håndflade nedad',
        'samle op',
        'tabe',
        'tabt',
        'tag op',
        'tage op'
    ],
    '🫴{{skin_tone}}': [
        'Palm Op Hånd',
        ':palm_up_hand:',
        'fortæl mig',
        'hånd',
        'håndflade opad',
        'holde',
        'kom',
        'løfte',
        'lokke',
        'tilbud',
        'tilbyde',
        'ved ikke'
    ],
    '🫰{{skin_tone}}': [
        'Hånd med indeks Finger og tommelfinger krydsede',
        ':hand_with_index_finger_and_thumb_crossed:',
        '<3',
        'dyrt',
        'elsker',
        'hånd',
        'hjerte',
        'kærlighed',
        'knips',
        'krydset pegefinger og tommelfinger',
        'penge'
    ],
    '🫵{{skin_tone}}': [
        'Indeks peger på fremviseren',
        ':index_pointing_at_the_viewer:',
        'dig',
        'finger',
        'hånd',
        'pege',
        'pegefinger',
        'peger',
        'peger på seeren'
    ],
    '🫶{{skin_tone}}': [
        'Hjerte Hænder',
        ':heart_hands:',
        'Kærlighed',
        '<3',
        'elsker',
        'elsker dig',
        'elsker jer',
        'hænder',
        'hjerte',
        'hjertehænder'
    ],
    '💪{{skin_tone}}': [
        'Bøjelige Biceps',
        ':flexed_biceps:',
        'Flexing Arm Muscles',
        'Musle',
        'Stærk',
        'armmuskler',
        'biceps',
        'bodybuilder',
        'bodybuilding',
        'flex',
        'muskel',
        'vægtløfter'
    ],
    '🦵{{skin_tone}}': [
        'Ben',
        ':leg:',
        'halte',
        'humpe',
        'knæ',
        'sparke'
    ],
    '🦶{{skin_tone}}': [
        'Fod',
        ':foot:',
        'ankel',
        'sparke',
        'trampe'
    ],
    '👂{{skin_tone}}': [
        'Øre',
        ':ear:',
        'Ører',
        'Høring',
        'Lytter',
        'høre',
        'krop',
        'lyd',
        'lytte'
    ],
    '👃{{skin_tone}}': [
        'Næse',
        ':nose:',
        'Smelling',
        'Sniffing',
        'Stinky',
        'ansigt',
        'dufte',
        'krop',
        'lugte'
    ],
    '🦻{{skin_tone}}': [
        'Øre med høreapparat',
        ':ear_with_hearing_aid:',
        'høreapparat',
        'tilgængelighed'
    ],
    '🧠': [
        'Hjerne',
        ':brain:',
        ':pink:',
        'intelligent'
    ],
    '🦷': [
        'Tand',
        ':tooth:',
        ':white:',
        'tandlæge'
    ],
    '👀': [
        'Øjne',
        ':eyes:',
        'Øjenbolde',
        'Shifty Øjne',
        'Vise Øjne',
        'ansigt',
        'se'
    ],
    '👁️': [
        'Øjne',
        ':eye:',
        'Enkelt Øje',
        'krop',
        'øje'
    ],
    '👅': [
        'Tunge Ud',
        ':tongue_out:',
        ':red:',
        'krop',
        'slikke',
        'smage',
        'tunge'
    ],
    '👄': [
        'Mundhed',
        ':mouth:',
        'Kys Læber',
        'Læber',
        ':red:',
        'krop',
        'kys',
        'læbestift',
        'mund'
    ],
    '🫦': [
        'Biting Læbe',
        ':biting_lip:',
        'Læber',
        ':red:',
        'angst',
        'bange',
        'bekymret',
        'bekymring',
        'bide',
        'flirt',
        'kys',
        'læbe',
        'læbestift',
        'nervøs',
        'sexet',
        'utryg'
    ],
    '🫀': [
        'Anatomisk Hjerte',
        ':anatomical_heart:',
        ':red:',
        'anatomi',
        'blodomløb',
        'hjerte',
        'hjerteklap',
        'hjertekule',
        'hjerteslag',
        'organ',
        'puls',
        'rigtigt hjerte',
        'rød'
    ],
    '🫁': [
        'Lunger',
        ':lungs:',
        ':red:',
        'ånde',
        'åndedræt',
        'indånding',
        'krop',
        'organ',
        'respiration',
        'trække vejret',
        'udånding',
        'vejrtrækning'
    ],
    '🦾': [
        'Mekanisk Arm',
        ':mechanical_arm:',
        'Stærk',
        ':gray:',
        ':grey:',
        'handicap',
        'protese'
    ],
    '🦿': [
        'Mekanisk Ben',
        ':mechanical_leg:',
        ':gray:',
        ':grey:',
        'handicap',
        'protese'
    ],
    '💅{{skin_tone}}': [
        'Søm Polsk',
        ':nail_polish:',
        'Fingre',
        'Manicure',
        'Nonchalant',
        'hånd',
        'kosmetik',
        'negle',
        'neglelak'
    ],
    '🤳{{skin_tone}}': [
        'Selfie',
        ':selfie:',
        'Telefon Kamera',
        'Selfie Hand',
        'arm',
        'foto',
        'kamera',
        'mobiltelefon',
        'tager selfies',
        'telefon'
    ],
    '🫸{{skin_tone}}': [
        'Hånd skubber mod højre',
        ':rightwards_pushing_hand:',
        'afslå',
        'blokere',
        'hånd',
        'highfive',
        'mod højre',
        'nægte',
        'skubbe',
        'stop',
        'vent'
    ],
    '🫷{{skin_tone}}': [
        'Hånd skubber mod venstre',
        ':leftwards_pushing_hand:',
        'afslå',
        'blokere',
        'hånd',
        'highfive',
        'mod venstre',
        'nægte',
        'skubbe',
        'stop',
        'vent'
    ],
    '🫆': [
        'Fingeraftryk',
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
        'identitet',
        'retsmedicin',
        'sikkerhed'
    ]
};
/*other*/
emojis_language[lang][13] = {
    '💩': [
        'Bæ',
        ':pile_of_poo:',
        'Hund Jord',
        'Smilende Poop',
        ':brown:',
        'bunke bæ',
        'dynge lort',
        'lort'
    ],
    '💋': [
        'Kys Mark',
        ':kiss_mark:',
        'Kys Læber',
        ':red:',
        'kys',
        'læbeaftryk',
        'læber',
        'romantik',
        'sexy'
    ],
    '🦴': [
        'Knogle',
        ':bone:',
        'hund',
        'kødben',
        'skelet'
    ],
    '🧳': [
        'Bagage',
        ':luggage:',
        'Kuffert',
        'pakke',
        'rejse',
        'trolley'
    ],
    '🌂': [
        'Lukket Paraply',
        ':closed_umbrella:',
        'Sammenfoldet Paraply',
        'Lyserød Paraply',
        ':pink:',
        ':purple:',
        'paraply',
        'regn',
        'regnvejr'
    ],
    '☂️': [
        'Paraply',
        ':umbrella:',
        ':purple:',
        'regn',
        'tøj',
        'vejr'
    ],
    '☔': [
        'Paraply med regndråber',
        ':umbrella_with_rain_drops:',
        ':umbrella:',
        'Regnweather Condition',
        'Rainy',
        'dråbe',
        'paraply',
        'regn',
        'vejr'
    ],
    '🧵': [
        'Spool af tråd',
        ':spool_of_thread:',
        'nål',
        'rød tråd',
        'sy',
        'tråd',
        'trisse'
    ],
    '🧶': [
        'Garnkugle',
        ':ball_of_yarn:',
        'garn',
        'garnnøgle',
        'hækle',
        'strikke',
        'tråd'
    ],
    '💄': [
        'Læbestift',
        ':lipstick:',
        'Lomme Glans',
        'Makeup',
        ':red:',
        'kosmetik'
    ],
    '💍': [
        'Ring',
        ':ring:',
        'Diamant Ring',
        'Engagement Ring',
        'bryllup',
        'diamant',
        'forlovelse',
        'romantik'
    ],
    '💎': [
        'Ædelsten sten',
        ':gem_stone:',
        'Diamant',
        'Ædelsten',
        'Gemstone',
        'Juvel',
        ':blue:',
        'romantik'
    ],
    '💥': [
        'Kollisions-symbol',
        ':collision_symbol:',
        'Bang',
        'Eksplodere',
        'Virkning',
        'Rød Gnister',
        'Eksplosion',
        'bombe',
        'følelser',
        'kollision',
        'kollisionstegn'
    ],
    '💫': [
        'Svimmel',
        ':dizzy_symbol:',
        'Cirkel Og Stjerne',
        ':yellow:',
        'følelser',
        'se stjerner',
        'stjerneskud'
    ],
    '💦': [
        'Sveddråber',
        'sved_dråber',
        'Plewds',
        'Splastering Af Vand',
        'Vanddråber',
        ':blue:',
        'dråber',
        'følelser',
        'sved'
    ],
    '💨': [
        'Dashing Væk',
        ':dashing_away:',
        'Hurtig',
        'Damp',
        'Dæmpning',
        'Vind',
        'Dash Symbol',
        'Vindmølle med vind',
        'er løbet',
        'følelser',
        'løber væk',
        'røg',
        'sky',
        'smutter'
    ],
    '🌬️': [
        'Vind Ansigt',
        ':wind_face:',
        'Blødende Vind',
        'Moder Natur',
        'Vind Blødende Ansigt',
        ':white:',
        'ansigt',
        'blæse',
        'sky',
        'vejr',
        'vind',
        'vindansigt'
    ],
    '🐾': [
        'Poteaftryk',
        ':paw_prints:',
        'Kat Paw Prints',
        'Hundepote Prints',
        'Kitten Paw Prints',
        'Hvalp Paw Prints',
        'dyr',
        'poter',
        'spor'
    ],
    '🕸️': [
        'Edderkop Web',
        ':spider_web:',
        'Cobweb',
        'Web',
        'Spiderweb',
        'edderkop',
        'edderkoppespind',
        'spind'
    ],
    '🦠': [
        'Mikrobe',
        ':microbe:',
        'Celle',
        'Coronavirus',
        'COVID-19',
        'Kim',
        'Mikroorganisme',
        'Virus',
        ':green:',
        'amøbe',
        'bakterie',
        'videnskab'
    ],
    '💐': [
        'Blomster Buket',
        ':bouquet_of_flowers:',
        'blomster',
        'blomsterbuket',
        'buket'
    ],
    '🌍': [
        'Globe Viser Europa- Afrika',
        ':globe_showing_europe_africa:',
        ':earth_africa:',
        'Jord',
        'Globe',
        'Planet',
        'Verden',
        'Globe Viser Europa og Afrika',
        ':blue:',
        'Afrika',
        'Europa',
        'globus med Europa og Afrika',
        'jorden'
    ],
    '🌎': [
        'Globe Viser Amerika',
        ':globe_showing_americas:',
        ':earth_americas:',
        'Jord',
        'Globe',
        'Planet',
        'Verden',
        ':blue:',
        'Amerika',
        'globus med Nord- og Sydamerika',
        'jorden',
        'Nordamerika',
        'Sydamerika'
    ],
    '🌏': [
        'Globe Viser Asia-Australien',
        ':globe_showing_asia_australia:',
        ':earth_asia:',
        'Jord',
        'Globe',
        'Planet',
        'Verden',
        'Globe Viser Asien og Australien',
        ':blue:',
        'Asien',
        'Australien',
        'globus med Asien og Australien',
        'jorden'
    ],
    '🌐': [
        'Globe med Meridians',
        ':globe_with_meridians:',
        'Internet',
        'World Wide Web',
        'WWW',
        'breddegrader',
        'globus',
        'globus med meridianer',
        'længdegrader',
        'verden'
    ],
    '🌑': [
        'Nymåne',
        ':new_moon:',
        'Mørk Måne',
        'Skygge Måne',
        'Solar Eclipse',
        ':black:',
        'måne',
        'månefase'
    ],
    '🌒': [
        'Voksende Halvmånesymbol',
        ':waxing_crescent_moon:',
        ':yellow:',
        ':black:',
        'måne',
        'månefase',
        'tiltagende måne'
    ],
    '🌓': [
        'Første Kvarter Måne Symbol',
        ':first_quarter_moon:',
        ':yellow:',
        ':black:',
        'første kvarter måne',
        'halvmåne 1. fjerdedel',
        'måne',
        'månefase'
    ],
    '🌔': [
        'Voksende Gibbous Moon Symbol',
        ':moon:',
        ':waxing_gibbous_moon:',
        ':yellow:',
        ':black:',
        'måne',
        'månefase',
        'tiltagende måne næsten fuld'
    ],
    '🌕': [
        'Fuld Måne Symbol',
        ':full_moon:',
        ':yellow:',
        'fuldmåne',
        'måne',
        'månefase'
    ],
    '🌖': [
        'Aftagende måne næsten fuld',
        ':waning_gibbous_moon:',
        ':yellow:',
        ':black:',
        'måne',
        'månefase'
    ],
    '🌗': [
        'Sidste Kvarter Måne Symbol',
        ':last_quarter_moon:',
        ':yellow:',
        ':black:',
        'halvmåne 4. fjerdedel',
        'måne',
        'månefase',
        'sidste kvarter måne'
    ],
    '🌘': [
        'Aftagende Halvmåne Symbol',
        ':waning_crescent_moon:',
        ':yellow:',
        ':black:',
        'aftagende måne',
        'måne',
        'månefase'
    ],
    '🌙': [
        'Halvmåne',
        ':crescent_moon:',
        ':yellow:',
        'tiltagende måne'
    ],
    '🌚': [
        'Ny måne med ansigt',
        ':new_moon_with_face:',
        'Uhyggelig Måne',
        'Mørk Måne Ansigt',
        'Molester Moon',
        ':black:',
        ':gray:',
        ':grey:',
        'ansigt i måne',
        'nymåne',
        'nymåne med ansigt'
    ],
    '🌝': [
        'Fuld måne med ansigt',
        ':full_moon_with_face:',
        'Moonface',
        'Smiley Månen',
        'Smilende Måne',
        ':yellow:',
        'fuldmåne',
        'fuldmåne med ansigt',
        'fuldmåneansigt',
        'måne med ansigt',
        'måneansigt'
    ],
    '🌛': [
        'Første kvartal måne med ansigt',
        ':first_quarter_moon_with_face:',
        ':first_quarter_moon_face:',
        ':yellow:',
        'halvmåne',
        'måne',
        'måne med ansigt 1. fjerdedel',
        'måneansigt'
    ],
    '🌜': [
        'Sidste kvarter måne med ansigt',
        ':last_quarter_moon_with_face:',
        ':last_quarter_moon_face:',
        ':yellow:',
        '4.',
        'ansigt',
        'fjerdedel',
        'halvmåne',
        'måne',
        'måneansigt'
    ],
    '🌞': [
        'Søn med Ansigt',
        ':sun_with_face:',
        'Smiley Sol',
        'Sunface',
        'Smilende Sol',
        ':yellow:',
        'ansigt',
        'sol',
        'sol med ansigt'
    ],
    '☀️': [
        'Søn',
        ':sun:',
        'Solskin',
        ':yellow:',
        'lys',
        'sol',
        'stråler',
        'vejr'
    ],
    '⭐': [
        'Stjerne',
        ':star:',
        'Hvid Mellem Stjerne',
        ':yellow:'
    ],
    '🌟': [
        'Glødende Stjerne',
        ':glowing_star:',
        'Den Lysende Stjerne',
        ':yellow:',
        'blinkende stjerne',
        'lysende stjerne',
        'lyser',
        'skinner',
        'stjerneskin'
    ],
    '☁️': [
        'Sky',
        ':cloud:',
        'Overskyet',
        ':white:',
        'vejr'
    ],
    '⛅': [
        'Sol Bag Sky',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        ':white:',
        'sky',
        'sol'
    ],
    '⛈️': [
        'Sky med lynnedslag og regn',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        'Tordenskyen og regnweather condition',
        ':white:',
        'regn',
        'sky',
        'sky med lyn og regn',
        'torden',
        'vejr'
    ],
    '🌤️': [
        'Hvid Sol med Lille Sky',
        ':mostly_sunny:',
        ':sun_behind_small_cloud:',
        ':sun_small_cloud:',
        ':white_sun_small_cloud:',
        ':white_sun_with_small_cloud:',
        ':white:',
        'sky',
        'sol',
        'sol bag lille sky',
        'vejr'
    ],
    '🌥️': [
        'Sol Bag Stor Sky',
        ':sun_behind_large_cloud:',
        'Hvid Sol Bag Sky',
        ':white:',
        'sky',
        'sol',
        'vejr'
    ],
    '🌦️': [
        'Hvid Sol Bag Sky med Regn',
        ':sun_behind_rain_cloud:',
        ':partly_sunny_rain:',
        ':white_sun_rain_cloud:',
        ':white_sun_behind_cloud_with_rain:',
        ':white:',
        'regn',
        'sky',
        'sol',
        'sol bag sky med regn',
        'vejr'
    ],
    '🌧️': [
        'Sky med regn',
        ':cloud_with_rain:',
        ':white:',
        'regn',
        'sky',
        'vejr'
    ],
    '🌨️': [
        'Sky med sne',
        ':cloud_with_snow:',
        ':white:',
        'kulde',
        'sky',
        'sne',
        'vejr'
    ],
    '🌩️': [
        'Sky med Lightning',
        ':cloud_with_lightning:',
        ':white:',
        'lyn',
        'sky',
        'tordensky',
        'vejr'
    ],
    '🌪️': [
        'Tornado',
        ':tornado:',
        'Cloud med Tornado',
        'hvirvelvind',
        'sky',
        'skypumpe',
        'vejr'
    ],
    '🌫️': [
        'Tåge',
        ':fag:',
        ':white:',
        ':gray:',
        ':grey:',
        'sky',
        'vejr'
    ],
    '🌈': [
        'Regnbue',
        ':rainbow:',
        'Gay Pride',
        'Primær Regnbue',
        'LGBTQIA+',
        'LGBT+',
        'lgbt',
        'regn',
        'vejr'
    ],
    '❄️': [
        'Snefnug',
        ':snowflake:',
        'Sne',
        ':white:',
        'kulde',
        'rimfrost',
        'vejr'
    ],
    '🌀': [
        'Cyclon',
        ':cyclone:',
        'Orkan',
        'Spiral',
        'Hvirvel',
        'Tornado',
        'cyklon',
        'svimmel',
        'tyfon'
    ],
    '⚡': [
        'Høj Spændingsskilt',
        ':high_voltage_sign:',
        'Lyn Bolt',
        'Thunderbolt',
        'Højspænding',
        'advarsel',
        'elektricitet',
        'fare',
        'lyn'
    ],
    '☃️': [
        'Snemand',
        ':snowman:',
        'Snemand Med Snefnug',
        ':white:',
        'kulde',
        'sne',
        'vejr'
    ],
    '⛄': [
        'Snemand Uden Sne',
        'snemand_without_snow',
        ':snowman:',
        'Frosty Snemanden',
        'Olaf',
        'Snemand',
        ':white:',
        'koldt',
        'sne',
        'snemand uden snevejr'
    ],
    '☄️': [
        'Komet',
        ':comet:',
        'rummet'
    ],
    '🔥': [
        'Ild',
        ':fire:',
        'Flamme',
        'Varm',
        'Lit',
        'Snapstreak',
        ':red:'
    ],
    '💧': [
        'Dråbe',
        ':droplet:',
        'Vand',
        'Vand Drop',
        ':blue:',
        'dråbe sved',
        'følelser',
        'ked af det',
        'koldsved',
        'sveddråbe'
    ],
    '✨': [
        'Stjerner',
        ':sparkles:',
        'Glitter',
        'Shiny',
        'Ny',
        'glimt',
        'magi',
        'skinne',
        'stjerne'
    ],
    '🫟': [
        'Klat',
        ':splatter:',
        'drip',
        'holi',
        'ink',
        'liquid',
        'mess',
        'paint',
        'spill',
        'stain',
        'maling',
        'plet',
        'spild'
    ],
    '🌊': [
        'Vandbølge',
        ':water_wave:',
        'Strand',
        'Ocean Wave',
        'Hav',
        ':blue:',
        'bølge',
        'havbølge'
    ],
    '🎄': [
        'Juletræ',
        'christmas_tree',
        'Jul',
        'Xmas Træ',
        ':green:',
        'grantræ',
        'træ'
    ],
    '🎃': [
        'Græskarmand',
        'jack_o_lanterne',
        'Halloween',
        'Græskar',
        ':orange:',
        'græskarlygte'
    ],
    '🌻': [
        'Solsikke',
        ':sunflower:',
        'Gul Blomst',
        ':yellow:',
        'blomst'
    ],
    '🌼': [
        'Blomst',
        ':blossom:',
        'Blossoming Blomst',
        'Daisy',
        'Gul Blomst',
        ':yellow:'
    ],
    '🌷': [
        'Tulipan',
        ':tulip:',
        ':pink:',
        'blomst'
    ],
    '🌹': [
        'Rose Blomst',
        ':rose_flower:',
        'Rød Rose',
        ':red:',
        'blomst',
        'kærlighed',
        'rose'
    ],
    '☘️': [
        'Kløver',
        ':shamrock:',
        'Trefoil',
        ':green:',
        'grøn',
        'Irland',
        'plante'
    ],
    '🍀': [
        'Fire Bladkløver',
        ':four_leaf_clover:',
        'Kløver',
        'Irland',
        'Heldig',
        'Fortune',
        ':green:',
        'firkløver',
        'held'
    ],
    '🌸': [
        'Kirsebærblomst',
        ':cherry_blossom:',
        'Lyserød Blomst',
        'Sakura',
        ':pink:',
        'blomst',
        'blomstrende kirsebær',
        'kirsebær'
    ],
    '💮': [
        'Hvid Blomst',
        ':white_flower:',
        'Cherry Blossom',
        'Papir Doily',
        'Veludført Stempel',
        ':white:',
        'blomst'
    ],
    '🌺': [
        'Hibiscus',
        ':hibiscus:',
        ':red:',
        'blomst',
        'hawaiiblomst'
    ],
    '🏵️': [
        'Roset',
        ':rosette:',
        ':orange:',
        ':yellow:',
        'plante'
    ],
    '🥀': [
        'Vissen blomst',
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
        'afblomstret',
        'blomst',
        'visnet',
        'vissen'
    ],
    '🌱': [
        'Frø',
        ':seedling:',
        'Forår',
        'Sprout',
        'Spropper',
        ':green:',
        'plantespire',
        'spire'
    ],
    '🌲': [
        'Stedgrønt Træ',
        ':evergreen_tree:',
        'Fir Træ',
        'Fyrretræ',
        ':green:',
        'grantræ',
        'juletræ',
        'nåletræ',
        'stedsegrøn',
        'træ'
    ],
    '🌳': [
        'LÃ¸vfÃ¦ldende Træ',
        ':deciduous_tree:',
        'Afrundet Træ',
        ':green:',
        'løvfældende træ',
        'løvtræ',
        'skov',
        'træ',
        'trækrone'
    ],
    '🪾': [
        'Træ uden blade',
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
        'gold',
        'tørke',
        'vinter'
    ],
    '🌴': [
        'Palme Træ',
        ':palm_tree:',
        'Kokosnød Træ',
        ':green:',
        'palme',
        'palmetræ'
    ],
    '🎋': [
        'Tanabata Træ',
        ':tanabata_tree:',
        'Tanabata',
        'Ønske Træ',
        'festival',
        'japansk',
        'træ med papirpynt'
    ],
    '🎍': [
        'Fyrretræ Dekoration',
        ':pine_decoration:',
        'Bambus',
        'Kadomatsu',
        'Nytår Dekoration',
        'fyrretræsdekoration',
        'japansk nytår'
    ],
    '🌵': [
        'Kaktus',
        ':cactus:',
        'Desert',
        ':green:',
        'kaktusplante',
        'ørken',
        'plante'
    ],
    '🌾': [
        'Sheaf ris',
        ':sheaf_of_rice:',
        'Beskær',
        'Landbrug',
        'Hvede',
        'Øre af ris',
        'korn',
        'ris',
        'risplante'
    ],
    '🌿': [
        'Urter',
        ':herb:',
        'Beskær',
        'Plante',
        ':green:',
        'blade',
        'urt'
    ],
    '🍁': [
        'Ahornblad',
        ':maple_leaf:',
        'Canada',
        'Canadisk',
        'Ahorn',
        ':brown:',
        'efterår',
        'efterårsblad'
    ],
    '🍂': [
        'Faldende blade',
        ':fallen_leaf:',
        'Efterår Leaf',
        'Efteråret Blade',
        'Brun Blade',
        'Efterår Blade',
        'Efterladte Blade',
        ':brown:',
        'blade',
        'efterårsblade',
        'løvfald'
    ],
    '🍃': [
        'Leaf Fluttering i Vind',
        ':leaf_fluttering_in_wind:',
        ':leaves:',
        'Grønne Blade',
        'Forår',
        ':green:',
        'blad',
        'blade i vinden',
        'blæst',
        'vind'
    ],
    '🪴': [
        'Potteplanter',
        ':potted_plant:',
        ':green:',
        'hjem',
        'hus',
        'indretning',
        'kaktus',
        'kedelig',
        'nære',
        'plante',
        'pleje',
        'potteplante',
        'vokse'
    ],
    '🪸': [
        'Koral',
        ':coral:',
        'Klimaændringer',
        'hav',
        'klimaforandring',
        'rev'
    ],
    '🪷': [
        'Lotus',
        ':lotus:',
        'Renhed',
        'Skønhed',
        'Rolighed',
        'Serenitet',
        'blomst',
        'buddhisme',
        'fred',
        'hinduisme',
        'Indien',
        'ro',
        'sindsro',
        'Vietnam'
    ],
    '🪻': [
        'Hyacint',
        ':hyacinth:',
        'Purple flower',
        ':purple:',
        'blå lupin',
        'blålilla',
        'blomst',
        'blomstre',
        'forår',
        'lavendel',
        'lilla',
        'løvemund',
        'lupin',
        'plante'
    ],
    '🫛': [
        'Ærtebælg',
        ':pea_pod:',
        ':green:',
        'ært',
        'bælg',
        'bælgfrugt',
        'bønner',
        'edamame',
        'grøntsag',
        'soyabønne'
    ],
    '🫚': [
        'Ingefærrod',
        ':ginger:',
        'Spice',
        'Flavour',
        ':brown:',
        'ginger ale',
        'ingefær',
        'krydderi',
        'naturlig',
        'rod',
        'sundhed'
    ],
    '🔑': [
        'Nøgle',
        ':key:',
        'Guld Nøgle',
        ':gold:',
        ':yellow:',
        'adgangskode',
        'password'
    ],
    '🗝️': [
        'Gammel Nøgle',
        ':old_key:',
        ':brown:',
        'gammel',
        'lås',
        'nøgle'
    ],
    '🔨': [
        'Hammer',
        ':hammer:',
        'Klo Hammer',
        'Handyman',
        'Værktøj'
    ],
    '⛏️': [
        'Vælg',
        ':pick:',
        'Hakke',
        'mine',
        'værktøj'
    ],
    '🪓': [
        'Økse',
        ':axe:',
        'brandmand',
        'kløve brænde',
        'træ'
    ],
    '🪚': [
        'Tømrer Savl',
        ':carpentry_saw:',
        'sav',
        'save',
        'snedker',
        'tømmer',
        'tømrer',
        'værktøj'
    ],
    '🪛': [
        'Skruetrækker',
        ':screwdriver:',
        'redskab',
        'skrue',
        'værktøj'
    ],
    '🪝': [
        'Krog',
        ':hook:',
        'besnære',
        'få på krogen',
        'fange',
        'fangst',
        'hage',
        'klo',
        'lokkemiddel'
    ],
    '🪠': [
        'Svupper',
        ':plunger:',
        'blikkenslager',
        'stoppet afløb',
        'suge',
        'sugekop',
        'toilet',
        'vvs',
        'vvs-tekniker',
        'wc'
    ],
    '🪣': [
        'Spand',
        ':bucket:',
        'bassin',
        'beholder'
    ],
    '🔩': [
        'Møtrik og bolt',
        ':nut_and_bolt:',
        'Taxify',
        'Skrue',
        ':gray:',
        ':grey:',
        'bolt',
        'møtrik',
        'værktøj'
    ],
    '🗜️': [
        'Tang',
        ':clamp:',
        'Tabel Vice',
        'WinZip',
        'Komprimering',
        ':gray:',
        ':grey:',
        'skruestik',
        'skruetvinge',
        'værktøj'
    ],
    '🔒': [
        'Låst',
        ':locked:',
        'Lukket Lås',
        'Hængelås',
        'lukket hængelås',
        'privat'
    ],
    '🔓': [
        'Oplåst',
        ':unlocked:',
        'Åbn Padlock',
        'Åbn Lås',
        'åben hængelås',
        'åben lås',
        'låst op'
    ],
    '🔏': [
        'Låst med pen',
        ':locked_with_pen:',
        'Lås Og Pennen',
        'Lås Med Springvand Pen',
        'Lås med blæk Pen',
        'fyldepen',
        'lås med fyldepen',
        'lukket hængelås med pen',
        'privat'
    ],
    '🔐': [
        'Låst med nøgle',
        ':locked_with_key:',
        'Lukket lås med nøgle',
        'lås med nøgle',
        'låst',
        'lukket hængelås med nøgle',
        'sikker'
    ],
    '🗡️': [
        'Dolk',
        ':dagger:',
        'Kniv Våben',
        ':gray:',
        ':grey:',
        'daggert',
        'kniv',
        'våben'
    ],
    '⚔️': [
        'Krydset Sværd',
        ':crossed_swords:',
        ':gray:',
        ':grey:',
        'korslagt',
        'korslagte sværd',
        'sværd',
        'våben'
    ],
    '🔫': [
        'Vandpistol',
        ':pistol:',
        'Pistol',
        'Revolver',
        'Sprøjtepistol',
        'Vand Pistol',
        'våben'
    ],
    '🧰': [
        'Værktøjskasse',
        ':toolbox:',
        ':red:',
        'håndværker',
        'mekaniker',
        'skruenøgle',
        'værktøj'
    ],
    '🧲': [
        'Magnet',
        ':magnet:',
        ':red:',
        'hestesko',
        'magnetisk',
        'tiltrækning'
    ],
    '💉': [
        'Sprøjte',
        ':syringe:',
        'Bloddonation',
        'Blodtest',
        'Nål',
        'Vaccination',
        'blod',
        'syg',
        'ill',
        'indsprøjtning',
        'injektion',
        'kanyle',
        'læge',
        'medicin'
    ],
    '🧬': [
        'Dna',
        ':dna:',
        'DNA Double Helix',
        'biolog',
        'evolution',
        'gen',
        'genetik',
        'liv'
    ],
    '🧪': [
        'Testrør',
        ':test_tube:',
        ':green:',
        'eksperiment',
        'forskning',
        'kemi',
        'kemiker',
        'laboratorium',
        'reagensglas'
    ],
    '🛏️': [
        'Seng',
        ':bed:',
        'Soveværelse',
        'hotel',
        'sove'
    ],
    '🛋️': [
        'Couch og lampe',
        ':couch_and_lamp:',
        'Lounge',
        'Settee',
        'Sofa',
        'hotel',
        'lampe',
        'sofa og lampe'
    ],
    '🪑': [
        'Formand',
        ':chair:',
        'spisestuestol',
        'stol'
    ],
    '🚪': [
        'Dør',
        ':door:',
        'Dørvej',
        'Front Dør',
        'hoveddør',
        'lukket dør'
    ],
    '🪟': [
        'Vindue',
        ':window:',
        'åbning',
        'frisk luft',
        'gennemsigtig',
        'gennemsigtighed',
        'karm',
        'rude',
        'udsigt',
        'vindueskarm'
    ],
    '🪜': [
        'Stige',
        ':ladder:',
        'bestige',
        'klatre',
        'ribbe',
        'trin'
    ],
    '🪞': [
        'Spejl',
        ':mirror:',
        'genspejling',
        'makeup',
        'sminke',
        'spejlbillede',
        'spejling',
        'spekulum'
    ],
    '🚽': [
        'Toilet',
        ':toilet:',
        'Badeværelse',
        'Loo',
        'Restroom',
        'WC',
        ':white:'
    ],
    '🚿': [
        'Brusebad',
        ':shower:',
        'Brusebad Hoved',
        'bad',
        'vand'
    ],
    '🛁': [
        'Badekar',
        ':bathtub:',
        'Boble Bad',
        ':shower:',
        'bad',
        'karbad'
    ],
    '🧴': [
        'Lotion Flaske',
        ':location_bottle:',
        'bodylotion',
        'creme',
        'fugtighedscreme',
        'lotion',
        'shampoo',
        'solcreme'
    ],
    '🧷': [
        'Sikkerhedsnåle',
        ':safety_pin:',
        ':gray:',
        ':grey:',
        'ble',
        'punk-rock',
        'sikkerhedsnål'
    ],
    '🧺': [
        'Kurv',
        ':basket:',
        ':brown:',
        'indkøb',
        'picnic',
        'vasketøj'
    ],
    '🧻': [
        'Rulle af papir',
        ':roll_of_paper:',
        'Papir',
        ':white:',
        'køkkenrulle',
        'papirrulle',
        'toiletpapir',
        'toiletrulle',
        'wc'
    ],
    '🧼': [
        'Bar af sæbe',
        ':bar_of_soap:',
        'Tidy',
        'Clean',
        'Scrub',
        'bad',
        'håndsæbe',
        'sæbe',
        'sæbeskål',
        'sæbeskum',
        'vaske'
    ],
    '🧽': [
        'Svamp',
        ':sponge:',
        ':yellow:',
        'absorbere',
        'porøs',
        'suge',
        'vaske',
        'vaskesvamp'
    ],
    '🧯': [
        'Brandslukker',
        ':fire_extinguisher:',
        ':red:',
        'brand',
        'pulverslukker',
        'slukke'
    ],
    '🚬': [
        'CigaretName',
        ':cigarette:',
        'Røg Symbol',
        'cigaret',
        'rygning',
        'rygning tilladt'
    ],
    '⚰️': [
        'Kaffe',
        ':coffin:',
        'Casket',
        'Begravelse',
        ':brown:',
        'død',
        'kiste'
    ],
    '⚱️': [
        'Begravelsesurn',
        ':funeral_urn:',
        'Vase',
        'begravelse',
        'død',
        'urne'
    ],
    '🛡️': [
        'Skjold',
        ':shield:',
        'våben'
    ],
    '⚙️': [
        'Redskab',
        ':gear:',
        'Indstillinger',
        ':gray:',
        ':grey:',
        'gear',
        'tandhjul',
        'værktøj'
    ],
    '⚒️': [
        'Hammer og hakke',
        ':hammer_and_pick:',
        'Tools',
        'hammer',
        'pick',
        'tool',
        'hakke',
        'værktøj'
    ],
    '🛠️': [
        'Hammer og skruenøgle',
        ':hammer_and_wrench:',
        'Tools',
        'hammer',
        'spanner',
        'tool',
        'wrench',
        'skruenøgle',
        'svensknøgle',
        'værktøj'
    ],
    '🔧': [
        'Skruenøgle',
        ':wrench:',
        'Tools',
        'home',
        'improvement',
        'spanner',
        'tool',
        'svensknøgle',
        'værktøj'
    ],
    '📒': [
        'Regnskabsbog',
        ':ledger:',
        'Office',
        'notebook',
        'notesbog'
    ],
    '💹': [
        'Stigende marked',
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
        'opadgående graf',
        'tendens',
        'vækst'
    ],
    '✉️': [
        'Konvolut',
        ':envelope:',
        'Office',
        'Email',
        'e-mail',
        'letter',
        'brev',
        'kuvert',
        'mail'
    ],
    '🗒️': [
        'Notesblok',
        ':spiral_notepad:',
        'Office',
        'note',
        'notepad',
        'pad',
        'spiral',
        'blok',
        'noter',
        'spiralryg'
    ],
    '⚖️': [
        'Saldo Skala',
        ':balance_scale:',
        'Retsvæsenets skalaer',
        'balance',
        'jura',
        'retfærdighed',
        'stjernetegn',
        'vægt',
        'værktøj'
    ],
    '⛓️': [
        'Kæder',
        ':chains:',
        'kæde'
    ],
    '🔗': [
        'Link',
        ':link:',
        'Kæde',
        'Hyperlink',
        'Sammenkædet Kæde',
        ':gray:',
        ':grey:',
        'link-tegn'
    ],
    '⛓️‍💥': [
        'Brudt kæde',
        ':broken_chain:',
        'Chain',
        'Hyperlink',
        'Linked Chain',
        'Unlinked chain',
        ':gray:',
        ':grey:',
        'brække',
        'bryde',
        'frihed',
        'håndjern',
        'kæde',
        'knække'
    ],
    '💀': [
        'Kranium',
        ':skull:',
        'Død',
        'Grå Kranium',
        'Skelet',
        ':white:',
        'dødningehoved',
        'kranie'
    ],
    '☠️': [
        'Kranium og krydsknogler',
        ':skull_and_crossbones:',
        ':white:',
        'død',
        'dødningehoved',
        'korslagte knogler',
        'kranie',
        'kranium',
        'kranium og korslagte knogler',
        'monster'
    ],
    '🎡': [
        'Pariserhjul',
        ':ferris_wheel:',
        'Stort Hjul',
        'Fairgroundl',
        'Observation Hjul',
        'forlystelse',
        'forlystelsespark',
        'tivoli'
    ],
    '⛽': [
        'Brændstofpumpe',
        'brændstof_pump:',
        'Olie',
        'Benzin',
        'Gas',
        ':red:',
        'benzinpumpe',
        'benzintank',
        'tank',
        'tankstation'
    ],
    '🚨': [
        'Politi Cars Revolving Light',
        ':rotating_light:',
        ':police_police_car:',
        'Nødlys',
        'Blinkende Lys',
        'Siren',
        ':red:',
        'politi',
        'politiblink',
        'politilys',
        'rødt blink',
        'rotorblink'
    ],
    '🚥': [
        'Vandret Trafiklys',
        ':horizontal_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        'blinklys',
        'liggende trafiklys',
        'lys',
        'signal',
        'trafik'
    ],
    '🚦': [
        'Lodret Trafiklys',
        ':vertical_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        'blinklys',
        'lys',
        'signal',
        'trafik',
        'trafiklys'
    ],
    '⚓': [
        'Admiralty Mønster Anker',
        ':anchor:',
        'Fisker',
        'anker',
        'båd',
        'skib',
        'sømand',
        'værktøj'
    ],
    '🚧': [
        'Konstruktion Skilt',
        ':construction_sign:',
        'Sort Og Gul Stribet Skilt',
        ':yellow:',
        ':black:',
        'byggeri',
        'spærring',
        'vejspærring'
    ],
    '🪂': [
        'Faldskærm',
        ':parachute:',
        'hangglider',
        'paraglider',
        'skydiver'
    ],
    '💺': [
        'Sæde',
        ':seat:',
        'Bus Flyvemaskinens Flyvemaskiner',
        'plads',
        'stol'
    ],
    '🪐': [
        'Planet med ringe',
        ':saturn:',
        'planet',
        'Saturn'
    ],
    '🎆': [
        'Fyrværkeri',
        ':fireworks:',
        'Eksplosion',
        'fest',
        'nytår',
        'raket'
    ],
    '🎇': [
        'Stjernekaster',
        ':senko_hanabi:',
        'Fyrværkeri Sparkler',
        'fyrværkeri',
        'nytår',
        'raket'
    ],
    '💷': [
        'Pund Seddel',
        ':pound:',
        ':pound_banknote:',
        '£20 Note',
        'Tyve Quid Note',
        'Seddel med pund tegn',
        ':purple:',
        'Money',
        'penge',
        'pund',
        'pundseddel'
    ],
    '💶': [
        'Euroseddel',
        ':euro:',
        ':euro_banknote:',
        '€100 Note',
        'Seddel med Euro Sign',
        ':blue:',
        'Money',
        'euro',
        'penge'
    ],
    '💵': [
        'Dollar Seddel',
        ':dollar:',
        ':dollar_banknote:',
        '$1 Note',
        'Seddel med Dollar Sign',
        'Dollarregning',
        'Amerikansk Dollar',
        ':green:',
        'Money',
        'dollar',
        'dollarseddel',
        'penge',
        'pengesedler',
        'seddelbundt',
        'sedler'
    ],
    '💴': [
        'Yen Seddel',
        ':yen:',
        ':yen_banknote:',
        'Ž1000 Note',
        'Yen Note',
        'Seddel med Yen Sign',
        ':yellow:',
        'Money',
        'penge',
        'yen',
        'yenseddel'
    ],
    '⛺': [
        'Camping Telt',
        ':camping_tent:',
        'camping',
        'telt'
    ],
    '⛲': [
        'Springvand',
        ':fountain:',
        'Vand Funktion',
        'Vandspringvand',
        'Parker',
        'fontæne'
    ],
    '💰': [
        'Penge Taske',
        ':money_bag:',
        'Moneybags',
        'Rig',
        '$',
        'dollar',
        'penge',
        'pengepose'
    ],
    '🪎': [
        'Skattekiste',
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
        'bytte',
        'diamanter',
        'gevinst',
        'guld',
        'juveler',
        'penge',
        'rigdom',
        'rov',
        'smykke',
        'sølv',
        'værdigenstande'
    ],
    '💸': [
        'Penge med vinger',
        ':money_with_wings:',
        'Flyvende Penge',
        ' Tabte Penge',
        'forbrug',
        'penge'
    ],
    '🏷️': [
        'Etiket Mærke',
        ':label_tag:',
        'etiket',
        'label',
        'mærkat',
        'seddel'
    ],
    '🔖': [
        'Bogmærke',
        ':bookmark:',
        'Pris Tag',
        'Mærke'
    ],
    '📑': [
        'Bogmærke Faneblade',
        ':bookmark_tabs:',
        ':white:',
        'bogmærke',
        'faner',
        'mærke'
    ],
    '📯': [
        'Posthorn',
        ':postal_horn:',
        'Bugle',
        'Fransk Horn',
        'post'
    ],
    '🪁': [
        'Git',
        ':kite:',
        ':purple:',
        'drage',
        'drageflyver',
        'flyve',
        'legetøjsdrage',
        'svæve'
    ],
    '🪀': [
        'Yoyo',
        ':yo_yo:',
        ':yo-yo:',
        'legetøj'
    ],
    '🎊': [
        'Konfetti',
        ':confetti_ball:',
        'Confetti',
        'fest',
        'konfettidåse',
        'konfettiregn'
    ],
    '🎉': [
        'Bordbombe',
        ':party_popper:',
        'Fejring',
        'Fest Hat',
        'fest',
        'konfetti',
        'nytår'
    ],
    '🎈': [
        'Ballon',
        ':balloon:',
        'Fest',
        'Rød Ballon',
        ':red:',
        'fødselsdag'
    ],
    '🌡️': [
        'Termometer',
        ':thermometer:',
        'Varmt Vejr',
        'Temperatur',
        ':red:',
        'vejr'
    ],
    '🛢️': [
        'Olie Tromme',
        ':oil_drum:',
        'olie',
        'olietønde',
        'tønde'
    ],
    '💣': [
        'Bombe',
        ':bomb:',
        'boom',
        'eksplosion',
        'fare',
        'følelse'
    ],
    '🔪': [
        'Køkken Kniv',
        ':kitchen_knife:',
        'Kniv',
        'Butchers Kniv',
        'Hocho',
        'kok',
        'køkkenkniv',
        'madlavning',
        'våben'
    ],
    '🏺': [
        'Amfora',
        ':amphora:',
        'Krukke',
        'Vase',
        'drik',
        'kande',
        'lerkrukke',
        'madlavning',
        'stjernetegn',
        'vandmand'
    ],
    '🗺️': [
        'Verdenskort',
        ':world_map:',
        'kort',
        'verden'
    ],
    '🎼': [
        'Musikalsk Score',
        ':musical_score:',
        'Noter Musik',
        'Treble Clef',
        'g-nøgle',
        'musik',
        'noder',
        'partitur'
    ],
    '🎬': [
        'Clapper Tavle',
        ':clapper_board:',
        'Klip',
        'Handling',
        'Direktør',
        'Film Skifer',
        'film',
        'filmklapper',
        'klapper',
        'klaptræ'
    ],
    '🎻': [
        'Violin',
        ':violin:',
        'Streng Kvartet',
        'Verdener Mindste Violin',
        'instrument',
        'musik',
        'musikinstrument',
        'strengeinstrument'
    ],
    '🎺': [
        'Trompet',
        ':trumpet:',
        'Horn',
        'Jazz',
        'instrument',
        'musik',
        'musikinstrument'
    ],
    '🪊': [
        'Basun',
        ':trombone:',
        'brass',
        'instrument',
        'jazz',
        'music',
        'sad',
        'slide',
        'messing',
        'musik',
        'sørgmodig',
        'trækbasun'
    ],
    '🎸': [
        'Guitar',
        ':guitar:',
        'Akustisk Guitar',
        'Basguitar',
        'Elektrisk Guitar',
        'elguitar',
        'instrument',
        'musik',
        'musikinstrument',
        'strengeinstrument'
    ],
    '🎷': [
        'Saxofon',
        ':saxophone:',
        'Jazz',
        'Sax',
        'instrument',
        'musik',
        'musikinstrument'
    ],
    '🥁': [
        'Tromme',
        ':drum:',
        'Tromme med trommestikker',
        'musik',
        'rytme',
        'trommestikker'
    ],
    '🎹': [
        'Klaver',
        ':piano:',
        'Musikalsk Tastatur',
        ':white:',
        ':black:',
        'instrument',
        'keyboard',
        'musik',
        'musikinstrument'
    ],
    '🪕': [
        'Banjo',
        ':banjo:',
        'musik',
        'strengeinstrument'
    ],
    '🪗': [
        'Harmonika',
        ':accordion:',
        'akkordeon',
        'bandoneon',
        'koncertina',
        'musette',
        'musik'
    ],
    '🪘': [
        'Lang Tromme',
        ':long_drum:',
        'beat',
        'conga',
        'høj tromme',
        'rytme',
        'slagtøj',
        'taktslag',
        'tromme'
    ],
    '🪉': [
        'Harpe',
        ':harp:',
        'cupid',
        'instrument',
        'love',
        'music',
        'orchestra',
        'amor',
        'kærlighed',
        'musik',
        'orkester'
    ],
    '🫈': [
        'Behåret væsen',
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
        'behåret',
        'kæmpe',
        'skov',
        'skovmand',
        'vildmand'
    ],
    '🎨': [
        'Kunstner Palet',
        ':artist_palette:',
        'Kunst',
        'Maleri',
        'farver',
        'kunstner',
        'maler',
        'palet'
    ],
    '🧩': [
        'Puslespil Stykke',
        ':puzzle_piece:',
        'Puslespil Piece',
        ':green:',
        'brik',
        'brik til puslespil',
        'puslespil',
        'sammenhængende',
        'spor'
    ],
    '🎲': [
        'Spillet Dø',
        ':game_die:',
        'Terninger',
        ':white:',
        'spil',
        'terning',
        'terningspil',
        'underholdning'
    ],
    '🎭': [
        'Udfører Kunst',
        'performing_art',
        'Teater',
        'Drama Masker',
        'Græsk Teater Masker',
        'Tragedie og komedie Masker',
        'Venedig',
        'masker',
        'optræden',
        'skuespiller'
    ],
    '🔍': [
        'Forstørrelsesglas Vippet Venstre',
        ':mag:',
        ':magnifying_glass_tilted_left:',
        'Magnifier',
        'Søg Ikon',
        'Forstørrelsesglas Til Venstrepegende',
        'Find',
        ':transparent:',
        'forstørrelse',
        'forstørrelsesglas',
        'forstørrelsesglas til venstre',
        'lup',
        'søgning',
        'værktøj'
    ],
    '🔎': [
        'Forstørrelsesglas Vippet Højre',
        ':mag_right:',
        ':magnifying_glass_tilted_right:',
        'Magnifier',
        'Søg Ikon',
        'Højrepegende Forstørrelsesglas',
        'Find',
        ':transparent:',
        'forstørrelse',
        'forstørrelsesglas',
        'forstørrelsesglas til højre',
        'lup',
        'søgning',
        'værktøj'
    ],
    '⌛': [
        'Timeglas Færdig',
        ':hourglass:',
        ':hourglass_done:',
        'Timeglas',
        'Time',
        'Egg timer',
        'Empty',
        'Ended',
        'Finished',
        'Sand Clock',
        'sand',
        'tid',
        'udløbet timeglas'
    ],
    '⏳': [
        'Timeglas Ikke Færdig',
        ':hourglass_flowing_sand:',
        ':hourglass_not_done:',
        'Time glas med Flowing Sand',
        'Busy',
        'Time',
        'Egg timer',
        'Flowing',
        'Sand Clock',
        'sand',
        'tid',
        'timeglas',
        'timeglas med løbende sand'
    ],
    '🕐': [
        'Én OClock',
        ':clock1:',
        ':one_oclock:',
        'Ur Ansigt Én OClock',
        ':gray:',
        ':grey:',
        'Time',
        '1.00',
        '13.00',
        'kl. 13',
        'kl. et',
        'klokkeslæt',
        'ur'
    ],
    '🕜': [
        'Ur Ansigt Entredive',
        ':clock130:',
        ':one_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '1.30',
        '13.30',
        'halv to',
        'klokken',
        'ur'
    ],
    '🕑': [
        'To OClock',
        ':clock2:',
        ':two_oclock:',
        'Ur Ansigt To Okkelås',
        ':gray:',
        ':grey:',
        'Time',
        '14.00',
        '2.00',
        'kl. to',
        'kl.14',
        'klokkeslæt',
        'ur'
    ],
    '🕝': [
        'Ur Ansigt To-Tredive',
        ':clock230:',
        ':two_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '14.30',
        '2.30',
        'halv tre',
        'ur'
    ],
    '🕒': [
        'Tre OClock',
        ':clock3:',
        ':three_oclock:',
        'Ur Ansigt Tre Okkelås',
        ':gray:',
        ':grey:',
        'Time',
        '15.00',
        '3.00',
        'kl. tre',
        'kl.15',
        'klokkeslæt',
        'ur'
    ],
    '🕞': [
        'Ur Ansigt Tre-Tredive',
        ':clock330:',
        ':three_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '15.30',
        '3.30',
        'halv fire',
        'klokkeslæt',
        'ur'
    ],
    '🕓': [
        'Fire OClock',
        ':clock4:',
        ':four_oclock:',
        'Ur Ansigt Fire Okkelås',
        ':gray:',
        ':grey:',
        'Time',
        '16.00',
        '4.00',
        'kl. 16',
        'kl. fire',
        'klokkeslæt',
        'ur'
    ],
    '🕟': [
        'Ur Ansigt Fire Tredive',
        ':clock430:',
        ':four_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '16.30',
        '4.30',
        'halv fem',
        'klokkeslæt',
        'ur'
    ],
    '🕔': [
        'Fem OClock',
        ':clock5:',
        ':five_oclock:',
        'Ur Ansigt Fem Okkelås',
        ':gray:',
        ':grey:',
        'Time',
        '17.00',
        '5.00',
        'kl. 17',
        'kl. fem',
        'klokkeslæt',
        'ur'
    ],
    '🕠': [
        'Ur Ansigt Fem Tredive',
        ':clock530:',
        ':five_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '17.30',
        '5.30',
        'halv seks',
        'klokkeslæt',
        'ur'
    ],
    '🕕': [
        'Seks OClock',
        ':clock6:',
        ':size_oclock:',
        'Ur Ansigt Seks OOClock',
        ':gray:',
        ':grey:',
        'Time',
        '18.00',
        '6.00',
        'kl. 18',
        'kl. seks',
        'ur'
    ],
    '🕡': [
        'Ur Ansigt Seks-Tredive',
        ':clock630:',
        ':six_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '18.30',
        '6.30',
        'halv syv',
        'klokkeslæt',
        'ur'
    ],
    '🕖': [
        'Syv OClock',
        ':clock7:',
        ':seven_oclock:',
        'Ur Ansigt Syv Okkelås',
        ':gray:',
        ':grey:',
        'Time',
        '19.00',
        '7.00',
        'kl. 19',
        'kl. syv',
        'klokkeslæt',
        'ur'
    ],
    '🕢': [
        'Ur Ansigt Syv-Tredive',
        ':clock730:',
        ':sever_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '19.30',
        '7.30',
        'halv otte',
        'klokkeslæt',
        'ur'
    ],
    '🕗': [
        'Otte OClock',
        ':clock8:',
        ':eight_oclock:',
        'Ur Ansigt Otte Otte OClock',
        ':gray:',
        ':grey:',
        'Time',
        '20.00',
        '8.00',
        'kl. 20',
        'kl. otte',
        'klokkeslæt',
        'ur'
    ],
    '🕣': [
        'Ur Ansigt Ott-Tredive',
        ':clock830:',
        ':eight_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '20.30',
        '8.30',
        'halv ni',
        'klokkeslæt',
        'ur'
    ],
    '🕘': [
        'Ni OClock',
        ':clock9:',
        ':nine_clock:',
        'Ur Ansigt Ni OClock',
        ':gray:',
        ':grey:',
        'Time',
        '21.00',
        '9.00',
        'kl. 21',
        'kl. ni',
        'klokkeslæt',
        'ur'
    ],
    '🕤': [
        'Ur Ansigt Ni Tredive',
        ':clock930:',
        ':nine_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '21.30',
        '9.30',
        'halv ti',
        'klokkeslæt',
        'ur'
    ],
    '🕙': [
        'Ti OClock',
        ':clock10:',
        ':ten_oclock:',
        'Ur Ansigt Ti OClock',
        ':gray:',
        ':grey:',
        'Time',
        '10.00',
        '22.00',
        'kl. 22',
        'kl. ti',
        'klokkeslæt',
        'ur'
    ],
    '🕥': [
        'Ur Ansigt Ten-Tredive',
        ':clock1030:',
        ':ten_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '10.30',
        '22.30',
        'halv elleve',
        'klokkeslæt',
        'ur'
    ],
    '🕚': [
        'Kl. elleve',
        ':click11:',
        ':eleven_oclock:',
        'Ur Ansigt Elleve Okkelås',
        ':gray:',
        ':grey:',
        'Time',
        '11.00',
        '23.00',
        'kl. 23',
        'klokkeslæt',
        'ur'
    ],
    '🕦': [
        'Ur Ansigt Eleven-Tredive',
        ':clock1130:',
        ':eleven_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '11.30',
        '23.30',
        'halv tolv',
        'klokkeslæt',
        'ur'
    ],
    '🕛': [
        'Tolv OClock',
        ':clock12:',
        ':twelve_oclock:',
        'Ur Ansigt Tolv OClock',
        ':gray:',
        ':grey:',
        'Time',
        '12.00',
        '24.00',
        'kl. 24',
        'kl. tolv',
        'tolv'
    ],
    '🕧': [
        'Ur Ansigt Tolv-Tredive',
        ':clock1230:',
        ':twelve_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '0.30',
        '12.30',
        'halv et',
        'klokkeslæt',
        'ur'
    ],
    '♨️': [
        'Varme Fjedre',
        ':hot_springs:',
        'Onsen',
        'Damp',
        ':red:',
        'kilder',
        'varm',
        'varme kilder'
    ],
    '💈': [
        'Barber',
        ':barber_pole:',
        'Barber Butik',
        'Barbers Striber',
        'Frisør',
        ':blue:',
        ':red:',
        'barbersalon'
    ],
    '🎪': [
        'Cirkus Telt',
        ':circus_tent:',
        'Stor Top',
        'Cirkus',
        'cirkustelt',
        'telt'
    ],
    '💢': [
        'Vrede Symbol',
        ':anger_symbol:',
        'Vrede Skilt',
        'Vein Pop',
        ':red:',
        'følelse',
        'tegn for vrede',
        'vrede'
    ],
    '🫯': [
        'Slagsmålssky',
        ':fight_cloud:',
        'argument',
        'brawl',
        'debate',
        'disagreement',
        'fight',
        'ruckus',
        'wrestle',
        'debat',
        'kamp',
        'rabalder',
        'skænderi',
        'slagsmål',
        'uenighed',
        'vrede'
    ],
    '🗯️': [
        'Højre Vrede Boble',
        ':right_anger_bubble:',
        ':anger_right:',
        'Zig Zag Bubble',
        'Vred Tale Bubble',
        ':white:',
        'ballon',
        'boble',
        'udråb',
        'vred',
        'vred taleboble til højre'
    ],
    '🗨️': [
        'Venstre Tale Bubble',
        ':left_speech_bubble:',
        ':speech_left:',
        'dialog',
        'snak',
        'tale',
        'taleboble til venstre'
    ],
    '💊': [
        'Pille',
        ':pill:',
        'Kapsler',
        'Tablet',
        'Stoffer',
        'Syg',
        'ill',
        ':yellow:',
        ':red:',
        'læge',
        'medicin'
    ],
    '🎎': [
        'Dukker',
        ':dolls:',
        'Hinamatsuri',
        'Imperial Dukker',
        'Japanske Dukker',
        'fejring',
        'festival',
        'japansk'
    ],
    '🎏': [
        'Karpe Streamer',
        ':carp_streamer:',
        'Fisk Flag',
        'Koinobori',
        'Vindsokker',
        'banner med fisk',
        'banner med karper',
        'karpevimpel'
    ],
    '🎐': [
        'Vind Chime',
        ':wind_chime:',
        'Furin',
        'Jellyfish',
        'Vind Bell',
        'vindpiber',
        'vindspil'
    ],
    '🎀': [
        'Bånd Bue',
        ':ribbon_bow:',
        'Lyserød Bue',
        'Bue',
        ':pink:',
        'fejring',
        'sløjfe'
    ],
    '🎁': [
        'Indpakket Gave',
        ':wrapped_gift:',
        'Fødselsdag Præsentation',
        'Julegave',
        'Gave',
        'Gavekasse',
        'Nuværende',
        'fødselsdag',
        'overraskelse',
        'pakke'
    ],
    '🎫': [
        'Bestilling',
        ':ticket:',
        'Bestilling Stub',
        'World Tour Billet',
        'billet',
        'entré',
        'forlystelse',
        'underholdning'
    ],
    '🃏': [
        'Joker',
        ':joker:',
        'Joker- Kort',
        'Afspilning Kort Sort Joker',
        'kort',
        'kortspil',
        'spil',
        'spillekort'
    ],
    '💡': [
        'Lys Pære',
        ':light_bulb:',
        'Idé',
        'Elektrisk Lyspærer',
        'elpære',
        'ide',
        'lys ide',
        'pære'
    ],
    '🔦': [
        'Lommelygte',
        ':flashlight:',
        'Elektrisk Lommelygte',
        'lygte'
    ],
    '🏮': [
        'Rødt Papir Lanterne',
        ':izakaya_lantern:',
        ':lantern:',
        ':red_paper_lantern:',
        'Asiatisk Lanterne',
        'Japansk Lanterne',
        'Rød Lanterne',
        'Lanterne Izakaya',
        ':red:',
        'kulørte lamper',
        'lanterne',
        'papirlampe',
        'papirlanterne',
        'rød lygte'
    ],
    '📦': [
        'Pakke',
        ':package:',
        'Boks',
        ':brown:',
        'kasse',
        'papkasse'
    ],
    '📇': [
        'Indeks Kort',
        ':card_index:',
        'Rolodex',
        'System Kort',
        'Kort Indeks',
        'indekskort',
        'kartotek',
        'kontakter'
    ],
    '🕳️': [
        'Hul',
        ':hole:',
        ':black:',
        'sort'
    ],
    '👁️‍🗨️': [
        'Jeg Er Et Vidne',
        ':eye_in_speech_bubble:',
        ':eye_speech_bubble:',
        ':eye-in-speech-bubble:',
        'Øjne i taleboble',
        'øje',
        'øje i taleboble',
        'se',
        'taleboble',
        'vidne'
    ],
    '⚜️': [
        'Fransk lilje',
        ':fleur_de_lis:',
        'Scouts',
        'New Orleans Saints',
        'fleur-de-lis',
        'heraldik',
        'heraldisk lilje',
        'lilje'
    ],
    '⚗️': [
        'Kolbe',
        ':alembic:',
        'kemi',
        'værktøj'
    ],
    '🕯️': [
        'Lys',
        ':candle:',
        ':white:',
        'stearinlys'
    ],
    '🖼️': [
        'Billede Indrammet',
        ':framed_picture:',
        'Maleri',
        'Billedramme',
        'Ramme med billede',
        'billede',
        'kunst',
        'museum',
        'ramme'
    ],
    '🛍️': [
        'Indkøbsposer',
        ':shopping_bags:',
        'hotel',
        'pose',
        'shopping'
    ],
    '🛒': [
        'Indkøbskurv',
        ':shopping_cart:',
        'Shopping Trolley',
        ':shopping_trolley:',
        ':gray:',
        ':grey:',
        'Market',
        'butik',
        'forretning',
        'indkøb',
        'indkøbsvogn',
        'køb',
        'shopping',
        'vogn'
    ],
    '🎟️': [
        'Adgang Bestillinger',
        ':admission_tickets:',
        'Theater',
        'Theatre',
        'Party',
        'adgang',
        'adgangsbillet',
        'billet',
        'entré',
        'entrébillet'
    ],
    '🛎️': [
        'Hotelklokke',
        ':bellhop_bell:',
        ':yellow:',
        ':gold:',
        'Hotel',
        'Reception',
        'klokke'
    ],
    '🧾': [
        'Kvittering',
        ':receipt:',
        ':white:',
        'Bill',
        'bevis',
        'bilag',
        'bogføring',
        'regnskab'
    ],
    '🧮': [
        'Kugleramme',
        ':abacus:',
        'matematik',
        'regne',
        'regning'
    ],
    '🧫': [
        'Petri Tallerken',
        ':petri_dish:',
        'bakterie',
        'biolog',
        'biologi',
        'dyrkning',
        'laboratorie',
        'petriskål'
    ],
    '🧹': [
        'Kost',
        ':broom:',
        'Børste',
        'Sweep',
        ':yellow:',
        'Tidy',
        'Clean',
        'feje',
        'heks',
        'rengøring'
    ],
    '🎰': [
        'Spilleautomat',
        ':slot_machine:',
        'Kasino',
        'Frugt Machine',
        'Spil',
        'Poker Machine',
        'enarmet tyveknægt',
        'spillemaskine'
    ],
    '🦽': [
        'Manuel Kørestol',
        ':manual_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        'handicap',
        'handikap',
        'kørestol',
        'rullestol',
        'tilgængelighed'
    ],
    '🦼': [
        'Motoriseret Kørestol',
        ':motorized_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        'elektrisk kørestol',
        'handicap',
        'handikap',
        'kørestol',
        'rullestol',
        'tilgængelighed'
    ],
    '🪔': [
        'Diya Lampe',
        ':diya_lamp:',
        'diya',
        'diya-lampe',
        'lampe',
        'olielampe'
    ],
    '🦯': [
        'Blindestok',
        ':whie_cane:',
        'blind',
        'handicap'
    ],
    '🩸': [
        'Bloddråbe',
        ':drop_of_blood:',
        ':red:',
        'blod',
        'bloddonor',
        'medicin',
        'menstruation',
        'sår'
    ],
    '🩹': [
        'Selvklæbende Bandage',
        ':adhesive_bandage:',
        'plaster'
    ],
    '🩺': [
        'Stetoskop',
        ':stethoscope:',
        'doktor',
        'hjerte',
        'læge',
        'medicin'
    ],
    '🪶': [
        'Fjer',
        ':feather:',
        'Animal',
        'fjerdragt',
        'flyve',
        'let',
        'pen',
        'skrive'
    ],
    '🪤': [
        'Musefælde',
        ':mouse_trap:',
        'fælde',
        'fange',
        'lokkemad',
        'mus',
        'ost',
        'snare'
    ],
    '🫖': [
        'Tekande',
        ':teapot:',
        'drik',
        'kande',
        'mad',
        'te',
        'tepotte',
        'the'
    ],
    '🪨': [
        'Sten',
        ':rock:',
        ':gray:',
        ':grey:',
        'kampesten',
        'klippe',
        'solid',
        'tung'
    ],
    '🪵': [
        'Træ',
        ':wood:',
        ':brown:',
        'bjælke',
        'brænde',
        'tømmer',
        'træstamme',
        'træstub'
    ],
    '🪄': [
        'Magisk Stav',
        ':magin_wand:',
        'heks',
        'magi',
        'troldmand',
        'tryllekunstner',
        'tryllestav'
    ],
    '🔮': [
        'Krystal Bold',
        ':crystal_ball:',
        'Clairvoyant',
        'Fortune Teller',
        'Psykisk',
        'Lilla Krystal',
        ':purple:',
        'krystalkugle',
        'spådom',
        'spådomskunst'
    ],
    '🪅': [
        'Pinţata',
        ':pinata:',
        ':piñata:',
        'cinco de mayo',
        'fastelavn',
        'fejring',
        'fest',
        'piñata'
    ],
    '🪆': [
        'Indlejrede Dukker',
        ':nesting_dolls:',
        'Matryoshka',
        'babusjka',
        'dukke',
        'matrjosjka',
        'russisk',
        'russiske dukker'
    ],
    '🪡': [
        'Synål',
        ':swing_needle:',
        'broderi',
        'nål',
        'skræddersyning',
        'sting',
        'sutur',
        'syning',
        'tråd'
    ],
    '🪢': [
        'Knude',
        ':knot:',
        ':red:',
        ':blue:',
        'binde',
        'knob',
        'reb',
        'snor'
    ],
    '🪙': [
        'Mønt',
        ':coin:',
        'guld',
        'metal',
        'penge',
        'rig',
        'skat',
        'sølv'
    ],
    '🪃': [
        'Boomerang',
        ':boomerang:',
        ':brown:',
        'Australien',
        'bagslag',
        'rikochettere',
        'tilbagekastning',
        'vende tilbage'
    ],
    '🪥': [
        'Tandbørste',
        ':toothbrush:',
        'badeværelse',
        'børste',
        'hygiejne',
        'mund',
        'mundhygiejne',
        'rene tænder',
        'tænder'
    ],
    '🪦': [
        'Hovedsten',
        ':headstone:',
        ':gray:',
        ':grey:',
        'død',
        'grav',
        'gravsten',
        'hvil i fred',
        'kirkegård',
        'rip'
    ],
    '🪧': [
        'Skilt',
        ':placard:',
        'banner',
        'demo',
        'demonstration',
        'protest',
        'protestskilt',
        'strejke'
    ],
    '🪒': [
        'Ragekniv',
        ':razor:',
        'barberblad',
        'barbering',
        'barberkniv',
        'barberskraber',
        'skraber'
    ],
    '🫙': [
        'Krukke',
        ':jar:',
        ':transparent:',
        'beholder',
        'glas',
        'ingenting',
        'intet',
        'konservere',
        'sylte',
        'tilbehør',
        'tom'
    ],
    '🛞': [
        'Hjul',
        ':wheel:',
        'Køretøjer',
        'Biler',
        ':black:',
        'bil',
        'cirkel',
        'dæk',
        'dreje',
        'fælg',
        'køretøj'
    ],
    '🛟': [
        'Ringebøjle',
        ':ring_buoy:',
        'Life Preserver',
        'Livsring',
        'Både',
        'Sikkerhed',
        'Vand',
        'Livredning',
        ':red:',
        ':white:',
        'bøje',
        'flyde',
        'livredder',
        'redde',
        'redningskrans'
    ],
    '🪬': [
        'Hamsa',
        ':hamsa:',
        'Islam',
        'Jødedommen',
        'Buddhism',
        'Kristendommen',
        'Religioner',
        'Held',
        'Beskyttelse',
        'Vejledning',
        'Feminin Effekt',
        'Tro',
        ':blue:',
        'amulet',
        'beskyt',
        'beskytte',
        'Fatima',
        'hånd',
        'håndflade',
        'lykke',
        'Maria',
        'Mirjam',
        'vejlede',
        'vejleder',
        'velsignelse'
    ],
    '🪩': [
        'Spejl Bold',
        ':mirror_ball:',
        'Disco Bold',
        'dans',
        'disko',
        'diskokugle',
        'fest',
        'glitter',
        'kugle',
        'spejl',
        'spejlkugle'
    ],
    '🪫': [
        'Lavt Batteri',
        ':low_battery:',
        ':red:',
        'Energi',
        'Rød',
        'Device',
        'Smartphone',
        'Computer',
        'Console',
        'batteri',
        'drænet',
        'elektronik',
        'ingen energi',
        'lav energi',
        'lavt batteriniveau'
    ],
    '🩻': [
        'Røntgen',
        ':x_ray:',
        ':x-ray:',
        ':blue:',
        'knogler',
        'kranie',
        'kranium',
        'læge',
        'medicinsk',
        'røntgenbillede',
        'skelet',
        'undersøgelse'
    ],
    '🫧': [
        'Bobler',
        ':bubbles:',
        'Sæbe Pludselige',
        'Karbonering',
        'Effektiv Personlighed',
        ':transparent:',
        'boble',
        'bøvs',
        'flyde',
        'flyder',
        'perle',
        'ren',
        'sæbe',
        'svæve',
        'under vand',
        'undervands'
    ],
    '🪪': [
        'Identifikationskort',
        ':identification_card:',
        'Identitet',
        'Pas',
        'ID',
        'Country',
        'Security',
        'Travel',
        'autorisation',
        'brugeroplysninger',
        'dokument',
        'identifikation',
        'kørekort',
        'legitimationskort',
        'sikkerhed',
        'tilladelse'
    ],
    '🧿': [
        'Nazaramulet',
        ':nazar_amulet:',
        'Ondt Øje',
        ':blue:',
        'amulet',
        'blå øje',
        'det onde øje',
        'lykkebringer',
        'nazar',
        'perle',
        'talisman'
    ],
    '🧸': [
        'Bamse Bjørn',
        ':teddy_bear:',
        'Legetøj',
        ':brown:',
        'Baby',
        'Child',
        'Children',
        'bamse',
        'bjørn',
        'plys',
        'tøjdyr'
    ],
    '🪽': [
        'Vinge',
        ':wing:',
        'Fly',
        ':white:',
        'engleagtig',
        'flyve',
        'flyver',
        'flyvning',
        'fugl',
        'himlen',
        'himmel',
        'mytologi',
        'opad',
        'svæve',
        'svæver'
    ],
    '🪭': [
        'Sammenklappelig håndvifte',
        ':folding_hand_fan:',
        'Fan',
        'Manual fan',
        'Summer',
        ':red:',
        'afkøle',
        'blafre',
        'danse',
        'flirt',
        'flirte',
        'genert',
        'kølende',
        'varmt',
        'vifte'
    ],
    '🪮': [
        'Afrokam',
        ':hair_pick:',
        'Black culture',
        'Black pride',
        ':black:',
        'afro',
        'hår',
        'kam',
        'rede'
    ],
    '🪈': [
        'Fløjte',
        ':flute:',
        'Plastic flute',
        'Metal plute',
        'Bamboo flute',
        'Musical instrument',
        ':brown:',
        'band',
        'blokfløjte',
        'fløjtenist',
        'instrument',
        'marchorkester',
        'musik',
        'orgelpibe',
        'orkester',
        'træblæseinstrument'
    ],
    '🪇': [
        'Maracas',
        ':maracas:',
        'danse',
        'fest',
        'instrument',
        'musik',
        'rangle',
        'ryste',
        'slagtøj'
    ],
    '🪏': [
        'Skovl',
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
        'grave',
        'hul',
        'skovle'
    ],
    '🧨': [
        'Kanonslag',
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
        'dynamit',
        'eksplosiv',
        'fyrværkeri',
        'sprængstof'
    ],
    '🧧': [
        'Pengegave',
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
        'gave',
        'held og lykke',
        'lai see',
        'penge'
    ],
    '📣': [
        'Megafon',
        ':megaphone:',
        'Announcement',
        'cheering',
        'sound',
        'højttaler',
        'kommunikation'
    ],
    '🎤': [
        'Mikrofon',
        ':microphone:',
        'Music',
        'karaoke',
        'mic',
        'sing',
        'sound',
        'sang',
        'synge'
    ],
    '🎠': [
        'Karrusel',
        ':carousel_horse:',
        'Travel',
        'carousel',
        'entertainment',
        'horse',
        'karruselhest',
        'karruseltur',
        'køre i karrusel'
    ]
};
