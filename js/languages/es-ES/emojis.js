// descriptions took from Emojipedia.org
lang = 'es';
//use i18n language code of the browser, more details: https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/i18n/LanguageCode
titles_language[lang] = {
    '🔍': 'Resultados',
    '🕒': 'Emojis más utilizados',
    '😀': 'Sonrisas',
    '🙋': 'Personas',
    '🦊': 'Animales',
    '🅰️': 'Símbolos',
    '🍎': 'Comida y bebidas',
    '🏳️‍🌈': 'Banderas',
    '🏊': 'Deportes',
    '✈️': 'Viajes y lugares',
    '🖱️': 'Tecnologías y oficina',
    '👗': 'Ropa y accesorios',
    '🖐️': 'Manos y partes del cuerpo',
    '🛎️': 'Otro'
};
emojis_language[lang] = [];
/*search*/
emojis_language[lang][0] = {};
/*smileys*/
emojis_language[lang][2] = {
    '😀': [
        'Rostro sonriente',
        ':grinning:',
        ':grinning_face:',
        '::):',
        'Cara feliz',
        'Cara carita',
        'cara',
        'cara sonriendo',
        'divertido',
        'feliz',
        'sonrisa'
    ],
    '😃': [
        'Mezclar cara con ojos grandes',
        ':smiley:',
        ':grinning_face_with_big_eyes:',
        '::D:',
        'Cara feliz',
        'Cara carita',
        'Sonreyendo cara con Open Mouth',
        'cara',
        'cara sonriendo con ojos grandes',
        'divertido',
        'risa',
        'sonriendo'
    ],
    '😄': [
        'Sonar cara con ojos sonrientes',
        ':smile:',
        ':grinning_face_with_smiling_eyes:',
        'Cara feliz',
        'Cara carita',
        'Molinear cara con ojos asombrosos',
        'Cara sonriente con la boca abierta y los ojos sonrientes',
        'abierta',
        'cara',
        'cara sonriendo con ojos sonrientes',
        'ojo',
        'sonrisa'
    ],
    '😁': [
        'Cara con ojos sonrientes',
        ':grin:',
        ':beaming_face_with_smiling_eyes:',
        'Sonar cara con ojos sonrientes',
        'cara',
        'cara radiante con ojos sonrientes',
        'ojo',
        'risa',
        'sonrisa'
    ],
    '😆': [
        'Molinear cara de asedio',
        ':grinning_squinting_face:',
        ':xD:',
        ':><:',
        'Gran sonrisa',
        'Sonrisa de ojos cerrados',
        'Risas',
        'Molinear cara con ojos cerrados',
        'Cara sonriente con Boca Abierta y Ojos Abiertos',
        'abierta',
        'boca',
        'cara',
        'cara sonriendo con los ojos cerrados',
        'risa'
    ],
    '😅': [
        'Sonreír cara con sucio',
        ':happy_sweat:',
        'Ejercicio',
        'Sweat Feliz',
        'Sonar cara con ojos asombrosos y gota de sucio',
        'Sonriendo cara con Boca Abierta y Sweat Frío',
        'cara',
        'cara sonriendo con sudor frío',
        'frío',
        'risa',
        'sudor'
    ],
    '🤣': [
        'Cara revolviéndose de la risa',
        ':rofl:',
        'Rugging on the Floor Rughing',
        'cara',
        'carcajada',
        'ojos cerrados',
        'risa'
    ],
    '😂': [
        'Cara con lágrimas de alegría',
        ':lol:',
        'Risas',
        'Llorar risa',
        'Tears de risa',
        'LOL',
        'cara',
        'cara llorando de risa',
        'felicidad',
        'lágrima',
        'risa'
    ],
    '🙂': [
        'Cara ligeramente sonriente',
        ':smile:',
        '::):',
        'Un poco feliz',
        'Esto es bueno',
        'cara',
        'cara sonriendo ligeramente',
        'sonrisa'
    ],
    '🙃': [
        'Cara hacia arriba',
        ':upside-down_face:',
        ':upside_down_face:',
        'Sarcasm',
        'Silly',
        'Cara al revés',
        'cara',
        'revés'
    ],
    '😉': [
        'Cara de guiño',
        ':winking:',
        ':;):',
        'Vestido',
        'Cara Bruja',
        'Cara de guijarro',
        'cara',
        'cara guiñando el ojo',
        'guiño'
    ],
    '😊': [
        'Cara sonriente con ojos sonrientes',
        ':smiling_face:',
        ':^^:',
        'Cara feliz',
        'Sonrisa',
        'Cara carita',
        'cara',
        'cara feliz con ojos sonrientes',
        'ojo',
        'rubor'
    ],
    '😇': [
        'Sonriendo cara con Halo',
        ':smiling_angel:',
        'Angel',
        'Halo',
        'ángel',
        'cara',
        'cara sonriendo con aureola',
        'sonrisa'
    ],
    '🥰': [
        'Cara sonriente con corazones',
        ':smiling_hearts:',
        'En amor cara',
        'Cara sonriente con ojos sonrientes y tres corazones',
        'adorar',
        'amor',
        'cara sonriendo con corazones',
        'corazones',
        'enamorada',
        'enamorado'
    ],
    '😍': [
        'Cara sonriente con Ojos Corazones',
        'amor',
        ':smiling_heart-eyes:',
        ':smiling_heart_eyes:',
        ':*.*:',
        'Ojos del Corazón',
        'Cara del Corazón',
        'Cara sonriente con Ojos con Forma del Corazón',
        'cara',
        'cara sonriendo con ojos de corazón',
        'corazón',
        'sonrisa'
    ],
    '🤩': [
        'Estrella',
        ':star_eyes:',
        'Excitada',
        'Ojos Estrellas',
        'Ojo estrellado',
        'Cara Wow',
        'Cara con ojos estrellados',
        'Rostro cara con ojos de estrella',
        'cara',
        'cara sonriendo con estrellas',
        'estrellas',
        'sonrisa'
    ],
    '😘': [
        'Golpear a un beso',
        'amor',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Beso Explosivo',
        'Beso',
        'Lanzamiento facial de un beso',
        'cara',
        'cara lanzando un beso'
    ],
    '😗': [
        'Cara besadora',
        'beso',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Cara de Pato',
        'Kissy Face',
        'Silbar',
        'cara',
        'cara besando'
    ],
    '☺️': [
        'Cara sonriente',
        ':smiling_face:',
        'Cara feliz',
        'Cara carita',
        'Sonriendo',
        'Cara sonriente blanca',
        'cara',
        'contorno',
        'relajado',
        'sonrisa'
    ],
    '😚': [
        'Cara besadora con ojos cerrados',
        ':kissing_face:',
        'Beso cara',
        'Kissy Face',
        'beso',
        'cara',
        'cara besando con los ojos cerrados',
        'cerrado',
        'ojo'
    ],
    '😙': [
        'Beso cara con ojos sonrientes',
        ':kissing_face:',
        'Beso cara',
        'Kissy',
        'Silbar:',
        'Silbar',
        'beso',
        'cara',
        'cara besando con ojos sonrientes',
        'ojo',
        'sonrisa'
    ],
    '😋': [
        'Alimento de salvavidas faciales',
        ':savoring_face:',
        'Adecuar',
        'Hambre',
        'Sonriendo labios de pulverización facial',
        'Alimentos deliciosos con caras',
        'Yum Yum',
        'cara',
        'cara saboreando comida',
        'delicioso',
        'rico'
    ],
    '😛': [
        'Cara con lengua',
        ':tongue_face:',
        '::P:',
        'Tranquilo',
        'Cara de lengua',
        'Lengua fuera',
        'Cara con la lengua Stuck-Out',
        'cara',
        'cara sacando la lengua',
        'lengua'
    ],
    '😜': [
        'Cara de guiño con lengua',
        ':winking:',
        ':;P:',
        'Loco',
        'Cara loca',
        'Winking cara con Lengua Stuck-Out',
        'Cara con la lengua Stuck-Out y el ojo de guiño',
        'cara',
        'cara sacando la lengua y guiñando un ojo',
        'guiño',
        'lengua',
        'ojo'
    ],
    '🤪': [
        'Cara de loco',
        ':crazy_face:',
        'Ojos locos',
        'Excitada',
        'Salvaje',
        'Goofy Face',
        'Rostro sonriente con un gran y un ojo pequeño',
        'grande',
        'ojo',
        'pequeño'
    ],
    '😝': [
        'Cara de cuadrilátero con lengua',
        ':tongue_face:',
        ':xP:',
        'Lengua fuera',
        'Cara con la lengua atascada y los ojos cerrados',
        'Cara con la Lengua Stuck-Out y los ojos cerrados',
        'cara',
        'cara con ojos cerrados y lengua fuera',
        'lengua',
        'ojo',
        'sabor'
    ],
    '🤑': [
        'Cara de boca de dinero',
        ':money-mouth_face:',
        ':money_mouth_face:',
        '::$:',
        'Señal de Ojos del Dólar',
        'Cara del dinero',
        'Rico',
        'boca',
        'cara',
        'cara con lengua de dinero',
        'dinero'
    ],
    '🤗': [
        'Cara abrazada',
        ':hugging_face:',
        'Enchufe',
        'Abrazo',
        'Abrazos',
        'Feliz rostro con las manos abrazadas',
        'cara',
        'cara con manos abrazando',
        'sonrisa'
    ],
    '🤭': [
        'Vaya,',
        ':oops:',
        'Cara con la boca de la mano',
        'Sonriendo cara con Ojos sonrientes y Boca de cobertura a mano',
        'cara con mano sobre la boca',
        'ostras',
        'uy',
        'vaya'
    ],
    '🤫': [
        'Cara pidiendo silencio',
        ':shushing_face:',
        'Amerecer',
        'Cara aplastante',
        'h',
        'Descanso',
        'Silencio',
        'Silenciar',
        'Cara con dedos cubriendo labios cerrados',
        'callado'
    ],
    '🤔': [
        'Qué',
        ':thinking_face:',
        '?',
        'Hmm',
        'Cara de Pensamiento',
        'Pulgar Chin',
        'Pensador',
        'Sombra de Lanzamiento',
        'cara',
        'cara pensativa',
        'duda',
        'pensando'
    ],
    '🤐': [
        'Cara con la boca cerrada con cremallera',
        'silenciar',
        'silencio',
        ':zip_face:',
        'Cara zipper-Mouth',
        'Labios sellados',
        'Zip',
        'Cara con una boca Zipper',
        'boca',
        'cara',
        'cremallera'
    ],
    '🤨': [
        'Cara con Ceja Aumentada',
        ':face_with_raised_eyebrow:',
        'Colberto',
        'La roca',
        'Cara con Cisco Aumentado',
        'Cara con una fila recortada',
        'cara con ceja alzada',
        'desconfiado',
        'escéptico'
    ],
    '😐': [
        'Cara neutral',
        ':neutral_face:',
        ':|',
        'Cara con boca atrasada',
        'Straight cara',
        'cara',
        'inexpresivo',
        'neutral'
    ],
    '😑': [
        'Cara sin Expresión',
        ':expressionless_face:',
        '-_-',
        'Cara con boca atrasada',
        'Cara atrasada',
        'cara',
        'inexpresión',
        'inexpresiva',
        'inexpresivo'
    ],
    '😶': [
        'Cara sin boca',
        ':face_without_mouth:',
        'Cara en blanco',
        'Sin voz',
        'Silencio',
        'Silenciar',
        'boca',
        'callado',
        'cara'
    ],
    '😏': [
        'Cara de Smirking',
        ':smirking_face:',
        'Flirting',
        'Cara sexual',
        'Cara de taza',
        'Sonrisa sugerida',
        'cara',
        'cara sonriendo con superioridad',
        'listillo',
        'superioridad'
    ],
    '😒': [
        'Cara Unamusada',
        ':unamused_face:',
        'Insatisfecho',
        'Meh',
        'Ojo lateral',
        'Sin impresionar',
        'cara',
        'cara de desaprobación',
        'insatisfacción',
        'rechazo'
    ],
    '🙄': [
        'Cara con Ojos Rolling',
        ':face_with_rolling_eye:',
        ':eye_roll:',
        'Rol de ojos',
        'cara',
        'cara con ojos en blanco',
        'frustración',
        'ojos',
        'vueltos'
    ],
    '😬': [
        'Cara molesta',
        ':awkward:',
        'Desconcertante',
        'Eek',
        'Pie en montura',
        'Nervioso',
        'Snapchat Mutual #1 Mejor Amigo',
        'cara',
        'cara haciendo una mueca',
        'mueca'
    ],
    '🤥': [
        'Cara de mentira',
        ':lying_face:',
        'Mentiro',
        'Nariz larga',
        'Pinocchio',
        'cara',
        'cara de mentiroso',
        'mentiroso',
        'nariz',
        'pinocho'
    ],
    '😌': [
        'Cara aliviada',
        ':relieved_face:',
        'Contenido',
        'Embutado',
        'aliviado',
        'cara',
        'cara de alivio'
    ],
    '😔': [
        'Disculpe',
        ':sad_face:',
        'Cara Pensora',
        'Pensar',
        'Triste',
        'Sábanas',
        'Lamentable',
        'Cara Pensora Triste',
        'alicaído',
        'cara',
        'cara desanimada',
        'desanimado',
        'pensativo'
    ],
    '😪': [
        'Cara dormida',
        ':sleepy_face:',
        'Tear lateral',
        'Burbuja de niebla',
        'cara',
        'cara de sueño',
        'dormir',
        'sueño'
    ],
    '🤤': [
        'Cara babeando',
        ':saliva_face:',
        'Drooling Face',
        'Drool',
        'baba',
        'babeando',
        'cara'
    ],
    '😴': [
        'Cara dormida',
        ':sleeping_face:',
        ':zzz:',
        'Zzz',
        'Cara de sueño',
        'Snoring',
        'Cara Zzz',
        'cara',
        'cara durmiendo',
        'dormido',
        'sueño'
    ],
    '🥱': [
        'Cara de Yawning',
        'cansado',
        ':yawning_face:',
        'aburrido',
        'bostezo',
        'cara de bostezo',
        'dormido',
        'sueño'
    ],
    '😷': [
        'Cara con máscara médica',
        'enfermo',
        'doc',
        ':face_with_medical_mask:',
        'Coronavirus',
        'COVID-19',
        'Cara de máscara',
        'Máscara quirúrgica',
        'ill',
        'cara',
        'cara con mascarilla médica',
        'malo',
        'máscara'
    ],
    '🤒': [
        'Cara con medidor',
        ':face_with_thermometer:',
        ':sick:',
        ':ill:',
        'Ill',
        'enfermo',
        'cara',
        'cara con termómetro',
        'malo',
        'termómetro'
    ],
    '🤕': [
        'Cara con la lanza de cabeza',
        'hospital',
        'enfermo',
        ':face_with_head-bandage:',
        ':face_with_head_bandage:',
        'Cabeza abanderada',
        'Torpeza',
        'Heridos',
        'ill',
        'cara',
        'cara con la cabeza vendada',
        'dolor',
        'herida',
        'venda'
    ],
    '🤢': [
        'Cara Nauseada',
        'enfermo',
        ':nauseated_face:',
        'Disgusto',
        'Cara verde',
        'Vómito',
        ':green:',
        'ill',
        'cara',
        'cara de náuseas',
        'náuseas',
        'vomitar'
    ],
    '🤮': [
        'Vómito facial',
        'enfermo',
        ':face_vomiting:',
        'Lanzar',
        'Bleah',
        'Bleurgh',
        'Yuku',
        'Yuck',
        'Ed',
        'Arrojar',
        'Vómito',
        'Cara con Vómito de boca abierta',
        'ill',
        'cara vomitando',
        'malo',
        'vomitar'
    ],
    '🤧': [
        'Cara estornudante',
        'enfermo',
        ':sneezing_face:',
        'Gesundheit',
        'ill',
        'cara',
        'cara estornudando',
        'estornudar',
        'estornudo',
        'pañuelo'
    ],
    '🥵': [
        'Cara caliente',
        ':hot_face:',
        'Cara sobrecalentada',
        ':red:',
        'calor',
        'cara con calor',
        'cara roja',
        'fiebre',
        'golpe de calor',
        'sudor'
    ],
    '🥶': [
        'Cara fría',
        ':cold_face:',
        'Herramienta',
        'Frío',
        'Cara congelante',
        ':blue:',
        'cara con frío',
        'cara congelada',
        'congelado',
        'helado'
    ],
    '🥴': [
        'Cara sanguinaria',
        ':woozy_face:',
        'Cara borracha',
        'Cara con ojos desiguales y boca ondulada',
        'atontado',
        'cara de grogui',
        'entonado',
        'grogui',
        'intoxicado',
        'mareado'
    ],
    '😵': [
        'Cara mareada',
        ':dizzy_face:',
        'Cara de ojos cruzados',
        'Cara de ojos espirales',
        'cara',
        'mareo'
    ],
    '🤯': [
        'Cabeza Explotadora',
        'auge',
        ':exploding_head:',
        'Golpe mental',
        'Cara impactada con la cabeza explotadora',
        'cabeza',
        'cabeza explotando',
        'explosión'
    ],
    '🤠': [
        'Sombrero oscuro cara',
        ':cowboy_hat_face:',
        'Peluquero',
        'Cara de Peluquero',
        'Cara con sombrero Cowboy',
        'cara',
        'cara con sombrero de vaquero',
        'sombrero',
        'vaquera',
        'vaquero'
    ],
    '🥳': [
        'Cara de fiesta',
        ':partying_face:',
        'Cara con cuerno de fiesta y sombrero de fiesta',
        'capirote',
        'celebración',
        'fiesta',
        'gorro',
        'matasuegras'
    ],
    '😎': [
        'Cara sonriente con vidrios de sol',
        ':smiling_face_with_sunglasses:',
        'Herramienta',
        'Mejores amigos mutuos (Snapchat)',
        'Gafas de Sol',
        'cara',
        'cara sonriendo con gafas de sol',
        'gafas',
        'guay',
        'sol'
    ],
    '🤓': [
        'Cara Nerd',
        ':nerd_face:',
        'Nerdy',
        'cara',
        'cara de empollón',
        'empollón',
        'friki',
        'friqui'
    ],
    '🧐': [
        'Cara con monóculo',
        ':face_with_monocle:',
        'aristocrático',
        'estirado'
    ],
    '😕': [
        'Cara confundida',
        ':confused_face:',
        '::/:',
        '::S:',
        'Sin plusvalía',
        'Rompecabezas',
        'cara',
        'cara de confusión',
        'confuso'
    ],
    '😟': [
        'Cara adorada',
        ':worried_face:',
        '::(:',
        'Triste',
        'Sábanas',
        'cara',
        'cara preocupada',
        'preocupación',
        'preocupado'
    ],
    '🙁': [
        'Cara ligeramente gélida',
        ':slightly_frowning_face:',
        '::(:',
        'Poco triste',
        'cara',
        'cara con el ceño ligeramente fruncido',
        'ceño',
        'fruncido'
    ],
    '☹️': [
        'Cara Gélida',
        ':frowning_face:',
        '::(:',
        'Megafrown',
        'Cara Gélida Blanca',
        'cara',
        'cara con el ceño fruncido',
        'ceño',
        'fruncido'
    ],
    '😮': [
        'Vaya,',
        ':wow:',
        '::O:',
        '¡Oh mi!',
        'Cara con la boca abierta',
        'Abrir boca',
        'Sorprendido rostro con la boca abierta',
        'boca',
        'cara'
    ],
    '😯': [
        'Cara Despejada',
        ':husked_face:',
        '::O:',
        'Sorpresa',
        'Cara Sorpresa',
        'alucinado',
        'cara',
        'cara estupefacta',
        'estupefacto',
        'sorprendido'
    ],
    '😲': [
        'Cara impactada',
        ':shocked_face:',
        '::O:',
        'Vaya,',
        'Cara Astonizada',
        'Cara borracha',
        'Cara de Gasting',
        'alucinado',
        'asombrado',
        'cara',
        'cara asombrada',
        'pasmado'
    ],
    '😳': [
        'Cara destellada',
        ':flushed_face:',
        '::$:',
        'Cara aplastante',
        'Embarazado',
        'Vergüenza',
        'Cara con ojos abiertos anchos',
        'cara',
        'cara sonrojada',
        'colorado',
        'sonrojado'
    ],
    '🫪': [
        'Cara deformada',
        ':distorted_face:',
        'anxiety',
        'bloated',
        'panic',
        'shocked',
        'surprised',
        'vulnerable',
        'ansiedad',
        'conmocionado',
        'hinchado',
        'pánico',
        'sorprendido'
    ],
    '🥺': [
        'Cara alardeada',
        ':pleading_face:',
        '::(:',
        'Grabando',
        'Ojos lustrosos',
        'Simp',
        'Cara con Ojos Preferentes',
        'cara suplicante',
        'implorar',
        'ojos adorables',
        'piedad',
        'por favor'
    ],
    '😦': [
        'Cara de Frowning con Open Mouth',
        ':frowning_face_with_open_mouth:',
        ':D::',
        'Gamba',
        'boca abierta',
        'cara',
        'cara con el ceño fruncido y la boca abierta',
        'ceño fruncido con boca abierta'
    ],
    '😧': [
        'Cara angustiada',
        ':anguished_face:',
        ':anguished:',
        ':D::',
        'Pained Face',
        'angustia',
        'angustiado',
        'cara'
    ],
    '😨': [
        'Asustado',
        ':scared:',
        ':D::',
        'Cara temible',
        'Sorprendido',
        'cara',
        'cara asustada',
        'miedo',
        'miedoso'
    ],
    '😰': [
        'Cara angustiosa con sucio',
        ':anxious_face_with_sweat:',
        'Cara azul',
        'Cara preocupada',
        'Cara Nerviosa',
        'Cara con Boca Abierta y Sweat Frío',
        'ansiedad',
        'cara',
        'cara con ansiedad y sudor',
        'frío',
        'sudor'
    ],
    '😥': [
        'Triste, pero aliviado rostro',
        ':sad_but_relieved_face:',
        '::(:',
        'Suavizado de ceja',
        'Rostro decepcionado pero aliviado',
        'aliviado',
        'cara',
        'cara triste pero aliviada',
        'decepcionado',
        'menos mal'
    ],
    '😢': [
        'Cara de llanto',
        ':crying_face:',
        '::(:',
        'Llorando',
        'Tear',
        'cara',
        'cara llorando',
        'lágrima',
        'llorar',
        'triste'
    ],
    '😭': [
        'Cara de grito fuerte',
        ':loudly_crying_face:',
        'Bawling',
        'Llorando',
        'Tears tristes',
        'Sobbing',
        'cara',
        'cara llorando fuerte',
        'lágrima',
        'llorar',
        'triste'
    ],
    '😱': [
        'Llorar rostro en el miedo',
        ':face_screaming_in_fear:',
        'Hogar solo',
        'Grillar',
        'Cara gritada',
        'asustado',
        'cara',
        'cara gritando de miedo',
        'miedo',
        'pánico'
    ],
    '😖': [
        'Cara Confundida',
        ':confounded_face:',
        'Boca plagadora',
        'Cara desgarrada',
        'cara',
        'cara de frustración',
        'frustrado'
    ],
    '😣': [
        'Cara persistente',
        ':persevering_face:',
        'Cara indefensa',
        'Ojos desgarrados',
        'cara',
        'cara desesperada',
        'desesperación',
        'frustración'
    ],
    '😞': [
        'Cara desdesignada',
        ':disappointed_face:',
        '::(:',
        'Triste',
        'Sábanas',
        'cara',
        'cara decepcionada',
        'decepción',
        'decepcionado'
    ],
    '😓': [
        'Bajar la cara con suavizado',
        ':downcast_face_with_sweat:',
        'Trabajo duro',
        'Rostro triste',
        'Cara con Sweat Frío',
        'cara',
        'cara con sudor frío',
        'frío',
        'sudor'
    ],
    '😩': [
        'Cara vestida',
        ':weary_face:',
        'Rostro de Distrito',
        'Lanzamiento',
        'agotado',
        'cansado',
        'cara',
        'cara agotada'
    ],
    '😫': [
        'Cara cansada',
        ':tired_face:',
        'Agotado',
        'Arriba',
        'Rostro de Distrito',
        'cansado',
        'cara'
    ],
    '😤': [
        'Cara con vapor de nariz',
        ':face_with_steam_from_nose:',
        'Transmisión de Grievances',
        'Frustrado',
        'Cara loca',
        'En vapor',
        'Enfantando con la cara de la ira',
        'cabreo',
        'cara',
        'cara resoplando',
        'enfado'
    ],
    '😡': [
        'Cara de Pouting',
        'fuck',
        ':pouting_face:',
        'Cara enojada',
        'Cara Grumple',
        'Cara loca',
        'Cara Roja',
        ':red:',
        'cabreo',
        'cara',
        'cara cabreada',
        'enfadado',
        'furia'
    ],
    '😠': [
        'Cara enojada',
        ':angry_face:',
        'Enojado',
        'Cara Grumple',
        'cara',
        'cara enfadada',
        'enfadado',
        'histérico'
    ],
    '🤬': [
        'Llevando',
        'fuck',
        ':swearing:',
        '@#$%&!',
        'Cara con los Symbols en boca',
        'Cursiva',
        'Custodia',
        'Grawlix',
        'Cara con los Symbols sobre la boca',
        'Cara seria con Symbols cubriendo la boca',
        ':red:',
        'cara con símbolos en la boca',
        'maldecir',
        'palabrota',
        'símbolo'
    ],
    '🥲': [
        'Sonriendo cara con Tear',
        ':smiling_face_with_tear:',
        'agradecido',
        'aliviado',
        'cara sonriente con lágrima',
        'emocionado',
        'lágrima',
        'orgulloso',
        'sonrisa'
    ],
    '😮‍💨': [
        'Exhalación facial',
        ':face_exhaling:',
        'Salto',
        'alivio',
        'bocanada',
        'cara exhalando',
        'exhalar',
        'jadear',
        'resoplido',
        'silbar'
    ],
    '😵‍💫': [
        'Cara con Ojos Espirales',
        ':face_with_spiral_eyes:',
        'Dizzy Face',
        'cara con ojos en espiral',
        'espiral',
        'hipnotizado',
        'indispuesto',
        'mareado',
        'mareo',
        'problema'
    ],
    '😶‍🌫️': [
        'Cara en nubes',
        'humo',
        ':face_in_clouds:',
        'Brain Fog',
        'Olvidado',
        'Peluche',
        'ausente',
        'cabeza en las nubes',
        'cara en la niebla',
        'cara entre las nubes',
        'en las nubes'
    ],
    '🥸': [
        'Cara disfrazada',
        ':disguised_face:',
        'careta',
        'disfraz',
        'disimulo',
        'gafas',
        'incógnito',
        'nariz'
    ],
    '🫠': [
        'Cara de fundición',
        ':melting_face:',
        'calor',
        'cara derritiéndose',
        'derretido',
        'derretirse',
        'desaparecer',
        'fundirse',
        'líquido'
    ],
    '🫢': [
        'Cara con Ojos Abiertos y Manos sobre la Boca',
        ':face_with_open_eyes_and_hand_over_mouth:',
        'alucinar',
        'asombro',
        'cara con ojos abiertos y boca tapada',
        'increíble',
        'sorpresa',
        'vergüenza'
    ],
    '🫣': [
        'Cara con Ojo Pequeño',
        ':face_with_peeking_eye:',
        'cara tapada con ojo espiando',
        'espiar',
        'fascinado',
        'mirar',
        'vistazo'
    ],
    '🫡': [
        'Cara salteadora',
        ':saluting_face:',
        'Militar',
        'Ejército',
        'RAF',
        'Naval',
        'cara saludando',
        'orden',
        'saludo',
        'sí',
        'sol',
        'vale'
    ],
    '🫥': [
        'Cara de línea punteada',
        ':dotted_line_face:',
        ':transparent:',
        'cara con línea de puntos',
        'depresivo',
        'deprimido',
        'desaparecer',
        'esconderse',
        'introvertido',
        'invisible'
    ],
    '🫤': [
        'Cara con boca Diagonal',
        ':face_with_diagonal_mouth:',
        'decepción',
        'decepcionado',
        'escéptico',
        'inseguro',
        'jo',
        'vaya'
    ],
    '🥹': [
        'Tears de espalda para caras',
        ':face_holding_back_tears:',
        'cara aguantándose las lágrimas',
        'emoción',
        'emocionado',
        'llorar',
        'orgulloso',
        'resistir',
        'triste'
    ],
    '🫨': [
        'Cara temblorosa',
        ':shaking_face:',
        'shock',
        'temblar',
        'terremoto',
        'vibrar'
    ],
    '🙂‍↔️': [
        'Cabeza negando',
        ':head_shaking_horizontally:',
        'cabeza moviéndose horizontalmente',
        'negar',
        'no'
    ],
    '🙂‍↕️': [
        'Cabeza asintiendo',
        ':head_shaking_vertically:',
        'asentir',
        'cabeza moviéndose verticalmente',
        'sí'
    ],
    '🫩': [
        'Cara con ojeras',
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
        'agotado',
        'agotamiento',
        'cansado',
        'cansancio',
        'cara',
        'extenuación',
        'extenuado',
        'ojeras',
        'ojos',
        'sueño'
    ],
    '😈': [
        'Sonriendo cara con cuernos',
        ':smiling_face_with_horns:',
        'Diablo',
        'Cuernos del Diablo',
        'Diablo Feliz',
        'Diablo Morado',
        'Diablo Rojo',
        ':purple:',
        'cara',
        'cara sonriendo con cuernos',
        'cuernos',
        'demonio',
        'sonrisa'
    ],
    '👿': [
        'Cara enojada con cuernos',
        ':angry_face_with_horns:',
        'Diablo',
        'Cuernos del Diablo',
        'Diablo Morado',
        'Goblin Morado',
        'Diablo triste',
        'Imp',
        ':purple:',
        'cara',
        'cara enfadada con cuernos',
        'cuernos',
        'demonio'
    ],
    '🤡': [
        'Rostro Payaso',
        ':clown_face:',
        'Payaso Creepy',
        'Payaso malvado',
        'Payaso aterrador',
        'cara',
        'cara de payaso',
        'payaso'
    ],
    '👽': [
        'Alienígena',
        ':alien:',
        'ET',
        'alien',
        'cara',
        'criatura',
        'extraterrestre',
        'ovni'
    ],
    '👾': [
        'Monstruo alienígena',
        ':alien_monster:',
        'Invasor espacial',
        'Monstruo de videojuego',
        'alien',
        'cara',
        'criatura',
        'extraterrestre',
        'ovni'
    ],
    '🤖': [
        'Robot',
        ':robot:',
        'Cara robótica',
        'cara',
        'monstruo'
    ],
    '👹': [
        'Demonio japonés oni',
        ':ogre:',
        'Cara de máscara',
        'Oni',
        'Monstruo Rojo',
        'Ogro japonés',
        ':red:',
        'cara',
        'cuento',
        'cuernos',
        'sonrisa'
    ],
    '👻': [
        'Fantasma',
        ':ghost:',
        'Halloween',
        'cara',
        'criatura',
        'cuento',
        'monstruo'
    ],
    '🗣️': [
        'Cabeza de habla',
        ':speaking_head:',
        'Manciparse',
        'A lo largo',
        'Gritando',
        'Cabeza hablante en Silueta',
        ':blue:',
        'cabeza',
        'cabeza parlante',
        'cara',
        'hablar',
        'silueta'
    ],
    '👤': [
        'Polvo en Silueta',
        ':bust_in_silhouette:',
        'Sombra',
        'Silhouette',
        'Usuario',
        'Silueta de persona',
        ':blue:',
        'busto',
        'silueta',
        'silueta de busto'
    ],
    '🫂': [
        'Gente abrazando',
        ':people_hugging:',
        ':blue:',
        'abrazo',
        'adiós',
        'despedida',
        'gracias',
        'personas abrazándose',
        'saludo'
    ],
    '👥': [
        'Bustos en Silueta',
        ':busts_in_silhouette:',
        'Sombras',
        'Silhouettes',
        'Usuarios',
        'Silueta de dos personas',
        ':blue:',
        'bustos',
        'dos siluetas de bustos',
        'siluetas'
    ]
};
/*people*/
emojis_language[lang][3] = {
    '👶{{skin_tone}}': [
        'Bebé',
        ':baby:',
        'Hijo',
        'Todos',
        'joven',
        'niño'
    ],
    '🧒{{skin_tone}}': [
        'Hijo',
        ':child:',
        'Niño neutral de género',
        'crío',
        'género',
        'infante',
        'joven',
        'neutro'
    ],
    '👧{{skin_tone}}': [
        'Niña',
        ':girl:',
        ':woman:',
        'chica',
        'joven'
    ],
    '👦{{skin_tone}}': [
        'Niño',
        ':boy:',
        ':man:',
        'bright-eyed',
        'child',
        'grandson',
        'kid',
        'son',
        'young',
        'younger',
        'joven'
    ],
    '🧑{{skin_tone}}': [
        'Persona',
        ':person:',
        'Adulto neutral de género',
        'Adultos',
        'género',
        'neutro',
        'persona adulta'
    ],
    '🧔{{skin_tone}}': [
        'Persona con barba',
        ':person_beard:',
        'Beard',
        'Bearded Person',
        ':person:',
        'barbas',
        'barbudo',
        'persona'
    ],
    '🧑{{skin_tone}}‍🦰': [
        'Persona: pelo rojo',
        ':person_red_hair:',
        'Persona jengibre',
        'Cabeza de la persona',
        'Persona con pelo rojo',
        ':person:',
        'género',
        'neutro',
        'pelo pelirrojo',
        'persona adulta'
    ],
    '🧑{{skin_tone}}‍🦱': [
        'Persona: Pelo rizoso',
        ':person_curly_hair:',
        'Persona con pelo curvo',
        ':person:',
        'género',
        'neutro',
        'pelo rizado',
        'persona adulta'
    ],
    '🧑{{skin_tone}}‍🦳': [
        'Persona: pelo blanco',
        ':person_white_hair:',
        'Persona con pelo gris',
        ':person:',
        'género',
        'neutro',
        'pelo blanco',
        'persona adulta'
    ],
    '🧑{{skin_tone}}‍🦲': [
        'Persona: Calvo',
        ':person_bald:',
        'Persona sin pelo',
        ':person:',
        'género',
        'neutro',
        'persona adulta',
        'sin pelo'
    ],
    '👱{{skin_tone}}': [
        'Persona: Pelo rubio',
        ':person_blond_hair:',
        'Persona con pelo rubio',
        ':person:',
        'persona adulta rubia',
        'rubia',
        'rubias',
        'rubio',
        'rubios'
    ],
    '👨{{skin_tone}}': [
        'Hombre',
        ':man:',
        'Moustache Hombre',
        'adulto'
    ],
    '🧔{{skin_tone}}‍♂️': [
        'Hombre: Barba',
        ':man_beard:',
        'Barba',
        'Hombre con codo',
        'Persona portada',
        ':man:',
        'hombre'
    ],
    '👨{{skin_tone}}‍🦰': [
        'Hombre: pelo rojo',
        ':man_red_hair:',
        'Jengibre',
        'Man Redhead',
        'Hombre con pelo rojo',
        ':man:',
        'adulto',
        'hombre',
        'pelo pelirrojo'
    ],
    '👨{{skin_tone}}‍🦱': [
        'Hombre: Pelo rizoso',
        ':man_curly_hair:',
        'Hombre con pelo rizado',
        ':man:',
        'adulto',
        'hombre',
        'pelo rizado'
    ],
    '👨{{skin_tone}}‍🦳': [
        'Hombre: pelo blanco',
        ':man_white_hair:',
        'Hombre con pelo gris',
        ':man:',
        'adulto',
        'hombre',
        'pelo blanco'
    ],
    '👨{{skin_tone}}‍🦲': [
        'Hombre: Calvo',
        ':man_bald:',
        'Hombre sin pelo',
        ':man:',
        'adulto',
        'hombre',
        'sin pelo'
    ],
    '👱{{skin_tone}}‍♂️': [
        'Hombre: Pelo rubio',
        ':man_blond_hair:',
        'Hombre con pelo rubio',
        ':man:',
        'hombre',
        'rubiales',
        'rubio'
    ],
    '👩{{skin_tone}}': [
        'Mujer',
        ':woman:',
        'Dama',
        'Mujer amarilla',
        'adulta'
    ],
    '🧔{{skin_tone}}‍♀️': [
        'Mujeres: Barba',
        ':woman_beard:',
        'Barba',
        'Mujer con codo',
        ':woman:',
        'mujer',
        'mujer: barba'
    ],
    '👩{{skin_tone}}‍🦰': [
        'Mujer: pelo rojo',
        ':woman_red_hair:',
        'Mujer jengibre',
        'Woman Redhead',
        'Mujer con pelo rojo',
        ':woman:',
        'adulta',
        'mujer',
        'pelo pelirrojo'
    ],
    '👩{{skin_tone}}‍🦱': [
        'Mujer: Vello rizoso',
        ':woman_curly_hair:',
        'Mujer con pelo rizado',
        ':woman:',
        'adulta',
        'mujer',
        'pelo rizado'
    ],
    '👩{{skin_tone}}‍🦳': [
        'Mujer: pelo blanco',
        ':woman_white_hair:',
        'Mujer con pelo gris',
        ':woman:',
        'adulta',
        'mujer',
        'pelo blanco'
    ],
    '👩{{skin_tone}}‍🦲': [
        'Mujer: Calvo',
        ':woman_bald:',
        'Mujer sin pelo',
        ':woman:',
        'adulta',
        'mujer',
        'sin pelo'
    ],
    '👱{{skin_tone}}‍♀️': [
        'Mujer: Cabello rubio',
        ':woman_blond_hair:',
        'Mujer con pelo rubio',
        ':woman:',
        'mujer',
        'rubia',
        'rubiales'
    ],
    '👴{{skin_tone}}': [
        'Hombre más antiguo',
        ':older_man:',
        ':older:',
        'Hombre anciano',
        'Grandpa',
        'Hombre Viejo',
        ':man:',
        'anciano',
        'hombre',
        'mayor'
    ],
    '👵{{skin_tone}}': [
        'Mujer más antigua',
        ':older_woman:',
        ':older:',
        'Mujer anciana',
        'Abuela',
        'Nanna',
        'Vieja Dama',
        'Mujer Vieja',
        ':woman:',
        'anciana',
        'mayor',
        'mujer'
    ],
    '🧓{{skin_tone}}': [
        'Persona más antigua',
        ':older_person:',
        ':older:',
        'Adulto anterior neutral de género',
        ':person:',
        'adulto',
        'género neutro',
        'género no especificado',
        'maduro',
        'mayor',
        'persona mayor'
    ],
    '👼{{skin_tone}}': [
        'Ángel bebé',
        ':baby_angel:',
        'Angel',
        'Cherub',
        'Cupido',
        'Ponto',
        'ángel',
        'bebé',
        'cara',
        'cuento'
    ],
    '🎅{{skin_tone}}': [
        'Papá Noel',
        ':santa_claus:',
        'Saint Nicholas',
        'Sinterklaas',
        'Father Christmas',
        ':man:',
        'celebración',
        'claus',
        'cuento',
        'fantasía',
        'feliz',
        'fiestas',
        'Navidad',
        'padre',
        'santa'
    ],
    '🤶{{skin_tone}}': [
        'Mamá Noel',
        ':mrs_claus:',
        'Mother Christmas',
        ':woman:',
        'celebración',
        'claus',
        'cuento',
        'fantasía',
        'feliz',
        'fiestas',
        'madre',
        'Navidad',
        'santa'
    ],
    '🧑{{skin_tone}}‍🎄': [
        'Claus Mx',
        ':mx_clause:',
        'Navidad de persona',
        ':person:',
        'celebración',
        'claus',
        'cuento',
        'fantasía',
        'feliz',
        'fiestas',
        'Navidad',
        'Noel',
        'santa'
    ],
    '🤴{{skin_tone}}': [
        'Príncipe',
        ':price:',
        ':man:',
        'corona'
    ],
    '👸{{skin_tone}}': [
        'Príncipe',
        ':pricess:',
        'Girl rubia',
        'Girl con corona',
        'Girl con Tiara',
        ':woman:',
        'cuento',
        'fantasía',
        'hadas',
        'princesa'
    ],
    '🫅{{skin_tone}}': [
        'Persona con Corona',
        ':person_with_crown:',
        ':person:',
        'majestad',
        'monarca',
        'monarquía',
        'noble',
        'real',
        'realeza'
    ],
    '👳{{skin_tone}}‍♂️': [
        'Turbán de Hombre',
        ':man_wearing_turban:',
        ':wearing_turban:',
        'Árabe',
        'Musulmanes',
        'Sikh',
        'Turbán',
        ':man:',
        'hombre',
        'hombre con turbante',
        'turbante'
    ],
    '👳{{skin_tone}}‍♀️': [
        'Turbán de mujeres',
        ':woman_wearing_turban:',
        ':wearing_turban:',
        'Árabe',
        'Musulmanes',
        'Sikh',
        'Turbán',
        ':woman:',
        'mujer',
        'mujer con turbante',
        'turbante'
    ],
    '👳{{skin_tone}}': [
        'Turbán para personas',
        ':person_wearing_turban:',
        ':wearing_turban:',
        'Árabe',
        'Musulmanes',
        'Sikh',
        'Turbán',
        ':person:',
        'persona con turbante',
        'turbante'
    ],
    '👲{{skin_tone}}': [
        'Persona con capucha',
        ':person_with_skullcap:',
        'Hombre asiático',
        'Hombre con tope chino',
        'Hombre con Gua Pi Mao',
        ':person:',
        'gorro',
        'gua',
        'gua pi mao',
        'mao',
        'persona',
        'persona con gorro chino'
    ],
    '🧕{{skin_tone}}': [
        'Mujer con bufanda de cabeza',
        ':woman_with_headscarf:',
        'Hijab',
        'Persona con Headscarf',
        ':woman:',
        'hiyab',
        'mujer con hiyab',
        'pañuelo'
    ],
    '🤵{{skin_tone}}‍♀️': [
        'Mujer en Tuxedo',
        ':woman_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Mujer con traje',
        'Comienza',
        ':woman:',
        'esmoquin',
        'mujer',
        'mujer con esmoquin'
    ],
    '🤵{{skin_tone}}‍♂️': [
        'Hombre en Tuxedo',
        ':man_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Traje de hombre',
        'Comienza',
        ':man:',
        'esmoquin',
        'hombre',
        'hombre con esmoquin'
    ],
    '🤵{{skin_tone}}': [
        'Persona en Tuxedo',
        ':person_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Persona con traje',
        'Comienza',
        ':person:',
        'esmoquin',
        'novio',
        'persona',
        'persona con esmoquin'
    ],
    '👰{{skin_tone}}‍♂️': [
        'Hombre con velo',
        ':man_with_veil:',
        ':veil:',
        'Comienza',
        'Bridegroom',
        'Matrimonio',
        ':man:',
        'boda',
        'hombre',
        'novio',
        'velo'
    ],
    '👰{{skin_tone}}‍♀️': [
        'Mujer con velo',
        ':woman_with_veil:',
        ':veil:',
        'Comienza',
        'Novia',
        'Bruda con velo',
        'Matrimonio',
        ':woman:',
        'boda',
        'mujer',
        'velo'
    ],
    '👰{{skin_tone}}': [
        'Persona con velo',
        ':person_with_veil:',
        ':veil:',
        'Comienza',
        'Matrimonio',
        ':person:',
        'boda',
        'novia',
        'persona',
        'velo'
    ],
    '👨{{skin_tone}}‍🍼': [
        'Bebé para alimentar al hombre',
        ':man_feeding_baby:',
        ':feeding_baby:',
        ':man:',
        'alimentar',
        'amamantar',
        'bebé',
        'hombre',
        'hombre alimentando a bebé',
        'lactancia'
    ],
    '👩{{skin_tone}}‍🍼': [
        'Niños de alimentación femenina',
        ':woman_feeding_baby:',
        ':feeding_baby:',
        ':woman:',
        'alimentar',
        'amamantar',
        'bebé',
        'lactancia',
        'mujer',
        'mujer alimentando a bebé'
    ],
    '🧑{{skin_tone}}‍🍼': [
        'Bebé de alimentación personal',
        ':person_feeding_baby:',
        ':feeding_baby:',
        ':person:',
        'alimentar',
        'amamantar',
        'bebé',
        'lactancia',
        'persona',
        'persona alimentando a bebé'
    ],
    '🥷{{skin_tone}}': [
        'Ninja',
        ':ninja:',
        'furtivo',
        'guerrero',
        'luchador',
        'oculto',
        'sigilo'
    ],
    '🫃{{skin_tone}}': [
        'Hombre impaciente',
        ':pregnant_man:',
        ':pregnant:',
        'Preguntas',
        ':man:',
        'barriga',
        'embarazado',
        'hinchado',
        'hinchazón',
        'hombre embarazado',
        'inflado',
        'lleno'
    ],
    '🤰{{skin_tone}}': [
        'Mujer Pregunta',
        ':pregnant_woman:',
        ':pregnant:',
        'Preguntas',
        'Dama Pregunta',
        ':woman:',
        'embarazada',
        'mujer'
    ],
    '🫄{{skin_tone}}': [
        'Persona Pregunta',
        ':pregnant_person:',
        ':pregnant:',
        'Preguntas',
        ':person:',
        'barriga',
        'embarazo',
        'gestación',
        'hinchazón',
        'persona embarazada'
    ],
    '🤱{{skin_tone}}': [
        'Lactancia materna',
        ':breast-feeding:',
        ':breast_feeding:',
        'Breastfeeding',
        'amamantar',
        'bebé',
        'dar pecho',
        'pecho'
    ],
    '🦸{{skin_tone}}‍♂️': [
        'Superhéroe hombre',
        ':man_superhero:',
        ':superhero:',
        ':man:',
        'bueno',
        'héroe',
        'hombre',
        'superhéroe',
        'superhombre',
        'superpoder'
    ],
    '🦸{{skin_tone}}‍♀️': [
        'Superhéroe femenino',
        ':woman_superhero:',
        ':superhero:',
        ':woman:',
        'bondad',
        'héroe',
        'heroína',
        'mujer',
        'superhéroe',
        'superheroína',
        'superpoder'
    ],
    '🦸{{skin_tone}}': [
        'Superhéroe de persona',
        ':person_superhero:',
        ':superhero:',
        ':person:',
        'bien',
        'héroe',
        'heroína',
        'personaje de superhéroe',
        'superhéroe',
        'superheroína',
        'superpoder'
    ],
    '🦹{{skin_tone}}‍♂️': [
        'Supervillano hombre',
        ':man_supervillain:',
        ':supervillain:',
        ':man:',
        'hombre',
        'mal',
        'malvado',
        'supervillano',
        'villano'
    ],
    '🦹{{skin_tone}}‍♀️': [
        'Supervillana femenina',
        ':woman_supervillain:',
        ':supervillain:',
        ':woman:',
        'mal',
        'malvada',
        'mujer',
        'supervillana',
        'villana'
    ],
    '🦹{{skin_tone}}': [
        'Supervillano de la persona',
        ':person_supervillain:',
        ':supervillain:',
        ':person:',
        'mal',
        'personaje de supervillano',
        'superpoder',
        'supervillana',
        'supervillano',
        'villana',
        'villano'
    ],
    '🧙{{skin_tone}}‍♂️': [
        'Mago Hombre',
        ':man_mage:',
        ':mage:',
        'Sorcerer',
        'Asistente',
        ':man:',
        'brujo',
        'hechicero',
        'mago'
    ],
    '🧙{{skin_tone}}‍♀️': [
        'Mago femenino',
        ':woman_mage:',
        ':mage:',
        'Bruja',
        'Hechicero',
        'Asistente',
        ':woman:',
        'hechicera',
        'maga'
    ],
    '🧙{{skin_tone}}': [
        'Mago de la persona',
        ':person_mage:',
        ':mage:',
        'Asistente',
        ':person:',
        'bruja',
        'brujo',
        'hechicera',
        'hechicero',
        'persona maga'
    ],
    '🧚{{skin_tone}}‍♂️': [
        'Hada de hombre',
        ':man_fairy:',
        ':fairy:',
        ':man:',
        'hada',
        'hada hombre',
        'oberón',
        'puck'
    ],
    '🧚{{skin_tone}}‍♀️': [
        'Hada femenina',
        ':woman_fairy:',
        ':fairy:',
        ':woman:',
        'campanilla',
        'hada',
        'hada mujer',
        'titania'
    ],
    '🧚{{skin_tone}}': [
        'Hada de la persona',
        ':person_fairy:',
        ':fairy:',
        ':person:',
        'campanilla',
        'hada',
        'oberón',
        'puck',
        'titania'
    ],
    '🧛{{skin_tone}}‍♂️': [
        'Vampiro hombre',
        ':man_vampire:',
        ':vampire:',
        'Drácula',
        ':man:',
        'muerto viviente',
        'no muerto'
    ],
    '🧛{{skin_tone}}‍♀️': [
        'Vampiro femenino',
        ':woman_vampire:',
        ':vampire:',
        ':woman:',
        'muerta viviente',
        'no muerta',
        'vampiresa'
    ],
    '🧛{{skin_tone}}': [
        'Vampiro de la persona',
        ':person_vampire:',
        ':vampire:',
        ':person:',
        'drácula',
        'muerto viviente',
        'no muerto',
        'vampiro'
    ],
    '🧜{{skin_tone}}‍♂️': [
        'Mermán',
        ':merman:',
        'Merboy',
        ':man:',
        'sirena',
        'sirena hombre',
        'tritón'
    ],
    '🧜{{skin_tone}}‍♀️': [
        'Sirena',
        ':mermaid:',
        'Mergirl',
        ':woman:'
    ],
    '🧜{{skin_tone}}': [
        'Persona sirena',
        ':merperson:',
        ':person:',
        'sirena',
        'tritón'
    ],
    '🧝{{skin_tone}}‍♂️': [
        'Elfo hombre',
        ':man_elf:',
        ':elf:',
        ':man:',
        'elfo',
        'mágico'
    ],
    '🧝{{skin_tone}}‍♀️': [
        'Elfo de Mujer',
        ':woman_elf:',
        ':elf:',
        ':woman:',
        'elfa',
        'mágico',
        'mujer'
    ],
    '🧝{{skin_tone}}': [
        'Persona Elf',
        ':person_elf:',
        ':elf:',
        ':person:',
        'elfo',
        'mágico'
    ],
    '🧞‍♂️': [
        'Genio hombre',
        ':man_genie:',
        ':genie:',
        ':man:',
        'djinn',
        'genio',
        'lámpara'
    ],
    '🧞‍♀️': [
        'Genio mujer',
        ':woman_genie:',
        ':genie:',
        ':woman:',
        'genio',
        'lámpara'
    ],
    '🧞': [
        'Persona Genie',
        ':person_genie:',
        ':genie:',
        ':person:',
        'genio',
        'lámpara'
    ],
    '🕵{{skin_tone}}‍♂️': [
        'Detective hombre',
        ':man_detective:',
        ':detective:',
        'Ojo privado',
        'Sleuth',
        'Espía',
        'Man Sleuth',
        'Sueño o espía',
        '007',
        'Inspector',
        ':man:',
        'agente',
        'detective',
        'hombre',
        'investigador'
    ],
    '🕵{{skin_tone}}‍♀️': [
        'Detective de mujeres',
        ':woman_detective:',
        ':detective:',
        'Ojo privado',
        'Sleuth',
        'Espía',
        'Sueño femenino',
        'Sueño o espía',
        '007',
        'Inspector',
        ':woman:',
        'agente',
        'detective',
        'investigadora',
        'mujer'
    ],
    '🕵{{skin_tone}}': [
        'Detectividad de la persona',
        ':person_detective:',
        ':detective:',
        'Ojo privado',
        'Sleuth',
        'Espía',
        'Sueño de la persona',
        'Sueño o espía',
        '007',
        'Inspector',
        ':person:',
        'cara',
        'detective'
    ],
    '💂{{skin_tone}}‍♂️': [
        'Hombre: Guardia',
        ':man_guard:',
        ':guard:',
        'Guardián británico',
        'Guardia de Pies',
        ':man:',
        'guardia',
        'hombre',
        'vigilante'
    ],
    '💂{{skin_tone}}‍♀️': [
        'Mujer: Guardia',
        ':woman_guard:',
        ':guard:',
        'Guardián británico',
        'Guardia de Pies',
        ':woman:',
        'guardia',
        'mujer',
        'vigilante'
    ],
    '💂{{skin_tone}}': [
        'Persona: Guardia',
        ':person_guard:',
        ':guard:',
        'Guardián británico',
        'Guardia de Pies',
        ':person:',
        'guardia',
        'guardia real británica'
    ],
    '👮{{skin_tone}}‍♂️': [
        'Oficial de policía',
        ':man_police_officer:',
        ':police_officer:',
        'Cola',
        'Policía',
        ':man:',
        'agente',
        'agente de policía hombre',
        'hombre',
        'poli'
    ],
    '👮{{skin_tone}}‍♀️': [
        'Policía de Mujer',
        ':woman_police_officer:',
        ':police_officer:',
        'Cola',
        'Policía',
        ':woman:',
        'agente',
        'agente de policía mujer',
        'mujer',
        'poli'
    ],
    '👮{{skin_tone}}': [
        'Oficial de policía',
        ':person_police_officer:',
        ':police_officer:',
        'Cola',
        'Policía',
        ':person:',
        'agente',
        'agente de policía',
        'personas'
    ],
    '👨{{skin_tone}}‍🚒': [
        'Luchador bombero',
        ':man_firefighter:',
        ':firefighter:',
        ':man:',
        'apagafuegos',
        'bombero',
        'bombero hombre',
        'camión',
        'manguera'
    ],
    '👩{{skin_tone}}‍🚒': [
        'Bomberos de mujeres',
        ':woman_firefighter:',
        ':firefighter:',
        ':woman:',
        'apagafuegos',
        'bombera',
        'bombera mujera',
        'camión',
        'manguera'
    ],
    '🧑{{skin_tone}}‍🚒': [
        'Bombero de la persona',
        ':person_firefighter:',
        ':firefighter:',
        ':person:',
        'bombero',
        'camión',
        'manguera'
    ],
    '👨{{skin_tone}}‍✈️': [
        'Pilote de hombre',
        ':man_pilot:',
        ':pilot:',
        ':man:',
        'avión',
        'capitán',
        'hombre',
        'piloto',
        'vuelo'
    ],
    '👩{{skin_tone}}‍✈️': [
        'Pilote femenino',
        ':woman_pilot:',
        ':pilot:',
        ':woman:',
        'avión',
        'capitana',
        'mujer',
        'piloto',
        'vuelo'
    ],
    '🧑{{skin_tone}}‍✈️': [
        'Pilote de la persona',
        ':person_pilot:',
        ':pilot:',
        ':person:',
        'avión',
        'capitán',
        'piloto',
        'vuelo'
    ],
    '👨{{skin_tone}}‍💻': [
        'Tecólogo hombre',
        ':man_technologist:',
        ':technologist:',
        ':man:',
        'desarrollador',
        'hombre',
        'informático',
        'profesional de la tecnología hombre',
        'programador',
        'tecnólogo'
    ],
    '👩{{skin_tone}}‍💻': [
        'Tecólogo femenino',
        ':woman_technologist:',
        ':technologist:',
        ':woman:',
        'desarrolladora',
        'informática',
        'mujer',
        'profesional de la tecnología mujer',
        'programadora',
        'tecnóloga'
    ],
    '🧑{{skin_tone}}‍💻': [
        'Tecnólogo de la persona',
        ':person_technologist:',
        ':technologist:',
        ':person:',
        'desarrollador',
        'informático',
        'profesional de la tecnología',
        'programador',
        'software',
        'tecnólogo'
    ],
    '👨{{skin_tone}}‍🎤': [
        'Cantante de hombre',
        ':man_singer:',
        ':singer:',
        'Bowie',
        'Aladdin Sane',
        ':man:',
        'artista',
        'cantante hombre',
        'estrella',
        'hombre',
        'rock'
    ],
    '👩{{skin_tone}}‍🎤': [
        'Cantante femenina',
        ':woman_singer:',
        ':singer:',
        ':woman:',
        'artista',
        'cantante mujer',
        'estrella',
        'mujer',
        'rock'
    ],
    '🧑{{skin_tone}}‍🎤': [
        'Cantante de la persona',
        ':person_singer:',
        ':singer:',
        ':person:',
        'artista',
        'cantante',
        'estrella',
        'rock'
    ],
    '👨{{skin_tone}}‍🎨': [
        'Artista Hombre',
        ':man_artist:',
        ':artist:',
        ':man:',
        'hombre',
        'paleta',
        'pintor',
        'pinturas'
    ],
    '👩{{skin_tone}}‍🎨': [
        'Artista femenino',
        ':woman_artist:',
        ':artist:',
        ':woman:',
        'artista mujer',
        'mujer',
        'paleta',
        'pintora',
        'pinturas'
    ],
    '🧑{{skin_tone}}‍🎨': [
        'Artista de la persona',
        ':person_artist:',
        ':artist:',
        ':person:',
        'artista',
        'paleta',
        'pintor',
        'pinturas'
    ],
    '👷{{skin_tone}}‍♂️': [
        'Trabajador Construcción Hombre',
        ':man_contruction_worker:',
        ':contruction_worker:',
        ':man:',
        'albañil',
        'construcción',
        'hombre',
        'obrero',
        'profesional de la construcción hombre',
        'trabajador'
    ],
    '👷{{skin_tone}}‍♀️': [
        'Trabajador de Construcción Mujer',
        ':woman_contruction_worker:',
        ':contruction_worker:',
        ':woman:',
        'albañila',
        'construcción',
        'mujer',
        'obrera',
        'profesional de la construcción mujer',
        'trabajadora'
    ],
    '👷{{skin_tone}}': [
        'Trabajador de Construcción de Persona',
        ':person_contruction_worker:',
        ':contruction_worker:',
        ':person:',
        'casco',
        'construcción',
        'obrero',
        'profesional de la construcción',
        'trabajador'
    ],
    '👨{{skin_tone}}‍🚀': [
        'Astronauta hombre',
        ':man_astronaut:',
        ':astronaut:',
        'Cosmonauta de hombre',
        ':man:',
        'astronauta',
        'cohete',
        'espacio',
        'hombre'
    ],
    '👩{{skin_tone}}‍🚀': [
        'Astronauta femenina',
        ':woman_astronaut:',
        ':astronaut:',
        'Cosmonauta femenina',
        ':woman:',
        'astronauta',
        'cohete',
        'espacio',
        'mujer'
    ],
    '🧑{{skin_tone}}‍🚀': [
        'Astronauta de la persona',
        ':person_astronaut:',
        ':astronaut:',
        'Cosmonauta Persona',
        ':person:',
        'astronauta',
        'cohete',
        'espacio'
    ],
    '👨{{skin_tone}}‍🔬': [
        'Científico hombre',
        ':man_scientist:',
        ':scientist:',
        ':man:',
        'biólogo',
        'científico',
        'físico',
        'hombre',
        'profesional de la ciencia hombre',
        'químico'
    ],
    '👩{{skin_tone}}‍🔬': [
        'Científico femenino',
        ':woman_scientist:',
        ':scientist:',
        ':woman:',
        'bióloga',
        'científica',
        'física',
        'mujer',
        'profesional de la ciencia mujer',
        'química'
    ],
    '🧑{{skin_tone}}‍🔬': [
        'Científico de la persona',
        ':person_scientist:',
        ':scientist:',
        ':person:',
        'biólogo',
        'científico',
        'físico',
        'investigador',
        'profesional de la ciencia',
        'químico'
    ],
    '👨{{skin_tone}}‍💼': [
        'Trabajador de Oficina',
        ':man_office_worker:',
        ':office_worker:',
        'CEO',
        'Empresario',
        ':man:',
        'director',
        'ejecutivo',
        'empresa',
        'hombre',
        'oficina',
        'oficinista'
    ],
    '👩{{skin_tone}}‍💼': [
        'Oficina de Trabajadores',
        ':woman_office_worker:',
        ':office_worker:',
        'Empresaria',
        'CEO',
        ':woman:',
        'directora',
        'ejecutiva',
        'empresa',
        'mujer',
        'oficina',
        'oficinista'
    ],
    '🧑{{skin_tone}}‍💼': [
        'Oficina de Trabajador',
        ':person_office_worker:',
        ':office_worker:',
        'Negocio',
        'CEO',
        ':person:',
        'arquitecto',
        'director',
        'ejecutivo',
        'empresa',
        'oficinista'
    ],
    '👨{{skin_tone}}‍🏭': [
        'Trabajador de la Fábrica del Hombre',
        ':man_factory_worker:',
        ':factory_worker:',
        ':man:',
        'fábrica',
        'montaje',
        'obrero',
        'operario',
        'profesional industrial hombre',
        'trabajador'
    ],
    '👩{{skin_tone}}‍🏭': [
        'Trabajador Fábrica de Mujeres',
        ':woman_factory_worker:',
        ':factory_worker:',
        ':woman:',
        'fábrica',
        'montaje',
        'obrera',
        'operaria',
        'profesional industrial mujer',
        'trabajadora'
    ],
    '🧑{{skin_tone}}‍🏭': [
        'Trabajador de Fábrica de Personas',
        ':person_factory_worker:',
        ':factory_worker:',
        ':person:',
        'fábrica',
        'montaje',
        'obrero',
        'operario',
        'profesional industrial',
        'trabajador'
    ],
    '👨{{skin_tone}}‍🔧': [
        'Mecánica',
        ':man_mechanic:',
        ':mechanic:',
        ':man:',
        'electricista',
        'fontanero',
        'hombre',
        'mecánico',
        'operario',
        'profesional de la mecánica hombre'
    ],
    '👩{{skin_tone}}‍🔧': [
        'Mecánica femenina',
        ':woman_mechanic:',
        ':mechanic:',
        ':woman:',
        'electricista',
        'fontanera',
        'mecánica',
        'mujer',
        'operaria',
        'profesional de la mecánica mujer'
    ],
    '🧑{{skin_tone}}‍🔧': [
        'Mecánica de la persona',
        ':person_mechanic:',
        ':mechanic:',
        ':person:',
        'electricista',
        'fontanero',
        'mecánico',
        'operario',
        'profesional de la mecánica',
        'técnico'
    ],
    '👨{{skin_tone}}‍🍳': [
        'Cocina de hombre',
        ':man_cook:',
        ':cook:',
        'Chef Hombre',
        'Chef masculino',
        ':man:',
        'chef',
        'cocinero',
        'hombre',
        'pinche'
    ],
    '👩{{skin_tone}}‍🍳': [
        'Cocina femenina',
        ':woman_cook:',
        ':cook:',
        'Chef femenino',
        ':woman:',
        'chef',
        'cocinera',
        'mujer',
        'pinche'
    ],
    '🧑{{skin_tone}}‍🍳': [
        'Cocina de la persona',
        ':person_cook:',
        ':cook:',
        'Chef de Persona',
        ':person:',
        'chef',
        'cocinero',
        'cocinillas',
        'guisandero',
        'pinche'
    ],
    '👨{{skin_tone}}‍🌾': [
        'Granjero',
        ':man_farmer:',
        ':farmer:',
        ':man:',
        'agricultor',
        'campo',
        'hombre',
        'labrador',
        'profesional de la agricultura hombre'
    ],
    '👩{{skin_tone}}‍🌾': [
        'Mujer agricultora',
        ':woman_farmer:',
        ':farmer:',
        ':woman:',
        'agricultora',
        'campo',
        'granjera',
        'labradora',
        'mujer',
        'profesional de la agricultura mujer'
    ],
    '🧑{{skin_tone}}‍🌾': [
        'Granjero de personas',
        ':person_farmer:',
        ':farmer:',
        ':person:',
        'agricultor',
        'cultivador',
        'granjero',
        'jardinero',
        'labrador',
        'profesional de la agricultura'
    ],
    '👨{{skin_tone}}‍⚖️': [
        'Fiscal hombre',
        ':man_judge:',
        ':judge:',
        ':man:',
        'hombre',
        'juez',
        'justicia',
        'magistrado'
    ],
    '👩{{skin_tone}}‍⚖️': [
        'Fiscal mujer',
        ':woman_judge:',
        ':judge:',
        ':woman:',
        'jueza',
        'justicia',
        'magistrada',
        'mujer'
    ],
    '🧑{{skin_tone}}‍⚖️': [
        'Fiscal',
        ':person_judge:',
        ':judge:',
        ':person:',
        'juez',
        'juicio',
        'magistrado'
    ],
    '👨{{skin_tone}}‍🏫': [
        'Docente hombre',
        ':man_teacher:',
        ':teacher:',
        ':man:',
        'educador',
        'hombre',
        'instructor',
        'maestro',
        'profesor'
    ],
    '👩{{skin_tone}}‍🏫': [
        'Docente mujer',
        ':woman_teacher:',
        ':teacher:',
        ':woman:',
        'educadora',
        'instructora',
        'maestra',
        'mujer',
        'profesora'
    ],
    '🧑{{skin_tone}}‍🏫': [
        'Docente',
        ':person_teacher:',
        ':teacher:',
        ':person:',
        'educador',
        'enseñanza',
        'instructor',
        'maestro',
        'profesor'
    ],
    '👨{{skin_tone}}‍🎓': [
        'Estudiante hombre',
        ':man_student:',
        ':student:',
        ':man:',
        'estudiante',
        'graduado',
        'hombre',
        'licenciado',
        'universitario'
    ],
    '👩{{skin_tone}}‍🎓': [
        'Estudiante',
        ':woman_student:',
        ':student:',
        ':woman:',
        'graduada',
        'licenciada',
        'mujer',
        'universitaria'
    ],
    '🧑{{skin_tone}}‍🎓': [
        'Estudiante de la persona',
        ':person_student:',
        ':student:',
        ':person:',
        'estudiante',
        'graduado',
        'licenciado',
        'universitario'
    ],
    '👨{{skin_tone}}‍⚕️': [
        'Trabajador de Salud del Hombre',
        ':man_health_worker:',
        ':health_worker:',
        'Médico masculino',
        'Vivienda masculina',
        ':man:',
        'doctor',
        'enfermero',
        'médico',
        'profesional sanitario hombre',
        'sanitario',
        'terapeuta hombre'
    ],
    '👩{{skin_tone}}‍⚕️': [
        'Trabajador de la Salud',
        ':woman_health_worker:',
        ':health_worker:',
        'Doctor femenino',
        'Enfermedad femenina',
        ':woman:',
        'doctora',
        'enfermera',
        'médica',
        'profesional sanitario mujer',
        'sanitaria',
        'terapeuta mujer'
    ],
    '🧑{{skin_tone}}‍⚕️': [
        'Profesional sanitario',
        ':person_health_worker:',
        ':health_worker:',
        'Person Doctor',
        'Person Nurse',
        ':person:',
        'doctor',
        'enfermero',
        'médico',
        'salud',
        'terapeuta'
    ],
    '🤷{{skin_tone}}‍♂️': [
        'Camarón de hombre',
        ':man_shrugging:',
        ':shrugging:',
        'hombre idk',
        'dunno',
        ':man:',
        'duda',
        'encogerse',
        'hombre encogido de hombros',
        'hombros',
        'indiferencia'
    ],
    '🤷{{skin_tone}}‍♀️': [
        'Camarón de mujeres',
        ':woman_shrugging:',
        ':shrugging:',
        'mujer idk',
        'dunno',
        ':woman:',
        'duda',
        'encogerse',
        'hombros',
        'indiferencia',
        'mujer encogida de hombros'
    ],
    '🤷{{skin_tone}}': [
        'Camarón de la persona',
        ':person_shrugging:',
        ':shrugging:',
        'idk persona',
        'dunno',
        ':person:',
        'duda',
        'encogerse',
        'hombros',
        'indiferencia',
        'persona encogida de hombros'
    ],
    '🤦{{skin_tone}}‍♂️': [
        'Hombre Facepalming',
        ':man_facepalming:',
        ':facepalming:',
        ':man:',
        'facepalm',
        'frente',
        'hombre con la mano en la frente',
        'incredulidad',
        'mano'
    ],
    '🤦{{skin_tone}}‍♀️': [
        'Facepalming femenino',
        ':woman_facepalming:',
        ':facepalming:',
        ':woman:',
        'facepalm',
        'frente',
        'incredulidad',
        'mano',
        'mujer con la mano en la frente'
    ],
    '🤦{{skin_tone}}': [
        'Persona Facepalming',
        ':person_facepalming:',
        ':facepalming:',
        ':person:',
        'facepalm',
        'frente',
        'incredulidad',
        'mano',
        'persona con la mano en la frente'
    ],
    '🙇{{skin_tone}}‍♂️': [
        'Hombre haciendo una reverencia',
        ':man_bowing:',
        ':bowing:',
        ':man:',
        'disculpa',
        'gesto',
        'perdón',
        'reverencia'
    ],
    '🙇{{skin_tone}}‍♀️': [
        'Mujer haciendo una reverencia',
        ':woman_bowing:',
        ':bowing:',
        ':woman:',
        'disculpa',
        'gesto',
        'perdón',
        'reverencia'
    ],
    '🙇{{skin_tone}}': [
        'Persona',
        ':person_bowing:',
        ':bowing:',
        ':person:',
        'disculpa',
        'gesto',
        'perdón',
        'persona haciendo una reverencia',
        'reverencia'
    ],
    '🧏{{skin_tone}}‍♂️': [
        'Hombre sordo',
        ':deaf_man:',
        ':deaf:',
        ':man:',
        'hombre',
        'sordera',
        'sordo'
    ],
    '🧏{{skin_tone}}‍♀️': [
        'Mujer sorda',
        ':deaf_woman:',
        ':deaf:',
        ':woman:',
        'mujer',
        'sorda',
        'sordera'
    ],
    '🧏{{skin_tone}}': [
        'Persona sorda',
        ':deaf_person:',
        ':deaf:',
        ':person:',
        'accesibilidad',
        'escuchar',
        'oído',
        'oír',
        'sordera'
    ],
    '🙋{{skin_tone}}‍♂️': [
        'Hombre con la mano levantada',
        ':man_raising_hand:',
        'Happy Man Raising One Hand',
        ':raising_hand:',
        ':man:',
        'gesto',
        'hombre',
        'levantar',
        'mano'
    ],
    '🙋{{skin_tone}}‍♀️': [
        'Mano Mejoradora',
        ':woman_raising_hand:',
        'Felices mujeres que levantan una mano',
        ':raising_hand:',
        ':woman:',
        'gesto',
        'levantar',
        'mano',
        'mujer',
        'mujer con la mano levantada'
    ],
    '🙋{{skin_tone}}': [
        'Mano en aumento de la persona',
        ':person_raising_hand:',
        'Feliz Persona que levanta una mano',
        ':raising_hand:',
        ':person:',
        'feliz',
        'gesto',
        'levantar',
        'mano',
        'persona con la mano levantada'
    ],
    '💁{{skin_tone}}‍♂️': [
        'Mano Tipping Hombre',
        ':man_tipping_hand:',
        'Information Desk Man',
        ':tipping_hand:',
        ':man:',
        'empleado de mostrador de información',
        'hombre',
        'información',
        'mano',
        'mostrador'
    ],
    '💁{{skin_tone}}‍♀️': [
        'Mano Tipping Mujeres',
        ':woman_tipping_hand:',
        'Escritorio de Información Mujeres',
        ':tipping_hand:',
        ':woman:',
        'empleada de mostrador de información',
        'información',
        'mano',
        'mostrador',
        'mujer'
    ],
    '💁{{skin_tone}}': [
        'Mano de Tipping Persona',
        ':person_tipping_hand:',
        'Persona del Escritorio de Información',
        ':tipping_hand:',
        ':person:',
        'información',
        'mano',
        'mostrador',
        'persona',
        'persona de mostrador de información'
    ],
    '🙆{{skin_tone}}‍♂️': [
        'Hombre haciendo el gesto de "de acuerdo"',
        ':man_gesturing_ok:',
        ':gesturing_ok:',
        ':man:',
        'gesto',
        'mano',
        'OK',
        'vale'
    ],
    '🙆{{skin_tone}}‍♀️': [
        'Gestos de mujeres bien',
        ':woman_gesturing_ok:',
        ':gesturing_ok:',
        ':woman:',
        'gesto',
        'mano',
        'mujer haciendo el gesto de "de acuerdo"',
        'OK',
        'vale'
    ],
    '🙆{{skin_tone}}': [
        'Gesto de persona bien',
        ':person_gesturing_ok:',
        ':gesturing_ok:',
        ':person:',
        'gesto',
        'mano',
        'OK',
        'persona haciendo el gesto de "de acuerdo"',
        'vale'
    ],
    '🙅{{skin_tone}}‍♂️': [
        'Gestos de Hombre No',
        ':man_gesturing_no:',
        ':gesturing_no:',
        ':man:',
        'gesto',
        'hombre',
        'hombre haciendo el gesto de "no"',
        'mano',
        'prohibido'
    ],
    '🙅{{skin_tone}}‍♀️': [
        'Gestos de mujeres No',
        ':woman_gesturing_no:',
        ':gesturing_no:',
        ':woman:',
        'gesto',
        'mano',
        'mujer',
        'mujer haciendo el gesto de "no"',
        'prohibido'
    ],
    '🙅{{skin_tone}}': [
        'Persona Gestando No',
        ':person_gesturing_no:',
        ':gesturing_no:',
        ':person:',
        'gesto',
        'mano',
        'no',
        'persona haciendo el gesto de "no"',
        'prohibido'
    ],
    '🙎{{skin_tone}}‍♂️': [
        'Puertas de hombre',
        ':man_pouting:',
        ':pouting:',
        ':man:',
        'gesto',
        'hombre',
        'hombre haciendo pucheros',
        'pucheros'
    ],
    '🙎{{skin_tone}}‍♀️': [
        'Mujer haciendo pucheros',
        ':woman_pouting:',
        ':pouting:',
        ':woman:',
        'gesto',
        'mujer',
        'pucheros'
    ],
    '🙎{{skin_tone}}': [
        'Pouting de la persona',
        ':person_pouting:',
        ':pouting:',
        ':person:',
        'gesto',
        'persona',
        'persona haciendo pucheros',
        'pucheros'
    ],
    '🙍{{skin_tone}}‍♂️': [
        'Hombre frunciendo el ceño',
        ':man_frowining:',
        ':frowining:',
        ':man:',
        'ceño',
        'fruncido',
        'gesto',
        'hombre'
    ],
    '🙍{{skin_tone}}‍♀️': [
        'Frowning femenino',
        ':woman_frowining:',
        ':frowining:',
        ':woman:',
        'ceño',
        'fruncido',
        'gesto',
        'mujer',
        'mujer frunciendo el ceño'
    ],
    '🙍{{skin_tone}}': [
        'Congelación de la persona',
        ':person_frowining:',
        ':frowining:',
        ':person:',
        'ceño',
        'fruncido',
        'gesto',
        'persona',
        'persona frunciendo el ceño'
    ],
    '🧟‍♂️': [
        'Zombi hombre',
        ':man_zombie:',
        ':zombie:',
        ':man:',
        'caminante',
        'muerto viviente',
        'no muerto'
    ],
    '🧟‍♀️': [
        'Zombi mujer',
        ':woman_zombie:',
        ':zombie:',
        ':woman:',
        'caminante',
        'muerta viviente',
        'no muerta'
    ],
    '🧟': [
        'Persona Zombie',
        ':person_zombie:',
        ':zombie:',
        ':person:',
        'muerto viviente',
        'no muerto',
        'zombi'
    ],
    '🚶{{skin_tone}}‍♂️': [
        'Caminata de hombres',
        ':man_walking:',
        ':walking:',
        ':man:',
        'andar',
        'caminata',
        'hombre',
        'hombre caminando',
        'marcha'
    ],
    '🚶{{skin_tone}}‍♀️': [
        'Caminata femenina',
        ':woman_walking:',
        ':walking:',
        ':woman:',
        'andar',
        'caminata',
        'marcha',
        'mujer',
        'mujer caminando'
    ],
    '🚶{{skin_tone}}': [
        'Persona caminando',
        ':person_walking:',
        ':walking:',
        ':person:',
        'andar',
        'caminando',
        'caminar'
    ],
    '🚶{{skin_tone}}‍♂️‍➡️': [
        'Hombre caminando: hacia la derecha',
        ':man_walking_facing_right:',
        ':walking:',
        ':man:',
        'andar',
        'caminata',
        'derecha',
        'hacia',
        'hombre',
        'hombre caminando',
        'la',
        'marcha'
    ],
    '🚶{{skin_tone}}‍♀️‍➡️': [
        'Mujer caminando: hacia la derecha',
        ':woman_walking_facing_right:',
        ':walking:',
        ':woman',
        'andar',
        'caminata',
        'derecha',
        'hacia',
        'la',
        'marcha',
        'mujer',
        'mujer caminando'
    ],
    '🚶{{skin_tone}}‍➡️': [
        'Persona caminando: hacia la derecha',
        ':person_walking_facing_right:',
        ':walking:',
        ':person:',
        'andar',
        'caminando',
        'caminar',
        'derecha',
        'hacia',
        'la',
        'persona caminando'
    ],
    '🧍{{skin_tone}}‍♂️': [
        'Hombre de pie',
        ':man_standing:',
        ':standing:',
        ':man:',
        'de pie',
        'hombre',
        'levantado',
        'levantarse'
    ],
    '🧍{{skin_tone}}‍♀️': [
        'Hombre de pie',
        ':woman_standing:',
        ':standing:',
        ':woman:',
        'de pie',
        'levantada',
        'levantarse',
        'mujer',
        'mujer de pie'
    ],
    '🧍{{skin_tone}}': [
        'Persona en pie',
        ':person_standing:',
        ':standing:',
        ':person:',
        'de pie',
        'levantada',
        'levantado',
        'levantarse',
        'persona de pie'
    ],
    '🧎{{skin_tone}}‍♂️': [
        'Rarrodillado',
        ':man_kneeling:',
        ':kneeling:',
        ':man:',
        'arrodillado',
        'arrodillarse',
        'de rodillas',
        'hombre',
        'hombre de rodillas'
    ],
    '🧎{{skin_tone}}‍♀️': [
        'Rarrodillado femenino',
        ':woman_kneeling:',
        ':kneeling:',
        ':woman:',
        'arrodillada',
        'arrodillarse',
        'de rodillas',
        'mujer',
        'mujer de rodillas'
    ],
    '🧎{{skin_tone}}': [
        'Cortadura de persona',
        ':person_kneeling:',
        ':kneeling:',
        ':person:',
        'arrodillada',
        'arrodillado',
        'arrodillarse',
        'de rodillas',
        'persona de rodillas'
    ],
    '🧎{{skin_tone}}‍♂️‍➡️': [
        'Hombre de rodillas: hacia la derecha',
        ':man_kneeling_facing_right:',
        ':kneeling:',
        ':man:',
        'arrodillado',
        'arrodillarse',
        'de rodillas',
        'derecha',
        'hacia',
        'hombre',
        'hombre de rodillas',
        'la'
    ],
    '🧎{{skin_tone}}‍♀️‍➡️': [
        'Mujer de rodillas: hacia la derecha',
        ':woman_kneeling_facing_right:',
        ':kneeling:',
        ':woman:',
        'arrodillada',
        'arrodillarse',
        'de rodillas',
        'derecha',
        'hacia',
        'la',
        'mujer',
        'mujer de rodillas'
    ],
    '🧎{{skin_tone}}‍➡️': [
        'Persona de rodillas: hacia la derecha',
        ':person_kneeling_facing_right:',
        ':kneeling:',
        ':person:',
        'arrodillada',
        'arrodillado',
        'arrodillarse',
        'de rodillas',
        'derecha',
        'hacia',
        'la',
        'persona de rodillas'
    ],
    '👨{{skin_tone}}‍🦯': [
        'Hombre con bastón blanco',
        ':man_with_white_cane:',
        ':white_cane:',
        ':man:',
        'accesibilidad',
        'bastón',
        'ciego',
        'hombre',
        'hombre con bastón',
        'invidente'
    ],
    '👩{{skin_tone}}‍🦯': [
        'Mujer con bastón blanco',
        ':woman_with_white_cane:',
        ':white_cane:',
        ':woman:',
        'accesibilidad',
        'bastón',
        'ciega',
        'invidente',
        'mujer',
        'mujer con bastón'
    ],
    '🧑{{skin_tone}}‍🦯': [
        'Persona con bastón blanco',
        ':person_with_white_cane:',
        ':white_cane:',
        ':person:',
        'accesibilidad',
        'ciego',
        'invidente',
        'persona con bastón'
    ],
    '👨{{skin_tone}}‍🦯‍➡️': [
        'Hombre con bastón: hacia la derecha',
        ':man_with_white_cane_facing_right:',
        ':white_cane:',
        ':man:',
        'accesibilidad',
        'bastón',
        'ciego',
        'derecha',
        'hacia',
        'hombre',
        'hombre con bastón',
        'invidente',
        'la'
    ],
    '👩{{skin_tone}}‍🦯‍➡️': [
        'Mujer con bastón: hacia la derecha',
        ':woman_with_white_cane_facing_right:',
        ':white_cane:',
        ':woman:',
        'accesibilidad',
        'bastón',
        'ciega',
        'derecha',
        'hacia',
        'invidente',
        'la',
        'mujer',
        'mujer con bastón'
    ],
    '🧑{{skin_tone}}‍🦯‍➡️': [
        'Persona con bastón: hacia la derecha',
        ':person_with_white_cane_facing_right:',
        ':white_cane:',
        ':person:',
        'accesibilidad',
        'ciego',
        'derecha',
        'hacia',
        'invidente',
        'la',
        'persona con bastón'
    ],
    '👨{{skin_tone}}‍🦼': [
        'Silla de ruedas motorizada',
        ':man_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':man:',
        'accesibilidad',
        'hombre',
        'hombre en silla de ruedas eléctrica',
        'silla de ruedas'
    ],
    '👩{{skin_tone}}‍🦼': [
        'Mujer en Silla de Rueda Motorizada',
        ':woman_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':woman:',
        'accesibilidad',
        'mujer',
        'mujer en silla de ruedas eléctrica',
        'silla de ruedas'
    ],
    '🧑{{skin_tone}}‍🦼': [
        'Persona en silla de rueda motorizada',
        ':person_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':person:',
        'accesibilidad',
        'persona en silla de ruedas eléctrica',
        'silla de ruedas'
    ],
    '👨{{skin_tone}}‍🦼‍➡️': [
        'Hombre en silla de ruedas eléctrica: hacia la derecha',
        ':man_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':man:',
        'accesibilidad',
        'derecha',
        'hacia',
        'hombre',
        'hombre en silla de ruedas eléctrica',
        'la',
        'silla de ruedas'
    ],
    '👩{{skin_tone}}‍🦼‍➡️': [
        'Mujer en silla de ruedas eléctrica: hacia la derecha',
        ':woman_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':woman:',
        'accesibilidad',
        'derecha',
        'hacia',
        'la',
        'mujer',
        'mujer en silla de ruedas eléctrica',
        'silla de ruedas'
    ],
    '🧑{{skin_tone}}‍🦼‍➡️': [
        'Persona en silla de ruedas eléctrica: hacia la derecha',
        ':person_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':person:',
        'accesibilidad',
        'derecha',
        'hacia',
        'la',
        'persona en silla de ruedas eléctrica',
        'silla de ruedas'
    ],
    '👨{{skin_tone}}‍🦽': [
        'Hombre en silla de rueda manual',
        ':man_manual_wheelchair:',
        ':manual_wheelchair:',
        ':man:',
        'accesibilidad',
        'hombre',
        'hombre en silla de ruedas manual',
        'silla de ruedas'
    ],
    '👩{{skin_tone}}‍🦽': [
        'Mujer en silla de rueda manual',
        ':woman_manual_wheelchair:',
        ':manual_wheelchair:',
        ':woman:',
        'accesibilidad',
        'mujer',
        'mujer en silla de ruedas manual',
        'silla de ruedas'
    ],
    '🧑{{skin_tone}}‍🦽': [
        'Persona en silla de rueda manual',
        ':person_manual_wheelchair:',
        ':manual_wheelchair:',
        ':person:',
        'accesibilidad',
        'persona en silla de ruedas manual',
        'silla de ruedas'
    ],
    '👨{{skin_tone}}‍🦽‍➡️': [
        'Hombre en silla de ruedas manual: hacia la derecha',
        ':man_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':man:',
        'accesibilidad',
        'derecha',
        'hacia',
        'hombre',
        'hombre en silla de ruedas manual',
        'la',
        'silla de ruedas'
    ],
    '👩{{skin_tone}}‍🦽‍➡️': [
        'Mujer en silla de ruedas manual: hacia la derecha',
        ':woman_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':woman:',
        'accesibilidad',
        'derecha',
        'hacia',
        'la',
        'mujer',
        'mujer en silla de ruedas manual',
        'silla de ruedas'
    ],
    '🧑{{skin_tone}}‍🦽‍➡️': [
        'Persona en silla de ruedas manual: hacia la derecha',
        ':person_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':person:',
        'accesibilidad',
        'derecha',
        'hacia',
        'la',
        'persona en silla de ruedas manual',
        'silla de ruedas'
    ],
    '👯{{skin_tone}}‍♂️': [
        'Hombres con Olas Bunny',
        ':men_with_bunny_hears:',
        ':bunny_ears:',
        ':man:',
        'bailar',
        'fiesta',
        'hombre',
        'hombres con orejas de conejo',
        'orejas de conejo'
    ],
    '👯{{skin_tone}}‍♀️': [
        'Mujeres con Olas Bunny',
        ':women_with_bunny_hears:',
        ':bunny_ears:',
        ':woman:',
        'bailar',
        'fiesta',
        'mujer',
        'mujeres con orejas de conejo',
        'orejas de conejo'
    ],
    '👯{{skin_tone}}': [
        'Personas con Olas de Bunny',
        ':people_with_bunny_hears:',
        ':bunny_ears:',
        ':person:',
        'bailar',
        'fiesta',
        'orejas de conejo',
        'personas',
        'personas con orejas de conejo'
    ],
    '🕴{{skin_tone}}': [
        'Persona con traje de Levitating',
        ':person_in_suit_levitating:',
        'Hombre flotante',
        'Niño Ruda',
        'Walt Jabsco',
        'Hombre en Traje de Negocio Levitando',
        ':person:',
        'levitar',
        'negocios',
        'persona',
        'persona trajeada levitando',
        'traje'
    ],
    '🧖{{skin_tone}}‍♂️': [
        'Hombre en sala de vapor',
        ':man_in_steamy_room:',
        ':steamy_room:',
        'Hombre en Sauna',
        ':man:',
        'hombre en una sauna',
        'sauna',
        'vapor'
    ],
    '🧖{{skin_tone}}‍♀️': [
        'Mujer en sala de vapor',
        ':woman_in_steamy_room:',
        ':steamy_room:',
        'Mujer en Sauna',
        ':woman:',
        'mujer en una sauna',
        'sauna',
        'vapor'
    ],
    '🧖{{skin_tone}}': [
        'Persona en sala de vapor',
        ':person_in_steamy_room:',
        ':steamy_room:',
        'Persona en Sauna',
        ':person:',
        'persona en una sauna',
        'sauna',
        'vapor'
    ],
    '👫{{skin_tone}}': [
        'Mujeres y Hombres sosteniendo manos',
        ':woman_and_man_holding_hands:',
        ':holding_hands:',
        'Pareja Heterosexual',
        'Pareja Straight',
        'Manos sostenidas para hombre y mujer',
        ':woman:',
        'hombre',
        'hombre y mujer de la mano',
        'mujer',
        'mujer y hombre de la mano',
        'novios',
        'pareja'
    ],
    '👬{{skin_tone}}': [
        'Manos sostenidas',
        ':holding_hands:',
        ':men_holding_hands:',
        'Pareja Gay',
        'Dos manos sostenidas',
        ':man:',
        'gays',
        'hombres',
        'hombres de la mano',
        'novios',
        'pareja'
    ],
    '👭{{skin_tone}}': [
        'Mujeres que sostienen manos',
        ':holding_hands:',
        ':women_holding_hands:',
        'Pareja Lesbiana',
        'Dos mujeres sosteniendo las manos',
        ':woman:',
        'lesbianas',
        'mujeres',
        'mujeres de la mano',
        'novias',
        'pareja'
    ],
    '🧑{{skin_tone}}‍🤝‍🧑{{skin_tone}}': [
        'Gente sosteniendo manos',
        ':holding_hands:',
        ':people_holding_hands:',
        'Dos personas sosteniendo las manos',
        'Pareja Inclusiva de género',
        'Pareja neutral de género',
        'Género no conforming pareja',
        ':person:',
        'dos personas de la mano',
        'mano',
        'pareja',
        'persona'
    ],
    '🧑‍🧑‍🧒': [
        'Familia: adulto, adulto, niño',
        ':family_adult_adult_child:',
        'Family: Person, Person, Child',
        'adulto',
        'familia',
        'niño'
    ],
    '👨‍👩‍👦': [
        'Familia con Madre, Padre e Hijo',
        ':family_with_mother_father_and_son:',
        'Familia: Hombre, Mujer, Niño',
        'familia',
        'hombre',
        'mujer',
        'niño'
    ],
    '👨‍👩‍👧': [
        'Familia con Madre, Padre e Hija',
        ':family_with_mother_father_and_daughter:',
        'Familia: Hombre, Mujeres, Girl',
        'familia',
        'hombre',
        'mujer',
        'niña'
    ],
    '👨‍👨‍👦': [
        'Familia con dos Padres e Hijo',
        ':family_with_two_fathers_and_son:',
        'Familia: Hombre, Hombre, Niño',
        ':man:',
        'familia',
        'hombre',
        'niño'
    ],
    '👨‍👨‍👧': [
        'Familia con Dos Padres e Hija',
        ':family_with_two_fathers_and_daughter:',
        'Familia: Hombre, Hombre, Girl',
        ':man:',
        'familia',
        'hombre',
        'niña'
    ],
    '👩‍👩‍👦': [
        'Familia con dos madres e hielo',
        ':family_with_two_mothers_and_son:',
        'Familia: Mujeres, Mujeres, Niños',
        ':woman:',
        'familia',
        'mujer',
        'niño'
    ],
    '👩‍👩‍👧': [
        'Familia con dos madres e hija',
        ':family_with_two_mothers_and_daughter:',
        'Familia: Mujeres, Mujeres, Girl',
        ':woman:',
        'familia',
        'mujer',
        'niña'
    ],
    '🧑‍🧑‍🧒‍🧒': [
        'Familia: adulto, adulto, niño, niño',
        ':family_adult_adult_child_child:',
        'Family: Person, Person, Child, Child',
        'adulto',
        'familia',
        'niño'
    ],
    '👨‍👩‍👧‍👦': [
        'Familia con Madre, Padre, Hijo e Hija',
        ':family_with_mother_father_son_and_daughter:',
        'Familia: Hombre, Mujer, Girl, Niño',
        'familia',
        'hombre',
        'mujer',
        'niña',
        'niño'
    ],
    '👨‍👩‍👦‍👦': [
        'Familia con Madre, Padre y dos Hijos',
        ':family_with_mother_father_and_two_sons:',
        'Familia: Hombre, Mujer, Niño, Niño',
        'familia',
        'hombre',
        'mujer',
        'niño'
    ],
    '👨‍👩‍👧‍👧': [
        'Familia con Madre, Padre y dos Hijas',
        ':family_with_mother_father_and_two_daughters:',
        'Familia: Hombre, Mujer, Girl, Girl',
        'familia',
        'hombre',
        'mujer',
        'niña'
    ],
    '👨‍👨‍👧‍👦': [
        'Familia con Dos Padres, Hijo e Hija',
        ':family_with_two_fathers_son_and_daughter:',
        'Familia: Hombre, Hombre, Girl, Chico',
        ':man:',
        'familia',
        'hombre',
        'niña',
        'niño'
    ],
    '👨‍👨‍👦‍👦': [
        'Familia con dos papas y dos hijos',
        ':family_with_two_fathers_and_two_sons:',
        'Familia: Hombre, Hombre, Niño, Niño',
        ':man:',
        'familia',
        'hombre',
        'niño'
    ],
    '👨‍👨‍👧‍👧': [
        'Familia con dos Padres y dos Hijas',
        ':family_with_two_fathers_and_two_daughters:',
        'Familia: Hombre, Hombre, Girl, Girl',
        ':man:',
        'familia',
        'hombre',
        'niña'
    ],
    '👩‍👩‍👧‍👦': [
        'Familia con dos madres, hijo e hija',
        ':family_with_two_mothers_son_and_daughter:',
        'Familia: Mujeres, Mujeres, Girl, Niño',
        ':woman:',
        'familia',
        'mujer',
        'niña',
        'niño'
    ],
    '👩‍👩‍👦‍👦': [
        'Familia con dos madres y dos hijos',
        ':family_with_two_mothers_and_two_sons:',
        'Familia: Mujeres, Mujeres, Niño, Niño',
        ':woman:',
        'familia',
        'mujer',
        'niño'
    ],
    '👩‍👩‍👧‍👧': [
        'Familia con dos madres y dos hijas',
        ':family_with_two_mothers_and_two_daughters:',
        'Familia: Mujeres, Mujeres, Girl, Girl',
        ':woman:',
        'familia',
        'mujer',
        'niña'
    ],
    '🧑‍🧒': [
        'Familia: adulto, niño',
        ':family_adult_child:',
        'Family: Person, Child',
        'adulto',
        'familia',
        'niño'
    ],
    '👨‍👦': [
        'Familia con Padre e Hijo',
        ':family_with_father_and_son:',
        'Familia: Hombre, Niño',
        ':man:',
        'familia',
        'hombre',
        'niño'
    ],
    '👨‍👧': [
        'Familia con Padre e hija',
        ':family_with_father_and_daughter:',
        'Familia: Hombre, Girl',
        ':man:',
        'familia',
        'hombre',
        'niña'
    ],
    '👩‍👧': [
        'Familia con madre e hija',
        ':family_with_mother_and_daughter:',
        'Familia: Mujeres, Girl',
        ':woman:',
        'familia',
        'mujer',
        'niña'
    ],
    '👨‍👧‍👧': [
        'Familia con Padre y dos Hijas',
        ':family_with_father_and_two_daughters:',
        'Familia: Hombre, Girl, Girl',
        ':man:',
        'familia',
        'hombre',
        'niña'
    ],
    '🧑‍🧒‍🧒': [
        'Familia: adulto, niño, niño',
        ':family_adult_child_child:',
        'Family: Person, Child, Child',
        'adulto',
        'familia',
        'niño'
    ],
    '👨‍👦‍👦': [
        'Familia con padre y dos hijos',
        ':family_with_father_and_two_sons:',
        'Familia: Hombre, Niño, Niño',
        ':man:',
        'familia',
        'hombre',
        'niño'
    ],
    '👨‍👧‍👦': [
        'Familia con Padre, Hijo e Hija',
        ':family_with_father_son_and_daughter:',
        'Familia: Hombre, Girl, Chico',
        ':man:',
        'familia',
        'hombre',
        'niña',
        'niño'
    ],
    '👩‍👦': [
        'Familia con Madre e Hijo',
        ':family_with_mother_and_son:',
        'Familia: Mujer, Niño',
        ':woman:',
        'familia',
        'mujer',
        'niño'
    ],
    '👩‍👦‍👦': [
        'Familia con madre y dos hijos',
        ':family_with_mother_and_two_sons:',
        'Familia: Mujeres, Niños, Niños',
        ':woman:',
        'familia',
        'mujer',
        'niño'
    ],
    '👩‍👧‍👦': [
        'Familia con Madre, Hijo e Hija',
        ':family_with_mother_son_and_daughter:',
        'Familia: Mujeres, Girl, Niño',
        ':woman:',
        'familia',
        'mujer',
        'niña',
        'niño'
    ],
    '👩‍👧‍👧': [
        'Familia con Madre y Dos Hijas',
        ':family_with_mother_and_two_daughters:',
        'Familia: Mujeres, Girl, Girl',
        ':woman:',
        'familia',
        'mujer',
        'niña'
    ],
    '👪': [
        'Familia',
        ':family:',
        'Families',
        'child'
    ],
    '💑{{skin_tone}}': [
        'Parejo con Corazón',
        ':couple_with_heart:',
        'Parejas enamoradas',
        'Pareja Amante',
        'Pareja neutral de género',
        ':person:',
        'amor',
        'pareja',
        'pareja enamorada',
        'personas enamoradas'
    ],
    '👩{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        'Hombre y mujer con corazón',
        ':man_and_woman_with_heart:',
        'Parejas enamoradas',
        'Pareja Amante',
        'Parejo con Corazón',
        'amor',
        'hombre',
        'mujer',
        'pareja',
        'pareja enamorada',
        'personas enamoradas'
    ],
    '👨{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        'Dos hombres con corazón',
        ':two_men_with_heart:',
        'Junto con el Corazón: Hombre, Hombre',
        ':man:',
        'amor',
        'hombre',
        'pareja',
        'pareja enamorada',
        'personas enamoradas'
    ],
    '👩{{skin_tone}}‍❤️‍👩{{skin_tone}}': [
        'Dos mujeres con corazón',
        ':two_women_with_heart:',
        'Parejo con el corazón: mujer, mujer',
        ':woman:',
        'amor',
        'mujer',
        'pareja',
        'pareja enamorada',
        'personas enamoradas'
    ],
    '💏{{skin_tone}}': [
        'Beso de pareja',
        ':couple_kissing:',
        'Beso',
        'Beso de pareja neutral de género',
        ':person:',
        'personas',
        'romance'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        'Beso hombre y mujer',
        ':man_and_woman_kissing:',
        'beso',
        'hombre',
        'mujer',
        'personas',
        'romance'
    ],
    '👨{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        'Dos besos',
        ':two_men_kissing:',
        'Beso hombre y hombre',
        ':man:',
        'beso',
        'hombre',
        'personas',
        'romance'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👩{{skin_tone}}': [
        'Dos mujeres besando',
        ':two_women_kissing:',
        'Besos de mujeres y mujeres',
        ':woman:',
        'beso',
        'mujer',
        'personas',
        'romance'
    ],
    '💆{{skin_tone}}‍♂️': [
        'Massage de cabeza para hombre',
        ':man_getting_head_massage:',
        ':getting_head_massage:',
        ':man:',
        'cara',
        'facial',
        'hombre recibiendo masaje',
        'masaje',
        'salón'
    ],
    '💆{{skin_tone}}‍♀️': [
        'Massage de cabeza femenina',
        ':woman_getting_head_massage:',
        ':getting_head_massage:',
        ':woman:',
        'cara',
        'facial',
        'masaje',
        'mujer recibiendo masaje',
        'salón'
    ],
    '💆{{skin_tone}}': [
        'Persona obteniendo mago de cabeza',
        ':person_getting_head_massage:',
        ':getting_head_massage:',
        ':person:',
        'cara',
        'facial',
        'masaje',
        'persona recibiendo masaje',
        'salón'
    ],
    '💇{{skin_tone}}‍♂️': [
        'Cortador de cabello',
        ':man_getting_haircut:',
        ':getting_haircut:',
        ':man:',
        'belleza',
        'corte',
        'hombre cortándose el pelo',
        'pelo',
        'peluquero'
    ],
    '💇{{skin_tone}}‍♀️': [
        'Peinado femenino',
        ':woman_getting_haircut:',
        ':getting_haircut:',
        ':woman:',
        'belleza',
        'corte',
        'mujer cortándose el pelo',
        'pelo',
        'peluquero'
    ],
    '💇{{skin_tone}}': [
        'Corte de pelo para personas',
        ':person_getting_haircut:',
        ':getting_haircut:',
        ':person:',
        'belleza',
        'corte',
        'pelo',
        'peluquero',
        'persona cortándose el pelo'
    ],
    '🛌{{skin_tone}}': [
        'Alojamiento dormido',
        'cansado',
        ':sleeping_accommodation:',
        'Persona en la cama',
        'Suspensión de la persona',
        'dormir',
        'hotel'
    ],
    '🛀{{skin_tone}}': [
        'Persona tomando baño',
        'Baño',
        ':bath:',
        ':person_taking_bath:',
        'Baño caliente',
        'Persona tomando un baño',
        'Mostrar',
        'Jabón',
        'Tidy',
        'Clean',
        'Scrub',
        'bañera',
        'persona',
        'persona en la bañera'
    ],
    '🧌': [
        'Trol',
        ':troll:',
        'cuento de hadas',
        'fantasía',
        'monstruo'
    ],
    '👺': [
        'Demonio japonés tengu',
        ':goblin:',
        'Cara de la nariz larga',
        'Máscara Roja',
        'Tengu',
        'Goblin Japonés',
        'cara',
        'cuento',
        'fantasía',
        'monstruo'
    ]
};
/*animals*/
emojis_language[lang][4] = {
    '😺': [
        'Gato sonriente',
        ':happy_cat:',
        ':smiling_cat:',
        '::):',
        'Gato Feliz',
        'Cara Feliz Gato',
        'Sonriendo Cara Gat con Open Mouth',
        'cara',
        'feliz',
        'gato alegre',
        'gato sonriendo',
        'sonrisa'
    ],
    '😸': [
        'Gato sonriente con ojos sonrientes',
        ':grinning_cat:',
        '::D:',
        'Gato sonriente',
        'Gato Feliz',
        'Gato sonriente cara',
        'cara',
        'gato',
        'gato sonriendo con ojos sonrientes',
        'ojos',
        'sonriente',
        'sonrisa'
    ],
    '😹': [
        'Gato con lágrimas de alegría',
        ':laughing_cat:',
        '::):',
        'Feliz Gato Tears',
        'Gato de reposo',
        'cara',
        'gato',
        'gato llorando de risa',
        'lágrima',
        'risa'
    ],
    '😻': [
        'Gato sonriente con ojos corazonados',
        ':heart_eyes_cat:',
        ':*.*:',
        'Gato Ojos del Corazón',
        'Gato amante',
        'Cara del gato sonriente con ojos moldeados por el corazón',
        'cara',
        'corazón',
        'enamorado',
        'gato',
        'gato sonriendo con ojos de corazón'
    ],
    '😼': [
        'Gato con Sonrisa Bruja',
        ':cat_with_wry_smile:',
        'Gato de Smirking',
        'Cara del Gato Smirking',
        'Cara gato con sonrisa salvaje',
        'cara',
        'gato',
        'gato haciendo una mueca',
        'irónico',
        'sonrisa'
    ],
    '😽': [
        'Gato besador',
        ':kissing_cat:',
        '::*:',
        'Gato besador cara',
        'Gato besador cara con ojos cerrados',
        'beso',
        'cara',
        'cariñoso',
        'gato',
        'gato besando'
    ],
    '🙀': [
        'Gato vestido',
        ':weary_cat:',
        '::O:',
        'Gato Asustado',
        'Gato gritante',
        'Llorar caras gato en el miedo',
        'Cara gato vestido',
        'cara',
        'gato',
        'pánico',
        'preocupación',
        'sorpresa'
    ],
    '😿': [
        'Gato Llorando',
        ':crying_cat:',
        '::(:',
        'Gato triste',
        'Cara gato llorando',
        'cara',
        'gato',
        'lágrima',
        'pena',
        'triste'
    ],
    '😾': [
        'Gato pudor',
        ':pouting_cat:',
        'Grumpy Cat',
        'Cara del gato que puta',
        'cara',
        'enfadado',
        'gato'
    ],
    '🙈': [
        'Ver Mono No-Malvado',
        'Mono',
        ':see-no-evil_mokey:',
        ':see_no_evil_mokey:',
        ':monkey:',
        'Mizarú',
        'Ojos de cubierto de mono',
        'cara',
        'mal',
        'mono con los ojos tapados',
        'prohibido'
    ],
    '🙉': [
        'Escuchar Mono No-Malvado',
        'Mono',
        ':hear-no-evil_monkey:',
        ':hear_no_evil_monkey:',
        ':monkey:',
        'Kikazaru',
        'Ojos de cubierto de monos',
        'cara',
        'mal',
        'mono con los oídos tapados',
        'prohibido'
    ],
    '🙊': [
        'Habla-No-Mono Malvado',
        'Mono',
        ':speak-no-evil_monkey:',
        ':speak_no_evil_monkey:',
        ':monkey:',
        'Iwazaro',
        'Boca de la cubierta de monos',
        'Sin hablar',
        'cara',
        'mal',
        'mono con la boca tapada',
        'prohibido'
    ],
    '🐵': [
        'Cara del mono',
        ':monkey_face:',
        'Mono',
        'Cabeza de mono',
        'cara',
        'cara de mono'
    ],
    '🐒': [
        'Mono',
        ':monkey:',
        'Mono Cheeky',
        'macaco',
        'simio'
    ],
    '🦍': [
        'Gorila',
        ':gorilla:',
        'primate',
        'simio'
    ],
    '🐶': [
        'Cara de perro',
        ':dog_face:',
        'Perro',
        'Cachorro',
        'cara',
        'mascota'
    ],
    '🐕': [
        'Perro',
        ':dog:',
        'Doggo',
        'Akita Inu',
        'cachorro',
        'perrete',
        'perrito'
    ],
    '🦮': [
        'Perro de Ojo',
        ':seeing_eye_dog:',
        'Perro Guía',
        'accesibilidad',
        'ciego',
        'guía',
        'invidente',
        'lazarillo'
    ],
    '🐕‍🦺': [
        'Servicio de perro',
        ':service_dog:',
        'accesibilidad',
        'apoyo',
        'asistencia',
        'perro',
        'perro de servicio',
        'servicio'
    ],
    '🐩': [
        'Caniche',
        ':poodle:',
        'Perro',
        'Poodle de Miniatura',
        'Poodle Estándar',
        'Puñetazo de juguete',
        'perrito'
    ],
    '🐺': [
        'Lobo',
        ':wolf:',
        'Cara de lobo',
        ':gray:',
        ':grey:',
        'cara'
    ],
    '🦊': [
        'Zorro',
        ':fox:',
        'Cara zorro',
        ':orange:',
        'cara'
    ],
    '🦝': [
        'Cañón',
        ':raccoon:',
        'astuto',
        'curioso',
        'ladino',
        'mapache',
        'maquillaje',
        'ojeras'
    ],
    '🐱': [
        'Cara gato',
        ':cat_face:',
        ':3',
        'Gatito',
        'cara',
        'cara de gato',
        'gato',
        'mascota'
    ],
    '🐈': [
        'Gato',
        ':cat:',
        'Gato doméstico',
        'Felino',
        'Casa',
        'gatete',
        'minino'
    ],
    '🐈‍⬛': [
        'Gato negro',
        ':black_cat:',
        ':black:',
        'gato',
        'mala suerte',
        'negro'
    ],
    '🦁': [
        'León',
        ':lion:',
        'Cara de León',
        'cara',
        'leo',
        'zodiaco'
    ],
    '🐯': [
        'Cara Tigre',
        ':tiger_face:',
        'Tigre lindo',
        'cara',
        'cara de tigre',
        'tigre'
    ],
    '🐅': [
        'Tigre',
        ':tiger:',
        'Tigre bengala',
        'felino'
    ],
    '🐆': [
        'Leopardo',
        ':leopard:',
        'Leopardo africano',
        'Jaguar',
        'felino'
    ],
    '🐴': [
        'Cara del caballo',
        ':horse_face:',
        'Cabeza de caballo',
        'caballo',
        'cara',
        'cara de caballo'
    ],
    '🐎': [
        'Caballo',
        ':horse:',
        'Caballo galopante',
        'caballo de carreras',
        'carreras de caballos',
        'ecuestre'
    ],
    '🦄': [
        'Unicornio',
        ':unicorn:',
        'Cara de Unicornio',
        'cara'
    ],
    '🦓': [
        'Cebra',
        ':zebra:',
        'Cara de Zow',
        ':white:',
        ':black:',
        'raya'
    ],
    '🦌': [
        'Ciervo',
        ':deer:',
        'Pato',
        'Reno',
        'Stag',
        'bambi',
        'cervatillo'
    ],
    '🐮': [
        'Cara de vaca',
        ':cow_face:',
        'Vaca',
        'Vaca Feliz',
        'cara'
    ],
    '🐂': [
        'Buey',
        ':ox:',
        'Toro',
        'Bulloco',
        'Oxeno',
        'Pie',
        'cabestro',
        'tauro',
        'zodiaco'
    ],
    '🐃': [
        'Buffalo de agua',
        ':water_buffalo:',
        'Búfalo',
        'Buffalo de agua doméstico',
        'agua',
        'búfalo de agua'
    ],
    '🐄': [
        'Vaca',
        ':cow:',
        'Vaca lechera',
        'bovino',
        'res'
    ],
    '🐷': [
        'Cara de cerdo',
        ':pig_fase:',
        'Cerdo',
        'Cabeza de cerdo',
        ':pink:',
        'cara',
        'gorrino'
    ],
    '🐖': [
        'Cerdo',
        ':pig:',
        'Hog',
        'Sow',
        ':pink:',
        'cochino',
        'gorrino',
        'puerco'
    ],
    '🐗': [
        'Jabalí',
        ':boar:',
        'Warthog',
        'Jabalí salvaje',
        'Cerdo Salvaje'
    ],
    '🐽': [
        'Nariz de cerdo',
        ':pig_nose:',
        'cara',
        'cerdo',
        'morro',
        'nariz'
    ],
    '🐏': [
        'Carnero',
        ':ram:',
        'Hoja',
        'aries',
        'morueco',
        'zodiaco'
    ],
    '🐑': [
        'Oveja',
        ':ewe:',
        'Lamb',
        'Hoja',
        'borrego',
        'cordero',
        'ovino'
    ],
    '🐐': [
        'Cabra',
        ':goat:',
        'capricornio',
        'caprino',
        'chivo',
        'zodiaco'
    ],
    '🐪': [
        'Camello',
        ':camel:',
        'Camello árabe',
        'Camello Dromedario',
        'Camello de un solo volcado',
        'desierto',
        'dromedario',
        'joroba'
    ],
    '🐫': [
        'Camello de dos jorobas',
        ':two-hump_camel:',
        ':two_hump_camel:',
        'Camello asiático',
        'Camello de Bactriano',
        'bactriano',
        'camello',
        'desierto',
        'dromedario',
        'jorobas'
    ],
    '🦙': [
        'Llama',
        ':llama:',
        'Alpaca',
        'guanaco',
        'lana',
        'vicuña'
    ],
    '🦒': [
        'Jirafa',
        ':giraffe:',
        'Giraffe Face',
        'manchas'
    ],
    '🐘': [
        'Elefante',
        ':elephant:',
        'paquidermo'
    ],
    '🦏': [
        'Rinoceronte',
        ':rhinoceros:',
        'Rhino',
        'paquidermo'
    ],
    '🦛': [
        'Hipopótamo',
        ':hippopotamus:',
        'Hippo',
        'paquidermo'
    ],
    '🐭': [
        'Cara del ratón',
        ':mouse_face:',
        'Ratón',
        'cara',
        'cara de ratón'
    ],
    '🐁': [
        'Ratón',
        ':mouse:',
        'Ratón dorado',
        'Rodente',
        'Ratones',
        'roedor'
    ],
    '🐀': [
        'Rata',
        ':rat:',
        'Rodente',
        'roedor'
    ],
    '🐹': [
        'Hámster',
        ':hamster:',
        'Cara hámster',
        'cara',
        'mascota'
    ],
    '🐰': [
        'Cara de Conejo',
        ':rabbit_face:',
        'Bunny de Pascua',
        'cara',
        'conejo',
        'mascota'
    ],
    '🐇': [
        'Conejo',
        'Bunny',
        ':rabbit:',
        'Conejo de Bunny',
        'conejito',
        'gazapo'
    ],
    '🐿️': [
        'Ardilla',
        ':chipmunk:'
    ],
    '🦔': [
        'Césped',
        ':hedgehog:',
        'erizo',
        'espinas',
        'púas'
    ],
    '🦇': [
        'Batio',
        ':bat:',
        'Batán',
        ':black:',
        'murciélago',
        'vampiro'
    ],
    '🐻': [
        'Oso',
        ':bear:',
        'Cara del oso',
        'Oso Teddy',
        ':brown:',
        'cara'
    ],
    '🐨': [
        'Koala',
        ':koala:',
        'Cara de Koala',
        'cara',
        'marsupial'
    ],
    '🐼': [
        'Panda',
        ':panda:',
        'Cara de Panda',
        'cara',
        'oso panda'
    ],
    '🦘': [
        'Canguro',
        ':kangaroo:',
        'Roo',
        'marsupial',
        'saltar',
        'salto'
    ],
    '🦡': [
        'Insignia',
        ':badger:',
        'ratel',
        'tejón',
        'tejón de la miel',
        'tejón melero'
    ],
    '🦃': [
        'Pavo',
        ':turkey:',
        'Gracias a Turquía',
        'Pavo Salvaje',
        'ave'
    ],
    '🐔': [
        'Pollo',
        ':chicken:',
        'Hen',
        'ave',
        'gallina',
        'gallinácea'
    ],
    '🐓': [
        'Caché',
        ':cock:',
        'Rooster',
        'Cockerel',
        'ave',
        'gallina',
        'gallinácea',
        'gallo',
        'pollo'
    ],
    '🐣': [
        'Pollo eclosionante',
        ':hatching_chick:',
        'Pollo bebé',
        'Sombreado de pollo',
        'Egg',
        ':yellow:',
        'ave',
        'huevo',
        'pollito',
        'pollito rompiendo el cascarón',
        'pollo'
    ],
    '🥚': [
        'Huevo',
        ':egg:',
        'comida'
    ],
    '🐤': [
        'Pollo bebé',
        ':baby_chick:',
        'Ave Amarilla',
        ':yellow:',
        'ave',
        'pollito',
        'pollo',
        'polluelo'
    ],
    '🐥': [
        'Pollo bebé frontal',
        ':front_baby_chick:',
        'Pollo bebé',
        'Pollo de pie',
        ':yellow:',
        'ave',
        'pollito',
        'pollito de frente',
        'pollo'
    ],
    '🐦': [
        'Pájaro',
        ':bird:',
        'ave',
        'pajarillo'
    ],
    '🐧': [
        'Pingüino',
        ':penguin:',
        'ave'
    ],
    '🕊️': [
        'Amor',
        ':Dove:',
        'Amor de la paz',
        ':white:',
        'ave',
        'pájaro',
        'paloma',
        'paz'
    ],
    '🦅': [
        'Águila',
        ':Eagle:',
        'Águila calva',
        'ave'
    ],
    '🦆': [
        'Pato',
        ':Duck:',
        'ave'
    ],
    '🦢': [
        'Cisne',
        ':swan:',
        ':white:',
        'ave',
        'patito feo'
    ],
    '🦉': [
        'Búho',
        ':owl:',
        ':brown:',
        'ave',
        'lechuza',
        'pájaro'
    ],
    '🦚': [
        'Peaco',
        ':peacock:',
        'ave',
        'orgulloso',
        'pavo',
        'pavo real',
        'plumas'
    ],
    '🦜': [
        'Loro',
        ':parrot:',
        'ave',
        'hablar',
        'papagayo',
        'pirata'
    ],
    '🐸': [
        'Rana',
        ':frog:',
        'Sapo',
        'Rana de Rana',
        ':green:',
        'cara'
    ],
    '🐊': [
        'Cocodrilo',
        ':crocodile:',
        'Aligador',
        'Croc',
        ':green:',
        'caimán'
    ],
    '🐢': [
        'Tortuga',
        ':turtle:',
        'Tortoise',
        ':green:',
        'galápago'
    ],
    '🦎': [
        'Lagarto',
        ':lizard:',
        'Gecko',
        ':green:',
        'lagartija',
        'reptil'
    ],
    '🐍': [
        'Serpiente',
        ':snake:',
        'culebra',
        'reptil',
        'víbora'
    ],
    '🐲': [
        'Cara del Dragón',
        ':dragon_face:',
        'Cabeza de Dragón',
        'cara',
        'cara de dragón',
        'cuento',
        'dragón',
        'fantasía'
    ],
    '🐉': [
        'Dragón',
        ':dragon:',
        'cuento',
        'fantasía'
    ],
    '🦕': [
        'Saurópodo',
        ':sauropod:',
        'Brachiosaurus',
        'Brontosaurus',
        'Dinosaur',
        'braquiosaurio',
        'brontosaurio',
        'diplodocus'
    ],
    '🦖': [
        'T-rex',
        ':t-rex:',
        ':t_rex:',
        'Tyrannosaurus Rex',
        'tiranosaurio',
        'tiranosaurio rex'
    ],
    '🐳': [
        'Ballena pomposa',
        ':spouting_whale:',
        'Ballena linda',
        'ballena',
        'ballena soltando un chorro',
        'chorro de agua'
    ],
    '🐋': [
        'Ballena',
        ':whale:',
        'cachalote',
        'cetáceo'
    ],
    '🐬': [
        'Delfín',
        ':dolphin:',
        'cetáceo'
    ],
    '🫍': [
        'Orca',
        ':orca:',
        'marine',
        'ocean',
        'whale',
        'ballena',
        'mar',
        'marino',
        'océano'
    ],
    '🐟': [
        'Pescado',
        ':fish:',
        'Pez de agua fresca',
        'pececillo',
        'pez',
        'piscis',
        'zodiaco'
    ],
    '🐠': [
        'Pez tropical',
        ':tropical_fish:',
        'Pescado',
        'Pez amarillo-azul',
        'pez',
        'tropical'
    ],
    '🐡': [
        'Pez Brillante',
        ':blowfish:',
        'Fugu',
        'Pez calabaza',
        'globo',
        'pez'
    ],
    '🦈': [
        'Tiburón',
        ':shark:',
        'Gran Shark Blanco',
        'pez'
    ],
    '🐙': [
        'Octubre',
        ':octopus:',
        'cefalópodo',
        'octópodo',
        'pulpo'
    ],
    '🐚': [
        'Proyectil Espiral',
        ':spiral_shell:',
        'Caparazón',
        'Concha',
        'caracola',
        'espiral'
    ],
    '🐌': [
        'Caracol',
        ':snail:',
        'Slug',
        'Caracol del jardín',
        'caracola',
        'molusco'
    ],
    '🦋': [
        'Mariposa',
        ':butterfly:',
        'bonito',
        'insecto'
    ],
    '🐛': [
        'Fallo',
        ':bug:',
        'Oruga',
        'Insecto',
        'bicho',
        'gusano'
    ],
    '🐜': [
        'Hormiga',
        ':ant:',
        'Fallo',
        'Insecto',
        'antenas'
    ],
    '🐝': [
        'Abeja',
        ':honeybee:',
        'Abeba',
        'Bumblebee',
        ':yellow:',
        ':black:',
        'insecto',
        'miel'
    ],
    '🐞': [
        'Escarabajo',
        ':lady_beetle:',
        'Ladybird',
        'Ladybug',
        'Fallo',
        'cochinilla',
        'insecto',
        'mariquita'
    ],
    '🦗': [
        'Grillo',
        ':cricket:',
        'Hierba',
        'saltamontes'
    ],
    '🕷️': [
        'Araña',
        ':spider:',
        'insecto'
    ],
    '🦂': [
        'Escorpión',
        ':scorpion:',
        'escorpio',
        'zodiaco'
    ],
    '🦟': [
        'Mosquito',
        ':mosquito:',
        ':black:',
        'fiebre',
        'insecto',
        'malaria',
        'virus'
    ],
    '🦀': [
        'Tocar',
        ':crab:',
        ':red:',
        'animal',
        'cáncer',
        'cangrejo',
        'zodiaco'
    ],
    '🦞': [
        'Lobo',
        ':lobster:',
        'bogavante',
        'langosta',
        'marisco',
        'pinzas'
    ],
    '🦐': [
        'Camarón',
        ':shrimp:',
        'Prawn',
        'comida',
        'gamba',
        'langostino',
        'marisco'
    ],
    '🦑': [
        'Calamar',
        ':squid:',
        'comida',
        'molusco'
    ],
    '🦧': [
        'Orangután',
        ':orangutan:',
        'mono',
        'primate',
        'simio'
    ],
    '🦥': [
        'Esquilo',
        ':sloth:',
        'gandul',
        'lento',
        'perezoso',
        'vago'
    ],
    '🦦': [
        'Nutria',
        ':otter:',
        'bromista',
        'juguetón',
        'pesca'
    ],
    '🦨': [
        'Mofeta',
        ':skunk:',
        'apestar',
        'hedor',
        'mal olor',
        'peste',
        'tufo'
    ],
    '🦬': [
        'Bisón',
        ':bison:',
        'bisonte',
        'búfalo',
        'cíbolo'
    ],
    '🦣': [
        'Mamá',
        ':mammoth:',
        ':brown:',
        'colmillo',
        'extinguido',
        'lanudo',
        'mamut'
    ],
    '🦫': [
        'Castor',
        ':beaver:',
        'roedor'
    ],
    '🐻‍❄️': [
        'Oso polar',
        ':polar_bear:',
        ':white:',
        'ártico',
        'blanco',
        'oso',
        'polar'
    ],
    '🦤': [
        'Dodo',
        ':dodo:',
        'ave',
        'dronte',
        'extinguido',
        'Mauricio',
        'pájaro'
    ],
    '🦭': [
        'Sello',
        ':seal:',
        'foca',
        'león marino'
    ],
    '🪲': [
        'Escarabajo',
        ':beetle:',
        'bicho',
        'insecto'
    ],
    '🪳': [
        'Coca roca',
        ':cockroach:',
        'alimaña',
        'bicho',
        'cucaracha',
        'insecto',
        'plaga'
    ],
    '🪰': [
        'Vuela',
        ':fly:',
        'basura',
        'bicho',
        'mal olor',
        'mosca',
        'podrido'
    ],
    '🪱': [
        'Gusano',
        ':worm:',
        'lombriz',
        'oruga',
        'parásito'
    ],
    '🦩': [
        'Flamenco',
        ':flamingo:',
        'extravangante',
        'ostentoso',
        'tropical'
    ],
    '🪹': [
        'Nido vacío',
        ':empty_nest:',
        'Aves',
        'Inicio',
        'anidación',
        'anidamiento',
        'anidar'
    ],
    '🪺': [
        'Nido con huevos',
        ':nest_with_eggs:',
        'Aves',
        'Inicio',
        'anidación',
        'anidamiento',
        'anidar'
    ],
    '🫏': [
        'Burro',
        ':donkey:',
        ':grey:',
        ':gray:',
        'animal',
        'asno',
        'borrico',
        'mamífero',
        'mula',
        'terco'
    ],
    '🫎': [
        'Alce',
        ':moose:',
        'Moose Face',
        ':brown:',
        'animal',
        'asta',
        'ciervo canadiense',
        'cuernos',
        'mamífero',
        'uapití'
    ],
    '🪿': [
        'Oca',
        ':goose:',
        ':white:',
        'ave',
        'ganso',
        'graznar',
        'pájaro'
    ],
    '🪼': [
        'Medusa',
        ':jellyfish:',
        ':blue:',
        'invertebrado',
        'marino',
        'picadura',
        'picar'
    ],
    '🐦‍⬛': [
        'Pájaro negro',
        ':black_bird:',
        ':raven:',
        'Raven',
        'Crow',
        'Rook',
        ':black:',
        'cuervo',
        'grajo',
        'mirlo',
        'negro',
        'pájaro'
    ],
    '🐦‍🔥': [
        'Fénix',
        'Fire',
        'Reborn',
        ':phoenix:',
        ':red:',
        'ave de fuego',
        'ave fénix',
        'fantasía',
        'reencarnación',
        'renacer'
    ]
};
/*symbols*/
emojis_language[lang][5] = {
    '💘': [
        'Corazón con flecha',
        ':heart_with_arrow:',
        'Flecha de Cupido',
        'Lovestruck',
        ':pink:',
        'amor',
        'corazón',
        'emoción',
        'flecha'
    ],
    '💝': [
        'Corazón con cinta',
        ':heart_with_ribbon:',
        'Caja de chocolate',
        'Caja de regalo',
        'Corazón de regalo',
        ':red:',
        'corazón',
        'corazón con lazo',
        'emoción',
        'lazo',
        'san valentín'
    ],
    '💖': [
        'Corazón brillante',
        ':sparkling_heart:',
        'Corazón de chispa',
        'Corazón de estrellas',
        ':pink:',
        'amor',
        'brillante',
        'emoción'
    ],
    '💗': [
        'Corazón que crece',
        ':growing_heart:',
        'Múltiples corazones',
        'Corazón Triple',
        ':pink:',
        'corazón',
        'creciente',
        'emocionado',
        'latido',
        'nervioso'
    ],
    '💓': [
        'Corazón batiendo',
        ':beating_heart:',
        'Alarma Corazón',
        'Heartbeat',
        'Corazón Wifi',
        ':pink:',
        'amor',
        'corazón',
        'corazón latiendo',
        'emoción',
        'latido'
    ],
    '💞': [
        'Corazones en revolución',
        ':revolving_hearts:',
        'Dos corazones',
        ':pink:',
        'corazón',
        'corazones giratorios',
        'giratorio'
    ],
    '💕': [
        'Dos corazones',
        ':two_hearts:',
        'Corazones pequeños',
        'Dos corazones rosa',
        ':pink:',
        'amantes',
        'amor',
        'corazón'
    ],
    '💟': [
        'Decoración del corazón',
        ':heart_decoration:',
        ':purple:',
        'adorno de corazón',
        'corazón'
    ],
    '❣️': [
        'Exclamación del corazón',
        ':heart_exclamation:',
        'Corazón por encima de punto',
        'Corazón Rojo como marca de exclusión',
        'Corazón pesado sin adorno de marca de exclusión',
        ':red:',
        'corazón',
        'exclamación',
        'exclamación de corazón',
        'puntuación'
    ],
    '💔': [
        'Corazón roto',
        ':broken_heart:',
        'Corazón rompiente',
        'Bravos',
        ':red:',
        'corazón',
        'emoción',
        'partido',
        'roto'
    ],
    '❤️‍🩹': [
        'Corazón reparador',
        ':mending_heart:',
        'Corazón Bandido',
        'Corazón de curación',
        'Corazón sin romper',
        ':red:',
        'bien',
        'corazón vendado',
        'curarse',
        'mejor',
        'mejorar',
        'recuperación',
        'salud'
    ],
    '❤️‍🔥': [
        'Corazón por fuego',
        ':heart_on_fire:',
        ':red:',
        'amor',
        'corazón',
        'corazón en llamas',
        'fuego',
        'llamas',
        'lujuria',
        'pasión'
    ],
    '❤️': [
        'Te amo',
        ':red_heart:',
        'Corazón Rojo',
        'Corazón',
        'Corazón de amor',
        ':red:',
        'emoción',
        'rojo'
    ],
    '🧡': [
        'Corazón Naranja',
        ':orange_heart:',
        'Te amo',
        ':orange:',
        'corazón',
        'emoción',
        'naranja'
    ],
    '💛': [
        'Corazón amarillo',
        ':yellow_heart:',
        '#1 Snapchat BF',
        'Corazón de oro',
        'Te amo',
        ':yellow:',
        'amarillo',
        'corazón',
        'emoción'
    ],
    '💚': [
        'Corazón Verde',
        ':green_heart:',
        'Corazón celoso',
        'Te amo',
        ':green:',
        'corazón',
        'emoción',
        'verde'
    ],
    '💙': [
        'Corazón azul',
        ':blue_heart:',
        'Te amo',
        ':blue:',
        'azul',
        'corazón',
        'emoción'
    ],
    '💜': [
        'Corazón morado',
        ':purple_heart:',
        'Te amo',
        ':purple:',
        'corazón',
        'emoción',
        'morado'
    ],
    '🖤': [
        'Corazón Negro',
        ':black_heart:',
        'Corazón Oscuro',
        'Te amo',
        ':black:',
        'corazón',
        'negro'
    ],
    '🤍': [
        'Corazón Blanco',
        ':white_heart:',
        'Te amo',
        ':white:',
        'blanco',
        'corazón',
        'emoción'
    ],
    '🤎': [
        'Corazón marrón',
        ':brown_heart:',
        'Te amo',
        ':brown:',
        'corazón',
        'emoción',
        'marrón'
    ],
    '🩷': [
        'Corazón rosa',
        ':pink_heart:',
        'I Love You',
        ':pink:',
        'amor',
        'bonito',
        'corazón',
        'gustar',
        'rosa'
    ],
    '🩵': [
        'Corazón azul claro',
        ':lightblue_heart:',
        'I Love You',
        ':blue:',
        'azul',
        'celeste',
        'cián',
        'claro',
        'corazón'
    ],
    '🩶': [
        'Corazón gris',
        'Gray Heart',
        ':grey_heart:',
        ':gray_heart:',
        'I Love You',
        ':gray:',
        ':grey:',
        'corazón',
        'gris',
        'pizarra',
        'plata'
    ],
    '💯': [
        'Cien puntos',
        ':hundred_points:',
        '100',
        '%',
        'Mantenerlo 100',
        'Puntuación perfecta',
        'Símbolo de Cien Puntos',
        'pleno',
        'puntos'
    ],
    '💬': [
        'Globo de voz',
        ':speech_balloon:',
        'Burbuja de Chat',
        'Burbuja de voz',
        ':white:',
        'bocadillo',
        'bocadillo de diálogo',
        'cómic',
        'conversación',
        'diálogo'
    ],
    '💭': [
        'Globo Pensado',
        ':thought_balloon:',
        'Pensando Bubble',
        'Burbuja de Pensamiento',
        ':white:',
        'bocadillo',
        'bocadillo de pensamiento',
        'burbuja',
        'cómic',
        'pensamiento'
    ],
    '💤': [
        'Símbolo de sueño',
        ':zzz:',
        'Tiempo de cama',
        'Apoya',
        'Dormir',
        'Señal de sueño',
        'Símbolo de dormir',
        'cómic',
        'sueño',
        'zzz'
    ],
    '♠️': [
        'Traje de palo',
        ':spade_suit:',
        'Spades',
        'Black Spade Suit',
        'carta',
        'juego',
        'palo',
        'palo de picas',
        'picas'
    ],
    '♥️': [
        'Traje de Corazón',
        ':heart_suit:',
        'Tarjeta con corazón',
        'Corazones',
        'Traje de Corazón Negro',
        'carta',
        'juego',
        'palo',
        'palo de corazones'
    ],
    '♦️': [
        'Traje de Diamante',
        ':diamond_suit:',
        'Diamantes',
        'Traje de Diamante Negro',
        'carta',
        'juego',
        'palo',
        'palo de diamantes'
    ],
    '♣️': [
        'Traje de Club',
        ':club_suit:',
        'Clubes',
        'Traje de Club Negro',
        'carta',
        'juego',
        'palo',
        'palo de tréboles',
        'tréboles'
    ],
    '🏧': [
        'Cartel ATM',
        ':atm_sign:',
        'ATM',
        'Máquina automatizada de Telleer',
        ':blue:',
        'banco',
        'cajero',
        'señal de cajero automático'
    ],
    '🎧': [
        'Auricular',
        ':headphone:',
        'iPod',
        'Auriculares',
        'cascos'
    ],
    '🎵': [
        'Nota musical',
        ':musical_note:',
        'Par de Octavo Notas',
        'Par de cuádruples con vigas',
        'Nota de Música',
        'música',
        'nota'
    ],
    '🎶': [
        'Notas musicales',
        ':musical_notes:',
        'Música',
        'Notas de Música',
        'Cantar',
        'Múltiples notas musicales',
        'notas'
    ],
    '🔔': [
        'Campana',
        ':bell:',
        'Campana de libertad',
        'Ringer',
        ':yellow:'
    ],
    '🔕': [
        'Campana con barra',
        ':bell_with_slash:',
        'Notificaciones',
        'Teléfono desactivado',
        'Campana silenciada',
        'Campana con trazo de cancelación',
        ':yellow:',
        'campana',
        'campana con signo de cancelación',
        'cancelación',
        'ruido'
    ],
    '🔈': [
        'Volumen bajo del altavoz',
        ':speaker_low_volum:',
        'Volumen',
        'Altavoz',
        'altavoz a volumen bajo',
        'volumen bajo'
    ],
    '🔉': [
        'Volumen Medio del Altavoz',
        ':speaker_medium_volume:',
        'Reducir volumen',
        'Altavoz con volumen medio',
        'Altavoz con una onda de sonido',
        'altavoz a volumen medio',
        'medio',
        'volumen medio'
    ],
    '🔊': [
        'Volumen Alto Altavoz',
        ':speaker_high_volume:',
        'Aumentar volumen',
        'Altavoz con tres ondas sonoras',
        'altavoz',
        'altavoz a volumen alto',
        'alto',
        'volumen alto'
    ],
    '🔇': [
        'Altavoz silenciado',
        ':muted_speaker:',
        'Silenciar volumen',
        'Altavoz con trazo de cancelación',
        'altavoz',
        'altavoz con marca de cancelación',
        'mute',
        'silencio'
    ],
    '📢': [
        'Altavoz de mano',
        ':loudspeaker:',
        'Anuncio',
        'Sistema PA',
        'Altavoz de dirección pública',
        'altavoz',
        'comunicación'
    ],
    '⛔': [
        'Sin Entrada',
        ':no_entry:',
        ':red:',
        'dirección prohibida',
        'no',
        'prohibido',
        'señal',
        'señal de dirección prohibida'
    ],
    '🚫': [
        'Prohibida',
        ':prohibited:',
        'Baneado',
        'Trasera de Círculo',
        'No',
        'Círculo Rojo Cruzado',
        'Restringido',
        'No hay signo de entrada',
        ':red:',
        'entrar',
        'pasar',
        'prohibición',
        'prohibido'
    ],
    '🚳': [
        'Sin bicicletas',
        ':no_bicycles:',
        'Señal de Bicicletas',
        ':red:',
        ':black:',
        'bicicleta',
        'bicicletas prohibidas',
        'prohibido',
        'vehículo'
    ],
    '🚭': [
        'Sin fumar',
        ':no_smoking:',
        'Símbolo sin tabaco',
        ':red:',
        ':black:',
        'fumar',
        'no',
        'prohibido',
        'señal'
    ],
    '🚯': [
        'Sin Camadera',
        ':no_littering:',
        'No Sin Camada Símbolo',
        ':red:',
        ':black:',
        'basura',
        'prohibido',
        'prohibido tirar basura',
        'señal',
        'señal de no tirar basura'
    ],
    '🚱': [
        'Agua no Potable',
        ':non-potable_water:',
        ':non_potable_water:',
        'Sin agua',
        'Sin agua potable',
        'Símbolo de Agua No Potable',
        ':red:',
        ':black:',
        'agua',
        'no potable'
    ],
    '🚷': [
        'No hay peatones',
        ':no_pedestrians:',
        'No hay gente',
        'Sin andar',
        ':red:',
        ':black:',
        'peatón',
        'peatones',
        'prohibido',
        'prohibido el paso de peatones',
        'señal'
    ],
    '🔞': [
        'Nadie menor de 18 años',
        ':no_one_under_18:',
        'NSFW',
        'Nadie debajo de dieciocho símbolos',
        '18',
        ':red:',
        ':black:',
        'no apto para menores',
        'prohibido',
        'prohibido para menores de 18 años',
        'prohibido para menos de 18 años'
    ],
    '📵': [
        'No hay teléfonos móviles',
        ':no_mobile_phones:',
        'Sin teléfonos',
        'Sin Smartphones',
        ':red:',
        ':black:',
        'móvil',
        'no hacer llamadas',
        'prohibido',
        'prohibido el uso de móviles',
        'teléfono'
    ],
    '☢️': [
        'Radiactivo',
        ':radioactive:',
        'Símbolo de radiación internacional',
        'Nuclear',
        'Señal Radioactiva',
        ':orange:',
        'radiactividad',
        'radioactividad',
        'radioactivo',
        'señal'
    ],
    '☣️': [
        'Bioriesgo',
        ':biohazard:',
        'Señal de Bioriesgo',
        ':orange:',
        'peligro',
        'riesgo biológico',
        'señal'
    ],
    '⬆️': [
        'Botón de flecha arriba',
        ':up_arrow_button:',
        'Punto de flecha arriba',
        'Flecha negra ascendente',
        ':blue:',
        'dirección',
        'flecha',
        'flecha arriba',
        'flecha hacia arriba',
        'norte'
    ],
    '↗️': [
        'Botón de flecha derecha arriba',
        ':up-right_arrow_button:',
        ':up_right_arrow_button:',
        'Flecha Diagonal hacia arriba derecha',
        'Flecha noreste',
        ':blue:',
        'arriba',
        'derecha',
        'dirección',
        'flecha',
        'flecha hacia la esquina superior derecha',
        'noreste'
    ],
    '➡️': [
        'Botón de flecha derecha',
        ':right_arrow_button:',
        'Puntuación de flecha derecha',
        'Flecha negra hacia la derecha',
        ':blue:',
        'derecha',
        'dirección',
        'este',
        'flecha',
        'flecha hacia la derecha'
    ],
    '↘️': [
        'Botón de flecha derecha abajo',
        ':down-right_arrow_button:',
        ':down_right_arrow_button:',
        'Flecha de abajo derecha diagonal',
        'Flecha sureste',
        ':blue:',
        'abajo',
        'derecha',
        'dirección',
        'flecha',
        'flecha hacia la esquina inferior derecha',
        'sudeste'
    ],
    '⬇️': [
        'Botón de flecha abajo',
        ':down_arrow_button:',
        'Puntuación de flecha abajo',
        'Flecha negra descendente',
        ':blue:',
        'abajo',
        'dirección',
        'flecha',
        'flecha hacia abajo',
        'sur'
    ],
    '↙️': [
        'Botón de flecha abajo izquierda',
        ':down-left_arrow_button:',
        ':down_left_arrow_button:',
        'Flecha de abajo izquierda diagonal',
        'Flecha sudoeste',
        ':blue:',
        'abajo',
        'dirección',
        'flecha',
        'flecha hacia la esquina inferior izquierda',
        'izquierda',
        'suroeste'
    ],
    '⬅️': [
        'Botón de flecha izquierda',
        ':left_arrow_button:',
        'Punto izquierdo de flecha',
        'Flecha negra izquierda',
        ':blue:',
        'flecha',
        'flecha hacia la izquierda',
        'izquierda',
        'oeste'
    ],
    '↖️': [
        'Botón de flecha superior izquierda',
        ':up-left_arrow_button:',
        ':up_left_arrow_button:',
        'Flecha Diagonal arriba-izquierda',
        'Flecha noroeste',
        ':blue:',
        'arriba',
        'dirección',
        'flecha',
        'flecha hacia la esquina superior izquierda',
        'izquierda',
        'noroeste'
    ],
    '↕️': [
        'Botón Arriba Flecha Abajo',
        ':up-down_arrow_button:',
        ':up_down_arrow_button:',
        'Flechas verticales',
        'Flecha Abajo',
        ':blue:',
        'abajo',
        'arriba',
        'dirección',
        'flecha',
        'flecha arriba y abajo'
    ],
    '↔️': [
        'Botón izquierdo-derecha de flecha',
        ':left-right_arrow_button:',
        ':left_right_arrow_button:',
        'Flechas horizontales',
        'Flechas lateral',
        'Flecha derecha izquierda',
        ':blue:',
        'derecha',
        'dirección',
        'flecha',
        'flecha izquierda y derecha',
        'izquierda'
    ],
    '↩️': [
        'Botón izquierdo de curva de flecha derecha',
        ':right_arrow_curving_left_button:',
        'Respuesta por email',
        'Flecha curvada izquierda',
        'Flecha de izquierda con Hook',
        ':blue:',
        'curva',
        'dirección',
        'flecha',
        'flecha derecha curvándose a la izquierda',
        'izquierda'
    ],
    '↪️': [
        'Botón derecho de curvatura de flecha izquierda',
        ':left_arrow_curving_right_button:',
        'Reenviar Email',
        'Flecha curvada derecha',
        'Flecha hacia la derecha con Hook',
        ':blue:',
        'curva',
        'derecha',
        'dirección',
        'flecha',
        'flecha izquierda curvándose a la derecha'
    ],
    '⤴️': [
        'Botón de curvatura de flecha derecha',
        ':right_arrow_curving_up_button:',
        'Punto de flecha hacia la derecha y curva hacia arriba',
        ':blue:',
        'arriba',
        'curva',
        'dirección',
        'flecha',
        'flecha derecha curvándose hacia arriba'
    ],
    '⤵️': [
        'Botón Abajo de curvatura de flecha derecha',
        ':right_arrow_curving_down_button:',
        'Flecha abajo curvada',
        'Puntuación de flechas hacia la derecha y curva hacia abajo',
        ':blue:',
        'abajo',
        'curva',
        'dirección',
        'flecha',
        'flecha derecha curvándose hacia abajo'
    ],
    '🔃': [
        'Botón de flechas verticales en sentido horario',
        ':clockwise_vertical_button:',
        'Mezclar hacia abajo y hacia arriba flechas abiertas hacia abajo y hacia arriba',
        ':blue:',
        'flechas',
        'flechas verticales en sentido horario',
        'flechas verticales sentido horario',
        'horario',
        'señal de recarga'
    ],
    '🔄': [
        'Botón de flechas en sentido contrario',
        ':counterclockwise_button:',
        'Refrescar',
        'Rotar',
        'Cambiar',
        'Flechas a la izquierda',
        'Fuente hacia abajo y hacia arriba hacia arriba en sentido antihorario',
        ':blue:',
        'dirección',
        'flechas',
        'flechas en sentido antihorario',
        'señal de recarga',
        'sentido antihorario'
    ],
    '🔙': [
        'Flecha trasera',
        ':back_arrow:',
        'Atrás',
        'Volver con flecha izquierda arriba',
        ':black:',
        'atrás con flecha izquierda',
        'back',
        'flecha',
        'flecha a la izquierda'
    ],
    '🔚': [
        'Fin flecha',
        ':end_arrow:',
        'Fin',
        'Finalizar con flecha izquierda superior',
        ':black:',
        'final',
        'final con flecha izquierda',
        'flecha',
        'flecha a la izquierda',
        'flecha END'
    ],
    '🔛': [
        '¡Enseguido! Flecha',
        ':on_arrow:',
        'En',
        'Encender con marca de exclusión con flecha derecha izquierda superior',
        ':black:',
        'flecha',
        'flecha de doble punta con la palabra "on" encima',
        'flecha ON!',
        'on',
        'señal'
    ],
    '🔜': [
        'Flecha pronto',
        ':soon_arrow:',
        'Pronto',
        'Pronto con flecha superior hacia la derecha',
        ':black:',
        'flecha',
        'soon',
        'soon con flecha a la derecha'
    ],
    '🔝': [
        'Flecha superior',
        ':top_arrow:',
        'Subir',
        'Arriba con flecha hacia arriba',
        ':black:',
        'arriba',
        'flecha hacia arriba',
        'flecha TOP',
        'top',
        'top con flecha hacia arriba'
    ],
    '🛐': [
        'Lugar de adoración',
        ':place_of_worship:',
        'Edificio religioso',
        ':purple:',
        'culto',
        'lugar de culto',
        'religión'
    ],
    '⚛️': [
        'Símbolo Átomo',
        ':atom_symbol:',
        ':purple:',
        'átomo',
        'símbolo',
        'símbolo de átomo'
    ],
    '🕉️': [
        'Símbolo Om',
        ':om_symbol:',
        'Om',
        'Aumkara',
        'Omkara',
        'Pranava',
        ':purple:',
        'hindú',
        'religión'
    ],
    '✡️': [
        'Estrella de David',
        ':star_of_david:',
        'David Magen',
        ':purple:',
        'David',
        'estrella',
        'judaísmo',
        'judío',
        'religión'
    ],
    '☸️': [
        'Rueda de Dharma',
        ':wheel_of_dharma:',
        'Yelmo',
        ':purple:',
        'budismo',
        'dharma',
        'religión',
        'rueda',
        'rueda del dharma'
    ],
    '☯️': [
        'Yin yang',
        ':yin_yang:',
        ':purple:',
        'religión',
        'taoísmo',
        'yang',
        'yin'
    ],
    '✝️': [
        'Cruz latina',
        ':latin_cross:',
        'Cruz cristiana',
        ':purple:',
        'cristianismo',
        'cruz',
        'religión'
    ],
    '☦️': [
        'Cruz ortodoxa',
        ':orthodox_cross:',
        ':purple:',
        'cruz',
        'religión'
    ],
    '☪️': [
        'Estrella y media',
        ':star_and_crescent:',
        ':purple:',
        'estrella',
        'islam',
        'luna',
        'media luna y estrella',
        'religión'
    ],
    '☮️': [
        'Símbolo de paz',
        ':peace:',
        'Cartel de Paz',
        ':purple:',
        'paz',
        'símbolo de la paz'
    ],
    '🕎': [
        'Menorá',
        ':menorah:',
        'Candelabrum',
        'Cándulas',
        'Chanukia',
        'Menorah',
        'Menorah con nueve ramas',
        ':purple:',
        'candelabro',
        'religión'
    ],
    '🔯': [
        'Estrella punteada de seis puntos',
        ':dotted_six-pointed_star:',
        ':dotted_six_pointed_star:',
        'Seis estrellas punteadas con punto medio',
        ':purple:',
        'adivinación',
        'buena fortuna',
        'estrella',
        'estrella de seis puntas',
        'seis puntas'
    ],
    '🪯': [
        'Khanda',
        ':khanda:',
        'Sikhism',
        ':purple:',
        'religión',
        'sij',
        'sijismo',
        'sikh'
    ],
    '⏸️': [
        'Pausa',
        ':pause_button:',
        'Pause',
        'bar',
        'button',
        'double',
        'vertical',
        'barras',
        'botón'
    ],
    '⏺️': [
        'Grabar',
        ':record_button:',
        'Record',
        'button',
        'circle',
        'botón',
        'círculo'
    ],
    '♈': [
        'Aries',
        ':aries:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'carnero',
        'horóscopo',
        'zodiaco'
    ],
    '♉': [
        'Tauro',
        ':taurus:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'buey',
        'horóscopo',
        'toro',
        'zodiaco'
    ],
    '♊': [
        'Géminis',
        ':gemini:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'gemelos',
        'horóscopo',
        'zodiaco'
    ],
    '♋': [
        'Cáncer',
        ':cancer:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'cangrejo',
        'horóscopo',
        'zodiaco'
    ],
    '♌': [
        'León',
        ':leo:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'horóscopo',
        'Leo',
        'zodiaco'
    ],
    '♍': [
        'Virgo',
        ':virgo:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'horóscopo',
        'zodiaco'
    ],
    '♎': [
        'Libra',
        ':libra:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'balanza',
        'escala',
        'horóscopo',
        'justicia',
        'zodiaco'
    ],
    '♏': [
        'Escorpio',
        ':scorpio:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'escorpión',
        'horóscopo',
        'zodiaco'
    ],
    '♐': [
        'Sagitario',
        ':sagittarius:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'arquero',
        'horóscopo',
        'zodiaco'
    ],
    '♑': [
        'Capricorno',
        ':capricorn:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'cabra',
        'Capricornio',
        'horóscopo',
        'zodiaco'
    ],
    '♒': [
        'Acuario',
        ':aquarius:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'agua',
        'horóscopo',
        'zodiaco'
    ],
    '♓': [
        'Piscis',
        ':pisces:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'horóscopo',
        'pescado',
        'pez',
        'zodiaco'
    ],
    '⛎': [
        'Ofiuco',
        ':ophiuchus:',
        ':zodiac:',
        'Zodíaco',
        ':purple:',
        'horóscopo',
        'portador',
        'serpiente',
        'zodiaco'
    ],
    '⏭️': [
        'Saltar símbolo adelante',
        'Triángulo doble de punto derecho negro con barra vertical',
        ':skip_forward_button:',
        'Botón siguiente de pista',
        ':blue:',
        'pista siguiente',
        'raya vertical',
        'siguiente',
        'triángulos'
    ],
    '⏮️': [
        'Saltar Símbolo Retroceso',
        'Triángulo doble de puntos izquierdo negro con barra vertical',
        ':skip_backward_button:',
        'Botón de última pista',
        'Pista anterior',
        ':blue:',
        'atrás',
        'escena anterior',
        'triángulo'
    ],
    '⏯️': [
        'Reproducir o pausar el botón',
        'Triángulo de puntaje derecho negro con doble barra vertical',
        ':play_button:',
        ':pause_button:',
        ':play_or_pause_button:',
        'Reproducir símbolo',
        'Pausar símbolo',
        ':blue:',
        'pausa',
        'reproducir',
        'reproducir o pausa',
        'triángulo'
    ],
    '🔀': [
        'Botón Aleatorio de Pistas',
        ':shuffle_tracks_button:',
        'Flechas retorcidas hacia la derecha',
        ':blue:',
        'cruzado',
        'flechas',
        'flechas entrecruzadas',
        'reproducción aleatoria'
    ],
    '🔁': [
        'Repetir botón',
        ':repeat_button:',
        'Símbolo de bucle',
        'Retwittear',
        'Derecha a la derecha y izquierda flechas abiertas del círculo abierto',
        ':blue:',
        'flechas',
        'repetición',
        'repetir'
    ],
    '🔂': [
        'Repetir botón único',
        ':repeat_single_button:',
        'Flechas de Círculo con número 1',
        'Bucle Una vez que el símbolo',
        'Repetir símbolo de pista única',
        'A la derecha y a la izquierda se encuentran las flechas de círculo abierto con una capa corclada',
        ':blue:',
        'flechas',
        'repetición',
        'repetir una vez',
        'uno'
    ],
    '▶️': [
        'Reproducir Botón',
        ':play_button:',
        'Triángulo derecho',
        'Triángulo de puntaje derecho',
        'Triángulo de puntaje derecho negro',
        ':blue:',
        'botón de reproducción',
        'flecha',
        'reproducir',
        'triángulo'
    ],
    '◀️': [
        'Botón Invertir',
        ':reverse_button:',
        'Triángulo izquierdo',
        'Triángulo de punto izquierdo',
        'Triángulo de puntaje izquierdo negro',
        ':blue:',
        'izquierda',
        'retroceso',
        'triángulo'
    ],
    '🔼': [
        'Botón Arriba',
        ':upwards_button:',
        'Triángulo Arriba',
        'Triángulo ascendente de puntaje',
        'Triángulo rojo pequeño con punta ascendente',
        ':blue:',
        'arriba',
        'botón',
        'botón triángulo hacia arriba',
        'triángulo',
        'triángulo hacia arriba'
    ],
    '🔽': [
        'Botón Abajo',
        ':downwards_button:',
        'Triángulo abajo',
        'Triángulo descendente',
        'Triángulo Rojo Pequeño de Punto de Bajar',
        ':blue:',
        'abajo',
        'botón',
        'botón triángulo hacia abajo',
        'triángulo',
        'triángulo hacia abajo'
    ],
    '⏩': [
        'Botón de avance rápido',
        ':fast-forward_button:',
        ':fast_forward_button:',
        'Avance rápido',
        'Símbolo de avance rápido',
        'Triángulo doble de puntaje derecho negro',
        ':blue:',
        'avanzar',
        'doble',
        'flecha'
    ],
    '⏪': [
        'Retroceso rápido',
        ':fast_reverse_button:',
        'Rewind',
        'Rebobinar símbolo',
        'Triángulo doble de puntaje izquierdo negro',
        ':blue:',
        'flecha',
        'flecha doble a la izquierda',
        'izquierda',
        'rebobinado',
        'rebobinar'
    ],
    '⏫': [
        'Botón Rápido',
        ':fast_up_button:',
        'Triángulo doble de puntaje superior',
        'Triángulo doble de puntos ascendentes negros',
        ':blue:',
        'arriba',
        'flecha',
        'triángulo doble hacia arriba'
    ],
    '⏬': [
        'Botón Abajo',
        ':fast_down_button:',
        'Triángulo doble de puntos bajos',
        'Triángulo doble descendente negro',
        ':blue:',
        'triángulo',
        'triángulo doble abajo',
        'triángulo doble hacia abajo'
    ],
    '⏹️': [
        'Botón de parada',
        ':stop_button:',
        'Parar',
        'Detener símbolo',
        'Cuadrado negro para detener',
        ':blue:',
        'botón',
        'cuadrado',
        'detener'
    ],
    '⏏️': [
        'Botón Eyectar',
        ':eject_button:',
        'Eject Symbol',
        ':blue:',
        'botón',
        'expulsar'
    ],
    '🎦': [
        'Cine',
        ':cinema_button:',
        'Pantalla de Cinema',
        'Películas',
        'Película',
        'Símbolo de Cinema',
        'Grabando',
        ':blue:',
        'entretenimiento'
    ],
    '📶': [
        'Barras de antena',
        ':antenna_bars_button:',
        'Barras de vigilancia',
        'Intensidad de señal',
        'Stairs',
        'Símbolo de fuerza de señal',
        'Antena con barras',
        ':blue:',
        'antena',
        'barras de cobertura',
        'celular',
        'móvil',
        'señal',
        'teléfono'
    ],
    '✖️': [
        'Multiplicar',
        ':multiply:',
        'Veces',
        'Símbolo de multiplicación',
        'Multiplicación X pesada',
        ':black:',
        '×',
        'cancelar',
        'marca',
        'multiplicación',
        'prohibido',
        'signo de multiplicación',
        'x'
    ],
    '➕': [
        'Más',
        ':plus:',
        'Símbolo Plus',
        'Cartel de Heavy Plus',
        ':black:',
        '+',
        'signo',
        'suma'
    ],
    '➖': [
        'Menos',
        ':minus:',
        'Minus Symbol',
        'Cartel pesado menos',
        ':black:',
        '-',
        '−',
        'resta',
        'signo'
    ],
    '➗': [
        'Dividir',
        ':divide:',
        'Símbolo de división',
        'Cartel de División Pesada',
        ':black:',
        '÷',
        'división',
        'signo',
        'signo de división'
    ],
    '🟰': [
        'Cartel de Equales Pesados',
        ':heavy_equals_sign:',
        'Iguales',
        'Resultado',
        ':black:',
        'equivalencia',
        'igualdad',
        'matemáticas',
        'mates',
        'signo igual grueso'
    ],
    '♾️': [
        'Infinidad',
        ':infinity:',
        'Cartel Permanente de Papel',
        'ilimitado',
        'infinito',
        'siempre',
        'universal'
    ],
    '‼️': [
        'Marca de doble exclusión',
        ':double_exclamation_mark:',
        'Marca de doble exclusión roja',
        ':red:',
        '!!',
        'exclamación',
        'exclamación doble',
        'puntuación',
        'sorpresa'
    ],
    '⁉️': [
        'Marca de Exclamación de Pregunta',
        ':exclamation_question_mark:',
        'Marca de Exclamación Roja y Marca de Pregunta',
        ':red:',
        '!',
        '!?',
        '?',
        'exclamación',
        'exclamación e interrogación',
        'interrogación'
    ],
    '❓': [
        'Marca de Pregunta',
        ':question_mark:',
        'Marca de Pregunta Roja',
        'Ornamento de la pregunta negra',
        ':red:',
        '?',
        'interrogación',
        'interrogación roja',
        'pregunta',
        'puntuación',
        'signo de interrogación'
    ],
    '❔': [
        'Marca de pregunta blanca',
        ':white_question_mark:',
        ':question_mark:',
        'Ornamento de la pregunta blanca',
        ':white:',
        '?',
        'interrogación',
        'interrogación blanca',
        'pregunta',
        'puntuación'
    ],
    '❗': [
        'Marca de exclusión',
        ':exclamation_mark:',
        'Marca de Exclamación Roja',
        'Símbolo de marca de exclusión pesada',
        ':red:',
        '!',
        'exclamación',
        'exclamación roja',
        'puntuación',
        'signo de exclamación'
    ],
    '❕': [
        'Marca de exclusión blanca',
        ':white_exclamation_mark:',
        ':exclamation_mark:',
        'Ornamento de marca de exclusión blanca',
        ':white:',
        '!',
        'exclamación',
        'exclamación blanca',
        'puntuación'
    ],
    '⭕': [
        'Círculo rojo hueco',
        ':hollow_red_circle:',
        'Círculo',
        'Corregido',
        'Círculo Rojo',
        'Marca del círculo',
        'Círculo grande pesado',
        ':red:',
        'aro',
        'o',
        'rojo'
    ],
    '☑️': [
        'Caja con verificación',
        ':check_box_with_check:',
        'V',
        'Casilla',
        'Marcar como casilla',
        'Caja de votos con cheque',
        '✓',
        'casilla con marca de verificación',
        'marca',
        'selección',
        'verificación'
    ],
    '✔️': [
        'Marcar marca',
        ':check_mark:',
        'V',
        'Comprobar',
        'Marcar',
        'Checkmark',
        'Marca de verificación pesada',
        ':black:',
        '✓',
        'marca',
        'marca de verificación',
        'selección',
        'verificación'
    ],
    '❌': [
        'Marca cruzada',
        ':cross_mark:',
        'Cruzado',
        'X',
        ':red:',
        '×',
        'cancelar',
        'cruz',
        'marca de cruz',
        'marca de tachado',
        'tachar'
    ],
    '✅': [
        'Marcar botón',
        ':check_mark_button:',
        'V',
        'Marca verde',
        'Tick verde',
        'Marcar marca',
        'Marca pesada blanca',
        ':green:',
        '✓',
        'botón',
        'botón de marca de verificación',
        'marca',
        'selección',
        'verificación'
    ],
    '❎': [
        'Botón de marca cruzada',
        ':cross_mark_button:',
        'Cruzado',
        'X',
        'Marca X',
        'Marca cruz negativa cuadrada',
        ':green:',
        '×',
        'botón con marca de cruz',
        'casilla',
        'cruz',
        'marca'
    ],
    '#️⃣': [
        'Señal de Número de teclado',
        ':hash_key:',
        '#',
        'Clave Hash',
        'Etiqueta',
        'Octubre',
        'Llave de Libra',
        'Signo de número',
        ':blue:',
        'Teclas'
    ],
    '*️⃣': [
        'Teclas: *',
        ':asterisk:',
        'Gorro de teclas estrella',
        ':blue:',
        'Teclas'
    ],
    '0️⃣': [
        'Número 0',
        ':number_0:',
        'Keycap Digit Zero',
        '0',
        'cero',
        'tecla'
    ],
    '1️⃣': [
        'Número 1',
        ':number_1:',
        'Digito uno del tapón clave',
        '1',
        'tecla',
        'uno'
    ],
    '2️⃣': [
        'Número 2',
        ':number_2:',
        'Dígito de Teclado Dos',
        '2',
        'dos',
        'tecla'
    ],
    '3️⃣': [
        'Número 3',
        ':number_3:',
        'Digito del tapón de teclas tres',
        '3',
        'tecla',
        'tres'
    ],
    '4️⃣': [
        'Número 4',
        ':number_4:',
        'Cuatro dígitos del cabezal',
        '4',
        'cuatro',
        'tecla'
    ],
    '5️⃣': [
        'Número 5',
        ':number_5:',
        'Resumen clave de cinco dígitos',
        '5',
        'cinco',
        'tecla'
    ],
    '6️⃣': [
        'Número 6',
        ':number_6:',
        'Seis dígitos',
        '6',
        'seis',
        'tecla'
    ],
    '7️⃣': [
        'Número 7',
        ':number_7:',
        'Keycap Digit Seven',
        '7',
        'siete',
        'tecla'
    ],
    '8️⃣': [
        'Número 8',
        ':number_8:',
        'Digito del tapón del teclado Ocho',
        '8',
        'ocho',
        'tecla'
    ],
    '9️⃣': [
        'Número 9',
        ':number_9:',
        'Ninc dígito de gorra',
        '9',
        'nueve',
        'tecla'
    ],
    '🔟': [
        'Número 10',
        ':number_10:',
        'Keycap: 10',
        '10',
        'Digito del tapón angular diez',
        'Teclas'
    ],
    '🔠': [
        'Letras latinas mayúsculas',
        ':input_latin_uppercase:',
        'ABCD',
        'Mayúsculas',
        'Símbolo de entrada para letras mayúsculas',
        'Símbolo de entrada para letras de capital latinas',
        ':blue:',
        'letras'
    ],
    '🔡': [
        'Letras latinas minúsculas',
        ':input_latin_lowercase:',
        'abcd',
        'Minúsculas',
        'Símbolo de entrada para minúsculas',
        'Símbolo de entrada para letras pequeñas latinas',
        ':blue:',
        'letras'
    ],
    '🔢': [
        'Números',
        ':input_numbers:',
        '1234',
        'Numeric Input',
        'Símbolo de entrada para números',
        ':blue:',
        'dígitos'
    ],
    '🔣': [
        'Símbolo de entrada para Symbols',
        ':input_symbols:',
        'Símbolos',
        'Entrada del símbolo',
        ':blue:',
        '〒♪&%'
    ],
    '🔤': [
        'Alfabeto latino',
        ':input_latin_letters:',
        'abr',
        'Alfabeto',
        'Letras',
        'Símbolo de entrada para letras',
        'Símbolo de entrada para letras latinas',
        ':blue:',
        'ABC',
        'latino'
    ],
    '🅰️': [
        'Un botón (Tipo de sangre)',
        ':a_blood:',
        'Tipo de sangre A',
        'Letra A',
        'Carta de capital latino negativa A',
        ':red:',
        'A',
        'grupo',
        'sanguíneo',
        'tipo A'
    ],
    '🆎': [
        'Botón AB (Tipo de sangre)',
        ':ab_blood:',
        'Letras AB',
        'Tipo de sangre AB',
        'AB negativo cuadrado',
        ':red:',
        'AB',
        'grupo',
        'sanguíneo',
        'tipo AB'
    ],
    '🅱️': [
        'Botón B (Tipo de sangre)',
        ':b_blood:',
        'Letra B',
        'Tipo de sangre B',
        'Carta B de Capital latina con cuadrados negativos',
        ':red:',
        'B',
        'grupo',
        'sanguíneo',
        'tipo B'
    ],
    '🆑': [
        'Botón de CL',
        ':cl_button:',
        'Claro',
        'Borrar botón',
        'Señal de CL',
        'CL cuadrado',
        'Letras CL',
        ':red:',
        'borrar',
        'símbolo'
    ],
    '🆒': [
        'Botón de paja',
        ':cool_button:',
        'Plaza de la herramienta',
        'Señal de Cool',
        'Herramienta cuadrada',
        ':blue:',
        'botón',
        'cool',
        'mola'
    ],
    '🆓': [
        'Botón libre',
        ':free_button:',
        'Gratis',
        'Señal Gratis',
        ':blue:',
        'botón FREE',
        'símbolo gratis'
    ],
    'ℹ️': [
        'Información',
        ':info_button:',
        'Minúsculas I',
        'Información turística',
        'Fuente de información',
        ':blue:',
        'i'
    ],
    '🆔': [
        'Botón ID',
        ':id_button:',
        'ID',
        'Identificación',
        'Señal de identificación',
        'ID cuadrado',
        ':purple:',
        'identidad',
        'símbolo de identificación',
        'símbolo identidad'
    ],
    '🆕': [
        'Nuevo botón',
        ':new_button:',
        'Nuevo',
        'Nuevo cartel',
        'Nuevo cuadrado',
        ':blue:',
        'botón',
        'NEW'
    ],
    '🅾️': [
        'Botón O (Tipo de sangre)',
        ':0_blood:',
        'Tipo de sangre O',
        '0',
        'Carta Capital latina cuadrada negativa',
        'Letra O',
        ':red:',
        'grupo sanguíneo',
        'grupo sanguíneo tipo O',
        'o'
    ],
    '🆗': [
        'Botón OK',
        ':ok_button:',
        'OK',
        'Vale',
        'Cuadrado',
        'Firma OK',
        'Cuadrado bien',
        ':blue:',
        'botón'
    ],
    '🅿️': [
        'Botón P',
        ':p_button:',
        ':parking_sign:',
        'Cartel de estacionamiento',
        'Carta Capital latina cuadrada negativa',
        'Letra P',
        ':blue:',
        'aparcamiento',
        'p',
        'parking'
    ],
    '🆘': [
        'Botón SOS',
        ':sos_button:',
        'Señal del Distrito',
        'Emergencia',
        'SOS',
        'Señal SOS',
        'SOS cuadrados',
        'Ayuda',
        ':red:',
        'símbolo',
        'símbolo de socorro',
        'socorro'
    ],
    '🆙': [
        '¡Arriba! Botón',
        ':up_button:',
        'Subir de nivel',
        'Subir',
        'Firma',
        'Cuadrado con marca de exclusión',
        ':blue:',
        'arriba',
        'botón UP!',
        'información',
        'novedad',
        'símbolo',
        'up'
    ],
    '🆚': [
        'Botón Vs',
        ':vs_button:',
        'Vs cuadrados',
        ':orange:',
        'contra',
        'frente a',
        'símbolo',
        'versus',
        'vs'
    ],
    '🆖': [
        'Botón NG',
        ':ng_button:',
        'GNN cuadrado',
        'Sin signo bueno',
        'No Bueno',
        ':ng:',
        'Blooper',
        ':blue:',
        'botón',
        'ng',
        'nuevo'
    ],
    '🔴': [
        'Círculo Rojo',
        ':red_circle:',
        'Círculo rojo grande',
        ':red:',
        'círculo',
        'geometría',
        'rojo'
    ],
    '🟠': [
        'Círculo naranja',
        ':orange_circle:',
        'Círculo naranja grande',
        ':orange:',
        'círculo',
        'naranja'
    ],
    '🟡': [
        'Círculo amarillo',
        ':yellow_circle:',
        'Círculo Amarillo Grande',
        ':yellow:',
        'amarillo',
        'círculo'
    ],
    '🟢': [
        'Círculo verde',
        ':green_circle:',
        'Círculo verde grande',
        ':green:',
        'círculo',
        'verde'
    ],
    '🔵': [
        'Círculo azul',
        ':blue_circle:',
        'Círculo azul grande',
        ':blue:',
        'azul',
        'círculo',
        'geometría'
    ],
    '🟣': [
        'Círculo Morado',
        ':purple_circle:',
        'Círculo púrpura grande',
        ':purple:',
        'círculo',
        'lila',
        'morado',
        'púrpura'
    ],
    '🟤': [
        'Círculo marrón',
        ':brown_circle:',
        'Círculo marrón grande',
        ':brown:',
        'círculo',
        'marrón'
    ],
    '⚫': [
        'Círculo negro',
        ':black_circle:',
        'Círculo negro medio',
        ':black:',
        'círculo',
        'geometría'
    ],
    '⚪': [
        'Círculo blanco',
        ':white_circle:',
        'Círculo Blanco Medio',
        ':white:',
        'círculo',
        'geometría'
    ],
    '🟥': [
        'Plaza Roja',
        ':red_square:',
        'Cuadrado rojo grande',
        ':red:',
        'cuadrado',
        'rojo'
    ],
    '🟧': [
        'Cuadrado Naranja',
        ':orange_square:',
        'Cuadrado naranja grande',
        ':orange:',
        'cuadrado',
        'naranja'
    ],
    '🟨': [
        'Cuadrado amarillo',
        ':yellow_square:',
        'Cuadrado amarillo grande',
        ':yellow:',
        'amarillo',
        'cuadrado'
    ],
    '🟩': [
        'Cuadrado verde',
        ':green_square:',
        'Cuadrado verde grande',
        ':green:',
        'cuadrado',
        'verde'
    ],
    '🟦': [
        'Plaza Azul',
        ':blue_square:',
        'Cuadrado azul grande',
        ':blue:',
        'azul',
        'cuadrado'
    ],
    '🟪': [
        'Cuadrado morado',
        ':purple_square:',
        'Cuadrado púrpura grande',
        ':purple:',
        'cuadrado',
        'lila',
        'morado',
        'púrpura'
    ],
    '🟫': [
        'Cuadrado marrón',
        ':brown_square:',
        'Cuadrado marrón grande',
        ':brown:',
        'cuadrado',
        'marrón'
    ],
    '⬛': [
        'Cuadrado grande negro',
        ':black_large_square:',
        ':black:',
        'cuadrado',
        'cuadrado negro grande',
        'geometría',
        'negro'
    ],
    '⬜': [
        'Cuadrado grande blanco',
        ':white_large_square:',
        ':white:',
        'blanco',
        'cuadrado',
        'cuadrado blanco grande',
        'geometría'
    ],
    '◼️': [
        'Plaza Media Negra',
        ':black_medium_square:',
        ':black:',
        'cuadrado',
        'cuadrado negro mediano',
        'geometría',
        'negro'
    ],
    '◻️': [
        'Plaza Blanca Media',
        ':white_medium_square:',
        ':white:',
        'blanco',
        'cuadrado',
        'cuadrado blanco mediano',
        'geometría'
    ],
    '◾': [
        'Cuadrado pequeño mediano negro',
        ':black_medium_small_square:',
        ':black:',
        'cuadrado',
        'cuadrado negro mediano-pequeño',
        'geometría',
        'negro'
    ],
    '◽': [
        'Cuadrado pequeño mediano blanco',
        ':white_medium_small_square:',
        ':white:',
        'blanco',
        'cuadrado',
        'cuadrado blanco mediano-pequeño',
        'geometría'
    ],
    '▪️': [
        'Cuadrado pequeño negro',
        ':black_small_square:',
        ':black:',
        'cuadrado',
        'cuadrado negro pequeño',
        'geometría',
        'negro'
    ],
    '▫️': [
        'Cuadrado pequeño blanco',
        ':white_small_square:',
        ':white:',
        'blanco',
        'cuadrado',
        'cuadrado blanco pequeño',
        'geometría'
    ],
    '💠': [
        'Forma de diamante con un punto interior',
        ':diamond_shape_with_dot:',
        'Cutenacidad',
        'Flor de diamante',
        'Kawaii',
        'flor',
        'geometría',
        'rombo',
        'rombo con pétalo'
    ],
    '🔶': [
        'Diamante naranja grande',
        ':large_orange_diamond:',
        ':orange:',
        'geometría',
        'naranja',
        'rombo',
        'rombo naranja grande'
    ],
    '🔷': [
        'Diamante azul grande',
        ':large_blue_diamond:',
        ':blue:',
        'azul',
        'geometría',
        'rombo',
        'rombo azul grande'
    ],
    '🔸': [
        'Diamante Naranja pequeño',
        ':small_orange_diamond:',
        ':orange:',
        'geometría',
        'naranja',
        'rombo',
        'rombo naranja pequeño'
    ],
    '🔹': [
        'Diamante azul pequeño',
        ':small_blue_diamond:',
        ':blue:',
        'azul',
        'geometría',
        'rombo',
        'rombo azul pequeño'
    ],
    '🔺': [
        'Triángulo rojo apuntado',
        ':red_triangle_pointed_up:',
        'Triángulo rojo ascendente',
        ':red:',
        'geometría',
        'rojo',
        'triángulo',
        'triángulo hacia arriba rojo',
        'triángulo rojo hacia arriba'
    ],
    '🔻': [
        'Triángulo rojo punteado abajo',
        ':red_triangle_pointed_down:',
        'Triángulo rojo de punto de abajo',
        ':red:',
        'geometría',
        'rojo',
        'triángulo',
        'triángulo hacia abajo rojo',
        'triángulo rojo hacia abajo'
    ],
    '🔳': [
        'Botón cuadrado blanco',
        ':white_square_button:',
        ':white:',
        ':black:',
        'botón',
        'botón cuadrado con borde blanco',
        'cuadrado'
    ],
    '🔲': [
        'Botón cuadrado negro',
        ':black_square_button:',
        ':white:',
        ':black:',
        'botón',
        'botón cuadrado con borde negro',
        'cuadrado'
    ],
    '©️': [
        'Copyright',
        ':copyright:',
        ':c:',
        'Cartel de Copyright',
        'c',
        'símbolo'
    ],
    '®️': [
        'Registrado',
        ':registered:',
        ':r:',
        'Señal registrada',
        'marca registrada',
        'r',
        'símbolo de marca registrada'
    ],
    '™️': [
        'Marca',
        ':trade_mark:',
        ':tm:',
        'Señal de marca',
        'marca comercial',
        'símbolo de marca comercial'
    ],
    '🛅': [
        'Maletín izquierdo',
        ':left_luggage:',
        'Bag con clave',
        'Casilla Bloqueada',
        ':blue:',
        'consigna',
        'depósito',
        'equipaje',
        'servicio de equipaje en depósito'
    ],
    '🛄': [
        'Reclamo de maletas',
        ':baggage_claim:',
        ':blue:',
        'equipaje',
        'maleta',
        'recogida de equipajes'
    ],
    '🛃': [
        'Aduanas',
        ':customs:',
        ':blue:',
        'aduana'
    ],
    '🛂': [
        'Control de pasaporte',
        ':passport_control:',
        'Control del borde',
        ':blue:',
        'control',
        'control de pasaportes',
        'pasaportes'
    ],
    '🛜': [
        'Wifi',
        ':wireless:',
        ':wifi:',
        ':wi_fi:',
        'wi-fi',
        'wireless connection',
        ':blue:',
        'conexión',
        'inalámbrica',
        'internet',
        'red'
    ],
    '🚰': [
        'Símbolo de agua potable',
        ':potable_water_symbol:',
        'Sediento',
        'Grifo de agua',
        'Calabaza de agua',
        'agua',
        'potable'
    ],
    '🇦': [
        'Letra A',
        ':letter_a:',
        ':a:',
        'Carta A del indicador regional'
    ],
    '🇧': [
        'Letra B',
        ':letter_b:',
        ':b:',
        'Carta B del indicador regional'
    ],
    '🇨': [
        'Letra C',
        ':letter_c:',
        ':c:',
        'Carta C del indicador regional'
    ],
    '🇩': [
        'Letra D',
        ':letter_d:',
        ':d:',
        'Carta D del indicador regional'
    ],
    '🇪': [
        'Letra E',
        ':letter_e:',
        ':e:',
        'Carta E del símbolo regional del indicador'
    ],
    '🇫': [
        'Letra F',
        ':letter_f:',
        ':f:',
        'Carta F del indicador regional'
    ],
    '🇬': [
        'Letra G',
        ':letter_g:',
        ':g:',
        'Carta G del indicador regional'
    ],
    '🇭': [
        'Letra H',
        ':letter_h:',
        ':h:',
        'Carta H del símbolo regional del indicador'
    ],
    '🇮': [
        'Carta I',
        ':letter_i:',
        ':i:',
        'Carta de símbolos del indicador regional I'
    ],
    '🇯': [
        'Carta J',
        ':letter_j:',
        ':j:',
        'Indicador regional de símbolo J'
    ],
    '🇰': [
        'Letra K',
        ':letter_k:',
        ':k:',
        'Carta K del indicador regional'
    ],
    '🇱': [
        'Letra L',
        ':letter_l:',
        ':l:',
        'Carta L del indicador regional'
    ],
    '🇲': [
        'Letra M',
        ':letter_m:',
        ':m:',
        'Carta M del indicador regional'
    ],
    '🇳': [
        'Letra N',
        ':letter_n:',
        ':n:',
        'Carta N del indicador regional'
    ],
    '🇴': [
        'Letra O',
        ':letter_o:',
        ':o:',
        'Indicador regional de símbolo O'
    ],
    '🇵': [
        'Letra P',
        ':letter_p:',
        ':p:',
        'Carta P del símbolo del indicador regional'
    ],
    '🇶': [
        'Letra Q',
        ':letter_q:',
        ':q:',
        'Indicador regional de símbolo Q'
    ],
    '🇷': [
        'Letra R',
        ':letter_r:',
        ':r:',
        'Indicador regional de símbolo R'
    ],
    '🇸': [
        'Letra S',
        ':letter_s:',
        ':s:',
        'Carta S del símbolo regional del indicador'
    ],
    '🇹': [
        'Letra T',
        ':letter_t:',
        ':t:',
        'Carta T del indicador regional'
    ],
    '🇺': [
        'Carta U',
        ':letter_u:',
        ':u:',
        'Carta U del indicador regional'
    ],
    '🇻': [
        'Letra V',
        ':letter_v:',
        ':v:',
        'Símbolo del indicador regional V'
    ],
    '🇼': [
        'Letra W',
        ':letter_w:',
        ':w:',
        'Carta de símbolos del indicador regional W'
    ],
    '🇽': [
        'Letra X',
        ':letter_x:',
        ':x:',
        'Indicador Regional del símbolo X'
    ],
    '🇾': [
        'Letra Y',
        ':letter_y:',
        ':y:',
        'Carta Y del símbolo del indicador regional'
    ],
    '🇿': [
        'Letra Z',
        ':letter_z:',
        ':z:',
        'Indicador regional de símbolo Z'
    ],
    '💌': [
        'Carta de amor',
        ':love_letter:',
        'Sobre Corazón',
        'Nota del amor',
        'amor',
        'carta',
        'corazón',
        'correo'
    ],
    '🚮': [
        'Pon la Camada en su símbolo de lugar',
        ':put_litter_in_bing_sign:',
        'Camada en Señal de Papelera',
        'Coloca la Camada en la Basura',
        'Persona con Papelera',
        'basura',
        'papelera',
        'señal',
        'señal de usar papelera',
        'tirar la basura en la papelera'
    ],
    '♿': [
        'Silla de rueda',
        ':wheelchair_symbol:',
        'Batería Accesible',
        'acceso',
        'señal',
        'silla',
        'silla de ruedas',
        'símbolo',
        'símbolo de silla de ruedas'
    ],
    '🚹': [
        'Símbolo masculino',
        ':mens_symbol:',
        'Baño Mens',
        'Cuarto de baño masculino',
        'WC masculino',
        ':blue:',
        'aseo de caballeros',
        'aseo para hombres',
        'baño',
        'señal',
        'señal con un hombre',
        'servicio'
    ],
    '🚺': [
        'Símbolo de mujeres',
        ':womens_symbol:',
        'Baño femenino',
        'Familiar WC',
        ':purple:',
        ':pink:',
        'aseo de señoras',
        'baño',
        'señal',
        'señal con una mujer',
        'señal de aseo para mujeres',
        'servicio'
    ],
    '🚻': [
        'Baño',
        ':restroom:',
        'Señal de Bathroom',
        'Cartel de baño',
        'Señal WC',
        ':blue:',
        'aseos',
        'señal de aseos',
        'servicios',
        'wc'
    ],
    '🚼': [
        'Símbolo bebé',
        ':baby_symbol:',
        'Estación de cambio de bebé',
        'Símbolo de cambio de bebé',
        'Vivero',
        ':orange:',
        'bebé',
        'cambiar',
        'lactancia',
        'señal de bebé'
    ],
    '🚾': [
        'Closet de agua',
        ':wc:',
        'CR',
        'Baño WC',
        ':blue:',
        'aseos',
        'lavabo',
        'servicios',
        'WC'
    ],
    '⚠️': [
        'Señal de Advertencia',
        ':warning_sign:',
        'Símbolo de alerta',
        ':yellow:',
        'advertencia',
        'cuidado',
        'señal'
    ],
    '🚸': [
        'Descendientes',
        ':children_crossing:',
        'Chicos Cruzando',
        'Coincidiendo con la escuela',
        ':yellow:',
        'cruzando',
        'niños',
        'señal'
    ],
    '🔅': [
        'Símbolo bajo brillo',
        ':low_brightness_symbol:',
        'Botón oscuro',
        'Reducir brillo',
        'bajo',
        'brillo',
        'señal de brillo bajo',
        'tenue'
    ],
    '🔆': [
        'Símbolo de brillo alto',
        ':high_brightness_symbol:',
        'Aumentar brillo',
        'Botón brillante',
        'alto',
        'brillante',
        'brillo',
        'señal de brillo alto'
    ],
    '📳': [
        'Modo de vibración',
        ':vibration_mode:',
        'Corazón del teléfono',
        'Modo silencioso',
        ':orange:',
        'modo vibración',
        'móvil',
        'teléfono',
        'teléfono celular',
        'vibración'
    ],
    '📴': [
        'Teléfono móvil apagado',
        ':mobile_phone_off:',
        ':orange:',
        'apagado',
        'móvil',
        'teléfono',
        'teléfono celular'
    ],
    '〰️': [
        'Onda',
        'Guión ondulado',
        ':wave:',
        'guion',
        'marca de sonido largo',
        'ondulado'
    ],
    '💱': [
        'Cambio de moneda',
        ':currency_exchange:',
        'cambio',
        'cambio de divisas',
        'dinero',
        'divisa',
        'moneda'
    ],
    '💲': [
        'Cartel de Dólar Pesado',
        ':dollar_symbol:',
        'Dólar',
        'Cartel de Dólar',
        'dinero',
        'símbolo',
        'símbolo de dólar'
    ],
    '♻️': [
        'Símbolo de reciclaje universal negro',
        ':recycling_symbol:',
        'Reciclando símbolo',
        'Reciclar Logo',
        ':green:',
        'reciclaje',
        'reciclar',
        'señal',
        'símbolo de reciclaje',
        'símbolo universal de reciclaje sólido',
        'universal'
    ],
    '🔱': [
        'Emblema Tridente',
        ':trident_emblem:',
        'Pitchfork',
        'Tridente',
        'ancla',
        'emblema',
        'emblema de tridente'
    ],
    '📛': [
        'Insignia de nombre',
        ':name_badge:',
        'Tofu en fuego',
        'Nombre etiqueta',
        'Etiqueta de fuego',
        'etiqueta',
        'etiqueta identificativa',
        'nombre'
    ],
    '🔰': [
        'Símbolo japonés para principiantes',
        ':japanese_symbol_beginner:',
        'Marca de Shoshinsha',
        'Escudo verde amarillo',
        ':green:',
        ':yellow:',
        'amarillo',
        'japonés',
        'principiante',
        'símbolo japonés para principiante',
        'verde'
    ],
    '➰': [
        'Bucle rizado',
        ':curly_loop:',
        'Bucle de rizaje',
        'Bucle',
        'giro',
        'tirabuzón'
    ],
    '➿': [
        'Bucle doble de rizaje',
        ':double_curly_loop:',
        'Bucle de doble tiro',
        'Correo de voz',
        'bucle',
        'doble'
    ],
    '〽️': [
        'Marca de Alternación Parte',
        ':part_alternation_mark:',
        'M',
        'McDonales',
        'alternancia',
        'marca',
        'marca de alternancia'
    ],
    '✳️': [
        'Ocho Asterisco',
        ':eight_spoked_asterisk:',
        ':green:',
        '*',
        'asterisco',
        'asterisco de ocho puntas'
    ],
    '✴️': [
        'Ocho Estrella Negra Punteada',
        ':eight_pointed_star:',
        'Estrella Naranja',
        'Ocho Estrella Puntuada',
        ':orange:',
        '*',
        'estrella',
        'estrella de ocho puntas'
    ],
    '❇️': [
        'Chispa',
        ':sparkle:',
        ':green:',
        '*'
    ],
    'Ⓜ️': [
        'M circuitos',
        'Carta Mayúsculas Latina Circled M',
        ':circled_m:',
        'Metro',
        ':blue:',
        'círculo',
        'm',
        'm en círculo'
    ],
    '🈁': [
        'Señal de palabra japonesa aquí',
        'Squared Katakana Koko',
        ':japanese_here:',
        'Aquí',
        'Destino',
        ':blue:',
        '“aquí”',
        'ideograma japonés para "aquí"',
        'japonés',
        'katakana'
    ],
    '🈂️': [
        'Servicio Japonés de Firma o Carga de Servicio',
        'Squared Katakana Sa',
        ':japanese_service:',
        ':blue:',
        'cortesía',
        'ideograma japonés para "de cortesía"',
        'japonés',
        'katakana'
    ],
    '🈷️': [
        'Cantidad mensual de señal japonesa',
        'Ideógrafo unificado CJK cuadrado - 6708',
        ':japanese_monthly_amouny:',
        'Radical 74',
        '月',
        ':orange:',
        '“cantidad mensual”',
        'ideograma',
        'ideograma japonés para "cantidad mensual"',
        'japonés',
        'kanji'
    ],
    '🈶': [
        'Firma japonesa no libre de carga',
        'Ideógrafo-6709 unificado CJK cuadrado',
        ':japanese_own:',
        'Propio',
        '有',
        ':orange:',
        '“de pago”',
        'ideograma',
        'ideograma japonés para "de pago"',
        'japonés',
        'kanji'
    ],
    '🈯': [
        'Firma japonesa reservada',
        'Ideógrafo unificado CJK cuadrado - 6307',
        ':japanese_reserved:',
        'Punto de Dedo',
        '指',
        ':green:',
        'ideograma',
        'ideograma japonés para "reservado"',
        'japonés',
        'kanji',
        'reservado'
    ],
    '🉐': [
        'Firma japonesa de ganga',
        'Ventaja de Ideografía Circlada',
        ':japanese_acquire:',
        'Adquirir',
        '得',
        ':red:',
        'ganga',
        'ideograma',
        'ideograma japonés para "ganga"',
        'japonés',
        'kanji'
    ],
    '🈹': [
        'Descuento de firma japonesa',
        'Ideógrafo-5272 unificado CJK cuadrado',
        ':japanese_discount:',
        'Venta de Negocios',
        '割',
        ':red:',
        'descuento',
        'ideograma',
        'ideograma japonés para "descuento"',
        'japonés',
        'kanji'
    ],
    '🈚': [
        'Firma japonesa libre de carga',
        'Ideografía unificada CJK cuadrado 7121',
        ':japanese_lacking:',
        'Falta',
        '無',
        ':orange:',
        'gratis',
        'ideograma',
        'ideograma japonés para "gratis"',
        'japonés',
        'kanji'
    ],
    '🈲': [
        'Firma japonesa Prohibida',
        'Ideógrafo-7981 unificado CJK cuadrado',
        ':japanese_prohibited:',
        'Forbid',
        '禁',
        ':red:',
        'ideograma',
        'ideograma japonés para "prohibido"',
        'japonés',
        'kanji',
        'prohibido'
    ],
    '🉑': [
        'Firma japonesa aceptable',
        'Aceptar Ideograph Circled',
        ':japanese_accept:',
        'Aceptar',
        ':orange:',
        'aceptable',
        'ideograma',
        'ideograma japonés para "aceptable"',
        'japonés',
        'kanji'
    ],
    '🈸': [
        'Solicitud de firma japonesa',
        'Ideógrafo unificado CJK cuadrado 7533',
        ':japanese_application_form:',
        'Formulario de solicitud',
        'Mono',
        'Solicitud',
        '申',
        ':orange:',
        'aplicación',
        'ideograma',
        'ideograma japonés para "aplicación"',
        'japonés',
        'kanji'
    ],
    '🈴': [
        'Pasado de señalización japonesa (Grade)',
        'Ideógrafo-5408 unificado CJK cuadrado',
        ':japanese_agreement:',
        'Acuerdo',
        '合',
        ':red:',
        'aprobado',
        'ideograma',
        'ideograma japonés para "aprobado"',
        'japonés',
        'kanji'
    ],
    '🈳': [
        'Vacanza de signo japonés',
        'Ideografía unificada CJK cuadrado 7a7a',
        ':japanese_available:',
        'Vacío y disponible',
        '空',
        ':blue:',
        'ideograma',
        'ideograma japonés para "vacante"',
        'japonés',
        'kanji',
        'vacante'
    ],
    '㊗️': [
        'Enhorabuena por la firma japonesa',
        'Ideograph Circled Enhorabuena',
        ':japanese_congratulations:',
        ':red:',
        'enhorabuena',
        'ideograma',
        'ideograma japonés para "enhorabuena"',
        'japonés',
        'kanji'
    ],
    '㊙️': [
        'Ideográfico clandestino secreto',
        ':japanese_secret:',
        'Señal japonesa secreta',
        'Secreto',
        ':red:',
        'ideograma',
        'ideograma japonés para "secreto"',
        'japonés',
        'kanji'
    ],
    '🈺': [
        'Signo japonés abierto para negocios',
        'Ideógrafo unificado CJK cuadrado - 55b6',
        ':japanese_open_for_business:',
        'Trabajar',
        '営',
        ':orange:',
        'abierto',
        'ideograma',
        'ideograma japonés para "abierto"',
        'japonés',
        'kanji'
    ],
    '🈵': [
        'Firma japonesa completa de cumplimiento; sin vacío',
        'Ideografía unificada CJK cuadrado 6e80',
        ':japanese_full:',
        'Lleno',
        '満',
        ':red:',
        'completo',
        'ideograma',
        'ideograma japonés para "completo"',
        'japonés',
        'kanji'
    ],
    '🔘': [
        'Botón de radio',
        ':radio_button:',
        'botón',
        'botón de opción',
        'opción'
    ],
    '🛑': [
        'Señal de parada',
        ':stop_sign:',
        'Señal octagonal',
        ':red:',
        'octágono',
        'parada',
        'señal',
        'señal de stop',
        'stop'
    ],
    '⚕️': [
        'Símbolo médico',
        ':medical_symbol:',
        'Aesculapio',
        'Asklepios',
        'Barra de Asclepio',
        'Personal de Aesculapius',
        'asclepio',
        'esculapio',
        'medicina',
        'serpiente',
        'símbolo de medicina'
    ],
    '🛗': [
        'Actor',
        ':elevator:',
        ':lift:',
        'Ascensor',
        'accesibilidad',
        'elevador',
        'montacargas'
    ],
    '⚧️': [
        'Símbolo transgénero',
        ':transgender_sign:',
        'símbolo de transgénero',
        'transgénero'
    ],
    '♂️': [
        'Señal masculino',
        ':male_sign:',
        'Símbolo masculino',
        'Símbolo de Marte',
        'hombre',
        'signo',
        'signo masculino',
        'símbolo'
    ],
    '♀️': [
        'Cartel femenino',
        ':female_sign:',
        'Símbolo femenino',
        'Venus Symbol',
        'mujer',
        'signo',
        'signo femenino',
        'símbolo'
    ]
};
/*food and drinks*/
emojis_language[lang][6] = {
    '🍇': [
        'Uvas',
        ':grapes:',
        'Uva',
        ':purple:',
        'agracejo',
        'fruta',
        'racimo'
    ],
    '🍈': [
        'Melón',
        ':melon:',
        'Cantaloupe',
        'Corona',
        'Mezclón',
        'fruta'
    ],
    '🍉': [
        'Melón de agua',
        ':watermelon:',
        ':red:',
        'fruta',
        'sandía'
    ],
    '🍊': [
        'Mandarina',
        ':tangerine:',
        'Mandarin',
        ':orange:',
        'fruta',
        'naranja'
    ],
    '🍋': [
        'Limón',
        ':lemon:',
        'Limonada',
        ':yellow:',
        'cítrico',
        'citrón',
        'fruta'
    ],
    '🍌': [
        'Banano',
        ':banana:',
        'Plantano',
        ':yellow:',
        'banana',
        'fruta',
        'plátano'
    ],
    '🍍': [
        'Piña',
        ':pineapple:',
        'ananás',
        'fruta'
    ],
    '🥭': [
        'Mango',
        ':mango:',
        'fruta',
        'tropical'
    ],
    '🍎': [
        'Manzana Roja',
        ':red_apple:',
        ':apple:',
        'Manzana Roja Deliciosa',
        ':red:',
        'fruta',
        'manzana',
        'poma',
        'roja'
    ],
    '🍏': [
        'Manzana Verde',
        ':green_apple:',
        ':apple:',
        'Manzana Deliciosa de Oro',
        'Manzana de Granny Smith',
        ':green:',
        'fruta',
        'manzana',
        'poma',
        'verde'
    ],
    '🍐': [
        'Pera',
        ':pear:',
        'fruta',
        'perilla'
    ],
    '🍑': [
        'Piñón',
        ':peach:',
        'Abajo',
        'Bota',
        ':orange:',
        ':pink:',
        'durazno',
        'fruta',
        'melocotón'
    ],
    '🍒': [
        'Cerezas',
        ':cherry:',
        'Cereza',
        'Cereza salvaje',
        ':red:',
        'fruta',
        'guindas'
    ],
    '🍓': [
        'Armadura',
        ':strawberry:',
        ':red:',
        'fresa',
        'fresón',
        'fruta'
    ],
    '🥝': [
        'Fruta Kiwi',
        ':kiwi:',
        'Baya China',
        'Kiwi',
        'Kiwifruit',
        ':green:',
        'comida',
        'fruta'
    ],
    '🍅': [
        'Tomate',
        ':tomato:',
        ':red:',
        'ensalada',
        'fruta',
        'verdura'
    ],
    '🥥': [
        'Coco',
        ':coconut:',
        'Cocoanut',
        'palmera',
        'piña colada'
    ],
    '🥑': [
        'Aguacate',
        ':avocado:',
        ':green:',
        'comida',
        'fruta'
    ],
    '🍆': [
        'berenjena',
        ':eggplant:',
        ':aubergine:',
        'Aubergine',
        'Phalcon',
        'Vegador morado',
        ':purple:',
        'fruto',
        'verdura'
    ],
    '🥔': [
        'Potata',
        ':potato:',
        'Potato Horneado',
        'Potato de Idaho',
        'comida',
        'papa',
        'patata',
        'verdura'
    ],
    '🥕': [
        'Zanahoria',
        ':carrot:',
        ':orange:',
        'comida',
        'verdura'
    ],
    '🌽': [
        'Gema del maíz',
        ':ear_of_corn:',
        'Maíz',
        'Maíz en la cacerola',
        'espiga',
        'espiga de maíz',
        'mazorca',
        'mijo'
    ],
    '🌶️': [
        'Pimienta caliente',
        ':hot_pepper:',
        'Pimienta de Chile',
        'Picante',
        ':red:',
        'chile',
        'planta'
    ],
    '🥒': [
        'pepino',
        ':cucumber:',
        'Gherkin',
        'Pico',
        ':green:',
        'comida',
        'pepinillo',
        'verdura'
    ],
    '🥬': [
        'Verde frondoso',
        ':leafy_green:',
        'Choy de Bloque',
        'Col chino',
        'Cos Lettuce',
        'Lechuga Romana',
        'Verdes frondosos',
        ':green:',
        'bok choy',
        'col',
        'kale',
        'lechuga',
        'pak choi',
        'verdura de hoja verde'
    ],
    '🥦': [
        'Brócoli',
        ':broccoli:',
        ':green:',
        'col',
        'repollo'
    ],
    '🍋‍🟩': [
        'Lima',
        ':lime:',
        ':green:',
        'cítrico',
        'fruta',
        'tropical'
    ],
    '🫜': [
        'Túberculo comestible',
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
        'chirivía',
        'comida',
        'ensalada',
        'huerto',
        'nabo',
        'rábano',
        'raíz',
        'remolacha',
        'vegetariano',
        'verdura'
    ],
    '🍄': [
        'Seta',
        ':mushroom:',
        'Fragmento',
        'Toadstool',
        'champiñón',
        'hongo'
    ],
    '🍄‍🟫': [
        'Champiñón marrón',
        ':brown_mushroom:',
        'Mushroom',
        'Shroom',
        'Toadstool',
        ':brown:',
        'comida',
        'hongo',
        'naturaleza',
        'seta',
        'vegetal'
    ],
    '🥜': [
        'Cacahuetes',
        ':peanuts:',
        'Nueces',
        ':brown:',
        'cacahuete',
        'comida',
        'fruto seco',
        'verdura'
    ],
    '🌰': [
        'Castaño',
        ':chestnut:',
        'Acorno',
        'Nuez',
        ':brown:',
        'castaña',
        'fruto seco'
    ],
    '🍞': [
        'Papel',
        ':bread:',
        'Hoja de pan',
        ':brown:',
        'pan',
        'pan de molde',
        'rebanada',
        'tostada'
    ],
    '🥐': [
        'Cruasán',
        ':croissant:',
        ':brown:',
        'bollo',
        'comida',
        'croissant',
        'francés'
    ],
    '🥖': [
        'Barbilla de Baguette',
        ':baguette_bread:',
        'Panilla francesa',
        'Bagueta',
        ':brown:',
        'baguete',
        'baguette',
        'barra',
        'comida',
        'francés',
        'pan'
    ],
    '🥨': [
        'Bretzel',
        ':pretzel:',
        ':brown:',
        'galleta salada',
        'pretzel'
    ],
    '🥯': [
        'Báñel',
        ':bagel:',
        ':brown:',
        'bagel',
        'bocadillo',
        'pan',
        'panadería'
    ],
    '🥞': [
        'Pantalones',
        ':pancakes:',
        'Crepes',
        'Pastel',
        ':yellow:',
        'comida',
        'dulce',
        'pancakes',
        'postre',
        'tortita',
        'tortitas'
    ],
    '🧀': [
        'Cuña de Queso',
        ':cheese_wedge:',
        'Queso',
        ':yellow:',
        'cuña',
        'trozo'
    ],
    '🍖': [
        'Carne en hueso',
        ':meat_on_bone:',
        'BBQ',
        'Barbacoa',
        'Carne de manga',
        ':red:',
        'carne',
        'carne con hueso',
        'hueso',
        'restaurante'
    ],
    '🍗': [
        'Muslo de pollo',
        ':poultry_leg:',
        'Batería',
        'Pata de Pavo',
        ':red:',
        'muslo',
        'pollo',
        'restaurante'
    ],
    '🥩': [
        'Corte de carne',
        ':cut_of_meat:',
        'Carne',
        'Filete',
        ':red:',
        'chuleta'
    ],
    '🥓': [
        'Bacón',
        ':bacon:',
        'Rashers',
        ':red:',
        'bacon',
        'beicon',
        'carne',
        'comida',
        'panceta'
    ],
    '🍔': [
        'Hamburguesa',
        ':hamburger:',
        'Cheeseburger',
        'burger'
    ],
    '🍟': [
        'Fritas francesas',
        ':french_fries:',
        'Fichas',
        'Vela',
        'Vitas de McDonalds',
        ':yellow:',
        'papas fritas',
        'patatas',
        'patatas fritas',
        'restaurante'
    ],
    '🍕': [
        'Pizza',
        ':pizza:',
        'Pizza Pepperoni',
        'Rebanada de pizza',
        ':red:',
        'porción',
        'restaurante'
    ],
    '🌭': [
        'Perro caliente',
        ':hot_dog:',
        'Perro Acceso',
        'Salchicha',
        ':red:',
        'perrito',
        'perrito caliente'
    ],
    '🥪': [
        'Sándwich',
        ':sandwich:',
        'bocadillo',
        'bocata',
        'emparedado'
    ],
    '🌮': [
        'Taco',
        ':taco:',
        'comida',
        'mexicano'
    ],
    '🌯': [
        'Burrito',
        ':burrito:',
        'Envoltura',
        'comida',
        'mexicano',
        'tex mex',
        'wrap'
    ],
    '🥙': [
        'Pan relleno',
        ':stuffed_flatbread:',
        'Doner Kebab',
        'Gyro',
        'Shawarma',
        'Pita Sandwich',
        'comida',
        'durum',
        'falafel',
        'kebab',
        'pan de pita'
    ],
    '🍳': [
        'Cocina',
        ':cooking:',
        'Desayuno',
        'Huevo Frito',
        'Pan freír',
        'cocinar',
        'freír',
        'huevo',
        'sartén'
    ],
    '🥘': [
        'Suavizado de comida',
        ':shallow_pan_of_food:',
        'Paella',
        'Pan de comida',
        'arroz',
        'comida'
    ],
    '🍲': [
        'Pozo de Comida',
        ':pot_of_food:',
        'Boco de comida',
        'Sopa',
        'Quemado',
        'comida de olla',
        'olla de comida',
        'puchero',
        'restaurante'
    ],
    '🥣': [
        'Arco con cuchara',
        ':bowl_with_spoon:',
        'Ballón de basura',
        'cereal',
        'cuenco con cuchara',
        'desayuno'
    ],
    '🥗': [
        'Ensalada verde',
        ':green_salad:',
        'Ensalada',
        ':green:',
        'bol',
        'comida',
        'verde'
    ],
    '🍿': [
        'Palomitas',
        ':popcorn:',
        'Maíz poblado',
        'maíz'
    ],
    '🧂': [
        'Sal',
        ':salt:',
        'Contaminador de sal',
        ':white:',
        'condimento',
        'salero'
    ],
    '🥫': [
        'Alimento en lata',
        ':canned_food:',
        'Lata de Comida',
        'Lata de estaño',
        'Alimento de ceniza',
        'comida enlatada',
        'conserva',
        'lata'
    ],
    '🍱': [
        'Caja de Bento',
        ':bento_box:',
        'Caja de Lunch',
        'bento',
        'caja',
        'comida',
        'restaurante'
    ],
    '🍘': [
        'Cracker de arroz',
        ':rice_cracker:',
        'Cracker',
        'arroz',
        'galleta',
        'galleta de arroz'
    ],
    '🍙': [
        'Bola de arroz',
        ':rice_ball:',
        'Onigiri',
        'arroz',
        'japonés',
        'restaurante'
    ],
    '🍚': [
        'Arroz cocinado',
        ':cooked_rice:',
        'Arroz hervido',
        'Arroz',
        'Arco de Arroz',
        'Arroz al vapor',
        'arroz cocido',
        'restaurante'
    ],
    '🍛': [
        'Arroz de Curry',
        ':curry_rice:',
        'Rayo',
        'Comida india',
        'Curry y arroz',
        'arroz',
        'arroz con curry',
        'curry',
        'restaurante'
    ],
    '🍜': [
        'Ballón en vapor',
        ':steaming_bowl:',
        'Niños',
        'Noodles con Chopsticks',
        'Ramen',
        'fideos calientes',
        'fideos chinos',
        'fideos ramen',
        'tazón de fideos'
    ],
    '🍝': [
        'Espagueti',
        ':spaghetti:',
        'Pasta',
        'restaurante'
    ],
    '🍠': [
        'Potato Dulce Tostado',
        ':roasted_sweet_potato:',
        'Potato Dulce',
        'Yam',
        'asada',
        'papa asada',
        'patata',
        'restaurante'
    ],
    '🍢': [
        'Odín',
        ':oden:',
        'Kebab',
        'Pinchazo',
        'brocheta',
        'japonés',
        'marisco',
        'oden',
        'pincho'
    ],
    '🍣': [
        'Sushi',
        ':sushi:',
        'Sashimi',
        'Madera marina',
        ':pink:',
        'restaurante'
    ],
    '🍤': [
        'Camarón Frito',
        ':fried_shrimp:',
        'Dibujo Frito',
        'Camarón Tempura',
        'frito',
        'gamba',
        'gamba frita',
        'restaurante'
    ],
    '🍥': [
        'Pastel de pescado con remolino',
        ':fish_cake_with_swirl:',
        'Pez pastel',
        'Pink Swirl',
        'comida japonesa',
        'pastel',
        'pastel de pescado japonés',
        'pescado'
    ],
    '🥮': [
        'Pastel de la Luna',
        ':moon_cake:',
        'Pastel Lunar',
        'festival',
        'luna',
        'otoño',
        'pastel de luna',
        'yuebing'
    ],
    '🍡': [
        'Dango',
        ':dango:',
        'Insertar palo',
        'Bolas blancas verdes rosas',
        'japonés',
        'pincho',
        'postre',
        'restaurante'
    ],
    '🥟': [
        'Dumpling',
        ':dumpling:',
        'Empanada',
        'Pierogi',
        'comida',
        'gyōza',
        'jiaozi',
        'masa'
    ],
    '🥠': [
        'Galleta de la Fortuna',
        ':fortune_cookie:',
        'adivinación',
        'profecía',
        'superstición'
    ],
    '🥡': [
        'Caja de Takeout',
        ':takeout_box:',
        'Caja de comida china',
        'Oyster Pail',
        'caja para llevar',
        'recipiente para llevar',
        'restaurante'
    ],
    '🍦': [
        'Helado suave',
        ':soft_ice_cream:',
        'Sr. Whippy',
        'Servir suave',
        'cucurucho',
        'cucurucho de helado',
        'dulce',
        'helado',
        'helado de cucurucho',
        'restaurante'
    ],
    '🍧': [
        'Hielo afilado',
        ':shaved_ice:',
        'Cono de nieve',
        'granizado hawaiano',
        'helado',
        'hielo',
        'postre',
        'raspado'
    ],
    '🍨': [
        'Helado',
        ':ice_cream:',
        'Arco de Helado',
        'Insertar',
        'postre',
        'sorbete'
    ],
    '🍩': [
        'Castaña',
        ':doughnut:',
        'Donut',
        'berlina',
        'dónut',
        'pastel',
        'rosquilla'
    ],
    '🍪': [
        'Galleta',
        ':cookie:',
        'Biscuito',
        'Galleta de Chip de Chocolate',
        ':brown:',
        'dulce',
        'pasta',
        'postre'
    ],
    '🎂': [
        'Pastel de cumpleaños',
        ':birthday_cake:',
        'Cumpleaños',
        'Pastel',
        'Pastel con velas',
        'celebración',
        'tarta',
        'tarta de cumpleaños'
    ],
    '🍰': [
        'Pastel corto',
        ':shortcake:',
        'Pastel',
        'Pieza de pastel',
        'Tarta corta de paja',
        'pedazo de tarta',
        'restaurante',
        'tarta',
        'trozo de tarta'
    ],
    '🧁': [
        'Torta',
        ':cupcake:',
        'Pastel de Hadas',
        'cupcake',
        'dulce',
        'magdalena',
        'repostería'
    ],
    '🥧': [
        'Pastel',
        ':pie:',
        'masa',
        'relleno'
    ],
    '🍫': [
        'Barra de chocolate',
        ':chocolate_bar:',
        'Barra de caramelo',
        'Chocolate',
        ':brown:',
        'barra',
        'restaurante',
        'tableta',
        'tableta de chocolate'
    ],
    '🍬': [
        'Caramelo',
        ':candy:',
        'Ligero',
        'Dulce',
        'chuche',
        'chuchería',
        'golosina'
    ],
    '🍭': [
        'Piruleta',
        ':lollipop:',
        'Sucesor',
        'chuche',
        'chuchería',
        'dulce',
        'golosina'
    ],
    '🍮': [
        'Custardos',
        ':custard:',
        'Creme Caramel',
        'Insertar',
        'Flan',
        'Pudido',
        'dulce',
        'postre',
        'pudding'
    ],
    '🍯': [
        'Maceta de miel',
        ':honey_pot:',
        'Miel',
        'Jarra',
        ':yellow:',
        'dulce',
        'tarro',
        'tarro de miel'
    ],
    '🍼': [
        'Botella bebé',
        ':baby_bottle:',
        'Alimentación de Bottle',
        'bebé',
        'bibe',
        'biberón',
        'bibi',
        'botella',
        'leche'
    ],
    '🥛': [
        'Cristal de leche',
        ':glass_of_milk:',
        'Leche',
        ':white:',
        'bebida',
        'vaso',
        'vaso de leche'
    ],
    '☕': [
        'Bebida caliente',
        ':hot_beverage:',
        'Coffé',
        'Espresso',
        'Chocolate caliente',
        'Té',
        'bebida',
        'café',
        'caliente'
    ],
    '🍵': [
        'Teacup sin manos',
        ':green_tea:',
        'Té verde',
        'Matcha',
        'Té verde Matcha',
        ':green:',
        'bebida',
        'taza',
        'tazón de té',
        'té'
    ],
    '🍶': [
        'Sake',
        ':sake:',
        'Botella',
        'Vino de arroz',
        'Botella de Sake y Copa',
        'bar',
        'bebida',
        'restaurante',
        'tazón'
    ],
    '🍾': [
        'Botella con Corcho Poblador',
        ':champagne:',
        'Celebración',
        'Champagne',
        'Vino Chispeante',
        'bar',
        'beber',
        'botella',
        'botella descorchada',
        'cava',
        'corcho'
    ],
    '🍷': [
        'Cristal de Vino',
        ':wine_glass:',
        'Alcohol',
        'Vino rojo',
        'Vino',
        'bar',
        'bebida',
        'copa',
        'copa de vino',
        'vaso'
    ],
    '🍸': [
        'Cristal coco',
        ':cocktail_glass:',
        'Cola',
        'Martini',
        'bar',
        'cóctel',
        'copa',
        'copa de cóctel',
        'restaurante'
    ],
    '🍹': [
        'Bebida tropical',
        ':tropical_drink:',
        'Mazo de fruta',
        'Bebida Tiki',
        'bar',
        'bebida',
        'restaurante',
        'tropical'
    ],
    '🍺': [
        'Jarra de cerveza',
        ':beer_mug:',
        'Cerveza',
        'Cerveza Stein',
        ':yellow:',
        'bar',
        'jarra',
        'restaurante'
    ],
    '🍻': [
        'Mugs de cerveza de engranaje',
        ':clinking_beer_mugs:',
        'Cervezas',
        'Saludos',
        'bar',
        'cerveza',
        'jarra',
        'jarras',
        'jarras de cerveza brindando',
        'restaurante'
    ],
    '🥂': [
        'Gafas de enlace',
        ':clinking_glasses:',
        'Celebración',
        'Vidrios de Champagne',
        'Saludos',
        'bebida',
        'brindar',
        'brindis',
        'copa',
        'copas brindando'
    ],
    '🥃': [
        'Cristal Tumbler',
        ':tumbler_glass:',
        'Coronel',
        'Liquor',
        'Rum',
        'Whisky',
        'chupito',
        'copa',
        'licor',
        'vaso',
        'vaso de whisky'
    ],
    '🥤': [
        'Copa con Straw',
        ':cup_with_straw:',
        'Batido',
        'Suavizado',
        'Pop Soda',
        'Bebida suave',
        'refresco',
        'vaso con pajita',
        'zumo'
    ],
    '🥢': [
        'Palillos',
        ':chopsticks:',
        'cubiertos',
        'hashi'
    ],
    '🍽️': [
        'Forja y cuchillo con placa',
        ':fork_and_knife_with_plate:',
        'Cena',
        ':white:',
        ':gray:',
        ':grey:',
        'cuchillo',
        'cuchillo y tenedor con un plato',
        'plato',
        'restaurante',
        'tenedor'
    ],
    '🍴': [
        'Fork y cuchillo',
        ':fork_and_knife:',
        'Cubertería',
        'Cuchillo y bifurcación',
        'Vajilla',
        ':gray:',
        ':grey:',
        'cuchillo',
        'restaurante',
        'tenedor',
        'tenedor y cuchillo'
    ],
    '🥄': [
        'Cuchara',
        ':spoon:',
        ':gray:',
        ':grey:',
        'cubiertos',
        'cucharilla'
    ],
    '🧄': [
        'Ajo',
        ':garlic:',
        'condimento',
        'vampiro'
    ],
    '🧅': [
        'Aceite',
        ':onion:',
        'cebolla',
        'condimento',
        'llorar'
    ],
    '🧇': [
        'Gofre',
        ':waffle:',
        'waffle'
    ],
    '🧆': [
        'Falafel',
        ':falafel:',
        'albóndiga',
        'garbanzo'
    ],
    '🧈': [
        'Mezcladora',
        ':butter:',
        'lácteo',
        'mantequilla'
    ],
    '🦪': [
        'Ostra',
        ':oyster:',
        'buceo',
        'perla'
    ],
    '🧃': [
        'Caja de bebida',
        ':beverage_box:',
        'Caja de jugo',
        'brick',
        'cartón',
        'envase',
        'tetrabrik',
        'zumo'
    ],
    '🧉': [
        'Bebida de Mate',
        ':mate_drink:',
        'Chimarrao',
        'Cimarrón',
        'Mate de Yerba',
        'bebida',
        'infusión',
        'mate'
    ],
    '🫒': [
        'Oliva',
        ':olive:',
        ':green:',
        'aceituna',
        'aperitivo',
        'comida'
    ],
    '🫐': [
        'Arándanos',
        ':blueberries:',
        ':blue:',
        'arándano',
        'azul',
        'baya',
        'frutos del bosque',
        'mirtilo'
    ],
    '🫑': [
        'Pimienta de Campanilla',
        ':bell_pepper:',
        ':green:',
        'ají',
        'chile',
        'morrón',
        'pimiento',
        'rojo',
        'verdura'
    ],
    '🫓': [
        'Pan plano',
        ':flatbread:',
        'arepa',
        'naan',
        'pan sin levadura',
        'pita',
        'tortilla'
    ],
    '🫔': [
        'Tamal',
        ':tamale:',
        'mejicano',
        'mexicano',
        'wrap'
    ],
    '🫕': [
        'Fondue',
        ':fondue:',
        'chocolate',
        'olla',
        'queso',
        'suizo'
    ],
    '🧋': [
        'Té de burbuja',
        ':boba:',
        'Boba',
        'bubble tea',
        'burbuja',
        'leche',
        'perla',
        'té',
        'té de burbujas'
    ],
    '🧊': [
        'Cubo de hielo',
        ':ice_cube:',
        'cubito de hielo',
        'frío',
        'iceberg'
    ],
    '🫘': [
        'Alubias',
        'Flatulence',
        ':beans:',
        'Judías de Coffee',
        'Spill the beans',
        'comida',
        'habichuela roja',
        'habichuelas',
        'judía roja',
        'judías',
        'legumbre'
    ],
    '🫗': [
        'Vertiendo líquido',
        ':puring_liquid:',
        'Vertiendo Bebida',
        'Agua',
        'bebida',
        'derramar',
        'líquido derramándose',
        'vacío',
        'vaso',
        'verter'
    ]
};
/*flags*/
emojis_language[lang][7] = {
    '🏁': [
        'Bandera Codificada',
        ':chequered_flag:',
        'Bandera comprobada',
        'Girl de cuadrícula',
        'Bandera de carrera',
        ':black:',
        ':white:',
        'bandera',
        'bandera de cuadros',
        'carreras',
        'cuadros',
        'deporte',
        'motor'
    ],
    '🚩': [
        'Bandera triangular',
        ':triangular_flag:',
        'Marcar en polo',
        'Bandera Roja',
        'Bandera triangular en poste',
        ':red:',
        'bandera',
        'bandera de localización triangular',
        'bandera informativa de localización',
        'localización'
    ],
    '🎌': [
        'Banderas Cruzadas',
        ':crossed_flags:',
        'Dos banderas',
        'banderas',
        'celebración',
        'japón'
    ],
    '🏴': [
        'Bandera Negra',
        ':black_flag:',
        'Bandera Negra ondulada',
        ':black:',
        'bandera',
        'negra',
        'ondear'
    ],
    '🏳️': [
        'Bandera blanca',
        ':white_flag:',
        'Bandera Blanca ondulando',
        ':white:',
        'bandera',
        'blanca',
        'ondear'
    ],
    '🏳️‍🌈': [
        'Bandera Arco Rainarco',
        ':rainbow_flag:',
        'Pride Flag',
        'LGBT',
        'LGBTQIA+',
        'Gay',
        'Transgénero',
        'Lesbian',
        'Asexual',
        'Queer',
        'arcoíris',
        'bandera',
        'bandera del arcoíris'
    ],
    '🏳️‍⚧️': [
        'Bandera de transgénero',
        ':transgender_flag:',
        'Bandera Azul, Pink y Blanco',
        'Bandera Trans',
        'Blue',
        'Pink',
        'azul',
        'bandera',
        'blanco',
        'LGTB',
        'rosa',
        'transgénero'
    ],
    '🏴‍☠️': [
        'Bandera pirata',
        ':pirate_flag:',
        'Roger Jolly',
        ':black:',
        'Corsair',
        'Privateer',
        'Buccaneer',
        'botín',
        'Jolly Roger',
        'pirata',
        'tesoro'
    ],
    '🇺🇳': [
        'Bandera de las Naciones Unidas',
        ':un:',
        'Bandera: Naciones Unidas',
        'Bandera'
    ],
    '🇪🇺': [
        'Bandera de la Unión Europea',
        ':eu:',
        'Bandera: Unión Europea',
        'EU Flag',
        'Bandera'
    ],
    '🇦🇨': [
        'Bandera de la Isla de Ascensión',
        ':ac:',
        'Bandera'
    ],
    '🇦🇩': [
        'Bandera de Andorra',
        ':ad:',
        'Andorran Flag',
        'Bandera'
    ],
    '🇦🇪': [
        'Bandera de Emiratos Árabes Unidos',
        ':ae:',
        'Emirati Flag',
        'Bandera UAE',
        'Bandera'
    ],
    '🇦🇫': [
        'Bandera de Afganistán',
        ':af:',
        'Afghan Flag',
        'Bandera'
    ],
    '🇦🇬': [
        'Bandera de Antigua y Barbuda',
        ':ag:',
        'Bandera'
    ],
    '🇦🇮': [
        'Bandera de Anguila',
        ':ai:',
        'Bandera'
    ],
    '🇦🇱': [
        'Bandera de Albania',
        ':al:',
        'Bandera albanesa',
        'Bandera'
    ],
    '🇦🇲': [
        'Bandera de Armenia',
        ':am:',
        'Bandera'
    ],
    '🇦🇴': [
        'Bandera de Angola',
        ':ao:',
        'Bandera'
    ],
    '🇦🇶': [
        'Bandera de la Antártida',
        ':aq:',
        'Bandera Antártica',
        'Bandera'
    ],
    '🇦🇷': [
        'Bandera de Argentina',
        ':ar:',
        'Bandera argentina',
        'Bandera'
    ],
    '🇦🇸': [
        'Bandera de Samoa Americana',
        ':as:',
        'American Samoan Flag',
        'Bandera'
    ],
    '🇦🇹': [
        'Bandera de Austria',
        ':at:',
        'Austrian Flag',
        'Bandera'
    ],
    '🇦🇺': [
        'Bandera de Australia',
        ':au:',
        'Bandera australiana',
        'Bandera'
    ],
    '🇦🇼': [
        'Bandera de Aruba',
        ':aw:',
        'Bandera Arubana',
        'Bandera'
    ],
    '🇦🇽': [
        'Bandera de las Islas Tierras',
        ':ax:',
        'Bandera de tierra',
        'Bandera'
    ],
    '🇦🇿': [
        'Marca de baiyano',
        ':az:',
        'Bandera del azaí',
        'Bandera'
    ],
    '🇧🇦': [
        'Bandera de Bosnia y Herzegovina',
        ':ba:',
        'Bandera'
    ],
    '🇧🇧': [
        'Bandera de Barbados',
        ':bb:',
        'Bandera de Barbadia',
        'Bandera Bajan',
        'Bandera'
    ],
    '🇧🇩': [
        'Bandera de Bangladesh',
        ':bd:',
        'Bangladeshi Flag',
        'Bandera'
    ],
    '🇧🇪': [
        'Bandera de Bélgica',
        ':be:',
        'Bandera belga',
        'Bandera'
    ],
    '🇧🇫': [
        'Bandera de Burkina Faso',
        ':bf:',
        'Bandera de Burkinabe',
        'Bandera'
    ],
    '🇧🇬': [
        'Bandera de Bulgaria',
        ':bg:',
        'Bandera Búlgara',
        'Bandera'
    ],
    '🇧🇭': [
        'Bandera de Bahrein',
        ':bh:',
        'Bandera de Bahrani',
        'Bandera Bahrainiana',
        'Bandera'
    ],
    '🇧🇮': [
        'Marca de Burundi',
        ':bi:',
        'Burundian Flag',
        'Bandera'
    ],
    '🇧🇯': [
        'Marca de Benin',
        ':bj:',
        'Bandera benina',
        'Bandera'
    ],
    '🇧🇱': [
        'Bandera de San Bartolomé',
        ':bl:',
        'Bandera: San Bartolomé',
        'Bandera'
    ],
    '🇧🇲': [
        'Bandera de Bermudas',
        ':bm:',
        'Bermudan Flag',
        'Bandera'
    ],
    '🇧🇳': [
        'Bandera de Brunei',
        ':bn:',
        'Bandera de Bruneo',
        'Bandera'
    ],
    '🇧🇴': [
        'Bandera de Bolivia',
        ':bo:',
        'Bolivian Flag',
        'Bandera'
    ],
    '🇧🇶': [
        'Bandera de los Países Bajos del Caribe',
        ':bq:',
        'Bonaire',
        'Bandera'
    ],
    '🇧🇷': [
        'Bandera de Brasil',
        ':br:',
        'Bandera brasileña',
        'Bandera'
    ],
    '🇧🇸': [
        'Bandera de Bahamas',
        ':bs:',
        'Bandera de Bahamia',
        'Bandera'
    ],
    '🇧🇹': [
        'Bandera de Bhutan',
        ':bt:',
        'Bandera Bhutanesa',
        'Bandera'
    ],
    '🇧🇻': [
        'Bandera de la Isla Bouvet',
        ':bv:',
        'Bandera: Isla Bouvet',
        'Bandera'
    ],
    '🇧🇼': [
        'Bandera de Botsuana',
        ':bw:',
        'Batswana Flag',
        'Bandera'
    ],
    '🇧🇾': [
        'Bandera de Bielorrusia',
        ':by:',
        'Bandera bielorrusa',
        'Bandera'
    ],
    '🇧🇿': [
        'Bandera de Belice',
        ':bz:',
        'Bandera'
    ],
    '🇨🇦': [
        'Bandera de Canadá',
        'Bandera canadiense',
        ':ca:',
        'Bandera'
    ],
    '🇨🇨': [
        'Bandera de los Cocos (Keeling)',
        ':cc:',
        'Bandera'
    ],
    '🇨🇩': [
        'Bandera: República Democrática del Congo',
        ':cd:',
        'Bandera'
    ],
    '🇨🇫': [
        'Bandera de la República Centroafricana',
        ':cf:',
        'Bandera Centroafricana',
        'Bandera'
    ],
    '🇨🇬': [
        'Bandera del Congo - Brasil',
        ':cg:',
        'Bandera'
    ],
    '🇨🇭': [
        'Bandera de Suiza',
        ':ch:',
        'Cruz Roja',
        'Bandera suiza',
        'Bandera'
    ],
    '🇨🇮': [
        'Bandera de Costa de Marfil',
        ':ci:',
        'Flag: Côte d’Ivoire',
        'Bandera'
    ],
    '🇨🇰': [
        'Bandera de Islas Cook',
        ':ck:',
        'Bandera de Cook Islander',
        'Bandera'
    ],
    '🇨🇱': [
        'Bandera de Chile',
        ':cl:',
        'Bandera chilena',
        'Bandera'
    ],
    '🇨🇲': [
        'Bandera de Camerún',
        ':cm:',
        'Bandera'
    ],
    '🇨🇳': [
        'Bandera de China',
        ':cn:',
        'Bandera China',
        'Bandera'
    ],
    '🇨🇴': [
        'Bandera de Colombia',
        ':co:',
        'Bandera colombiana',
        'Bandera'
    ],
    '🇨🇵': [
        'Bandera de la isla de Clipperton',
        ':cp:',
        'Bandera: Isla Clipperton',
        'Bandera'
    ],
    '🇨🇷': [
        'Bandera de Costa Rica',
        ':cr:',
        'Bandera costarricense',
        'Bandera'
    ],
    '🇨🇺': [
        'Bandera de Cuba',
        ':cu:',
        'Bandera cubana',
        'Bandera'
    ],
    '🇨🇻': [
        'Bandera de Cabo Verde',
        ':cv:',
        'Bandera de Cabo Verdiano',
        'Bandera'
    ],
    '🇨🇼': [
        'Bandera de Curacao',
        ':cw:',
        'Curaçaoan Flag',
        'Bandera'
    ],
    '🇨🇽': [
        'Bandera de la isla de Navidad',
        ':cx:',
        'Bandera'
    ],
    '🇨🇾': [
        'Bandera de Chipre',
        ':cy:',
        'Bandera chipriota',
        'Bandera'
    ],
    '🇨🇿': [
        'Bandera de la República Checa',
        ':cz:',
        'Bandera checa',
        'Bandera'
    ],
    '🇩🇪': [
        'Bandera de Alemania',
        ':de:',
        'Bandera de Deutsch',
        'Bandera alemana',
        'Bandera'
    ],
    '🇩🇬': [
        'Bandera de Diego García',
        ':dg:',
        'Bandera: Diego García',
        'Bandera'
    ],
    '🇩🇯': [
        'Bandera de Djibouti',
        ':dj:',
        'Djibouti Flag',
        'Djiboutian Flag',
        'Bandera'
    ],
    '🇩🇰': [
        'Bandera de Dinamarca',
        ':dk:',
        'Bandera danesa',
        'Bandera'
    ],
    '🇩🇲': [
        'Bandera de Dominica',
        ':dm:',
        'Bandera'
    ],
    '🇩🇴': [
        'Bandera de la República Dominicana',
        ':do:',
        'Bandera Dom Rep',
        'Bandera Dominicana',
        'Bandera'
    ],
    '🇩🇿': [
        'Bandera de Argelia',
        ':dz:',
        'Algerian Flag',
        'Bandera'
    ],
    '🇪🇦': [
        'Marca de Ceuta y Melilla',
        ':ea:',
        'Marca de Melilla',
        'Bandera de Ceuta',
        'Flag: Ceuta & Melilla',
        'Bandera'
    ],
    '🇪🇨': [
        'Bandera de Ecuador',
        ':ec:',
        'Ecuadorian Flag',
        'Bandera'
    ],
    '🇪🇪': [
        'Bandera de Estonia',
        ':ee:',
        'Bandera Estonia',
        'Bandera'
    ],
    '🇪🇬': [
        'Bandera de Egipto',
        ':eg:',
        'Bandera egipcia',
        'Bandera'
    ],
    '🇪🇭': [
        'Bandera de Sahara Occidental',
        ':eh:',
        'Bandera de Saharan Occidental',
        'Bandera'
    ],
    '🇪🇷': [
        'Bandera de Eritrea',
        ':er:',
        'Eritrean Flag',
        'Bandera'
    ],
    '🇪🇹': [
        'Bandera de Ethiopia',
        ':et:',
        'Ethiopian Flag',
        'Bandera'
    ],
    '🇪🇸': [
        'Bandera de España',
        ':es:',
        'Bandera española',
        'Bandera'
    ],
    '🇫🇮': [
        'Bandera de Finlandia',
        ':fi:',
        'Bandera Finlandesa',
        'Bandera'
    ],
    '🇫🇯': [
        'Bandera de Fiyi',
        ':fj:',
        'Fijian Flag',
        'Bandera'
    ],
    '🇫🇰': [
        'Bandera de las Islas Falkland',
        ':fk:',
        'Bandera Falklander',
        'Bandera'
    ],
    '🇫🇲': [
        'Bandera de Micronesia',
        ':fm:',
        'Bandera micronesiana',
        'Bandera'
    ],
    '🇫🇴': [
        'Bandera de las Islas Faroe',
        ':fo:',
        'Faroe Islander Flag',
        'Bandera'
    ],
    '🇫🇷': [
        'Bandera de Francia',
        ':fr:',
        'Bandera francesa',
        'Bandera'
    ],
    '🇬🇦': [
        'Bandera de Gabón',
        ':ga:',
        'Bandera Gabonesa',
        'Bandera'
    ],
    '🇬🇧': [
        'Bandera de Gran Bretaña',
        ':gb:',
        'Bandera británica',
        'Reino Unido',
        'Jack de Unión',
        'Bandera'
    ],
    '🏴󠁧󠁢󠁥󠁮󠁧󠁿': [
        'Bandera: Inglaterra',
        ':england:',
        'St Georges Cross',
        'English Flag',
        'Bandera'
    ],
    '🏴󠁧󠁢󠁷󠁬󠁳󠁿': [
        'Bandera: Gales',
        ':wales:',
        'Welsh Flag',
        'Red Dragon',
        'Baner Cymru',
        'Y Ddraig Goch',
        'Bandera'
    ],
    '🏴󠁧󠁢󠁳󠁣󠁴󠁿': [
        'Bandera: Escocia',
        ':scotland:',
        'Scottish Flag',
        'St Andrews Cross',
        'Saltire',
        'Bandera'
    ],
    '🇬🇩': [
        'Marca de Granada',
        ':gd:',
        'Bandera de Granada',
        'Bandera'
    ],
    '🇬🇪': [
        'Bandera de Georgia',
        ':ge:',
        'Bandera'
    ],
    '🇬🇫': [
        'Bandera de la Guayana Francesa',
        ':gf:',
        'Bandera francesa guineana',
        'Bandera'
    ],
    '🇬🇬': [
        'Bandera de Guernsey',
        ':gg:',
        'Guernsey Flag',
        'Bandera'
    ],
    '🇬🇭': [
        'Bandera de Ghana',
        ':gh:',
        'Bandera'
    ],
    '🇬🇮': [
        'Marca de Gibraltar',
        ':gi:',
        'Bandera de Gibraltarian',
        'Bandera'
    ],
    '🇬🇱': [
        'Bandera de Groenlandia',
        ':gl:',
        'Greenlandic Flag',
        'Bandera'
    ],
    '🇬🇲': [
        'Bandera de Gambia',
        ':gm:',
        'Gambian Flag',
        'Bandera'
    ],
    '🇬🇳': [
        'Bandera de Guinea',
        ':gn:',
        'Guinean Flag',
        'Bandera'
    ],
    '🇬🇵': [
        'Bandera de Guadalupe',
        ':gp:',
        'Bandera'
    ],
    '🇬🇶': [
        'Bandera de Guinea Ecuatorial',
        ':gq:',
        'Equatorial Guinean Flag',
        'Bandera ecuatoguineana',
        'Bandera'
    ],
    '🇬🇷': [
        'Bandera de Grecia',
        ':gr:',
        'Bandera griega',
        'Bandera'
    ],
    '🇬🇸': [
        'Bandera de Georgia del Sur y las Islas Sandwich del Sur',
        ':gs:',
        'Bandera'
    ],
    '🇬🇹': [
        'Bandera de Guatemala',
        ':gt:',
        'Guatemalan Flag',
        'Bandera'
    ],
    '🇬🇺': [
        'Bandera de Guam',
        ':gu:',
        'Bandera Guamana',
        'Bandera de Chamorro',
        'Bandera'
    ],
    '🇬🇼': [
        'Bandera de Guinea-Bissau',
        ':gw:',
        'Guinea-Bissau Flag',
        'Bandera'
    ],
    '🇬🇾': [
        'Bandera de Guyana',
        ':gy:',
        'Bandera Guyanesa',
        'Bandera'
    ],
    '🇭🇰': [
        'Bandera de Hong Kong SAR China',
        ':hk:',
        'Bandera de Hong Kong',
        'Bandera'
    ],
    '🇭🇲': [
        'Bandera de las Islas Heard y McDonald',
        ':hm:',
        'Bandera: Islas Heard y McDonald',
        'Bandera'
    ],
    '🇭🇳': [
        'Bandera de Honduras',
        ':hn:',
        'Bandera'
    ],
    '🇭🇷': [
        'Bandera de Croacia',
        ':hr:',
        'Bandera croata',
        'Bandera'
    ],
    '🇭🇹': [
        'Bandera de Haiti',
        ':ht:',
        'Haitian Flag',
        'Bandera'
    ],
    '🇭🇺': [
        'Bandera de Hungría',
        ':hu:',
        'Bandera Húngara',
        'Bandera'
    ],
    '🇮🇨': [
        'Bandera de las Islas Canarias',
        ':ic:',
        'Bandera'
    ],
    '🇮🇩': [
        'Bandera de Indonesia',
        ':id:',
        'Bandera'
    ],
    '🇮🇪': [
        'Bandera de Irlanda',
        ':ie:',
        'Bandera irlandesa',
        'Bandera'
    ],
    '🇮🇱': [
        'Bandera de Israel',
        ':il:',
        'Bandera israelí',
        'Bandera'
    ],
    '🇮🇲': [
        'Marca de la Isla de Man',
        ':im:',
        'Manx Flag',
        'Bandera'
    ],
    '🇮🇳': [
        'Bandera de la India',
        ':in:',
        'Bandera india',
        'Bandera'
    ],
    '🇮🇴': [
        'Bandera del territorio británico del Océano Índico',
        ':io:',
        'Bandera británica del Océano Índico',
        'Bandera'
    ],
    '🇮🇶': [
        'Bandera de Irak',
        ':iq:',
        'Iraqi Flag',
        'Bandera'
    ],
    '🇮🇷': [
        'Bandera de Irán',
        ':ir:',
        'Bandera iraní',
        'Bandera'
    ],
    '🇮🇸': [
        'Bandera de Icelandia',
        ':is:',
        'Bandera islándica',
        'Bandera'
    ],
    '🇮🇹': [
        'Bandera de Italia',
        ':it:',
        'Bandera italiana',
        'Bandera'
    ],
    '🇯🇪': [
        'Bandera de Jersey',
        ':je:',
        'Bandera'
    ],
    '🇯🇲': [
        'Bandera de Jamaica',
        ':jm:',
        'Bandera Jamaicana',
        'Bandera'
    ],
    '🇯🇴': [
        'Bandera de Jordán',
        ':jo:',
        'Bandera Jordana',
        'Bandera'
    ],
    '🇯🇵': [
        'Bandera de Japón',
        ':jp:',
        'Bandera japonesa',
        'Bandera'
    ],
    '🇰🇪': [
        'Bandera de Kenya',
        ':ke:',
        'Bandera de Kenyan',
        'Bandera'
    ],
    '🇰🇬': [
        'Bandera de Kyrgyzstan',
        ':kg:',
        'Kyrgyzstani Flag',
        'Bandera'
    ],
    '🇰🇭': [
        'Bandera de Camboya',
        ':kh:',
        'Bandera de Cambodies',
        'Bandera'
    ],
    '🇰🇮': [
        'Bandera de Kiribati',
        ':ki:',
        'Bandera I-Kiribati',
        'Bandera'
    ],
    '🇰🇲': [
        'Bandera de las Comoras',
        ':km:',
        'Bandera de Comoras',
        'Bandera'
    ],
    '🇰🇳': [
        'Bandera de Saint Kitts & Nevis',
        ':kn:',
        'Bandera'
    ],
    '🇰🇵': [
        'Bandera de Corea del Norte',
        ':kp:',
        'Bandera'
    ],
    '🇰🇷': [
        'Bandera de Corea del Sur',
        ':kr:',
        'Bandera'
    ],
    '🇰🇼': [
        'Bandera de Kuwait',
        ':kw:',
        'Kuwaiti Flag',
        'Bandera'
    ],
    '🇰🇾': [
        'Bandera de las Islas Caimán',
        ':ky:',
        'Bandera de Caimán',
        'Bandera'
    ],
    '🇰🇿': [
        'Bandera de Kazakhstán',
        ':kz:',
        'Kazakhstani Flag',
        'Kazakh Flag',
        'Bandera'
    ],
    '🇱🇦': [
        'Bandera de Laos',
        ':la:',
        'Bandera Laosiana',
        'Bandera Lao',
        'Bandera'
    ],
    '🇱🇧': [
        'Bandera del Líbano',
        ':lb:',
        'Bandera'
    ],
    '🇱🇨': [
        'Bandera de Santa Lucía',
        ':lc:',
        'Bandera'
    ],
    '🇱🇮': [
        'Bandera de Liechtenstein',
        ':lt:',
        'Bandera de Liechtensteiner',
        'Bandera'
    ],
    '🇱🇰': [
        'Bandera de Sri Lanka',
        ':lk:',
        'Bandera'
    ],
    '🇱🇷': [
        'Bandera de Liberia',
        ':lr:',
        'Bandera'
    ],
    '🇱🇸': [
        'Bandera: Lesoto',
        ':ls:',
        'Basotho Flag',
        'Bandera'
    ],
    '🇱🇹': [
        'Bandera de Lithuania',
        ':lt:',
        'Bandera lituana',
        'Bandera'
    ],
    '🇱🇺': [
        'Bandera de Luxemburgo',
        ':lu:',
        'Bandera luxemburguesa',
        'Bandera'
    ],
    '🇱🇻': [
        'Bandera de Letonia',
        ':lv:',
        'Bandera letona',
        'Bandera'
    ],
    '🇱🇾': [
        'Bandera de Libia',
        ':ly:',
        'Bandera Libyan',
        'Bandera'
    ],
    '🇲🇦': [
        'Bandera de Marruecos',
        ':ma:',
        'Bandera marroquí',
        'Bandera'
    ],
    '🇲🇨': [
        'Bandera de Mónaco',
        ':mc:',
        'Bandera Monégica',
        'Bandera'
    ],
    '🇲🇩': [
        'Bandera de Moldavia',
        ':md:',
        'Bandera Moldova',
        'Bandera'
    ],
    '🇲🇪': [
        'Bandera de Montenegro',
        ':me:',
        'Bandera de Montenegrin',
        'Bandera'
    ],
    '🇲🇫': [
        'Bandera de San Martín',
        ':mf:',
        'Flag: St. Martin',
        'Bandera'
    ],
    '🇲🇬': [
        'Bandera de Madagascar',
        ':mg:',
        'Madagascan Flag',
        'Bandera'
    ],
    '🇲🇭': [
        'Bandera de las Islas Marshall',
        ':mh:',
        'Bandera de Mariscal',
        'Bandera'
    ],
    '🇲🇰': [
        'Bandera de Macedonia',
        ':mk:',
        'Bandera macedonia',
        'Bandera'
    ],
    '🇲🇱': [
        'Marca de Mali',
        ':ml:',
        'Bandera de Malia',
        'Bandera'
    ],
    '🇲🇲': [
        'Bandera de Myanmar (Birmania)',
        ':mm:',
        'Bandera de Myanmaresa',
        'Bandera para Birmania',
        'Bandera birmana',
        'Bandera'
    ],
    '🇲🇳': [
        'Bandera de Mongolia',
        ':mn:',
        'Bandera mongol',
        'Bandera'
    ],
    '🇲🇴': [
        'Bandera de Macao Sar China',
        ':mo:',
        'Bandera macanesa',
        'Bandera'
    ],
    '🇲🇵': [
        'Bandera de las Islas Mariana del Norte',
        ':mp:',
        'Bandera micronesiana',
        'Bandera'
    ],
    '🇲🇶': [
        'Bandera de Martinique',
        ':mq:',
        'Bandera de serpiente de Martinique',
        'Bandera de Martiniquais',
        'Bandera'
    ],
    '🇲🇷': [
        'Bandera de itania',
        ':mr:',
        'Bandera de itano',
        'Bandera'
    ],
    '🇲🇸': [
        'Bandera: Montserrat',
        ':ms:',
        'Montserratian Flag',
        'Bandera'
    ],
    '🇲🇹': [
        'Bandera de Malta',
        ':mt:',
        'Maltese Flag',
        'Bandera'
    ],
    '🇲🇺': [
        'Bandera: Mauricio',
        ':mu:',
        'Bandera de titiano',
        'Bandera'
    ],
    '🇲🇻': [
        'Bandera de las Maldivas',
        ':mv:',
        'Bandera de Maldivas',
        'Bandera'
    ],
    '🇲🇼': [
        'Bandera de Malawi',
        ':mw:',
        'Malawian Flag',
        'Bandera'
    ],
    '🇲🇽': [
        'Bandera de México',
        ':mx:',
        'Bandera Mexicana',
        'Bandera'
    ],
    '🇲🇾': [
        'Bandera de Malasia',
        ':my:',
        'Malaysian Flag',
        'Bandera'
    ],
    '🇲🇿': [
        'Bandera de Mozambique',
        ':mz:',
        'Bandera Mozambiqueña',
        'Bandera'
    ],
    '🇳🇦': [
        'Bandera de Namibia',
        ':na:',
        'Namibian Flag',
        'Bandera'
    ],
    '🇳🇨': [
        'Marca de nueva calcárea',
        ':nc:',
        'Nueva bandera caledonia',
        'Bandera'
    ],
    '🇳🇪': [
        'Bandera de Nigeria',
        ':ne:',
        'Bandera'
    ],
    '🇳🇫': [
        'Bandera de la Isla Norfolk',
        ':nf:',
        'Bandera de Isla Norfolk',
        'Bandera'
    ],
    '🇳🇬': [
        'Bandera de Nigeria',
        ':ng:',
        'Bandera'
    ],
    '🇳🇮': [
        'Bandera: Nicaragua',
        ':ni:',
        'Nicaraguan Flag',
        'Bandera'
    ],
    '🇳🇱': [
        'Bandera de Países Bajos',
        ':nl:',
        'Bandera holandesa',
        'Holanda',
        'Bandera'
    ],
    '🇳🇴': [
        'Bandera de Noruega',
        ':no:',
        'Bandera noruega',
        'Bandera'
    ],
    '🇳🇵': [
        'Bandera de Nepal',
        ':np:',
        'Bandera nepalesa',
        'Bandera'
    ],
    '🇳🇷': [
        'Bandera de Nauru',
        ':nr:',
        'Nauruan Flag',
        'Bandera'
    ],
    '🇳🇺': [
        'Bandera de Niue',
        ':nu:',
        'Niuean Flag',
        'Bandera'
    ],
    '🇳🇿': [
        'Bandera de Nueva Zelanda',
        ':nz:',
        'Bandera de Kiwi',
        'Bandera'
    ],
    '🇴🇲': [
        'Bandera de Omán',
        ':om:',
        'Bandera de Omani',
        'Bandera'
    ],
    '🇵🇦': [
        'Bandera de Panamá',
        ':pa:',
        'Bandera Panamana',
        'Bandera'
    ],
    '🇵🇪': [
        'Bandera del Perú',
        ':pe:',
        'Bandera peruana',
        'Bandera'
    ],
    '🇵🇫': [
        'Bandera de la Polinesia Francesa',
        ':pf:',
        'Bandera Polinesiana Francesa',
        'Bandera'
    ],
    '🇵🇬': [
        'Bandera de Papúa Nueva Guinea',
        ':pg:',
        'Bandera PNG',
        'Papua New Guinean Flag',
        'Bandera'
    ],
    '🇵🇭': [
        'Bandera de Filipinas',
        ':ph:',
        'Bandera'
    ],
    '🇵🇰': [
        'Bandera de Pakistán',
        ':pk:',
        'Bandera de istani',
        'Bandera'
    ],
    '🇵🇱': [
        'Bandera de Polonia',
        ':pl:',
        'Bandera polaca',
        'Bandera'
    ],
    '🇵🇲': [
        'Bandera de San Pedro y Miquelón',
        ':pm:',
        'Bandera'
    ],
    '🇵🇳': [
        'Bandera de Pitcairn',
        ':pn:',
        'Bandera'
    ],
    '🇵🇷': [
        'Bandera de Puerto Rico',
        ':pr:',
        'Bandera puertorriqueña',
        'Bandera'
    ],
    '🇵🇸': [
        'Bandera de los territorios palestinos',
        ':ps:',
        'Palestine',
        'Bandera'
    ],
    '🇵🇹': [
        'Bandera de Portugal',
        ':pt:',
        'Bandera de plata',
        'Bandera'
    ],
    '🇵🇼': [
        'Bandera de Palau',
        ':pw:',
        'Bandera de Palauan',
        'Bandera'
    ],
    '🇵🇾': [
        'Bandera de Paraguay',
        ':py:',
        'Paraguayan Flag',
        'Bandera'
    ],
    '🇶🇦': [
        'Marca de Qatar',
        ':qa:',
        'Bandera Qatari',
        'Bandera'
    ],
    '🇷🇪': [
        'Bandera de Reunión',
        ':re:',
        'Bandera Reunionnais',
        'Bandera'
    ],
    '🇷🇴': [
        'Bandera de Rumania',
        ':ro:',
        'Bandera Rumana',
        'Bandera'
    ],
    '🇷🇸': [
        'Bandera de Serbia',
        ':rs:',
        'Bandera Serbia',
        'Bandera'
    ],
    '🇷🇺': [
        'Bandera de Rusia',
        ':ru:',
        'Bandera Rusa',
        'Bandera'
    ],
    '🇷🇼': [
        'Bandera: Ruanda',
        ':rw:',
        'Rwandan Flag',
        'Bandera'
    ],
    '🇸🇦': [
        'Bandera de Arabia Saudita',
        ':sa:',
        'Bandera'
    ],
    '🇸🇧': [
        'Bandera de Salomón',
        ':sb:',
        'Bandera'
    ],
    '🇸🇨': [
        'Bandera de las Seychelles',
        ':sc:',
        'Seychellois Flag',
        'Bandera'
    ],
    '🇸🇩': [
        'Bandera de Sudán',
        ':sd:',
        'Sudanese Flag',
        'Bandera'
    ],
    '🇸🇪': [
        'Bandera de Suecia',
        ':se:',
        'Bandera sueca',
        'Bandera'
    ],
    '🇸🇬': [
        'Bandera de Singapur',
        ':sg:',
        'Bandera'
    ],
    '🇸🇭': [
        'Bandera de Santa Helena',
        ':sh:',
        'Bandera'
    ],
    '🇸🇮': [
        'Bandera de Eslovaquia',
        ':si:',
        'Bandera eslovena',
        'Bandera'
    ],
    '🇸🇯': [
        'Bandera de Svalbard y Jan Mayen',
        ':sj:',
        'Bandera'
    ],
    '🇸🇰': [
        'Bandera de Eslovaquia',
        ':sk:',
        'Bandera eslovaca',
        'Slovakian Flag',
        'Bandera'
    ],
    '🇨🇶': [
        'Bandera: Sark',
        ':sark:',
        'Sark Flag',
        'flag',
        'Bandera'
    ],
    '🇸🇱': [
        'Bandera de Sierra Leona',
        ':sl:',
        'Sierra Leonean Flag',
        'Bandera'
    ],
    '🇸🇲': [
        'Bandera de San Marino',
        ':sm:',
        'Bandera Sammarinesa',
        'Bandera'
    ],
    '🇸🇳': [
        'Marca de Senegal',
        ':sn:',
        'Bandera sengalesa',
        'Bandera'
    ],
    '🇸🇴': [
        'Bandera de Somalia',
        ':so:',
        'Somalian Flag',
        'Bandera'
    ],
    '🇸🇷': [
        'Bandera de Surinam',
        ':sr:',
        'Bandera de Surinamer',
        'Bandera'
    ],
    '🇸🇸': [
        'Bandera del Sudán Meridional',
        ':ss:',
        'Bandera'
    ],
    '🇸🇹': [
        'Bandera de Saúl Tome& Príncipe',
        ':st:',
        'Bandera'
    ],
    '🇸🇻': [
        'Bandera de El Salvador',
        ':sv:',
        'Bandera salvadoreña',
        'Bandera'
    ],
    '🇸🇽': [
        'Bandera de Sint Maarten',
        ':sx:',
        'Bandera'
    ],
    '🇸🇾': [
        'Bandera de Siria',
        ':sy:',
        'Bandera de Sirena',
        'Bandera'
    ],
    '🇸🇿': [
        'Bandera de Suazilandia',
        ':sz:',
        'Bandera de Eswatini',
        'Bandera'
    ],
    '🇹🇦': [
        'Bandera: Tristán de Acuña',
        ':ta:',
        'Bandera'
    ],
    '🇹🇨': [
        'Bandera de Turcos y Caicos',
        ':tc:',
        'Bandera'
    ],
    '🇹🇩': [
        'Bandera de Chad',
        ':td:',
        'Bandera de Chadian',
        'Bandera'
    ],
    '🇹🇫': [
        'Bandera de los territorios franceses del sur',
        ':tf:',
        'Bandera francesa de tierras del sur',
        'Bandera'
    ],
    '🇹🇬': [
        'Marca de Togo',
        ':tg:',
        'Togolese Flag',
        'Bandera'
    ],
    '🇹🇭': [
        'Bandera de Thailand',
        ':th:',
        'Bandera tailandesa',
        'Bandera'
    ],
    '🇹🇯': [
        'Bandera de Tayikistán',
        ':tj:',
        'Bandera de Tayik',
        'Bandera'
    ],
    '🇹🇰': [
        'Bandera de Tokelau',
        ':tk:',
        'Bandera de Tokelauan',
        'Bandera'
    ],
    '🇹🇱': [
        'Bandera de Timor-Leste',
        ':tl:',
        'Bandera Timor-Leste',
        'Bandera de Timor Oriental',
        'Bandera'
    ],
    '🇹🇲': [
        'Bandera de Turkmenistán',
        ':tm:',
        'Turkmen Flag',
        'Bandera'
    ],
    '🇹🇳': [
        'Bandera de Túnez',
        ':tn:',
        'Bandera'
    ],
    '🇹🇴': [
        'Bandera de Tonga',
        ':to:',
        'Tongan Flag',
        'Bandera'
    ],
    '🇹🇷': [
        'Bandera de Turquía',
        ':tr:',
        'Bandera turca',
        'Bandera'
    ],
    '🇹🇹': [
        'Marca de Trinidad y Tobago',
        ':tt:',
        'Bandera'
    ],
    '🇹🇻': [
        'Marca de Tuvalu',
        ':tv:',
        'Bandera de Tuvaluan',
        'Bandera'
    ],
    '🇹🇼': [
        'Bandera de Taiwán',
        ':tw:',
        'Bandera taiwanesa',
        'Bandera'
    ],
    '🇹🇿': [
        'Bandera de Tanzania',
        ':tz:',
        'Tanzanian Flag',
        'Bandera'
    ],
    '🇺🇦': [
        'Bandera de Ucrania',
        ':ua:',
        'Bandera ucraniana',
        'Bandera'
    ],
    '🇺🇬': [
        'Bandera de Uganda',
        ':ug:',
        'Bandera Ugandana',
        'Bandera'
    ],
    '🇺🇲': [
        'Bandera: Islas de los Estados Unidos',
        ':um:',
        'Bandera'
    ],
    '🇺🇸': [
        'Bandera de Estados Unidos',
        ':us:',
        'Bandera Americana',
        'Bandera USA',
        'Bandera'
    ],
    '🇺🇾': [
        'Bandera: Uruguay',
        ':uy:',
        'Uruguayan Flag',
        'Bandera'
    ],
    '🇺🇿': [
        'Bandera: Uzbekistán',
        ':uz:',
        'Uzbekistani Flag',
        'Uzbek Flag',
        'Bandera'
    ],
    '🇻🇦': [
        'Bandera de la Santa Sede',
        ':va:',
        'Bandera de vanticaní',
        'Bandera'
    ],
    '🇻🇨': [
        'Bandera de San Vicente y Granadinas',
        ':vc:',
        'Bandera'
    ],
    '🇻🇪': [
        'Bandera de Venezuela',
        ':ve:',
        'Bandera'
    ],
    '🇻🇬': [
        'Bandera de las Islas Vírgenes Británicas',
        ':vg:',
        'Bandera de la Isla Virgen Británica',
        'Bandera'
    ],
    '🇻🇮': [
        'Bandera de las Islas Virgen de los Estados Unidos',
        ':vi:',
        'Bandera de la Isla Virgen de Estados Unidos',
        'Bandera'
    ],
    '🇻🇳': [
        'Bandera de Vietnam',
        ':vn:',
        'Bandera de nombre',
        'Bandera'
    ],
    '🇻🇺': [
        'Bandera: Vanuatu',
        ':vu:',
        'Ni-Vanuatu Flag',
        'Bandera'
    ],
    '🇼🇫': [
        'Bandera de Wallis y Futuna',
        ':wf:',
        'Bandera'
    ],
    '🇼🇸': [
        'Bandera de Samoa',
        ':ws:',
        'Samoan Flag',
        'Bandera'
    ],
    '🇽🇰': [
        'Bandera de Kosovo',
        ':xk:',
        'Kosovar Flag',
        'Bandera'
    ],
    '🇾🇪': [
        'Bandera de Yemen',
        ':ye:',
        'Bandera Yemeni',
        'Bandera'
    ],
    '🇾🇹': [
        'Marca de Mayotte',
        ':yt:',
        'Bandera de Mayotte',
        'Bandera'
    ],
    '🇿🇦': [
        'Bandera de Sudáfrica',
        ':za:',
        'Bandera sudafricana',
        'Bandera'
    ],
    '🇿🇲': [
        'Bandera de Zambia',
        ':zm:',
        'Zambian Flag',
        'Bandera'
    ],
    '🇿🇼': [
        'Bandera de Zimbabue',
        ':zw:',
        'Bandera Zim',
        'Bandera'
    ]
};
/*sports*/
emojis_language[lang][8] = {
    '🧗{{skin_tone}}‍♂️': [
        'Escalando hombre',
        ':man_climbing:',
        ':climbing:',
        'Escalador de roca macho',
        'Escalador hombre',
        ':man:',
        'alpinista',
        'escalador',
        'hombre escalando'
    ],
    '🧗{{skin_tone}}‍♀️': [
        'Escalada de mujeres',
        ':woman_climbing:',
        ':climbing:',
        'Escalador de roca femenina',
        'Escalador femenino',
        ':woman:',
        'alpinista',
        'escaladora',
        'mujer escalando'
    ],
    '🧗{{skin_tone}}': [
        'Escalando en persona',
        ':person_climbing:',
        ':climbing:',
        'Escalador de roca',
        'Persona escaladora',
        ':person:',
        'alpinista',
        'escalador',
        'persona escalando'
    ],
    '🏇{{skin_tone}}': [
        'Carreras de caballos',
        ':horse_racing:',
        'Carrera de caballos',
        'Jockey',
        'caballo',
        'caballo de carreras',
        'carreras',
        'jinete'
    ],
    '⛷️': [
        'Persona esquiando',
        ':skier:',
        'ski',
        'snow',
        'esquí',
        'esquiador',
        'nieve'
    ],
    '🏂{{skin_tone}}': [
        'Practicante de snowboard',
        ':snowboarder:',
        'nieve',
        'snowboard'
    ],
    '🏌{{skin_tone}}‍♂️': [
        'Hombre jugando al golf',
        ':man_golfer:',
        ':golfer:',
        ':man:',
        'golf',
        'hombre',
        'jugador'
    ],
    '🏌{{skin_tone}}‍♀️': [
        'Golfer femenino',
        ':woman_golfer:',
        ':golfer:',
        ':woman:',
        'golf',
        'jugadora',
        'mujer',
        'mujer jugando al golf'
    ],
    '🏌{{skin_tone}}': [
        'Golfer de Persona',
        ':person_golfer:',
        ':golfer:',
        ':person:',
        'golf',
        'golfista',
        'pelota',
        'persona jugando al golf'
    ],
    '🏄{{skin_tone}}‍♂️': [
        'Surfista Hombre',
        ':man_surfer:',
        ':surfer:',
        ':man:',
        'hombre',
        'hombre haciendo surf',
        'surf',
        'surfero',
        'surfista'
    ],
    '🏄{{skin_tone}}‍♀️': [
        'Surfista',
        ':woman_surfer:',
        ':surfer:',
        ':woman:',
        'mujer',
        'mujer haciendo surf',
        'surf',
        'surfera'
    ],
    '🛶': [
        'Canoa',
        ':canoe:',
        'Sports',
        'Boat',
        'barca',
        'barco',
        'piragua'
    ],
    '🛹': [
        'Monopatín',
        ':skateboard:',
        'Sports',
        'board',
        'skate',
        'skater',
        'wheels',
        'skateboard',
        'tabla'
    ],
    '🏄{{skin_tone}}': [
        'Surfista de personas',
        ':person_surfer:',
        ':surfer:',
        ':person:',
        'persona haciendo surf',
        'surf',
        'surfear'
    ],
    '🚣{{skin_tone}}‍♂️': [
        'Barco de caballo',
        ':man_rowing_boat:',
        ':rowing_boat:',
        ':man:',
        'barca',
        'bote',
        'hombre',
        'hombre remando en un bote',
        'remo'
    ],
    '🚣{{skin_tone}}‍♀️': [
        'Barco de cría femenino',
        ':woman_rowing_boat:',
        ':rowing_boat:',
        ':woman:',
        'barca',
        'bote',
        'mujer',
        'mujer remando en un bote',
        'remo'
    ],
    '🚣{{skin_tone}}': [
        'Barco de la persona',
        ':person_rowing_boat:',
        ':rowing_boat:',
        ':person:',
        'barca',
        'bote',
        'persona remando en un bote',
        'remo'
    ],
    '🏊{{skin_tone}}‍♂️': [
        'Natación de hombre',
        ':man_swimming:',
        ':swimming:',
        'Nadar hombre',
        ':man:',
        'hombre',
        'hombre nadando',
        'nadar'
    ],
    '🏊{{skin_tone}}‍♀️': [
        'Natación de mujeres',
        ':woman_swimming:',
        ':swimming:',
        'Nadador femenino',
        ':woman:',
        'mujer',
        'mujer nadando',
        'nadar'
    ],
    '🏊{{skin_tone}}': [
        'Natación de personas',
        ':person_swimming:',
        ':swimming:',
        'Nadador de personas',
        ':person:',
        'nadar',
        'natación',
        'persona nadando'
    ],
    '⛹{{skin_tone}}‍♂️': [
        'Bola Rebotadora',
        ':man_bouncing_ball:',
        ':bouncing_ball:',
        'Jugador de baloncesto',
        ':man:',
        'balón',
        'botar',
        'hombre',
        'hombre botando un balón',
        'pelota'
    ],
    '⛹{{skin_tone}}‍♀️': [
        'Bola de rebote de mujeres',
        ':woman_bouncing_ball:',
        ':boucing_ball:',
        'Jugador de Baloncesto',
        ':woman:',
        'balón',
        'botar',
        'mujer',
        'mujer botando un balón',
        'pelota'
    ],
    '⛹{{skin_tone}}': [
        'Bola de rebote de la persona',
        ':person_bouncing_ball:',
        ':boucing_ball:',
        'Jugador de baloncesto de persona',
        ':person:',
        'balón',
        'botar',
        'pelota',
        'persona botando un balón'
    ],
    '🏋{{skin_tone}}‍♂️': [
        'Influencias de elevación del hombre',
        ':man_lifting_weights:',
        ':lifting_weights:',
        'Elevador de peso masculino',
        ':man:',
        'halterofilia',
        'hombre',
        'hombre levantando pesas',
        'levantador de pesas',
        'pesas'
    ],
    '🏋{{skin_tone}}‍♀️': [
        'Influencias de elevación femeninas',
        ':woman_lifting_weights:',
        ':lifting_weights:',
        'Elevador de pesos femenino',
        ':woman:',
        'halterofilia',
        'levantadora de pesas',
        'mujer',
        'mujer levantando pesas',
        'pesas'
    ],
    '🏋{{skin_tone}}': [
        'Influencias de elevación de la persona',
        ':person_lifting_weights:',
        ':lifting_weights:',
        'Elevador de peso',
        ':person:',
        'halterofilia',
        'levantador',
        'persona levantando pesas',
        'pesas',
        'peso'
    ],
    '🚴{{skin_tone}}‍♂️': [
        'Bicicleta de hombre',
        ':man_biking:',
        ':biking:',
        'Ciclista hombre',
        'Ciclista masculino',
        ':man:',
        'bicicleta',
        'ciclismo',
        'ciclista',
        'hombre',
        'hombre en bicicleta'
    ],
    '🚴{{skin_tone}}‍♀️': [
        'Ciclismo femenino',
        ':woman_biking:',
        ':biking:',
        'Ciclista',
        'Ciclista femenina',
        ':woman:',
        'bicicleta',
        'ciclismo',
        'mujer',
        'mujer en bicicleta'
    ],
    '🚴{{skin_tone}}': [
        'Bicicleta Persona',
        ':person_biking:',
        ':biking:',
        'Ciclista de personas',
        ':person:',
        'bicicleta',
        'ciclismo',
        'ciclista',
        'persona en bicicleta'
    ],
    '🚵{{skin_tone}}‍♂️': [
        'Bicicleta de montaña',
        ':man_mountain_bike:',
        ':mountain_bike:',
        'Moteros de montaña',
        ':man:',
        'bicicleta',
        'ciclista',
        'hombre en bicicleta de montaña',
        'montaña',
        'mountain bike'
    ],
    '🚵{{skin_tone}}‍♀️': [
        'Ciclismo de montaña femenino',
        ':woman_mountain_bike:',
        ':mountain_bike:',
        'Moteros de montaña femeninos',
        ':woman:',
        'bicicleta',
        'ciclista',
        'montaña',
        'mountain bike',
        'mujer en bicicleta de montaña'
    ],
    '🚵{{skin_tone}}': [
        'Bicicleta de montaña de persona',
        ':person_mountain_bike:',
        ':mountain_bike:',
        'Moteros de montaña de personas',
        ':person:',
        'bicicleta',
        'ciclista',
        'montaña',
        'mountain bike',
        'persona en bicicleta de montaña'
    ],
    '🤸{{skin_tone}}‍♂️': [
        'Rueda de carro',
        ':man_cartwheeling:',
        ':cartwheeling:',
        ':man:',
        'deporte',
        'gimnasia',
        'hombre',
        'hombre dando una voltereta lateral',
        'rueda',
        'voltereta'
    ],
    '🤸{{skin_tone}}‍♀️': [
        'Carritos de mujeres',
        ':woman_cartwheeling:',
        ':cartwheeling:',
        'Rueda Doing femenina',
        ':woman:',
        'deporte',
        'gimnasia',
        'mujer',
        'mujer dando una voltereta lateral',
        'rueda',
        'voltereta'
    ],
    '🤸{{skin_tone}}': [
        'Rueda de carro de persona',
        ':person_cartwheeling:',
        ':cartwheeling:',
        'Rueda Doing Persona',
        ':person:',
        'acrobacia',
        'gimnasia',
        'persona haciendo voltereta lateral',
        'pirueta',
        'rueda',
        'voltereta'
    ],
    '🤼{{skin_tone}}‍♂️': [
        'Manipulación masculina',
        ':men_wrestling:',
        ':wrestling:',
        'Lluvias',
        'Trabajadores',
        ':man:',
        'deporte',
        'hombre',
        'hombres luchando',
        'lucha',
        'luchador'
    ],
    '🤼{{skin_tone}}‍♀️': [
        'Mujeres en lucha',
        ':women_wrestling:',
        ':wrestling:',
        'Lluvias',
        'Trabajadores',
        ':woman:',
        'deporte',
        'lucha',
        'luchadora',
        'mujer',
        'mujeres luchando'
    ],
    '🤼{{skin_tone}}': [
        'Personas que luchan',
        ':people_wrestling:',
        ':wrestling:',
        'Lluvias',
        'Trabajadores',
        ':person:',
        'lucha',
        'luchador',
        'personas luchando'
    ],
    '🤽{{skin_tone}}‍♂️': [
        'Polo de Agua para Jugar Hombre',
        ':man_playing_water_polo:',
        ':playing_water_polo:',
        ':man:',
        'agua',
        'deporte',
        'hombre jugando al waterpolo',
        'waterpolista',
        'waterpolo'
    ],
    '🤽{{skin_tone}}‍♀️': [
        'Polo de agua femenino',
        ':woman_playing_water_polo:',
        ':playing_water_polo:',
        ':woman:',
        'agua',
        'deporte',
        'mujer jugando al waterpolo',
        'waterpolista',
        'waterpolo'
    ],
    '🤽{{skin_tone}}': [
        'Persona jugando Polo de Agua',
        ':person_playing_water_polo:',
        ':playing_water_polo:',
        ':person:',
        'persona jugando al waterpolo',
        'waterpolista',
        'waterpolo'
    ],
    '🤾{{skin_tone}}‍♂️': [
        'Mano jugando a mano',
        ':man_playing_handball:',
        ':playing_handball:',
        ':man:',
        'balonmanista',
        'balonmano',
        'deporte',
        'hombre',
        'hombre jugando al balonmano'
    ],
    '🤾{{skin_tone}}‍♀️': [
        'Mujer jugando a la mano',
        ':woman_playing_handball:',
        ':playing_handball:',
        ':woman:',
        'balonmanista',
        'balonmano',
        'deporte',
        'mujer',
        'mujer jugando al balonmano'
    ],
    '🤾{{skin_tone}}': [
        'Persona jugando a la mano',
        ':person_playing_handball:',
        ':playing_handball:',
        ':person:',
        'balonmanista',
        'balonmano',
        'persona jugando al balonmano'
    ],
    '🤹{{skin_tone}}‍♂️': [
        'Malabarista',
        ':man_juggling:',
        ':juggling:',
        'Jugador masculino',
        ':man:',
        'hombre',
        'hombre haciendo malabares',
        'malabares',
        'malabarismo'
    ],
    '🤹{{skin_tone}}‍♀️': [
        'Malabarismo femenino',
        ':woman_juggling:',
        ':juggling:',
        'Jugador femenino',
        ':woman:',
        'malabares',
        'malabarismo',
        'malabarista',
        'mujer',
        'mujer haciendo malabares'
    ],
    '🤹{{skin_tone}}': [
        'Malabarismo de la persona',
        ':person_juggling:',
        ':juggling:',
        'Jugador de personas',
        ':person:',
        'equilibrio',
        'malabares',
        'malabarismo',
        'malabarista',
        'persona haciendo malabares'
    ],
    '🧘{{skin_tone}}‍♂️': [
        'Hombre en posición de Lotus',
        ':man_lotus_position:',
        ':lotus_position:',
        'Meditación',
        'Zen',
        'Cruzado con piernas',
        'Yoga',
        ':man:',
        'hombre en posición de loto'
    ],
    '🧘{{skin_tone}}‍♀️': [
        'Mujer en posición de Lotus',
        ':woman_lotus_position:',
        ':lotus_position:',
        'Meditación',
        'Zen',
        'Cruzado con piernas',
        'Yoga',
        ':woman:',
        'mujer en posición de loto'
    ],
    '🧘{{skin_tone}}': [
        'Persona en posición de Lotus',
        ':person_lotus:_posición',
        ':lotus_position:',
        'Meditación',
        'Zen',
        'Cruzado con piernas',
        'Yoga',
        ':person:',
        'persona en posición de loto'
    ],
    '🏃{{skin_tone}}‍♂️': [
        'Hombre en ejecución',
        ':man_running:',
        ':running:',
        ':man:',
        'carrera',
        'correr',
        'hombre',
        'hombre corriendo',
        'maratón'
    ],
    '🏃{{skin_tone}}‍♀️': [
        'Mujer en ejecución',
        ':woman_running:',
        ':running:',
        ':woman:',
        'carrera',
        'correr',
        'maratón',
        'mujer',
        'mujer corriendo'
    ],
    '🏃{{skin_tone}}': [
        'Persona en ejecución',
        ':person_running:',
        ':running:',
        ':person:',
        'carrera',
        'deporte',
        'maratón',
        'persona corriendo'
    ],
    '🏃{{skin_tone}}‍♂️‍➡️': [
        'Hombre corriendo: hacia la derecha',
        ':man_running_facing_right:',
        ':running:',
        ':man:',
        'carrera',
        'correr',
        'derecha',
        'hacia',
        'hombre',
        'hombre corriendo',
        'la',
        'maratón'
    ],
    '🧑{{skin_tone}}‍🩰': [
        'Bailarina de ballet',
        ':ballet_dancer:',
        'ballet',
        'dancer',
        'bailarín',
        'bailarina'
    ],
    '🏃{{skin_tone}}‍♀️‍➡️': [
        'Mujer corriendo: hacia la derecha',
        'woman_running_facing_right:',
        ':running:',
        ':woman:',
        'carrera',
        'correr',
        'derecha',
        'hacia',
        'la',
        'maratón',
        'mujer',
        'mujer corriendo'
    ],
    '🏃{{skin_tone}}‍➡️': [
        'Persona corriendo: hacia la derecha',
        ':person_running_facing_right:',
        ':running:',
        ':person:',
        'carrera',
        'deporte',
        'derecha',
        'hacia',
        'la',
        'maratón',
        'persona corriendo'
    ],
    '🕺{{skin_tone}}': [
        'Bailarín',
        ':man_dancing:',
        ':dancing:',
        ':man:',
        'bailar',
        'hombre',
        'hombre bailando'
    ],
    '💃{{skin_tone}}': [
        'Baile femenino',
        ':woman_dancing:',
        ':dancing:',
        ':woman:',
        'bailar',
        'mujer',
        'mujer bailando'
    ],
    '🤺': [
        'Valla de la persona',
        ':person_fencing:',
        'Alabardero',
        ':fencing:',
        'esgrima',
        'esgrimista',
        'espada',
        'persona haciendo esgrima'
    ],
    '🏆': [
        'Trofeo',
        ':trophy:',
        'Campeonato',
        'Ganador',
        ':gold:',
        ':yellow:',
        'premio'
    ],
    '🏅': [
        'Medalla Deportiva',
        ':sports_medal:',
        ':medal:',
        ':gold:',
        ':yellow:',
        'medalla',
        'premio'
    ],
    '🥇': [
        'Medalla de Primer Lugar',
        ':first_place_medal:',
        ':gold_medal:',
        'Medalla de Oro',
        ':yellow:',
        ':gold:',
        'medalla',
        'oro',
        'primero'
    ],
    '🥈': [
        'Medalla de 2do lugar',
        ':second_place_medal:',
        ':silver_medal:',
        'Medalla de segundo lugar',
        'Medalla de Plata',
        ':gray:',
        ':grey:',
        ':silver:',
        'medalla',
        'plata',
        'segundo'
    ],
    '🥉': [
        'Medalla de 3er lugar',
        ':third_place_medal:',
        ':bronze_medal:',
        'Medalla del Tercer Lugar',
        'Medalla de Bronce',
        ':brown:',
        ':bronze:',
        'bronce',
        'medalla',
        'tercero'
    ],
    '⚽': [
        'Balón de fútbol',
        ':football:',
        'Fútbol',
        ':white:',
        ':black:',
        'balón'
    ],
    '⚾': [
        'Béisbol',
        ':baseball:',
        'Softball',
        ':white:',
        'balón',
        'baseball',
        'pelota'
    ],
    '🥎': [
        'Pelota de softball',
        ':softball:',
        ':yellow:',
        'bola',
        'pelota',
        'softball'
    ],
    '🏀': [
        'Baloncesto',
        ':basketball:',
        ':orange:',
        'Baloncesto y Hoop',
        'balón',
        'balón de baloncesto',
        'canasta',
        'deporte'
    ],
    '🏐': [
        'Pelota de voleibol',
        ':volleyball:',
        ':white:',
        'balón',
        'juego',
        'pelota',
        'voleibol'
    ],
    '🏈': [
        'Football americano',
        ':american_football:',
        'Football',
        'Gridiron',
        'Buzón',
        ':brown:',
        'balón',
        'balón de fútbol americano',
        'deporte',
        'fútbol americano'
    ],
    '🏉': [
        'Football de rugby',
        ':rugby:',
        'Football',
        'Liga',
        'Rugby',
        'Unión',
        'balón',
        'balón de rugby',
        'deporte'
    ],
    '🎾': [
        'Tenis',
        ':tennis:',
        ':ball:',
        'Bola',
        'Caza',
        'Raceta',
        ':yellow:',
        'deporte',
        'pelota',
        'pelota de tenis'
    ],
    '🥏': [
        'Disco Volador',
        ':flying_disk:',
        'Frisbeo',
        'disco',
        'frisbee'
    ],
    '🎳': [
        'Barrio',
        ':bowling:',
        'Pins',
        'Gatitos',
        'Diez Pin Bowling',
        'bola',
        'bola de bolos',
        'bolos',
        'juego'
    ],
    '🏏': [
        'Críquet',
        ':cricket:',
        'Batio',
        'Bola',
        'juego',
        'pelota'
    ],
    '🏑': [
        'Hockey de campo',
        ':field_hockey:',
        'Bola',
        'Palo',
        'hierba',
        'hockey',
        'hockey sobre hierba',
        'juego',
        'pelota'
    ],
    '🏒': [
        'Hockey del hielo',
        ':ice_hockey:',
        'Bola',
        'Palo',
        'disco',
        'hielo',
        'hockey',
        'hockey sobre hielo'
    ],
    '🥍': [
        'Lacrosse',
        ':lacrosse:',
        'Bola',
        'Palo',
        ':red:',
        'pelota',
        'raqueta'
    ],
    '🏓': [
        'Tenis de mesa',
        ':ping_pong:',
        ':table_tennis:',
        'Bola',
        'Paddle',
        'juego',
        'mesa',
        'pelota',
        'ping pong'
    ],
    '🏸': [
        'Bádminton',
        ':badminton:',
        'Barajar',
        'Raceta',
        'pluma',
        'raqueta',
        'volante'
    ],
    '🥊': [
        'Guante de caja',
        ':boxing_glove:',
        ':red:',
        'boxeo',
        'deporte',
        'guante',
        'guante de boxeo'
    ],
    '🥋': [
        'Artes marciales uniformes',
        ':martial_arts_uniform:',
        ':judo:',
        ':karate:',
        ':kung_fu:',
        'Judo',
        'Karate',
        'Kung fu',
        'artes marciales',
        'kárate',
        'taekwondo',
        'uniforme de artes marciales'
    ],
    '⛳': [
        'Marca en agujero',
        ':flag_in_hole:',
        ':golf_flag:',
        'Bandera de golf',
        'banderín',
        'banderín en hoyo',
        'golf',
        'hoyo'
    ],
    '⛸️': [
        'Patín de hielo',
        ':ice_skate:',
        'Patinaje',
        'hielo',
        'patín'
    ],
    '🎣': [
        'Pesca',
        ':fishing:',
        'Polo',
        'Pescado',
        'Caña de pescar',
        'caña',
        'entretenimiento',
        'esparcimiento',
        'pez'
    ],
    '🎽': [
        'Camisa en ejecución',
        ':running_shirt:',
        'Singlet',
        'Sash',
        'banda',
        'camiseta con banda',
        'camiseta de correr',
        'camiseta sin mangas',
        'deporte'
    ],
    '🎿': [
        'Esquí',
        ':skis:',
        'Arrancar',
        'esquíes',
        'esquís',
        'nieve'
    ],
    '🛷': [
        'Trineo',
        ':sled:'
    ],
    '🥌': [
        'Piedra de tiro',
        ':curling_stone:',
        'juego',
        'piedra de curling',
        'roca'
    ],
    '🎯': [
        'Golpe directo',
        ':direct_hit:',
        'Arquero',
        'Bullseye',
        'Dardos',
        'blanco',
        'diana',
        'en el blanco',
        'juego'
    ],
    '🎱': [
        'Pool 8 Bola',
        ':pool_8_ball:',
        'Bola de Cue',
        'Noticiero',
        'Billares',
        ':black:',
        '8',
        'billar',
        'bola negra de billar',
        'bola ocho',
        'juego'
    ],
    '🎮': [
        'Controlador de videojuegos',
        ':video_game_controller:',
        ':playstation:',
        ':xbox:',
        'Playstation',
        'Xbox',
        'Gamepad',
        'Wii U',
        'juego',
        'mando',
        'mando de videoconsola',
        'videojuego'
    ],
    '♟️': [
        'Alamba de ajedrez negra',
        ':black_chess_pawn:',
        ':black:',
        'ajedrez',
        'peón',
        'peón de ajedrez'
    ],
    '🏹': [
        'Arco y Flecha',
        ':arch:',
        'Arco',
        'arquero',
        'flecha',
        'sagitario',
        'zodiaco'
    ],
    '🥅': [
        'Red de objetivo',
        ':goal_net:',
        'deporte',
        'portería',
        'red'
    ],
    '🀄': [
        'Dragón Rojo Mahjong',
        ':mahjong:',
        'Mahjong',
        'Mahjong Tile',
        '中',
        'Dragón Rojo Azulejo Mahjong',
        'dragón rojo',
        'dragón rojo de mahjong',
        'juego'
    ],
    '🎴': [
        'Tarjetas de reproducción de flores',
        ':flower_playing_cards:',
        'Baraja de Tarjetas',
        'Hanafuda',
        'Hwatu',
        'Reproduciendo tarjetas',
        'carta',
        'cartas de flores',
        'flor',
        'naipe japonés'
    ]
};
/*travel and places*/
emojis_language[lang][9] = {
    '🚂': [
        'Locomotora de vapor',
        ':steam_train:',
        'Tren de vapor',
        'Locomotora de vía férrea',
        'locomotora',
        'tren',
        'vehículo'
    ],
    '🚃': [
        'Coche de Railway',
        ':railway_car:',
        'Coche',
        'Coche Railroad',
        'Carretera de vía férrea',
        'Vagón de vía férrea',
        'ferrocarril',
        'tranvía',
        'tren eléctrico',
        'vagón',
        'vehículo'
    ],
    '🚄': [
        'Tren de alta velocidad',
        ':high_speed_train:',
        'AVE',
        'ferrocarril',
        'rápido',
        'tren',
        'velocidad'
    ],
    '🚅': [
        'Tren de bala',
        ':bullet_train:',
        'Shinkansen',
        'Tren de alta velocidad con nariz de bala',
        'bala',
        'tren',
        'vehículo',
        'velocidad'
    ],
    '🚆': [
        'Entrenar',
        ':train:',
        'ferrocarril',
        'tren',
        'vehículo'
    ],
    '🚇': [
        'Subterráneo',
        ':underground:',
        'Tubo',
        'Metro',
        'suburbano',
        'transporte'
    ],
    '🚈': [
        'Raíl ligero',
        ':light_rail:',
        'Entrenar',
        'ferrocarril',
        'transporte',
        'tren',
        'tren ligero'
    ],
    '🚊': [
        'Tranvía',
        ':tram:',
        'transporte',
        'trolebús'
    ],
    '🚝': [
        'Monorila',
        ':monorail:',
        'Entrenar',
        'ferrocarril',
        'monocarril',
        'monorraíl',
        'transporte',
        'tren'
    ],
    '🚞': [
        'Vía férrea de montaña',
        ':mountain_railway:',
        'Funicular',
        'Entrenar y Montaña',
        'ferrocarril',
        'ferrocarril de montaña',
        'montaña',
        'vehículo'
    ],
    '🚋': [
        'Tranvía',
        ':tram_car:',
        'vagón',
        'vagón de tranvía',
        'vehículo'
    ],
    '🚌': [
        'Autobús',
        ':bus:',
        'Tutor',
        'bus',
        'transporte'
    ],
    '🚍': [
        'Autobús entrante',
        ':front_of_bus:',
        'Frontal del autobús',
        'autobús',
        'próximo',
        'vehículo'
    ],
    '🚎': [
        'Troleybus',
        ':trolleybus:',
        'Autobús eléctrico',
        'transporte',
        'tranvía',
        'trolebús'
    ],
    '🚐': [
        'Minibús',
        ':minibus:',
        'Miniván',
        'Personas superiores',
        'autobús',
        'bus',
        'transporte'
    ],
    '🚑': [
        'Ambulancia',
        ':ambulance:',
        'asistencia médica',
        'transporte',
        'vehículo'
    ],
    '🚒': [
        'Motor de fuego',
        ':fire_engine:',
        'Departamento de Fuego',
        'Camión de fuego',
        'camión',
        'camión de bomberos',
        'coche de bomberos',
        'fuego',
        'vehículo'
    ],
    '🚓': [
        'Coche de policía',
        ':police_car:',
        'Coche',
        'Carretera de policía',
        'coche patrulla',
        'policía',
        'vehículo'
    ],
    '🚔': [
        'Coche de Policía entrante',
        ':front_of_police_car:',
        'Frontal de Policía',
        'Coche',
        'coche de policía próximo',
        'coche patrulla',
        'policía',
        'próximo',
        'vehículo'
    ],
    '🚕': [
        'Taxi',
        ':taxi:',
        'Taxi neoyorquino',
        'Lado de taxi',
        'coche',
        'vehículo'
    ],
    '🚖': [
        'Taxi próximo',
        ':front_of_taxi:',
        'Taxi entrante',
        'Frontal de Taxi',
        'taxi',
        'vehículo'
    ],
    '🚗': [
        'Automóvil',
        ':car:',
        'Coche rojo',
        'Lado del coche',
        'Coche',
        'vehículo'
    ],
    '🚘': [
        'Automóvil entrante',
        ':front_of_car:',
        'Coche rojo',
        'Frente de coche',
        'automóvil',
        'coche',
        'próximo',
        'vehículo'
    ],
    '🚚': [
        'Camión de entrega',
        ':lorry:',
        'Loro',
        'camión de reparto',
        'mercancías',
        'reparto',
        'transporte',
        'vehículo'
    ],
    '🚛': [
        'Lorry Articulado',
        ':articulated_lorry:',
        'Camión Verde',
        'camión',
        'camión articulado',
        'tráiler',
        'vehículo'
    ],
    '🚜': [
        'Tractor',
        ':tractor:',
        'Granja',
        'agricultura',
        'vehículo'
    ],
    '🛻': [
        'Camión de recogida',
        ':pickup_truck:',
        'camioneta',
        'pickup',
        'ranchera'
    ],
    '🏎️': [
        'Coche de carreras',
        ':racing_car:',
        'F1',
        'Fórmula 1',
        'Carrera',
        'carreras',
        'coche'
    ],
    '🏍️': [
        'Motocicleta',
        ':motorbike:',
        'carreras',
        'moto',
        'vehículo'
    ],
    '🛵': [
        'Scooter motor',
        ':motor_scooter:',
        'Vespa',
        'Motocicleta',
        'escúter',
        'moto',
        'scooter'
    ],
    '🛺': [
        'Mototaxi',
        ':auto_rickshaw:',
        'Tuk Tuk',
        'rickshaw'
    ],
    '🚲': [
        'Bicicleta',
        ':bike:',
        'bici',
        'vehículo'
    ],
    '🛴': [
        'Patear patinador',
        ':kick_scooter:',
        'patinete'
    ],
    '⛵': [
        'Barco de vela',
        ':sailboat:',
        'Dinghy',
        'Yate',
        'barco',
        'velero'
    ],
    '🚤': [
        'Barco de velocidad',
        ':speedboat:',
        'Barco de motor',
        'Barco eléctrico',
        'barco',
        'lancha motora',
        'vehículo'
    ],
    '🛳️': [
        'Nave de pasajeros',
        ':passenger_ship:',
        'barco',
        'barco de pasajeros',
        'pasajeros',
        'vehículo'
    ],
    '⛴️': [
        'Feliz',
        ':ferry:',
        'barco',
        'ferri',
        'ferry'
    ],
    '🛥️': [
        'Barco de motor',
        ':motor_boat:',
        'barco',
        'barco a motor',
        'motor',
        'vehículo'
    ],
    '🚢': [
        'Crucero',
        ':cruise_ship:',
        'barco',
        'vehículo'
    ],
    '✈️': [
        'Avión',
        ':airplane:',
        'Aeroplane',
        'aeroplano'
    ],
    '🌁': [
        'Bruma',
        ':foggy:',
        'Travel',
        'fog',
        'niebla'
    ],
    '🌉': [
        'Puente de noche',
        ':bridge_at_night:',
        'Travel',
        'at',
        'bridge',
        'night',
        'noche',
        'puente'
    ],
    '🚙': [
        'Vehículo deportivo utilitario',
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
        'camping',
        'caravana',
        'furgoneta',
        'vacaciones',
        'vehículo'
    ],
    '🛩️': [
        'Avión pequeño',
        ':small_airplane:',
        'Pequeño aeroplano',
        'avión',
        'avioneta'
    ],
    '🚁': [
        'Helicóptero',
        ':helicopter:',
        'aspas',
        'rotores',
        'vehículo',
        'volar'
    ],
    '🚟': [
        'Railway de suspensión',
        ':suspension_railway:',
        'ferrocarril',
        'ferrocarril de suspensión',
        'suspensión',
        'vehículo'
    ],
    '🚠': [
        'Cañón de montaña',
        ':mountain_cableway:',
        'cable',
        'funicular',
        'montaña',
        'teleférico',
        'teleférico de montaña',
        'vehículo'
    ],
    '🚡': [
        'Tranvía aérea',
        ':aerial_tramway:',
        'Teléfono',
        'Gondola',
        'Vía',
        'aéreo',
        'teleférico',
        'tranvía',
        'vehículo'
    ],
    '🛰️': [
        'Satelite',
        ':satellite:',
        'espacio',
        'satélite',
        'vehículo'
    ],
    '🚀': [
        'Cohete',
        ':rocket:',
        'Ataque espacial',
        'espacio',
        'vehículo'
    ],
    '🛸': [
        'platillo volador',
        ':flying_saucer:',
        'OVNI',
        'platillo volante'
    ],
    '🚉': [
        'Estación de tren',
        ':train_station:',
        'Plataforma de tren',
        'estación',
        'tren'
    ],
    '🚏': [
        'Parada de bus',
        ':bus_stop:',
        'autobús',
        'parada',
        'parada de autobús'
    ],
    '🛣️': [
        'Autopista',
        ':motorway:',
        'Camino',
        'Vía',
        'Interestado',
        'carretera'
    ],
    '🛤️': [
        'Rastreo de Railway',
        ':railway_track:',
        'tren',
        'vía',
        'vía de tren'
    ],
    '🛫': [
        'Salida del avión',
        ':airplane_departure:',
        'Despegar',
        'aeroplano',
        'avión',
        'avión despegando',
        'salida'
    ],
    '🛬': [
        'Llegada de avión',
        ':airplane_arrival:',
        'Aeronave que llega',
        'Terreno',
        'aeroplano',
        'avión',
        'avión aterrizando',
        'llegada'
    ],
    '🗾': [
        'Mapa de Japón',
        ':map_of_japan:',
        'Japón',
        'mapa'
    ],
    '⛰️': [
        'Montaña',
        ':mountain:',
        'monte'
    ],
    '🛘': [
        'Desprendimiento',
        ':landslide:',
        'avalanche',
        'danger',
        'disaster',
        'earthquake',
        'mountain',
        'mudslide',
        'rocks',
        'alud',
        'avalancha',
        'desastre',
        'montaña',
        'peligro',
        'rocas',
        'terremoto'
    ],
    '🏔️': [
        'Montaña con tope de nieve',
        ':snow_capped_mountain:',
        'frío',
        'montaña',
        'montaña con nieve',
        'nieve'
    ],
    '🌋': [
        'Volcán',
        ':volcano:',
        'erupción',
        'erupción volcánica'
    ],
    '🗻': [
        'Montar Fuji',
        ':mount_fuji:',
        'Fuji-san',
        'Fuji',
        'montaña',
        'monte',
        'naturaleza'
    ],
    '🏕️': [
        'Camping',
        ':camping:',
        'acampada',
        'campamento',
        'vacaciones'
    ],
    '🏖️': [
        'Playa con Umbrella',
        ':beach_with_umbrella:',
        'playa',
        'playa y sombrilla',
        'sombrilla'
    ],
    '🏜️': [
        'Desierto',
        ':desert:',
        'arena'
    ],
    '🏝️': [
        'Isla del Desierto',
        ':desert_island:',
        'desierta',
        'isla'
    ],
    '🏞️': [
        'Parque Nacional',
        ':national_park:',
        'nacional',
        'parque'
    ],
    '🏟️': [
        'Estadio',
        ':stadium:',
        'Gran Soporte',
        'Estadio Deportivo'
    ],
    '🏛️': [
        'Edificio Clásico',
        ':classical_building:',
        'Griego',
        'Roma',
        'clásico',
        'edificio'
    ],
    '🏗️': [
        'Construcción',
        ':building_construction:',
        'Grúa',
        'edificio',
        'obra'
    ],
    '🧱': [
        'Ladrillo',
        ':brick:',
        'Construction',
        'bricks',
        'clay',
        'mortar',
        'wall',
        'arcilla',
        'cemento',
        'muro',
        'pared'
    ],
    '🏘️': [
        'Edificios de Casas',
        ':houses_building:',
        'Grupo de Casas',
        'casas',
        'edificio',
        'urbanización'
    ],
    '🏚️': [
        'Edificio abandonado de la casa',
        ':old_house:',
        'Casa abandonada',
        'Casa Vieja',
        'Casa embrujada',
        'abandonada',
        'casa',
        'deshabitada',
        'inhabitada',
        'vacía'
    ],
    '🏠': [
        'Inicio',
        ':home:',
        'Edificio de Casa',
        'casa',
        'vivienda'
    ],
    '🏡': [
        'Casa con jardín',
        ':house_with_garden:',
        'Casa y árbol',
        'casa',
        'construcción',
        'jardín',
        'vivienda'
    ],
    '🏢': [
        'Edificio de oficina',
        ':office_building:',
        'Edificio de ciudad',
        'Edificio de alto ascenso',
        'construcción',
        'edificio',
        'edificio de oficinas',
        'oficinas'
    ],
    '🏣': [
        'Oficina de correos japonesa',
        ':japanese_post_office:',
        'Marca postal japonesa',
        'correos',
        'edificio',
        'japón',
        'oficina de correos'
    ],
    '🏤': [
        'Oficina de correos',
        ':european_post_office:',
        'Oficina postal europea',
        'correos',
        'edificio',
        'europa',
        'oficina de correos europea'
    ],
    '🏥': [
        'Hospital',
        ':hospital:',
        'E',
        'A&E',
        'Sala de Emergencia',
        'Accidente y emergencia',
        'Cruz Roja',
        'Médico',
        'doctor',
        'edificio',
        'medicina'
    ],
    '🏦': [
        'Banco',
        ':bank:',
        'BK',
        'Bakkureru',
        'Rama bancaria',
        'banca',
        'edificio'
    ],
    '🏨': [
        'Hotel',
        ':hotel:',
        'Alojamiento',
        'H Edificio',
        'edificio',
        'turismo'
    ],
    '🏩': [
        'Hotel encantado',
        ':love_hotel:',
        'Hotel amante del corazón',
        'amor',
        'edificio',
        'hotel',
        'hotel del amor'
    ],
    '🏪': [
        'Tienda de conveniencia',
        ':convenience_store:',
        'Tienda 24 horas',
        '7-11',
        'Tienda de esquina',
        'Kwik-E-Mart',
        'edificio',
        'establecimiento',
        'tienda de comestibles'
    ],
    '🏫': [
        'Escuela',
        ':school:',
        'Torre del reloj',
        'Medio El-Alto',
        'colegio',
        'edificio'
    ],
    '🏬': [
        'Grandes Tienda',
        ':department_store:',
        'Centro comercial',
        'Tienda',
        'comercio',
        'grandes almacenes'
    ],
    '🏭': [
        'Fábrica',
        ':factory:',
        'Industrial',
        'Industria',
        'Contaminar',
        'Humo',
        'edificio'
    ],
    '🏯': [
        'Castillo Japonés',
        ':japanese_castle:',
        'Fortaleza',
        'castillo',
        'construcción'
    ],
    '🏰': [
        'Castillo Europeo',
        ':european_castle:',
        'Turrets',
        'castillo',
        'construcción'
    ],
    '💒': [
        'Corazón de la Iglesia',
        ':church_heart:',
        'Iglesias',
        'Matrimonio',
        'boda',
        'iglesia',
        'iglesia celebrando boda',
        'romance'
    ],
    '🗼': [
        'Torre Tokyo',
        ':tokyo_tower:',
        'Torre Eiffel',
        'Torre Roja',
        'Tokio',
        'torre',
        'Torre de Tokio'
    ],
    '🗽': [
        'Estatua de la libertad',
        ':statue_of_liberty:',
        'Nueva York',
        'estatua',
        'libertad',
        'nueva',
        'ny',
        'nyc',
        'york'
    ],
    '⛪': [
        'Edificio de Iglesia',
        ':church_building:',
        'Cruzado',
        'cristianismo',
        'cruz',
        'edificio',
        'iglesia',
        'religión'
    ],
    '🕌': [
        'Mezquita',
        ':mosque:',
        'Techo domado',
        'Minaret',
        'islam',
        'religión'
    ],
    '🛕': [
        'Templo hindú',
        ':hindu_temple:',
        'hindú',
        'templo'
    ],
    '🕍': [
        'Sinagoga',
        ':synagogue:',
        'Judío',
        'Synagog',
        'Templo',
        'judaísmo',
        'religión'
    ],
    '⛩️': [
        'Santuario de Shinto',
        ':shinto_shrine:',
        'Kami-no-michi',
        'japón',
        'religión',
        'santuario',
        'santuario sintoísta',
        'sintoísmo'
    ],
    '🕋': [
        'Kaaba',
        ':kaaba:',
        'Mecca',
        'hach',
        'islam',
        'musulmán',
        'religión',
        'umrah'
    ],
    '🏙️': [
        'Paisaje urbano',
        ':cityscape:',
        'ciudad',
        'edificio',
        'paisaje'
    ],
    '⛱️': [
        'Umbrella en tierra',
        ':beach_umbrella:',
        'Umbrella de playa',
        'arena',
        'sol',
        'sombrilla',
        'sombrilla en la arena'
    ],
    '🌄': [
        'Levantamiento sobre las montañas',
        ':sunrise_over_mountains:',
        'Mañana',
        'Aislamiento',
        'amanecer',
        'amanecer sobre montañas',
        'montaña',
        'salida',
        'sol'
    ],
    '🌅': [
        'Aislamiento',
        ':sunrise:',
        ':sunset:',
        'amanecer',
        'salida del sol'
    ],
    '🌆': [
        'Cityscape al atardecer',
        ':cityscape_at_dusk:',
        'Ciudad del cielo naranja',
        'Ciudad Oscuro',
        'atardecer',
        'ciudad',
        'ciudad al atardecer',
        'edificios',
        'paisaje'
    ],
    '🌇': [
        'Aislamiento sobre edificios',
        ':sunset_over_buildings:',
        'Aislamiento de Ciudad',
        'edificios',
        'puesta del sol'
    ],
    '🌃': [
        'Noche con estrellas',
        ':night_with_stars:',
        'Ciudad por la noche',
        'Noche estrellada',
        'estrellas',
        'noche'
    ],
    '🗿': [
        'Estatua moái',
        ':moai:',
        'Estatua de Isla de Pascua',
        'Taller de roca humana',
        'Estatua de Moyai',
        'estatua',
        'moái',
        'Pascua'
    ],
    '🌠': [
        'Estrella de tiro',
        ':shooting_star:',
        'Cuando quieras una estrella',
        'Meteoroide',
        'estrella',
        'estrella fugaz',
        'lluvia'
    ],
    '🌌': [
        'Vía Láctea',
        ':milky_way:',
        'Galaxia',
        'Cielo Nocturno',
        'Espacio',
        'Estrellas',
        'Universo',
        'láctea',
        'vía'
    ],
    '🎑': [
        'Ceremonia de visualización lunar',
        ':moon_viewing_ceremony:',
        'Hierba, Dumplings y Luna',
        'Cosechar Luna',
        'Festival de Medio-Otoño',
        'Tsukimi',
        'celebración',
        'ceremonia de contemplación de la luna',
        'contemplación',
        'luna'
    ],
    '🛖': [
        'Choza',
        ':hut:',
        'cabaña',
        'casa',
        'yurta'
    ],
    '🎢': [
        'Costera Roller',
        ':roller_coaster:',
        'Montaña RollerMounter',
        'Parque temático',
        'atracciones',
        'entretenimiento',
        'feria',
        'montaña rusa',
        'parque'
    ],
    '🛝': [
        'Diapositiva de Jugador',
        ':playground_slide:',
        'Bebé',
        'Niños',
        'jugar',
        'parque',
        'parque de atracciones',
        'tobogán'
    ]
};
/*technologies (smartphones, laptops, etc.) and office*/
emojis_language[lang][10] = {
    '⌚': [
        'Vigilar',
        ':watch:',
        'Tiempo',
        'Manzana reloj',
        'reloj'
    ],
    '⏰': [
        'Reloj de alarma',
        ':alarm_clock:',
        'alarma',
        'despertador',
        'reloj'
    ],
    '⏱️': [
        'Cronómetro',
        ':stopwatch:',
        'reloj'
    ],
    '⏲️': [
        'Reloj temporizador',
        ':timer_clock:',
        'reloj',
        'temporizador'
    ],
    '🕰️': [
        'Reloj Mantelpiece',
        ':mantelpiece_clock:',
        'reloj',
        'reloj de sobremesa',
        'sobremesa'
    ],
    '🧭': [
        'Brújula',
        ':compass:',
        'compás',
        'magnético',
        'navegación',
        'orientación'
    ],
    '🕹️': [
        'Joystick',
        ':joystick:',
        'juego',
        'mando',
        'palanca',
        'videojuego'
    ],
    '🎙️': [
        'Micrófono Studio',
        ':studio_microphone:',
        'estudio',
        'micrófono',
        'micrófono de estudio',
        'música'
    ],
    '🎚️': [
        'Slider de nivel',
        ':level_slider:',
        'control',
        'control de volumen',
        'fader',
        'volumen'
    ],
    '🎛️': [
        'Controlar Knobs',
        ':control_knobs:',
        'control',
        'diales',
        'música',
        'potenciómetros',
        'ruedas',
        'ruedas de control'
    ],
    '📻': [
        'Radio',
        ':radio:',
        'Radio digital',
        'Inalámbrica'
    ],
    '📱': [
        'Teléfono móvil',
        ':mobile_phone:',
        'Smartphone',
        'iPhone',
        'Teléfono',
        'Device',
        'celular',
        'móvil'
    ],
    '📲': [
        'Teléfono móvil con flecha derecha a la izquierda',
        ':phone_call:',
        'Llamada telefónica',
        'Puntuando al teléfono',
        'flecha',
        'llamada',
        'móvil',
        'móvil con una flecha',
        'recibir',
        'teléfono'
    ],
    '☎️': [
        'Teléfono Negro',
        ':rotary_phone:',
        'Teléfono rotario',
        ':red:',
        'teléfono'
    ],
    '📞': [
        'Receptor de teléfono',
        ':phone:',
        'Handset',
        'Teléfono',
        ':black:',
        'Device',
        'auricular de teléfono',
        'comunicación'
    ],
    '📟': [
        'Pagador',
        ':pager:',
        'Tirador',
        'Durmiente',
        'busca',
        'comunicación',
        'localizador'
    ],
    '📠': [
        'Máquina de fax',
        ':fax_machine:',
        'Facsimile',
        'Fax',
        'comunicación'
    ],
    '🔋': [
        'Batería',
        ':battery:',
        'Batería AA',
        'Batería del teléfono',
        'pila'
    ],
    '🔌': [
        'Plug eléctrico',
        ':power_cable:',
        'AC Adaptor',
        'Cable de energía',
        'Plug de energía',
        'corriente',
        'electricidad',
        'eléctrico',
        'enchufe'
    ],
    '💻': [
        'Portátil',
        ':laptop:',
        ':computer:',
        'Notebook',
        'Personal Computer',
        'PC',
        'MacBook',
        'Surface',
        'Device',
        'ordenador',
        'ordenador portátil',
        'personal'
    ],
    '🖥️': [
        'Ordenador de escritorio',
        ':desktop_computer:',
        ':computer:',
        'iMac',
        'PC',
        'Device',
        'ordenador',
        'ordenador de sobremesa',
        'sobremesa'
    ],
    '🖨️': [
        'Impresora',
        ':printer:',
        'Device',
        'ordenador'
    ],
    '⌨️': [
        'Teclado',
        ':keyboard:',
        ':computer_keyboard:',
        'ordenador'
    ],
    '🖱️': [
        'Ratón de computadora',
        ':computer_mouse:',
        'Ratón de tres botones',
        'ordenador',
        'ratón',
        'ratón de ordenador'
    ],
    '🖲️': [
        'Bola de desplazamiento',
        ':trackball:',
        'ordenador',
        'trackball'
    ],
    '💽': [
        'Disco de ordenador',
        ':blu_ray:',
        'Minidisc',
        'Cd',
        'DVD',
        'Blu-ray',
        'BD',
        'disco',
        'md'
    ],
    '💾': [
        'Disco floppy',
        ':floppy_disk:',
        'Disco de 3.5',
        'Disco',
        'disco de 3 1/2',
        'disquete'
    ],
    '💿': [
        'Disco óptico',
        ':cd:',
        'Cd',
        'CD-ROM',
        'Disco de pacto',
        'disco'
    ],
    '📀': [
        'Disco DVD',
        'DVD-ROM',
        ':dvd:',
        'Video DVD',
        'disco',
        'dvd'
    ],
    '🎥': [
        'Cámara de película',
        ':movie_camera:',
        'Madera Vacía',
        'Película',
        'cámara',
        'cámara de cine',
        'cine',
        'entretenimiento'
    ],
    '🎞️': [
        'Fotogramas de película',
        ':film_frames:',
        'cine',
        'fotograma',
        'fotograma de película',
        'película'
    ],
    '📽️': [
        'Proyector de cine',
        ':film_projector:',
        'cine',
        'película',
        'proyector'
    ],
    '📺': [
        'Televisión',
        ':tv:',
        'Tv'
    ],
    '📷': [
        'Cámara digital',
        ':digital_camera:',
        'cámara',
        'cámara de fotos'
    ],
    '📸': [
        'Cámara con Flash',
        ':camera_flash:',
        'cámara',
        'flash'
    ],
    '📹': [
        'Cámara de vídeo',
        ':video_camera:',
        'Cámara',
        'vídeo',
        'videocámara'
    ],
    '📼': [
        'Cinta de vídeo',
        ':vhs:',
        'VHS',
        'VCR',
        'Toque de vídeo',
        'Videocassette',
        'cinta'
    ],
    '💳': [
        'Tarjeta de crédito',
        ':credit_card:',
        'Tarjeta de débito',
        'MÁS',
        'Diners Club',
        'American Express',
        'Mastercard',
        'Tarjeta VISA',
        'crédito',
        'tarjeta'
    ],
    '📧': [
        'Correo',
        ':email:',
        'E-mail',
        'comunicación',
        'correo electrónico',
        'sobre'
    ],
    '📨': [
        'Sobre entrante',
        ':incoming_envelope:',
        'Sobre con líneas',
        'Sobre rápido',
        'carta',
        'comunicación',
        'correo',
        'correo electrónico',
        'sobre'
    ],
    '📩': [
        'Sobre con flecha hacia abajo arriba',
        ':insert_in_envelope:',
        'Sobre de flecha abajo',
        'Insertar en el sobre',
        'carta',
        'comunicación',
        'correo',
        'correo electrónico',
        'sobre',
        'sobre con flecha'
    ],
    '📤': [
        'Bandeja de salida',
        ':outbox_tray:',
        'bandeja',
        'comunicación',
        'correo',
        'enviado',
        'salida'
    ],
    '📥': [
        'Bandeja de entrada',
        ':inbox_tray:',
        'bandeja',
        'comunicación',
        'correo',
        'entrada',
        'recibido'
    ],
    '📮': [
        'Buzón',
        ':postbox:',
        'cartas',
        'correo'
    ],
    '📁': [
        'Carpeta de archivos',
        ':file_folder:',
        'Carpeta',
        'Directorio',
        'Carpeta de archivo cerrada',
        'archivo'
    ],
    '📂': [
        'Abrir carpeta de archivos',
        ':open_file_folder:',
        'Directorio',
        'abierta',
        'archivo',
        'carpeta',
        'carpeta de archivos abierta'
    ],
    '🗂️': [
        'Dividers del índice de tarjeta',
        ':card_index_dividers:',
        'fichas',
        'fichero',
        'separador',
        'separador de fichas'
    ],
    '📅': [
        'Calendario',
        ':calendar:',
        '17 de julio',
        'Día Mundial de los Emoji',
        'fecha'
    ],
    '🗓️': [
        'Alfombra de Calendario Espiral',
        ':spiral_calendar_pad:',
        'calendario',
        'calendario de espiral',
        'espiral'
    ],
    '📆': [
        'Calendario de Tear-Off',
        ':day_calendar:',
        'Calendario del día',
        'Calendario de escritorio',
        'calendario',
        'calendario recortable',
        'fecha'
    ],
    '📈': [
        'Incrementando Gráfico',
        ':increasing_chart:',
        'Gráfico positivo',
        'Gráfico de puntaje',
        'Gráfico con tendencia ascendente',
        'ascendente',
        'gráfica',
        'gráfica de evolución ascendente',
        'gráfico',
        'tendencia ascendente'
    ],
    '📉': [
        'Disminución del gráfico',
        ':decreasing_chart:',
        'Gráfico negativo',
        'Gráfico de Punturas Abajo',
        'Gráfico con tendencia descendente',
        'descendente',
        'gráfica',
        'gráfica de evolución descendente',
        'gráfico',
        'tendencia descendente'
    ],
    '📊': [
        'Gráfico de barras',
        ':bar_chart:',
        'Gráfico de barra',
        'barras',
        'gráfico'
    ],
    '📌': [
        'Pin',
        ':pushpin:',
        'Thumb Tack',
        ':red:',
        'chincheta',
        'tachuela'
    ],
    '📋': [
        'Portapapeles',
        ':clipboard:',
        'papeles',
        'pinza',
        'tabla'
    ],
    '📍': [
        'Pin Redondear',
        ':round_pushpin:',
        'Pin soltado',
        'Fijar mapa',
        'Fijar',
        'Pin rojo',
        ':red:',
        'chincheta',
        'chincheta redonda'
    ],
    '📎': [
        'Clip',
        ':paperclip:',
        'Clippy'
    ],
    '📏': [
        'Regla Straight',
        ':straight_ruler:',
        'regla'
    ],
    '📐': [
        'Regla triangular',
        ':triangular_ruler:',
        'Regla del triángulo',
        'escuadra',
        'regla',
        'triángulo'
    ],
    '✂️': [
        'Tijeras',
        ':scissors:',
        'Cortando',
        'cortar',
        'herramienta'
    ],
    '✏️': [
        'Lápiz',
        ':pencil:',
        'Lápiz de cabeza',
        'escolar',
        'escribir',
        'lapicero'
    ],
    '✒️': [
        'Nib Negro',
        ':black_nib:',
        'Nib Pen',
        'Fuente Pen',
        'bolígrafo',
        'escribir',
        'pluma',
        'pluma negra',
        'tinta'
    ],
    '🖋️': [
        'Fuente Pen',
        ':fountain_pen:',
        'Fuente baja izquierda Pen',
        'bolígrafo',
        'escribir',
        'estilográfica',
        'pluma',
        'tinta'
    ],
    '🖊️': [
        'Bolígrafo',
        ':pen:',
        'Pen de balón inferior izquierdo',
        'Pen de Balón',
        'boli',
        'escribir'
    ],
    '🖌️': [
        'Pintorería',
        ':paintbrush:',
        'Pincel',
        'Baja Pintbrush Izquierda',
        'pintar'
    ],
    '🖍️': [
        'Lápiz de cera',
        ':crayon:',
        'Crayón inferior izquierdo',
        'cera',
        'lápiz'
    ],
    '📝': [
        'Nota',
        ':memo:',
        'Memorandum',
        'Lápiz y papel',
        'comunicación',
        'cuaderno de notas'
    ],
    '🗑️': [
        'Cesta de Papel Residuales',
        ':wastepaper_basket:',
        'Lata de basura',
        'Papelera',
        'basura',
        'cubo'
    ],
    '📡': [
        'Antena de Satellite',
        ':satellite_antenna:',
        'antena',
        'antena de satélite',
        'comunicación',
        'satélite'
    ],
    '🔭': [
        'Telescopio',
        ':telescope:',
        'Sorprendente',
        'astronomía',
        'instrumento'
    ],
    '🔬': [
        'Microscopio',
        ':microscope:',
        'Magnify',
        'Ciencia',
        'instrumento',
        'laboratorio'
    ],
    '📭': [
        'Abrir buzón con bandera baja',
        ':open_mailbox_lowered:',
        'bandera',
        'buzón',
        'buzón abierto',
        'buzón abierto con la bandera bajada',
        'vacío'
    ],
    '📬': [
        'Abrir buzón con bandera aumentada',
        ':open_mailbox_raised:',
        'Abrir buzón',
        'bandera',
        'buzón',
        'buzón abierto',
        'buzón abierto con la bandera levantada',
        'con contenido'
    ],
    '📪': [
        'Buzón cerrado con bandera baja',
        ':closed_mailbox_lowered:',
        'bandera',
        'buzón',
        'buzón cerrado',
        'buzón cerrado con la bandera bajada',
        'vacío'
    ],
    '📫': [
        'Buzón cerrado con bandera reforzada',
        ':closed_mailbox_raised:',
        'bandera',
        'buzón',
        'buzón cerrado',
        'buzón cerrado con la bandera levantada',
        'con contenido'
    ],
    '📰': [
        'Periódico',
        ':newspaper:',
        'diario'
    ],
    '🗞️': [
        'Periódico Roled-Up',
        ':rolled_up_newspaper:',
        'Entrega de periódicos',
        'noticias',
        'papel',
        'periódico',
        'periódico enrollado'
    ],
    '📄': [
        'Página para arriba',
        ':printed_page:',
        'Página impresa',
        'anverso',
        'documento',
        'página',
        'página hacia arriba'
    ],
    '📜': [
        'Desplazar',
        ':scroll:',
        'Grado',
        'Parchment',
        'pergamino',
        'pergamino de papel'
    ],
    '📃': [
        'Página con Curl',
        ':curled_page:',
        'Curled Page',
        'Curly Page',
        'documento',
        'página',
        'página doblada'
    ],
    '📓': [
        'Cuadro',
        ':notebook:',
        'Libro Blanco y negro',
        'cuaderno',
        'libreta'
    ],
    '📔': [
        'Gancho de notas con portada decorativa',
        ':notebook_decorative_cover:',
        'cuaderno',
        'cuaderno con tapa decorativa',
        'decoración',
        'tapa'
    ],
    '📕': [
        'Libro cerrado',
        ':closed_book:',
        'Libro rojo',
        'Texto rojo',
        ':red:',
        'cerrado',
        'libro'
    ],
    '📖': [
        'Abrir libro',
        ':open_book:',
        'Reservar',
        'Novel',
        'abierto',
        'libro'
    ],
    '📗': [
        'Libro Verde',
        ':green_book:',
        'Texto verde',
        ':green:',
        'libro',
        'verde'
    ],
    '📘': [
        'Libro azul',
        ':blue_book:',
        'Libro de texto azul',
        ':blue:',
        'azul',
        'libro'
    ],
    '📙': [
        'Libro Naranja',
        ':orange_book:',
        'Texto naranja',
        ':orange:',
        'libro',
        'naranja'
    ],
    '📚': [
        'Libros',
        ':books:',
        'Pila de libros',
        'libro'
    ],
    '🗳️': [
        'Boleta con boleta',
        ':ballot_box:',
        'Caja de votos',
        'Votaciones',
        'papeleta',
        'urna',
        'urna con papeleta',
        'voto'
    ],
    '🗄️': [
        'Archivador',
        ':file_cabinet:',
        'archivos',
        'oficina',
        'organizador'
    ],
    '🗃️': [
        'Caja de Archivo de Tarjeta',
        ':card_file_box:',
        'archivador',
        'archivador de tarjetas',
        'archivo',
        'caja'
    ],
    '🖇️': [
        'Paperclips enlazados',
        ':linked_paperclips:',
        ':gray:',
        ':grey:',
        'clips',
        'unidos',
        'unión'
    ]
};
/*clothes and accessories*/
emojis_language[lang][11] = {
    '👣': [
        'Huellas',
        ':footprints:',
        'Carácter',
        'Pasos a pie',
        'huellas de pies',
        'pies'
    ],
    '👓': [
        'Vidrios',
        ':glasses:',
        'accesorios',
        'gafas',
        'ojo',
        'ropa'
    ],
    '🕶️': [
        'Gafas de Sol',
        ':sunglasses:',
        'gafas',
        'ojo',
        'oscuras',
        'sol'
    ],
    '🥽': [
        'Gafas',
        ':goggles:',
        'gafas de protección',
        'nadar',
        'protección ocular',
        'soldar'
    ],
    '🥼': [
        'Capa de laboratorio',
        ':lab_coat:',
        'bata de laboratorio',
        'científico',
        'doctor',
        'experimento',
        'médico'
    ],
    '👔': [
        'Corbata',
        ':necktie:',
        'Camisa de negocios',
        'Camisa y tie',
        'accesorio',
        'ropa'
    ],
    '👕': [
        'Camiseta',
        ':t_shirt:',
        ':t-shirt:',
        'Camisa de Tee',
        'Camisa de polo',
        'ropa'
    ],
    '👖': [
        'Vaqueros',
        ':jeans:',
        'Denim',
        'Pantalones',
        'ropa'
    ],
    '🧣': [
        'Bufanda',
        ':scarf:',
        'abrigo',
        'cuello'
    ],
    '🧤': [
        'Guantes',
        ':gloves:',
        'mano'
    ],
    '🧥': [
        'Capa',
        ':coat:',
        'abrigo',
        'chaquetón'
    ],
    '🧦': [
        'Calcetines',
        ':socks:',
        'pies',
        'ropa'
    ],
    '👗': [
        'Progreso',
        ':dress:',
        'Fragmento',
        'Abajo',
        'mujer',
        'ropa',
        'vestido'
    ],
    '👘': [
        'Kimono',
        ':kimono:',
        'Vestido de Gown',
        'Progreso japonés',
        'japonés',
        'ropa'
    ],
    '👙': [
        'Bikini',
        ':bikini:',
        'Malditos',
        'Traje de baño',
        'baño',
        'playa',
        'ropa'
    ],
    '🩱': [
        'Traje de baño de una sola pieza',
        'uno_palo_baño',
        'uno-piece_traje de baño',
        'bañador',
        'traje de baño de una pieza'
    ],
    '👚': [
        'Ropa de mujeres',
        ':womans_clothes:',
        'Blouse',
        'Camisa rosa',
        'blusa',
        'camisa',
        'femenina',
        'ropa',
        'ropa de mujer'
    ],
    '👛': [
        'Bolsa',
        ':purse:',
        'Cartera',
        'accesorios',
        'complementos',
        'monedero'
    ],
    '👜': [
        'Bolsa',
        ':handbag:',
        'accesorios',
        'bolso',
        'complementos'
    ],
    '👝': [
        'Bolsa de Club',
        ':clutch_bag:',
        'Clubes',
        'Pequeña Bolsa',
        'Pouch',
        'accesorios',
        'bolso',
        'bolso de mano',
        'cartera',
        'complementos'
    ],
    '🎒': [
        'Mochila',
        ':backpack:',
        'Bag',
        'Bolsa escolar',
        'Satchel escolar',
        'Rucksack',
        'colegio',
        'mochila escolar'
    ],
    '👞': [
        'Zapato de hombre',
        ':mans_shoe:',
        'Mans Shoe',
        'Zapato',
        'Mostrar marrón',
        'Mostrar progreso',
        'calzado',
        'hombre',
        'ropa'
    ],
    '👟': [
        'Zapato atletico',
        ':athletic_shoe:',
        'Zapato en ejecución',
        'Sneaker',
        'Ejecutador',
        'Entrenador',
        'Zapato de tenis',
        'calzado',
        'correr',
        'ropa',
        'tenis',
        'zapatilla deportiva'
    ],
    '🥾': [
        'Arrancamiento',
        ':hiking_boot:',
        'bota',
        'bota de senderismo',
        'camping',
        'mochilero',
        'senderismo'
    ],
    '🥿': [
        'Zapato plano',
        ':flat_shoe:',
        'bailarina',
        'calzado',
        'zapato'
    ],
    '👠': [
        'Zapato de tacón alto',
        ':high_heeled_shoe:',
        ':high_heel:',
        'Stiletto',
        'Tonos altos',
        'mujer',
        'tacón',
        'zapato',
        'zapato de tacón'
    ],
    '👡': [
        'Sandal de mujeres',
        ':womans_sandal:',
        'Sandal de talón',
        'Arandales',
        'Sandal',
        'calzado',
        'mujer',
        'ropa',
        'sandalia',
        'sandalia de mujer'
    ],
    '👢': [
        'Botas de mujeres',
        ':womans_boots_',
        'Botas de Cowgirl',
        'Botas altas de rodilla',
        'Botas de talón',
        'bota',
        'bota de mujer',
        'calzado',
        'mujer',
        'ropa'
    ],
    '👑': [
        'Corona',
        ':crown:',
        'Rey',
        'Reina',
        'Príncipe',
        'Real',
        ':gold:',
        ':yellow:',
        'accesorios',
        'complementos'
    ],
    '👒': [
        'Sombrero',
        ':hat:',
        'Sombrero de mujeres',
        'Sombrero con arco',
        'Sombrero de damas',
        'accesorio',
        'mujer',
        'ropa',
        'sombrero de mujer'
    ],
    '🎩': [
        'Sombrero superior',
        ':top_hat:',
        'Vestido formal',
        'Groom',
        ':black:',
        'chistera',
        'copa',
        'ropa',
        'sombrero',
        'sombrero de copa'
    ],
    '🎓': [
        'Límite de graduación',
        ':graduation_cap:',
        'Colegio',
        'Graduado',
        'Tablón de mortero',
        'Universidad',
        'Gorra Académica cuadrada',
        ':black:',
        'birrete',
        'celebración',
        'gorro',
        'graduación'
    ],
    '🧢': [
        'Gorra facturada',
        ':billed_cap:',
        'Gorra de béisbol',
        'béisbol',
        'gorra',
        'gorra con visera',
        'visera'
    ],
    '⛑️': [
        'Casco con Cruz Blanca',
        ':helmet_with_white_cross:',
        ':helmet_with_cross:',
        ':rescue_worker_helmet:',
        ':rescue_workers_helmet:',
        'Casco de Trabajadores de Rescate',
        ':red:',
        ':white:',
        'ayuda',
        'cara',
        'casco',
        'casco con una cruz blanca',
        'cruz'
    ],
    '💼': [
        'Favoritos',
        ':briefcase:',
        'Traje',
        'cartera',
        'documentos',
        'maletín'
    ],
    '🎖️': [
        'Medalla Militar',
        ':military_medal:',
        ':medal:',
        'Medalla',
        'Medallón',
        'Decoración militar',
        'celebración',
        'militar'
    ],
    '📿': [
        'Gotas de oración',
        ':prayer_beads:',
        'Perlas de Dhikr',
        'Perlas de Rosary',
        'collar',
        'cuentas',
        'religión',
        'rosario'
    ],
    '🎗️': [
        'Ribbo de recordatorio',
        ':reminder_ribbo:',
        'conmemorativo',
        'lazo'
    ],
    '🤿': [
        'Máscara de diversión',
        ':diving_mask:',
        'bucear',
        'buzo',
        'esnórquel',
        'máscara',
        'máscara de buceo',
        'tubo'
    ],
    '🦺': [
        'Chaleco de seguridad',
        ':safety_vest:',
        'chaleco',
        'emergencia',
        'seguridad'
    ],
    '🥻': [
        'Sari',
        ':sari:',
        'Saree',
        'Shari',
        'prenda',
        'ropa',
        'vestido'
    ],
    '🩲': [
        'Brief',
        ':briefs:',
        'Undies',
        'Underwear',
        'Underpants',
        'Jocks',
        'Panties',
        'bañador',
        'bragas',
        'braguitas',
        'calzoncillos',
        'ropa interior',
        'slip'
    ],
    '🩳': [
        'Acortes',
        ':shorts:',
        'bañador',
        'bermudas',
        'calzoncillos',
        'pantalones cortos',
        'ropa interior',
        'shorts'
    ],
    '🛼': [
        'Patín de Roller',
        ':roller_skate:',
        'Patín en línea',
        'Derby Roller',
        'patín',
        'patín de 4 ruedas',
        'patín de cuatro ruedas',
        'patines'
    ],
    '🩴': [
        'Voltear Flop',
        ':flip_flop:',
        'Arenas de Thong',
        'chancla',
        'chancla de dedo',
        'chancleta',
        'chinela',
        'sandalia'
    ],
    '🪖': [
        'Casco Militar',
        ':military_helmet:',
        'casco',
        'ejército',
        'guerra',
        'guerrero',
        'soldado'
    ],
    '🩰': [
        'Zapatos de ballet',
        ':ballet_shoes:',
        'Zapato de Pointe',
        'bailar',
        'balé',
        'ballet',
        'danza',
        'zapatillas de ballet'
    ],
    '🩼': [
        'Muleta',
        ':crutch:',
        'ayuda para la movilidad',
        'bastón',
        'discapacidad',
        'lesión',
        'palo'
    ]
};
/*hands and parts of body*/
emojis_language[lang][12] = {
    '👋{{skin_tone}}': [
        'Señal de mano ondulada',
        ':wave:',
        ':waving_hand:',
        'Adiós',
        'Onda de mano',
        'Hola',
        'Hi',
        'agitar',
        'mano',
        'mano saludando',
        'saludar',
        'saludo'
    ],
    '🖐{{skin_tone}}': [
        'Mano con dedos jugados',
        ':hand_splayed:',
        ':raised_hand_with_fingers_splayed:',
        ':hand_with_fingers_splayed:',
        'Cinco manos',
        'Mano jugada',
        'Mano criada con dedos jugados',
        'abierta',
        'dedo',
        'mano'
    ],
    '🤚{{skin_tone}}': [
        'Atrás de la mano criado',
        ':raised_back_of_hand:',
        ':back_of_hand:',
        'Retroceso',
        'dorso',
        'dorso de la mano',
        'levantado',
        'mano'
    ],
    '✋{{skin_tone}}': [
        'Mano criada',
        ':raised_hand:',
        ':hand:',
        'Cinco Altos',
        'Parar',
        'choca esos cinco',
        'levantada',
        'mano'
    ],
    '🖖{{skin_tone}}': [
        'Saludo vulcano',
        ':vulcan_salute:',
        'Spock',
        'Star Trek',
        'Mano criada con parte entre el medio y los dedos del anillo',
        'mano',
        'saludo',
        'vulcano'
    ],
    '👌{{skin_tone}}': [
        'Cartel de mano OK',
        ':ok_hand:',
        'Vale',
        'Perfecto',
        'Sí',
        'aprobación',
        'mano',
        'ok',
        'señal de aprobación con la mano'
    ],
    '✌{{skin_tone}}': [
        'Mano de Victoria',
        ':victory_hand:',
        'Cotizaciones aéreas',
        'Cartel de Paz',
        'Signo V',
        'mano',
        'mano con señal de victoria',
        'señal de victoria',
        'victoria'
    ],
    '🤞{{skin_tone}}': [
        'Dedos Cruzados',
        ':crossed_fingers:',
        'Buena suerte',
        'Mano con índices y dedos medianos encontrados',
        'cruzar',
        'dedos',
        'mano',
        'suerte'
    ],
    '🤟{{skin_tone}}': [
        'Gesto Amor-Tú',
        ':love_you_gesture:',
        ':i_love_you_hand_sign:',
        'Te encanta el cartel de mano',
        'gesto de te quiero',
        'mano',
        'quiero'
    ],
    '🤘{{skin_tone}}': [
        'Signo de los cuernos',
        ':the_horns:',
        ':sign_of_the_horns:',
        ':metal:',
        'Dedos del Diablo',
        'Metal pesado',
        'Roca encendida',
        'cuernos',
        'dedo',
        'mano',
        'mano haciendo el signo de cuernos',
        'rock'
    ],
    '🤙{{skin_tone}}': [
        'Llámame firma de mano',
        ':call_me_hand:',
        ':call_me:',
        'Mano del teléfono',
        'Shaka',
        'llamar',
        'mano',
        'mano haciendo el gesto de llamar',
        'meñique',
        'pulgar'
    ],
    '🤏{{skin_tone}}': [
        'Mano apiladora',
        ':pinching_hand:',
        'mano pellizcando',
        'pellizco',
        'poco',
        'poquito'
    ],
    '👈{{skin_tone}}': [
        'Indice a la izquierda',
        ':backhand_index_pointing_left:',
        ':point_left:',
        'Índice blanco izquierdo en la parte trasera',
        'dedo',
        'dorso de mano con índice a la izquierda',
        'índice',
        'izquierda',
        'mano'
    ],
    '👉{{skin_tone}}': [
        'Indice a la derecha de puntaje a la espalda',
        ':backhand_index_pointing_right:',
        ':point_right:',
        'Índice blanco derecho de puntaje en la parte trasera',
        'dedo',
        'derecha',
        'dorso de mano con índice a la derecha',
        'índice',
        'mano'
    ],
    '👆{{skin_tone}}': [
        'Puntuación de índices a mano derecha',
        ':point_up_2:',
        ':backhand_index_pointing_up:',
        'Índice en la parte trasera de Punto Blanco Arriba',
        'Dedo medio',
        'apuntar',
        'arriba',
        'dedo',
        'dorso de mano con índice hacia arriba',
        'mano'
    ],
    '👇{{skin_tone}}': [
        'Puntuación de índices en la parte inferior',
        ':point_down:',
        ':backhand_index_pointing_down:',
        'Índice blanco abajo de puntaje a la espalda',
        'Puntuación abajo',
        'abajo',
        'apuntar',
        'dedo',
        'dorso de mano con índice hacia abajo',
        'mano'
    ],
    '☝{{skin_tone}}': [
        'Indice de apuntar con el dedo',
        ':point_up:',
        ':index_pointing_up:',
        'Índice de Puntuación de White Up',
        'Secreto',
        'apuntar',
        'arriba',
        'dedo',
        'dedo índice hacia arriba',
        'mano'
    ],
    '🖕{{skin_tone}}': [
        'Dedo medio',
        ':middle_finger:',
        'Voltear el pájaro',
        'Dedo ruidoso',
        'Mano con dedos medianos extendidos',
        'corazón',
        'dedo',
        'dedo corazón hacia arriba',
        'mano',
        'peineta'
    ],
    '👍{{skin_tone}}': [
        'Señal de Pulgares',
        ':thumbs_up_sign:',
        'Me gusta',
        'Sí',
        'arriba',
        'mano',
        'pulgar',
        'pulgar hacia arriba',
        'señal'
    ],
    '👎{{skin_tone}}': [
        'Señal de pulgar abajo',
        ':thumbs_down_sign:',
        'Malo',
        'Dislike',
        'Nu',
        'abajo',
        'mano',
        'pulgar',
        'pulgar hacia abajo',
        'señal'
    ],
    '✊{{skin_tone}}': [
        'Puño criado',
        ':raised_fist:',
        'Bomba de puño',
        'cerrado',
        'mano',
        'puñetazo',
        'puño',
        'puño en alto'
    ],
    '👊{{skin_tone}}': [
        'Puño entrante',
        ':oncoming_fist:',
        'Bro Fist',
        'Brofist',
        'Bump de puño',
        'Golpear',
        'Puño cerrado',
        'Cartel de mano con puñado',
        'puñetazo',
        'puño'
    ],
    '🤛{{skin_tone}}': [
        'Bump del puño izquierdo',
        ':left_fist_bump:',
        'izquierda',
        'puño',
        'puño hacia la izquierda'
    ],
    '🤜{{skin_tone}}': [
        'Bump de puño derecho',
        ':right_fist:bump:',
        'derecha',
        'puño',
        'puño hacia la derecha'
    ],
    '🤌{{skin_tone}}': [
        'Dedos apilados',
        ':pinched_fingers:',
        'Ma Che Vuoi',
        'Bolsa de dedos',
        'dedos',
        'dedos juntos apuntando hacia arriba',
        'gesto',
        'italia',
        'italiano',
        'mano',
        'sarcasmo'
    ],
    '👏{{skin_tone}}': [
        'Señal de manos aplastante',
        ':cap:',
        ':clapping_hands:',
        'Aplausos',
        'Clap',
        'Aplaudo',
        'Carra de golf',
        'Ronda de Aplausos',
        'aplaudir',
        'manos',
        'manos aplaudiendo',
        'palmas',
        'señal'
    ],
    '🙌{{skin_tone}}': [
        'Persona que aumenta las dos manos en la Celebración',
        ':raised_hands:',
        ':raising_hands:',
        'Manos en aumento',
        'Armas en el aire',
        'Banzai',
        'Miráculo de Festivus',
        'Hallelujah',
        'Alabar manos',
        'Dos manos',
        'celebración',
        'gesto',
        'hurra',
        'mano',
        'manos levantadas celebrando'
    ],
    '👐{{skin_tone}}': [
        'Abrir signo de manos',
        ':open_hands_sign:',
        'Enchufe',
        'Manos de Jazz',
        'abiertas',
        'manos'
    ],
    '🤲{{skin_tone}}': [
        'Palms arriba juntos',
        ':palms_up_together:',
        'Dua',
        'oración',
        'palmas hacia arriba juntas'
    ],
    '🤝{{skin_tone}}': [
        'Apretón de manos',
        ':handshake:',
        'Manos agitadas',
        'acuerdo',
        'apretón',
        'manos'
    ],
    '🙏{{skin_tone}}': [
        'Manos plegadas',
        ':folded_hands:',
        'Namaste',
        'Por favor',
        'Oración',
        'Gracias.',
        'Persona con manos plegadas',
        'gracias',
        'mano',
        'manos en oración',
        'orar',
        'rezar'
    ],
    '✍{{skin_tone}}': [
        'Mano Escritora',
        ':writing_hand:',
        'escribir',
        'lápiz',
        'mano',
        'mano escribiendo'
    ],
    '🫱{{skin_tone}}': [
        'Mano hacia la derecha',
        ':rightwards_hand:',
        'a la derecha',
        'derecha',
        'mano'
    ],
    '🫲{{skin_tone}}': [
        'Mano a la izquierda',
        ':leftwards_hand:',
        'a la izquierda',
        'izquierda',
        'mano',
        'mano hacia la izquierda'
    ],
    '🫳{{skin_tone}}': [
        'Mano Abajo',
        ':palm_down_hand:',
        'bajar',
        'descartar',
        'fuera',
        'mano con la palma hacia abajo',
        'no',
        'quita',
        'rechazar'
    ],
    '🫴{{skin_tone}}': [
        'Mano de palma arriba',
        ':palm_up_hand:',
        'acércate',
        'dame',
        'mano con la palma hacia arriba',
        'ofrecer',
        'trae',
        'ven'
    ],
    '🫰{{skin_tone}}': [
        'Mano con el dedo con el índice y el pulgar Cruzado',
        ':hand_with_index_finger_and_thumb_crossed:',
        'amor',
        'caro',
        'chasquido',
        'corazón',
        'dinero',
        'mano con dedo índice y pulgar cruzados'
    ],
    '🫵{{skin_tone}}': [
        'Puntuación de índices en el visor',
        ':index_pointing_at_the_viewer:',
        'apuntar',
        'dedo índice apuntándote a ti',
        'ti',
        'tú'
    ],
    '🫶{{skin_tone}}': [
        'Manos del corazón',
        ':heart_hands:',
        'Amor',
        'manos formando un corazón'
    ],
    '💪{{skin_tone}}': [
        'Biceps flexados',
        ':flexed_biceps:',
        'Musculares de brazo flexionantes',
        'Musle',
        'Fuerte',
        'bíceps',
        'cómic',
        'flexionado',
        'músculo'
    ],
    '🦵{{skin_tone}}': [
        'Pata',
        ':leg:',
        'extremidad',
        'patada',
        'pierna'
    ],
    '🦶{{skin_tone}}': [
        'Alimento',
        ':foot:',
        'patada',
        'pie',
        'pisotón'
    ],
    '👂{{skin_tone}}': [
        'Gema',
        ':ear:',
        'Ojos',
        'Escuchando',
        'cuerpo',
        'oreja'
    ],
    '👃{{skin_tone}}': [
        'Nariz',
        ':nose:',
        'Fundición',
        'Sniffing',
        'Stinky',
        'cuerpo'
    ],
    '🦻{{skin_tone}}': [
        'Ear con ayuda de oído',
        ':ear_with_hearing_aid:',
        'accesibilidad',
        'audífono',
        'oreja con audífono',
        'prótesis auditiva',
        'sordo'
    ],
    '🧠': [
        'Cerebro',
        ':brain:',
        ':pink:',
        'inteligente'
    ],
    '🦷': [
        'Diente',
        ':tooth:',
        ':white:',
        'dentista',
        'molar',
        'muela'
    ],
    '👀': [
        'Ojos',
        ':eyes:',
        'Bolas',
        'Ojos Shifty',
        'Ojos sabios',
        'cara'
    ],
    '👁️': [
        'Ojo',
        ':eye:',
        'Ojo único',
        'cuerpo'
    ],
    '👅': [
        'Lengua fuera',
        ':tongue_out:',
        ':red:',
        'cuerpo',
        'lengua'
    ],
    '👄': [
        'Boca',
        ':mouth:',
        'Labios besados',
        'Labios',
        ':red:'
    ],
    '🫦': [
        'Bitting labio',
        ':biting_lip:',
        'Labios',
        ':red:',
        'ansioso',
        'incómodo',
        'labio mordido',
        'ligar',
        'miedo',
        'nervioso',
        'preocupado'
    ],
    '🫀': [
        'Corazón anatómico',
        ':anatomical_heart:',
        ':red:',
        'anatomía',
        'cardiología',
        'corazón',
        'corazón humano',
        'latido',
        'órgano',
        'pulso'
    ],
    '🫁': [
        'Trozos',
        ':lungs:',
        ':red:',
        'exhalar',
        'inhalar',
        'órgano',
        'pulmones',
        'respiración',
        'respirar'
    ],
    '🦾': [
        'Brazo mecánico',
        ':mechanical_arm:',
        'Fuerte',
        ':gray:',
        ':grey:',
        'accesibilidad',
        'ortopedia',
        'prótesis'
    ],
    '🦿': [
        'Pata mecánica',
        ':mechanical_leg:',
        ':gray:',
        ':grey:',
        'accesibilidad',
        'ortopedia',
        'pierna mecánica',
        'prótesis'
    ],
    '💅{{skin_tone}}': [
        'Polaco de uña',
        ':nail_polish:',
        'Dedos',
        'Manicure',
        'Nonchalant',
        'cosmética',
        'esmalte',
        'manicura',
        'pintarse las uñas',
        'uñas'
    ],
    '🤳{{skin_tone}}': [
        'Selfi',
        ':selfie:',
        'Cámara de teléfono',
        'Mano Selfie',
        'autofoto',
        'cámara',
        'selfie',
        'teléfono'
    ],
    '🫸{{skin_tone}}': [
        'Mano empujando hacia la derecha',
        ':rightwards_pushing_hand:',
        'a la derecha',
        'choca esos cinco',
        'detener',
        'empujar',
        'rechazar',
        'stop'
    ],
    '🫷{{skin_tone}}': [
        'Mano empujando hacia la izquierda',
        ':leftwards_pushing_hand:',
        'a la izquierda',
        'choca esos cinco',
        'detener',
        'empujar',
        'rechazar',
        'stop'
    ],
    '🫆': [
        'Huella dactilar',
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
        'delito',
        'forense',
        'huella',
        'huella digital',
        'identidad',
        'misterio',
        'rastro',
        'seguridad'
    ]
};
/*other*/
emojis_language[lang][13] = {
    '💩': [
        'Pila de Poo',
        ':pile_of_poo:',
        'Tierra de perro',
        'Arco sonriente',
        ':brown:',
        'caca',
        'caca con ojos',
        'cómic',
        'mierda',
        'mojón'
    ],
    '💋': [
        'Beso Marca',
        ':kiss_mark:',
        'Labios besados',
        ':red:',
        'beso',
        'labios',
        'marca de beso',
        'romance'
    ],
    '🦴': [
        'Hueso',
        ':bone:',
        'esqueleto'
    ],
    '🧳': [
        'Maletín',
        ':luggage:',
        'Traje',
        'equipaje',
        'maleta',
        'viajar'
    ],
    '🌂': [
        'Ámbrella cerrada',
        ':closed_umbrella:',
        'Colapsado Umbrella',
        'Umbrella rosa',
        ':pink:',
        ':purple:',
        'accesorios',
        'lluvia',
        'paraguas',
        'paraguas cerrado'
    ],
    '☂️': [
        'Paraguas',
        ':umbrella:',
        ':purple:',
        'lluvia',
        'paraguas abierto'
    ],
    '☔': [
        'Umbrella con gotas de lluvia',
        ':umbrella_with_rain_drops:',
        ':umbrella:',
        'Lluviando',
        'Rainy',
        'gotas',
        'lluvia',
        'paraguas',
        'paraguas con gotas de lluvia'
    ],
    '🧵': [
        'Spool del hilo',
        ':spool_of_thread:',
        'aguja',
        'carrete',
        'coser',
        'costura',
        'hilo'
    ],
    '🧶': [
        'Bola de Yarn',
        ':ball_of_yarn:',
        'bola',
        'croché',
        'ovillo',
        'punto',
        'tejer'
    ],
    '💄': [
        'Pintalabios',
        ':lipstick:',
        'Brillo del labio',
        'Makeup',
        ':red:',
        'barra',
        'cosmética',
        'labios',
        'maquillaje'
    ],
    '💍': [
        'Anillo',
        ':ring:',
        'Anillo de Diamante',
        'Anillo de compromiso',
        'diamante'
    ],
    '💎': [
        'Piedra preciosa',
        ':gem_stone:',
        'Diamante',
        'Gema',
        'Joya',
        ':blue:',
        'piedra',
        'preciosa'
    ],
    '💥': [
        'Símbolo de colisión',
        ':collision_symbol:',
        'Bang',
        'Explotar',
        'Impacto',
        'Chispa Roja',
        'Explosión',
        'colisión',
        'cómic'
    ],
    '💫': [
        'Símbolo de Dizzy',
        ':dizzy_symbol:',
        'Círculo y estrella',
        ':yellow:',
        'cómic',
        'emoción',
        'estrella',
        'mareo',
        'símbolo de mareo'
    ],
    '💦': [
        'Símbolo de Sweat Arrojadizo',
        'suda_gotas',
        'sudader_gotas',
        'Plewds',
        'Agua aplastante',
        'Gotas de agua',
        ':blue:',
        'cómic',
        'emoción',
        'gotas de sudor',
        'sudor'
    ],
    '💨': [
        'Dashing Ausente',
        ':dashing_away:',
        'Rápido',
        'Vapor',
        'Viento',
        'Símbolo Dash',
        'Polvo de viento',
        'carrera',
        'cómic',
        'correr',
        'humo',
        'salir corriendo'
    ],
    '🌬️': [
        'Cara del viento',
        ':wind_face:',
        'Viento Brillante',
        'Naturaleza Madre',
        'Cara floreciente de viento',
        ':white:',
        'cara',
        'cara de viento',
        'nube',
        'soplar',
        'viento'
    ],
    '🐾': [
        'Impresiones Paw',
        ':paw_prints:',
        'Impresiones Paw de Gat',
        'Impresiones Paw de Perro',
        'Impresiones Paw de Kitten',
        'Impresiones Puppy Paw',
        'huellas',
        'huellas de pezuñas',
        'pezuñas'
    ],
    '🕸️': [
        'Web de Spider',
        ':spider_web:',
        'Telaraña',
        'Web',
        'Tela de araña',
        'araña',
        'tela'
    ],
    '🦠': [
        'Microbios',
        ':microbe:',
        'Celda',
        'Coronavirus',
        'COVID-19',
        'Germen',
        'Microorganismo',
        'Virus',
        ':green:',
        'ameba',
        'bacteria',
        'microbio'
    ],
    '💐': [
        'Tienda de Flores',
        ':bouquet_of_flowers:',
        'bouquet',
        'flores',
        'ramo',
        'ramo de flores'
    ],
    '🌍': [
        'Globo mostrando Europa-África',
        ':globe_showing_europe_africa:',
        ':earth_africa:',
        'Tierra',
        'Globo',
        'Planeta',
        'Mundo',
        'Globo mostrando a Europa y África',
        ':blue:',
        'África',
        'Europa',
        'globo terráqueo mostrando Europa y África'
    ],
    '🌎': [
        'Globo mostrando Américas',
        ':globe_showing_americas:',
        ':earth_americas:',
        'Tierra',
        'Globo',
        'Planeta',
        'Mundo',
        ':blue:',
        'América',
        'globo terráqueo mostrando América'
    ],
    '🌏': [
        'Globo terráqueo mostrando Asia y Australia',
        ':globe_showing_asia_australia:',
        ':earth_asia:',
        'Tierra',
        'Globo',
        'Planeta',
        'Mundo',
        'Globe Showing Asia y Australia',
        ':blue:',
        'Asia',
        'Australia'
    ],
    '🌐': [
        'Globo con Meridianos',
        ':globe_with_meridians:',
        'Internet',
        'World Wide Web',
        'WWW',
        'globo',
        'globo terráqueo con meridianos',
        'meridianos',
        'mundo',
        'Tierra'
    ],
    '🌑': [
        'Símbolo de Luna Nueva',
        ':new_moon:',
        'Luna Oscura',
        'Luna Sombra',
        'Eclipse solar',
        ':black:',
        'luna',
        'luna nueva',
        'oscuridad'
    ],
    '🌒': [
        'Símbolo de Luna Crescente de Cera',
        ':waxing_crescent_moon:',
        ':yellow:',
        ':black:',
        'creciente',
        'cuarto',
        'espacio',
        'luna'
    ],
    '🌓': [
        'Primer símbolo de Quarter Moon',
        ':first_quarter_moon:',
        ':yellow:',
        ':black:',
        'creciente',
        'cuarto',
        'espacio',
        'luna',
        'luna en cuarto creciente'
    ],
    '🌔': [
        'Símbolo de Luna Gibbous Waxing',
        ':moon:',
        ':waxing_gibbous_moon:',
        ':yellow:',
        ':black:',
        'creciente',
        'gibosa',
        'luna'
    ],
    '🌕': [
        'Símbolo Luna Llena',
        ':full_moon:',
        ':yellow:',
        'llena',
        'luna',
        'plenilunio'
    ],
    '🌖': [
        'Símbolo de Luna Gibbous Luna',
        ':waning_gibbous_moon:',
        ':yellow:',
        ':black:',
        'gibosa',
        'luna',
        'menguante'
    ],
    '🌗': [
        'Último símbolo de Quarter Moon',
        ':last_quarter_moon:',
        ':yellow:',
        ':black:',
        'cuarto',
        'luna',
        'luna en cuarto menguante',
        'menguante'
    ],
    '🌘': [
        'Símbolo de Luna Crescente Despertante',
        ':waning_crescent_moon:',
        ':yellow:',
        ':black:',
        'luna',
        'menguante'
    ],
    '🌙': [
        'Luna Crescente',
        ':crescent_moon:',
        ':yellow:',
        'creciente',
        'espacio',
        'luna'
    ],
    '🌚': [
        'Luna Nueva con cara',
        ':new_moon_with_face:',
        'Luna espeluznante',
        'Cara de Luna Oscura',
        'Luna Molester',
        ':black:',
        ':gray:',
        ':grey:',
        'cara',
        'espacio',
        'luna'
    ],
    '🌝': [
        'Luna llena con cara',
        ':full_moon_with_face:',
        'Moonface',
        'Luna Smiley',
        'Luna sonriente',
        ':yellow:',
        'cara',
        'llena',
        'luna'
    ],
    '🌛': [
        'Primer Quarter Luna con Cara',
        ':first_quarter_moon_with_face:',
        ':first_quarter_moon_face:',
        ':yellow:',
        'cara',
        'creciente',
        'cuarto',
        'espacio',
        'luna',
        'luna de cuarto creciente con cara'
    ],
    '🌜': [
        'Última Luna con cara',
        ':last_quarter_moon_with_face:',
        ':last_quarter_moon_face:',
        ':yellow:',
        'cara',
        'creciente',
        'cuarto',
        'espacio',
        'luna',
        'luna de cuarto menguante con cara'
    ],
    '🌞': [
        'Sol con cara',
        ':sun_with_face:',
        'Sol Smiley',
        'Sunface',
        'Sol sonriente',
        ':yellow:',
        'brillante',
        'cara',
        'sol'
    ],
    '☀️': [
        'Sol',
        ':sun:',
        'Resplandor',
        ':yellow:',
        'espacio',
        'rayos',
        'soleado'
    ],
    '⭐': [
        'Estrella',
        ':star:',
        'Estrella Media Blanca',
        ':yellow:',
        'estelar'
    ],
    '🌟': [
        'Estrella brillante',
        ':glowing_star:',
        ':yellow:',
        'brillante',
        'estrella',
        'resplandeciente'
    ],
    '☁️': [
        'Nube',
        ':cloud:',
        'Nublado',
        'Soberanía',
        ':white:',
        'tiempo'
    ],
    '⛅': [
        'Nube Behind Sol',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        ':white:',
        'nube',
        'sol',
        'sol con nubes',
        'sol detrás de una nube'
    ],
    '⛈️': [
        'Nube con relámpago y lluvia',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        'Nube de truenos y lluvia',
        ':white:',
        'lluvia',
        'nube',
        'nube con rayo y lluvia',
        'trueno'
    ],
    '🌤️': [
        'Sol blanco con nube pequeña',
        ':mostly_sunny:',
        ':sun_behind_small_cloud:',
        ':sun_small_cloud:',
        ':white_sun_small_cloud:',
        ':white_sun_with_small_cloud:',
        ':white:',
        'nube',
        'sol',
        'sol detrás de una nube pequeña'
    ],
    '🌥️': [
        'Nube grande del sol Behind',
        ':sun_behind_large_cloud:',
        'Nube del Sol Blanco Behind',
        ':white:',
        'nube',
        'sol',
        'sol detrás de una nube grande'
    ],
    '🌦️': [
        'Blanco Sol Behind Cloud con lluvia',
        ':sun_behind_rain_cloud:',
        ':partly_sunny_rain:',
        ':white_sun_rain_cloud:',
        ':white_sun_behind_cloud_with_rain:',
        ':white:',
        'lluvia',
        'nube',
        'sol',
        'sol detrás de una nube con lluvia'
    ],
    '🌧️': [
        'Nube con lluvia',
        ':cloud_with_rain:',
        ':white:',
        'lluvia',
        'nube'
    ],
    '🌨️': [
        'Nube con nieve',
        ':cloud_with_snow:',
        ':white:',
        'frío',
        'nieve',
        'nube'
    ],
    '🌩️': [
        'Nube con relámpago',
        ':cloud_with_lightning:',
        ':white:',
        'nube',
        'nube con rayo',
        'rayo'
    ],
    '🌪️': [
        'Tornado',
        ':tornado:',
        'Nube con Tornado',
        'nube',
        'torbellino'
    ],
    '🌫️': [
        'Niebla',
        ':fag:',
        ':white:',
        ':gray:',
        ':grey:',
        'nube'
    ],
    '🌈': [
        'Arco Rainbow',
        ':rainbow:',
        'Pasar Gay',
        'Arco Rainbow primario',
        'LGBTQIA+',
        'LGBT+',
        'arcoíris',
        'colores',
        'lluvia'
    ],
    '❄️': [
        'Copo de nieve',
        ':snowflake:',
        'Nieve',
        ':white:',
        'frío'
    ],
    '🌀': [
        'Clonar',
        ':cyclone:',
        'Huracán',
        'Espiral',
        'Circuito',
        'Tornado',
        'ciclón',
        'mareo',
        'tifón'
    ],
    '⚡': [
        'Cartel de alto voltaje',
        ':high_voltage_sign:',
        'Rayo',
        'Tornillo',
        'Alto voltaje',
        'electricidad',
        'peligro',
        'peligro de alto voltaje',
        'señal de alto voltaje',
        'voltaje'
    ],
    '☃️': [
        'Muñeco de nieve',
        ':snowman:',
        'Muñeco de nieve con Copos de Nieve',
        ':white:',
        'muñeco de nieve con nieve',
        'nieve'
    ],
    '⛄': [
        'Muñeco de nieve sin nieve',
        'nieve_sin_nieve',
        ':snowman:',
        'El muñeco de nieve',
        'Olaf',
        'Muñeco de nieve',
        ':white:',
        'nieve'
    ],
    '☄️': [
        'Cometa',
        ':comet:',
        'espacio',
        'meteorito'
    ],
    '🔥': [
        'Fuego',
        ':fire:',
        'Llama',
        'Calor',
        'Lit',
        'Racha',
        ':red:'
    ],
    '💧': [
        'Gota',
        ':droplet:',
        'Agua',
        'Gota de agua',
        ':blue:',
        'cómic',
        'sudor'
    ],
    '✨': [
        'Chispas',
        ':sparkles:',
        'Brillo',
        'Shiny',
        'Nuevo',
        '*',
        'bengala',
        'estrellas'
    ],
    '🫟': [
        'Salpicadura',
        ':splatter:',
        'drip',
        'holi',
        'ink',
        'liquid',
        'mess',
        'paint',
        'spill',
        'stain',
        'gotear',
        'líquido',
        'mancha',
        'manchar',
        'pintura',
        'salpicar',
        'tinta'
    ],
    '🌊': [
        'Ola de agua',
        ':water_wave:',
        'Playa',
        'Ola del océano',
        'Mar',
        ':blue:',
        'océano',
        'ola',
        'ola de mar'
    ],
    '🎄': [
        'Árbol de Navidad',
        'Navidad',
        ':green:',
        'abeto de Navidad',
        'árbol',
        'celebración'
    ],
    '🎃': [
        'Farol de Jack',
        'linterna de jack',
        'Halloween',
        'Calabaza',
        ':orange:',
        'calabaza de Halloween',
        'celebración',
        'linterna'
    ],
    '🌻': [
        'Flor aislante',
        ':sunflower:',
        'Flor amarilla',
        ':yellow:',
        'flor',
        'girasol',
        'sol'
    ],
    '🌼': [
        'Flor',
        ':blossom:',
        'Flor floreciente',
        'Daisy',
        'Flor amarilla',
        ':yellow:'
    ],
    '🌷': [
        'Tulipán',
        ':tulip:',
        ':pink:',
        'flor'
    ],
    '🌹': [
        'Flor de rosas',
        ':rose_flower:',
        'Rosa Roja',
        ':red:',
        'flor',
        'rosa'
    ],
    '☘️': [
        'Roca de chambre',
        ':shamrock:',
        'Trébol',
        'Espuma',
        ':green:',
        'planta'
    ],
    '🍀': [
        'Trébol de Cuatro Hojas',
        ':four_leaf_clover:',
        'Trébol',
        'Irlanda',
        'Suerte',
        'Fortuna',
        ':green:'
    ],
    '🌸': [
        'Flor de cerezo',
        ':cherry_blossom:',
        'Flor rosa',
        'Sakura',
        ':pink:',
        'cerezo',
        'flor'
    ],
    '💮': [
        'Flor blanca',
        ':white_flower:',
        'Cherry Blossom',
        'Papel Doily',
        'Sello bien hecho',
        ':white:',
        'blanca',
        'flor'
    ],
    '🌺': [
        'Flor de hibisco',
        ':hibiscus:',
        ':red:',
        'flor',
        'hibisco'
    ],
    '🏵️': [
        'Roseta',
        ':rosette:',
        ':orange:',
        ':yellow:',
        'flor',
        'planta'
    ],
    '🥀': [
        'Flor marchita',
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
        'flor',
        'marchita',
        'marchitada',
        'marchitarse'
    ],
    '🌱': [
        'Planta joven',
        ':seedling:',
        'Primavera',
        'Sprout',
        'Brote',
        ':green:',
        'plantón'
    ],
    '🌲': [
        'Árbol Evergreen',
        ':evergreen_tree:',
        'Árbol del Fir',
        'Árbol de pino',
        ':green:',
        'árbol',
        'árbol de hoja perenne',
        'hoja perenne',
        'perenne'
    ],
    '🌳': [
        'Árbol caduco',
        ':deciduous_tree:',
        'Árbol redondeado',
        ':green:',
        'árbol',
        'árbol de hoja caduca',
        'caducifolio',
        'hoja caduca'
    ],
    '🪾': [
        'Árbol sin hojas',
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
        'árbol',
        'deshojado',
        'estéril',
        'invierno',
        'madera',
        'muerto',
        'ramas',
        'sequía',
        'sin hojas',
        'tronco'
    ],
    '🌴': [
        'Árbol de palma',
        ':palm_tree:',
        'Árbol de Coco',
        ':green:',
        'árbol',
        'palmera'
    ],
    '🎋': [
        'Árbol de tanabata',
        ':tanabata_tree:',
        'Tanabata',
        'Árbol de deseos',
        'árbol',
        'celebración',
        'festividad'
    ],
    '🎍': [
        'Decoración de pino',
        ':pine_decoration:',
        'Bambú',
        'Kadomatsu',
        'Decoración de Año Nuevo',
        'año nuevo japonés',
        'celebración',
        'decoración'
    ],
    '🌵': [
        'Cactus',
        ':cactus:',
        'Desert',
        ':green:',
        'planta'
    ],
    '🌾': [
        'Hoja de arroz',
        ':sheaf_of_rice:',
        'Recortar',
        'Agricultura',
        'Trigo',
        'Gema de arroz',
        'arroz',
        'espiga',
        'espiga de arroz',
        'planta'
    ],
    '🌿': [
        'Hierba',
        ':herb:',
        'Recortar',
        'Planta',
        ':green:',
        'hoja',
        'verde'
    ],
    '🍁': [
        'Hoja de Arce',
        ':maple_leaf:',
        'Canadá',
        'Canadiense',
        'Arce',
        ':brown:',
        'hoja'
    ],
    '🍂': [
        'Hoja de Fallen',
        ':fallen_leaf:',
        'Hoja de Autumn',
        'Hojas de Autumn',
        'Hojas marrones',
        'Hojas de caída',
        'Hojas Fallen',
        ':brown:',
        'caída',
        'hojas',
        'hojas caídas'
    ],
    '🍃': [
        'Flutamiento de hojas en viento',
        ':leaf_fluttering_in_wind:',
        ':leaves:',
        'Hojas Verdes',
        'Primavera',
        ':green:',
        'hoja',
        'hojas revoloteando al viento',
        'revolotear',
        'soplar',
        'viento'
    ],
    '🪴': [
        'Planta en Maceta',
        ':potted_plant:',
        ':green:',
        'crecer',
        'maceta',
        'planta',
        'planta de maceta',
        'tiesto'
    ],
    '🪸': [
        'Coral',
        ':coral:',
        'Cambio climático',
        'arrecife',
        'océano'
    ],
    '🪷': [
        'Loto',
        ':lotus:',
        'Pureza',
        'Belleza',
        'Calmedad',
        'Serenidad',
        'budismo',
        'flor',
        'hinduismo'
    ],
    '🪻': [
        'Campanilla',
        ':hyacinth:',
        'Purple flower',
        ':purple:',
        'boca de dragón',
        'flor',
        'jacinto',
        'lavanda',
        'lila',
        'lupino'
    ],
    '🫛': [
        'Vaina',
        ':pea_pod:',
        ':green:',
        'edamame',
        'guisante',
        'judías',
        'legumbre',
        'soja',
        'verdura'
    ],
    '🫚': [
        'Raíz de jengibre',
        ':ginger:',
        'Spice',
        'Flavour',
        ':brown:',
        'cerveza',
        'especia',
        'garganta',
        'raíz'
    ],
    '🔑': [
        'Clave',
        ':key:',
        'Llave de Oro',
        ':gold:',
        ':yellow:',
        'contraseña',
        'llave'
    ],
    '🗝️': [
        'Llave antigua',
        ':old_key:',
        ':brown:',
        'antigua',
        'llave'
    ],
    '🔨': [
        'Martillo',
        ':hammer:',
        'Martillo de Garra',
        'Handyman',
        'Herramienta'
    ],
    '⛏️': [
        'Escoger',
        ':pick:',
        'Pico',
        'herramienta',
        'mina'
    ],
    '🪓': [
        'Hacha',
        ':axe:',
        'bombero',
        'cortar',
        'dividir',
        'hachuela',
        'madera',
        'talar'
    ],
    '🪚': [
        'Aviso de carpintería',
        ':carpentry_saw:',
        'carpintería',
        'carpintero',
        'herramienta',
        'sierra',
        'sierra de carpintería',
        'talar'
    ],
    '🪛': [
        'Destornillador',
        ':screwdriver:',
        'atornillador',
        'herramienta',
        'tornillo'
    ],
    '🪝': [
        'Gancho',
        ':hook:',
        'agarrar',
        'anzuelo',
        'atrapar',
        'garfio'
    ],
    '🪠': [
        'Desatascador',
        ':plunger:',
        'fontanero',
        'retrete',
        'servicio',
        'succión'
    ],
    '🪣': [
        'Cubo',
        ':bucket:',
        'balde',
        'barreño',
        'cuba',
        'cubeta'
    ],
    '🔩': [
        'Nuez y perno',
        ':nut_and_bolt:',
        'Rayo',
        'Tornillo',
        ':gray:',
        ':grey:',
        'herramienta',
        'tornillo y tuerca',
        'tuerca'
    ],
    '🗜️': [
        'Limitar',
        ':clamp:',
        'Vice de Mesa',
        'WinZip',
        'Compresión',
        ':gray:',
        ':grey:',
        'herramienta',
        'tornillo',
        'tornillo de banco'
    ],
    '🔒': [
        'Bloqueado',
        ':locked:',
        'Bloqueo cerrado',
        'Lápiz',
        'candado',
        'cerrado',
        'cerrar'
    ],
    '🔓': [
        'Desbloqueado',
        ':unlocked:',
        'Abrir Padlock',
        'Abrir bloqueo',
        'abierto',
        'abrir',
        'candado'
    ],
    '🔏': [
        'Bloqueado con Pen',
        ':locked_with_pen:',
        'Bloquear y Pen',
        'Bloquear con alfilera',
        'Bloquear con tinta',
        'candado',
        'candado con pluma estilográfica',
        'cerrado',
        'estilográfica',
        'pluma',
        'privacidad'
    ],
    '🔐': [
        'Bloqueado con clave',
        ':locked_with_key:',
        'Bloqueo cerrado con clave',
        'candado',
        'candado cerrado y llave',
        'cerrado',
        'llave',
        'seguro'
    ],
    '🗡️': [
        'Puñal',
        ':dagger:',
        'Arma de cuchillo',
        ':gray:',
        ':grey:',
        'arma',
        'cuchillo',
        'daga'
    ],
    '⚔️': [
        'Espadas Cruzadas',
        ':crossed_swords:',
        ':gray:',
        ':grey:',
        'arma',
        'cruzadas',
        'espadas'
    ],
    '🔫': [
        'Pistola de agua',
        ':pistol:',
        'Arma',
        'Revolver',
        'Arma de ardilla',
        'Ametralladora',
        'agua',
        'juguete',
        'pistola',
        'verano'
    ],
    '🧰': [
        'Caja de herramientas',
        ':toolbox:',
        ':red:',
        'armario',
        'herramienta',
        'mecánico'
    ],
    '🧲': [
        'Imán',
        ':magnet:',
        ':red:',
        'atracción',
        'herradura',
        'magnético'
    ],
    '💉': [
        'Jeringuilla',
        ':syringe:',
        'Donación de sangre',
        'Prueba de sangre',
        'Aguja',
        'Vinculación',
        'sangre',
        'enfermo',
        'ill',
        'jeringa',
        'medicina',
        'médico'
    ],
    '🧬': [
        'ADN',
        ':dna:',
        'Doble hélice ADN',
        'biólogo',
        'evolución',
        'gen',
        'genética',
        'vida'
    ],
    '🧪': [
        'Probar tubo',
        ':test_tube:',
        ':green:',
        'ciencia',
        'experimento',
        'laboratorio',
        'química',
        'químico',
        'tubo de ensayo'
    ],
    '🛏️': [
        'Cama',
        ':bed:',
        'Cuarto de cama',
        'dormir',
        'hotel'
    ],
    '🛋️': [
        'Sofá y Lámpara',
        ':couch_and_lamp:',
        'Salón',
        'Ajuste',
        'Sofá',
        'hotel',
        'lámpara'
    ],
    '🪑': [
        'Silla',
        ':chair:',
        'asiento',
        'sentarse'
    ],
    '🚪': [
        'Puerta',
        ':door:',
        'Puerta delantera'
    ],
    '🪟': [
        'Ventana',
        ':window:',
        'abertura',
        'apertura',
        'cristal',
        'marco',
        'transparente',
        'vista'
    ],
    '🪜': [
        'Escalera',
        ':ladder:',
        'escalar',
        'escalerilla',
        'escalón',
        'peldaño'
    ],
    '🪞': [
        'Espejo',
        ':mirror:',
        'espéculo',
        'reflector',
        'reflejo'
    ],
    '🚽': [
        'Baño',
        ':toilet:',
        'Batrimonio',
        'Lojo',
        'CR',
        ':white:',
        'inodoro',
        'váter',
        'wc'
    ],
    '🚿': [
        'Mostrar',
        ':shower:',
        'Cabeza del programa',
        'agua',
        'baño',
        'ducha'
    ],
    '🛁': [
        'Bañera',
        ':bathtub:',
        'Baño Bubble',
        ':shower:',
        'baño'
    ],
    '🧴': [
        'Botella de Loción',
        ':location_bottle:',
        'bote de crema',
        'champú',
        'crema',
        'hidratante',
        'protector solar'
    ],
    '🧷': [
        'Fijar de seguridad',
        ':safety_pin:',
        ':gray:',
        ':grey:',
        'imperdible',
        'pañal',
        'punk rock'
    ],
    '🧺': [
        'Cesta',
        ':basket:',
        ':brown:',
        'colada',
        'cosecha',
        'pícnic'
    ],
    '🧻': [
        'Rol de papel',
        ':roll_of_paper:',
        'Papel de baño',
        ':white:',
        'papel absorbente',
        'papel higiénico',
        'rollo de papel'
    ],
    '🧼': [
        'Bar de jabón',
        ':bar_of_soap:',
        'Tidy',
        'Clean',
        'Scrub',
        'bañarse',
        'enjabonarse',
        'jabón',
        'jabonera',
        'lavarse',
        'pastilla'
    ],
    '🧽': [
        'Esponja',
        ':sponge:',
        ':yellow:',
        'absorbente',
        'limpiar',
        'poroso'
    ],
    '🧯': [
        'Extinguisher de fuego',
        ':fire_extinguisher:',
        ':red:',
        'apagar',
        'extinguir',
        'extintor',
        'incendio'
    ],
    '🚬': [
        'Cigareta',
        ':cigarette:',
        'Símbolo de humo',
        'cigarrillo',
        'cigarro',
        'fumar'
    ],
    '⚰️': [
        'Ataúd',
        ':coffin:',
        'Casket',
        'Funerario',
        ':brown:',
        'muerte'
    ],
    '⚱️': [
        'Urna fúnebre',
        ':funeral_urn:',
        'Jarrón',
        'funeraria',
        'muerte',
        'urna'
    ],
    '🛡️': [
        'Escudo',
        ':shield:',
        'defensa'
    ],
    '⚙️': [
        'Equipo',
        ':gear:',
        'Ajustes',
        'Opciones',
        ':gray:',
        ':grey:',
        'engranaje',
        'herramienta'
    ],
    '⚒️': [
        'Martillo y pico',
        ':hammer_and_pick:',
        'Tools',
        'hammer',
        'pick',
        'tool',
        'herramienta',
        'martillo',
        'pico'
    ],
    '🛠️': [
        'Martillo y llave inglesa',
        ':hammer_and_wrench:',
        'Tools',
        'hammer',
        'spanner',
        'tool',
        'wrench',
        'herramienta',
        'llave inglesa',
        'martillo'
    ],
    '🔧': [
        'Llave inglesa',
        ':wrench:',
        'Tools',
        'home',
        'improvement',
        'spanner',
        'tool',
        'herramienta'
    ],
    '📒': [
        'Libro de contabilidad',
        ':ledger:',
        'Office',
        'notebook',
        'cuaderno'
    ],
    '💹': [
        'Mercado al alza',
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
        'alza',
        'mercado',
        'mercado alcista',
        'tabla'
    ],
    '✉️': [
        'Sobre',
        ':envelope:',
        'Office',
        'Email',
        'e-mail',
        'letter',
        'carta',
        'correo'
    ],
    '🗒️': [
        'Bloc de notas de espiral',
        ':spiral_notepad:',
        'Office',
        'note',
        'notepad',
        'pad',
        'spiral',
        'bloc',
        'cuaderno',
        'espiral',
        'notas'
    ],
    '⚖️': [
        'Escala de saldo',
        ':balance_scale:',
        'Escalas de justicia',
        'balanza',
        'justicia',
        'libra',
        'peso',
        'zodiaco'
    ],
    '⛓️': [
        'Cadenas',
        ':chains:',
        'cadena'
    ],
    '🔗': [
        'Enlace',
        ':link:',
        'Cadena',
        'Hiperenlace',
        'Cadena vinculada',
        ':gray:',
        ':grey:',
        'eslabón'
    ],
    '⛓️‍💥': [
        'Cadena rota',
        ':broken_chain:',
        'Chain',
        'Hyperlink',
        'Linked Chain',
        'Unlinked chain',
        ':gray:',
        ':grey:',
        'cadena',
        'esposas',
        'libertad',
        'romper',
        'rotura'
    ],
    '💀': [
        'Calavera',
        ':skull:',
        'Muerte',
        'Calavera gris',
        'Esqueleto',
        ':white:',
        'cara',
        'cuento',
        'monstruo'
    ],
    '☠️': [
        'Cráneo y huesos rosados',
        ':skull_and_crossbones:',
        ':white:',
        'calavera',
        'calavera y huesos cruzados',
        'cara',
        'huesos',
        'muerte'
    ],
    '🎡': [
        'Rueda de Ferris',
        ':ferris_wheel:',
        'Rueda grande',
        'Fairgroundl',
        'Rueda de observación',
        'atracciones',
        'entretenimiento',
        'feria',
        'noria',
        'noria de feria'
    ],
    '⛽': [
        'Bomba de combustible',
        'fuel_pump:',
        'Aceite',
        'Garganta',
        'Gas',
        ':red:',
        'bomba de gasolina',
        'combustible',
        'gasolina',
        'surtidor',
        'surtidor de gasolina'
    ],
    '🚨': [
        'Guerreros de Policía que revierten la luz',
        ':rotating_light:',
        ':police_police_car:',
        'Luz de emergencia',
        'Luz parpadeante',
        'Siren',
        ':red:',
        'coche de policía',
        'luces',
        'luces de policía',
        'policía'
    ],
    '🚥': [
        'Luz Tristal horizontal',
        ':horizontal_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        'luz',
        'semáforo horizontal',
        'señales de tráfico',
        'tráfico'
    ],
    '🚦': [
        'Luz Vertical',
        ':vertical_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        'luz',
        'semáforo',
        'semáforo vertical',
        'señales de tráfico',
        'tráfico'
    ],
    '⚓': [
        'Ancla de Patrón de Admiralidad',
        ':anchor:',
        'Pescador',
        'ancla',
        'barco',
        'gancho'
    ],
    '🚧': [
        'Cartel de Construcción',
        ':construction_sign:',
        'Señal de rayas de rayas negras y amarillas',
        ':yellow:',
        ':black:',
        'construcción',
        'obras',
        'señal',
        'señal de obras'
    ],
    '🪂': [
        'Paracaídas',
        ':parachute:',
        'ala delta',
        'paracaidismo',
        'paravela',
        'volar'
    ],
    '💺': [
        'Comer',
        ':seat:',
        'Avión de autobús aeroplano',
        'asiento',
        'asiento de transporte',
        'plaza',
        'silla'
    ],
    '🪐': [
        'Saturno',
        ':saturn:',
        'planeta con anillos',
        'saturnino'
    ],
    '🎆': [
        'Fuegos artificiales',
        ':fireworks:',
        'Explosión',
        'celebración'
    ],
    '🎇': [
        'Bengala',
        ':senko_hanabi:',
        'Chispa de fuegos artificiales',
        'celebración',
        'fuegos artificiales'
    ],
    '💷': [
        'Nota bancaria en libra',
        ':pound:',
        ':pound_banknote:',
        'Nota de £20',
        'Nota de Veinte Quid',
        'Cartel bancario con libra',
        ':purple:',
        'Money',
        'billete de banco',
        'billete de libra',
        'dinero',
        'libra'
    ],
    '💶': [
        'Billete de euro',
        ':euro:',
        ':euro_banknote:',
        'Nota de 100 €',
        'Banknote con Euro Sign',
        ':blue:',
        'Money',
        'billete',
        'billete de banco',
        'dinero',
        'euro'
    ],
    '💵': [
        'Nota bancaria de dólar',
        ':dollar:',
        ':dollar_banknote:',
        '$1 nota',
        'Nota bancaria con cartel de Dollar',
        'Factura de Dólar',
        'Dólar Americano',
        ':green:',
        'Money',
        'billete',
        'billete de banco',
        'billete de dólar',
        'dinero',
        'dólar'
    ],
    '💴': [
        'Banca del Yen',
        ':yen:',
        ':yen_banknote:',
        'Nota de ¥1000',
        'Nota del yen',
        'Banknote con signo de Yen',
        ':yellow:',
        'Money',
        'billete',
        'billete de banco',
        'billete de yen',
        'dinero',
        'yen'
    ],
    '⛺': [
        'Carpa de camping',
        ':camping_tent:',
        'campaña',
        'camping',
        'tienda',
        'tienda de campaña',
        'vacaciones'
    ],
    '⛲': [
        'Fuente',
        ':fountain:',
        'Característica del agua',
        'Fuente de agua',
        'Parque'
    ],
    '💰': [
        'Bolsa de dinero',
        ':money_bag:',
        'Bolsas de dinero',
        'Rico',
        '$',
        'bolsa',
        'bolsa de dólares',
        'dinero'
    ],
    '🪎': [
        'Cofre de tesoro',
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
        'botín',
        'dinero',
        'joyas',
        'objetos de valor',
        'oro',
        'piedras preciosas',
        'plata',
        'premio',
        'riqueza'
    ],
    '💸': [
        'Dinero con Alas',
        ':money_with_wings:',
        'Moneda voladora',
        ' Perdiendo dinero',
        'billete',
        'billete con alas',
        'billete de banco',
        'dinero'
    ],
    '🏷️': [
        'Etiqueta',
        ':label_tag:'
    ],
    '🔖': [
        'Marcador',
        ':bookmark:',
        'Etiqueta de precio',
        'Etiqueta',
        'marcapáginas'
    ],
    '📑': [
        'Pestañas de marcadores',
        ':bookmark_tabs:',
        ':white:',
        'marcadores',
        'pestañas'
    ],
    '📯': [
        'Cuerno Postal',
        ':postal_horn:',
        'Bugle',
        'Cuerno francés',
        'corneta',
        'corneta de posta',
        'posta'
    ],
    '🪁': [
        'Cometa',
        ':kite:',
        ':purple:',
        'juguete',
        'planear',
        'viento',
        'volar'
    ],
    '🪀': [
        'Yoyó',
        ':yo_yo:',
        ':yo-yo:',
        'dieta',
        'efecto',
        'fluctuar',
        'juguete'
    ],
    '🎊': [
        'Bola de confeti',
        ':confetti_ball:',
        'Confetti',
        'celebración',
        'confeti'
    ],
    '🎉': [
        'Poblador de fiesta',
        ':party_popper:',
        'Celebración',
        'Sombrero de fiesta',
        'cañón de confeti',
        'confeti',
        'fiesta'
    ],
    '🎈': [
        'Globo',
        ':balloon:',
        'Fiesta',
        'Globo Rojo',
        ':red:',
        'celebración'
    ],
    '🌡️': [
        'Medidor',
        ':thermometer:',
        'Clima caliente',
        'Temperatura',
        ':red:',
        'termómetro'
    ],
    '🛢️': [
        'Tambor de aceite',
        ':oil_drum:',
        'barril',
        'barril de petróleo',
        'bidón',
        'petróleo'
    ],
    '💣': [
        'Bomba',
        ':bomb:',
        'auge',
        'cómic',
        'emoción'
    ],
    '🔪': [
        'Cuchillo de Kitchen',
        ':kitchen_knife:',
        'Cuchillo',
        'Cuchillo de carnicero',
        'Hocho',
        'arma',
        'cocinar',
        'cuchillo de cocina'
    ],
    '🏺': [
        'Ánfora',
        ':amphora:',
        'Jarra',
        'Jarrón',
        'acuario',
        'beber',
        'zodiaco'
    ],
    '🗺️': [
        'Mapa del Mundo',
        ':world_map:',
        'mapa',
        'mapa mundial',
        'mapamundi',
        'mundo'
    ],
    '🎼': [
        'Puntuación musical',
        ':musical_score:',
        'Hoja de música',
        'Treble Clef',
        'música',
        'partitura',
        'pentagrama'
    ],
    '🎬': [
        'Tablón de portapapeles',
        ':clapper_board:',
        'Cortar',
        'Accin',
        'Director',
        'Pizarra de película',
        'cine',
        'claqueta',
        'claqueta de cine',
        'entretenimiento',
        'película'
    ],
    '🎻': [
        'Viola',
        ':violin:',
        'Cuartato de cuerda',
        'Violina más pequeña del mundo',
        'instrumento',
        'instrumento musical',
        'música',
        'violín'
    ],
    '🎺': [
        'Trompeta',
        ':trumpet:',
        'Cuerno',
        'Jazz',
        'instrumento',
        'instrumento musical',
        'música'
    ],
    '🪊': [
        'Trombón',
        ':trombone:',
        'brass',
        'instrument',
        'jazz',
        'music',
        'sad',
        'slide',
        'instrumento',
        'metal',
        'música',
        'triste',
        'viento'
    ],
    '🎸': [
        'Guitarra',
        ':guitar:',
        'Guitarra táctica',
        'Guitarra de Bass',
        'Guitarra eléctrica',
        'instrumento',
        'instrumento musical',
        'música'
    ],
    '🎷': [
        'Saxofón',
        ':saxophone:',
        'Jazz',
        'Sax',
        'instrumento',
        'instrumento musical',
        'música',
        'saxo'
    ],
    '🥁': [
        'Tambor',
        ':drum:',
        'Tambor con bastones de tambor',
        'baquetas',
        'música'
    ],
    '🎹': [
        'Teclado musical',
        ':piano:',
        ':white:',
        ':black:',
        'instrumento',
        'instrumento musical',
        'música',
        'piano',
        'teclado'
    ],
    '🪕': [
        'Banjo',
        ':banjo:',
        'banyo',
        'cuerda',
        'instrumento',
        'música'
    ],
    '🪗': [
        'Acordión',
        ':accordion:',
        'acordeón',
        'concertina'
    ],
    '🪘': [
        'Tambor largo',
        ':long_drum:',
        'conga',
        'ritmo',
        'tambor',
        'tamboril'
    ],
    '🪉': [
        'Arpa',
        ':harp:',
        'cupid',
        'instrument',
        'love',
        'music',
        'orchestra',
        'amor',
        'cupido',
        'harpa',
        'instrumento',
        'música',
        'orquesta'
    ],
    '🫈': [
        'Criatura peluda',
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
        'bosque',
        'críptido',
        'gigante',
        'monstruo',
        'peludo'
    ],
    '🎨': [
        'Paleta de Artista',
        ':artist_palette:',
        'Arte',
        'Pintura',
        'artista',
        'paleta',
        'paleta de pintor'
    ],
    '🧩': [
        'Pieza de rompecabezas',
        ':puzzle_piece:',
        'Pieza rompecabezas',
        ':green:',
        'conectar',
        'pieza',
        'pieza de puzle',
        'pista',
        'puzle',
        'rompecabezas'
    ],
    '🎲': [
        'Partida Muerte',
        ':game_die:',
        'Dice',
        ':white:',
        'dado',
        'juego'
    ],
    '🎭': [
        'Artes escénicas',
        'performing_arts',
        'Teatro',
        'Máscaras de Drama',
        'Máscaras de teatro griego',
        'Máscaras de comedia y trágicas',
        'Venecia',
        'actuación',
        'arte',
        'entretenimiento',
        'máscaras de teatro'
    ],
    '🔍': [
        'Lupa de cristal inclinada izquierda',
        ':mag:',
        ':magnifying_glass_tilted_left:',
        'Magnifier',
        'Icono de búsqueda',
        'Lupa de punta izquierda',
        'Buscar',
        ':transparent:',
        'lupa',
        'lupa orientada hacia la izquierda'
    ],
    '🔎': [
        'Lupa de vidrio acoplada a la derecha',
        ':mag_right:',
        ':magnifying_glass_tilted_right:',
        'Magnifier',
        'Icono de búsqueda',
        'Lupa de punta derecha',
        'Buscar',
        ':transparent:',
        'lupa',
        'lupa orientada hacia la derecha'
    ],
    '⌛': [
        'Cristal de Horas Hecho',
        ':hourglass:',
        ':hourglass_done:',
        'Cristal de Horas',
        'Time',
        'Egg timer',
        'Empty',
        'Ended',
        'Finished',
        'Sand Clock',
        'arena',
        'reloj',
        'reloj de arena sin tiempo',
        'temporizador'
    ],
    '⏳': [
        'Cristal de hora no hecho',
        ':hourglass_flowing_sand:',
        ':hourglass_not_done:',
        'Cristal de Horas con Arena Fluente',
        'Busy',
        'Time',
        'Egg timer',
        'Flowing',
        'Sand Clock',
        'reloj con arena cayendo',
        'reloj de arena con tiempo',
        'temporizador'
    ],
    '🕐': [
        'Un OClock',
        ':clock1:',
        ':one_oclock:',
        'Reloj cara 1 OClock',
        ':gray:',
        ':grey:',
        'Time',
        '1 en punto',
        '1:00',
        'reloj',
        'una'
    ],
    '🕜': [
        'Reloj cara a una treinta',
        ':clock130:',
        ':one_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '1:30',
        'reloj',
        'una y media'
    ],
    '🕑': [
        'Dos OClock',
        ':clock2:',
        ':two_oclock:',
        'Reloj cara dos OClock',
        ':gray:',
        ':grey:',
        'Time',
        '2 en punto',
        '2:00',
        'dos',
        'reloj'
    ],
    '🕝': [
        'Reloj cara duo-treinta.',
        ':clock230:',
        ':two_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '2:30',
        'dos y media',
        'reloj'
    ],
    '🕒': [
        'Tres OClock',
        ':clock3:',
        ':three_oclock:',
        'Reloj cara tres oReloj',
        ':gray:',
        ':grey:',
        'Time',
        '3 en punto',
        '3:00',
        'reloj',
        'tres'
    ],
    '🕞': [
        'Reloj cara tres-treinta',
        ':clock330:',
        ':three_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '3:30',
        'reloj',
        'tres y media'
    ],
    '🕓': [
        'Cuatro OClock',
        ':clock4:',
        ':four_oclock:',
        'Reloj cara cuatro OClock',
        ':gray:',
        ':grey:',
        'Time',
        '4 en punto',
        '4:00',
        'cuatro',
        'reloj'
    ],
    '🕟': [
        'Cara del reloj Cuatro Treinta',
        ':clock430:',
        ':four_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '4:30',
        'cuatro y media',
        'reloj'
    ],
    '🕔': [
        'Cinco Reloj',
        ':clock5:',
        ':five_oclock:',
        'Cara del reloj Cinco OReloj',
        ':gray:',
        ':grey:',
        'Time',
        '5 en punto',
        '5:00',
        'cinco',
        'reloj'
    ],
    '🕠': [
        'Cara del reloj Cinco-Treinta',
        ':clock530:',
        ':five_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '5:30',
        'cinco y media',
        'reloj'
    ],
    '🕕': [
        'Seis OClock',
        ':clock6:',
        ':size_oclock:',
        'Reloj facial Seis OClock',
        ':gray:',
        ':grey:',
        'Time',
        '6 en punto',
        '6:00',
        'reloj',
        'seis'
    ],
    '🕡': [
        'Reloj cara seis - treinta',
        ':clock630:',
        ':six_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '6:30',
        'reloj',
        'seis y media'
    ],
    '🕖': [
        'Siete OClock',
        ':clock7:',
        ':seven_oclock:',
        'Reloj cara siete OClock',
        ':gray:',
        ':grey:',
        'Time',
        '7 en punto',
        '7:00',
        'reloj',
        'siete'
    ],
    '🕢': [
        'Reloj cara Siete Treinta',
        ':clock730:',
        ':sever_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '7:30',
        'reloj',
        'siete y media'
    ],
    '🕗': [
        'Ocho OClock',
        ':clock8:',
        ':eight_oclock:',
        'Cara del reloj Ocho OClock',
        ':gray:',
        ':grey:',
        'Time',
        '8 en punto',
        '8:00',
        'ocho',
        'reloj'
    ],
    '🕣': [
        'Cara del reloj ochenta y treinta',
        ':clock830:',
        ':eight_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '8:30',
        'ocho y media',
        'reloj'
    ],
    '🕘': [
        'Nueve Reloj',
        ':clock9:',
        ':nine_clock:',
        'Reloj facial nuevo OClock',
        ':gray:',
        ':grey:',
        'Time',
        '9 en punto',
        '9:00',
        'nueve',
        'reloj'
    ],
    '🕤': [
        'Reloj cara nueve-treinta',
        ':clock930:',
        ':nine_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '9:30',
        'nueve y media',
        'reloj'
    ],
    '🕙': [
        'Diez OClock',
        ':clock10:',
        ':ten_oclock:',
        'Reloj cara diez oReloj',
        ':gray:',
        ':grey:',
        'Time',
        '10 en punto',
        '10:00',
        'diez',
        'reloj'
    ],
    '🕥': [
        'Reloj con diez y treinta años',
        ':clock1030:',
        ':ten_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '10:30',
        'diez y media',
        'reloj'
    ],
    '🕚': [
        '11 en punto',
        ':click11:',
        ':eleven_oclock:',
        'Reloj cara once oReloj',
        ':gray:',
        ':grey:',
        'Time',
        '11:00',
        'once',
        'reloj'
    ],
    '🕦': [
        'Cara del Reloj -Treinta',
        ':clock1130:',
        ':eleven_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '11:30',
        'once y media',
        'reloj'
    ],
    '🕛': [
        'Doce OClock',
        ':clock12:',
        ':twelve_oclock:',
        'Reloj facial Doce Reloj',
        ':gray:',
        ':grey:',
        'Time',
        '12 en punto',
        '12:00',
        'doce',
        'reloj'
    ],
    '🕧': [
        'Reloj cara Doce - Treinta',
        ':clock1230:',
        ':twelve_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '12:30',
        'doce y media',
        'reloj'
    ],
    '♨️': [
        'Primaveras calientes',
        ':hot_springs:',
        'Onsen',
        'Vapor',
        ':red:',
        'aguas termales',
        'termas'
    ],
    '💈': [
        'Polo de Barber',
        ':barber_pole:',
        'Peluquería',
        'Rayas de Barberos',
        ':blue:',
        ':red:',
        'barbería',
        'barbero',
        'peluquero',
        'poste',
        'poste de barbero'
    ],
    '🎪': [
        'Carpa de Circus',
        ':circus_tent:',
        'Arco Grande',
        'Circo',
        'carpa',
        'carpa de circo',
        'entretenimiento'
    ],
    '💢': [
        'Símbolo de ira',
        ':anger_symbol:',
        'Señal de Ira',
        'Veta Pop',
        ':red:',
        'cómic',
        'enfadado',
        'enfado',
        'símbolo de enfado'
    ],
    '🫯': [
        'Nube de pelea',
        ':fight_cloud:',
        'argument',
        'brawl',
        'debate',
        'disagreement',
        'fight',
        'ruckus',
        'wrestle',
        'alboroto',
        'altercado',
        'bronca',
        'desacuerdo',
        'discusión',
        'lucha',
        'pelea'
    ],
    '🗯️': [
        'Burbuja de ira derecha',
        ':right_anger_bubble:',
        ':anger_right:',
        'Zig Zag Bubble',
        'Burbuja de voz enojada',
        ':white:',
        'bocadillo',
        'bocadillo de enfado por la derecha',
        'cabreo',
        'enfado',
        'rabia'
    ],
    '🗨️': [
        'Burbuja de voz izquierda',
        ':left_speech_bubble:',
        ':speech_left:',
        'bocadillo',
        'bocadillo de diálogo por la izquierda',
        'burbuja',
        'conversación',
        'diálogo'
    ],
    '💊': [
        'Píldora',
        ':pill:',
        'Cápsula',
        'Tablet',
        'Drogas',
        'enfermo',
        'ill',
        ':yellow:',
        ':red:',
        'comprimido',
        'medicina',
        'médico',
        'pastilla'
    ],
    '🎎': [
        'Muñecos',
        ':dolls:',
        'Hinamatsuri',
        'Muñecas imperiales',
        'Dolls japoneses',
        'celebración',
        'festival',
        'muñecas',
        'muñecas japonesas'
    ],
    '🎏': [
        'Streamer de carpa',
        ':carp_streamer:',
        'Bandera de Peces',
        'Koinobori',
        'Calcetines',
        'banderín',
        'banderín de carpas',
        'carpa',
        'celebración'
    ],
    '🎐': [
        'Chime Viento',
        ':wind_chime:',
        'Furin',
        'Medusa',
        'Campanilla de viento',
        'campanilla',
        'viento'
    ],
    '🎀': [
        'Arco de cinta',
        ':ribbon_bow:',
        'Arco rosa',
        'Arco',
        ':pink:',
        'celebración',
        'lazo'
    ],
    '🎁': [
        'Regalo envuelto',
        ':wrapped_gift:',
        'Regalo de cumpleaños',
        'Regalo de Navidad',
        'Regalo',
        'Caja de regalo',
        'Presente',
        'celebración',
        'envoltorio'
    ],
    '🎫': [
        'Tique',
        ':ticket:',
        'Talón de tickets',
        'Ticket del Tour del Mundo',
        'acceso',
        'admisión'
    ],
    '🃏': [
        'Broma',
        ':joker:',
        'Tarjeta Joker',
        'Jugando Black Joker de Tarjeta',
        'comodín',
        'joker'
    ],
    '💡': [
        'Lámpara',
        ':light_bulb:',
        'Idea',
        'Lámpara eléctrica',
        'bombilla',
        'cómic',
        'electricidad',
        'luz'
    ],
    '🔦': [
        'Linterna',
        ':flashlight:',
        'Antorcha',
        'Antorcha eléctrica',
        'luz'
    ],
    '🏮': [
        'Farol de papel rojo',
        ':izakaya_lantern:',
        ':lantern:',
        ':red_paper_lantern:',
        'Farol asiático',
        'Farol japonés',
        'Farol rojo',
        'Farol Izakaya',
        ':red:',
        'izakaya',
        'lámpara japonesa',
        'lámpara roja',
        'linterna izakaya',
        'linterna japonesa',
        'restaurante'
    ],
    '📦': [
        'Paquete',
        ':package:',
        'Caja',
        'Parcela',
        ':brown:'
    ],
    '📇': [
        'Indexar tarjeta',
        ':card_index:',
        'Rolodex',
        'Tarjeta del sistema',
        'Índice de tarjeta',
        'cartera',
        'ficha',
        'organizador',
        'organizador de fichas',
        'tarjetas'
    ],
    '🕳️': [
        'Agujero',
        ':hole:',
        ':black:',
        'orificio'
    ],
    '👁️‍🗨️': [
        'Soy un testigo',
        ':eye_in_speech_bubble:',
        ':eye_speech_bubble:',
        ':eye-in-speech-bubble:',
        'Ojo en burbuja de voz',
        'bocadillo de texto',
        'ojo',
        'ojo en bocadillo de texto',
        'testigo'
    ],
    '⚜️': [
        'Flor de lis',
        ':fleur_de_lis:',
        'Exploradores',
        'Santos de Nueva Orleáns',
        'flor',
        'lis'
    ],
    '⚗️': [
        'Alambique',
        ':alembic:',
        'herramienta',
        'química'
    ],
    '🕯️': [
        'Cándalo',
        ':candle:',
        ':white:',
        'luz',
        'vela'
    ],
    '🖼️': [
        'Foto enmarcada',
        ':framed_picture:',
        'Pintura',
        'Fotografía',
        'Marco con foto',
        'cuadro enmarcado',
        'marco',
        'museo'
    ],
    '🛍️': [
        'Bolsas de compras',
        ':shopping_bags:',
        'bolsa',
        'compra'
    ],
    '🛒': [
        'Carrito de compras',
        ':shopping_cart:',
        'Carroza de compras',
        ':shopping_trolley:',
        ':gray:',
        ':grey:',
        'Market',
        'carrito',
        'carrito de la compra',
        'carro',
        'compra',
        'supermercado'
    ],
    '🎟️': [
        'Tickets de admisión',
        ':admission_tickets:',
        'Theater',
        'Theatre',
        'Party',
        'acceso',
        'admisión',
        'entrada',
        'entradas',
        'evento'
    ],
    '🛎️': [
        'Timbre de hotel',
        ':bellhop_bell:',
        ':yellow:',
        ':gold:',
        'Hotel',
        'Reception',
        'botones',
        'campanilla',
        'timbre'
    ],
    '🧾': [
        'Recibo',
        ':receipt:',
        ':white:',
        'Bill',
        'contabilidad',
        'prueba',
        'teneduría de libros',
        'testimonio'
    ],
    '🧮': [
        'Ábaco',
        ':abacus:',
        'cálculo',
        'contar',
        'matemáticas'
    ],
    '🧫': [
        'Petri Petri',
        ':petri_dish:',
        'bacterias',
        'biología',
        'biólogo',
        'cultivo',
        'laboratorio',
        'placa de petri'
    ],
    '🧹': [
        'Escoba',
        ':broom:',
        'Pincel',
        'Barrido',
        ':yellow:',
        'Tidy',
        'Clean',
        'barrer',
        'bruja',
        'fregar'
    ],
    '🎰': [
        'Máquina de ranura',
        ':slot_machine:',
        'Casino',
        'Máquina de frutas',
        'Jugando',
        'Máquina de póquer',
        'juego',
        'máquina',
        'máquina tragaperras'
    ],
    '🦽': [
        'Silla de rueda manual',
        ':manual_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        'accesibilidad',
        'silla de ruedas manual'
    ],
    '🦼': [
        'Silla de rueda motorizada',
        ':motorized_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        'accesibilidad',
        'silla de ruedas eléctrica'
    ],
    '🪔': [
        'Lámpara Diya',
        ':diya_lamp:',
        'aceite',
        'diya',
        'lámpara',
        'lámpara de aceite'
    ],
    '🦯': [
        'Bastón',
        ':whie_cane:',
        'accesibilidad',
        'ceguera',
        'ciega',
        'ciego',
        'invidente'
    ],
    '🩸': [
        'Gota de sangre',
        ':drop_of_blood:',
        ':red:',
        'donación de sangre',
        'donar sangre',
        'herida',
        'medicina',
        'sangre'
    ],
    '🩹': [
        'Bandera Adhesiva',
        ':adhesive_bandage:',
        'apósito',
        'tirita'
    ],
    '🩺': [
        'Estetoscopio',
        ':stethoscope:',
        'corazón',
        'doctor',
        'fonendoscopio',
        'latido',
        'medicina',
        'médico'
    ],
    '🪶': [
        'Suavizado',
        ':feather:',
        'Animal',
        'ave',
        'ligero',
        'pájaro',
        'pluma',
        'plumaje'
    ],
    '🪤': [
        'Trampa del ratón',
        ':mouse_trap:',
        'cebo',
        'cepo',
        'engañar',
        'ratón',
        'ratonera',
        'trampa',
        'trampa de ratones'
    ],
    '🫖': [
        'Tetera',
        ':teapot:',
        'bebida',
        'infusión',
        'té'
    ],
    '🪨': [
        'Roca',
        ':rock:',
        ':gray:',
        ':grey:',
        'pedrusco',
        'peña',
        'peñasco',
        'piedra'
    ],
    '🪵': [
        'Madera',
        ':wood:',
        ':brown:',
        'hoguera',
        'leña',
        'madero',
        'palos',
        'tronco'
    ],
    '🪄': [
        'Varita mágica',
        ':magin_wand:',
        'bruja',
        'hechicero',
        'magia',
        'mago',
        'prestidigitación',
        'varita'
    ],
    '🔮': [
        'Bola de Cristal',
        ':crystal_ball:',
        'Clairvoyant',
        'Teller de la Fortuna',
        'Psiquia',
        'Cristal Morado',
        ':purple:',
        'adivinación',
        'bola',
        'buena fortuna',
        'cristal'
    ],
    '🪅': [
        'Pingrata',
        ':pinata:',
        ':piñata:',
        'caballito',
        'celebración',
        'fiesta',
        'piñata'
    ],
    '🪆': [
        'Anidando ollas',
        ':nesting_dolls:',
        'Matryoshka',
        'babushka',
        'mamushka',
        'matrioska',
        'muñeca rusa',
        'rusia'
    ],
    '🪡': [
        'Aguja de costura',
        ':swing_needle:',
        'aguja',
        'aguja de coser',
        'bordado',
        'coser',
        'hilar',
        'punto',
        'tejer'
    ],
    '🪢': [
        'Nudo',
        ':knot:',
        ':red:',
        ':blue:',
        'anudar',
        'atar',
        'enredar',
        'trenzar'
    ],
    '🪙': [
        'Moneda',
        ':coin:',
        'dinero',
        'metal',
        'oro',
        'plata',
        'tesoro'
    ],
    '🪃': [
        'Bumerán',
        ':boomerang:',
        ':brown:',
        'boomerang',
        'rebotar'
    ],
    '🪥': [
        'Brazo de sangre',
        ':toothbrush:',
        'cepillo',
        'cepillo de dientes',
        'dental',
        'higiene',
        'limpio',
        'servicio'
    ],
    '🪦': [
        'Piedra',
        ':headstone:',
        ':gray:',
        ':grey:',
        'cementario',
        'estela',
        'lápida',
        'sepulcro',
        'tumba'
    ],
    '🪧': [
        'Letrero',
        ':placard:',
        'anuncio',
        'aviso',
        'cartel',
        'pancarta',
        'poste'
    ],
    '🪒': [
        'Cuchilla de afeitar',
        ':razor:',
        'afeitado',
        'afeitar',
        'afilado',
        'barbero',
        'navaja'
    ],
    '🫙': [
        'Jarra',
        ':jar:',
        ':transparent:',
        'almacenar',
        'condimento',
        'frasco',
        'recipiente',
        'salsa',
        'tarro',
        'vacío'
    ],
    '🛞': [
        'Rueda',
        ':wheel:',
        'Vehículos',
        'Carros',
        ':black:',
        'círculo',
        'girar',
        'neumático',
        'rodar'
    ],
    '🛟': [
        'Boya de anillo',
        ':ring_buoy:',
        'Vida Preserver',
        'Anillo de vida',
        'Barcos',
        'Seguridad',
        'Agua',
        'Salvavidas',
        ':red:',
        ':white:',
        'flotador',
        'rescate',
        'socorrista'
    ],
    '🪬': [
        'Hamsa',
        ':hamsa:',
        'Islam',
        'Judaismo',
        'Buddhism',
        'Cristianidad',
        'Religiones',
        'Suerte',
        'Protección',
        'Guía',
        'Poder femenino',
        'Fat',
        ':blue:',
        'amuleto',
        'Fátima',
        'jamsa',
        'mano',
        'María',
        'Miriam'
    ],
    '🪩': [
        'Bola de Mirror',
        ':mirror_ball:',
        'Discoteca',
        'bailar',
        'bola de espejos',
        'brillar',
        'disco',
        'fiesta'
    ],
    '🪫': [
        'Batería baja',
        ':low_battery:',
        ':red:',
        'Energía',
        'Rojo',
        'Device',
        'Smartphone',
        'Computer',
        'Console',
        'batería',
        'carga baja',
        'electrónico',
        'energía baja',
        'pila'
    ],
    '🩻': [
        'Rayo-X',
        ':x_ray:',
        ':x-ray:',
        ':blue:',
        'doctor',
        'doctora',
        'esqueleto',
        'huesos',
        'médico',
        'radiografía',
        'rayos'
    ],
    '🫧': [
        'Burbujas',
        ':bubbles:',
        'Sudas de jabón',
        'Carbonación',
        'Personalidad efervescente',
        ':transparent:',
        'bajo el agua',
        'eructar',
        'jabón',
        'limpiar'
    ],
    '🪪': [
        'Tarjeta de identificación',
        ':identification_card:',
        'Identidad',
        'Pasaporte',
        'ID',
        'Country',
        'Security',
        'Travel',
        'carné de conducir',
        'carné de identidad',
        'credenciales',
        'identificación',
        'permiso',
        'seguridad'
    ],
    '🧿': [
        'Ojo turco',
        ':nazar_amulet:',
        'Ojo Malvado',
        ':blue:',
        'amuleto',
        'mal de ojo',
        'nazar',
        'talismán'
    ],
    '🧸': [
        'Oso Teddy',
        ':teddy_bear:',
        'Juguete',
        ':brown:',
        'Baby',
        'Child',
        'Children',
        'osito de peluche',
        'oso',
        'peluche'
    ],
    '🪽': [
        'Ala',
        ':wing:',
        'Fly',
        ':white:',
        'ángel',
        'angelical',
        'ave',
        'mitología',
        'pájaro',
        'volar'
    ],
    '🪭': [
        'Abanico abierto',
        ':folding_hand_fan:',
        'Fan',
        'Manual fan',
        'Summer',
        ':red:',
        'abanico',
        'airear',
        'bailar',
        'calor',
        'feria',
        'flamenco'
    ],
    '🪮': [
        'Peineta',
        ':hair_pick:',
        'Black culture',
        'Black pride',
        ':black:',
        'afro',
        'peine',
        'pelo'
    ],
    '🪈': [
        'Flauta',
        ':flute:',
        'Plastic flute',
        'Metal plute',
        'Bamboo flute',
        'Musical instrument',
        ':brown:',
        'flautín',
        'instrumento',
        'instrumento de viento madera',
        'música'
    ],
    '🪇': [
        'Maracas',
        ':maracas:',
        'agitar',
        'brasil',
        'instrumento',
        'movimiento',
        'música',
        'percusión'
    ],
    '🪏': [
        'Pala',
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
        'agujero',
        'cavar',
        'enterrar',
        'excavar',
        'hoyo',
        'huerto',
        'nieve',
        'planta'
    ],
    '🧨': [
        'Petardo',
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
        'dinamita',
        'explosivo',
        'fuegos artificiales'
    ],
    '🧧': [
        'Sobre rojo',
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
        'buena suerte',
        'lai see',
        'regalo'
    ],
    '📣': [
        'Megáfono',
        ':megaphone:',
        'Announcement',
        'cheering',
        'sound',
        'comunicación'
    ],
    '🎤': [
        'Micrófono',
        ':microphone:',
        'Music',
        'karaoke',
        'mic',
        'sing',
        'sound',
        'entretenimiento',
        'micro'
    ],
    '🎠': [
        'Caballo de tiovivo',
        ':carousel_horse:',
        'Travel',
        'carousel',
        'entertainment',
        'horse',
        'caballo',
        'entretenimiento',
        'tiovivo'
    ]
};
