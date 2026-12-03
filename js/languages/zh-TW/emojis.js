// descriptions took from Emojipedia.org
lang = 'zh-TW';
//use i18n language code of the browser, more details: https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/i18n/LanguageCode
titles_language[lang] = {
    '🔍': '搜尋結果',
    '🕒': '最常用的表情符號',
    '😀': '表情',
    '🙋': '人類',
    '🦊': '動物',
    '🅰️': '符號',
    '🍎': '飲食',
    '🏳️‍🌈': '旗幟',
    '🏊': '運動',
    '✈️': '旅遊和地標',
    '🖱️': '科技和辦公',
    '👗': '服飾和配件',
    '🖐️': '手和身體部位',
    '🛎️': '其他'
};
emojis_language[lang] = [];
/*search*/
emojis_language[lang][0] = {};
/*smileys*/
emojis_language[lang][2] = {
    '😀': [
        '笑臉',
        ':grinning:',
        ':grinning_face:',
        '::):',
        'Happy Face',
        'Smiley Face',
        '微笑',
        '欣喜',
        '笑容',
        '臉',
        '露齒而笑'
    ],
    '😃': [
        '大笑',
        ':smiley:',
        ':grinning_face_with_big_eyes:',
        '::D:',
        'Happy Face',
        'Smiley Face',
        'Smiling Face with Open Mouth',
        '呵呵',
        '咧嘴大笑',
        '哈哈',
        '笑臉',
        '臉'
    ],
    '😄': [
        '呵呵',
        ':smile:',
        ':grinning_face_with_smiling_eyes:',
        'Happy Face',
        'Smiley Face',
        'Grinning Face With Squinting Eyes',
        'Smiling Face with Open Mouth and Smiling Eyes',
        '哈哈',
        '笑臉',
        '臉'
    ],
    '😁': [
        '嘻嘻',
        ':grin:',
        ':beaming_face_with_smiling_eyes:',
        'Grinning Face with Smiling Eyes',
        '笑臉',
        '笑顏逐開',
        '臉',
        '露齒而笑'
    ],
    '😆': [
        '狂笑',
        ':grinning_squinting_face:',
        ':xD:',
        ':><:',
        'Big Grin',
        'Closed-Eyes Smile',
        'Laughing',
        'Grinning Face With Tightly Closed Eyes',
        'Smiling Face with Open Mouth and Tightly-Closed Eyes',
        '呵呵',
        '哈哈',
        '好笑',
        '笑口大開',
        '笑臉',
        '臉'
    ],
    '😅': [
        '汗',
        ':happy_sweat:',
        'Exercise',
        'Happy Sweat',
        'Grinning Face With Squinting Eyes and Sweat Drop',
        'Smiling Face with Open Mouth and Cold Sweat',
        '冒冷汗',
        '笑臉冒冷汗',
        '緊張',
        '臉',
        '苦笑'
    ],
    '🤣': [
        '笑翻了',
        ':rofl:',
        'Rolling on the Floor Laughing',
        'lol',
        '哭笑不得',
        '捧腹',
        '笑',
        '笑到眼淚出來',
        '翻',
        '臉'
    ],
    '😂': [
        '感動',
        ':lol:',
        'Laughing',
        'Laughing Crying',
        'Laughing Tears',
        'LOL',
        '呵呵',
        '哈哈',
        '哭笑不得',
        '喜極而泣',
        '大笑',
        '好笑',
        '極度滑稽',
        '滑稽',
        '臉'
    ],
    '🙂': [
        '呆呆笑',
        ':smile:',
        '::):',
        'Slightly Happy',
        'This Is Fine',
        '微笑',
        '快樂',
        '笑臉',
        '臉'
    ],
    '🙃': [
        '顛倒臉',
        ':upside-down_face:',
        ':upside_down_face:',
        'Sarcasm',
        'Silly',
        'Upside Down Face',
        '亂了套',
        '臉',
        '臉上下顛倒'
    ],
    '😉': [
        '眨眼',
        ':winking:',
        ':;):',
        'Wink',
        'Wink Face',
        'Winky Face',
        '傷心',
        '臉',
        '表情',
        '調情'
    ],
    '😊': [
        '微笑',
        ':smiling_face:',
        ':^^:',
        'Happy Face',
        'Smile',
        'Smiley Face',
        '眼睛也在笑',
        '笑臉',
        '臉'
    ],
    '😇': [
        '天使笑臉',
        ':smiling_angel:',
        'Angel',
        'Halo',
        '光暈',
        '天真無邪',
        '純真笑臉',
        '臉'
    ],
    '🥰': [
        '三個愛心的笑臉',
        ':smiling_hearts:',
        'In Love Face',
        'Smiling Face with Smiling Eyes and Three Hearts',
        '一見鐘情',
        '三顆心的笑臉',
        '喜歡',
        '愛',
        '愛慕',
        '戀愛了',
        '我愛你',
        '笑',
        '笑臉',
        '臉',
        '迷戀'
    ],
    '😍': [
        '花痴',
        'love',
        ':smiling_heart-eyes:',
        ':smiling_heart_eyes:',
        ':*.*:',
        'Heart Eyes',
        'Heart Face',
        'Smiling Face with Heart-Shaped Eyes',
        '心花怒放',
        '戀愛中',
        '臉'
    ],
    '🤩': [
        '眼冒星星',
        ':star_eyes:',
        'Excited',
        'Star Eyes',
        'Starry Eyed',
        'Wow Face',
        'Face With Starry Eyes',
        'Grinning Face with Star Eyes',
        '星星',
        '滿眼星光',
        '眼睛',
        '笑臉',
        '臉',
        '讚嘆',
        '追星',
        '露齒笑'
    ],
    '😘': [
        '親親飛吻',
        'love',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Blow A Kiss',
        'Blowing Kiss',
        'Kissing',
        'Face Throwing a Kiss',
        '女朋友',
        '我愛你',
        '擁抱親吻',
        '男朋友',
        '臉',
        '親親',
        '飛吻'
    ],
    '😗': [
        '親親',
        'kiss',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Duck Face',
        'Kissy Face',
        'Whistling',
        '嘟嘴',
        '我愛你',
        '擁抱親吻',
        '臉',
        '表情',
        '親嘴',
        '親臉'
    ],
    '☺️': [
        '輕鬆笑臉',
        ':smiling_face:',
        'Happy Face',
        'Smiley Face',
        'Smiling',
        'White Smiling Face',
        '快樂',
        '放鬆一笑',
        '臉'
    ],
    '😚': [
        '瞇眼親親',
        ':kissing_face:',
        'Kiss Face',
        'Kissy Face',
        '臉',
        '親親',
        '閉眼親吻'
    ],
    '😙': [
        '笑臉親親',
        ':kissing_face:',
        'Kiss Face',
        'Kissy',
        'Whistle',
        'Whistling',
        '笑著親臉',
        '臉',
        '親親'
    ],
    '😋': [
        '口水',
        ':savoring_face:',
        'Goofy',
        'Hungry',
        'Smiling Face Licking Lips',
        'Face Savouring Delicious Food',
        'Yum Yum',
        '回味',
        '夠味',
        '好吃',
        '臉'
    ],
    '😛': [
        '嘿嘿',
        ':tongue_face:',
        '::P:',
        'Cheeky',
        'Tongue Face',
        'Tongue-Out',
        'Face with Stuck-Out Tongue',
        '吐舌頭',
        '臉'
    ],
    '😜': [
        '吐舌頭',
        ':winking:',
        ':;P:',
        'Crazy',
        'Crazy Face',
        'Winking Face With Stuck-Out Tongue',
        'Face with Stuck-Out Tongue and Winking Eye',
        '嘿嘿',
        '眨眼吐舌',
        '臉',
        '頑皮'
    ],
    '🤪': [
        '發瘋',
        ':crazy_face:',
        'Crazy Eyes',
        'Excited',
        'Wild',
        'Goofy Face',
        'Grinning Face with One Large and One Small Eye',
        '大小眼',
        '瘋狂的臉',
        '瘋臉'
    ],
    '😝': [
        '眨眼吐舌頭',
        ':tongue_face:',
        ':xP:',
        'Tongue Out',
        'Face With Stuck Out Tongue and Tightly-Closed Eyes',
        'Face with Stuck-Out Tongue and Tightly-Closed Eyes',
        'OMG',
        '吐舌頭',
        '嘿嘿',
        '我的媽',
        '臉'
    ],
    '🤑': [
        '發財',
        ':money-mouth_face:',
        ':money_mouth_face:',
        '::$:',
        'Dollar Sign Eyes',
        'Money Face',
        'Rich',
        '臉',
        '見錢眼開'
    ],
    '🤗': [
        '抱抱',
        ':hugging_face:',
        'Hug',
        'Hugging',
        'Hugs',
        'Happy Face With Hugging Hands',
        '擁抱',
        '臉'
    ],
    '🤭': [
        '手蓋住嘴巴',
        ':oops:',
        'Face with Hand Over Mouth',
        'Smiling Face with Smiling Eyes and Hand Covering Mouth',
        '傻笑',
        '咯咯',
        '哎喲',
        '掩嘴笑',
        '驚喜'
    ],
    '🤫': [
        '噓',
        ':shushing_face:',
        'Shush',
        'Shushing Face',
        'Hush',
        'Quiet',
        'Silence',
        'Silent',
        'Face with Finger Covering Closed Lips',
        '安靜'
    ],
    '🤔': [
        '思考',
        ':thinking_face:',
        '?',
        'Hmm',
        'Thinking Face',
        'Chin Thumb',
        'Thinker',
        'Throwing Shade',
        '沈思',
        '臉',
        '表情'
    ],
    '🤐': [
        '閉嘴',
        'silent',
        'silence',
        ':zip_face:',
        'Zipper-Mouth Face',
        'Lips Sealed',
        'Sealed Lips',
        'Zip It',
        'Face With a Zipper Mouth',
        '不能講',
        '住嘴',
        '嘴上拉鍊',
        '臉'
    ],
    '🤨': [
        '挑眉驚訝',
        ':face_with_raised_eyebrow:',
        'Colbert',
        'The Rock',
        'Face With Raised Eyebrow',
        'Face with One Eyebrow Raised',
        '不相信',
        '不贊同',
        '意外',
        '懷疑',
        '提眉',
        '揚眉',
        '臉'
    ],
    '😐': [
        '無語',
        ':neutral_face:',
        ':|',
        'Face With Straight Mouth',
        'Straight Faced',
        '無反應',
        '臉',
        '表情',
        '面無表情'
    ],
    '😑': [
        '面無表情',
        ':expressionless_face:',
        '-_-',
        'Face With Straight Mouth',
        'Straight Face',
        '撲克臉',
        '無語',
        '臉'
    ],
    '😶': [
        '沉默',
        ':face_without_mouth:',
        'Blank Face',
        'Mouthless',
        'Silence',
        'Silent',
        '安靜',
        '無嘴的臉',
        '無語',
        '臉',
        '表情',
        '面無表親'
    ],
    '😏': [
        '冷笑',
        ':smirking_face:',
        'Flirting',
        'Sexual Face',
        'Smug Face',
        'Suggestive Smile',
        '假笑',
        '臉'
    ],
    '😒': [
        '不高興',
        ':unamused_face:',
        'Dissatisfied',
        'Meh',
        'Side-Eye',
        'Unimpressed',
        '不開心',
        '嫉妒',
        '臉'
    ],
    '🙄': [
        '翻白眼',
        ':face_with_rolling_eye:',
        ':eye_roll:',
        'Eye Roll',
        '不屑',
        '臉',
        '鄙視',
        '隨便'
    ],
    '😬': [
        '咬牙',
        ':awkward:',
        'Awkward',
        'Eek',
        'Foot In Mounth',
        'Nervous',
        'Snapchat Mutual #1 Best Friend',
        '咬牙切齒',
        '臉',
        '露齒而笑',
        '鬼臉'
    ],
    '🤥': [
        '鼻子變長了',
        ':lying_face:',
        'Liar',
        'Long Nose',
        'Pinocchio',
        '小木偶',
        '臉',
        '說謊',
        '變',
        '長',
        '鼻'
    ],
    '😌': [
        '鬆了口氣',
        ':relieved_face:',
        'Content',
        'Pleased',
        '放下心',
        '放鬆',
        '臉',
        '解脫'
    ],
    '😔': [
        '沉思',
        ':sad_face:',
        'Pensive Face',
        'Pensive',
        'Sad',
        'Sadface',
        'Sorrowful',
        'Sad Pensive Face',
        '思考',
        '深思',
        '臉'
    ],
    '😪': [
        '睏',
        ':sleepy_face:',
        'Side-Tear',
        'Snot Bubble',
        '打瞌睡',
        '掉淚',
        '臉',
        '面臉倦容'
    ],
    '🤤': [
        '流口水',
        ':saliva_face:',
        'Drooling Face',
        'Drool',
        '口',
        '垂涎',
        '水',
        '流',
        '臉'
    ],
    '😴': [
        '睡著了',
        ':sleeping_face:',
        ':zzz:',
        'Zzz',
        'Sleep Face',
        'Snoring',
        'Zzz Face',
        '夜裏',
        '小歇',
        '想睡',
        '打呼',
        '打瞌睡',
        '晚安',
        '睡臉',
        '累了',
        '臉'
    ],
    '🥱': [
        '呵欠',
        'tired',
        ':yawning_face:',
        '小睡',
        '想睡',
        '想睡的臉',
        '晚上',
        '無聊',
        '疲勞',
        '瞌睡連連',
        '都好'
    ],
    '😷': [
        '口罩',
        'sick',
        'doc',
        ':face_with_medical_mask:',
        'Coronavirus',
        'COVID-19',
        'Mask Face',
        'Surgical Mask',
        'ill',
        '戴口罩的臉',
        '牙醫',
        '生病',
        '病菌',
        '皮膚科',
        '臉',
        '醫生'
    ],
    '🤒': [
        '含溫度計',
        ':face_with_thermometer:',
        ':sick:',
        ':ill:',
        'Ill',
        'Sick',
        '溫度計',
        '生病',
        '臉'
    ],
    '🤕': [
        '包繃帶',
        'hospital',
        'sick',
        ':face_with_head-bandage:',
        ':face_with_head_bandage:',
        'Bandaged Head',
        'Clumsy',
        'Injured',
        'ill',
        '受傷',
        '臉',
        '頭綁繃帶的臉'
    ],
    '🤢': [
        '想吐',
        'sick',
        ':nauseated_face:',
        'Disgust',
        'Green Face',
        'Vomit',
        ':green:',
        'ill',
        '吐',
        '噁心',
        '想',
        '臉'
    ],
    '🤮': [
        '狂吐中',
        'sick',
        ':face_vomiting:',
        'Spew',
        'Bleah',
        'Bleurgh',
        'Yuk',
        'Yuck',
        'Ew',
        'Throwing Up',
        'Vomit',
        'Face with Open Mouth Vomiting',
        'ill',
        '吐',
        '吐臉',
        '嘔吐',
        '噁心',
        '病懨懨',
        '難受'
    ],
    '🤧': [
        '打噴嚏',
        'sick',
        ':sneezing_face:',
        'Gesundheit',
        'ill',
        '保重',
        '噴',
        '嚏',
        '感冒',
        '打',
        '臉'
    ],
    '🥵': [
        '熱臉',
        ':hot_face:',
        'Overheated Face',
        ':red:',
        '中暑',
        '冒汗',
        '吐舌',
        '好熱',
        '死去',
        '流汗',
        '熱',
        '發熱',
        '發燒',
        '臉',
        '臉紅'
    ],
    '🥶': [
        '冷臉',
        ':cold_face:',
        'Cool',
        'Chill',
        'Freezing Face',
        ':blue:',
        '冰凍',
        '冷',
        '冷面',
        '凍傷',
        '凍瘡',
        '很冷',
        '結霜',
        '臉',
        '臉色發青',
        '藍色',
        '藍色的臉'
    ],
    '🥴': [
        '頭昏眼花',
        ':woozy_face:',
        'Drunk Face',
        'Face with Uneven Eyes and Wavy Mouth',
        '喝多了',
        '喝醉',
        '嘴巴波浪',
        '大小眼',
        '微醺',
        '波浪嘴',
        '雙眼不平',
        '頭昏',
        '頭暈'
    ],
    '😵': [
        '頭暈目眩',
        ':dizzy_face:',
        'Cross Eyes Face',
        'Spiral Eyes Face',
        '困惑',
        '臉',
        '表情',
        '頭昏'
    ],
    '🤯': [
        '一個頭兩個大',
        'boom',
        ':exploding_head:',
        'Mind Blown',
        'Shocked Face with Exploding Head',
        '爆炸頭',
        '驚嚇'
    ],
    '🤠': [
        '牛仔',
        ':cowboy_hat_face:',
        'Cowboy',
        'Cowboy Face',
        'Face with Cowboy Hat',
        '仔',
        '牛',
        '臉'
    ],
    '🥳': [
        '慶祝的表情',
        ':partying_face:',
        'Party Face',
        'Face with Party Horn and Party Hat',
        '喝采',
        '帽子',
        '慶祝',
        '歡呼',
        '派對',
        '生日',
        '紙喇叭',
        '臉',
        '興奮'
    ],
    '😎': [
        '墨鏡',
        ':smiling_face_with_sunglasses:',
        'Cool',
        'Mutual Best Friends (Snapchat)',
        'Sunglasses',
        '太陽眼鏡',
        '戴著墨鏡的笑臉',
        '眼鏡',
        '臉',
        '自吹自擂',
        '酷'
    ],
    '🤓': [
        '搞怪',
        ':nerd_face:',
        'Nerdy',
        '宅',
        '怪人',
        '當阿宅',
        '聰明，頭腦好，有智慧，專家，有天份，阿宅，傻，眼鏡，宅男，宅女，臉',
        '臉'
    ],
    '🧐': [
        '單片眼鏡',
        ':face_with_monocle:',
        '古板臉',
        '奢華',
        '有錢人',
        '病厭厭',
        '老古板'
    ],
    '😕': [
        '困擾',
        ':confused_face:',
        '::/:',
        '::S:',
        'Nonplussed',
        'Puzzled',
        '不確定',
        '困惑面容',
        '臉',
        '面有難色'
    ],
    '😟': [
        '擔心',
        ':worried_face:',
        '::(:',
        'Sad',
        'Sadface',
        '憂心忡忡',
        '臉'
    ],
    '🙁': [
        '不開心',
        ':slightly_frowning_face:',
        '::(:',
        'Slightly Sad',
        '壞心情',
        '微慍',
        '皺眉',
        '臉'
    ],
    '☹️': [
        '不滿意',
        ':frowning_face:',
        '::(:',
        'Megafrown',
        'White Frowning Face',
        '不爽',
        '悲哀',
        '皺眉',
        '臉'
    ],
    '😮': [
        '驚訝',
        ':wow:',
        '::O:',
        'Oh my!',
        'Face with Open Mouth',
        'Open Mouth',
        'Surprised Face With Open Mouth',
        '不可能',
        '啊',
        '我不信',
        '臉'
    ],
    '😯': [
        '哦',
        ':husked_face:',
        '::O:',
        'Surprise',
        'Surprised Face',
        '意外',
        '臉',
        '說不出話來',
        '驚訝'
    ],
    '😲': [
        '震驚',
        ':shocked_face:',
        '::O:',
        'Wow',
        'Astonished Face',
        'Drunk Face',
        'Gasping Face',
        '怎麼可能',
        '我的天',
        '臉',
        '驚'
    ],
    '😳': [
        '愛慕',
        ':flushed_face:',
        '::$:',
        'Blushing Face',
        'Embarrassed',
        'Shame',
        'Face With Wide Open Eyes',
        '不可置信',
        '太扯了',
        '害羞',
        '怎麼可能',
        '臉',
        '臉紅',
        '茫然'
    ],
    '🫪': [
        '變形的臉',
        ':distorted_face:',
        'anxiety',
        'bloated',
        'panic',
        'shocked',
        'surprised',
        'vulnerable',
        '恐慌',
        '慌張',
        '焦慮',
        '脆弱',
        '腫脹',
        '驚喜',
        '驚嚇'
    ],
    '🥺': [
        '請求的臉',
        ':pleading_face:',
        '::(:',
        'Begging',
        'Glossy Eyes',
        'Simp',
        'Face with Pleading Eyes',
        '大眼睛',
        '懇求',
        '拜託',
        '求求你',
        '無辜臉',
        '請求臉孔'
    ],
    '😦': [
        '啊',
        ':frowning_face_with_open_mouth:',
        ':D::',
        'Yawning',
        '始料未及',
        '張嘴皺眉',
        '目瞪口呆',
        '臉'
    ],
    '😧': [
        '痛',
        ':anguished_face:',
        ':anguished:',
        ':D::',
        'Pained Face',
        '痛苦',
        '臉',
        '難受'
    ],
    '😨': [
        '可怕',
        ':scared:',
        ':D::',
        'Fearful Face',
        'Surprised',
        '害怕',
        '幾乎落淚的臉',
        '憂心',
        '責備'
    ],
    '😰': [
        '冒汗',
        ':anxious_face_with_sweat:',
        'Blue Face',
        'Concerned Face',
        'Nervous Face',
        'Face with Open Mouth and Cold Sweat',
        '發冷',
        '緊張',
        '臉色發青',
        '面有菜色'
    ],
    '😥': [
        '流汗',
        ':sad_but_relieved_face:',
        '::(:',
        'Eyebrow Sweat',
        'Disappointed but Relieved Face',
        '倖免於難',
        '失望卻解脫',
        '好險',
        '沮喪',
        '臉',
        '鬆了口氣'
    ],
    '😢': [
        '淚',
        ':crying_face:',
        '::(:',
        'Crying',
        'Tear',
        '哭臉',
        '想念',
        '流淚',
        '糟透了',
        '臉'
    ],
    '😭': [
        '哭',
        ':loudly_crying_face:',
        'Bawling',
        'Crying',
        'Sad Tears',
        'Sobbing',
        '哭臉',
        '大哭',
        '淚',
        '淚流滿面',
        '臉'
    ],
    '😱': [
        '嚇死了',
        ':face_screaming_in_fear:',
        'Home Alone',
        'Scream',
        'Screaming Face',
        '尖叫',
        '恐怖',
        '驚叫'
    ],
    '😖': [
        '困惑',
        ':confounded_face:',
        'Quivering Mouth',
        'Scrunched Face',
        '侷促不安',
        '滿臉困惑',
        '焦頭爛額',
        '臉'
    ],
    '😣': [
        '痛苦',
        ':persevering_face:',
        'Helpless Face',
        'Scrunched Eyes',
        '堅忍',
        '專心',
        '忍痛中',
        '忍耐',
        '臉',
        '頭痛'
    ],
    '😞': [
        '失望',
        ':disappointed_face:',
        '::(:',
        'Sad',
        'Sadface',
        '很糟',
        '沮喪',
        '臉',
        '輸了'
    ],
    '😓': [
        '冷汗',
        ':downcast_face_with_sweat:',
        'Hard Work',
        'Sad Sweat Face',
        'Face with Cold Sweat',
        '冒冷汗的臉',
        '臉',
        '表情'
    ],
    '😩': [
        '唉!',
        ':weary_face:',
        'Distraught Face',
        'Wailing',
        '疲勞',
        '疲憊',
        '累',
        '臉'
    ],
    '😫': [
        '累',
        ':tired_face:',
        'Exhausted',
        'Fed Up',
        'Distraught Face',
        '嘆氣',
        '滿臉倦容',
        '疲勞',
        '疲憊',
        '臉'
    ],
    '😤': [
        '傲慢',
        ':face_with_steam_from_nose:',
        'Airing of Grievances',
        'Frustrated',
        'Mad Face',
        'Steaming',
        'Huffing With Anger Face',
        '怒氣沖沖',
        '揚眉吐氣',
        '氣瘋了',
        '生氣',
        '發怒',
        '臉'
    ],
    '😡': [
        '生氣',
        'fuck',
        ':pouting_face:',
        'Angry Face',
        'Grumpy Face',
        'Mad Face',
        'Red Face',
        ':red:',
        '怒',
        '漲紅了臉',
        '發火',
        '發飆',
        '臉'
    ],
    '😠': [
        '不爽',
        ':angry_face:',
        'Angry',
        'Grumpy Face',
        '火大',
        '生氣',
        '臉',
        '責怪'
    ],
    '🤬': [
        '嘴上有符號的表情',
        'fuck',
        ':swearing:',
        '@#$%&!',
        'Face with Symbols on Mouth',
        'Cursing',
        'Cussing',
        'Grawlix',
        'Face With Symbols Over Mouth',
        'Serious Face with Symbols Covering Mouth',
        ':red:',
        '不爽',
        '發怒',
        '發誓',
        '詛咒'
    ],
    '🥲': [
        '微笑帶淚',
        ':smiling_face_with_tear:',
        '感動',
        '感恩',
        '感激',
        '流淚',
        '淚',
        '痛苦',
        '表情符號',
        '開心',
        '驕傲',
        '高興',
        '鬆一口氣'
    ],
    '😮‍💨': [
        '鬆一口氣',
        ':face_exhaling:',
        'Sigh',
        '倒抽一口氣',
        '吹',
        '吹氣',
        '呻吟',
        '嘆氣',
        '累',
        '表情符號'
    ],
    '😵‍💫': [
        '目眩頭暈',
        ':face_with_spiral_eyes:',
        'Dizzy Face',
        '不懂',
        '催眠',
        '呃',
        '哇',
        '困惑',
        '天啊',
        '暈',
        '暈眩',
        '煩惱',
        '眩暈',
        '頭暈'
    ],
    '😶‍🌫️': [
        '茫茫然',
        'smoke',
        ':face_in_clouds:',
        'Brain Fog',
        'Forgetful',
        'Haze',
        '一頭霧水'
    ],
    '🥸': [
        '假扮的臉',
        ':disguised_face:',
        '人',
        '假扮',
        '假鼻子',
        '偽裝',
        '眉毛',
        '眼鏡',
        '間諜',
        '鬍子'
    ],
    '🫠': [
        '融化的臉',
        ':melting_face:',
        '哈哈',
        '大笑',
        '尷尬',
        '液態的臉',
        '溶解的臉',
        '炎熱',
        '熱',
        '融化',
        '融化中',
        '諷刺'
    ],
    '🫢': [
        '張眼摀嘴的臉',
        ':face_with_open_eyes_and_hand_over_mouth:',
        '不敢相信',
        '倒抽氣',
        '嚇到',
        '天啊',
        '尷尬',
        '敬畏',
        '說不出話',
        '驚嚇',
        '驚奇',
        '驚訝'
    ],
    '🫣': [
        '一眼偷看的臉',
        ':face_with_peeking_eye:',
        '偷看',
        '偷瞄',
        '凝視',
        '害怕',
        '害羞',
        '注視',
        '窺視',
        '著迷',
        '躲藏',
        '躲起來',
        '難為情'
    ],
    '🫡': [
        '敬禮的臉',
        ':saluting_face:',
        'Military',
        'Army',
        'RAF',
        'Navy',
        '尊重',
        '敬禮',
        '是',
        '是的',
        '祝好運',
        '遵命',
        '部隊',
        '陽光'
    ],
    '🫥': [
        '虛線的臉',
        ':dotted_line_face:',
        ':transparent:',
        '內向',
        '失望',
        '沮喪',
        '無所謂',
        '躲起來',
        '透明人',
        '隨便',
        '隱形'
    ],
    '🫤': [
        '歪嘴的臉',
        ':face_with_diagonal_mouth:',
        '不確定',
        '受挫',
        '困惑',
        '失望',
        '懷疑',
        '挫折',
        '無所謂',
        '疑惑',
        '隨便'
    ],
    '🥹': [
        '強忍淚水的臉',
        ':face_holding_back_tears:',
        '仰慕',
        '傷心',
        '哭泣',
        '喜極而泣',
        '悲傷',
        '感受',
        '感激',
        '感謝',
        '抗拒',
        '拜託',
        '生氣',
        '窩心',
        '難為情',
        '難過',
        '驕傲'
    ],
    '🫨': [
        '動搖的表情',
        ':shaking_face:',
        '動搖',
        '地震',
        '抖動',
        '搖動',
        '表情',
        '震動',
        '驚嚇，天啊，驚慌，暈頭轉向，震動，地震，搖晃，哇，瘋狂，驚喜，驚訝'
    ],
    '🙂‍↔️': [
        '左右搖頭',
        ':head_shaking_horizontally:',
        '不，搖頭'
    ],
    '🙂‍↕️': [
        '上下點頭',
        ':head_shaking_vertically:',
        '點頭，是'
    ],
    '🫩': [
        '臉上有眼袋',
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
        '疲勞的',
        '睏了',
        '筋疲力盡'
    ],
    '😈': [
        '惡魔的笑',
        ':smiling_face_with_horns:',
        'Devil',
        'Devil Horns',
        'Happy Devil',
        'Purple Devil',
        'Red Devil',
        ':purple:',
        '邪惡的笑',
        '陰暗地笑'
    ],
    '👿': [
        '惡魔',
        ':angry_face_with_horns:',
        'Devil',
        'Devil Horns',
        'Purple Devil',
        'Purple Goblin',
        'Sad Devil',
        'Imp',
        ':purple:',
        '怒氣惡臉',
        '臉',
        '表情',
        '邪惡'
    ],
    '🤡': [
        '小丑',
        ':clown_face:',
        'Creepy Clown',
        'Evil Clown',
        'Scary Clown',
        '丑',
        '小',
        '臉'
    ],
    '👽': [
        '外星人',
        ':alien:',
        'ET',
        '幽浮'
    ],
    '👾': [
        '怪物',
        ':alien_monster:',
        'Space Invader',
        'Video Game Monster',
        '外星怪物',
        '幽浮',
        '電玩'
    ],
    '🤖': [
        '機器人',
        ':robot:',
        'Robot Face'
    ],
    '👹': [
        '魔鬼',
        ':ogre:',
        'Mask Face',
        'Oni',
        'Red Monster',
        'Japanese Ogre',
        ':red:',
        '妖怪',
        '惡鬼',
        '表情',
        '面具',
        '食人巨妖'
    ],
    '👻': [
        '鬼',
        ':ghost:',
        'Halloween',
        '幽靈',
        '萬聖節',
        '鬧鬼',
        '鬼臉'
    ],
    '🗣️': [
        '說話的人影',
        ':speaking_head:',
        'Mansplaining',
        'Shout',
        'Shouting',
        'Speaking Head in Silhouette',
        ':blue:',
        '剪影',
        '說話'
    ],
    '👤': [
        '肖像剪影',
        ':bust_in_silhouette:',
        'Shadow',
        'Silhouette',
        'User',
        'Silhouette of Person',
        ':blue:',
        '剪影',
        '神秘',
        '陰影'
    ],
    '🫂': [
        '擁抱的人',
        ':people_hugging:',
        ':blue:',
        '再見',
        '友情',
        '安慰',
        '愛',
        '抱抱',
        '掰掰',
        '擁抱',
        '謝謝',
        '道別'
    ],
    '👥': [
        '雙人肖像剪影',
        ':busts_in_silhouette:',
        'Shadows',
        'Silhouettes',
        'Users',
        'Silhouette of Two People',
        ':blue:',
        '剪影',
        '朋友',
        '每個人'
    ]
};
/*people*/
emojis_language[lang][3] = {
    '👶{{skin_tone}}': [
        '小寶寶',
        ':baby:',
        'Child',
        'Toddler',
        '初生兒',
        '小嬰兒',
        '懷孕',
        '臉'
    ],
    '🧒{{skin_tone}}': [
        '小孩',
        ':child:',
        'Gender Neutral Child',
        '兒童',
        '孩子'
    ],
    '👧{{skin_tone}}': [
        '女孩',
        ':girl:',
        ':woman:',
        '眼睛明亮',
        '眼睛發光',
        '辮子'
    ],
    '👦{{skin_tone}}': [
        '男孩',
        ':boy:',
        ':man:',
        'bright-eyed',
        'child',
        'grandson',
        'kid',
        'son',
        'young',
        'younger'
    ],
    '🧑{{skin_tone}}': [
        '大人',
        ':person:',
        'Gender Neutral Adult',
        'Adult',
        '成人'
    ],
    '🧔{{skin_tone}}': [
        '蓄鬍的人',
        ':person_beard:',
        'Beard',
        'Bearded Person',
        ':person:',
        '大鬍男',
        '鬍子',
        '鬍鬚'
    ],
    '🧑{{skin_tone}}‍🦰': [
        '大人：紅髮',
        ':person_red_hair:',
        'Ginger Person',
        'Person Redhead',
        'Person With Red Hair',
        ':person:',
        '大人',
        '成人',
        '紅髮'
    ],
    '🧑{{skin_tone}}‍🦱': [
        '大人：卷髮',
        ':person_curly_hair:',
        'Person With Curly Hair',
        ':person:',
        '卷髮',
        '大人',
        '成人'
    ],
    '🧑{{skin_tone}}‍🦳': [
        '大人：白髮',
        ':person_white_hair:',
        'Person With Gray Hair',
        ':person:',
        '大人',
        '成人',
        '白髮'
    ],
    '🧑{{skin_tone}}‍🦲': [
        '大人：禿頭',
        ':person_bald:',
        'Person With No Hair',
        ':person:',
        '大人',
        '成人',
        '禿頭'
    ],
    '👱{{skin_tone}}': [
        '金髮人',
        ':person_blond_hair:',
        'Person With Blonde Hair',
        ':person:',
        '人物',
        '金髮'
    ],
    '👨{{skin_tone}}': [
        '男人',
        ':man:',
        'Male',
        'Moustache Man',
        '兄弟',
        '男',
        '男性',
        '男朋友'
    ],
    '🧔{{skin_tone}}‍♂️': [
        '男人: 蓄鬍的人',
        ':man_beard:',
        'Beard',
        'Bearded Man',
        'Bearded Person',
        ':man:',
        '男人',
        '鬍子'
    ],
    '👨{{skin_tone}}‍🦰': [
        '男人：紅髮',
        ':man_red_hair:',
        'Ginger Man',
        'Man Redhead',
        'Man With Red Hair',
        ':man:',
        '兄弟',
        '男',
        '男人',
        '男性',
        '男朋友',
        '紅髮'
    ],
    '👨{{skin_tone}}‍🦱': [
        '男人：卷髮',
        ':man_curly_hair:',
        'Man With Curly Hair',
        ':man:',
        '兄弟',
        '卷髮',
        '男',
        '男人',
        '男性',
        '男朋友'
    ],
    '👨{{skin_tone}}‍🦳': [
        '男人：白髮',
        ':man_white_hair:',
        'Man With Gray Hair',
        ':man:',
        '兄弟',
        '男',
        '男人',
        '男性',
        '男朋友',
        '白髮'
    ],
    '👨{{skin_tone}}‍🦲': [
        '男人：禿頭',
        ':man_bald:',
        'Man With No Hair',
        ':man:',
        '兄弟',
        '男',
        '男人',
        '男性',
        '男朋友',
        '禿頭'
    ],
    '👱{{skin_tone}}‍♂️': [
        '金髮男',
        ':man_blond_hair:',
        'Man With Blonde Hair',
        ':man:',
        '男',
        '金髮'
    ],
    '👩{{skin_tone}}': [
        '女人',
        ':woman:',
        'Female',
        'Lady',
        'Yellow Woman',
        '女',
        '女性'
    ],
    '🧔{{skin_tone}}‍♀️': [
        '女人: 蓄鬍的人',
        ':woman_beard:',
        'Beard',
        'Bearded Woman',
        ':woman:',
        '女人',
        '鬍子'
    ],
    '👩{{skin_tone}}‍🦰': [
        '女人：紅髮',
        ':woman_red_hair:',
        'Ginger Woman',
        'Woman Redhead',
        'Woman With Red Hair',
        ':woman:',
        '女',
        '女人',
        '女性',
        '紅髮'
    ],
    '👩{{skin_tone}}‍🦱': [
        '女人：卷髮',
        ':woman_curly_hair:',
        'Woman With Curly Hair',
        ':woman:',
        '卷髮',
        '女',
        '女人',
        '女性'
    ],
    '👩{{skin_tone}}‍🦳': [
        '女人：白髮',
        ':woman_white_hair:',
        'Woman With Gray Hair',
        ':woman:',
        '女',
        '女人',
        '女性',
        '白髮'
    ],
    '👩{{skin_tone}}‍🦲': [
        '女人：禿頭',
        ':woman_bald:',
        'Woman With No Hair',
        ':woman:',
        '女',
        '女人',
        '女性',
        '禿頭'
    ],
    '👱{{skin_tone}}‍♀️': [
        '金髮女',
        ':woman_blond_hair:',
        'Woman With Blonde Hair',
        ':woman:',
        '女',
        '金髮'
    ],
    '👴{{skin_tone}}': [
        '老爺爺',
        ':older_man:',
        ':older:',
        'Elderly Man',
        'Grandpa',
        'Old Man',
        ':man:',
        '有智慧',
        '祖父',
        '老頭',
        '臉'
    ],
    '👵{{skin_tone}}': [
        '老奶奶',
        ':older_woman:',
        ':older:',
        'Elderly Woman',
        'Grandma',
        'Nanna',
        'Old Lady',
        'Old Woman',
        ':woman:',
        '祖母',
        '老太太'
    ],
    '🧓{{skin_tone}}': [
        '長者',
        ':older_person:',
        ':older:',
        'Gender Neutral Older Adult',
        ':person:',
        '老',
        '老人',
        '老男人'
    ],
    '👼{{skin_tone}}': [
        '天使',
        ':baby_angel:',
        'Angel',
        'Cherub',
        'Cupid',
        'Putto',
        '兒童',
        '孩子',
        '小天使'
    ],
    '🎅{{skin_tone}}': [
        '聖誕老人',
        ':santa_claus:',
        'Saint Nicholas',
        'Sinterklaas',
        'Father Christmas',
        ':man:',
        '爸爸',
        '聖誕',
        '聖誕老公公'
    ],
    '🤶{{skin_tone}}': [
        '聖誕老奶奶',
        ':mrs_claus:',
        'Mother Christmas',
        ':woman:',
        '媽媽',
        '童話',
        '聖誕節'
    ],
    '🧑{{skin_tone}}‍🎄': [
        '跨性別聖誕老人',
        ':mx_clause:',
        'Person Christmas',
        ':person:',
        '節日',
        '耶誕快樂',
        '耶誕節',
        '耶誕老人',
        '聖誕',
        '聖誕快樂',
        '聖誕老人'
    ],
    '🤴{{skin_tone}}': [
        '王子',
        ':price:',
        ':man:',
        '王',
        '皇室',
        '皇家'
    ],
    '👸{{skin_tone}}': [
        '公主',
        ':pricess:',
        'Blonde Girl',
        'Girl With Crown',
        'Girl With Tiara',
        ':woman:',
        '后冠',
        '皇冠',
        '皇后',
        '童話'
    ],
    '🫅{{skin_tone}}': [
        '戴皇冠的人',
        ':person_with_crown:',
        ':person:',
        '君主',
        '國王',
        '王冠',
        '王室',
        '皇后',
        '皇室',
        '皇家',
        '貴族'
    ],
    '👳{{skin_tone}}‍♂️': [
        '纏頭男人',
        ':man_wearing_turban:',
        ':wearing_turban:',
        'Arab',
        'Muslim',
        'Sikh',
        'Turban',
        ':man:',
        '戴頭巾',
        '男'
    ],
    '👳{{skin_tone}}‍♀️': [
        '纏頭女人',
        ':woman_wearing_turban:',
        ':wearing_turban:',
        'Arab',
        'Muslim',
        'Sikh',
        'Turban',
        ':woman:',
        '女',
        '戴頭巾',
        '纏頭巾'
    ],
    '👳{{skin_tone}}': [
        '戴頭巾的人',
        ':person_wearing_turban:',
        ':wearing_turban:',
        'Arab',
        'Muslim',
        'Sikh',
        'Turban',
        ':person:',
        '人物',
        '纏頭巾'
    ],
    '👲{{skin_tone}}': [
        '戴瓜皮帽的人',
        ':person_with_skullcap:',
        'Asian Man',
        'Man With Chinese Cap',
        'Man with Gua Pi Mao',
        ':person:',
        '員外',
        '師爺',
        '瓜皮帽'
    ],
    '🧕{{skin_tone}}': [
        '包頭巾的女子',
        ':woman_with_headscarf:',
        'Hijab',
        'Person with Headscarf',
        ':woman:',
        '披肩頭紗',
        '面紗',
        '頭巾',
        '頭巾女'
    ],
    '🤵{{skin_tone}}‍♀️': [
        '穿燕尾服的女子',
        ':woman_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Woman In Suit',
        'Wedding',
        ':woman:',
        '女子',
        '燕尾服'
    ],
    '🤵{{skin_tone}}‍♂️': [
        '穿燕尾服的男人',
        ':man_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Man In Suit',
        'Wedding',
        ':man:',
        '燕尾服',
        '男人'
    ],
    '🤵{{skin_tone}}': [
        '穿燕尾服的人',
        ':person_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Person In Suit',
        'Wedding',
        ':person:',
        '新郎',
        '正式',
        '燕尾服'
    ],
    '👰{{skin_tone}}‍♂️': [
        '披著頭紗的男人',
        ':man_with_veil:',
        ':veil:',
        'Wedding',
        'Bridegroom',
        'Marriage',
        ':man:',
        '男人',
        '頭紗'
    ],
    '👰{{skin_tone}}‍♀️': [
        '披著頭紗的女子',
        ':woman_with_veil:',
        ':veil:',
        'Wedding',
        'Bride',
        'Bride with Veil',
        'Marriage',
        ':woman:',
        '女子',
        '頭紗'
    ],
    '👰{{skin_tone}}': [
        '披著頭紗的人',
        ':person_with_veil:',
        ':veil:',
        'Wedding',
        'Marriage',
        ':person:',
        '新娘',
        '結婚',
        '頭紗'
    ],
    '👨{{skin_tone}}‍🍼': [
        '正在餵奶的爸爸',
        ':man_feeding_baby:',
        ':feeding_baby:',
        ':man:',
        '保姆',
        '嬰兒',
        '小北鼻',
        '新生兒',
        '父親',
        '爸爸',
        '男人',
        '男性',
        '餵奶'
    ],
    '👩{{skin_tone}}‍🍼': [
        '正在哺乳的媽媽',
        ':woman_feeding_baby:',
        ':feeding_baby:',
        ':woman:',
        '保姆',
        '哺乳',
        '媽媽',
        '嬰兒',
        '小北鼻',
        '新生兒',
        '母親',
        '餵奶',
        '馬麻'
    ],
    '🧑{{skin_tone}}‍🍼': [
        '正在哺乳的人',
        ':person_feeding_baby:',
        ':feeding_baby:',
        ':person:',
        '保姆',
        '哺乳',
        '媽媽',
        '嬰兒',
        '小北鼻',
        '小寶貝',
        '新生兒',
        '爸爸',
        '餵奶'
    ],
    '🥷{{skin_tone}}': [
        '忍者',
        ':ninja:',
        '刺客',
        '士兵',
        '戰爭',
        '打鬥',
        '技巧',
        '武者',
        '隱身'
    ],
    '🫃{{skin_tone}}': [
        '懷孕的男人',
        ':pregnant_man:',
        ':pregnant:',
        'Pregnancy',
        ':man:',
        '吃太飽的男人',
        '懷孕',
        '肚子',
        '膨脹',
        '臃腫'
    ],
    '🤰{{skin_tone}}': [
        '孕婦',
        ':pregnant_woman:',
        ':pregnant:',
        'Pregnancy',
        'Pregnant Lady',
        ':woman:',
        '懷孕'
    ],
    '🫄{{skin_tone}}': [
        '懷孕的人',
        ':pregnant_person:',
        ':pregnant:',
        'Pregnancy',
        ':person:',
        '吃太飽',
        '懷孕',
        '肚子',
        '膨脹',
        '臃腫'
    ],
    '🤱{{skin_tone}}': [
        '哺乳',
        ':breast-feeding:',
        ':breast_feeding:',
        'Breastfeeding',
        '乳房',
        '嬰兒',
        '育嬰',
        '餵母奶'
    ],
    '🦸{{skin_tone}}‍♂️': [
        '超人',
        ':man_superhero:',
        ':superhero:',
        ':man:',
        '天賦',
        '男人',
        '英雄',
        '超能力'
    ],
    '🦸{{skin_tone}}‍♀️': [
        '女超人',
        ':woman_superhero:',
        ':superhero:',
        ':woman:',
        '天賦',
        '女英雄',
        '英雄',
        '超能力'
    ],
    '🦸{{skin_tone}}': [
        '超級英雄',
        ':person_superhero:',
        ':superhero:',
        ':person:',
        '正派',
        '英雄',
        '超人',
        '超能力'
    ],
    '🦹{{skin_tone}}‍♂️': [
        '男超級反派',
        ':man_supervillain:',
        ':supervillain:',
        ':man:',
        '反派',
        '犯罪',
        '男人',
        '超能力',
        '邪惡'
    ],
    '🦹{{skin_tone}}‍♀️': [
        '女超級反派',
        ':woman_supervillain:',
        ':supervillain:',
        ':woman:',
        '反派',
        '女人',
        '犯罪',
        '超能力',
        '邪惡'
    ],
    '🦹{{skin_tone}}': [
        '超級反派',
        ':person_supervillain:',
        ':supervillain:',
        ':person:',
        '壞',
        '惡棍',
        '犯罪',
        '罪犯',
        '超級惡棍',
        '超能力',
        '邪惡'
    ],
    '🧙{{skin_tone}}‍♂️': [
        '男巫',
        ':man_mage:',
        ':mage:',
        'Sorcerer',
        'Wizard',
        ':man:'
    ],
    '🧙{{skin_tone}}‍♀️': [
        '女巫師',
        ':woman_mage:',
        ':mage:',
        'Witch',
        'Sorceress',
        'Wizard',
        ':woman:'
    ],
    '🧙{{skin_tone}}': [
        '魔術師',
        ':person_mage:',
        ':mage:',
        'Wizard',
        ':person:',
        '巫師',
        '男巫',
        '著魔',
        '魔咒'
    ],
    '🧚{{skin_tone}}‍♂️': [
        '男妖精',
        ':man_fairy:',
        ':fairy:',
        ':man:'
    ],
    '🧚{{skin_tone}}‍♀️': [
        '女妖精',
        ':woman_fairy:',
        ':fairy:',
        ':woman:'
    ],
    '🧚{{skin_tone}}': [
        '仙女',
        ':person_fairy:',
        ':fairy:',
        ':person:',
        '仙子',
        '翅膀'
    ],
    '🧛{{skin_tone}}‍♂️': [
        '男吸血鬼',
        ':man_vampire:',
        ':vampire:',
        'Dracula',
        ':man:'
    ],
    '🧛{{skin_tone}}‍♀️': [
        '女吸血鬼',
        ':woman_vampire:',
        ':vampire:',
        ':woman:'
    ],
    '🧛{{skin_tone}}': [
        '吸血鬼',
        ':person_vampire:',
        ':vampire:',
        ':person:',
        '尖牙',
        '毒牙',
        '牙齒'
    ],
    '🧜{{skin_tone}}‍♂️': [
        '男人魚',
        ':merman:',
        'Merboy',
        ':man:'
    ],
    '🧜{{skin_tone}}‍♀️': [
        '美人魚',
        ':mermaid:',
        'Mergirl',
        ':woman:'
    ],
    '🧜{{skin_tone}}': [
        '人魚',
        ':merperson:',
        ':person:',
        '三叉戟',
        '傳說',
        '塞壬',
        '海中',
        '海底',
        '童話',
        '美人魚',
        '龍宮'
    ],
    '🧝{{skin_tone}}‍♂️': [
        '男精靈',
        ':man_elf:',
        ':elf:',
        ':man:'
    ],
    '🧝{{skin_tone}}‍♀️': [
        '女精靈',
        ':woman_elf:',
        ':elf:',
        ':woman:'
    ],
    '🧝{{skin_tone}}': [
        '小精靈',
        ':person_elf:',
        ':elf:',
        ':person:',
        '勒苟拉斯',
        '魔戒風'
    ],
    '🧞‍♂️': [
        '藍精靈',
        ':man_genie:',
        ':genie:',
        ':man:'
    ],
    '🧞‍♀️': [
        '女藍精靈',
        ':woman_genie:',
        ':genie:',
        ':woman:'
    ],
    '🧞': [
        '精靈',
        ':person_genie:',
        ':genie:',
        ':person:',
        '傑尼'
    ],
    '🕵{{skin_tone}}‍♂️': [
        '男偵探',
        ':man_detective:',
        ':detective:',
        'Private Eye',
        'Sleuth',
        'Spy',
        'Man Sleuth',
        'Sleuth or Spy',
        '007',
        'Inspector',
        ':man:',
        '偵探',
        '男'
    ],
    '🕵{{skin_tone}}‍♀️': [
        '女偵探',
        ':woman_detective:',
        ':detective:',
        'Private Eye',
        'Sleuth',
        'Spy',
        'Woman Sleuth',
        'Sleuth or Spy',
        '007',
        'Inspector',
        ':woman:',
        '偵探',
        '女'
    ],
    '🕵{{skin_tone}}': [
        '偵探',
        ':person_detective:',
        ':detective:',
        'Private Eye',
        'Sleuth',
        'Spy',
        'Person Sleuth',
        'Sleuth or Spy',
        '007',
        'Inspector',
        ':person:',
        '間諜'
    ],
    '💂{{skin_tone}}‍♂️': [
        '男衛兵',
        ':man_guard:',
        ':guard:',
        'British Guardsman',
        'Foot Guard',
        ':man:',
        '憲兵',
        '男',
        '衛兵'
    ],
    '💂{{skin_tone}}‍♀️': [
        '女衛兵',
        ':woman_guard:',
        ':guard:',
        'British Guardsman',
        'Foot Guard',
        ':woman:',
        '女',
        '憲兵',
        '白金漢宮',
        '衛兵'
    ],
    '💂{{skin_tone}}': [
        '衛兵',
        ':person_guard:',
        ':guard:',
        'British Guardsman',
        'Foot Guard',
        ':person:',
        '憲兵',
        '白金漢宮'
    ],
    '👮{{skin_tone}}‍♂️': [
        '男警',
        ':man_police_officer:',
        ':police_officer:',
        'Cop',
        'Police',
        'Policeman',
        ':man:',
        '男',
        '警察'
    ],
    '👮{{skin_tone}}‍♀️': [
        '女警',
        ':woman_police_officer:',
        ':police_officer:',
        'Cop',
        'Police',
        'Policewoman',
        ':woman:',
        '執法',
        '法律',
        '罰單',
        '臨檢',
        '調查',
        '警官',
        '警察',
        '巡邏',
        '逮捕'
    ],
    '👮{{skin_tone}}': [
        '警察',
        ':person_police_officer:',
        ':police_officer:',
        'Cop',
        'Police',
        ':person:',
        '執法',
        '法律',
        '罰單',
        '臨檢',
        '調查',
        '警官',
        '警方',
        '巡邏',
        '逮捕'
    ],
    '👨{{skin_tone}}‍🚒': [
        '男消防員',
        ':man_firefighter:',
        ':firefighter:',
        ':man:',
        '消防員',
        '消防車',
        '男'
    ],
    '👩{{skin_tone}}‍🚒': [
        '女消防員',
        ':woman_firefighter:',
        ':firefighter:',
        ':woman:',
        '女',
        '消防員'
    ],
    '🧑{{skin_tone}}‍🚒': [
        '消防員',
        ':person_firefighter:',
        ':firefighter:',
        ':person:',
        '消防車'
    ],
    '👨{{skin_tone}}‍✈️': [
        '男機長',
        ':man_pilot:',
        ':pilot:',
        ':man:',
        '機師',
        '機長',
        '男',
        '飛行員'
    ],
    '👩{{skin_tone}}‍✈️': [
        '女機長',
        ':woman_pilot:',
        ':pilot:',
        ':woman:',
        '女',
        '女機師',
        '機長',
        '飛行員'
    ],
    '🧑{{skin_tone}}‍✈️': [
        '機長',
        ':person_pilot:',
        ':pilot:',
        ':person:',
        '飛機'
    ],
    '👨{{skin_tone}}‍💻': [
        '男工程師',
        ':man_technologist:',
        ':technologist:',
        'Man Technologist',
        ':man:',
        '工程師',
        '男',
        '發明家',
        '程式工程師',
        '軟體工程師'
    ],
    '👩{{skin_tone}}‍💻': [
        '女工程師',
        ':woman_technologist:',
        ':technologist:',
        ':woman:',
        '城市工程師',
        '女',
        '工程師',
        '軟體工程師'
    ],
    '🧑{{skin_tone}}‍💻': [
        '工程師',
        ':person_technologist:',
        ':technologist:',
        ':person:',
        '發明家',
        '程式設計師',
        '軟體',
        '開發人員'
    ],
    '👨{{skin_tone}}‍🎤': [
        '男歌手',
        ':man_singer:',
        ':singer:',
        'Bowie',
        'Aladdin Sane',
        ':man:',
        '搖滾',
        '明星',
        '歌手',
        '男'
    ],
    '👩{{skin_tone}}‍🎤': [
        '女歌手',
        ':woman_singer:',
        ':singer:',
        ':woman:',
        '女',
        '搖滾',
        '明星',
        '歌手'
    ],
    '🧑{{skin_tone}}‍🎤': [
        '歌手',
        ':person_singer:',
        ':singer:',
        ':person:',
        '搖滾',
        '明星',
        '演員',
        '藝人'
    ],
    '👨{{skin_tone}}‍🎨': [
        '男藝術家',
        ':man_artist:',
        ':artist:',
        ':man:',
        '男',
        '藝術家',
        '調色盤'
    ],
    '👩{{skin_tone}}‍🎨': [
        '女藝術家',
        ':woman_artist:',
        ':artist:',
        ':woman:',
        '女',
        '藝術家',
        '調色盤'
    ],
    '🧑{{skin_tone}}‍🎨': [
        '藝術家',
        ':person_artist:',
        ':artist:',
        ':person:',
        '調色盤'
    ],
    '👷{{skin_tone}}‍♂️': [
        '男建築工人',
        ':man_contruction_worker:',
        ':contruction_worker:',
        ':man:',
        '建築工人',
        '男'
    ],
    '👷{{skin_tone}}‍♀️': [
        '女建築工人',
        ':woman_contruction_worker:',
        ':contruction_worker:',
        ':woman:',
        '女',
        '建築工人'
    ],
    '👷{{skin_tone}}': [
        '建築工人',
        ':person_contruction_worker:',
        ':contruction_worker:',
        ':person:',
        '安全帽',
        '工地',
        '男人',
        '維修',
        '頭盔'
    ],
    '👨{{skin_tone}}‍🚀': [
        '男太空人',
        ':man_astronaut:',
        ':astronaut:',
        'Man Cosmonaut',
        ':man:',
        '太空人',
        '火箭人',
        '男'
    ],
    '👩{{skin_tone}}‍🚀': [
        '女太空人',
        ':woman_astronaut:',
        ':astronaut:',
        'Woman Cosmonaut',
        ':woman:',
        '太空人',
        '女'
    ],
    '🧑{{skin_tone}}‍🚀': [
        '太空人',
        ':person_astronaut:',
        ':astronaut:',
        'Person Cosmonaut',
        ':person:',
        '火箭'
    ],
    '👨{{skin_tone}}‍🔬': [
        '男科學家',
        ':man_scientist:',
        ':scientist:',
        ':man:',
        '化學家',
        '工程師',
        '數學家',
        '物理學家',
        '生物學家',
        '男',
        '科學家'
    ],
    '👩{{skin_tone}}‍🔬': [
        '女科學家',
        ':woman_scientist:',
        ':scientist:',
        ':woman:',
        '化學家',
        '女',
        '工程師',
        '數學家',
        '物理學家',
        '科學家'
    ],
    '🧑{{skin_tone}}‍🔬': [
        '科學家',
        ':person_scientist:',
        ':scientist:',
        ':person:',
        '化學家',
        '工程師',
        '物理學家',
        '生物學家'
    ],
    '👨{{skin_tone}}‍💼': [
        '男性上班族',
        ':man_office_worker:',
        ':office_worker:',
        'CEO',
        'Businessman',
        ':man:',
        '上班族',
        '建築師',
        '男',
        '白領'
    ],
    '👩{{skin_tone}}‍💼': [
        '女性上班族',
        ':woman_office_worker:',
        ':office_worker:',
        'Businesswoman',
        'CEO',
        ':woman:',
        '上班族',
        '女',
        '白領',
        '經理'
    ],
    '🧑{{skin_tone}}‍💼': [
        '上班族',
        ':person_office_worker:',
        ':office_worker:',
        'Business',
        'CEO',
        ':person:',
        '商務',
        '白領',
        '經理'
    ],
    '👨{{skin_tone}}‍🏭': [
        '工廠男作業員',
        ':man_factory_worker:',
        ':factory_worker:',
        ':man:',
        '作業員',
        '工廠',
        '男',
        '男工人'
    ],
    '👩{{skin_tone}}‍🏭': [
        '工廠女作業員',
        ':woman_factory_worker:',
        ':factory_worker:',
        ':woman:',
        '作業員',
        '女',
        '工廠'
    ],
    '🧑{{skin_tone}}‍🏭': [
        '工廠作業員',
        ':person_factory_worker:',
        ':factory_worker:',
        ':person:',
        '作業員',
        '工廠',
        '工業',
        '焊接'
    ],
    '👨{{skin_tone}}‍🔧': [
        '男技工',
        ':man_mechanic:',
        ':mechanic:',
        ':man:',
        '技工',
        '機械技師',
        '男',
        '電工',
        '黑手'
    ],
    '👩{{skin_tone}}‍🔧': [
        '女技工',
        ':woman_mechanic:',
        ':mechanic:',
        ':woman:',
        '女',
        '技工',
        '機械技師',
        '水管工人',
        '黑手'
    ],
    '🧑{{skin_tone}}‍🔧': [
        '技工',
        ':person_mechanic:',
        ':mechanic:',
        ':person:',
        '修理',
        '工人',
        '師傅'
    ],
    '👨{{skin_tone}}‍🍳': [
        '男廚師',
        ':man_cook:',
        ':cook:',
        'Man Chef',
        'Male Chef',
        ':man:',
        '主廚',
        '大廚',
        '廚師',
        '男'
    ],
    '👩{{skin_tone}}‍🍳': [
        '女廚師',
        ':woman_cook:',
        ':cook:',
        'Woman Chef',
        'Female Chef',
        ':woman:',
        '主廚',
        '大廚',
        '女',
        '廚師'
    ],
    '🧑{{skin_tone}}‍🍳': [
        '廚師',
        ':person_cook:',
        ':cook:',
        'Person Chef',
        ':person:',
        '烹飪'
    ],
    '👨{{skin_tone}}‍🌾': [
        '農夫',
        ':man_farmer:',
        ':farmer:',
        ':man:',
        '園丁',
        '男',
        '農民'
    ],
    '👩{{skin_tone}}‍🌾': [
        '農婦',
        ':woman_farmer:',
        ':farmer:',
        ':woman:',
        '園丁',
        '女',
        '農民'
    ],
    '🧑{{skin_tone}}‍🌾': [
        '農民',
        ':person_farmer:',
        ':farmer:',
        ':person:',
        '園丁',
        '農人',
        '農夫'
    ],
    '👨{{skin_tone}}‍⚖️': [
        '男法官',
        ':man_judge:',
        ':judge:',
        ':man:',
        '法官',
        '男'
    ],
    '👩{{skin_tone}}‍⚖️': [
        '女法官',
        ':woman_judge:',
        ':judge:',
        ':woman:',
        '女',
        '法官'
    ],
    '🧑{{skin_tone}}‍⚖️': [
        '法官',
        ':person_judge:',
        ':judge:',
        ':person:',
        '正義'
    ],
    '👨{{skin_tone}}‍🏫': [
        '男老師',
        ':man_teacher:',
        ':teacher:',
        ':man:',
        '教授',
        '男',
        '老師',
        '講師'
    ],
    '👩{{skin_tone}}‍🏫': [
        '女老師',
        ':woman_teacher:',
        ':teacher:',
        ':woman:',
        '女',
        '教授',
        '老師',
        '講師'
    ],
    '🧑{{skin_tone}}‍🏫': [
        '老師',
        ':person_teacher:',
        ':teacher:',
        ':person:',
        '教師',
        '教授'
    ],
    '👨{{skin_tone}}‍🎓': [
        '男畢業生',
        ':man_student:',
        ':student:',
        ':man:',
        '學生',
        '男',
        '畢業'
    ],
    '👩{{skin_tone}}‍🎓': [
        '女畢業生',
        ':woman_student:',
        ':student:',
        ':woman:',
        '女',
        '學生',
        '畢業'
    ],
    '🧑{{skin_tone}}‍🎓': [
        '學生',
        ':person_student:',
        ':student:',
        ':person:',
        '畢業'
    ],
    '👨{{skin_tone}}‍⚕️': [
        '男醫生',
        ':man_health_worker:',
        ':health_worker:',
        'Male Doctor',
        'Male Nurse',
        ':man:',
        '男',
        '護士',
        '醫生'
    ],
    '👩{{skin_tone}}‍⚕️': [
        '女醫生',
        ':woman_health_worker:',
        ':health_worker:',
        'Female Doctor',
        'Female Nurse',
        ':woman:',
        '女',
        '治療師',
        '護士',
        '醫生'
    ],
    '🧑{{skin_tone}}‍⚕️': [
        '醫護人員',
        ':person_health_worker:',
        ':health_worker:',
        'Person Doctor',
        'Person Nurse',
        ':person:',
        '治療',
        '護士',
        '醫生',
        '醫護'
    ],
    '🤷{{skin_tone}}‍♂️': [
        '男生聳肩',
        ':man_shrugging:',
        ':shrugging:',
        'idk man',
        'dunno',
        ':man:',
        '不在乎',
        '不知道',
        '可能',
        '大概',
        '應該',
        '我猜',
        '男',
        '聳肩',
        '都好',
        '隨便'
    ],
    '🤷{{skin_tone}}‍♀️': [
        '女生聳肩',
        ':woman_shrugging:',
        ':shrugging:',
        'idk woman',
        'dunno',
        ':woman:',
        '不在乎',
        '不知道',
        '可能',
        '大概',
        '應該',
        '我猜',
        '聳肩',
        '都好',
        '隨便'
    ],
    '🤷{{skin_tone}}': [
        '聳肩',
        ':person_shrugging:',
        ':shrugging:',
        'idk person',
        'dunno',
        ':person:',
        '不知道',
        '不關心',
        '懷疑',
        '我猜',
        '攤手',
        '聳',
        '肩',
        '說不定',
        '隨便'
    ],
    '🤦{{skin_tone}}‍♂️': [
        '男生遮臉',
        ':man_facepalming:',
        ':facepalming:',
        ':man:',
        '不敢相信',
        '喔不',
        '噢不',
        '天啊',
        '完了',
        '拜託不要',
        '捂臉',
        '無言',
        '難以置信'
    ],
    '🤦{{skin_tone}}‍♀️': [
        '女生遮臉',
        ':woman_facepalming:',
        ':facepalming:',
        ':woman:',
        '不敢相信',
        '喔不',
        '噢不',
        '天啊',
        '女',
        '捂臉',
        '無言',
        '難以置信',
        '震驚'
    ],
    '🤦{{skin_tone}}': [
        '哦不',
        ':person_facepalming:',
        ':facepalming:',
        ':person:',
        '不敢相信',
        '喔不',
        '噢不',
        '天啊',
        '怎麼會',
        '捂臉',
        '無言',
        '難以置信',
        '震驚'
    ],
    '🙇{{skin_tone}}‍♂️': [
        '男生鞠躬',
        ':man_bowing:',
        ':bowing:',
        ':man:',
        '不好意思',
        '男',
        '道歉'
    ],
    '🙇{{skin_tone}}‍♀️': [
        '女生鞠躬',
        ':woman_bowing:',
        ':bowing:',
        ':woman:',
        '不好意思',
        '女',
        '沈思',
        '道歉',
        '靜思'
    ],
    '🙇{{skin_tone}}': [
        '鞠躬',
        ':person_bowing:',
        ':bowing:',
        ':person:',
        '下跪',
        '不好意思',
        '原諒',
        '姿勢',
        '姿態',
        '對不起',
        '後悔',
        '抱歉',
        '道歉'
    ],
    '🧏{{skin_tone}}‍♂️': [
        '聽障男子',
        ':deaf_man:',
        ':deaf:',
        ':man:',
        '男',
        '聽障'
    ],
    '🧏{{skin_tone}}‍♀️': [
        '聽障女子',
        ':deaf_woman:',
        ':deaf:',
        ':woman:',
        '女',
        '聽障'
    ],
    '🧏{{skin_tone}}': [
        '聽障人士',
        ':deaf_person:',
        ':deaf:',
        ':person:',
        '耳朵',
        '耳聾',
        '聽不見',
        '聽力'
    ],
    '🙋{{skin_tone}}‍♂️': [
        '男生舉手',
        ':man_raising_hand:',
        'Happy Man Raising One Hand',
        ':raising_hand:',
        ':man:',
        '作手勢',
        '嗨',
        '我知道',
        '打招呼',
        '有問題',
        '男',
        '舉手'
    ],
    '🙋{{skin_tone}}‍♀️': [
        '女生舉手',
        ':woman_raising_hand:',
        'Happy Woman Raising One Hand',
        ':raising_hand:',
        ':woman:',
        '嗨',
        '女',
        '打招呼',
        '舉手'
    ],
    '🙋{{skin_tone}}': [
        '嗨',
        ':person_raising_hand:',
        'Happy Person Raising One Hand',
        ':raising_hand:',
        ':person:',
        '+1',
        '你好',
        '打招呼',
        '舉手',
        '舉手的人',
        '舉手的女人',
        '贊成',
        '這裡',
        '選我'
    ],
    '💁{{skin_tone}}‍♂️': [
        '男生抬手',
        ':man_tipping_hand:',
        'Information Desk Man',
        ':tipping_hand:',
        ':man:',
        '嘲諷',
        '小費',
        '男',
        '調皮',
        '隨便'
    ],
    '💁{{skin_tone}}‍♀️': [
        '女生抬手',
        ':woman_tipping_hand:',
        'Information Desk Woman',
        ':tipping_hand:',
        ':woman:',
        '女',
        '小費'
    ],
    '💁{{skin_tone}}': [
        '服務台人員',
        ':person_tipping_hand:',
        'Information Desk Person',
        ':tipping_hand:',
        ':person:',
        '人物',
        '俏皮',
        '分髮',
        '嘲諷',
        '服務員',
        '給小費',
        '髮夾'
    ],
    '🙆{{skin_tone}}‍♂️': [
        '男生手比圈',
        ':man_gesturing_ok:',
        ':gesturing_ok:',
        ':man:',
        'OK',
        '可以',
        '圈',
        '好',
        '我的天'
    ],
    '🙆{{skin_tone}}‍♀️': [
        '女生手比圈',
        ':woman_gesturing_ok:',
        ':gesturing_ok:',
        ':woman:',
        'OK',
        '可以',
        '圈'
    ],
    '🙆{{skin_tone}}': [
        '可以',
        ':person_gesturing_ok:',
        ':gesturing_ok:',
        ':person:',
        'OK',
        'OMG',
        '人物',
        '圈',
        '我的天',
        '正確',
        '答對',
        '運動'
    ],
    '🙅{{skin_tone}}‍♂️': [
        '男生手比叉',
        ':man_gesturing_no:',
        ':gesturing_no:',
        ':man:',
        'NG',
        '不行',
        '叉',
        '打叉',
        '禁止'
    ],
    '🙅{{skin_tone}}‍♀️': [
        '女生手比叉',
        ':woman_gesturing_no:',
        ':gesturing_no:',
        ':woman:',
        'NG',
        '不行',
        '叉',
        '禁止'
    ],
    '🙅{{skin_tone}}': [
        '不行',
        ':person_gesturing_no:',
        ':gesturing_no:',
        ':person:',
        'NG',
        '不正確',
        '人物',
        '禁止',
        '答錯',
        '錯誤'
    ],
    '🙎{{skin_tone}}‍♂️': [
        '男生噘嘴',
        ':man_pouting:',
        ':pouting:',
        ':man:',
        '噘嘴',
        '生氣'
    ],
    '🙎{{skin_tone}}‍♀️': [
        '女生噘嘴',
        ':woman_pouting:',
        ':pouting:',
        ':woman:',
        '噘嘴',
        '生氣'
    ],
    '🙎{{skin_tone}}': [
        '生氣的人',
        ':person_pouting:',
        ':pouting:',
        ':person:',
        '不爽',
        '不高興',
        '人物',
        '噘嘴',
        '噘嘴的女人',
        '生氣',
        '皺眉',
        '表情'
    ],
    '🙍{{skin_tone}}‍♂️': [
        '男生皺眉',
        ':man_frowining:',
        ':frowining:',
        ':man:',
        '不爽',
        '男',
        '皺眉',
        '表情'
    ],
    '🙍{{skin_tone}}‍♀️': [
        '女生皺眉',
        ':woman_frowining:',
        ':frowining:',
        ':woman:',
        '女',
        '皺眉',
        '表情'
    ],
    '🙍{{skin_tone}}': [
        '皺眉',
        ':person_frowining:',
        ':frowining:',
        ':person:',
        '不爽',
        '不高興',
        '人物',
        '眉頭深鎖',
        '表情'
    ],
    '🧟‍♂️': [
        '男殭屍',
        ':man_zombie:',
        ':zombie:',
        ':man:'
    ],
    '🧟‍♀️': [
        '女殭屍',
        ':woman_zombie:',
        ':zombie:',
        ':woman:'
    ],
    '🧟': [
        '殭屍',
        ':person_zombie:',
        ':zombie:',
        ':person:',
        '嚇人',
        '萬聖節',
        '行屍走肉'
    ],
    '🚶{{skin_tone}}‍♂️': [
        '男行人',
        ':man_walking:',
        ':walking:',
        ':man:',
        '走路',
        '路人'
    ],
    '🚶{{skin_tone}}‍♀️': [
        '女行人',
        ':woman_walking:',
        ':walking:',
        ':woman:',
        '漫步',
        '走路',
        '路人',
        '閒逛'
    ],
    '🚶{{skin_tone}}': [
        '行人',
        ':person_walking:',
        ':walking:',
        ':person:',
        '人物',
        '大搖大擺',
        '步伐',
        '男子走路',
        '走路',
        '路人',
        '踏步'
    ],
    '🚶{{skin_tone}}‍♂️‍➡️': [
        '男行人：面右',
        ':man_walking_facing_right:',
        ':walking:',
        ':man:',
        '男行人',
        '走路',
        '路人',
        '面右'
    ],
    '🚶{{skin_tone}}‍♀️‍➡️': [
        '女行人：面右',
        ':woman_walking_facing_right:',
        ':walking:',
        ':woman',
        '女行人',
        '漫步',
        '走路',
        '路人',
        '閒逛',
        '面右'
    ],
    '🚶{{skin_tone}}‍➡️': [
        '行人：面右',
        ':person_walking_facing_right:',
        ':walking:',
        ':person:',
        '人物',
        '大搖大擺',
        '步伐',
        '男子走路',
        '行人',
        '走路',
        '路人',
        '踏步',
        '面右'
    ],
    '🧍{{skin_tone}}‍♂️': [
        '站著的男子',
        ':man_standing:',
        ':standing:',
        ':man:',
        '男',
        '站立'
    ],
    '🧍{{skin_tone}}‍♀️': [
        '站著的女子',
        ':woman_standing:',
        ':standing:',
        ':woman:',
        '女',
        '站立'
    ],
    '🧍{{skin_tone}}': [
        '站著的人',
        ':person_standing:',
        ':standing:',
        ':person:',
        '人',
        '站立',
        '站著'
    ],
    '🧎{{skin_tone}}‍♂️': [
        '跪著的男子',
        ':man_kneeling:',
        ':kneeling:',
        ':man:',
        '男',
        '跪'
    ],
    '🧎{{skin_tone}}‍♀️': [
        '跪著的女子',
        ':woman_kneeling:',
        ':kneeling:',
        ':woman:',
        '女',
        '跪'
    ],
    '🧎{{skin_tone}}': [
        '跪著的人',
        ':person_kneeling:',
        ':kneeling:',
        ':person:',
        '人',
        '跪',
        '跪下'
    ],
    '🧎{{skin_tone}}‍♂️‍➡️': [
        '跪著的男子：面右',
        ':man_kneeling_facing_right:',
        ':kneeling:',
        ':man:',
        '男',
        '跪',
        '跪著的男子',
        '面右'
    ],
    '🧎{{skin_tone}}‍♀️‍➡️': [
        '跪著的女子：面右',
        ':woman_kneeling_facing_right:',
        ':kneeling:',
        ':woman:',
        '女',
        '跪',
        '跪著的女子',
        '面右'
    ],
    '🧎{{skin_tone}}‍➡️': [
        '跪著的人：面右',
        ':person_kneeling_facing_right:',
        ':kneeling:',
        ':person:',
        '人',
        '跪',
        '跪下',
        '跪著的人',
        '面右'
    ],
    '👨{{skin_tone}}‍🦯': [
        '拿導盲手杖的男子',
        ':man_with_white_cane:',
        ':white_cane:',
        ':man:',
        '人',
        '男',
        '男子',
        '盲人',
        '行動不便'
    ],
    '👩{{skin_tone}}‍🦯': [
        '拿導盲手杖的女子',
        ':woman_with_white_cane:',
        ':white_cane:',
        ':woman:',
        '人',
        '女',
        '女子',
        '盲人',
        '行動不便'
    ],
    '🧑{{skin_tone}}‍🦯': [
        '拿導盲手杖的人',
        ':person_with_white_cane:',
        ':white_cane:',
        ':person:',
        '盲人',
        '行動不便'
    ],
    '👨{{skin_tone}}‍🦯‍➡️': [
        '拿導盲手杖的男子：面右',
        ':man_with_white_cane_facing_right:',
        ':white_cane:',
        ':man:',
        '人',
        '拿導盲手杖的男子',
        '男',
        '男子',
        '盲人',
        '行動不便',
        '面右'
    ],
    '👩{{skin_tone}}‍🦯‍➡️': [
        '拿導盲手杖的女子：面右',
        ':woman_with_white_cane_facing_right:',
        ':white_cane:',
        ':woman:',
        '人',
        '女',
        '女子',
        '拿導盲手杖的女子',
        '盲人',
        '行動不便',
        '面右'
    ],
    '🧑{{skin_tone}}‍🦯‍➡️': [
        '拿導盲手杖的人：面右',
        ':person_with_white_cane_facing_right:',
        ':white_cane:',
        ':person:',
        '拿導盲手杖的人',
        '盲人',
        '行動不便',
        '面右'
    ],
    '👨{{skin_tone}}‍🦼': [
        '坐電動輪椅的男子',
        ':man_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':man:',
        '人',
        '男',
        '男子',
        '行動不便',
        '輪椅',
        '電動輪椅'
    ],
    '👩{{skin_tone}}‍🦼': [
        '坐電動輪椅的女子',
        ':woman_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':woman:',
        '人',
        '女',
        '女子',
        '行動不便',
        '輪椅',
        '電動輪椅'
    ],
    '🧑{{skin_tone}}‍🦼': [
        '坐電動輪椅的人',
        ':person_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':person:',
        '行動不便',
        '輪椅'
    ],
    '👨{{skin_tone}}‍🦼‍➡️': [
        '坐電動輪椅的男子：面右',
        ':man_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':man:',
        '人',
        '坐電動輪椅的男子',
        '男',
        '男子',
        '行動不便',
        '輪椅',
        '電動輪椅',
        '面右'
    ],
    '👩{{skin_tone}}‍🦼‍➡️': [
        '坐電動輪椅的女子：面右',
        ':woman_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':woman:',
        '人',
        '坐電動輪椅的女子',
        '女',
        '女子',
        '行動不便',
        '輪椅',
        '電動輪椅',
        '面右'
    ],
    '🧑{{skin_tone}}‍🦼‍➡️': [
        '坐電動輪椅的人：面右',
        ':person_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':person:',
        '坐電動輪椅的人',
        '行動不便',
        '輪椅',
        '面右'
    ],
    '👨{{skin_tone}}‍🦽': [
        '坐輪椅的男子',
        ':man_manual_wheelchair:',
        ':manual_wheelchair:',
        ':man:',
        '人',
        '男',
        '男子',
        '行動不便',
        '輪椅'
    ],
    '👩{{skin_tone}}‍🦽': [
        '坐輪椅的女子',
        ':woman_manual_wheelchair:',
        ':manual_wheelchair:',
        ':woman:',
        '人',
        '女',
        '女子',
        '行動不便',
        '輪椅'
    ],
    '🧑{{skin_tone}}‍🦽': [
        '坐輪椅的人',
        ':person_manual_wheelchair:',
        ':manual_wheelchair:',
        ':person:',
        '行動不便',
        '輪椅'
    ],
    '👨{{skin_tone}}‍🦽‍➡️': [
        '坐輪椅的男子：面右',
        ':man_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':man:',
        '人',
        '坐輪椅的男子',
        '男',
        '男子',
        '行動不便',
        '輪椅',
        '面右'
    ],
    '👩{{skin_tone}}‍🦽‍➡️': [
        '坐輪椅的女子：面右',
        ':woman_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':woman:',
        '人',
        '坐輪椅的女子',
        '女',
        '女子',
        '行動不便',
        '輪椅',
        '面右'
    ],
    '🧑{{skin_tone}}‍🦽‍➡️': [
        '坐輪椅的人：面右',
        ':person_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':person:',
        '坐輪椅的人',
        '行動不便',
        '輪椅',
        '面右'
    ],
    '👯{{skin_tone}}‍♂️': [
        '雙人兔男郎',
        ':men_with_bunny_hears:',
        ':bunny_ears:',
        ':man:',
        '兔耳',
        '戴兔耳朵',
        '跳舞'
    ],
    '👯{{skin_tone}}‍♀️': [
        '雙人兔女郎',
        ':women_with_bunny_hears:',
        ':bunny_ears:',
        ':woman:',
        '兔耳',
        '跳舞'
    ],
    '👯{{skin_tone}}': [
        '兔女郎',
        ':people_with_bunny_hears:',
        ':bunny_ears:',
        ':person:',
        '兔耳',
        '死黨',
        '走趴',
        '跳舞',
        '閨蜜',
        '雙胞胎',
        '高衩'
    ],
    '🕴{{skin_tone}}': [
        '穿西裝的人',
        ':person_in_suit_levitating:',
        'Hovering Man',
        'Rude Boy',
        'Walt Jabsco',
        'Man in Business Suit Levitating',
        ':person:',
        '穿著正式',
        '西裝'
    ],
    '🧖{{skin_tone}}‍♂️': [
        '做蒸氣浴的男子',
        ':man_in_steamy_room:',
        ':steamy_room:',
        'Man in Sauna',
        ':man:'
    ],
    '🧖{{skin_tone}}‍♀️': [
        '做蒸氣浴的女子',
        ':woman_in_steamy_room:',
        ':steamy_room:',
        'Woman in Sauna',
        ':woman:'
    ],
    '🧖{{skin_tone}}': [
        '做蒸氣浴的人',
        ':person_in_steamy_room:',
        ':steamy_room:',
        'Person in Sauna',
        ':person:',
        '土耳其浴',
        '桑拿',
        '蒸汽浴'
    ],
    '👫{{skin_tone}}': [
        '一男一女',
        ':woman_and_man_holding_hands:',
        ':holding_hands:',
        'Heterosexual Couple',
        'Straight Couple',
        'Man and Woman Holding Hands',
        ':woman:',
        '一男一女手拉手',
        '手拉手',
        '相戀',
        '約會',
        '調情'
    ],
    '👬{{skin_tone}}': [
        '兩個男人',
        ':holding_hands:',
        ':men_holding_hands:',
        'Gay Couple',
        'Two Men Holding Hands',
        ':man:',
        'LGBT',
        '兩個男人手拉手',
        '手拉手',
        '雙胞胎'
    ],
    '👭{{skin_tone}}': [
        '兩個女人',
        ':holding_hands:',
        ':women_holding_hands:',
        'Lesbian Couple',
        'Two Women Holding Hands',
        ':woman:',
        'LGBT',
        '兩個女人手拉手',
        '女兒',
        '女朋友',
        '好朋友',
        '姐妹',
        '姐妹淘',
        '手拉手'
    ],
    '🧑{{skin_tone}}‍🤝‍🧑{{skin_tone}}': [
        '握手的人',
        ':holding_hands:',
        ':people_holding_hands:',
        'Two People Holding Hands',
        'Gender Inclusive Couple',
        'Gender Neutral Couple',
        'Gender Nonconforming Couple',
        ':person:',
        '人',
        '情侶',
        '握手',
        '牽手',
        '牽手的人',
        '牽牽'
    ],
    '🧑‍🧑‍🧒': [
        '家庭：兩大一小',
        ':family_adult_adult_child:',
        'Family: Person, Person, Child'
    ],
    '👨‍👩‍👦': [
        '家庭：男人 女人 男孩',
        ':family_with_mother_father_and_son:',
        'Family: Man, Woman, Boy',
        '女人',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👨‍👩‍👧': [
        '家庭：男人 女人 女孩',
        ':family_with_mother_father_and_daughter:',
        'Family: Man, Woman, Girl',
        '女人',
        '女孩',
        '家庭',
        '男人',
        '親子'
    ],
    '👨‍👨‍👦': [
        '家庭：男人 男人 男孩',
        ':family_with_two_fathers_and_son:',
        'Family: Man, Man, Boy',
        ':man:',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👨‍👨‍👧': [
        '家庭：男人 男人 女孩',
        ':family_with_two_fathers_and_daughter:',
        'Family: Man, Man, Girl',
        ':man:',
        '女孩',
        '家庭',
        '男人',
        '親子'
    ],
    '👩‍👩‍👦': [
        '家庭：女人 女人 男孩',
        ':family_with_two_mothers_and_son:',
        'Family: Woman, Woman, Boy',
        ':woman:',
        '女人',
        '家庭',
        '男孩',
        '親子'
    ],
    '👩‍👩‍👧': [
        '家庭：女人 女人 女孩',
        ':family_with_two_mothers_and_daughter:',
        'Family: Woman, Woman, Girl',
        ':woman:',
        '女人',
        '女孩',
        '家庭',
        '親子'
    ],
    '🧑‍🧑‍🧒‍🧒': [
        '家庭：兩大兩小',
        ':family_adult_adult_child_child:',
        'Family: Person, Person, Child, Child'
    ],
    '👨‍👩‍👧‍👦': [
        '家庭：男人 女人 女孩 男孩',
        ':family_with_mother_father_son_and_daughter:',
        'Family: Man, Woman, Girl, Boy',
        '女人',
        '女孩',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👨‍👩‍👦‍👦': [
        '家庭：男人 女人 男孩 男孩',
        ':family_with_mother_father_and_two_sons:',
        'Family: Man, Woman, Boy, Boy',
        '女人',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👨‍👩‍👧‍👧': [
        '家庭：男人 女人 女孩 女孩',
        ':family_with_mother_father_and_two_daughters:',
        'Family: Man, Woman, Girl, Girl',
        '女人',
        '女孩',
        '家庭',
        '男人',
        '親子'
    ],
    '👨‍👨‍👧‍👦': [
        '家庭：男人 男人 女孩 男孩',
        ':family_with_two_fathers_son_and_daughter:',
        'Family: Man, Man, Girl, Boy',
        ':man:',
        '女孩',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👨‍👨‍👦‍👦': [
        '家庭：男人 男人 男孩 男孩',
        ':family_with_two_fathers_and_two_sons:',
        'Family: Man, Man, Boy, Boy',
        ':man:',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👨‍👨‍👧‍👧': [
        '家庭：男人 男人 女孩 女孩',
        ':family_with_two_fathers_and_two_daughters:',
        'Family: Man, Man, Girl, Girl',
        ':man:',
        '女孩',
        '家庭',
        '男人',
        '親子'
    ],
    '👩‍👩‍👧‍👦': [
        '家庭：女人 女人 女孩 男孩',
        ':family_with_two_mothers_son_and_daughter:',
        'Family: Woman, Woman, Girl, Boy',
        ':woman:',
        '女人',
        '女孩',
        '家庭',
        '男孩',
        '親子'
    ],
    '👩‍👩‍👦‍👦': [
        '家庭：女人 女人 男孩 男孩',
        ':family_with_two_mothers_and_two_sons:',
        'Family: Woman, Woman, Boy, Boy',
        ':woman:',
        '女人',
        '家庭',
        '男孩',
        '親子'
    ],
    '👩‍👩‍👧‍👧': [
        '家庭：女人 女人 女孩 女孩',
        ':family_with_two_mothers_and_two_daughters:',
        'Family: Woman, Woman, Girl, Girl',
        ':woman:',
        '女人',
        '女孩',
        '家庭',
        '親子'
    ],
    '🧑‍🧒': [
        '家庭：一大一小',
        ':family_adult_child:',
        'Family: Person, Child'
    ],
    '👨‍👦': [
        '家庭：男人 男孩',
        ':family_with_father_and_son:',
        'Family: Man, Boy',
        ':man:',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👨‍👧': [
        '家庭：男人 女孩',
        ':family_with_father_and_daughter:',
        'Family: Man, Girl',
        ':man:',
        '女孩',
        '家庭',
        '男人',
        '親子'
    ],
    '👩‍👧': [
        '家庭：女人 女孩',
        ':family_with_mother_and_daughter:',
        'Family: Woman, Girl',
        ':woman:',
        '女人',
        '女孩',
        '家庭',
        '親子'
    ],
    '👨‍👧‍👧': [
        '家庭：男人 女孩 女孩',
        ':family_with_father_and_two_daughters:',
        'Family: Man, Girl, Girl',
        ':man:',
        '女孩',
        '家庭',
        '男人',
        '親子'
    ],
    '🧑‍🧒‍🧒': [
        '家庭：一大兩小',
        ':family_adult_child_child:',
        'Family: Person, Child, Child'
    ],
    '👨‍👦‍👦': [
        '家庭：男人 男孩 男孩',
        ':family_with_father_and_two_sons:',
        'Family: Man, Boy, Boy',
        ':man:',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👨‍👧‍👦': [
        '家庭：男人 女孩 男孩',
        ':family_with_father_son_and_daughter:',
        'Family: Man, Girl, Boy',
        ':man:',
        '女孩',
        '家庭',
        '男人',
        '男孩',
        '親子'
    ],
    '👩‍👦': [
        '家庭：女人 男孩',
        ':family_with_mother_and_son:',
        'Family: Woman, Boy',
        ':woman:',
        '女人',
        '家庭',
        '男孩',
        '親子'
    ],
    '👩‍👦‍👦': [
        '家庭：女人 男孩 男孩',
        ':family_with_mother_and_two_sons:',
        'Family: Woman, Boy, Boy',
        ':woman:',
        '女人',
        '家庭',
        '男孩',
        '親子'
    ],
    '👩‍👧‍👦': [
        '家庭：女人 女孩 男孩',
        ':family_with_mother_son_and_daughter:',
        'Family: Woman, Girl, Boy',
        ':woman:',
        '女人',
        '女孩',
        '家庭',
        '男孩',
        '親子'
    ],
    '👩‍👧‍👧': [
        '家庭：女人 女孩 女孩',
        ':family_with_mother_and_two_daughters:',
        'Family: Woman, Girl, Girl',
        ':woman:',
        '女人',
        '女孩',
        '家庭',
        '親子'
    ],
    '👪': [
        '家庭',
        ':family:',
        'Families',
        'child',
        '親子'
    ],
    '💑{{skin_tone}}': [
        '相愛',
        ':couple_with_heart:',
        'Couple In Love',
        'Loving Couple',
        'Gender Neutral Couple',
        ':person:',
        '一對',
        '男女'
    ],
    '👩{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        '相愛：女人 男人',
        ':man_and_woman_with_heart:',
        'Couple In Love',
        'Loving Couple',
        'Couple With Heart',
        '一對',
        '女人',
        '男人',
        '男女',
        '相愛'
    ],
    '👨{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        '相愛：男人 男人',
        ':two_men_with_heart:',
        'Couple with Heart: Man, Man',
        ':man:',
        '一對',
        '男人',
        '男女',
        '相愛'
    ],
    '👩{{skin_tone}}‍❤️‍👩{{skin_tone}}': [
        '相愛：女人 女人',
        ':two_women_with_heart:',
        'Couple with Heart: Woman, Woman',
        ':woman:',
        '一對',
        '女人',
        '男女',
        '相愛'
    ],
    '💏{{skin_tone}}': [
        '親',
        ':couple_kissing:',
        'Kiss',
        'Gender Neutral Couple Kissing',
        ':person:',
        '女朋友',
        '寶貝',
        '愛情',
        '接吻',
        '男朋友',
        '約會'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        '親：女人 男人',
        ':man_and_woman_kissing:',
        '女人',
        '女朋友',
        '寶貝',
        '愛情',
        '接吻',
        '男人',
        '男朋友',
        '約會',
        '親'
    ],
    '👨{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        '親：男人 男人',
        ':two_men_kissing:',
        'Man and Man Kissing',
        ':man:',
        '女朋友',
        '寶貝',
        '愛情',
        '接吻',
        '男人',
        '男朋友',
        '約會',
        '親'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👩{{skin_tone}}': [
        '親：女人 女人',
        ':two_women_kissing:',
        'Woman and Woman Kissing',
        ':woman:',
        '女人',
        '女朋友',
        '寶貝',
        '愛情',
        '接吻',
        '男朋友',
        '約會',
        '親'
    ],
    '💆{{skin_tone}}‍♂️': [
        '男生按摩',
        ':man_getting_head_massage:',
        ':getting_head_massage:',
        ':man:',
        '按摩',
        '放鬆',
        '沙龍',
        '男',
        '頭痛',
        '馬殺雞'
    ],
    '💆{{skin_tone}}‍♀️': [
        '女生按摩',
        ':woman_getting_head_massage:',
        ':getting_head_massage:',
        ':woman:',
        '女',
        '按摩',
        '馬殺雞'
    ],
    '💆{{skin_tone}}': [
        '按摩',
        ':person_getting_head_massage:',
        ':getting_head_massage:',
        ':person:',
        '人物',
        '做臉',
        '放鬆',
        '沙龍',
        '療程',
        '舒爽',
        '護膚',
        '頭痛',
        '馬殺雞'
    ],
    '💇{{skin_tone}}‍♂️': [
        '男生理髮',
        ':man_getting_haircut:',
        ':getting_haircut:',
        ':man:',
        '剪頭髮',
        '理髮',
        '男'
    ],
    '💇{{skin_tone}}‍♀️': [
        '女生理髮',
        ':woman_getting_haircut:',
        ':getting_haircut:',
        ':woman:',
        '剪頭髮',
        '女',
        '理髮'
    ],
    '💇{{skin_tone}}': [
        '理髮',
        ':person_getting_haircut:',
        ':getting_haircut:',
        ':person:',
        '人物',
        '剪頭髮',
        '沙龍',
        '美容',
        '美髮師',
        '設計師',
        '造型',
        '髮型',
        '髮廊'
    ],
    '🛌{{skin_tone}}': [
        '睡覺',
        'tired',
        ':sleeping_accommodation:',
        'Person in Bed',
        'Person Sleeping',
        '夜裡',
        '打瞌睡',
        '旅館',
        '晚安',
        '睡眠時',
        '要睡著了'
    ],
    '🛀{{skin_tone}}': [
        '盆浴',
        'Bathing',
        ':bath:',
        ':person_taking_bath:',
        'Hot Bath',
        'Person Taking a Bath',
        'Bath',
        'Shower',
        'Soap',
        'Tidy',
        'Clean',
        'Scrub',
        '洗澡'
    ],
    '🧌': [
        '巨人',
        ':troll:',
        '山怪',
        '幻想',
        '怪物',
        '怪獸',
        '戳',
        '童話',
        '網路白目'
    ],
    '👺': [
        '天狗',
        ':goblin:',
        'Long Nose Face',
        'Red Mask',
        'Tengu',
        'Japanese Goblin',
        '妖怪',
        '小妖怪',
        '怪物',
        '面具'
    ]
};
/*animals*/
emojis_language[lang][4] = {
    '😺': [
        '哈哈',
        ':happy_cat:',
        ':smiling_cat:',
        '::):',
        'Happy Cat',
        'Smiling Cat',
        'Happy Cat Face',
        'Smiling Cat Face with Open Mouth',
        '呵呵',
        '笑口大開',
        '笑口常開',
        '笑臉'
    ],
    '😸': [
        '微笑的貓臉',
        ':grinning_cat:',
        '::D:',
        'Grinning Cat',
        'Happy Cat',
        'Grinning Cat Face',
        '笑臉'
    ],
    '😹': [
        '感動的貓臉',
        ':laughing_cat:',
        '::):',
        'Happy Tears Cat',
        'Laughing Cat',
        '又哭又笑',
        '喜極而泣',
        '臉'
    ],
    '😻': [
        '花痴的貓臉',
        ':heart_eyes_cat:',
        ':*.*:',
        'Heart Eyes Cat',
        'Loving Cat',
        'Smiling Cat Face with Heart-Shaped Eyes',
        '心眼的貓臉',
        '心花怒放',
        '臉'
    ],
    '😼': [
        '微笑貓臉',
        ':cat_with_wry_smile:',
        'Smirking Cat',
        'Smirking Cat Face',
        'Cat Face with Wry Smile',
        '冷嘲',
        '動物',
        '嘲笑的貓臉',
        '嘲諷',
        '笑',
        '臉',
        '貓'
    ],
    '😽': [
        '親親的貓臉',
        ':kissing_cat:',
        '::*:',
        'Kissing Cat Face',
        'Kissing Cat Face with Closed Eyes',
        '動物',
        '臉',
        '親親',
        '閉眼親親的貓臉'
    ],
    '🙀': [
        '累的貓臉',
        ':weary_cat:',
        '::O:',
        'Scared Cat',
        'Screaming Cat',
        'Cat Face Screaming in Fear',
        'Weary Cat Face',
        '意外',
        '疲勞',
        '疲憊',
        '累'
    ],
    '😿': [
        '哭的貓臉',
        ':crying_cat:',
        '::(:',
        'Sad Cat',
        'Crying Cat Face',
        '動物',
        '哭',
        '哭臉',
        '淚',
        '臉'
    ],
    '😾': [
        '生氣的貓臉',
        ':pouting_cat:',
        'Grumpy Cat',
        'Pouting Cat Face',
        '噘嘴的貓臉',
        '怒',
        '生氣',
        '發火',
        '發飆'
    ],
    '🙈': [
        '非禮勿視',
        'Monkey',
        ':see-no-evil_mokey:',
        ':see_no_evil_mokey:',
        ':monkey:',
        'Mizaru',
        'Monkey Covering Eyes',
        '不看',
        '動物',
        '我的天',
        '遮眼'
    ],
    '🙉': [
        '非禮勿聽',
        'Monkey',
        ':hear-no-evil_monkey:',
        ':hear_no_evil_monkey:',
        ':monkey:',
        'Kikazaru',
        'Monkey Covering Ears',
        '不聽',
        '不許聽',
        '秘密',
        '遮耳'
    ],
    '🙊': [
        '非禮勿言',
        'Monkey',
        ':speak-no-evil_monkey:',
        ':speak_no_evil_monkey:',
        ':monkey:',
        'Iwazaru',
        'Monkey Covering Mouth',
        'No Speaking',
        '動物',
        '摀嘴',
        '禁言'
    ],
    '🐵': [
        '猴子頭',
        ':monkey_face:',
        'Monkey',
        'Monkey Head',
        '動物',
        '猴'
    ],
    '🐒': [
        '猴子',
        ':monkey:',
        'Cheeky Monkey',
        '動物',
        '猴',
        '香蕉'
    ],
    '🦍': [
        '大猩猩',
        ':gorilla:',
        '動物',
        '猩猩'
    ],
    '🐶': [
        '狗頭',
        ':dog_face:',
        'Dog',
        'Puppy',
        '寵物',
        '小狗',
        '狗',
        '狗臉'
    ],
    '🐕': [
        '狗',
        ':dog:',
        'Doggo',
        'Akita Inu',
        '動物'
    ],
    '🦮': [
        '導盲犬',
        ':seeing_eye_dog:',
        'Guide Dog',
        '導盲',
        '視障',
        '行動不便'
    ],
    '🐕‍🦺': [
        '服務犬',
        ':service_dog:',
        '服務',
        '狗',
        '行動不便',
        '輔助'
    ],
    '🐩': [
        '貴賓犬',
        ':poodle:',
        'Dog',
        'Miniature Poodle',
        'Standard Poodle',
        'Toy Poodle',
        '捲毛狗',
        '貴賓狗'
    ],
    '🐺': [
        '狼',
        ':wolf:',
        'Wolf Face',
        ':gray:',
        ':grey:',
        '動物',
        '狼面'
    ],
    '🦊': [
        '狐狸',
        ':fox:',
        'Fox Face',
        ':orange:',
        '動物'
    ],
    '🦝': [
        '浣熊',
        ':raccoon:',
        '好奇',
        '淘氣',
        '狡猾'
    ],
    '🐱': [
        '貓頭',
        ':cat_face:',
        ':3',
        'Kitten',
        'Kitty',
        '動物',
        '貓'
    ],
    '🐈': [
        '貓',
        ':cat:',
        'Domestic Cat',
        'Feline',
        'Housecat',
        '小貓'
    ],
    '🐈‍⬛': [
        '黑貓',
        ':black_cat:',
        ':black:',
        '不幸',
        '動物',
        '喵',
        '萬聖節',
        '貓',
        '貓咪',
        '黑',
        '黑色'
    ],
    '🦁': [
        '獅子',
        ':lion:',
        'Lion Face',
        '獅',
        '獅子座'
    ],
    '🐯': [
        '老虎頭',
        ':tiger_face:',
        'Cute Tiger',
        '巧虎',
        '虎',
        '虎面'
    ],
    '🐅': [
        '老虎',
        ':tiger:',
        'Bengal Tiger',
        '動物',
        '掠食動物',
        '虎'
    ],
    '🐆': [
        '花豹',
        ':leopard:',
        'African Leopard',
        'Jaguar',
        '豹',
        '豹子'
    ],
    '🐴': [
        '馬頭',
        ':horse_face:',
        'Horse Head',
        '動物',
        '盛裝馬術',
        '馬',
        '馬術'
    ],
    '🐎': [
        '馬',
        ':horse:',
        'Galloping Horse',
        'Racehorse',
        '動物',
        '賽馬',
        '馬術'
    ],
    '🦄': [
        '獨角獸',
        ':unicorn:',
        'Unicorn Face'
    ],
    '🦓': [
        '斑馬',
        ':zebra:',
        'Zebra Face',
        ':white:',
        ':black:',
        '動物',
        '條紋'
    ],
    '🦌': [
        '鹿',
        ':deer:',
        'Buck',
        'Reindeer',
        'Stag',
        '動物'
    ],
    '🐮': [
        '牛頭',
        ':cow_face:',
        'Cow',
        'Happy Cow',
        '牛'
    ],
    '🐂': [
        '公牛',
        ':ox:',
        'Bull',
        'Bullock',
        'Oxen',
        'Steer',
        '動物',
        '牛',
        '金牛座'
    ],
    '🐃': [
        '水牛',
        ':water_buffalo:',
        'Buffalo',
        'Domestic Water Buffalo',
        '動物',
        '牛'
    ],
    '🐄': [
        '乳牛',
        ':cow:',
        'Dairy Cow',
        '動物',
        '牛'
    ],
    '🐷': [
        '豬頭',
        ':pig_fase:',
        'Pig',
        'Pig Head',
        ':pink:',
        '豬'
    ],
    '🐖': [
        '豬',
        ':pig:',
        'Hog',
        'Sow',
        ':pink:',
        '動物',
        '培根',
        '豬肉'
    ],
    '🐗': [
        '野豬',
        ':boar:',
        'Warthog',
        'Wild Boar',
        'Wild Pig',
        '動物',
        '豬'
    ],
    '🐽': [
        '豬鼻子',
        ':pig_nose:'
    ],
    '🐏': [
        '公羊',
        ':ram:',
        'Sheep',
        '動物',
        '白羊座',
        '羊'
    ],
    '🐑': [
        '綿羊',
        ':ewe:',
        'Lamb',
        'Sheep',
        '動物',
        '毛茸茸',
        '羊',
        '羊毛'
    ],
    '🐐': [
        '山羊',
        ':goat:',
        '動物',
        '摩羯座',
        '羊'
    ],
    '🐪': [
        '單峰駱駝',
        ':camel:',
        'Arabian Camel',
        'Dromedary Camel',
        'One-Bump Camel',
        '動物',
        '駱駝'
    ],
    '🐫': [
        '雙峰駱駝',
        ':two-hump_camel:',
        ':two_hump_camel:',
        'Asian Camel',
        'Bactrian Camel',
        '動物',
        '雙蜂駱駝',
        '駱駝'
    ],
    '🦙': [
        '羊駝',
        ':llama:',
        'Alpaca',
        '動物',
        '小羊駝',
        '毛',
        '羊毛',
        '羊駝毛',
        '美野生羊駝'
    ],
    '🦒': [
        '長頸鹿',
        ':giraffe:',
        'Giraffe Face'
    ],
    '🐘': [
        '大象',
        ':elephant:',
        '象'
    ],
    '🦏': [
        '犀牛',
        ':rhinoceros:',
        'Rhino',
        '動物'
    ],
    '🦛': [
        '河馬',
        ':hippopotamus:',
        'Hippo',
        '動物'
    ],
    '🐭': [
        '老鼠頭',
        ':mouse_face:',
        'Mouse',
        '動物',
        '耗子',
        '鼠'
    ],
    '🐁': [
        '小老鼠',
        ':mouse:',
        'Dormouse',
        'Rodent',
        'Mice',
        '動物',
        '耗子',
        '鼠'
    ],
    '🐀': [
        '老鼠',
        ':rat:',
        'Rodent',
        '動物',
        '耗子',
        '鼠'
    ],
    '🐹': [
        '倉鼠',
        ':hamster:',
        'Hamster Face',
        '寵物鼠'
    ],
    '🐰': [
        '兔子頭',
        ':rabbit_face:',
        'Easter Bunny',
        '兔',
        '兔子臉',
        '動物'
    ],
    '🐇': [
        '兔子',
        'Bunny',
        ':rabbit:',
        'Bunny Rabbit',
        '兔',
        '動物'
    ],
    '🐿️': [
        '松鼠',
        ':chipmunk:',
        'Squirrel',
        '花栗鼠'
    ],
    '🦔': [
        '刺蝟',
        ':hedgehog:',
        '多刺'
    ],
    '🦇': [
        '蝙蝠',
        ':bat:',
        'Batman',
        ':black:',
        '吸血'
    ],
    '🐻': [
        '熊',
        ':bear:',
        'Bear Face',
        'Teddy Bear',
        ':brown:',
        '動物',
        '熊面'
    ],
    '🐨': [
        '無尾熊',
        ':koala:',
        'Koala Face'
    ],
    '🐼': [
        '熊貓',
        ':panda:',
        'Panda Face',
        '貓熊'
    ],
    '🦘': [
        '袋鼠',
        ':kangaroo:',
        'Roo',
        '動物',
        '小袋鼠',
        '有袋動物',
        '有袋目',
        '澳洲',
        '跳'
    ],
    '🦡': [
        '獾',
        ':badger:',
        '動物',
        '糾纏',
        '蜜獾'
    ],
    '🦃': [
        '火雞',
        ':turkey:',
        'Thanksgiving Turkey',
        'Wild Turkey',
        '感恩節'
    ],
    '🐔': [
        '雞',
        ':chicken:',
        'Hen',
        '動物'
    ],
    '🐓': [
        '公雞',
        ':cock:',
        'Rooster',
        'Cockerel',
        '動物',
        '雞'
    ],
    '🐣': [
        '小雞破蛋',
        ':hatching_chick:',
        'Baby Chicken',
        'Chick Hatching',
        'Egg',
        ':yellow:',
        '孵化'
    ],
    '🥚': [
        '蛋',
        ':egg:',
        '雞蛋',
        '食物'
    ],
    '🐤': [
        '小雞的臉',
        ':baby_chick:',
        'Yellow Bird',
        ':yellow:',
        '小雞'
    ],
    '🐥': [
        '小雞',
        ':front_baby_chick:',
        'Baby Chick',
        'Standing Chick',
        ':yellow:',
        '正面小雞'
    ],
    '🐦': [
        '鳥',
        ':bird:',
        '動物',
        '鳥類學'
    ],
    '🐧': [
        '企鵝',
        ':penguin:',
        '南極'
    ],
    '🕊️': [
        '飛鳥',
        ':Dove:',
        'Dove of Peace',
        ':white:',
        '和平鴿',
        '鳥',
        '鴿子'
    ],
    '🦅': [
        '老鷹',
        ':Eagle:',
        'Bald Eagle',
        '動物',
        '鳥'
    ],
    '🦆': [
        '鴨子',
        ':Duck:',
        '鳥',
        '鴨'
    ],
    '🦢': [
        '天鵝',
        ':swan:',
        ':white:',
        '動物',
        '小天鵝',
        '醜小鴨',
        '鳥'
    ],
    '🦉': [
        '貓頭鷹',
        ':owl:',
        ':brown:',
        '動物',
        '智慧',
        '有智慧',
        '貓頭應',
        '鳥'
    ],
    '🦚': [
        '孔雀',
        ':peacock:',
        '動物',
        '孔雀開屏',
        '賣弄',
        '雌孔雀',
        '驕傲',
        '鳥'
    ],
    '🦜': [
        '鸚鵡',
        ':parrot:',
        '海盜',
        '說話',
        '講話',
        '鳥'
    ],
    '🐸': [
        '青蛙',
        ':frog:',
        'Toad',
        'Frog Face',
        ':green:',
        '蛙'
    ],
    '🐊': [
        '鱷魚',
        ':crocodile:',
        'Alligator',
        'Croc',
        ':green:',
        '動物',
        '鱷'
    ],
    '🐢': [
        '烏龜',
        ':turtle:',
        'Tortoise',
        ':green:',
        '龜'
    ],
    '🦎': [
        '蜥蜴',
        ':lizard:',
        'Gecko',
        ':green:',
        '爬行動物'
    ],
    '🐍': [
        '蛇',
        ':snake:',
        'Serpent',
        '蛇夫座',
        '青蛇'
    ],
    '🐲': [
        '龍頭',
        ':dragon_face:',
        'Dragon Head',
        '動物',
        '神話故事',
        '龍'
    ],
    '🐉': [
        '龍',
        ':dragon:',
        '中國龍',
        '動物',
        '權力遊戲'
    ],
    '🦕': [
        '蜥腳類恐龍',
        ':sauropod:',
        'Brachiosaurus',
        'Brontosaurus',
        'Dinosaur',
        '恐龍',
        '梁龍',
        '長頸巨龍',
        '雷龍'
    ],
    '🦖': [
        '暴龍',
        ':t-rex:',
        ':t_rex:',
        'Tyrannosaurus Rex',
        '恐龍',
        '雷克斯暴龍',
        '霸王龍'
    ],
    '🐳': [
        '鯨魚',
        ':spouting_whale:',
        'Cute Whale',
        '噴水',
        '鯨魚噴水'
    ],
    '🐋': [
        '藍鯨',
        ':whale:',
        '鯨'
    ],
    '🐬': [
        '海豚',
        ':dolphin:',
        '動物'
    ],
    '🫍': [
        '虎鯨',
        ':orca:',
        'marine',
        'ocean',
        'whale',
        '大洋',
        '大海',
        '海洋',
        '鯨',
        '鯨魚'
    ],
    '🐟': [
        '魚',
        ':fish:',
        'Freshwater Fish',
        '動物',
        '雙魚座'
    ],
    '🐠': [
        '熱帶魚',
        ':tropical_fish:',
        'Fish',
        'Yellow-Blue Fish',
        '魚'
    ],
    '🐡': [
        '河豚',
        ':blowfish:',
        'Fugu',
        'Pufferfish',
        '魚'
    ],
    '🦈': [
        '鯊魚',
        ':shark:',
        'Great White Shark',
        '動物',
        '魚'
    ],
    '🐙': [
        '章魚',
        ':octopus:',
        '八爪魚'
    ],
    '🐚': [
        '海螺',
        ':spiral_shell:',
        'Seashell',
        'Shell',
        '動物',
        '螺旋貝殼',
        '貝殼'
    ],
    '🐌': [
        '蝸牛',
        ':snail:',
        'Slug',
        'Garden Snail'
    ],
    '🦋': [
        '蝴蝶',
        ':butterfly:',
        '昆蟲',
        '美'
    ],
    '🐛': [
        '毛毛蟲',
        ':bug:',
        'Caterpillar',
        'Insect',
        '毛蟲'
    ],
    '🐜': [
        '螞蟻',
        ':ant:',
        'Bug',
        'Insect',
        '動物',
        '蟻'
    ],
    '🐝': [
        '蜜蜂',
        ':honeybee:',
        'Bee',
        'Bumblebee',
        ':yellow:',
        ':black:',
        '動物',
        '春天',
        '蜂'
    ],
    '🐞': [
        '瓢蟲',
        ':lady_beetle:',
        'Ladybird',
        'Ladybug',
        'Bug',
        '昆蟲'
    ],
    '🦗': [
        '蟋蟀',
        ':cricket:',
        'Grasshopper',
        '直翅目',
        '蚱蜢',
        '蟲子'
    ],
    '🕷️': [
        '蜘蛛',
        ':spider:'
    ],
    '🦂': [
        '蠍子',
        ':scorpion:',
        '天蠍座',
        '蠍'
    ],
    '🦟': [
        '蚊子',
        ':mosquito:',
        ':black:',
        '疾病',
        '病毒',
        '瘧疾',
        '發燒',
        '蟲',
        '蟲咬',
        '蟲子'
    ],
    '🦀': [
        '螃蟹',
        ':crab:',
        ':red:',
        '巨蟹座',
        '紅蟳',
        '蟹'
    ],
    '🦞': [
        '龍蝦',
        ':lobster:',
        '海鮮',
        '海鮮濃湯',
        '濃湯',
        '爪',
        '紅龍蝦',
        '鉗'
    ],
    '🦐': [
        '蝦子',
        ':shrimp:',
        'Prawn',
        '甲殼',
        '蝦',
        '食物'
    ],
    '🦑': [
        '魷魚',
        ':squid:',
        '軟體動物',
        '食物'
    ],
    '🦧': [
        '猩猩',
        ':orangutan:',
        '人猿',
        '動物',
        '猴子'
    ],
    '🦥': [
        '樹懶',
        ':sloth:',
        '慢',
        '懶',
        '懶散'
    ],
    '🦦': [
        '水獺',
        ':otter:',
        '好玩',
        '釣魚'
    ],
    '🦨': [
        '臭鼬',
        ':skunk:',
        '臭'
    ],
    '🦬': [
        '野牛',
        ':bison:',
        '動物',
        '水牛',
        '牧群'
    ],
    '🦣': [
        '毛象',
        ':mammoth:',
        ':brown:',
        '動物',
        '巨大',
        '猛瑪象',
        '絕種',
        '象牙',
        '長毛象'
    ],
    '🦫': [
        '海狸',
        ':beaver:',
        '動物',
        '水壩',
        '牙'
    ],
    '🐻‍❄️': [
        '北極熊',
        ':polar_bear:',
        ':white:',
        '極地',
        '熊',
        '白色'
    ],
    '🦤': [
        '渡渡鳥',
        ':dodo:',
        '動物',
        '巨鳥',
        '模里西斯',
        '絕種',
        '鳥'
    ],
    '🦭': [
        '海豹',
        ':seal:',
        '動物',
        '海洋',
        '海獅'
    ],
    '🪲': [
        '甲蟲',
        ':beetle:',
        '動物',
        '昆蟲',
        '蟲',
        '金龜子'
    ],
    '🪳': [
        '蟑螂',
        ':cockroach:',
        '動物',
        '噁心',
        '小強',
        '昆蟲'
    ],
    '🪰': [
        '蒼蠅',
        ':fly:',
        '動物',
        '昆蟲',
        '腐爛',
        '舌蠅',
        '馬蠅'
    ],
    '🪱': [
        '蠕蟲',
        ':worm:',
        '動物',
        '寄生蟲',
        '環節動物',
        '蚯蚓',
        '蟲'
    ],
    '🦩': [
        '紅鶴',
        ':flamingo:',
        '熱帶',
        '鮮豔'
    ],
    '🪹': [
        '空巢',
        ':empty_nest:',
        'Birds',
        'usiter',
        '家',
        '樹枝',
        '築巢',
        '鳥巢'
    ],
    '🪺': [
        '有蛋的巢',
        ':nest_with_eggs:',
        'Birds',
        'usiter',
        '樹枝',
        '築巢',
        '蛋',
        '鳥',
        '鳥巢'
    ],
    '🫏': [
        '驢',
        ':donkey:',
        ':grey:',
        ':gray:',
        '傻子',
        '動物',
        '哺乳動物',
        '白癡',
        '笨蛋',
        '頑固',
        '騾',
        '驢子',
        '驢子，動物，騾子，驢子，固執，哺乳類'
    ],
    '🫎': [
        '麋鹿',
        ':moose:',
        'Moose Face',
        ':brown:',
        '動物',
        '哺乳動物',
        '駝鹿',
        '麋',
        '麋鹿，動物，角，駝鹿，麋，哺乳類'
    ],
    '🪿': [
        '鵝',
        ':goose:',
        ':white:',
        '傻瓜',
        '呆子',
        '家禽',
        '愚蠢',
        '糊塗',
        '飛禽',
        '鳥',
        '鵝，傻，鴨，雄鵝，鵝群，鴨群，家禽，鳥，動物',
        '鵝叫聲'
    ],
    '🪼': [
        '水母',
        ':jellyfish:',
        ':blue:',
        '好痛',
        '果凍',
        '果醬',
        '水母，海洋，觸鬚，蜉蝣生物，水族館，海，海洋，海洋生物，螫，動物',
        '海生',
        '灼痛感',
        '無脊椎動物',
        '蜇人',
        '針刺'
    ],
    '🐦‍⬛': [
        '黑鳥',
        ':black_bird:',
        ':raven:',
        'Raven',
        'Crow',
        'Rook',
        ':black:',
        '渡鴉',
        '烏鴉',
        '烏鴉，喙，渡鴉，黑色，鴉叫聲，呱呱，鳥，動物',
        '白嘴鴉',
        '鳥',
        '黑'
    ],
    '🐦‍🔥': [
        '鳳凰',
        'Fire',
        'Reborn',
        ':phoenix:',
        ':red:',
        '上升',
        '不死',
        '幻想',
        '榮耀',
        '浴火重生',
        '火鳥',
        '燃燒',
        '轉變',
        '重生'
    ]
};
/*symbols*/
emojis_language[lang][5] = {
    '💘': [
        '丘比特',
        ':heart_with_arrow:',
        'Cupid Arrow',
        'Lovestruck',
        ':pink:',
        '愛',
        '愛神的箭',
        '戀愛'
    ],
    '💝': [
        '愛的禮物',
        ':heart_with_ribbon:',
        'Chocolate Box',
        'Gift Box',
        'Gift Heart',
        ':red:',
        '情人節',
        '送你一顆心'
    ],
    '💖': [
        '開心',
        ':sparkling_heart:',
        'Sparkle Heart',
        'Sparkly Heart',
        'Stars Heart',
        ':pink:',
        '吻',
        '放閃',
        '晚安',
        '閃亮'
    ],
    '💗': [
        '心動',
        ':growing_heart:',
        'Multiple Heart',
        'Triple Heart',
        ':pink:',
        '心撲通跳',
        '我愛你',
        '緊張'
    ],
    '💓': [
        '心跳',
        ':beating_heart:',
        'Heart Alarm',
        'Heartbeat',
        'Wifi Heart',
        ':pink:',
        '心',
        '愛',
        '愛心跳動'
    ],
    '💞': [
        '心之舞',
        ':revolving_hearts:',
        'Two Hearts',
        ':pink:',
        '我愛你',
        '舞動的心',
        '週年紀念'
    ],
    '💕': [
        '心心相印',
        ':two_hearts:',
        'Small Hearts',
        'Two Pink Hearts',
        ':pink:',
        '我愛你',
        '相愛'
    ],
    '💟': [
        '心在框框裡',
        ':heart_decoration:',
        ':purple:',
        '心在框框裏',
        '心型',
        '我愛你',
        '紫心'
    ],
    '❣️': [
        '心嘆號',
        ':heart_exclamation:',
        'Heart Above Dot',
        'Red Heart As an Exclamation Mark',
        'Heavy Heart Exclamation Mark Ornament',
        ':red:',
        '心型驚嘆號'
    ],
    '💔': [
        '心碎',
        ':broken_heart:',
        'Breaking Heart',
        'Brokenhearted',
        'Heart Broken',
        ':red:',
        '破碎的心'
    ],
    '❤️‍🩹': [
        '療心',
        ':mending_heart:',
        'Bandaged Heart',
        'Healing Heart',
        'Unbroken Heart',
        ':red:',
        '健康',
        '恢復',
        '療傷'
    ],
    '❤️‍🔥': [
        '火熱的心',
        ':heart_on_fire:',
        ':red:',
        '奉獻',
        '心型',
        '愛',
        '慾望'
    ],
    '❤️': [
        '愛心',
        ':red_heart:',
        'Red Heart',
        'Heart',
        'Love Heart',
        ':red:',
        '心型'
    ],
    '🧡': [
        '橘心',
        ':orange_heart:',
        'I Love You',
        ':orange:',
        '心型',
        '橘色',
        '橘色心'
    ],
    '💛': [
        '黃心',
        ':yellow_heart:',
        '#1 BF Snapchat',
        'Gold Heart',
        'I Love You',
        ':yellow:',
        '心型',
        '愛',
        '我愛你'
    ],
    '💚': [
        '綠心',
        ':green_heart:',
        'Jealous Heart',
        'I Love You',
        ':green:',
        '心型',
        '我愛你'
    ],
    '💙': [
        '藍心',
        ':blue_heart:',
        'I Love You',
        ':blue:',
        '心型'
    ],
    '💜': [
        '紫心',
        ':purple_heart:',
        'I Love You',
        ':purple:',
        '心型',
        '愛',
        '我愛你'
    ],
    '🖤': [
        '黑心',
        ':black_heart:',
        'Dark Heart',
        'I Love You',
        ':black:',
        '心',
        '邪惡',
        '黑'
    ],
    '🤍': [
        '白心',
        ':white_heart:',
        'I Love You',
        ':white:',
        '心',
        '愛心',
        '白',
        '白色'
    ],
    '🤎': [
        '褐心',
        ':brown_heart:',
        'I Love You',
        ':brown:',
        '咖啡色',
        '心',
        '愛心',
        '褐',
        '褐色'
    ],
    '🩷': [
        '粉紅心',
        ':pink_heart:',
        'I Love You',
        ':pink:',
        '可愛',
        '喜歡',
        '心型',
        '愛',
        '粉紅',
        '粉紅，愛，可愛，甜蜜，可愛的，特殊，心情，心，喜歡'
    ],
    '🩵': [
        '淺藍心',
        ':lightblue_heart:',
        'I Love You',
        ':blue:',
        '心型',
        '淺藍',
        '淺藍，天蘭，喜歡，心情，心，可愛，愛，特殊，藍綠',
        '藍綠',
        '青綠'
    ],
    '🩶': [
        '灰色愛心',
        'Gray Heart',
        ':grey_heart:',
        ':gray_heart:',
        'I Love You',
        ':gray:',
        ':grey:',
        '心型',
        '暗灰色',
        '灰',
        '灰色，特殊，心情，愛心，愛，銀色',
        '石板色',
        '銀'
    ],
    '💯': [
        '滿分',
        ':hundred_points:',
        '100',
        '%',
        'Keep It 100',
        'Perfect Score',
        'Hundred Points Symbol',
        '100分',
        '絕對'
    ],
    '💬': [
        '對話框',
        ':speech_balloon:',
        'Chat Bubble',
        'Speech Bubble',
        ':white:',
        '泡泡框',
        '簡訊',
        '輸入',
        '輸入氣球'
    ],
    '💭': [
        '心聲對話框',
        ':thought_balloon:',
        'Thinking Bubble',
        'Thought Bubble',
        ':white:',
        '對話框'
    ],
    '💤': [
        '睡著',
        ':zzz:',
        'Bedtime',
        'Boring',
        'Sleep',
        'Sleeping Sign',
        'Sleeping Symbol',
        'zz',
        '想睡',
        '打呼',
        '滑稽',
        '睡了',
        '累癱了'
    ],
    '♠️': [
        '黑桃',
        ':spade_suit:',
        'Spades',
        'Black Spade Suit',
        '撲克牌',
        '紙牌',
        '花色'
    ],
    '♥️': [
        '紅心',
        ':heart_suit:',
        'Card With Heart',
        'Hearts',
        'Black Heart Suit',
        '紙牌'
    ],
    '♦️': [
        '方塊',
        ':diamond_suit:',
        'Diamonds',
        'Black Diamond Suit',
        '牌局',
        '紙牌',
        '鑽石'
    ],
    '♣️': [
        '梅花',
        ':club_suit:',
        'Clubs',
        'Black Club Suit',
        '紙牌'
    ],
    '🏧': [
        '提款機',
        ':atm_sign:',
        'ATM',
        'Automated Telleer Machine',
        ':blue:'
    ],
    '🎧': [
        '耳機',
        ':headphone:',
        'Earphone',
        'iPod',
        'Headphones',
        '聲音',
        '音樂'
    ],
    '🎵': [
        '音符',
        ':musical_note:',
        'Beamed Pair Of Eighth Notes',
        'Beamed Pair Of Quavers',
        'Music Note',
        '音樂'
    ],
    '🎶': [
        '樂符',
        ':musical_notes:',
        'Music',
        'Music Notes',
        'Singing',
        'Multiple Musical Notes',
        '音樂'
    ],
    '🔔': [
        '鈴鐺',
        ':bell:',
        'Liberty Bell',
        'Ringer',
        'Wedding Bell',
        ':yellow:',
        '下課',
        '鐘聲'
    ],
    '🔕': [
        '靜音',
        ':bell_with_slash:',
        'Notifications',
        'Ringer Disabled',
        'Muted Bell',
        'Bell with Cancellation Stroke',
        ':yellow:',
        '無聲'
    ],
    '🔈': [
        '喇叭',
        ':speaker_low_volum:',
        'Volume',
        'Speaker',
        '低音量'
    ],
    '🔉': [
        '低音量',
        ':speaker_medium_volume:',
        'Reduce Volume',
        'Speaker With Medium Volume',
        'Speaker with One Sound Wave',
        '中音',
        '喇叭'
    ],
    '🔊': [
        '高音量',
        ':speaker_high_volume:',
        'Increase Volume',
        'Speaker with Three Sound Waves',
        '喇叭',
        '揚聲器',
        '聲音'
    ],
    '🔇': [
        '關掉喇叭',
        ':muted_speaker:',
        'Mute Volume',
        'Speaker with Cancellation Stroke',
        '關掉聲音',
        '静音'
    ],
    '📢': [
        '大聲公',
        ':loudspeaker:',
        'Announcement',
        'PA System',
        'Public Address Loudspeaker',
        '喇叭'
    ],
    '⛔': [
        '禁止進入',
        ':no_entry:',
        ':red:',
        '禁止通行',
        '禁行'
    ],
    '🚫': [
        '禁止通行',
        ':prohibited:',
        'Banned',
        'Circle Backslash',
        '否',
        'Red Circle Crossed',
        'Restricted',
        'No Entry Sign',
        ':red:',
        '禁止',
        '禁止進入'
    ],
    '🚳': [
        '禁行自行車',
        ':no_bicycles:',
        'No Bikes Sign',
        ':red:',
        ':black:',
        '禁止通行'
    ],
    '🚭': [
        '禁止吸煙',
        ':no_smoking:',
        'No Smoking Symbol',
        ':red:',
        ':black:',
        '禁煙'
    ],
    '🚯': [
        '禁止亂丟垃圾',
        ':no_littering:',
        'Do Not No Litter Symbol',
        ':red:',
        ':black:',
        '請勿亂丟垃圾'
    ],
    '🚱': [
        '非飲用水',
        ':non-potable_water:',
        ':non_potable_water:',
        'No Water',
        'No Drinking Water',
        'Non-Potable Water Symbol',
        ':red:',
        ':black:',
        '不得生飲'
    ],
    '🚷': [
        '禁止行人通行',
        ':no_pedestrians:',
        'No People',
        'No Walking',
        ':red:',
        ':black:',
        '禁止通行'
    ],
    '🔞': [
        '未成年人不宜',
        ':no_one_under_18:',
        'NSFW',
        'No One Under Eighteen Symbol',
        '18',
        ':red:',
        ':black:',
        '18 禁'
    ],
    '📵': [
        '禁用手機',
        ':no_mobile_phones:',
        'No Cell Phones',
        'No Phones',
        'No Smartphones',
        ':red:',
        ':black:'
    ],
    '☢️': [
        '放射性',
        ':radioactive:',
        'International Radiation Symbol',
        'Nuclear',
        'Radioactive Sign',
        ':orange:',
        '標誌',
        '輻射'
    ],
    '☣️': [
        '危害生物',
        ':biohazard:',
        'Biohazard Sign',
        ':orange:',
        '對生物有害'
    ],
    '⬆️': [
        '向上箭頭',
        ':up_arrow_button:',
        'Arrow Pointing Up',
        'Upwards Black Arrow',
        ':blue:',
        '北方',
        '方向'
    ],
    '↗️': [
        '右上箭頭',
        ':up-right_arrow_button:',
        ':up_right_arrow_button:',
        'Diagonal Up-Right Arrow',
        'North East Arrow',
        ':blue:',
        '方向',
        '東北'
    ],
    '➡️': [
        '向右箭頭',
        ':right_arrow_button:',
        'Arrow Pointing Right',
        'Black Rightwards Arrow',
        ':blue:',
        '方向',
        '東'
    ],
    '↘️': [
        '右下箭頭',
        ':down-right_arrow_button:',
        ':down_right_arrow_button:',
        'Diagonal Down-Right Arrow',
        'South East Arrow',
        ':blue:',
        '方向',
        '東南'
    ],
    '⬇️': [
        '向下箭頭',
        ':down_arrow_button:',
        'Arrow Pointing Down',
        'Downwards Black Arrow',
        ':blue:',
        '南方',
        '方向'
    ],
    '↙️': [
        '左下箭頭',
        ':down-left_arrow_button:',
        ':down_left_arrow_button:',
        'Diagonal Down-Left Arrow',
        'South West Arrow',
        ':blue:',
        '方向',
        '西南'
    ],
    '⬅️': [
        '向左箭頭',
        ':left_arrow_button:',
        'Arrow Pointing Left',
        'Leftwards Black Arrow',
        ':blue:',
        '方向',
        '西方'
    ],
    '↖️': [
        '左上箭頭',
        ':up-left_arrow_button:',
        ':up_left_arrow_button:',
        'Diagonal Up-Left Arrow',
        'North West Arrow',
        ':blue:',
        '方向',
        '西北'
    ],
    '↕️': [
        '上下箭頭',
        ':up-down_arrow_button:',
        ':up_down_arrow_button:',
        'Vertical Arrows',
        'Up Down Arrow',
        ':blue:'
    ],
    '↔️': [
        '左右箭頭',
        ':left-right_arrow_button:',
        ':left_right_arrow_button:',
        'Horizontal Arrows',
        'Sideways Arrows',
        'Left Right Arrow',
        ':blue:'
    ],
    '↩️': [
        '向左彎的右箭頭',
        ':right_arrow_curving_left_button:',
        'Email Reply',
        'Left Curved Arrow',
        'Leftwards Arrow with Hook',
        ':blue:',
        '右轉箭頭'
    ],
    '↪️': [
        '向右彎的左箭頭',
        ':left_arrow_curving_right_button:',
        'Email Forward',
        'Right Curved Arrow',
        'Rightwards Arrow with Hook',
        ':blue:',
        '左轉箭頭'
    ],
    '⤴️': [
        '右上旋轉箭頭',
        ':right_arrow_curving_up_button:',
        'Arrow Pointing Rightwards Then Curving Upwards',
        ':blue:'
    ],
    '⤵️': [
        '右下旋轉箭頭',
        ':right_arrow_curving_down_button:',
        'Curved Down Arrow',
        'Arrow Pointing Rightwards Then Curving Downwards',
        ':blue:'
    ],
    '🔃': [
        '順時針方向',
        ':clockwise_vertical_button:',
        'Clockwise Downwards and Upwards Open Circle Arrows',
        ':blue:',
        '刷新',
        '重新載入',
        '順時針'
    ],
    '🔄': [
        '逆時針',
        ':counterclockwise_button:',
        'Refresh',
        'Rotate',
        'Switch',
        'Counter-Clockwise Arrows',
        'Anticlockwise Downwards and Upwards Open Circle Arrows',
        ':blue:',
        '倒帶',
        '再一次',
        '剪頭'
    ],
    '🔙': [
        '返回',
        ':back_arrow:',
        'Back',
        'Back with Leftwards Arrow Above',
        ':black:'
    ],
    '🔚': [
        '結束',
        ':end_arrow:',
        'End',
        'End with Leftwards Arrow Above',
        ':black:'
    ],
    '🔛': [
        'ON',
        ':on_arrow:',
        'On with Exclamation Mark with Left Right Arrow Above',
        ':black:'
    ],
    '🔜': [
        '馬上',
        ':soon_arrow:',
        'Soon',
        'Soon with Rightwards Arrow Above',
        ':black:',
        'OMW',
        'On my way!',
        '在路上'
    ],
    '🔝': [
        '置頂',
        ':top_arrow:',
        'Top',
        'Top with Upwards Arrow Above',
        ':black:',
        '箭頭向上'
    ],
    '🛐': [
        '祈禱',
        ':place_of_worship:',
        'Religious Building',
        ':purple:',
        '祝禱'
    ],
    '⚛️': [
        '原子',
        ':atom_symbol:',
        ':purple:',
        '無神論者'
    ],
    '🕉️': [
        '唵',
        ':om_symbol:',
        'Om',
        'Aumkara',
        'Omkara',
        'Pranava',
        ':purple:',
        '印度教',
        '梵文'
    ],
    '✡️': [
        '六芒星',
        ':star_of_david:',
        'Magen David',
        ':purple:',
        '六角星',
        '大衛之星',
        '猶太教'
    ],
    '☸️': [
        '法輪',
        ':wheel_of_dharma:',
        'Helm',
        ':purple:'
    ],
    '☯️': [
        '陰陽',
        ':yin_yang:',
        ':purple:'
    ],
    '✝️': [
        '拉丁十字架',
        ':latin_cross:',
        'Christian Cross',
        ':purple:',
        '十字架',
        '基督教'
    ],
    '☦️': [
        '東正教十字架',
        ':orthodox_cross:',
        ':purple:',
        '十字架',
        '正教會十字'
    ],
    '☪️': [
        '伊斯蘭教星月',
        ':star_and_crescent:',
        ':purple:',
        '伊斯蘭教',
        '星月',
        '齋戒月'
    ],
    '☮️': [
        '和平',
        ':peace:',
        'Peace Sign',
        ':purple:'
    ],
    '🕎': [
        '猶太燭台',
        ':menorah:',
        'Candelabrum',
        'Candles',
        'Chanukiah',
        'Menorah',
        'Menorah with Nine Branches',
        ':purple:'
    ],
    '🔯': [
        '六芒星加圓點',
        ':dotted_six-pointed_star:',
        ':dotted_six_pointed_star:',
        'Six Pointed Star with Middle Dot',
        ':purple:',
        '六角星',
        '猶太教'
    ],
    '🪯': [
        '堪達',
        ':khanda:',
        'Sikhism',
        ':purple:',
        '印度直劍，印度劍，法器，錫克教，錫克，善業與佩劍得勝，信仰，宗教',
        '宗教',
        '錫克教'
    ],
    '⏸️': [
        '暫停',
        ':pause_button:',
        'Pause',
        'bar',
        'button',
        'double',
        'vertical',
        '按鈕',
        '暫停鈕'
    ],
    '⏺️': [
        '錄製',
        ':record_button:',
        'Record',
        'button',
        'circle',
        '圓',
        '按鈕'
    ],
    '♈': [
        '牡羊座',
        ':aries:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♉': [
        '金牛座',
        ':taurus:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♊': [
        '雙子座',
        ':gemini:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♋': [
        '巨蟹座',
        ':cancer:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♌': [
        '獅子座',
        ':leo:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♍': [
        '處女座',
        ':virgo:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♎': [
        '天秤座',
        ':libra:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♏': [
        '天蠍座',
        ':scorpio:',
        ':zodiac:',
        'Scorpius',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♐': [
        '射手座',
        ':sagittarius:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♑': [
        '摩羯座',
        ':capricorn:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♒': [
        '水瓶座',
        ':aquarius:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '♓': [
        '雙魚座',
        ':pisces:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座'
    ],
    '⛎': [
        '蛇夫座',
        ':ophiuchus:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        '星座',
        '蛇夫宮'
    ],
    '⏭️': [
        '下一首',
        'Black Right-Pointing Double Triangle with Vertical Bar',
        ':skip_forward_button:',
        'Next Track Button',
        ':blue:',
        '下一幕',
        '按鈕'
    ],
    '⏮️': [
        '上一首',
        'Black Left-Pointing Double Triangle with Vertical Bar',
        ':skip_backward_button:',
        'Last Track Button',
        'Previous Track',
        ':blue:',
        '最後一首',
        '前一幕'
    ],
    '⏯️': [
        '播放或暫停',
        'Black Right-Pointing Triangle with Double Vertical Bar',
        ':play_button:',
        ':pause_button:',
        ':play_or_pause_button:',
        'Play Symbol',
        'Pause Symbol',
        ':blue:',
        '按鈕',
        '暫停'
    ],
    '🔀': [
        '隨機播放',
        ':shuffle_tracks_button:',
        'Twisted Rightwards Arrows',
        ':blue:',
        '交叉'
    ],
    '🔁': [
        '重複播放',
        ':repeat_button:',
        'Loop Symbol',
        'Retweet',
        'Clockwise Rightwards and Leftwards Open Circle Arrows',
        ':blue:',
        '重複',
        '順時針'
    ],
    '🔂': [
        '重複目前單曲',
        ':repeat_single_button:',
        'Circle Arrows With Number 1',
        'Loop Once Symbol',
        'Repeat Single Track Symbol',
        'Clockwise Rightwards and Leftwards Open Circle Arrows with Circled One Overlay',
        ':blue:',
        '一次',
        '順時針方向'
    ],
    '▶️': [
        '播放',
        ':play_button:',
        'Right Triangle',
        'Right-Pointing Triangle',
        'Black Right-Pointing Triangle',
        ':blue:',
        '右',
        '按鈕'
    ],
    '◀️': [
        '倒轉',
        ':reverse_button:',
        'Left Triangle',
        'Left-Pointing Triangle',
        'Black Left-Pointing Triangle',
        ':blue:',
        '左',
        '按鈕'
    ],
    '🔼': [
        '向上',
        ':upwards_button:',
        'Up Triangle',
        'Up-Pointing Triangle',
        'Up-Pointing Small Red Triangle',
        ':blue:',
        '按鈕',
        '紅'
    ],
    '🔽': [
        '向下',
        ':downwards_button:',
        'Down Triangle',
        'Down-Pointing Triangle',
        'Down-Pointing Small Red Triangle',
        ':blue:',
        '按鈕',
        '紅'
    ],
    '⏩': [
        '向前快轉',
        ':fast-forward_button:',
        ':fast_forward_button:',
        'Fast Forward',
        'Fast Forward Symbol',
        'Black Right-Pointing Double Triangle',
        ':blue:',
        '按鈕'
    ],
    '⏪': [
        '向後快轉',
        ':fast_reverse_button:',
        'Rewind',
        'Rewind Symbol',
        'Black Left-Pointing Double Triangle',
        ':blue:',
        '按鈕'
    ],
    '⏫': [
        '快速向上',
        ':fast_up_button:',
        'Up-Pointing Double Triangle',
        'Black Up-Pointing Double Triangle',
        ':blue:',
        '向上箭頭'
    ],
    '⏬': [
        '快速向下',
        ':fast_down_button:',
        'Down-Pointing Double Triangle',
        'Black Down-Pointing Double Triangle',
        ':blue:',
        '向下箭頭'
    ],
    '⏹️': [
        '停止播放',
        ':stop_button:',
        'Stop',
        'Stop Symbol',
        'Black Square for Stop',
        ':blue:',
        '停止',
        '按鈕',
        '方塊'
    ],
    '⏏️': [
        '退出',
        ':eject_button:',
        'Eject Symbol',
        ':blue:',
        '按鈕'
    ],
    '🎦': [
        '電影院',
        ':cinema_button:',
        'Cinema Screen',
        'Movies',
        'Film',
        'Cinema Symbol',
        'Recording',
        ':blue:',
        '戲院',
        '攝影機',
        '電影'
    ],
    '📶': [
        '訊號強弱',
        ':antenna_bars_button:',
        'Reception Bars',
        'Signal Strength',
        'Stairs',
        'Signal Strength Symbol',
        'Antenna with Bars',
        ':blue:',
        '信號',
        '訊號格數'
    ],
    '✖️': [
        '乘',
        ':multiply:',
        'Times',
        'Multiplication Symbol',
        'Heavy Multiplication X',
        ':black:',
        '×',
        'x',
        '乘法',
        '乘法號',
        '乘號',
        '叉',
        '取消',
        '打叉',
        '符號'
    ],
    '➕': [
        '加',
        ':plus:',
        'Plus Symbol',
        'Heavy Plus Sign',
        ':black:',
        '+',
        '加號',
        '數學',
        '符號'
    ],
    '➖': [
        '減',
        ':minus:',
        'Minus Symbol',
        'Heavy Minus Sign',
        ':black:',
        '-',
        '−',
        '數學',
        '減號',
        '符號',
        '負'
    ],
    '➗': [
        '除',
        ':divide:',
        'Division Symbol',
        'Heavy Division Sign',
        ':black:',
        '÷',
        '數學',
        '符號',
        '除法',
        '除號'
    ],
    '🟰': [
        '粗體等號',
        ':heavy_equals_sign:',
        'Equals',
        'Result',
        ':black:',
        '數學',
        '相等',
        '相等於',
        '等式',
        '等於',
        '答案'
    ],
    '♾️': [
        '無限大',
        ':infinity:',
        'Permanent Paper Sign',
        '全體',
        '永遠',
        '無限'
    ],
    '‼️': [
        '雙驚嘆號',
        ':double_exclamation_mark:',
        'Red Double Exclamation Mark',
        ':red:',
        '標點'
    ],
    '⁉️': [
        '驚嘆號加問號',
        ':exclamation_question_mark:',
        'Red Exclamation Mark and Question Mark',
        ':red:',
        '標點'
    ],
    '❓': [
        '紅色問號',
        ':question_mark:',
        'Red Question Mark',
        'Black Question Mark Ornament',
        ':red:',
        '問號',
        '標點'
    ],
    '❔': [
        '白色問號',
        ':white_question_mark:',
        ':question_mark:',
        'White Question Mark',
        'White Question Mark Ornament',
        ':white:',
        '問號',
        '標點'
    ],
    '❗': [
        '紅色驚嘆號',
        ':exclamation_mark:',
        'Red Exclamation Mark',
        'Heavy Exclamation Mark Symbol',
        ':red:',
        '標點',
        '驚嘆號'
    ],
    '❕': [
        '白色驚嘆號',
        ':white_exclamation_mark:',
        ':exclamation_mark:',
        'White Exclamation Mark Ornament',
        ':white:',
        '標點',
        '驚嘆號'
    ],
    '⭕': [
        '圓圈',
        ':hollow_red_circle:',
        'Circle',
        'Correct',
        'Red Circle',
        'Circle Mark',
        'Heavy Large Circle',
        ':red:',
        '丸',
        '圓'
    ],
    '☑️': [
        '勾選',
        ':check_box_with_check:',
        'V',
        'Checkbox',
        'Check Mark In Box',
        'Ballot Box with Check',
        '勾號',
        '打勾'
    ],
    '✔️': [
        '打勾',
        ':check_mark:',
        'V',
        'Check',
        'Tick',
        'Checkmark',
        'Heavy Check Mark',
        ':black:',
        '勾號'
    ],
    '❌': [
        '叉',
        ':cross_mark:',
        'Cross',
        'X',
        ':red:',
        '乘'
    ],
    '✅': [
        '白色勾勾',
        ':check_mark_button:',
        'V',
        'Green Check Mark',
        'Green Tick',
        'Check Mark',
        'White Heavy Check Mark',
        ':green:',
        '勾號',
        '完成',
        '打勾',
        '搞定'
    ],
    '❎': [
        '叉叉',
        ':cross_mark_button:',
        'Cross',
        'X',
        'X Mark',
        'Negative Squared Cross Mark',
        ':green:',
        '乘',
        '叉'
    ],
    '#️⃣': [
        '按鍵：#',
        ':hash_key:',
        '#',
        'Hash Key',
        'Hashtag',
        'Octothorpe',
        'Pound Key',
        'Number Sign',
        ':blue:',
        '按鍵'
    ],
    '*️⃣': [
        '按鍵：*',
        ':asterisk:',
        'Star Keycap',
        ':blue:',
        '按鍵'
    ],
    '0️⃣': [
        '按鍵：0',
        ':number_0:',
        'Keycap Digit Zero',
        '0',
        '按鍵'
    ],
    '1️⃣': [
        '按鍵：1',
        ':number_1:',
        'Keycap Digit One',
        '1',
        '一',
        '按鍵'
    ],
    '2️⃣': [
        '按鍵：2',
        ':number_2:',
        'Keycap Digit Two',
        '2',
        '二',
        '按鍵'
    ],
    '3️⃣': [
        '按鍵：3',
        ':number_3:',
        'Keycap Digit Three',
        '3',
        '三',
        '按鍵'
    ],
    '4️⃣': [
        '按鍵：4',
        ':number_4:',
        'Keycap Digit Four',
        '4',
        '四',
        '按鍵'
    ],
    '5️⃣': [
        '按鍵：5',
        ':number_5:',
        'Keycap Digit Five',
        '5',
        '五',
        '按鍵'
    ],
    '6️⃣': [
        '按鍵：6',
        ':number_6:',
        'Keycap Digit Six',
        '6',
        '六',
        '按鍵'
    ],
    '7️⃣': [
        '按鍵：7',
        ':number_7:',
        'Keycap Digit Seven',
        '7',
        '七',
        '按鍵'
    ],
    '8️⃣': [
        '按鍵：8',
        ':number_8:',
        'Keycap Digit Eight',
        '8',
        '八',
        '按鍵'
    ],
    '9️⃣': [
        '按鍵：9',
        ':number_9:',
        'Keycap Digit Nine',
        '9',
        '九',
        '按鍵'
    ],
    '🔟': [
        '按鍵：10',
        ':number_10:',
        'Keycap: 10',
        '10',
        'Keycap Digit Ten',
        '按鍵'
    ],
    '🔠': [
        '大寫字母鍵',
        ':input_latin_uppercase:',
        'ABCD',
        'Uppercase',
        'Input Symbol for Uppercase Letters',
        'Input Symbol for Latin Capital Letters',
        ':blue:',
        '大寫',
        '字母',
        '輸入'
    ],
    '🔡': [
        '小寫字母鍵',
        ':input_latin_lowercase:',
        'abcd',
        'Lowercase',
        'Input Symbol for Lowercase Letters',
        'Input Symbol for Latin Small Letters',
        ':blue:',
        '字母',
        '小寫',
        '輸入'
    ],
    '🔢': [
        '數字鍵',
        ':input_numbers:',
        '1234',
        'Numbers',
        'Numeric Input',
        'Input Symbol for Numbers',
        ':blue:',
        '123',
        '數字',
        '輸入'
    ],
    '🔣': [
        '符號鍵',
        ':input_symbols:',
        '符號',
        'Symbol Input',
        ':blue:',
        '輸入',
        '輸入符號'
    ],
    '🔤': [
        '拉丁字母鍵',
        ':input_latin_letters:',
        'abc',
        'Alphabet',
        'Letters',
        'Input Symbol for Letters',
        'Input Symbol for Latin Letters',
        ':blue:'
    ],
    '🅰️': [
        'A型',
        ':a_blood:',
        'Blood Type A',
        'Letter A',
        'Negative Squared Latin Capital Letter A',
        ':red:',
        '血型'
    ],
    '🆎': [
        'AB型',
        ':ab_blood:',
        'Letters AB',
        'Blood Type AB',
        'Negative Squared AB',
        ':red:',
        '血型'
    ],
    '🅱️': [
        'B型',
        ':b_blood:',
        'Letter B',
        'Blood Type B',
        'Negative Squared Latin Capital Letter B',
        ':red:',
        '血型'
    ],
    '🆑': [
        'CL',
        ':cl_button:',
        'Clear',
        'Clear Button',
        'CL Sign',
        'Squared CL',
        'Letters CL',
        ':red:'
    ],
    '🆒': [
        '酷',
        ':cool_button:',
        'Cool Square',
        'Cool Sign',
        'Squared Cool',
        ':blue:'
    ],
    '🆓': [
        '免費',
        ':free_button:',
        'Free',
        'Free Sign',
        'Squared Free',
        ':blue:'
    ],
    'ℹ️': [
        '資訊',
        ':info_button:',
        'Info',
        'Lowercase I',
        'Tourist Information',
        'Information Source',
        ':blue:',
        '詢問處'
    ],
    '🆔': [
        '身分',
        ':id_button:',
        'ID',
        'Identification',
        'Identification Sign',
        'Squared ID',
        ':purple:',
        '身份'
    ],
    '🆕': [
        '新',
        ':new_button:',
        'New',
        'New Sign',
        'Squared New',
        ':blue:'
    ],
    '🅾️': [
        'O型',
        ':0_blood:',
        'Blood Type O',
        '0',
        'Negative Squared Latin Capital Letter',
        'Letter O',
        ':red:',
        '血型'
    ],
    '🆗': [
        '好的',
        ':ok_button:',
        'OK',
        'Okay',
        'Square',
        'OK Sign',
        'Squared OK',
        ':blue:',
        '可以',
        '沒問題'
    ],
    '🅿️': [
        'P',
        ':p_button:',
        ':parking_sign:',
        'Parking Sign',
        'Negative Squared Latin Capital Letter',
        'Letter P',
        ':blue:',
        '停車'
    ],
    '🆘': [
        '救命',
        ':sos_button:',
        'Distress Signal',
        'Emergency',
        'SOS',
        'SOS Sign',
        'Squared SOS',
        'Help',
        ':red:',
        '求救'
    ],
    '🆙': [
        'UP',
        ':up_button:',
        'Level Up',
        'Up Sign',
        'Squared Up with Exclamation Mark',
        ':blue:',
        '向上'
    ],
    '🆚': [
        '對戰',
        ':vs_button:',
        'Squared Vs',
        ':orange:',
        'vs',
        '比'
    ],
    '🆖': [
        'NG',
        ':ng_button:',
        'Squared NG',
        'No Good Sign',
        'No Good',
        ':ng:',
        'Blooper',
        ':blue:',
        '重來'
    ],
    '🔴': [
        '大紅色圓形',
        ':red_circle:',
        'Large Red Circle',
        ':red:',
        '圓形',
        '紅丸'
    ],
    '🟠': [
        '橘色圓形',
        ':orange_circle:',
        'Large Orange Circle',
        ':orange:',
        '圓形',
        '橘色'
    ],
    '🟡': [
        '黃色圓形',
        ':yellow_circle:',
        'Large Yellow Circle',
        ':yellow:',
        '圓形',
        '黃色'
    ],
    '🟢': [
        '綠色圓形',
        ':green_circle:',
        'Large Green Circle',
        ':green:',
        '圓形',
        '綠色'
    ],
    '🔵': [
        '大藍色圓形',
        ':blue_circle:',
        'Large Blue Circle',
        ':blue:',
        '圓形',
        '藍丸'
    ],
    '🟣': [
        '紫色圓形',
        ':purple_circle:',
        'Large Purple Circle',
        ':purple:',
        '圓形',
        '紫色'
    ],
    '🟤': [
        '褐色圓形',
        ':brown_circle:',
        'Large Brown Circle',
        ':brown:',
        '咖啡色',
        '咖啡色方形',
        '圓形',
        '褐色'
    ],
    '⚫': [
        '黑色圓形',
        ':black_circle:',
        'Medium Black Circle',
        ':black:',
        '圓形',
        '黑丸'
    ],
    '⚪': [
        '白色圓形',
        ':white_circle:',
        'Medium White Circle',
        ':white:',
        '圓形',
        '白丸'
    ],
    '🟥': [
        '紅色方形',
        ':red_square:',
        'Large Red Square',
        ':red:',
        '方形',
        '紅色'
    ],
    '🟧': [
        '橘色方形',
        ':orange_square:',
        'Large Orange Square',
        ':orange:',
        '方形',
        '橘色'
    ],
    '🟨': [
        '黃色方形',
        ':yellow_square:',
        'Large Yellow Square',
        ':yellow:',
        '方形',
        '黃色'
    ],
    '🟩': [
        '綠色方形',
        ':green_square:',
        'Large Green Square',
        ':green:',
        '方形',
        '綠色'
    ],
    '🟦': [
        '藍色方形',
        ':blue_square:',
        'Large Blue Square',
        ':blue:',
        '方形',
        '藍色'
    ],
    '🟪': [
        '紫色方形',
        ':purple_square:',
        'Large Purple Square',
        ':purple:',
        '方形',
        '紫色'
    ],
    '🟫': [
        '褐色方形',
        ':brown_square:',
        'Large Brown Square',
        ':brown:',
        '咖啡色',
        '咖啡色方形',
        '方形',
        '褐色'
    ],
    '⬛': [
        '黑色大方塊',
        ':black_large_square:',
        ':black:',
        '方形'
    ],
    '⬜': [
        '白色大方塊',
        ':white_large_square:',
        ':white:',
        '方形'
    ],
    '◼️': [
        '黑色中方塊',
        ':black_medium_square:',
        ':black:',
        '方形'
    ],
    '◻️': [
        '白色中方塊',
        ':white_medium_square:',
        ':white:',
        '方形',
        '白色方塊'
    ],
    '◾': [
        '黑色中小型方塊',
        ':black_medium_small_square:',
        ':black:',
        '方形',
        '黑方塊'
    ],
    '◽': [
        '白色中小型方塊',
        ':white_medium_small_square:',
        ':white:',
        '方塊',
        '方形',
        '白色小方塊'
    ],
    '▪️': [
        '黑色小方塊',
        ':black_small_square:',
        ':black:',
        '方形',
        '黑色方塊'
    ],
    '▫️': [
        '白色小方塊',
        ':white_small_square:',
        ':white:',
        '方形'
    ],
    '💠': [
        '菱形加圓點',
        ':diamond_shape_with_dot:',
        'Cuteness',
        'Diamond Flower',
        'Kawaii',
        '鑽石'
    ],
    '🔶': [
        '大橙色菱形',
        ':large_orange_diamond:',
        ':orange:',
        '大橘色鑽石',
        '菱形'
    ],
    '🔷': [
        '大藍色菱形',
        ':large_blue_diamond:',
        ':blue:',
        '大藍色鑽石',
        '菱形'
    ],
    '🔸': [
        '小橙色菱形',
        ':small_orange_diamond:',
        ':orange:',
        '小橘色鑽石',
        '菱形'
    ],
    '🔹': [
        '小藍色菱形',
        ':small_blue_diamond:',
        ':blue:',
        '菱形'
    ],
    '🔺': [
        '向上紅色三角',
        ':red_triangle_pointed_up:',
        'Up-Pointing Red Triangle',
        ':red:',
        '三角形'
    ],
    '🔻': [
        '向下紅色三角',
        ':red_triangle_pointed_down:',
        'Down-Pointing Red Triangle',
        ':red:',
        '三角形'
    ],
    '🔳': [
        '白色方按鈕',
        ':white_square_button:',
        ':white:',
        ':black:',
        '按鈕',
        '白色按鈕'
    ],
    '🔲': [
        '黑色方按鈕',
        ':black_square_button:',
        ':white:',
        ':black:',
        '按鈕',
        '方形',
        '方形按鈕'
    ],
    '©️': [
        '版權',
        ':copyright:',
        ':c:',
        'Copyright Sign'
    ],
    '®️': [
        '註冊',
        ':registered:',
        ':r:',
        'Registered Sign'
    ],
    '™️': [
        '商標',
        ':trade_mark:',
        ':tm:',
        'Trademark',
        'Trade Mark Sign'
    ],
    '🛅': [
        '寄存行李',
        ':left_luggage:',
        'Bag With Key',
        'Locked Suitcase',
        ':blue:',
        '寄物',
        '寄物櫃'
    ],
    '🛄': [
        '提取行李',
        ':baggage_claim:',
        ':blue:',
        '行李'
    ],
    '🛃': [
        '海關',
        ':customs:',
        ':blue:',
        '打包'
    ],
    '🛂': [
        '護照查驗',
        ':passport_control:',
        'Border Control',
        ':blue:',
        '入出境關卡',
        '護照'
    ],
    '🛜': [
        '無線',
        ':wireless:',
        ':wifi:',
        ':wi_fi:',
        'Wifi',
        'wi-fi',
        'wireless connection',
        ':blue:',
        '無線網路，wifi，路由器，連線，熱點，寬頻，網路，智慧型手機，電腦',
        '網路',
        '網際網路',
        '電腦'
    ],
    '🚰': [
        '飲用水',
        ':potable_water_symbol:',
        'Thirst',
        'Thirsty',
        'Water Tap',
        'Water Faucet',
        '可飲'
    ],
    '🇦': [
        'Letter A',
        ':letter_a:',
        ':a:',
        'Regional Indicator Symbol Letter A'
    ],
    '🇧': [
        'Letter B',
        ':letter_b:',
        ':b:',
        'Regional Indicator Symbol Letter B'
    ],
    '🇨': [
        'Letter C',
        ':letter_c:',
        ':c:',
        'Regional Indicator Symbol Letter C'
    ],
    '🇩': [
        'Letter D',
        ':letter_d:',
        ':d:',
        'Regional Indicator Symbol Letter D'
    ],
    '🇪': [
        'Letter E',
        ':letter_e:',
        ':e:',
        'Regional Indicator Symbol Letter E'
    ],
    '🇫': [
        'Letter F',
        ':letter_f:',
        ':f:',
        'Regional Indicator Symbol Letter F'
    ],
    '🇬': [
        'Letter G',
        ':letter_g:',
        ':g:',
        'Regional Indicator Symbol Letter G'
    ],
    '🇭': [
        'Letter H',
        ':letter_h:',
        ':h:',
        'Regional Indicator Symbol Letter H'
    ],
    '🇮': [
        'Letter I',
        ':letter_i:',
        ':i:',
        'Regional Indicator Symbol Letter I'
    ],
    '🇯': [
        'Letter J',
        ':letter_j:',
        ':j:',
        'Regional Indicator Symbol Letter J'
    ],
    '🇰': [
        'Letter K',
        ':letter_k:',
        ':k:',
        'Regional Indicator Symbol Letter K'
    ],
    '🇱': [
        'Letter L',
        ':letter_l:',
        ':l:',
        'Regional Indicator Symbol Letter L'
    ],
    '🇲': [
        'Letter M',
        ':letter_m:',
        ':m:',
        'Regional Indicator Symbol Letter M'
    ],
    '🇳': [
        'Letter N',
        ':letter_n:',
        ':n:',
        'Regional Indicator Symbol Letter N'
    ],
    '🇴': [
        'Letter O',
        ':letter_o:',
        ':o:',
        'Regional Indicator Symbol Letter O'
    ],
    '🇵': [
        'Letter P',
        ':letter_p:',
        ':p:',
        'Regional Indicator Symbol Letter P'
    ],
    '🇶': [
        'Letter Q',
        ':letter_q:',
        ':q:',
        'Regional Indicator Symbol Letter Q'
    ],
    '🇷': [
        'Letter R',
        ':letter_r:',
        ':r:',
        'Regional Indicator Symbol Letter R'
    ],
    '🇸': [
        'Letter S',
        ':letter_s:',
        ':s:',
        'Regional Indicator Symbol Letter S'
    ],
    '🇹': [
        'Letter T',
        ':letter_t:',
        ':t:',
        'Regional Indicator Symbol Letter T'
    ],
    '🇺': [
        'Letter U',
        ':letter_u:',
        ':u:',
        'Regional Indicator Symbol Letter U'
    ],
    '🇻': [
        'Letter V',
        ':letter_v:',
        ':v:',
        'Regional Indicator Symbol Letter V'
    ],
    '🇼': [
        'Letter W',
        ':letter_w:',
        ':w:',
        'Regional Indicator Symbol Letter W'
    ],
    '🇽': [
        'Letter X',
        ':letter_x:',
        ':x:',
        'Regional Indicator Symbol Letter X'
    ],
    '🇾': [
        'Letter Y',
        ':letter_y:',
        ':y:',
        'Regional Indicator Symbol Letter Y'
    ],
    '🇿': [
        'Letter Z',
        ':letter_z:',
        ':z:',
        'Regional Indicator Symbol Letter Z'
    ],
    '💌': [
        '情書',
        ':love_letter:',
        'Heart Envelope',
        'Love Note',
        '情人節',
        '愛的箴言'
    ],
    '🚮': [
        '垃圾桶',
        ':put_litter_in_bing_sign:',
        'Litter in Bin Sign',
        'Put Litter In Trash',
        'Person With Trash'
    ],
    '♿': [
        '無障礙空間',
        ':wheelchair_symbol:',
        'Accessible Bathroom',
        '行動不便者',
        '身障人士',
        '輪椅'
    ],
    '🚹': [
        '男廁',
        ':mens_symbol:',
        'Mens Symbol',
        'Mens Toilet',
        'Male Restroom',
        'Male WC',
        ':blue:'
    ],
    '🚺': [
        '女廁',
        ':womens_symbol:',
        'Womens Symbol',
        'Womens Toilet',
        'Female Restroom',
        'Famale WC',
        ':purple:',
        ':pink:'
    ],
    '🚻': [
        '洗手間',
        ':restroom:',
        'Bathroom Sign',
        'Toilet Sign',
        'WC Sign',
        ':blue:',
        '廁所'
    ],
    '🚼': [
        '寶寶',
        ':baby_symbol:',
        'Baby Change Station',
        'Baby Change Symbol',
        'Nursery',
        ':orange:',
        '嬰兒'
    ],
    '🚾': [
        '廁所',
        ':wc:',
        'WC',
        'Toilet WC',
        ':blue:',
        '盥洗室'
    ],
    '⚠️': [
        '警告',
        ':warning_sign:',
        'Alert Symbol',
        ':yellow:'
    ],
    '🚸': [
        '小心兒童',
        ':children_crossing:',
        'Kids Crossing',
        'School Crossing',
        ':yellow:',
        '當心兒童',
        '行人優先'
    ],
    '🔅': [
        '低亮度',
        ':low_brightness_symbol:',
        'Dim Button',
        'Decrease Brightness',
        '微亮'
    ],
    '🔆': [
        '高亮度',
        ':high_brightness_symbol:',
        'Increase Brightness',
        'Bright Button',
        '明亮'
    ],
    '📳': [
        '震動模式',
        ':vibration_mode:',
        'Phone Heart',
        'Silent Mode',
        ':orange:',
        '震動'
    ],
    '📴': [
        '手機關機',
        ':mobile_phone_off:',
        ':orange:',
        '關閉'
    ],
    '〰️': [
        '波浪線',
        'Wavy Dash',
        ':wave:',
        '標點',
        '波浪形'
    ],
    '💱': [
        '貨幣兌換',
        ':currency_exchange:',
        '換匯'
    ],
    '💲': [
        '貨幣符號',
        ':dollar_symbol:',
        'Dollar',
        'Dollar Sign',
        '貨幣',
        '錢'
    ],
    '♻️': [
        '回收',
        ':recycling_symbol:',
        'Recycling Symbol',
        'Recycle Logo',
        ':green:',
        '可回收資源'
    ],
    '🔱': [
        '三叉戟',
        ':trident_emblem:',
        'Pitchfork',
        'Trident',
        '錨'
    ],
    '📛': [
        '名牌',
        ':name_badge:',
        'Tofu On Fire',
        'Name Tag',
        'Fire Tag',
        '胸牌'
    ],
    '🔰': [
        '日本初學者符號',
        ':japanese_symbol_beginner:',
        'Shoshinsha Mark',
        'Yellow Green Shield',
        ':green:',
        ':yellow:',
        'V 型臂章',
        '新手',
        '日本初學者'
    ],
    '➰': [
        '日本單環標誌',
        ':curly_loop:',
        'Curling Loop',
        'Loop',
        '單環'
    ],
    '➿': [
        '日本免費電話標誌',
        ':double_curly_loop:',
        'Double Curling Loop',
        'Voicemail',
        '免費電話'
    ],
    '〽️': [
        '歌唱',
        ':part_alternation_mark:',
        'M',
        'McDonalds',
        '歌記號'
    ],
    '✳️': [
        '八芒星',
        ':eight_spoked_asterisk:',
        ':green:',
        '星號'
    ],
    '✴️': [
        '八角星',
        ':eight_pointed_star:',
        'Orange Star',
        'Eight Pointed Star',
        ':orange:'
    ],
    '❇️': [
        '火花',
        ':sparkle:',
        ':green:',
        '閃亮'
    ],
    'Ⓜ️': [
        'M',
        'Circled Latin Capital Letter M',
        ':circled_m:',
        'Metro',
        ':blue:'
    ],
    '🈁': [
        '日文KOKO',
        'Squared Katakana Koko',
        ':japanese_here:',
        'Here',
        'Destination',
        ':blue:',
        'koko',
        '日語',
        '片假名',
        '這裡'
    ],
    '🈂️': [
        '日文服務區',
        'Squared Katakana Sa',
        ':japanese_service:',
        ':blue:',
        'sa',
        '日語',
        '服務費',
        '片假名'
    ],
    '🈷️': [
        '月',
        'Squared CJK Unified Ideograph-6708',
        ':japanese_monthly_amouny:',
        'Radical 74',
        ':orange:',
        '月金额'
    ],
    '🈶': [
        '有',
        'Squared CJK Unified Ideograph-6709',
        ':japanese_own:',
        'Own',
        ':orange:',
        '需付費',
        '非免費'
    ],
    '🈯': [
        '指',
        'Squared CJK Unified Ideograph-6307',
        ':japanese_reserved:',
        'Finger Point',
        ':green:',
        '預約保留'
    ],
    '🉐': [
        '得',
        'Circled Ideograph Advantage',
        ':japanese_acquire:',
        'Acquire',
        ':red:',
        '俗'
    ],
    '🈹': [
        '割',
        'Squared CJK Unified Ideograph-5272',
        ':japanese_discount:',
        'Bargain Sale',
        ':red:'
    ],
    '🈚': [
        '無',
        'Squared CJK Unified Ideograph-7121',
        ':japanese_lacking:',
        'Lacking',
        ':orange:',
        '免費'
    ],
    '🈲': [
        '禁',
        'Squared CJK Unified Ideograph-7981',
        ':japanese_prohibited:',
        'Forbid',
        ':red:',
        '禁止'
    ],
    '🉑': [
        '可',
        'Circled Ideograph Accept',
        ':japanese_accept:',
        'Accept',
        ':orange:',
        'OK'
    ],
    '🈸': [
        '申',
        'Squared CJK Unified Ideograph-7533',
        ':japanese_application_form:',
        'Application Form',
        'Monkey',
        'Request',
        ':orange:',
        '申請'
    ],
    '🈴': [
        '合',
        'Squared CJK Unified Ideograph-5408',
        ':japanese_agreement:',
        'Agreement',
        ':red:',
        '過',
        '過關'
    ],
    '🈳': [
        '空的',
        'Squared CJK Unified Ideograph-7a7a',
        ':japanese_available:',
        'Empty and Available',
        '空',
        ':blue:'
    ],
    '㊗️': [
        '祝',
        'Circled Ideograph Congratulation',
        ':japanese_congratulations:',
        ':red:'
    ],
    '㊙️': [
        '秘',
        ':japanese_secret:',
        'Japanese Sign Meaning Secret',
        'Secret',
        ':red:',
        '秘密'
    ],
    '🈺': [
        '營',
        'Squared CJK Unified Ideograph-55b6',
        ':japanese_open_for_business:',
        'Work',
        '営',
        ':orange:',
        '營業中'
    ],
    '🈵': [
        '滿',
        'Squared CJK Unified Ideograph-6e80',
        ':japanese_full:',
        'Full',
        '満',
        ':red:'
    ],
    '🔘': [
        '按鈕',
        ':radio_button:',
        '圓鈕',
        '幾何'
    ],
    '🛑': [
        '停止標誌',
        ':stop_sign:',
        'Octagonal Sign',
        ':red:',
        '停止',
        '八角形',
        '標誌'
    ],
    '⚕️': [
        '醫療符號',
        ':medical_symbol:',
        'Aesculapius',
        'Asklepios',
        'Rod of Asclepius',
        'Staff of Aesculapius',
        '醫學',
        '醫療',
        '醫藥'
    ],
    '🛗': [
        '電梯',
        ':elevator:',
        ':lift:',
        'Lift',
        '上升',
        '方便',
        '貨梯'
    ],
    '⚧️': [
        '變性符號',
        ':transgender_sign:',
        '變性'
    ],
    '♂️': [
        '男',
        ':male_sign:',
        'Man Symbol',
        'Mars Symbol'
    ],
    '♀️': [
        '女',
        ':female_sign:',
        'Woman Symbol',
        'Venus Symbol'
    ]
};
/*food and drinks*/
emojis_language[lang][6] = {
    '🍇': [
        '葡萄',
        ':grapes:',
        'Grape',
        ':purple:',
        '水果'
    ],
    '🍈': [
        '瓜',
        ':melon:',
        'Cantaloupe',
        'Honeydew',
        'Muskmelon',
        '哈密瓜',
        '水果',
        '甜瓜',
        '蜜瓜',
        '香瓜'
    ],
    '🍉': [
        '西瓜',
        ':watermelon:',
        ':red:',
        '水果'
    ],
    '🍊': [
        '橘子',
        ':tangerine:',
        'Mandarin',
        ':orange:',
        '水果'
    ],
    '🍋': [
        '檸檬',
        ':lemon:',
        'Lemonade',
        ':yellow:',
        '水果'
    ],
    '🍌': [
        '香蕉',
        ':banana:',
        'Plantain',
        ':yellow:',
        '水果',
        '鉀'
    ],
    '🍍': [
        '鳳梨',
        ':pineapple:',
        '水果',
        '熱帶水果'
    ],
    '🥭': [
        '芒果',
        ':mango:',
        '水果',
        '熱帶'
    ],
    '🍎': [
        '紅蘋果',
        ':red_apple:',
        ':apple:',
        'Red Delicious Apple',
        ':red:',
        '水果',
        '蘋果'
    ],
    '🍏': [
        '青蘋果',
        ':green_apple:',
        ':apple:',
        'Golden Delicious Apple',
        'Granny Smith Apple',
        ':green:',
        '水果',
        '蘋果'
    ],
    '🍐': [
        '梨子',
        ':pear:',
        '水果'
    ],
    '🍑': [
        '桃子',
        ':peach:',
        'Bottom',
        'Butt',
        ':orange:',
        ':pink:',
        '水果'
    ],
    '🍒': [
        '櫻桃',
        ':cherry:',
        'Cherry',
        'Wild Cherry',
        ':red:',
        '水果'
    ],
    '🍓': [
        '草莓',
        ':strawberry:',
        ':red:',
        '水果'
    ],
    '🥝': [
        '奇異果',
        ':kiwi:',
        'Chinese Gooseberry',
        'Kiwi',
        'Kiwifruit',
        ':green:',
        '水果',
        '食物'
    ],
    '🍅': [
        '番茄',
        ':tomato:',
        ':red:',
        '水果',
        '蔬果'
    ],
    '🥥': [
        '椰子',
        ':coconut:',
        'Cocoanut',
        '棕櫚',
        '鳳梨椰汁蘭姆酒'
    ],
    '🥑': [
        '酪梨',
        ':avocado:',
        ':green:',
        '水果',
        '食物'
    ],
    '🍆': [
        '茄子',
        ':eggplant:',
        ':aubergine:',
        'Aubergine',
        'Phallic',
        'Purple Vegetable',
        ':purple:',
        '蔬菜'
    ],
    '🥔': [
        '馬鈴薯',
        ':potato:',
        'Baked Potato',
        'Idaho Potato',
        '根莖類',
        '蔬菜',
        '食物'
    ],
    '🥕': [
        '胡蘿蔔',
        ':carrot:',
        ':orange:',
        '根莖類',
        '紅蘿蔔',
        '蔬菜',
        '食物'
    ],
    '🌽': [
        '玉米',
        ':ear_of_corn:',
        'Corn',
        'Corn On The Cob',
        'Maize',
        'Ear of Maize',
        '蔬菜'
    ],
    '🌶️': [
        '辣椒',
        ':hot_pepper:',
        'Chili Pepper',
        'Spicy',
        ':red:',
        '蔬菜'
    ],
    '🥒': [
        '小黃瓜',
        ':cucumber:',
        'Gherkin',
        'Pickle',
        ':green:',
        '蔬菜',
        '食物',
        '黃瓜'
    ],
    '🥬': [
        '綠葉蔬菜',
        ':leafy_green:',
        'Bok Choy',
        'Chinese Cabbage',
        'Cos Lettuce',
        'Romaine Lettuce',
        'Leafy Greens',
        ':green:',
        '小白菜',
        '沙拉',
        '甘藍菜',
        '綠色葉菜',
        '羽衣甘藍',
        '萵苣',
        '高麗菜'
    ],
    '🥦': [
        '花椰菜',
        ':broccoli:',
        ':green:',
        '綠花椰菜',
        '西蘭花',
        '青花菜'
    ],
    '🍋‍🟩': [
        '萊姆',
        ':lime:',
        ':green:',
        '果汁',
        '柑橘、水果、熱帶',
        '柑橘類',
        '檸檬',
        '水果',
        '清爽',
        '熱帶',
        '維他命 C',
        '酸',
        '雞尾酒',
        '食物'
    ],
    '🫜': [
        '根莖類蔬菜',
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
        '根',
        '甜菜',
        '花園',
        '蔬菜',
        '蘿蔔'
    ],
    '🍄': [
        '蘑菇',
        ':mushroom:',
        'Shroom',
        'Toadstool',
        '蕈類',
        '香菇'
    ],
    '🍄‍🟫': [
        '棕色蕈菇',
        ':brown_mushroom:',
        'Mushroom',
        'Shroom',
        'Toadstool',
        ':brown:',
        '松露',
        '素食',
        '菇',
        '蕈類',
        '蘑菇',
        '食物',
        '食物、真菌、自然、蔬菜',
        '香菇'
    ],
    '🥜': [
        '花生',
        ':peanuts:',
        'Nuts',
        ':brown:',
        '堅果',
        '蔬菜',
        '食物'
    ],
    '🌰': [
        '栗子',
        ':chestnut:',
        'Acorn',
        'Nut',
        ':brown:',
        '杏仁'
    ],
    '🍞': [
        '吐司',
        ':bread:',
        'Loaf Of Bread',
        ':brown:',
        '全穀物',
        '醣類',
        '麵包'
    ],
    '🥐': [
        '可頌',
        ':croissant:',
        ':brown:',
        '法式',
        '牛角麵包',
        '麵包'
    ],
    '🥖': [
        '法國麵包',
        ':baguette_bread:',
        'French Bread',
        'Baguette',
        ':brown:',
        '法式',
        '食物',
        '麵包'
    ],
    '🥨': [
        '蝴蝶餅',
        ':pretzel:',
        ':brown:',
        '彎曲',
        '椒鹽卷餅',
        '椒鹽捲餅',
        '盤繞',
        '糾結'
    ],
    '🥯': [
        '貝果',
        ':bagel:',
        ':brown:',
        '早餐',
        '硬麵包圈',
        '醬',
        '麵包'
    ],
    '🥞': [
        '鬆餅',
        ':pancakes:',
        'Crêpes',
        'Hotcakes',
        ':yellow:',
        '煎餅',
        '薄餅',
        '食物'
    ],
    '🧀': [
        '起士',
        ':cheese_wedge:',
        'Cheese',
        ':yellow:',
        '乳酪'
    ],
    '🍖': [
        '排骨',
        ':meat_on_bone:',
        'BBQ',
        'Barbecue',
        'Manga Meat',
        ':red:',
        '帶骨肉'
    ],
    '🍗': [
        '雞腿',
        ':poultry_leg:',
        'Drumstick',
        'Turkey Leg',
        ':red:',
        '帶骨肉'
    ],
    '🥩': [
        '肉片',
        ':cut_of_meat:',
        'Meat',
        'Steak',
        ':red:',
        '牛扒',
        '牛排',
        '紅肉',
        '羊排',
        '肉類',
        '豬排'
    ],
    '🥓': [
        '培根',
        ':bacon:',
        'Rashers',
        ':red:',
        '肉類',
        '食物'
    ],
    '🍔': [
        '漢堡',
        ':hamburger:',
        'Burger',
        'Cheeseburger',
        '漢堡包',
        '餓了'
    ],
    '🍟': [
        '薯條',
        ':french_fries:',
        'Chips',
        'Fries',
        'McDonalds Fries',
        ':yellow:',
        '炸薯條',
        '速食'
    ],
    '🍕': [
        '披薩',
        ':pizza:',
        'Pepperoni Pizza',
        'Slice of Pizza',
        ':red:',
        '義大利辣肉腸',
        '起士披薩'
    ],
    '🌭': [
        '熱狗',
        ':hot_dog:',
        'Hotdog',
        'Sausage',
        ':red:',
        '熱狗堡',
        '香腸'
    ],
    '🥪': [
        '三明治',
        ':sandwich:',
        '麵包'
    ],
    '🌮': [
        '夾餅',
        ':taco:',
        '墨西哥夾餅'
    ],
    '🌯': [
        '捲餅',
        ':burrito:',
        'Wrap',
        '墨西哥捲餅'
    ],
    '🥙': [
        '薄捲餅',
        ':stuffed_flatbread:',
        'Doner Kebab',
        'Gyro',
        'Shawarma',
        'Pita Sandwich',
        '炸豆丸子',
        '食物'
    ],
    '🍳': [
        '煎蛋',
        ':cooking:',
        'Breakfast',
        'Fried Egg',
        'Frying Pan',
        '荷包蛋'
    ],
    '🥘': [
        '淺鍋料理',
        ':shallow_pan_of_food:',
        'Paella',
        'Pan of Food',
        '平底鍋',
        '料理',
        '法國砂鍋',
        '淺鍋',
        '烤鍋',
        '烤鍋料理'
    ],
    '🍲': [
        '火鍋',
        ':pot_of_food:',
        'Bowl Of Food',
        'Soup',
        'Stew',
        '燉菜'
    ],
    '🥣': [
        '碗和湯匙',
        ':bowl_with_spoon:',
        'Cereal Bowl',
        '早餐',
        '早餐穀物',
        '湯匙與碗',
        '燕麥',
        '粥',
        '餐具'
    ],
    '🥗': [
        '生菜沙拉',
        ':green_salad:',
        'Salad',
        ':green:',
        '沙拉',
        '生菜',
        '食物'
    ],
    '🍿': [
        '爆米花',
        ':popcorn:',
        'Popping Corn',
        '看電影'
    ],
    '🧂': [
        '鹽',
        ':salt:',
        'Salt Shaker',
        ':white:',
        '佐料',
        '火大',
        '調味品',
        '調味瓶'
    ],
    '🥫': [
        '罐頭食品',
        ':canned_food:',
        'Can of Food',
        'Tin Can',
        'Tinned Food',
        '罐頭',
        '罐頭食物'
    ],
    '🍱': [
        '便當',
        ':bento_box:',
        'Lunch Box',
        '餐盒'
    ],
    '🍘': [
        '米果',
        ':rice_cracker:',
        'Cracker',
        '仙貝',
        '米食'
    ],
    '🍙': [
        '飯糰',
        ':rice_ball:',
        'Onigiri'
    ],
    '🍚': [
        '米飯',
        ':cooked_rice:',
        'Boiled Rice',
        'Rice',
        'Bowl Of Rice',
        'Steamed Rice',
        '煮熟的米飯',
        '飯'
    ],
    '🍛': [
        '咖哩飯',
        ':curry_rice:',
        'Curry',
        'Indian Food',
        'Curry and Rice',
        '飯'
    ],
    '🍜': [
        '湯麵',
        ':steaming_bowl:',
        'Noodles',
        'Noodles With Chopsticks',
        'Ramen',
        '熱麵碗',
        '筷子',
        '麵'
    ],
    '🍝': [
        '義大利麵',
        ':spaghetti:',
        'Pasta',
        '肉醬麵',
        '麵'
    ],
    '🍠': [
        '烤地瓜',
        ':roasted_sweet_potato:',
        'Sweet Potato',
        'Yam',
        '地瓜'
    ],
    '🍢': [
        '關東煮',
        ':oden:',
        'Kebab',
        'Skewer',
        '海鮮串',
        '烤肉串'
    ],
    '🍣': [
        '壽司',
        ':sushi:',
        'Sashimi',
        'Seafood',
        ':pink:'
    ],
    '🍤': [
        '天婦羅',
        ':fried_shrimp:',
        'Fried Prawn',
        'Shrimp Tempura',
        '炸蝦',
        '蝦'
    ],
    '🍥': [
        '魚板',
        ':fish_cake_with_swirl:',
        'Fishcake',
        'Pink Swirl'
    ],
    '🥮': [
        '月餅',
        ':moon_cake:',
        'Mooncake',
        '中秋',
        '中秋節',
        '秋天'
    ],
    '🍡': [
        '糥米丸子',
        ':dango:',
        'Dessert Stick',
        'Pink White Green Balls',
        '丸子串',
        '糥米丸串'
    ],
    '🥟': [
        '水餃',
        ':dumpling:',
        'Empanada',
        'Pierogi',
        '餃子'
    ],
    '🥠': [
        '幸運餅乾',
        ':fortune_cookie:',
        '簽餅',
        '語言'
    ],
    '🥡': [
        '外帶餐盒',
        ':takeout_box:',
        'Chinese Food Box',
        'Oyster Pail',
        '中市外賣盒',
        '外賣',
        '筷子',
        '送便當',
        '送餐',
        '飯盒'
    ],
    '🍦': [
        '霜淇淋',
        ':soft_ice_cream:',
        'Mr Whippy',
        'Soft Serve',
        '冰品',
        '冰淇淋'
    ],
    '🍧': [
        '刨冰',
        ':shaved_ice:',
        'Snow Cone',
        '冰品',
        '刨'
    ],
    '🍨': [
        '冰淇淋',
        ':ice_cream:',
        'Bowl Of Ice Cream',
        'Dessert',
        '冰品',
        '甜品'
    ],
    '🍩': [
        '甜甜圈',
        ':doughnut:',
        'Donut',
        '甜點'
    ],
    '🍪': [
        '餅乾',
        ':cookie:',
        'Biscuit',
        'Chocolate Chip Cookie',
        ':brown:',
        '巧克力餅乾',
        '甜點'
    ],
    '🎂': [
        '生日蛋糕',
        ':birthday_cake:',
        'Birthday',
        'Cake',
        'Cake With Candles',
        '慶祝',
        '生日',
        '生日快樂',
        '蛋糕'
    ],
    '🍰': [
        '蛋糕',
        ':shortcake:',
        'Cake',
        'Piece Of Cake',
        'Strawberry Shortcake',
        '甜點'
    ],
    '🧁': [
        '杯子蛋糕',
        ':cupcake:',
        'Fairy Cake',
        '杯蛋糕',
        '烘焙',
        '甜點',
        '糕點'
    ],
    '🥧': [
        '派',
        ':pie:',
        '一片派',
        '南瓜派',
        '糕點',
        '肉派',
        '蘋果派',
        '西點',
        '餡'
    ],
    '🍫': [
        '巧克力',
        ':chocolate_bar:',
        'Candy Bar',
        'Chocolate',
        ':brown:',
        '巧克力棒',
        '巧克力磚'
    ],
    '🍬': [
        '糖',
        ':candy:',
        'Lolly',
        'Sweet',
        '萬聖節',
        '糖果',
        '糖果紙'
    ],
    '🍭': [
        '棒棒糖',
        ':lollipop:',
        'Sucker',
        '糖果'
    ],
    '🍮': [
        '卡士達',
        ':custard:',
        'Creme Caramel',
        'Dessert',
        'Flan',
        'Pudding',
        '布丁',
        '甜點'
    ],
    '🍯': [
        '蜂蜜',
        ':honey_pot:',
        'Honey',
        'Pot',
        ':yellow:',
        '甜點',
        '蜂蜜罐'
    ],
    '🍼': [
        '奶瓶',
        ':baby_bottle:',
        'Bottle Feeding',
        '牛奶'
    ],
    '🥛': [
        '一杯牛奶',
        ':glass_of_milk:',
        'Milk',
        ':white:',
        '杯',
        '牛奶',
        '飲料'
    ],
    '☕': [
        '熱飲',
        ':hot_beverage:',
        'Coffee',
        'Espresso',
        'Hot Chocolate',
        'Tea',
        '咖啡',
        '星巴克',
        '茶',
        '飲料'
    ],
    '🍵': [
        '熱茶',
        ':green_tea:',
        'Green Tea',
        'Matcha',
        'Matcha Green Tea',
        ':green:',
        '無柄茶杯',
        '茶',
        '茶杯'
    ],
    '🍶': [
        '清酒',
        ':sake:',
        'Bottle',
        'Rice Wine',
        'Sake Bottle and Cup',
        '喝清酒',
        '酒'
    ],
    '🍾': [
        '洋酒',
        ':champagne:',
        'Celebration',
        'Champagne',
        'Sparkling Wine',
        '酒'
    ],
    '🍷': [
        '葡萄酒',
        ':wine_glass:',
        'Alcohol',
        'Red Wine',
        'Wine',
        '紅酒',
        '酒',
        '酒杯'
    ],
    '🍸': [
        '雞尾酒',
        ':cocktail_glass:',
        'Cocktail',
        'Martini',
        '酒',
        '酒杯',
        '馬提尼'
    ],
    '🍹': [
        '熱帶水果飲料',
        ':tropical_drink:',
        'Fruit Punch',
        'Tiki Drink',
        '果汁',
        '熱帶水果果汁'
    ],
    '🍺': [
        '啤酒',
        ':beer_mug:',
        'Beer',
        'Beer Stein',
        ':yellow:',
        '啤酒節',
        '酒'
    ],
    '🍻': [
        '乾杯吧',
        ':clinking_beer_mugs:',
        'Beers',
        'Cheers',
        '乾杯',
        '碰杯',
        '酒'
    ],
    '🥂': [
        '乾杯',
        ':clinking_glasses:',
        'Celebration',
        'Champagne Glasses',
        'Cheers',
        '慶祝',
        '碰杯',
        '舉杯'
    ],
    '🥃': [
        '威士忌杯',
        ':tumbler_glass:',
        'Bourbon',
        'Liquor',
        'Rum',
        'Whiskey',
        'Whisky',
        '威士忌',
        '烈酒',
        '玻璃杯',
        '酒杯'
    ],
    '🥤': [
        '杯子和吸管',
        ':cup_with_straw:',
        'Milkshake',
        'Smoothie',
        'Soda Pop',
        'Soft Drink',
        '吸管杯',
        '果汁',
        '水',
        '汽水',
        '飲料',
        '麥芽飲料'
    ],
    '🥢': [
        '筷子',
        ':chopsticks:'
    ],
    '🍽️': [
        '餐具',
        ':fork_and_knife_with_plate:',
        'Dinner',
        ':white:',
        ':gray:',
        ':grey:',
        '刀叉餐盤',
        '餐盤'
    ],
    '🍴': [
        '刀叉',
        ':fork_and_knife:',
        'Cutlery',
        'Knife And Fork',
        'Silverware',
        ':gray:',
        ':grey:',
        '午餐',
        '吃',
        '吃飯',
        '好吃',
        '早餐',
        '晚餐',
        '美味',
        '食物',
        '餐廳'
    ],
    '🥄': [
        '湯匙',
        ':spoon:',
        ':gray:',
        ':grey:',
        '吃',
        '餐具'
    ],
    '🧄': [
        '大蒜',
        ':garlic:',
        '調味',
        '調味料'
    ],
    '🧅': [
        '洋蔥',
        ':onion:',
        '調味',
        '調味料'
    ],
    '🧇': [
        '格子鬆餅',
        ':waffle:',
        '早餐',
        '楓糖',
        '無法決定',
        '猶豫不決',
        '鐵',
        '鬆餅'
    ],
    '🧆': [
        '油炸鷹嘴豆餅',
        ':falafel:',
        '肉丸',
        '雪蓮子',
        '鷹嘴豆'
    ],
    '🧈': [
        '奶油',
        ':butter:',
        '乳製品'
    ],
    '🦪': [
        '牡蠣',
        ':oyster:',
        '潛水',
        '珍珠'
    ],
    '🧃': [
        '鋁箔包',
        ':beverage_box:',
        'Juice Box',
        '吸管',
        '果汁',
        '甜',
        '飲料'
    ],
    '🧉': [
        '瑪黛茶',
        ':mate_drink:',
        'Chimarrão',
        'Cimarrón',
        'Yerba Mate',
        '飲料'
    ],
    '🫒': [
        '橄欖',
        ':olive:',
        ':green:',
        '食物'
    ],
    '🫐': [
        '藍莓',
        ':blueberries:',
        ':blue:',
        '水果',
        '漿果',
        '莓',
        '莓果',
        '食物'
    ],
    '🫑': [
        '甜椒',
        ':bell_pepper:',
        ':green:',
        '蔬菜',
        '辣椒',
        '青椒',
        '食物'
    ],
    '🫓': [
        '麵餅',
        ':flatbread:',
        '印度南餅',
        '圓麵餅',
        '扁麵包',
        '玉米麵包',
        '糕餅',
        '薄麵包',
        '食物',
        '餅',
        '麵包'
    ],
    '🫔': [
        '玉米粉蒸肉',
        ':tamale:',
        'Tamal',
        '捲餅',
        '食物',
        '墨西哥',
        '墨西哥粽'
    ],
    '🫕': [
        '涮製菜餚',
        ':fondue:',
        '乳酪',
        '巧克力',
        '滑雪',
        '瑞士',
        '融化',
        '起司',
        '起司火鍋',
        '鍋',
        '食物'
    ],
    '🧋': [
        '珍珠奶茶',
        ':boba:',
        'Boba',
        '台灣',
        '手搖',
        '珍奶',
        '珍珠',
        '茶',
        '食物',
        '飲料'
    ],
    '🧊': [
        '冰塊',
        ':ice_cube:',
        '冰',
        '冰山',
        '冷'
    ],
    '🫘': [
        '豆子',
        'Flatulence',
        ':beans:',
        'Coffee beans',
        'Spill the beans',
        '小',
        '腰子',
        '豆',
        '豆類',
        '食物'
    ],
    '🫗': [
        '倒出液體',
        ':puring_liquid:',
        'Pouring Drink',
        'Water',
        '倒',
        '倒空',
        '哎呀',
        '意外',
        '水',
        '流出',
        '流空',
        '灑出',
        '玻璃杯'
    ]
};
/*flags*/
emojis_language[lang][7] = {
    '🏁': [
        '終點旗',
        ':chequered_flag:',
        'Checkered Flag',
        'Grid Girl',
        'Racing Flag',
        ':black:',
        ':white:',
        '格子旗',
        '賽車'
    ],
    '🚩': [
        '三角旗',
        ':triangular_flag:',
        'Flag on Pole',
        'Red Flag',
        'Triangular Flag on Post',
        ':red:'
    ],
    '🎌': [
        '紀念日',
        ':crossed_flags:',
        'Two Flags',
        '半程',
        '旗',
        '日本',
        '盟友'
    ],
    '🏴': [
        '黑旗',
        ':black_flag:',
        'Waving Black Flag',
        ':black:',
        '揮黑旗'
    ],
    '🏳️': [
        '白旗',
        ':white_flag:',
        'Waving White Flag',
        ':white:',
        '搖白旗',
        '豎白旗'
    ],
    '🏳️‍🌈': [
        '彩虹旗',
        ':rainbow_flag:',
        'Pride Flag',
        'LGBT',
        'LGBTQIA+',
        'Gay',
        'Transgender',
        'Lesbian',
        'Asexual',
        'Queer',
        '同志',
        '跨性別',
        '雙性'
    ],
    '🏳️‍⚧️': [
        '跨性別旗',
        ':transgender_flag:',
        'Blue, Pink, and White Flag',
        'Trans Flag',
        'Blue',
        'Pink',
        '旗子',
        '變性'
    ],
    '🏴‍☠️': [
        '海盜旗',
        ':pirate_flag:',
        'Jolly Roger',
        ':black:',
        'Corsair',
        'Privateer',
        'Buccaneer',
        '寶藏',
        '掠奪',
        '海盜',
        '骷髏旗'
    ],
    '🇺🇳': [
        '旗子：聯合國',
        ':un:',
        'Flag: United Nations',
        '旗子'
    ],
    '🇪🇺': [
        '旗子：歐盟',
        ':eu:',
        'Flag: European Union',
        'EU Flag',
        '旗子'
    ],
    '🇦🇨': [
        '旗子：阿森松島',
        ':ac:',
        '旗子'
    ],
    '🇦🇩': [
        '旗子：安道爾',
        ':ad:',
        'Andorran Flag',
        '旗子'
    ],
    '🇦🇪': [
        '旗子：阿拉伯聯合大公國',
        ':ae:',
        'Emirati Flag',
        'UAE Flag',
        '旗子'
    ],
    '🇦🇫': [
        '旗子：阿富汗',
        ':af:',
        'Afghan Flag',
        '旗子'
    ],
    '🇦🇬': [
        '旗子：安地卡及巴布達',
        ':ag:',
        '旗子'
    ],
    '🇦🇮': [
        '旗子：安奎拉',
        ':ai:',
        'Anguillan Flag',
        '旗子'
    ],
    '🇦🇱': [
        '旗子：阿爾巴尼亞',
        ':al:',
        'Albanian Flag',
        '旗子'
    ],
    '🇦🇲': [
        '旗子：亞美尼亞',
        ':am:',
        'Armenia Flag',
        '旗子'
    ],
    '🇦🇴': [
        '旗子：安哥拉',
        ':ao:',
        'Angolan Flag',
        '旗子'
    ],
    '🇦🇶': [
        '旗子：南極洲',
        ':aq:',
        'Antarctic Flag',
        '旗子'
    ],
    '🇦🇷': [
        '旗子：阿根廷',
        ':ar:',
        'Argentinian Flag',
        '旗子'
    ],
    '🇦🇸': [
        '旗子：美屬薩摩亞',
        ':as:',
        'American Samoan Flag',
        '旗子'
    ],
    '🇦🇹': [
        '旗子：奧地利',
        ':at:',
        'Austrian Flag',
        '旗子'
    ],
    '🇦🇺': [
        '旗子：澳洲',
        ':au:',
        'Aussie Flag',
        'Australian Flag',
        '旗子'
    ],
    '🇦🇼': [
        '旗子：荷屬阿魯巴',
        ':aw:',
        'Aruban Flag',
        '旗子'
    ],
    '🇦🇽': [
        '旗子：奧蘭群島',
        ':ax:',
        'Åland Flag',
        '旗子'
    ],
    '🇦🇿': [
        '旗子：亞塞拜然',
        ':az:',
        'Azerbaijani Flag',
        '旗子'
    ],
    '🇧🇦': [
        '旗子：波士尼亞與赫塞哥維納',
        ':ba:',
        '旗子'
    ],
    '🇧🇧': [
        '旗子：巴貝多',
        ':bb:',
        'Barbadian Flag',
        'Bajan Flag',
        '旗子'
    ],
    '🇧🇩': [
        '旗子：孟加拉',
        ':bd:',
        'Bangladeshi Flag',
        '旗子'
    ],
    '🇧🇪': [
        '旗子：比利時',
        ':be:',
        'Belgian Flag',
        '旗子'
    ],
    '🇧🇫': [
        '旗子：布吉納法索',
        ':bf:',
        'Burkinabe Flag',
        '旗子'
    ],
    '🇧🇬': [
        '旗子：保加利亞',
        ':bg:',
        'Bulgarian Flag',
        '旗子'
    ],
    '🇧🇭': [
        '旗子：巴林',
        ':bh:',
        'Bahrani Flag',
        'Bahrainian Flag',
        '旗子'
    ],
    '🇧🇮': [
        '旗子：蒲隆地',
        ':bi:',
        'Burundian Flag',
        '旗子'
    ],
    '🇧🇯': [
        '旗子：貝南',
        ':bj:',
        'Beninese Flag',
        '旗子'
    ],
    '🇧🇱': [
        '旗子：聖巴瑟米',
        ':bl:',
        'Flag: St. Barthélemy',
        '旗子'
    ],
    '🇧🇲': [
        '旗子：百慕達',
        ':bm:',
        'Bermudan Flag',
        '旗子'
    ],
    '🇧🇳': [
        '旗子：汶萊',
        ':bn:',
        'Bruneian Flag',
        '旗子'
    ],
    '🇧🇴': [
        '旗子：玻利維亞',
        ':bo:',
        'Bolivian Flag',
        '旗子'
    ],
    '🇧🇶': [
        '旗子：荷蘭加勒比區',
        ':bq:',
        'Bonaire',
        '旗子'
    ],
    '🇧🇷': [
        '旗子：巴西',
        ':br:',
        'Brazilian Flag',
        '旗子'
    ],
    '🇧🇸': [
        '旗子：巴哈馬',
        ':bs:',
        'Bahamian Flag',
        '旗子'
    ],
    '🇧🇹': [
        '旗子：不丹',
        ':bt:',
        'Bhutanese Flag',
        '旗子'
    ],
    '🇧🇻': [
        '旗子：布威島',
        ':bv:',
        'Flag: Bouvet Island',
        '旗子'
    ],
    '🇧🇼': [
        '旗子：波札那',
        ':bw:',
        'Batswana Flag',
        '旗子'
    ],
    '🇧🇾': [
        '旗子：白俄羅斯',
        ':by:',
        'Belarusian Flag',
        '旗子'
    ],
    '🇧🇿': [
        '旗子：貝里斯',
        ':bz:',
        'Belizean Flag',
        '旗子'
    ],
    '🇨🇦': [
        '旗子：加拿大',
        'Canadian Flag',
        ':ca:',
        '旗子'
    ],
    '🇨🇨': [
        '旗子：科克斯（基靈）群島',
        ':cc:',
        '旗子'
    ],
    '🇨🇩': [
        '旗子：剛果（金夏沙）',
        ':cd:',
        '旗子'
    ],
    '🇨🇫': [
        '旗子：中非共和國',
        ':cf:',
        'Central African Flag',
        '旗子'
    ],
    '🇨🇬': [
        '旗子：剛果（布拉薩）',
        ':cg:',
        '旗子'
    ],
    '🇨🇭': [
        '旗子：瑞士',
        ':ch:',
        'Red Cross',
        'Swiss Flag',
        '旗子'
    ],
    '🇨🇮': [
        '旗子：象牙海岸',
        ':ci:',
        'Flag: Côte d’Ivoire',
        '旗子'
    ],
    '🇨🇰': [
        '旗子：庫克群島',
        ':ck:',
        'Cook Islander Flag',
        '旗子'
    ],
    '🇨🇱': [
        '旗子：智利',
        ':cl:',
        'Chilean Flag',
        '旗子'
    ],
    '🇨🇲': [
        '旗子：喀麥隆',
        ':cm:',
        'Cameroonian Flag',
        '旗子'
    ],
    '🇨🇳': [
        '旗子：中國',
        ':cn:',
        'Chinese Flag',
        '旗子'
    ],
    '🇨🇴': [
        '旗子：哥倫比亞',
        ':co:',
        'Colombian Flag',
        '旗子'
    ],
    '🇨🇵': [
        '旗子：克里派頓島',
        ':cp:',
        'Flag: Clipperton Island',
        '旗子'
    ],
    '🇨🇷': [
        '旗子：哥斯大黎加',
        ':cr:',
        'Costa Rican Flag',
        '旗子'
    ],
    '🇨🇺': [
        '旗子：古巴',
        ':cu:',
        'Cuban Flag',
        '旗子'
    ],
    '🇨🇻': [
        '旗子：維德角',
        ':cv:',
        'Cape Verdian Flag',
        '旗子'
    ],
    '🇨🇼': [
        '旗子：庫拉索',
        ':cw:',
        'Curaçaoan Flag',
        '旗子'
    ],
    '🇨🇽': [
        '旗子：聖誕島',
        ':cx:',
        'Christmas Island Flag',
        '旗子'
    ],
    '🇨🇾': [
        '旗子：賽普勒斯',
        ':cy:',
        'Cypriot Flag',
        '旗子'
    ],
    '🇨🇿': [
        '旗子：捷克',
        ':cz:',
        'Czech Flag',
        '旗子'
    ],
    '🇩🇪': [
        '旗子：德國',
        ':de:',
        'Deutsch Flag',
        'German Flag',
        '旗子'
    ],
    '🇩🇬': [
        '旗子：迪亞哥加西亞島',
        ':dg:',
        'Flag: Diego Garcia',
        '旗子'
    ],
    '🇩🇯': [
        '旗子：吉布地',
        ':dj:',
        'Djibouti Flag',
        'Djiboutian Flag',
        '旗子'
    ],
    '🇩🇰': [
        '旗子：丹麥',
        ':dk:',
        'Danish Flag',
        '旗子'
    ],
    '🇩🇲': [
        '旗子：多米尼克',
        ':dm:',
        '旗子'
    ],
    '🇩🇴': [
        '旗子：多明尼加共和國',
        ':do:',
        'Dom Rep Flag',
        'Dominican Flag',
        '旗子'
    ],
    '🇩🇿': [
        '旗子：阿爾及利亞',
        ':dz:',
        'Algerian Flag',
        '旗子'
    ],
    '🇪🇦': [
        '旗子：休達與梅利利亞',
        ':ea:',
        'Flag of Melilla',
        'Flag of Ceuta',
        'Flag: Ceuta & Melilla',
        '旗子'
    ],
    '🇪🇨': [
        '旗子：厄瓜多',
        ':ec:',
        'Ecuadorian Flag',
        '旗子'
    ],
    '🇪🇪': [
        '旗子：愛沙尼亞',
        ':ee:',
        'Estonian Flag',
        '旗子'
    ],
    '🇪🇬': [
        '旗子：埃及',
        ':eg:',
        'Egyptian Flag',
        '旗子'
    ],
    '🇪🇭': [
        '旗子：西撒哈拉',
        ':eh:',
        'Western Saharan Flag',
        '旗子'
    ],
    '🇪🇷': [
        '旗子：厄利垂亞',
        ':er:',
        'Eritrean Flag',
        '旗子'
    ],
    '🇪🇹': [
        '旗子：衣索比亞',
        ':et:',
        'Ethiopian Flag',
        '旗子'
    ],
    '🇪🇸': [
        '旗子：西班牙',
        ':es:',
        'Spanish Flag',
        '旗子'
    ],
    '🇫🇮': [
        '旗子：芬蘭',
        ':fi:',
        'Finnish Flag',
        '旗子'
    ],
    '🇫🇯': [
        '旗子：斐濟',
        ':fj:',
        'Fijian Flag',
        '旗子'
    ],
    '🇫🇰': [
        '旗子：福克蘭群島',
        ':fk:',
        'Falklander Flag',
        '旗子'
    ],
    '🇫🇲': [
        '旗子：密克羅尼西亞',
        ':fm:',
        'Micronesian Flag',
        '旗子'
    ],
    '🇫🇴': [
        '旗子：法羅群島',
        ':fo:',
        'Faroe Islander Flag',
        '旗子'
    ],
    '🇫🇷': [
        '旗子：法國',
        ':fr:',
        'French Flag',
        '旗子'
    ],
    '🇬🇦': [
        '旗子：加彭',
        ':ga:',
        'Gabonese Flag',
        '旗子'
    ],
    '🇬🇧': [
        '旗子：英國',
        ':gb:',
        'British Flag',
        'United Kingdom',
        'Union Jack',
        'UK',
        '旗子'
    ],
    '🏴󠁧󠁢󠁥󠁮󠁧󠁿': [
        '旗子：英格蘭',
        ':england:',
        'St Georges Cross',
        'English Flag',
        '旗子'
    ],
    '🏴󠁧󠁢󠁷󠁬󠁳󠁿': [
        '旗子：威爾斯',
        ':wales:',
        'Welsh Flag',
        'Red Dragon',
        'Baner Cymru',
        'Y Ddraig Goch',
        '旗子'
    ],
    '🏴󠁧󠁢󠁳󠁣󠁴󠁿': [
        '旗子：蘇格蘭',
        ':scotland:',
        'Scottish Flag',
        'St Andrews Cross',
        'Saltire',
        '旗子'
    ],
    '🇬🇩': [
        '旗子：格瑞那達',
        ':gd:',
        'Grenadian Flag',
        '旗子'
    ],
    '🇬🇪': [
        '旗子：喬治亞',
        ':ge:',
        'Georgian Flag',
        '旗子'
    ],
    '🇬🇫': [
        '旗子：法屬圭亞那',
        ':gf:',
        'French Guinean Flag',
        '旗子'
    ],
    '🇬🇬': [
        '旗子：根息',
        ':gg:',
        'Guernsey Flag',
        '旗子'
    ],
    '🇬🇭': [
        '旗子：迦納',
        ':gh:',
        'Ghanaian Flag',
        '旗子'
    ],
    '🇬🇮': [
        '旗子：直布羅陀',
        ':gi:',
        'Gibraltarian Flag',
        '旗子'
    ],
    '🇬🇱': [
        '旗子：格陵蘭',
        ':gl:',
        'Greenlandic Flag',
        '旗子'
    ],
    '🇬🇲': [
        '旗子：甘比亞',
        ':gm:',
        'Gambian Flag',
        '旗子'
    ],
    '🇬🇳': [
        '旗子：幾內亞',
        ':gn:',
        'Guinean Flag',
        '旗子'
    ],
    '🇬🇵': [
        '旗子：瓜地洛普',
        ':gp:',
        'Guadeloupean Flag',
        '旗子'
    ],
    '🇬🇶': [
        '旗子：赤道幾內亞',
        ':gq:',
        'Equatorial Guinean Flag',
        'Equatoguinean Flag',
        '旗子'
    ],
    '🇬🇷': [
        '旗子：希臘',
        ':gr:',
        'Greek Flag',
        '旗子'
    ],
    '🇬🇸': [
        '旗子：南喬治亞與南三明治群島',
        ':gs:',
        '旗子'
    ],
    '🇬🇹': [
        '旗子：瓜地馬拉',
        ':gt:',
        'Guatemalan Flag',
        '旗子'
    ],
    '🇬🇺': [
        '旗子：關島',
        ':gu:',
        'Guamanian Flag',
        'Chamorro Flag',
        '旗子'
    ],
    '🇬🇼': [
        '旗子：幾內亞比索',
        ':gw:',
        'Guinea-Bissau Flag',
        '旗子'
    ],
    '🇬🇾': [
        '旗子：蓋亞那',
        ':gy:',
        'Guyanese Flag',
        '旗子'
    ],
    '🇭🇰': [
        '旗子：中國香港特別行政區',
        ':hk:',
        'Hong Kong Flag',
        '旗子'
    ],
    '🇭🇲': [
        '旗子：赫德島及麥唐納群島',
        ':hm:',
        'Flag: Heard & McDonald Islands',
        '旗子'
    ],
    '🇭🇳': [
        '旗子：宏都拉斯',
        ':hn:',
        'Honduran Flag',
        '旗子'
    ],
    '🇭🇷': [
        '旗子：克羅埃西亞',
        ':hr:',
        'Croatian Flag',
        '旗子'
    ],
    '🇭🇹': [
        '旗子：海地',
        ':ht:',
        'Haitian Flag',
        '旗子'
    ],
    '🇭🇺': [
        '旗子：匈牙利',
        ':hu:',
        'Hungarian Flag',
        '旗子'
    ],
    '🇮🇨': [
        '旗子：加那利群島',
        ':ic:',
        '旗子'
    ],
    '🇮🇩': [
        '旗子：印尼',
        ':id:',
        'Indonesian Flag',
        '旗子'
    ],
    '🇮🇪': [
        '旗子：愛爾蘭',
        ':ie:',
        'Irish Flag',
        '旗子'
    ],
    '🇮🇱': [
        '旗子：以色列',
        ':il:',
        'Israeli Flag',
        '旗子'
    ],
    '🇮🇲': [
        '旗子：曼島',
        ':im:',
        'Manx Flag',
        '旗子'
    ],
    '🇮🇳': [
        '旗子：印度',
        ':in:',
        'Indian Flag',
        '旗子'
    ],
    '🇮🇴': [
        '旗子：英屬印度洋領地',
        ':io:',
        'British Indian Ocean Territory Flag',
        '旗子'
    ],
    '🇮🇶': [
        '旗子：伊拉克',
        ':iq:',
        'Iraqi Flag',
        '旗子'
    ],
    '🇮🇷': [
        '旗子：伊朗',
        ':ir:',
        'Iranian Flag',
        '旗子'
    ],
    '🇮🇸': [
        '旗子：冰島',
        ':is:',
        'Icelandic Flag',
        '旗子'
    ],
    '🇮🇹': [
        '旗子：義大利',
        ':it:',
        'Italian Flag',
        '旗子'
    ],
    '🇯🇪': [
        '旗子：澤西島',
        ':je:',
        'Jersey Flag',
        '旗子'
    ],
    '🇯🇲': [
        '旗子：牙買加',
        ':jm:',
        'Jamaican Flag',
        '旗子'
    ],
    '🇯🇴': [
        '旗子：約旦',
        ':jo:',
        'Jordanian Flag',
        '旗子'
    ],
    '🇯🇵': [
        '旗子：日本',
        ':jp:',
        'Japanese Flag',
        '旗子'
    ],
    '🇰🇪': [
        '旗子：肯亞',
        ':ke:',
        'Kenyan Flag',
        '旗子'
    ],
    '🇰🇬': [
        '旗子：吉爾吉斯',
        ':kg:',
        'Kyrgyzstani Flag',
        '旗子'
    ],
    '🇰🇭': [
        '旗子：柬埔寨',
        ':kh:',
        'Cambodian Flag',
        '旗子'
    ],
    '🇰🇮': [
        '旗子：吉里巴斯',
        ':ki:',
        'I-Kiribati Flag',
        '旗子'
    ],
    '🇰🇲': [
        '旗子：葛摩',
        ':km:',
        'Comoran Flag',
        '旗子'
    ],
    '🇰🇳': [
        '旗子：聖克里斯多福及尼維斯',
        ':kn:',
        '旗子'
    ],
    '🇰🇵': [
        '旗子：北韓',
        ':kp:',
        'North Korean Flag',
        '旗子'
    ],
    '🇰🇷': [
        '旗子：南韓',
        ':kr:',
        'South Korean Flag',
        '旗子'
    ],
    '🇰🇼': [
        '旗子：科威特',
        ':kw:',
        'Kuwaiti Flag',
        '旗子'
    ],
    '🇰🇾': [
        '旗子：開曼群島',
        ':ky:',
        'Caymanian Flag',
        '旗子'
    ],
    '🇰🇿': [
        '旗子：哈薩克',
        ':kz:',
        'Kazakhstani Flag',
        'Kazakh Flag',
        '旗子'
    ],
    '🇱🇦': [
        '旗子：寮國',
        ':la:',
        'Laotian Flag',
        'Lao Flag',
        '旗子'
    ],
    '🇱🇧': [
        '旗子：黎巴嫩',
        ':lb:',
        'Lebanese Flag',
        '旗子'
    ],
    '🇱🇨': [
        '旗子：聖露西亞',
        ':lc:',
        '旗子'
    ],
    '🇱🇮': [
        '旗子：列支敦斯登',
        ':lt:',
        'Liechtensteiner Flag',
        '旗子'
    ],
    '🇱🇰': [
        '旗子：斯里蘭卡',
        ':lk:',
        'Sri Lankan Flag',
        '旗子'
    ],
    '🇱🇷': [
        '旗子：賴比瑞亞',
        ':lr:',
        'Liberian Flag',
        '旗子'
    ],
    '🇱🇸': [
        '旗子：賴索托',
        ':ls:',
        'Basotho Flag',
        '旗子'
    ],
    '🇱🇹': [
        '旗子：立陶宛',
        ':lt:',
        'Lithuanian Flag',
        '旗子'
    ],
    '🇱🇺': [
        '旗子：盧森堡',
        ':lu:',
        'Luxembourger Flag',
        '旗子'
    ],
    '🇱🇻': [
        '旗子：拉脫維亞',
        ':lv:',
        'Latvian Flag',
        '旗子'
    ],
    '🇱🇾': [
        '旗子：利比亞',
        ':ly:',
        'Libyan Flag',
        '旗子'
    ],
    '🇲🇦': [
        '旗子：摩洛哥',
        ':ma:',
        'Moroccan Flag',
        '旗子'
    ],
    '🇲🇨': [
        '旗子：摩納哥',
        ':mc:',
        'Monégasque Flag',
        '旗子'
    ],
    '🇲🇩': [
        '旗子：摩爾多瓦',
        ':md:',
        'Moldovan Flag',
        '旗子'
    ],
    '🇲🇪': [
        '旗子：蒙特內哥羅',
        ':me:',
        'Montenegrin Flag',
        '旗子'
    ],
    '🇲🇫': [
        '旗子：法屬聖馬丁',
        ':mf:',
        'Flag: St. Martin',
        '旗子'
    ],
    '🇲🇬': [
        '旗子：馬達加斯加',
        ':mg:',
        'Madagascan Flag',
        '旗子'
    ],
    '🇲🇭': [
        '旗子：馬紹爾群島',
        ':mh:',
        'Marshallese Flag',
        '旗子'
    ],
    '🇲🇰': [
        '旗子：北馬其頓',
        ':mk:',
        'Macedonian Flag',
        '旗子'
    ],
    '🇲🇱': [
        '旗子：馬利',
        ':ml:',
        'Malian Flag',
        '旗子'
    ],
    '🇲🇲': [
        '旗子：緬甸',
        ':mm:',
        'Myanmarese Flag',
        'Flag For Burma',
        'Burmese Flag',
        '旗子'
    ],
    '🇲🇳': [
        '旗子：蒙古',
        ':mn:',
        'Mongolian Flag',
        '旗子'
    ],
    '🇲🇴': [
        '旗子：中國澳門特別行政區',
        ':mo:',
        'Macanese Flag',
        '旗子'
    ],
    '🇲🇵': [
        '旗子：北馬利安納群島',
        ':mp:',
        'Micronesian Flag',
        '旗子'
    ],
    '🇲🇶': [
        '旗子：馬丁尼克',
        ':mq:',
        'Snake Flag of Martinique',
        'Martiniquais Flag',
        '旗子'
    ],
    '🇲🇷': [
        '旗子：茅利塔尼亞',
        ':mr:',
        'Mauritanian Flag',
        '旗子'
    ],
    '🇲🇸': [
        '旗子：蒙哲臘',
        ':ms:',
        'Montserratian Flag',
        '旗子'
    ],
    '🇲🇹': [
        '旗子：馬爾他',
        ':mt:',
        'Maltese Flag',
        '旗子'
    ],
    '🇲🇺': [
        '旗子：模里西斯',
        ':mu:',
        'Mauritian Flag',
        '旗子'
    ],
    '🇲🇻': [
        '旗子：馬爾地夫',
        ':mv:',
        'Maldivian Flag',
        '旗子'
    ],
    '🇲🇼': [
        '旗子：馬拉威',
        ':mw:',
        'Malawian Flag',
        '旗子'
    ],
    '🇲🇽': [
        '旗子：墨西哥',
        ':mx:',
        'Mexican Flag',
        '旗子'
    ],
    '🇲🇾': [
        '旗子：馬來西亞',
        ':my:',
        'Malaysian Flag',
        '旗子'
    ],
    '🇲🇿': [
        '旗子：莫三比克',
        ':mz:',
        'Mozambican Flag',
        '旗子'
    ],
    '🇳🇦': [
        '旗子：納米比亞',
        ':na:',
        'Namibian Flag',
        '旗子'
    ],
    '🇳🇨': [
        '旗子：新喀里多尼亞',
        ':nc:',
        'New Caledonian Flag',
        '旗子'
    ],
    '🇳🇪': [
        '旗子：尼日',
        ':ne:',
        'Nigerien Flag',
        '旗子'
    ],
    '🇳🇫': [
        '旗子：諾福克島',
        ':nf:',
        'Norfolk Island Flag',
        '旗子'
    ],
    '🇳🇬': [
        '旗子：奈及利亞',
        ':ng:',
        'Nigerian Flag',
        '旗子'
    ],
    '🇳🇮': [
        '旗子：尼加拉瓜',
        ':ni:',
        'Nicaraguan Flag',
        '旗子'
    ],
    '🇳🇱': [
        '旗子：荷蘭',
        ':nl:',
        'Dutch Flag',
        'Holland',
        '旗子'
    ],
    '🇳🇴': [
        '旗子：挪威',
        ':no:',
        'Norwegian Flag',
        '旗子'
    ],
    '🇳🇵': [
        '旗子：尼泊爾',
        ':np:',
        'Nepalese Flag',
        '旗子'
    ],
    '🇳🇷': [
        '旗子：諾魯',
        ':nr:',
        'Nauruan Flag',
        '旗子'
    ],
    '🇳🇺': [
        '旗子：紐埃島',
        ':nu:',
        'Niuean Flag',
        '旗子'
    ],
    '🇳🇿': [
        '旗子：紐西蘭',
        ':nz:',
        'Kiwi Flag',
        '旗子'
    ],
    '🇴🇲': [
        '旗子：阿曼',
        ':om:',
        'Omani Flag',
        '旗子'
    ],
    '🇵🇦': [
        '旗子：巴拿馬',
        ':pa:',
        'Panamanian Flag',
        '旗子'
    ],
    '🇵🇪': [
        '旗子：秘魯',
        ':pe:',
        'Peruvian Flag',
        '旗子'
    ],
    '🇵🇫': [
        '旗子：法屬玻里尼西亞',
        ':pf:',
        'French Polynesian Flag',
        '旗子'
    ],
    '🇵🇬': [
        '旗子：巴布亞紐幾內亞',
        ':pg:',
        'PNG Flag',
        'Papua New Guinean Flag',
        '旗子'
    ],
    '🇵🇭': [
        '旗子：菲律賓',
        ':ph:',
        '旗子'
    ],
    '🇵🇰': [
        '旗子：巴基斯坦',
        ':pk:',
        'Pakistani Flag',
        '旗子'
    ],
    '🇵🇱': [
        '旗子：波蘭',
        ':pl:',
        'Polish Flag',
        '旗子'
    ],
    '🇵🇲': [
        '旗子：聖皮埃與密克隆群島',
        ':pm:',
        '旗子'
    ],
    '🇵🇳': [
        '旗子：皮特肯群島',
        ':pn:',
        '旗子'
    ],
    '🇵🇷': [
        '旗子：波多黎各',
        ':pr:',
        'Puerto Rican Flag',
        '旗子'
    ],
    '🇵🇸': [
        '旗子：巴勒斯坦自治區',
        ':ps:',
        'Palestine',
        '旗子'
    ],
    '🇵🇹': [
        '旗子：葡萄牙',
        ':pt:',
        'Portugese Flag',
        '旗子'
    ],
    '🇵🇼': [
        '旗子：帛琉',
        ':pw:',
        'Palauan Flag',
        '旗子'
    ],
    '🇵🇾': [
        '旗子：巴拉圭',
        ':py:',
        'Paraguayan Flag',
        '旗子'
    ],
    '🇶🇦': [
        '旗子：卡達',
        ':qa:',
        'Qatari Flag',
        '旗子'
    ],
    '🇷🇪': [
        '旗子：留尼旺',
        ':re:',
        'Réunionnais Flag',
        '旗子'
    ],
    '🇷🇴': [
        '旗子：羅馬尼亞',
        ':ro:',
        'Romanian Flag',
        '旗子'
    ],
    '🇷🇸': [
        '旗子：塞爾維亞',
        ':rs:',
        'Serbian Flag',
        '旗子'
    ],
    '🇷🇺': [
        '旗子：俄羅斯',
        ':ru:',
        'Russian Flag',
        '旗子'
    ],
    '🇷🇼': [
        '旗子：盧安達',
        ':rw:',
        'Rwandan Flag',
        '旗子'
    ],
    '🇸🇦': [
        '旗子：沙烏地阿拉伯',
        ':sa:',
        'Saudi Arabian Flag',
        '旗子'
    ],
    '🇸🇧': [
        '旗子：索羅門群島',
        ':sb:',
        'Solomon Islander Flag',
        '旗子'
    ],
    '🇸🇨': [
        '旗子：塞席爾',
        ':sc:',
        'Seychellois Flag',
        '旗子'
    ],
    '🇸🇩': [
        '旗子：蘇丹',
        ':sd:',
        'Sudanese Flag',
        '旗子'
    ],
    '🇸🇪': [
        '旗子：瑞典',
        ':se:',
        'Swedish Flag',
        '旗子'
    ],
    '🇸🇬': [
        '旗子：新加坡',
        ':sg:',
        'Singaporean Flag',
        '旗子'
    ],
    '🇸🇭': [
        '旗子：聖赫勒拿島',
        ':sh:',
        '旗子'
    ],
    '🇸🇮': [
        '旗子：斯洛維尼亞',
        ':si:',
        'Slovenian Flag',
        '旗子'
    ],
    '🇸🇯': [
        '旗子：挪威屬斯瓦巴及尖棉',
        ':sj:',
        '旗子'
    ],
    '🇸🇰': [
        '旗子：斯洛伐克',
        ':sk:',
        'Slovak Flag',
        'Slovakian Flag',
        '旗子'
    ],
    '🇨🇶': [
        '旗子：薩克島',
        ':sark:',
        'Sark Flag',
        'flag',
        '旗子'
    ],
    '🇸🇱': [
        '旗子：獅子山',
        ':sl:',
        'Sierra Leonean Flag',
        '旗子'
    ],
    '🇸🇲': [
        '旗子：聖馬利諾',
        ':sm:',
        'Sammarinese Flag',
        '旗子'
    ],
    '🇸🇳': [
        '旗子：塞內加爾',
        ':sn:',
        'Sengalese Flag',
        '旗子'
    ],
    '🇸🇴': [
        '旗子：索馬利亞',
        ':so:',
        'Somalian Flag',
        '旗子'
    ],
    '🇸🇷': [
        '旗子：蘇利南',
        ':sr:',
        'Surinamer Flag',
        '旗子'
    ],
    '🇸🇸': [
        '旗子：南蘇丹',
        ':ss:',
        'South Sudanese Flag',
        '旗子'
    ],
    '🇸🇹': [
        '旗子：聖多美普林西比',
        ':st:',
        '旗子'
    ],
    '🇸🇻': [
        '旗子：薩爾瓦多',
        ':sv:',
        'El Salvadoran Flag',
        '旗子'
    ],
    '🇸🇽': [
        '旗子：荷屬聖馬丁',
        ':sx:',
        '旗子'
    ],
    '🇸🇾': [
        '旗子：敘利亞',
        ':sy:',
        'Syrian Flag',
        '旗子'
    ],
    '🇸🇿': [
        '旗子：史瓦帝尼',
        ':sz:',
        'Eswatini Flag',
        '旗子'
    ],
    '🇹🇦': [
        '旗子：特里斯坦達庫尼亞群島',
        ':ta:',
        '旗子'
    ],
    '🇹🇨': [
        '旗子：土克斯及開科斯群島',
        ':tc:',
        '旗子'
    ],
    '🇹🇩': [
        '旗子：查德',
        ':td:',
        'Chadian Flag',
        '旗子'
    ],
    '🇹🇫': [
        '旗子：法屬南部屬地',
        ':tf:',
        'French Southern Lands Flag',
        '旗子'
    ],
    '🇹🇬': [
        '旗子：多哥',
        ':tg:',
        'Togolese Flag',
        '旗子'
    ],
    '🇹🇭': [
        '旗子：泰國',
        ':th:',
        'Thai Flag',
        '旗子'
    ],
    '🇹🇯': [
        '旗子：塔吉克',
        ':tj:',
        'Tajik Flag',
        '旗子'
    ],
    '🇹🇰': [
        '旗子：托克勞群島',
        ':tk:',
        'Tokelauan Flag',
        '旗子'
    ],
    '🇹🇱': [
        '旗子：東帝汶',
        ':tl:',
        'Timor-Leste Flag',
        'East Timorese Flag',
        '旗子'
    ],
    '🇹🇲': [
        '旗子：土庫曼',
        ':tm:',
        'Turkmen Flag',
        '旗子'
    ],
    '🇹🇳': [
        '旗子：突尼西亞',
        ':tn:',
        'Tunisian Flag',
        '旗子'
    ],
    '🇹🇴': [
        '旗子：東加',
        ':to:',
        'Tongan Flag',
        '旗子'
    ],
    '🇹🇷': [
        '旗子：土耳其',
        ':tr:',
        'Turkish Flag',
        '旗子'
    ],
    '🇹🇹': [
        '旗子：千里達及托巴哥',
        ':tt:',
        '旗子'
    ],
    '🇹🇻': [
        '旗子：吐瓦魯',
        ':tv:',
        'Tuvaluan Flag',
        '旗子'
    ],
    '🇹🇼': [
        '旗子：台灣',
        ':tw:',
        'Taiwanese Flag',
        '旗子'
    ],
    '🇹🇿': [
        '旗子：坦尚尼亞',
        ':tz:',
        'Tanzanian Flag',
        '旗子'
    ],
    '🇺🇦': [
        '旗子：烏克蘭',
        ':ua:',
        'Ukrainian Flag',
        '旗子'
    ],
    '🇺🇬': [
        '旗子：烏干達',
        ':ug:',
        'Ugandan Flag',
        '旗子'
    ],
    '🇺🇲': [
        '旗子：美國本土外小島嶼',
        ':um:',
        '旗子'
    ],
    '🇺🇸': [
        '旗子：美國',
        ':us:',
        'American Flag',
        'USA Flag',
        '旗子'
    ],
    '🇺🇾': [
        '旗子：烏拉圭',
        ':uy:',
        'Uruguayan Flag',
        '旗子'
    ],
    '🇺🇿': [
        '旗子：烏茲別克',
        ':uz:',
        'Uzbekistani Flag',
        'Uzbek Flag',
        '旗子'
    ],
    '🇻🇦': [
        '旗子：梵蒂岡',
        ':va:',
        'Vanticanien Flag',
        '旗子'
    ],
    '🇻🇨': [
        '旗子：聖文森及格瑞那丁',
        ':vc:',
        '旗子'
    ],
    '🇻🇪': [
        '旗子：委內瑞拉',
        ':ve:',
        'Venezuelan Flag',
        '旗子'
    ],
    '🇻🇬': [
        '旗子：英屬維京群島',
        ':vg:',
        'British Virgin Islander Flag',
        '旗子'
    ],
    '🇻🇮': [
        '旗子：美屬維京群島',
        ':vi:',
        'US Virgin Islander Flag',
        '旗子'
    ],
    '🇻🇳': [
        '旗子：越南',
        ':vn:',
        'Vietnamese Flag',
        '旗子'
    ],
    '🇻🇺': [
        '旗子：萬那杜',
        ':vu:',
        'Ni-Vanuatu Flag',
        '旗子'
    ],
    '🇼🇫': [
        '旗子：瓦利斯群島和富圖那群島',
        ':wf:',
        '旗子'
    ],
    '🇼🇸': [
        '旗子：薩摩亞',
        ':ws:',
        'Samoan Flag',
        '旗子'
    ],
    '🇽🇰': [
        '旗子：科索沃',
        ':xk:',
        'Kosovar Flag',
        '旗子'
    ],
    '🇾🇪': [
        '旗子：葉門',
        ':ye:',
        'Yemeni Flag',
        '旗子'
    ],
    '🇾🇹': [
        '旗子：馬約特島',
        ':yt:',
        'Mayotte Flag',
        '旗子'
    ],
    '🇿🇦': [
        '旗子：南非',
        ':za:',
        'South African Flag',
        '旗子'
    ],
    '🇿🇲': [
        '旗子：尚比亞',
        ':zm:',
        'Zambian Flag',
        '旗子'
    ],
    '🇿🇼': [
        '旗子：辛巴威',
        ':zw:',
        'Zimbabwean Flag',
        'Zim Flag',
        '旗子'
    ]
};
/*sports*/
emojis_language[lang][8] = {
    '🧗{{skin_tone}}‍♂️': [
        '攀岩男子',
        ':man_climbing:',
        ':climbing:',
        'Male Rock Climber',
        'Man Climber',
        ':man:'
    ],
    '🧗{{skin_tone}}‍♀️': [
        '攀岩女子',
        ':woman_climbing:',
        ':climbing:',
        'Female Rock Climber',
        'Woman Climber',
        ':woman:'
    ],
    '🧗{{skin_tone}}': [
        '攀岩的人',
        ':person_climbing:',
        ':climbing:',
        'Person Rock Climber',
        'Person Climber',
        ':person:',
        '攀岩',
        '攀岩者',
        '攀爬',
        '爬山'
    ],
    '🏇{{skin_tone}}': [
        '賽馬',
        ':horse_racing:',
        'Horse Race',
        'Jockey',
        '馬',
        '騎馬'
    ],
    '⛷️': [
        '滑雪者',
        ':skier:',
        'ski',
        'snow',
        '滑雪'
    ],
    '🏂{{skin_tone}}': [
        '滑雪板',
        ':snowboarder:',
        '滑雪'
    ],
    '🏌{{skin_tone}}‍♂️': [
        '男生打高爾夫',
        ':man_golfer:',
        ':golfer:',
        ':man:',
        '男',
        '高爾夫'
    ],
    '🏌{{skin_tone}}‍♀️': [
        '女生打高爾夫',
        ':woman_golfer:',
        ':golfer:',
        ':woman:',
        '女',
        '高爾夫',
        '高爾夫練習場'
    ],
    '🏌{{skin_tone}}': [
        '打高爾夫',
        ':person_golfer:',
        ':golfer:',
        ':person:',
        '人物',
        '小白球',
        '揮桿',
        '進洞',
        '運動',
        '高爾夫',
        '高爾夫練習場'
    ],
    '🏄{{skin_tone}}‍♂️': [
        '男生衝浪',
        ':man_surfer:',
        ':surfer:',
        ':man:',
        '男',
        '衝浪'
    ],
    '🏄{{skin_tone}}‍♀️': [
        '女生衝浪',
        ':woman_surfer:',
        ':surfer:',
        ':woman:',
        '女',
        '衝浪',
        '衝浪女'
    ],
    '🛶': [
        '獨木舟',
        ':canoe:',
        'Sports',
        'Boat',
        '船'
    ],
    '🛹': [
        '滑板',
        ':skateboard:',
        'Sports',
        'board',
        'skate',
        'skater',
        'wheels',
        '直排輪'
    ],
    '🏄{{skin_tone}}': [
        '衝浪',
        ':person_surfer:',
        ':surfer:',
        ':person:',
        '人物',
        '水上運動',
        '海',
        '海灘',
        '衝浪板',
        '衝浪者',
        '運動'
    ],
    '🚣{{skin_tone}}‍♂️': [
        '男生划船',
        ':man_rowing_boat:',
        ':rowing_boat:',
        ':man:',
        '划船',
        '男'
    ],
    '🚣{{skin_tone}}‍♀️': [
        '女生划船',
        ':woman_rowing_boat:',
        ':rowing_boat:',
        ':woman:',
        '划船',
        '女'
    ],
    '🚣{{skin_tone}}': [
        '划艇',
        ':person_rowing_boat:',
        ':rowing_boat:',
        ':person:',
        '人物',
        '划船',
        '小船',
        '碧潭',
        '船槳',
        '運動'
    ],
    '🏊{{skin_tone}}‍♂️': [
        '男生游泳',
        ':man_swimming:',
        ':swimming:',
        'Man Swimmer',
        ':man:',
        '游泳',
        '男'
    ],
    '🏊{{skin_tone}}‍♀️': [
        '女生游泳',
        ':woman_swimming:',
        ':swimming:',
        'Woman Swimmer',
        ':woman:',
        '女',
        '游泳',
        '運動'
    ],
    '🏊{{skin_tone}}': [
        '游泳',
        ':person_swimming:',
        ':swimming:',
        'Person Swimmer',
        ':person:',
        '人物',
        '泳者',
        '游泳選手',
        '自由式',
        '運動',
        '鐵人三項'
    ],
    '⛹{{skin_tone}}‍♂️': [
        '男生打球',
        ':man_bouncing_ball:',
        ':bouncing_ball:',
        'Man Basketball Player',
        ':man:',
        '球',
        '男'
    ],
    '⛹{{skin_tone}}‍♀️': [
        '女生打球',
        ':woman_bouncing_ball:',
        ':boucing_ball:',
        'Woman Basketball Player',
        ':woman:',
        '女',
        '打籃球',
        '玩彈力球',
        '球'
    ],
    '⛹{{skin_tone}}': [
        '打球',
        ':person_bouncing_ball:',
        ':boucing_ball:',
        'Person Basketball Player',
        ':person:',
        '人物',
        '比賽',
        '球',
        '籃球',
        '罰球',
        '運動',
        '運動員',
        '運球',
        '選手'
    ],
    '🏋{{skin_tone}}‍♂️': [
        '男生舉重',
        ':man_lifting_weights:',
        ':lifting_weights:',
        'Man Weightlifter',
        ':man:',
        '男',
        '舉重'
    ],
    '🏋{{skin_tone}}‍♀️': [
        '女生舉重',
        ':woman_lifting_weights:',
        ':lifting_weights:',
        'Woman Weightlifter',
        ':woman:',
        '女',
        '舉重',
        '鍛鍊'
    ],
    '🏋{{skin_tone}}': [
        '舉重',
        ':person_lifting_weights:',
        ':lifting_weights:',
        'Person Weightlifter',
        ':person:',
        '人物',
        '健身',
        '槓片',
        '槓鈴',
        '運動',
        '重訓',
        '重量訓練'
    ],
    '🚴{{skin_tone}}‍♂️': [
        '男自行車手',
        ':man_biking:',
        ':biking:',
        'Man Cyclist',
        'Male Cyclist',
        ':man:',
        '男',
        '腳踏車',
        '自行車',
        '騎車'
    ],
    '🚴{{skin_tone}}‍♀️': [
        '女自行車手',
        ':woman_biking:',
        ':biking:',
        'Woman Cyclist',
        'Female Cyclist',
        ':woman:',
        '女',
        '腳踏車',
        '自行車',
        '騎腳踏車',
        '騎車'
    ],
    '🚴{{skin_tone}}': [
        '騎自行車',
        ':person_biking:',
        ':biking:',
        'Person Cyclist',
        ':person:',
        '單車',
        '腳踏車',
        '自由車',
        '自行車',
        '自行車騎士',
        '運動',
        '鐵馬',
        '騎登山車',
        '騎車'
    ],
    '🚵{{skin_tone}}‍♂️': [
        '男登山車手',
        ':man_mountain_bike:',
        ':mountain_bike:',
        'Man Mountain Biker',
        ':man:',
        '男',
        '登山車'
    ],
    '🚵{{skin_tone}}‍♀️': [
        '女登山車手',
        ':woman_mountain_bike:',
        ':mountain_bike:',
        'Woman Mountain Biker',
        ':woman:',
        '女',
        '登山車'
    ],
    '🚵{{skin_tone}}': [
        '騎登山車',
        ':person_mountain_bike:',
        ':mountain_bike:',
        'Person Mountain Biker',
        ':person:',
        '單車',
        '登山車',
        '腳踏車',
        '自行車',
        '自行車騎士',
        '運動',
        '鐵馬',
        '騎自行車',
        '騎車'
    ],
    '🤸{{skin_tone}}‍♂️': [
        '男生側翻',
        ':man_cartwheeling:',
        ':cartwheeling:',
        'Man Doing Cartwheel',
        ':man:',
        '倒立',
        '活潑',
        '筋斗',
        '翻跟斗',
        '興奮',
        '跟斗',
        '運動',
        '運動員',
        '開心',
        '體操'
    ],
    '🤸{{skin_tone}}‍♀️': [
        '女生側翻',
        ':woman_cartwheeling:',
        ':cartwheeling:',
        'Woman Doing Cartwheel',
        ':woman:',
        '倒立',
        '活潑',
        '筋斗',
        '翻跟斗',
        '興奮',
        '跟斗',
        '運動',
        '運動員',
        '開心',
        '體操'
    ],
    '🤸{{skin_tone}}': [
        '側翻',
        ':person_cartwheeling:',
        ':cartwheeling:',
        'Person Doing Cartwheel',
        ':person:',
        '倒立',
        '活潑',
        '筋斗',
        '興奮',
        '跟斗',
        '運動',
        '運動員',
        '開心',
        '體操'
    ],
    '🤼{{skin_tone}}‍♂️': [
        '男子摔角',
        ':men_wrestling:',
        ':wrestling:',
        'Wrestling',
        'Wrestlers',
        ':man:',
        '單挑',
        '拼了',
        '搏鬥',
        '摔角',
        '比賽',
        '競賽',
        '角力',
        '運動員',
        '釘孤枝'
    ],
    '🤼{{skin_tone}}‍♀️': [
        '女子摔角',
        ':women_wrestling:',
        ':wrestling:',
        'Wrestling',
        'Wrestlers',
        ':woman:',
        '單挑',
        '拼了',
        '搏鬥',
        '摔角',
        '比賽',
        '競賽',
        '角力',
        '運動員',
        '釘孤枝'
    ],
    '🤼{{skin_tone}}': [
        '摔角手',
        ':people_wrestling:',
        ':wrestling:',
        'Wrestling',
        'Wrestlers',
        ':person:',
        '單挑',
        '拼了',
        '搏鬥',
        '摔角',
        '比賽',
        '競賽',
        '角力',
        '運動員',
        '釘孤枝'
    ],
    '🤽{{skin_tone}}‍♂️': [
        '男生打水球',
        ':man_playing_water_polo:',
        ':playing_water_polo:',
        ':man:',
        '人物',
        '水球',
        '游泳',
        '男',
        '運動'
    ],
    '🤽{{skin_tone}}‍♀️': [
        '女生打水球',
        ':woman_playing_water_polo:',
        ':playing_water_polo:',
        ':woman:',
        '人物',
        '女',
        '水球',
        '游泳',
        '運動'
    ],
    '🤽{{skin_tone}}': [
        '水球運動',
        ':person_playing_water_polo:',
        ':playing_water_polo:',
        ':person:',
        '人物',
        '水上',
        '水球',
        '游泳',
        '運動'
    ],
    '🤾{{skin_tone}}‍♂️': [
        '男生打手球',
        ':man_playing_handball:',
        ':playing_handball:',
        ':man:',
        '手球',
        '男'
    ],
    '🤾{{skin_tone}}‍♀️': [
        '女生打手球',
        ':woman_playing_handball:',
        ':playing_handball:',
        ':woman:',
        '丟球',
        '人物',
        '女',
        '手球',
        '扔',
        '投擲',
        '接',
        '運動',
        '運動員'
    ],
    '🤾{{skin_tone}}': [
        '手球',
        ':person_playing_handball:',
        ':playing_handball:',
        ':person:',
        '丟球',
        '人物',
        '扔',
        '投擲',
        '接',
        '球類',
        '運動',
        '運動員'
    ],
    '🤹{{skin_tone}}‍♂️': [
        '男生玩雜耍',
        ':man_juggling:',
        ':juggling:',
        'Male Juggler',
        ':man:',
        '人物',
        '多才多藝',
        '平衡',
        '男',
        '表演',
        '雜耍'
    ],
    '🤹{{skin_tone}}‍♀️': [
        '女生玩雜耍',
        ':woman_juggling:',
        ':juggling:',
        'Female Juggler',
        ':woman:',
        '多工處理',
        '女',
        '雜耍'
    ],
    '🤹{{skin_tone}}': [
        '雜耍',
        ':person_juggling:',
        ':juggling:',
        'Person Juggler',
        ':person:',
        '人物',
        '多才多藝',
        '平衡',
        '平衡感',
        '技藝',
        '特技',
        '表演'
    ],
    '🧘{{skin_tone}}‍♂️': [
        '盤坐男子',
        ':man_lotus_position:',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Cross legged',
        'Yoga',
        ':man:'
    ],
    '🧘{{skin_tone}}‍♀️': [
        '盤坐女子',
        ':woman_lotus_position:',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Cross legged',
        'Yoga',
        ':woman:'
    ],
    '🧘{{skin_tone}}': [
        '盤坐',
        ':person_lotus:_position',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Cross legged',
        'Yoga',
        ':person:',
        '冥想',
        '打坐',
        '放鬆',
        '瑜珈',
        '盤腿',
        '蓮花座',
        '靜坐'
    ],
    '🏃{{skin_tone}}‍♂️': [
        '男跑者',
        ':man_running:',
        ':running:',
        ':man:',
        '男',
        '跑',
        '馬拉松'
    ],
    '🏃{{skin_tone}}‍♀️': [
        '女跑者',
        ':woman_running:',
        ':running:',
        ':woman:',
        '女',
        '跑',
        '馬拉松'
    ],
    '🏃{{skin_tone}}': [
        '跑者',
        ':person_running:',
        ':running:',
        ':person:',
        '人物',
        '快跑',
        '移動',
        '衝',
        '跑步',
        '跑過來',
        '跑馬拉松',
        '速度'
    ],
    '🏃{{skin_tone}}‍♂️‍➡️': [
        '男跑者：面右',
        ':man_running_facing_right:',
        ':running:',
        ':man:',
        '男',
        '男跑者',
        '跑',
        '面右',
        '馬拉松'
    ],
    '🧑{{skin_tone}}‍🩰': [
        '芭蕾舞者',
        ':ballet_dancer:',
        'ballet',
        'dancer',
        '舞者',
        '芭蕾'
    ],
    '🏃{{skin_tone}}‍♀️‍➡️': [
        '女跑者：面右',
        'woman_running_facing_right:',
        ':running:',
        ':woman:',
        '女',
        '女跑者',
        '跑',
        '面右',
        '馬拉松'
    ],
    '🏃{{skin_tone}}‍➡️': [
        '跑者：面右',
        ':person_running_facing_right:',
        ':running:',
        ':person:',
        '人物',
        '快跑',
        '移動',
        '衝',
        '跑步',
        '跑者',
        '跑過來',
        '跑馬拉松',
        '速度',
        '面右'
    ],
    '🕺{{skin_tone}}': [
        '男人跳著舞',
        ':man_dancing:',
        ':dancing:',
        ':man:',
        '佛朗明哥舞',
        '去跳舞',
        '探戈',
        '男',
        '男舞者',
        '舞',
        '莎莎舞',
        '跳',
        '跳舞'
    ],
    '💃{{skin_tone}}': [
        '舞者',
        ':woman_dancing:',
        ':dancing:',
        ':woman:',
        '佛羅明哥',
        '女舞者',
        '探戈',
        '跳舞',
        '跳舞去'
    ],
    '🤺': [
        '西洋劍',
        ':person_fencing:',
        'Fancer',
        ':fencing:',
        '擊劍',
        '運動'
    ],
    '🏆': [
        '獎盃',
        ':trophy:',
        'Championship',
        'Winner',
        ':gold:',
        ':yellow:',
        '冠軍',
        '勝利',
        '獎座',
        '獲勝',
        '競賽',
        '贏了'
    ],
    '🏅': [
        '獎牌',
        ':sports_medal:',
        ':medal:',
        ':gold:',
        ':yellow:',
        '獲勝',
        '金牌'
    ],
    '🥇': [
        '金牌',
        ':first_place_medal:',
        ':gold_medal:',
        'First Place Medal',
        'Gold Medal',
        ':yellow:',
        ':gold:',
        '冠軍',
        '第一名'
    ],
    '🥈': [
        '銀牌',
        ':second_place_medal:',
        ':silver_medal:',
        'Second Place Medal',
        'Silver Medal',
        ':gray:',
        ':grey:',
        ':silver:',
        '亞軍',
        '第二名'
    ],
    '🥉': [
        '銅牌',
        ':third_place_medal:',
        ':bronze_medal:',
        'Third Place Medal',
        'Bronze Medal',
        ':brown:',
        ':bronze:',
        '季軍',
        '第三名'
    ],
    '⚽': [
        '足球',
        ':football:',
        'Soccer',
        ':white:',
        ':black:',
        '球',
        '運動'
    ],
    '⚾': [
        '棒球',
        ':baseball:',
        'Softball',
        ':white:',
        '打球',
        '球',
        '運動'
    ],
    '🥎': [
        '壘球',
        ':softball:',
        ':yellow:',
        '低手',
        '手套',
        '球',
        '運動'
    ],
    '🏀': [
        '籃球',
        ':basketball:',
        ':orange:',
        'Basketball and Hoop',
        '球'
    ],
    '🏐': [
        '排球',
        ':volleyball:',
        ':white:',
        '球',
        '球賽'
    ],
    '🏈': [
        '美式足球',
        ':american_football:',
        'Football',
        'Gridiron',
        'Superbowl',
        ':brown:',
        '球',
        '超級盃'
    ],
    '🏉': [
        '橄欖球',
        ':rugby:',
        'Football',
        'League',
        'Rugby',
        'Union',
        '球',
        '美式足球'
    ],
    '🎾': [
        '網球',
        ':tennis:',
        ':ball:',
        'Ball',
        'Racket',
        'Racquet',
        ':yellow:',
        '球',
        '球拍',
        '運動'
    ],
    '🥏': [
        '飛盤',
        ':flying_disk:',
        'Frisbee',
        '極限'
    ],
    '🎳': [
        '保齡球',
        ':bowling:',
        'Pins',
        'Skittles',
        'Ten Pin Bowling',
        '全倒',
        '球'
    ],
    '🏏': [
        '板球',
        ':cricket:',
        'Bat',
        'Ball',
        '球'
    ],
    '🏑': [
        '曲棍球',
        ':field_hockey:',
        'Ball',
        'Stick',
        '曲棍球桿',
        '球'
    ],
    '🏒': [
        '冰上曲棍球',
        ':ice_hockey:',
        'Ball',
        'Stick',
        '球'
    ],
    '🥍': [
        '袋棍球',
        ':lacrosse:',
        'Ball',
        'Stick',
        ':red:',
        '得分',
        '球',
        '球桿',
        '球棍',
        '運動',
        '長曲棍球'
    ],
    '🏓': [
        '桌球',
        ':ping_pong:',
        ':table_tennis:',
        'Table Tennis',
        'Ball',
        'Paddle',
        '乒乒',
        '乒乓',
        '乒乓球',
        '球',
        '球拍'
    ],
    '🏸': [
        '羽毛球',
        ':badminton:',
        'Shuttlecock',
        'Racquet',
        '球',
        '羽球'
    ],
    '🥊': [
        '拳擊手套',
        ':boxing_glove:',
        ':red:',
        '手套',
        '拳擊',
        '競技',
        '運動'
    ],
    '🥋': [
        '道服',
        ':martial_arts_uniform:',
        ':judo:',
        ':karate:',
        ':kung_fu:',
        'Judo',
        'Karate',
        'Kung fu',
        '柔道',
        '武術',
        '空手道',
        '競技',
        '跆拳道',
        '運動'
    ],
    '⛳': [
        '高爾夫',
        ':flag_in_hole:',
        ':golf_flag:',
        'Golf Flag',
        '旗桿'
    ],
    '⛸️': [
        '溜冰鞋',
        ':ice_skate:',
        'Skating',
        '溜冰',
        '滑冰'
    ],
    '🎣': [
        '釣魚',
        ':fishing:',
        'Pole',
        'Fish',
        'Fishing Rod',
        '釣竿',
        '釣魚竿'
    ],
    '🎽': [
        '運動服',
        ':running_shirt:',
        'Singlet',
        'Sash',
        '運動',
        '運動衫',
        '飾帶'
    ],
    '🎿': [
        '滑雪',
        ':skis:',
        'Skiing',
        'Boot'
    ],
    '🛷': [
        '雪橇',
        ':sled:',
        '平底雪橇',
        '滑雪橇'
    ],
    '🥌': [
        '冰石壺',
        ':curling_stone:',
        '冰上溜石',
        '冰壺',
        '石塊',
        '石頭',
        '遊戲'
    ],
    '🎯': [
        '命中',
        ':direct_hit:',
        'Archery',
        'Bullseye',
        'Darts',
        '正中紅心'
    ],
    '🎱': [
        '撞球',
        ':pool_8_ball:',
        'Cue Ball',
        'Snooker',
        'Billiards',
        ':black:',
        '8',
        '八',
        '八號球',
        '球'
    ],
    '🎮': [
        '電玩',
        ':video_game_controller:',
        ':playstation:',
        ':xbox:',
        'Playstation',
        'Xbox',
        'Gamepad',
        'Wii U',
        '遙控器',
        '電動'
    ],
    '♟️': [
        '卒',
        ':black_chess_pawn:',
        ':black:',
        '戰略',
        '棋子',
        '鬥智'
    ],
    '🏹': [
        '弓箭',
        ':arch:',
        'Arch',
        '射手',
        '射手座',
        '射箭'
    ],
    '🥅': [
        '球門',
        ':goal_net:',
        '球網',
        '運動'
    ],
    '🀄': [
        '紅中',
        ':mahjong:',
        'Mahjong',
        'Mahjong Tile',
        '中',
        'Mahjong Tile Red Dragon',
        '麻將'
    ],
    '🎴': [
        '花牌',
        ':flower_playing_cards:',
        'Deck Of Cards',
        'Hanafuda',
        'Hwatu',
        'Playing Cards',
        '花鬥'
    ]
};
/*travel and places*/
emojis_language[lang][9] = {
    '🚂': [
        '蒸汽火車',
        ':steam_train:',
        'Steam Train',
        'Railway Locomotive',
        '火車'
    ],
    '🚃': [
        '有軌電車',
        ':railway_car:',
        'Railcar',
        'Railroad Car',
        'Railway Carriage',
        'Railway Wagon',
        '軌道電車'
    ],
    '🚄': [
        '高鐵',
        ':high_speed_train:',
        '新幹線',
        '火車'
    ],
    '🚅': [
        '高鐡車頭',
        ':bullet_train:',
        'Shinkansen',
        'High-Speed Train with Bullet Nose',
        '子彈列車',
        '火車',
        '高鐵'
    ],
    '🚆': [
        '火車',
        ':train:',
        '到站',
        '鐵道'
    ],
    '🚇': [
        '地鐵',
        ':underground:',
        'Tube',
        'Metro',
        'Subway',
        '捷運'
    ],
    '🚈': [
        '輕軌',
        ':light_rail:',
        'Train',
        '抵達',
        '捷運',
        '火車',
        '鐵道'
    ],
    '🚊': [
        '路面電車',
        ':tram:',
        '捷運',
        '軌道電車'
    ],
    '🚝': [
        '單軌',
        ':monorail:',
        'Train',
        '火車'
    ],
    '🚞': [
        '山區鐵路',
        ':mountain_railway:',
        'Funicular',
        'Train And Mountain',
        '火車'
    ],
    '🚋': [
        '電纜車',
        ':tram_car:',
        '電車'
    ],
    '🚌': [
        '公車',
        ':bus:',
        'Coach',
        '公共汽車'
    ],
    '🚍': [
        '公共汽車',
        ':front_of_bus:',
        'Front Of Bus',
        '公車'
    ],
    '🚎': [
        '無軌電車',
        ':trolleybus:',
        'Electical Bus',
        '公車',
        '電動巴士'
    ],
    '🚐': [
        '小型巴士',
        ':minibus:',
        'Minivan',
        'People-Mover',
        '小巴'
    ],
    '🚑': [
        '救護車',
        ':ambulance:'
    ],
    '🚒': [
        '消防車',
        ':fire_engine:',
        'Fire Department',
        'Fire Truck'
    ],
    '🚓': [
        '警車',
        ':police_car:',
        'Cop Car',
        'Side Of Police Car'
    ],
    '🚔': [
        '警察車',
        ':front_of_police_car:',
        'Front of Police Car',
        'Cop Car',
        '警車'
    ],
    '🚕': [
        '計程車',
        ':taxi:',
        'New York Taxi',
        'Side Of Taxi',
        '小黃'
    ],
    '🚖': [
        '小黃',
        ':front_of_taxi:',
        'Oncoming Taxi',
        'Front of Taxi',
        '優步',
        '計程車'
    ],
    '🚗': [
        '汽車',
        ':car:',
        'Red Car',
        'Side Of Car',
        'Car',
        '轎車'
    ],
    '🚘': [
        '轎車',
        ':front_of_car:',
        'Red Car',
        'Front Of Car',
        '汽車'
    ],
    '🚚': [
        '貨車',
        ':lorry:',
        'Lorry',
        '卡車'
    ],
    '🚛': [
        '卡車',
        ':articulated_lorry:',
        'Green Truck',
        '貨車'
    ],
    '🚜': [
        '拖弋機',
        ':tractor:',
        'Farm',
        '拖拉機'
    ],
    '🛻': [
        '皮卡車',
        ':pickup_truck:',
        '交通工具',
        '卡車',
        '敞篷小貨車',
        '汽車',
        '皮卡',
        '貨卡'
    ],
    '🏎️': [
        '賽車',
        ':racing_car:',
        'F1',
        'Formula One',
        'Race Car'
    ],
    '🏍️': [
        '機車',
        ':motorbike:',
        'Motorcycle',
        '摩托車'
    ],
    '🛵': [
        '摩托車',
        ':motor_scooter:',
        'Vespa',
        'Motor Bike',
        '機車'
    ],
    '🛺': [
        '嘟嘟車',
        ':auto_rickshaw:',
        'Tuk Tuk',
        '電動式人力車'
    ],
    '🚲': [
        '自行車',
        ':bike:',
        'Bike',
        '腳踏車'
    ],
    '🛴': [
        '滑板車',
        ':kick_scooter:',
        '滑行'
    ],
    '⛵': [
        '帆船',
        ':sailboat:',
        'Dinghy',
        'Yacht',
        '遊艇'
    ],
    '🚤': [
        '快艇',
        ':speedboat:',
        'Motorboat',
        'Powerboat'
    ],
    '🛳️': [
        '客船',
        ':passenger_ship:',
        '客輪',
        '船'
    ],
    '⛴️': [
        '渡輪',
        ':ferry:',
        '客船',
        '船'
    ],
    '🛥️': [
        '汽艇',
        ':motor_boat:',
        '船'
    ],
    '🚢': [
        '船',
        ':cruise_ship:'
    ],
    '✈️': [
        '飛機',
        ':airplane:',
        'Aeroplane',
        '噴射機',
        '旅行'
    ],
    '🌁': [
        '霧',
        ':foggy:',
        'Travel',
        'fog',
        '天氣'
    ],
    '🌉': [
        '夜橋',
        ':bridge_at_night:',
        'Travel',
        'at',
        'bridge',
        'night',
        '夜景',
        '橋'
    ],
    '🚙': [
        '休旅車',
        ':sport_utility_vehicle:',
        'Travel',
        'SUV',
        'car',
        'drive',
        'recreational',
        'sport',
        'sportutility',
        'utility',
        'vehicle'
    ],
    '🛩️': [
        '小飛機',
        ':small_airplane:',
        'Small Aeroplane',
        '小型飛機',
        '私人飛機'
    ],
    '🚁': [
        '直升機',
        ':helicopter:'
    ],
    '🚟': [
        '懸索鐵路',
        ':suspension_railway:',
        '懸掛式單軌鐵路',
        '懸掛鐵路',
        '空鐵'
    ],
    '🚠': [
        '纜車',
        ':mountain_cableway:'
    ],
    '🚡': [
        '空中纜車',
        ':aerial_tramway:',
        'Cable Car',
        'Gondola',
        'Ropeway',
        '纜車'
    ],
    '🛰️': [
        '衛星',
        ':satellite:',
        '太空'
    ],
    '🚀': [
        '火箭',
        ':rocket:',
        'Space Shuttle'
    ],
    '🛸': [
        '飛碟',
        ':flying_saucer:',
        'UFO',
        '外太空人',
        '外星人',
        '幽浮',
        '異形'
    ],
    '🚉': [
        '車站',
        ':train_station:',
        'Train Platform',
        '捷運',
        '鐵路'
    ],
    '🚏': [
        '公車站',
        ':bus_stop:',
        '公車站牌'
    ],
    '🛣️': [
        '高速公路',
        ':motorway:',
        'Road',
        'Highway',
        'Interstate',
        '公路',
        '道路'
    ],
    '🛤️': [
        '鐵軌',
        ':railway_track:',
        '鐵道'
    ],
    '🛫': [
        '飛機起飛',
        ':airplane_departure:',
        'Taking Off',
        '出境',
        '登機',
        '起飛',
        '飛機'
    ],
    '🛬': [
        '飛機著陸',
        ':airplane_arrival:',
        'Airplane Arriving',
        'Landing',
        '降落'
    ],
    '🗾': [
        '日本',
        ':map_of_japan:',
        '日本列島'
    ],
    '⛰️': [
        '山',
        ':mountain:',
        '山峰'
    ],
    '🛘': [
        '山崩',
        ':landslide:',
        'avalanche',
        'danger',
        'disaster',
        'earthquake',
        'mountain',
        'mudslide',
        'rocks',
        '危險',
        '土石流',
        '地震',
        '山',
        '岩石',
        '災難',
        '雪崩'
    ],
    '🏔️': [
        '雪山',
        ':snow_capped_mountain:',
        '雪峰'
    ],
    '🌋': [
        '火山',
        ':volcano:',
        '火山爆發'
    ],
    '🗻': [
        '富士山',
        ':mount_fuji:',
        'Fuji-san',
        '山峰'
    ],
    '🏕️': [
        '露營',
        ':camping:',
        'Campsite',
        '帳篷露營',
        '露營帳篷'
    ],
    '🏖️': [
        '海灘陽傘',
        ':beach_with_umbrella:',
        '海灘'
    ],
    '🏜️': [
        '沙漠',
        ':desert:'
    ],
    '🏝️': [
        '熱帶小島',
        ':desert_island:',
        '沙漠',
        '沙灘小島'
    ],
    '🏞️': [
        '國家公園',
        ':national_park:',
        '公園'
    ],
    '🏟️': [
        '競技場',
        ':stadium:',
        'Grandstand',
        'Sport Stadium',
        '球場',
        '運動場',
        '體育場',
        '體育館'
    ],
    '🏛️': [
        '古典建築',
        ':classical_building:',
        'Greek',
        'Rome',
        '古蹟'
    ],
    '🏗️': [
        '施工中',
        ':building_construction:',
        'Crane',
        '施工'
    ],
    '🧱': [
        '磚塊',
        ':brick:',
        'Construction',
        'bricks',
        'clay',
        'mortar',
        'wall',
        '泥土',
        '灰泥',
        '灰漿',
        '牆',
        '牆壁',
        '磚'
    ],
    '🏘️': [
        '房屋建築',
        ':houses_building:',
        'Group of Houses',
        '屋舍'
    ],
    '🏚️': [
        '廢墟',
        ':old_house:',
        'Abandoned House',
        'Old House',
        'Haunted House',
        '荒宅'
    ],
    '🏠': [
        'usiter',
        ':home:',
        'House Building',
        '家',
        '房子',
        '郊區'
    ],
    '🏡': [
        '別墅',
        ':house_with_garden:',
        'House And Tree',
        '家',
        '有庭院的家',
        '郊區'
    ],
    '🏢': [
        '辦公大樓',
        ':office_building:',
        'City Building',
        'High-Rise Building',
        '市區',
        '都市',
        '高樓大廈'
    ],
    '🏣': [
        '日本郵局',
        ':japanese_post_office:',
        'Japanese Postal Mark',
        '郵局'
    ],
    '🏤': [
        '歐洲郵局',
        ':european_post_office:',
        'European Post Office',
        '郵局'
    ],
    '🏥': [
        '醫院',
        ':hospital:',
        'ER',
        'A&E',
        'Emergency Room',
        'Accident And Emergency',
        'Red Cross',
        'Medical',
        '醫生',
        '醫療',
        '醫藥'
    ],
    '🏦': [
        '銀行',
        ':bank:',
        'BK',
        'Bakkureru',
        'Bank Branch'
    ],
    '🏨': [
        '旅館',
        ':hotel:',
        'Accommodation',
        'H Building',
        '飯店'
    ],
    '🏩': [
        '賓館',
        ':love_hotel:',
        'Love Heart Hotel',
        '汽車旅館'
    ],
    '🏪': [
        '便利商店',
        ':convenience_store:',
        '24-Hour Store',
        '7-Eleven',
        'Corner Shop',
        'Kwik-E-Mart',
        '24 小時便利店'
    ],
    '🏫': [
        '學校',
        ':school:',
        'Clock Tower',
        'Elementary High Middle',
        '校舍'
    ],
    '🏬': [
        '百貨公司',
        ':department_store:',
        'Shopping Center',
        'Shop',
        '購物商場'
    ],
    '🏭': [
        '工廠',
        ':factory:',
        'Industrial',
        'Industry',
        'Pollution',
        'Smog',
        '廠房'
    ],
    '🏯': [
        '日式城堡',
        ':japanese_castle:',
        'Fortress',
        '城堡'
    ],
    '🏰': [
        '歐式城堡',
        ':european_castle:',
        'Turrets',
        '城堡'
    ],
    '💒': [
        '婚禮',
        ':church_heart:',
        'Church Wedding',
        'Marriage',
        '教堂婚禮'
    ],
    '🗼': [
        '東京鐵塔',
        ':tokyo_tower:',
        'Eiffel Tower',
        'Red Tower',
        '鐵塔'
    ],
    '🗽': [
        '自由女神',
        ':statue_of_liberty:',
        'New York',
        '紐約',
        '自由女神像'
    ],
    '⛪': [
        '教堂',
        ':church_building:',
        'Cross',
        '十字架',
        '基督教'
    ],
    '🕌': [
        '清真寺',
        ':mosque:',
        'Domed Roof',
        'Minaret',
        '伊斯蘭建築'
    ],
    '🛕': [
        '印度廟',
        ':hindu_temple:',
        '印度',
        '廟'
    ],
    '🕍': [
        '猶太教堂',
        ':synagogue:',
        'Jewish',
        'Synagog',
        'Temple',
        '教堂',
        '猶太教'
    ],
    '⛩️': [
        '神社',
        ':shinto_shrine:',
        'Kami-no-michi',
        '宗教',
        '鳥居'
    ],
    '🕋': [
        '天房',
        ':kaaba:',
        'Mecca',
        '伊斯蘭建築',
        '朝覲'
    ],
    '🏙️': [
        '都市風景',
        ':cityscape:',
        '城市',
        '天際線'
    ],
    '⛱️': [
        '遮陽傘',
        ':beach_umbrella:',
        'Beach Umbrella',
        '傘'
    ],
    '🌄': [
        '日出',
        ':sunrise_over_mountains:',
        'Morning',
        'Sunrise',
        '黎明'
    ],
    '🌅': [
        '旭日',
        ':sunrise:',
        ':sunset:',
        'Sunset',
        '朝陽'
    ],
    '🌆': [
        '黃昏',
        ':cityscape_at_dusk:',
        'Orange Sky City',
        'Dusk City',
        '建築物',
        '暮色'
    ],
    '🌇': [
        '夕陽',
        ':sunset_over_buildings:',
        'City Sunset',
        '建築物',
        '日落'
    ],
    '🌃': [
        '星空',
        ':night_with_stars:',
        'City At Night',
        'Starry Night',
        '夜晚',
        '星夜'
    ],
    '🗿': [
        '復活節島',
        ':moai:',
        'Easter Island Statue',
        'Human Rock Carving',
        'Moyai Statue',
        '復活島石像'
    ],
    '🌠': [
        '流星',
        ':shooting_star:',
        'When You Wish Upon A Star',
        'Meteoroid',
        '星星',
        '星空'
    ],
    '🌌': [
        '銀河',
        ':milky_way:',
        'Galaxy',
        'Night Sky',
        'Space',
        'Stars',
        'Universe',
        '星空'
    ],
    '🎑': [
        '賞月',
        ':moon_viewing_ceremony:',
        'Grass, Dumplings and Moon',
        'Harvest Moon',
        'Mid-Autumn Festival',
        'Tsukimi'
    ],
    '🛖': [
        '小屋',
        ':hut:',
        '圓頂帳篷',
        '家',
        '房屋',
        '茅屋'
    ],
    '🎢': [
        '雲霄飛車',
        ':roller_coaster:',
        'Rollercoaster',
        'Theme Park'
    ],
    '🛝': [
        '溜滑梯',
        ':playground_slide:',
        'Baby',
        'Children',
        '主題樂園',
        '玩樂',
        '遊樂場',
        '遊玩'
    ]
};
/*technologies (smartphones, laptops, etc.) and office*/
emojis_language[lang][10] = {
    '⌚': [
        '手錶',
        ':watch:',
        'Timepiece',
        'Apple Watch',
        '錶'
    ],
    '⏰': [
        '鬧鐘',
        ':alarm_clock:',
        '時鐘'
    ],
    '⏱️': [
        '碼錶',
        ':stopwatch:',
        '時鐘'
    ],
    '⏲️': [
        '計時器',
        ':timer_clock:',
        '時鐘'
    ],
    '🕰️': [
        '座鐘',
        ':mantelpiece_clock:',
        '時鐘'
    ],
    '🧭': [
        '指南針',
        ':compass:',
        '定向',
        '導航',
        '方向',
        '磁鐵',
        '羅盤'
    ],
    '🕹️': [
        '搖桿',
        ':joystick:',
        '操控桿',
        '電玩'
    ],
    '🎙️': [
        '錄音室麥克風',
        ':studio_microphone:',
        '錄音室',
        '麥克風'
    ],
    '🎚️': [
        '調整桿',
        ':level_slider:',
        '滑桿'
    ],
    '🎛️': [
        '控制旋鈕',
        ':control_knobs:',
        '旋鈕'
    ],
    '📻': [
        '收音機',
        ':radio:',
        'Digital Radio',
        'Wireless'
    ],
    '📱': [
        '手機',
        ':mobile_phone:',
        'Smartphone',
        'iPhone',
        'Cell Phone',
        'Device',
        '行動電話',
        '電話'
    ],
    '📲': [
        '接電話',
        ':phone_call:',
        'Phone Call',
        'Pointing To Phone',
        '手機',
        '電話'
    ],
    '☎️': [
        '電話',
        ':rotary_phone:',
        'Rotary Phone',
        ':red:',
        '市話'
    ],
    '📞': [
        '聽筒',
        ':phone:',
        'Handset',
        'Phone',
        ':black:',
        'Device',
        '電話'
    ],
    '📟': [
        '呼叫器',
        ':pager:',
        'Beeper',
        'Bleeper',
        'BB call'
    ],
    '📠': [
        '傳真機',
        ':fax_machine:',
        'Facsimile',
        'Fax'
    ],
    '🔋': [
        '電池',
        ':battery:',
        'AA Battery',
        'Phone Battery'
    ],
    '🔌': [
        '插頭',
        ':power_cable:',
        'AC Adaptor',
        'Power Cable',
        'Power Plug',
        '電力'
    ],
    '💻': [
        '筆電',
        ':laptop:',
        ':computer:',
        'Notebook',
        'Personal Computer',
        'PC',
        'MacBook',
        'Surface',
        'Device',
        '個人電腦',
        '筆記型電腦'
    ],
    '🖥️': [
        '電腦',
        ':desktop_computer:',
        ':computer:',
        'iMac',
        'PC',
        'Device',
        '桌上型電腦',
        '桌機',
        '顯示器'
    ],
    '🖨️': [
        '印表機',
        ':printer:',
        'Device',
        '列表機'
    ],
    '⌨️': [
        '鍵盤',
        ':keyboard:',
        ':computer_keyboard:',
        '電腦'
    ],
    '🖱️': [
        '滑鼠',
        ':computer_mouse:',
        'Three Button Mouse',
        '電腦',
        '電腦滑鼠'
    ],
    '🖲️': [
        '軌跡球',
        ':trackball:'
    ],
    '💽': [
        '迷你光碟',
        ':blu_ray:',
        'Minidisc',
        'CD',
        'DVD',
        'Blu-ray',
        'BD',
        '光碟'
    ],
    '💾': [
        '磁碟片',
        ':floppy_disk:',
        '3.5″ Disk',
        'Disk'
    ],
    '💿': [
        '光碟',
        ':cd:',
        'CD',
        'CD-ROM',
        'Compact Disc',
        '硬碟',
        '藍光'
    ],
    '📀': [
        'DVD',
        'DVD-ROM',
        ':dvd:',
        'DVD Video',
        '光碟',
        '藍光'
    ],
    '🎥': [
        '電影攝影機',
        ':movie_camera:',
        'Film Camera',
        'Hollywood',
        'Movie',
        '寶萊塢',
        '攝影機',
        '電影'
    ],
    '🎞️': [
        '電影膠卷',
        ':film_frames:',
        '影片',
        '膠卷'
    ],
    '📽️': [
        '電影放映機',
        ':film_projector:',
        '影片',
        '放映機',
        '電影'
    ],
    '📺': [
        '電視',
        ':tv:',
        'TV'
    ],
    '📷': [
        '相機',
        ':digital_camera:'
    ],
    '📸': [
        '開閃光燈',
        ':camera_flash:',
        '帶閃光燈的相機',
        '拍照'
    ],
    '📹': [
        '攝影機',
        ':video_camera:',
        'Camcorder',
        '攝錄影機',
        '錄影'
    ],
    '📼': [
        '錄影帶',
        ':vhs:',
        'VHS',
        'VCR',
        'Video Tape',
        'Videocassette',
        '卡帶'
    ],
    '💳': [
        '信用卡',
        ':credit_card:',
        'Debit Card',
        'AMEX',
        'Diners Club',
        'American Express',
        'Mastercard',
        'VISA Card',
        '刷卡'
    ],
    '📧': [
        '電子郵件',
        ':email:',
        'Email',
        '郵件'
    ],
    '📨': [
        '收到郵件',
        ':incoming_envelope:',
        'Envelope With Lines',
        'Fast Envelope',
        '信件',
        '信封',
        '接收',
        '送信',
        '郵件'
    ],
    '📩': [
        '寄出郵件',
        ':insert_in_envelope:',
        'Down Arrow Envelope',
        'Insert In Envelope',
        '信件',
        '信封',
        '發送',
        '郵件',
        '電子郵件'
    ],
    '📤': [
        '寄件匣',
        ':outbox_tray:',
        '發信匣'
    ],
    '📥': [
        '收件匣',
        ':inbox_tray:',
        '收信匣'
    ],
    '📮': [
        '信箱',
        ':postbox:',
        '郵件',
        '郵箱'
    ],
    '📁': [
        '資料夾',
        ':file_folder:',
        'Folder',
        'Directory',
        'Closed File Folder',
        '文件夾',
        '檔案'
    ],
    '📂': [
        '打開資料夾',
        ':open_file_folder:',
        'Directory',
        '打開檔案',
        '檔案',
        '資料夾'
    ],
    '🗂️': [
        '索引隔板',
        ':card_index_dividers:',
        '分隔文件夹',
        '索引卡',
        '索引板'
    ],
    '📅': [
        '行事曆',
        ':calendar:',
        'July 17',
        'World Emoji Day',
        '日期'
    ],
    '🗓️': [
        '線圈日曆',
        ':spiral_calendar_pad:',
        '日曆'
    ],
    '📆': [
        '日曆',
        ':day_calendar:',
        'Day Calendar',
        'Desk Calendar',
        '撕日曆',
        '行事曆'
    ],
    '📈': [
        '漲',
        ':increasing_chart:',
        'Positive Chart',
        'Up Pointing Graph',
        'Chart with Upwards Trend',
        '上升',
        '上漲',
        '圖表'
    ],
    '📉': [
        '跌',
        ':decreasing_chart:',
        'Negative Chart',
        'Down Pointing Graph',
        'Chart with Downwards Trend',
        '下跌',
        '下降',
        '圖表',
        '跌勢'
    ],
    '📊': [
        '圖表',
        ':bar_chart:',
        'Bar Graph',
        '橫條圖',
        '直方圖'
    ],
    '📌': [
        '圖釘',
        ':pushpin:',
        'Thumb Tack',
        ':red:',
        '大頭釘'
    ],
    '📋': [
        '寫字夾板',
        ':clipboard:',
        '代辦事項',
        '筆記'
    ],
    '📍': [
        '圓圖釘',
        ':round_pushpin:',
        'Dropped Pin',
        'Map Pin',
        'Pin',
        'Red Pin',
        ':red:',
        '圓頭大頭針',
        '圖釘',
        '大頭針'
    ],
    '📎': [
        '迴紋針',
        ':paperclip:',
        'Clippy'
    ],
    '📏': [
        '直尺',
        ':straight_ruler:',
        '尺'
    ],
    '📐': [
        '三角尺',
        ':triangular_ruler:',
        'Triangle Ruler',
        '尺'
    ],
    '✂️': [
        '剪刀',
        ':scissors:',
        'Cutting',
        '剪',
        '剪切',
        '工具'
    ],
    '✏️': [
        '鉛筆',
        ':pencil:',
        'Lead Pencil'
    ],
    '✒️': [
        '鋼筆頭',
        ':black_nib:',
        'Pen Nib',
        'Fountain Pen',
        '筆尖',
        '鋼筆'
    ],
    '🖋️': [
        '鋼筆',
        ':fountain_pen:',
        'Lower Left Fountain Pen'
    ],
    '🖊️': [
        '筆',
        ':pen:',
        'Lower Left Ballpoint Pen',
        'Ballpoint Pen',
        '原子筆'
    ],
    '🖌️': [
        '畫筆',
        ':paintbrush:',
        'Brush',
        'Lower Left Paintbrush',
        '漆刷'
    ],
    '🖍️': [
        '蠟筆',
        ':crayon:',
        'Lower Left Crayon'
    ],
    '📝': [
        '備忘錄',
        ':memo:',
        'Memorandum',
        'Note',
        'Pencil And Paper',
        '備註',
        '媒體',
        '鉛筆'
    ],
    '🗑️': [
        '廢紙簍',
        ':wastepaper_basket:',
        'Garbage Can',
        'Rubbish Bin',
        'Trash Can',
        '字紙簍'
    ],
    '📡': [
        '衛星天線',
        ':satellite_antenna:',
        '外星人',
        '天線'
    ],
    '🔭': [
        '望遠鏡',
        ':telescope:',
        'Stargazing',
        '觀測'
    ],
    '🔬': [
        '顯微鏡',
        ':microscope:',
        'Magnify',
        'Science',
        '實驗',
        '實驗室'
    ],
    '📭': [
        '沒有新郵件',
        ':open_mailbox_lowered:',
        '信箱',
        '郵箱'
    ],
    '📬': [
        '有新郵件',
        ':open_mailbox_raised:',
        'Open Mailbox',
        '信箱',
        '郵箱'
    ],
    '📪': [
        '無待收郵件',
        ':closed_mailbox_lowered:',
        '信箱',
        '郵箱'
    ],
    '📫': [
        '有待收郵件',
        ':closed_mailbox_raised:',
        '信箱',
        '郵箱'
    ],
    '📰': [
        '報紙',
        ':newspaper:',
        '新聞'
    ],
    '🗞️': [
        '捲好的報紙',
        ':rolled_up_newspaper:',
        'Newspaper Delivery',
        '報紙',
        '捲起',
        '新聞'
    ],
    '📄': [
        '文件',
        ':printed_page:',
        'Printed Page',
        '文書',
        '文檔'
    ],
    '📜': [
        '捲軸',
        ':scroll:',
        'Degree',
        'Parchment',
        '文書',
        '紙張'
    ],
    '📃': [
        '文件檔',
        ':curled_page:',
        'Curled Page',
        'Curly Page',
        '捲起的頁面',
        '文件',
        '文書'
    ],
    '📓': [
        '筆記本',
        ':notebook:',
        'Black And White Book'
    ],
    '📔': [
        '彩色封面的筆記本',
        ':notebook_decorative_cover:',
        '筆記本'
    ],
    '📕': [
        '合起來的書本',
        ':closed_book:',
        'Red Book',
        'Red Textbook',
        ':red:',
        '書本'
    ],
    '📖': [
        '打開來的書本',
        ':open_book:',
        'Book',
        'Novel',
        '小說',
        '書本',
        '知識',
        '讀書',
        '閱讀'
    ],
    '📗': [
        '綠色的書本',
        ':green_book:',
        'Green Textbook',
        ':green:',
        '圖書館',
        '書本'
    ],
    '📘': [
        '藍色的書本',
        ':blue_book:',
        'Blue Textbook',
        ':blue:',
        '書本'
    ],
    '📙': [
        '橘色的書本',
        ':orange_book:',
        'Orange Textbook',
        ':orange:',
        '書本'
    ],
    '📚': [
        '書本',
        ':books:',
        'Pile Of Books',
        'Stack Of Books',
        '書',
        '書籍'
    ],
    '🗳️': [
        '投票箱',
        ':ballot_box:',
        'Vote Box',
        'Voting',
        '票箱'
    ],
    '🗄️': [
        '檔案櫃',
        ':file_cabinet:',
        'Filing Cabinet',
        '歸檔'
    ],
    '🗃️': [
        '卡片目錄盒',
        ':card_file_box:',
        '卡片',
        '目錄盒'
    ],
    '🖇️': [
        '相連的回紋針',
        ':linked_paperclips:',
        ':gray:',
        ':grey:',
        '回紋針',
        '相連'
    ]
};
/*clothes and accessories*/
emojis_language[lang][11] = {
    '👣': [
        '腳印',
        ':footprints:',
        'Feet',
        'Footsteps',
        '在路上',
        '裸足',
        '赤腳',
        '足跡'
    ],
    '👓': [
        '眼鏡',
        ':glasses:',
        'Eveyglasses'
    ],
    '🕶️': [
        '太陽眼鏡',
        ':sunglasses:',
        '暗色',
        '墨鏡'
    ],
    '🥽': [
        '蛙鏡',
        ':goggles:',
        '保護眼睛',
        '游泳',
        '潛水',
        '焊工',
        '護目鏡'
    ],
    '🥼': [
        '實驗袍',
        ':lab_coat:',
        '上衣',
        '實驗',
        '實驗服',
        '科學家',
        '衣服',
        '醫生'
    ],
    '👔': [
        '領帶',
        ':necktie:',
        'Business Shirt',
        'Shirt And Tie',
        '工作',
        '正式'
    ],
    '👕': [
        'T恤',
        ':t_shirt:',
        ':t-shirt:',
        'Tee Shirt',
        'Polo Shirt',
        'T卹',
        '上衣',
        '衣服',
        '襯衫'
    ],
    '👖': [
        '牛仔褲',
        ':jeans:',
        'Denim',
        'Pants',
        'Trousers',
        '丹寧褲',
        '休閒',
        '褲子',
        '週末打扮'
    ],
    '🧣': [
        '圍巾',
        ':scarf:',
        '包得緊緊',
        '圍脖',
        '好冷',
        '脖子',
        '領巾',
        '頸子',
        '頸巾'
    ],
    '🧤': [
        '手套',
        ':gloves:',
        '手'
    ],
    '🧥': [
        '外套',
        ':coat:',
        '冷',
        '包得緊緊',
        '夾克',
        '好冷'
    ],
    '🧦': [
        '襪子',
        ':socks:',
        '絲襪'
    ],
    '👗': [
        '洋裝',
        ':dress:',
        'Skirt',
        'Gown',
        '血拼',
        '裙子'
    ],
    '👘': [
        '和服',
        ':kimono:',
        'Dressing Gown',
        'Japanese Dress',
        '日本',
        '舒服'
    ],
    '👙': [
        '比基尼',
        ':bikini:',
        'Bathers',
        'Swimsuit',
        '三點式',
        '海灘',
        '游泳',
        '游泳池'
    ],
    '🩱': [
        '一件式泳裝',
        'one_piece_swimsuit',
        'one-piece_swimsuit',
        '泳衣',
        '泳裝'
    ],
    '👚': [
        '女裝',
        ':womans_clothes:',
        'Womans Clothes',
        'Blouse',
        'Pink Shirt',
        '女襯衫',
        '血拼',
        '衣服'
    ],
    '👛': [
        '錢包',
        ':purse:',
        'Wallet',
        '手提包',
        '荷包'
    ],
    '👜': [
        '手提包',
        ':handbag:',
        '包包',
        '血拼'
    ],
    '👝': [
        '手拿包',
        ':clutch_bag:',
        'Clutch',
        'Small Bag',
        'Pouch',
        '包包',
        '手提包'
    ],
    '🎒': [
        '書包',
        ':backpack:',
        'Bag',
        'School Bag',
        'School Satchel',
        'Rucksack',
        '肩揹書包',
        '背包'
    ],
    '👞': [
        '皮鞋',
        ':mans_shoe:',
        'Mans Shoe',
        'Shoe',
        'Brown Show',
        'Dress Show',
        '咖啡色',
        '血拼',
        '鞋'
    ],
    '👟': [
        '運動鞋',
        ':athletic_shoe:',
        'Running Shoe',
        'Sneaker',
        'Runner',
        'Trainer',
        'Tennis Shoe',
        '球鞋',
        '跑鞋',
        '踢'
    ],
    '🥾': [
        '登山靴',
        ':hiking_boot:',
        '健行',
        '戶外',
        '背包',
        '露營',
        '靴子',
        '鞋子'
    ],
    '🥿': [
        '平底鞋',
        ':flat_shoe:',
        '懶人鞋',
        '拖鞋',
        '淺口便鞋',
        '無帶便鞋',
        '舒服',
        '芭蕾舞鞋'
    ],
    '👠': [
        '高跟鞋',
        ':high_heeled_shoe:',
        ':high_heel:',
        'Stiletto',
        'High Heels',
        '女鞋',
        '細高跟鞋',
        '血拼'
    ],
    '👡': [
        '涼鞋',
        ':womans_sandal:',
        'Womans Sandal',
        'Heeled Sandal',
        'Sandals',
        'Sandal',
        '拖鞋'
    ],
    '👢': [
        '靴子',
        ':womans_boots_',
        'Womans Boots',
        'Cowgirl Boots',
        'Knee High Boots',
        'Heeled Boots',
        '女靴',
        '長靴'
    ],
    '👑': [
        '皇冠',
        ':crown:',
        'King',
        'Queen',
        'Prince',
        'Royal',
        'Princess',
        ':gold:',
        ':yellow:',
        '后冠',
        '皇家',
        '皇族'
    ],
    '👒': [
        '帽子',
        ':hat:',
        'Womans Hat',
        'Hat With Bow',
        'Ladies Hat',
        '庭園派對',
        '淑女帽'
    ],
    '🎩': [
        '禮帽',
        ':top_hat:',
        'Formal Wear',
        'Groom',
        ':black:',
        '紳士帽',
        '變魔術',
        '魔術'
    ],
    '🎓': [
        '畢業帽',
        ':graduation_cap:',
        'College',
        'Graduate',
        'Mortar Board',
        'University',
        'Square Academic Cap',
        ':black:',
        '學士帽',
        '畢業'
    ],
    '🧢': [
        '鴨舌帽',
        ':billed_cap:',
        'Baseball Cap',
        '便帽',
        '大嘴帽',
        '彎簷帽',
        '棒球帽',
        '爸爸帽'
    ],
    '⛑️': [
        '工程安全帽',
        ':helmet_with_white_cross:',
        ':helmet_with_cross:',
        ':rescue_worker_helmet:',
        ':rescue_workers_helmet:',
        'Rescue Workers Helmet',
        ':red:',
        ':white:',
        '安全帽'
    ],
    '💼': [
        '公事包',
        ':briefcase:',
        'Suitcase',
        '辦公室'
    ],
    '🎖️': [
        '軍事獎章',
        ':military_medal:',
        ':medal:',
        'Medal',
        'Medallion',
        'Military Decoration',
        '勳章'
    ],
    '📿': [
        '項鍊',
        ':prayer_beads:',
        'Dhikr Beads',
        'Rosary Beads',
        '祈禱',
        '首飾'
    ],
    '🎗️': [
        '黃絲帶',
        ':reminder_ribbo:',
        '絲帶'
    ],
    '🤿': [
        '潛水面罩',
        ':diving_mask:',
        '水肺',
        '水肺潛水',
        '浮潛',
        '潛水'
    ],
    '🦺': [
        '救生衣',
        ':safety_vest:',
        '安全',
        '緊急狀況',
        '背心'
    ],
    '🥻': [
        '莎麗服',
        ':sari:',
        'Saree',
        'Shari',
        '洋裝',
        '衣服'
    ],
    '🩲': [
        '泳褲',
        ':briefs:',
        'Undies',
        'Underwear',
        'Underpants',
        'Jocks',
        'Panties',
        '一件式',
        '內衣',
        '泳裝',
        '短褲'
    ],
    '🩳': [
        '短泳褲',
        ':shorts:',
        '內衣',
        '泳裝',
        '泳褲',
        '短褲',
        '褲裝'
    ],
    '🛼': [
        '輪式溜冰鞋',
        ':roller_skate:',
        'Inline Skate',
        'Roller Derby',
        '單排輪',
        '溜冰',
        '溜冰鞋',
        '滑輪',
        '直排輪',
        '運動'
    ],
    '🩴': [
        '人字拖',
        ':flip_flop:',
        'Thong Sandal',
        '拖鞋',
        '沙灘涼鞋',
        '海灘鞋',
        '涼鞋',
        '草鞋',
        '鞋'
    ],
    '🪖': [
        '頭盔',
        ':military_helmet:',
        '士兵',
        '安全帽',
        '戰爭',
        '戰鬥',
        '軍人',
        '軍隊',
        '陸軍'
    ],
    '🩰': [
        '芭蕾舞鞋',
        ':ballet_shoes:',
        'Pointe Shoe',
        '舞',
        '芭蕾'
    ],
    '🩼': [
        '拐杖',
        ':crutch:',
        '助行',
        '受傷',
        '手杖',
        '行動不便',
        '輔助'
    ]
};
/*hands and parts of body*/
emojis_language[lang][12] = {
    '👋{{skin_tone}}': [
        '揮手',
        ':wave:',
        ':waving_hand:',
        'Goodbye',
        'Hand Wave',
        'Hello',
        'Hi',
        '再見',
        '手',
        '手勢',
        '拜拜',
        '是你嗎',
        '該走了',
        '閃人'
    ],
    '🖐{{skin_tone}}': [
        '停止',
        ':hand_splayed:',
        ':raised_hand_with_fingers_splayed:',
        ':hand_with_fingers_splayed:',
        'Five Hand',
        'Splayed Hand',
        'Raised Hand with Fingers Splayed',
        '對外張開五指'
    ],
    '🤚{{skin_tone}}': [
        '豎起手掌',
        ':raised_back_of_hand:',
        ':back_of_hand:',
        'Backhand',
        '反手',
        '手',
        '手掌',
        '掌',
        '豎'
    ],
    '✋{{skin_tone}}': [
        '舉手',
        ':raised_hand:',
        ':hand:',
        'High Five',
        'Stop',
        '手',
        '招手',
        '擊掌'
    ],
    '🖖{{skin_tone}}': [
        '你好',
        ':vulcan_salute:',
        'Spock',
        'Star Trek',
        'Raised Hand with Part Between Middle and Ring Fingers',
        '瓦肯式敬禮',
        '生生不息，繁榮昌盛'
    ],
    '👌{{skin_tone}}': [
        'OK 手勢',
        ':ok_hand:',
        'Okay',
        'Perfect',
        'Yes',
        'OK',
        '了解',
        '好',
        '手指',
        '沒問題',
        '當然'
    ],
    '✌{{skin_tone}}': [
        '勝利',
        ':victory_hand:',
        'Air Quotes',
        'Peace Sign',
        'V Sign',
        'v',
        '勝利手勢',
        '耶'
    ],
    '🤞{{skin_tone}}': [
        '祝好運',
        ':crossed_fingers:',
        'Fingers Crossed',
        'Good Luck',
        'Hand with Index and Middle Fingers Crossed',
        '加油',
        '好',
        '祝',
        '運'
    ],
    '🤟{{skin_tone}}': [
        '愛你手勢',
        ':love_you_gesture:',
        ':i_love_you_hand_sign:',
        'I Love You Hand Sign',
        'ILY',
        '三指',
        '愛你',
        '我愛你',
        '手'
    ],
    '🤘{{skin_tone}}': [
        'ROCK',
        ':the_horns:',
        ':sign_of_the_horns:',
        ':metal:',
        'Devil Fingers',
        'Heavy Metal',
        'Rock On',
        '手指',
        '搖滾手勢',
        '搖滾精神',
        '繼續搖滾'
    ],
    '🤙{{skin_tone}}': [
        '打給我',
        ':call_me_hand:',
        ':call_me:',
        'Phone Hand',
        'Shaka',
        '打',
        '打電話',
        '通電話',
        '電話'
    ],
    '🤏{{skin_tone}}': [
        '捏',
        ':pinching_hand:',
        '一點點',
        '小',
        '少量',
        '很少',
        '手指'
    ],
    '👈{{skin_tone}}': [
        '左',
        ':backhand_index_pointing_left:',
        ':point_left:',
        'White Left Pointing Backhand Index',
        '反手',
        '手',
        '手指向左',
        '指'
    ],
    '👉{{skin_tone}}': [
        '右',
        ':backhand_index_pointing_right:',
        ':point_right:',
        'White Right Pointing Backhand Index',
        '手',
        '指',
        '指向右方'
    ],
    '👆{{skin_tone}}': [
        '上',
        ':point_up_2:',
        ':backhand_index_pointing_up:',
        'White Up Pointing Backhand Index',
        'Middle Finger',
        '手',
        '手指',
        '手指向上',
        '指',
        '食指',
        '食指向上'
    ],
    '👇{{skin_tone}}': [
        '下',
        ':point_down:',
        ':backhand_index_pointing_down:',
        'White Down Pointing Backhand Index',
        'Pointing Down',
        '手',
        '手指',
        '指',
        '指頭向下',
        '食指向下'
    ],
    '☝{{skin_tone}}': [
        '注意',
        ':point_up:',
        ':index_pointing_up:',
        'White Up Pointing Index',
        'Secret',
        '提示',
        '提醒',
        '食指'
    ],
    '🖕{{skin_tone}}': [
        '中指',
        ':middle_finger:',
        'Flipping The Bird',
        'Rude Finger',
        'Reversed Hand with Middle Finger Extended',
        '比中指'
    ],
    '👍{{skin_tone}}': [
        '讚',
        ':thumbs_up_sign:',
        'Like',
        'Yes',
        'OK',
        '好棒',
        '好耶',
        '我喜歡',
        '我愛',
        '拇指',
        '棒',
        '正點',
        '當然'
    ],
    '👎{{skin_tone}}': [
        '遜',
        ':thumbs_down_sign:',
        'Bad',
        'Dislike',
        'No',
        '不可以',
        '好爛',
        '拇指向下'
    ],
    '✊{{skin_tone}}': [
        '拳頭',
        ':raised_fist:',
        'Fist Pump',
        '團結',
        '握拳',
        '舉拳'
    ],
    '👊{{skin_tone}}': [
        '出拳',
        ':oncoming_fist:',
        'Bro Fist',
        'Brofist',
        'Fist Bump',
        'Punch',
        'Closed Fist',
        'Fisted Hand Sign',
        '拳頭',
        '擊拳同意',
        '絕對贊成'
    ],
    '🤛{{skin_tone}}': [
        '握右拳',
        ':left_fist_bump:',
        '右',
        '拳',
        '握'
    ],
    '🤜{{skin_tone}}': [
        '握左拳',
        ':right_fist:bump:',
        '左',
        '拳',
        '握',
        '握拳'
    ],
    '🤌{{skin_tone}}': [
        '捏手指',
        ':pinched_fingers:',
        'Ma Che Vuoi',
        'Finger Purse',
        '什麼',
        '呃',
        '手勢',
        '捏',
        '疑問',
        '等一下',
        '耐心',
        '蛤',
        '閉嘴'
    ],
    '👏{{skin_tone}}': [
        '鼓掌',
        ':cap:',
        ':clapping_hands:',
        'Applause',
        'Clap',
        'Clapping',
        'Golf Clap',
        'Round Of Applause',
        '做得好',
        '恭賀',
        '拍手',
        '贊同'
    ],
    '🙌{{skin_tone}}': [
        '歡呼',
        ':raised_hands:',
        ':raising_hands:',
        'Raising Hands',
        'Arms In The Air',
        'Banzai',
        'Festivus Miracle',
        'Hallelujah',
        'Praise Hands',
        'Two Hands',
        '慶祝',
        '舉雙手'
    ],
    '👐{{skin_tone}}': [
        '攤開手',
        ':open_hands_sign:',
        'Hug',
        'Jazz Hands',
        '手',
        '雙手'
    ],
    '🤲{{skin_tone}}': [
        '雙手掌朝上',
        ':palms_up_together:',
        'Dua',
        '合掌向上',
        '祈禱',
        '禱告'
    ],
    '🤝{{skin_tone}}': [
        '握手',
        ':handshake:',
        'Shaking Hands',
        '成交',
        '手',
        '握',
        '講定'
    ],
    '🙏{{skin_tone}}': [
        '感恩',
        ':folded_hands:',
        'Namaste',
        'Please',
        'Prayer',
        'Thank You',
        'Person with Folded Hands',
        '感激',
        '謝謝',
        '阿彌陀佛',
        '雙手合一'
    ],
    '✍{{skin_tone}}': [
        '寫',
        ':writing_hand:',
        '手寫',
        '書寫',
        '記錄'
    ],
    '🫱{{skin_tone}}': [
        '向右的手',
        ':rightwards_hand:',
        '伸手',
        '右',
        '右手',
        '向右',
        '手',
        '握',
        '握手'
    ],
    '🫲{{skin_tone}}': [
        '向左的手',
        ':leftwards_hand:',
        '伸手',
        '向左',
        '左',
        '左手',
        '手',
        '握',
        '握手'
    ],
    '🫳{{skin_tone}}': [
        '手掌向下',
        ':palm_down_hand:',
        '手',
        '打發',
        '掉了',
        '掉落',
        '撿起',
        '撿起來',
        '放下',
        '趕走'
    ],
    '🫴{{skin_tone}}': [
        '手掌向上',
        ':palm_up_hand:',
        '不知道',
        '來',
        '出示',
        '召喚',
        '告訴我',
        '手',
        '拿',
        '接住',
        '給予',
        '舉起',
        '過來'
    ],
    '🫰{{skin_tone}}': [
        '食指和拇指交叉的手',
        ':hand_with_index_finger_and_thumb_crossed:',
        '<3',
        '彈響指',
        '愛',
        '愛心',
        '手',
        '昂貴',
        '貴的',
        '錢'
    ],
    '🫵{{skin_tone}}': [
        '食指朝向觀眾',
        ':index_pointing_at_the_viewer:',
        '你',
        '對準',
        '您',
        '戳',
        '手',
        '手指',
        '指',
        '指向'
    ],
    '🫶{{skin_tone}}': [
        '雙手心形',
        ':heart_hands:',
        'Love',
        '<3',
        '愛',
        '愛你',
        '愛心',
        '手'
    ],
    '💪{{skin_tone}}': [
        '肌肉',
        ':flexed_biceps:',
        'Flexing Arm Muscles',
        'Musle',
        'Strong',
        '二頭肌',
        '強壯'
    ],
    '🦵{{skin_tone}}': [
        '腿',
        ':leg:',
        '四肢',
        '曲腿',
        '腳',
        '膝蓋',
        '踢'
    ],
    '🦶{{skin_tone}}': [
        '腳',
        ':foot:',
        '腳踝',
        '跺腳',
        '踢',
        '踩'
    ],
    '👂{{skin_tone}}': [
        '耳朵',
        ':ear:',
        'Ears',
        'Hearing',
        'Listening',
        '傾聽',
        '聽',
        '身體部位'
    ],
    '👃{{skin_tone}}': [
        '鼻子',
        ':nose:',
        'Smelling',
        'Sniffing',
        'Stinky',
        '味道',
        '氣味',
        '聞到',
        '身體部位'
    ],
    '🦻{{skin_tone}}': [
        '戴助聽器的耳朵',
        ':ear_with_hearing_aid:',
        '耳聾',
        '聽障',
        '行動不便'
    ],
    '🧠': [
        '腦',
        ':brain:',
        ':pink:',
        '大腦',
        '聰明',
        '腦袋'
    ],
    '🦷': [
        '牙齒',
        ':tooth:',
        ':white:',
        '牙醫',
        '珍珠色',
        '白色'
    ],
    '👀': [
        '雙眼',
        ':eyes:',
        'Eyeballs',
        'Shifty Eyes',
        'Wise Eyes',
        '兩隻大眼睛',
        '看',
        '窺視',
        '身體部位'
    ],
    '👁️': [
        '眼睛',
        ':eye:',
        'Single Eye',
        '單眼',
        '身體部位'
    ],
    '👅': [
        '舌頭',
        ':tongue_out:',
        ':red:',
        '吸吮',
        '舔',
        '身體部位'
    ],
    '👄': [
        '嘴巴',
        ':mouth:',
        'Kissing Lips',
        'Lips',
        ':red:',
        '口紅',
        '嘴唇',
        '親吻',
        '身體部位'
    ],
    '🫦': [
        '咬唇',
        ':biting_lip:',
        'Lips',
        ':red:',
        '不舒服',
        '吻',
        '嘴唇',
        '害怕',
        '性感',
        '憂慮',
        '擔憂',
        '焦慮',
        '緊張'
    ],
    '🫀': [
        '心臟',
        ':anatomical_heart:',
        ':red:',
        '器官',
        '心',
        '心跳',
        '紅色',
        '脈搏'
    ],
    '🫁': [
        '肺',
        ':lungs:',
        ':red:',
        '呼吸',
        '器官'
    ],
    '🦾': [
        '機械手臂',
        ':mechanical_arm:',
        'Strong',
        ':gray:',
        ':grey:',
        '義肢',
        '行動不便'
    ],
    '🦿': [
        '機械腳',
        ':mechanical_leg:',
        ':gray:',
        ':grey:',
        '義肢',
        '行動不便'
    ],
    '💅{{skin_tone}}': [
        '指甲油',
        ':nail_polish:',
        'Fingers',
        'Manicure',
        'Nonchalant',
        '修指甲',
        '沒事了',
        '無聊',
        '美甲'
    ],
    '🤳{{skin_tone}}': [
        '自拍',
        ':selfie:',
        'Phone Camera',
        'Selfie Hand',
        '拍',
        '相機',
        '自'
    ],
    '🫸{{skin_tone}}': [
        '手向右推',
        ':rightwards_pushing_hand:',
        '停',
        '向右',
        '往右，推，擊掌，阻擋，暫停，停，停止，等等，手，拒絕',
        '拒絕',
        '推',
        '擊掌',
        '等一下'
    ],
    '🫷{{skin_tone}}': [
        '手向左推',
        ':leftwards_pushing_hand:',
        '停',
        '向左',
        '往左，推，擊掌，阻擋，暫停，停，停止，等等，手，拒絕',
        '拒絕',
        '推',
        '擊掌',
        '等一下'
    ],
    '🫆': [
        '指紋',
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
        '安全',
        '法醫',
        '身份'
    ]
};
/*other*/
emojis_language[lang][13] = {
    '💩': [
        '大便',
        ':pile_of_poo:',
        'Dog Dirt',
        'Smiling Poop',
        ':brown:',
        '便便',
        '臭臭'
    ],
    '💋': [
        '唇印',
        ':kiss_mark:',
        'Kissing Lips',
        ':red:',
        '吻',
        '性感',
        '約會',
        '親親'
    ],
    '🦴': [
        '骨頭',
        ':bone:',
        '如願骨',
        '狗',
        '骨架'
    ],
    '🧳': [
        '行李',
        ':luggage:',
        'Suitcase',
        '手提箱',
        '打包',
        '旅行',
        '滑輪行李箱'
    ],
    '🌂': [
        '收合的傘',
        ':closed_umbrella:',
        'Collapsed Umbrella',
        'Pink Umbrella',
        ':pink:',
        ':purple:',
        '傘',
        '雨傘'
    ],
    '☂️': [
        '雨傘',
        ':umbrella:',
        ':purple:',
        '下雨',
        '傘'
    ],
    '☔': [
        '雨中的傘',
        ':umbrella_with_rain_drops:',
        ':umbrella:',
        'Raining',
        'Rainy',
        '下雨',
        '傘'
    ],
    '🧵': [
        '線',
        ':spool_of_thread:',
        '線卷',
        '線軸',
        '縫紉',
        '裁縫',
        '針',
        '針線'
    ],
    '🧶': [
        '毛線球',
        ':ball_of_yarn:',
        '毛線',
        '球',
        '編織',
        '織',
        '針織',
        '鉤針',
        '鉤針編織'
    ],
    '💄': [
        '口紅',
        ':lipstick:',
        'Lip Gloss',
        'Makeup',
        ':red:',
        '化妝',
        '化妝品',
        '打扮'
    ],
    '💍': [
        '戒指',
        ':ring:',
        'Diamond Ring',
        'Engagement Ring',
        '結婚',
        '訂婚',
        '鑽戒',
        '鑽石',
        '閃亮'
    ],
    '💎': [
        '鑽石',
        ':gem_stone:',
        'Diamond',
        'Gem',
        'Gemstone',
        'Jewel',
        ':blue:',
        '婚禮',
        '寶石',
        '訂婚'
    ],
    '💥': [
        '碰撞',
        ':collision_symbol:',
        'Bang',
        'Explode',
        'Impact',
        'Red Spark',
        'Explosion',
        '引爆',
        '炸彈',
        '爆炸'
    ],
    '💫': [
        '暈頭轉向',
        ':dizzy_symbol:',
        'Circle And Star',
        ':yellow:',
        '星星',
        '流星',
        '頭暈目眩'
    ],
    '💦': [
        '出汗',
        'sweat_drops',
        'sweat_droplets',
        'Plewds',
        'Splashing Water',
        'Water Drops',
        ':blue:',
        '水珠',
        '汗',
        '訓練'
    ],
    '💨': [
        '揚塵而去',
        ':dashing_away:',
        'Fast',
        'Steam',
        'Vaping',
        'Wind',
        'Dash Symbol',
        'Gust of Wind',
        '放屁'
    ],
    '🌬️': [
        '刮風',
        ':wind_face:',
        'Blowing Wind',
        'Mother Nature',
        'Wind Blowing Face',
        ':white:',
        '吹風',
        '天氣'
    ],
    '🐾': [
        '動物腳印',
        ':paw_prints:',
        'Cat Paw Prints',
        'Dog Paw Prints',
        'Kitten Paw Prints',
        'Puppy Paw Prints',
        '足跡'
    ],
    '🕸️': [
        '蜘蛛網',
        ':spider_web:',
        'Cobweb',
        'Web',
        'Spiderweb',
        '網狀',
        '蛛網',
        '蜘蛛'
    ],
    '🦠': [
        '微生物',
        ':microbe:',
        'Cell',
        'Coronavirus',
        'COVID-19',
        'Germ',
        'Microorganism',
        'Virus',
        ':green:',
        '濾過性病毒',
        '病毒',
        '細菌',
        '阿米巴'
    ],
    '💐': [
        '花束',
        ':bouquet_of_flowers:',
        '浪漫',
        '週年',
        '鮮花'
    ],
    '🌍': [
        '歐洲及非洲',
        ':globe_showing_europe_africa:',
        ':earth_africa:',
        'Earth',
        'Globe',
        'Planet',
        'World',
        'Globe Showing Europe and Africa',
        ':blue:',
        '地球',
        '歐洲',
        '歐非',
        '非洲'
    ],
    '🌎': [
        '美洲',
        ':globe_showing_americas:',
        ':earth_americas:',
        'Earth',
        'Globe',
        'Planet',
        'World',
        ':blue:',
        '地球'
    ],
    '🌏': [
        '亞洲及澳洲',
        ':globe_showing_asia_australia:',
        ':earth_asia:',
        'Earth',
        'Globe',
        'Planet',
        'World',
        'Globe Showing Asia and Australia',
        ':blue:',
        '亞洲',
        '亞澳',
        '地球',
        '澳洲'
    ],
    '🌐': [
        '子午線',
        ':globe_with_meridians:',
        'Internet',
        'World Wide Web',
        'WWW',
        '地球'
    ],
    '🌑': [
        '新月',
        ':new_moon:',
        'Dark Moon',
        'Shadow Moon',
        'Solar Eclipse',
        ':black:',
        '月亮',
        '朔月'
    ],
    '🌒': [
        '眉形新月',
        ':waxing_crescent_moon:',
        ':yellow:',
        ':black:',
        '彎月'
    ],
    '🌓': [
        '上弦月',
        ':first_quarter_moon:',
        ':yellow:',
        ':black:',
        '月亮'
    ],
    '🌔': [
        '盈凸月',
        ':moon:',
        ':waxing_gibbous_moon:',
        ':yellow:',
        ':black:',
        '月亮'
    ],
    '🌕': [
        '滿月',
        ':full_moon:',
        ':yellow:',
        '月亮',
        '望月'
    ],
    '🌖': [
        '虧凸月',
        ':waning_gibbous_moon:',
        ':yellow:',
        ':black:',
        '漸盈月'
    ],
    '🌗': [
        '下弦月',
        ':last_quarter_moon:',
        ':yellow:',
        ':black:',
        '月亮'
    ],
    '🌘': [
        '眉形殘月',
        ':waning_crescent_moon:',
        ':yellow:',
        ':black:',
        '殘月'
    ],
    '🌙': [
        '彎月',
        ':crescent_moon:',
        ':yellow:',
        '新月',
        '月亮',
        '月牙',
        '残月'
    ],
    '🌚': [
        '月亮公公',
        ':new_moon_with_face:',
        'Creepy Moon',
        'Dark Moon Face',
        'Molester Moon',
        ':black:',
        ':gray:',
        ':grey:',
        '新月臉',
        '月亮',
        '朔月'
    ],
    '🌝': [
        '微笑的滿月',
        ':full_moon_with_face:',
        'Moonface',
        'Smiley Moon',
        'Smiling Moon',
        ':yellow:',
        '月亮'
    ],
    '🌛': [
        '彎月臉朝左',
        ':first_quarter_moon_with_face:',
        ':first_quarter_moon_face:',
        ':yellow:',
        '上弦月',
        '月亮',
        '眉月'
    ],
    '🌜': [
        '彎月臉朝右',
        ':last_quarter_moon_with_face:',
        ':last_quarter_moon_face:',
        ':yellow:',
        '下弦月',
        '月亮'
    ],
    '🌞': [
        '微笑的太陽',
        ':sun_with_face:',
        'Smiley Sun',
        'Sunface',
        'Smiling Sun',
        ':yellow:',
        '太陽'
    ],
    '☀️': [
        '太陽',
        ':sun:',
        'Sunshine',
        ':yellow:',
        '明亮',
        '晴天',
        '晴朗',
        '陽光'
    ],
    '⭐': [
        '星星',
        ':star:',
        'White Medium Star',
        ':yellow:',
        '白色中型星'
    ],
    '🌟': [
        '閃爍的星星',
        ':glowing_star:',
        'Shining Star',
        ':yellow:',
        '星星'
    ],
    '☁️': [
        '雲',
        ':cloud:',
        'Cloudy',
        'Overcast',
        ':white:',
        '天氣',
        '有雲',
        '陰天'
    ],
    '⛅': [
        '陰天',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        ':white:',
        '天氣'
    ],
    '⛈️': [
        '雷雨',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        'Thunder Cloud and Rain',
        ':white:',
        '天氣',
        '暴風雨',
        '風暴'
    ],
    '🌤️': [
        '晴偶有雲',
        ':mostly_sunny:',
        ':sun_behind_small_cloud:',
        ':sun_small_cloud:',
        ':white_sun_small_cloud:',
        ':white_sun_with_small_cloud:',
        ':white:',
        '天氣'
    ],
    '🌥️': [
        '晴時多雲',
        ':sun_behind_large_cloud:',
        'White Sun Behind Cloud',
        ':white:',
        '多雲到晴',
        '天氣'
    ],
    '🌦️': [
        '晴時有雨',
        ':sun_behind_rain_cloud:',
        ':partly_sunny_rain:',
        ':white_sun_rain_cloud:',
        ':white_sun_behind_cloud_with_rain:',
        ':white:',
        '天氣'
    ],
    '🌧️': [
        '雨天',
        ':cloud_with_rain:',
        ':white:',
        '天氣'
    ],
    '🌨️': [
        '下雪',
        ':cloud_with_snow:',
        ':white:',
        '天氣',
        '有雲有雪'
    ],
    '🌩️': [
        '閃電',
        ':cloud_with_lightning:',
        ':white:',
        '天氣',
        '有雲有雷電'
    ],
    '🌪️': [
        '龍捲風',
        ':tornado:',
        'Cloud with Tornado',
        '天氣',
        '旋風'
    ],
    '🌫️': [
        '有霧',
        ':fag:',
        ':white:',
        ':gray:',
        ':grey:',
        '天氣',
        '雲',
        '霧'
    ],
    '🌈': [
        '彩虹',
        ':rainbow:',
        'Gay Pride',
        'Primary Rainbow',
        'LGBTQIA+',
        'LGBT+',
        '同性',
        '跨性別',
        '雙性'
    ],
    '❄️': [
        '雪花',
        ':snowflake:',
        'Snow',
        'Snowing',
        ':white:',
        '下雪'
    ],
    '🌀': [
        '颱風',
        ':cyclone:',
        'Hurricane',
        'Spiral',
        'Swirl',
        'Tornado',
        '天氣',
        '暈',
        '氣旋'
    ],
    '⚡': [
        '高壓電',
        ':high_voltage_sign:',
        'Lightning Bolt',
        'Thunderbolt',
        'High Voltage',
        '閃電',
        '雷電',
        '電'
    ],
    '☃️': [
        '雪中的雪人',
        ':snowman:',
        'Snowman With Snowflakes',
        ':white:',
        '雪人'
    ],
    '⛄': [
        '雪人',
        'snowman_without_snow',
        ':snowman:',
        'Frosty The Snowman',
        'Olaf',
        'Snowman',
        ':white:',
        '沒雪的雪人'
    ],
    '☄️': [
        '慧星',
        ':comet:'
    ],
    '🔥': [
        '火',
        ':fire:',
        'Flame',
        'Hot',
        'Lit',
        'Snapstreak',
        ':red:',
        '火焰',
        '火苗'
    ],
    '💧': [
        '水滴',
        ':droplet:',
        'Water',
        'Water Drop',
        ':blue:',
        '汗',
        '淚',
        '眼淚'
    ],
    '✨': [
        '閃爍',
        ':sparkles:',
        'Glitter',
        'Shiny',
        'New',
        '閃亮',
        '閃耀',
        '魔術'
    ],
    '🫟': [
        '潑濺',
        ':splatter:',
        'drip',
        'holi',
        'ink',
        'liquid',
        'mess',
        'paint',
        'spill',
        'stain',
        '侯麗節',
        '噴濺',
        '弄髒',
        '顏料',
        '飛濺'
    ],
    '🌊': [
        '波浪',
        ':water_wave:',
        'Beach',
        'Ocean Wave',
        'Sea',
        ':blue:',
        '海浪',
        '神奈川',
        '衝浪'
    ],
    '🎄': [
        '聖誕樹',
        'christmas_tree',
        'Christmas',
        'Xmas Tree',
        ':green:',
        '聖誕節'
    ],
    '🎃': [
        '南瓜燈',
        'jack_o_lantern',
        'Halloween',
        'Pumpkin',
        ':orange:',
        '南瓜',
        '萬聖節'
    ],
    '🌻': [
        '向日葵',
        ':sunflower:',
        'Yellow Flower',
        ':yellow:',
        '花'
    ],
    '🌼': [
        '開花',
        ':blossom:',
        'Blossoming Flower',
        'Daisy',
        'Yellow Flower',
        ':yellow:',
        '花',
        '蒲公英'
    ],
    '🌷': [
        '鬱金香',
        ':tulip:',
        ':pink:',
        '花'
    ],
    '🌹': [
        '玫瑰',
        ':rose_flower:',
        'Red Rose',
        ':red:',
        '紅玫瑰',
        '花'
    ],
    '☘️': [
        '三葉草',
        ':shamrock:',
        'Clover',
        'Trefoil',
        ':green:',
        '愛爾蘭',
        '草'
    ],
    '🍀': [
        '幸運草',
        ':four_leaf_clover:',
        'Clover',
        'Ireland',
        'Lucky',
        'Fortune',
        ':green:',
        '四',
        '四葉草',
        '愛爾蘭'
    ],
    '🌸': [
        '櫻花',
        ':cherry_blossom:',
        'Pink Flower',
        'Sakura',
        ':pink:',
        '花'
    ],
    '💮': [
        '白花',
        ':white_flower:',
        'Cherry Blossom',
        'Paper Doily',
        'Well Done Stamp',
        ':white:',
        '花'
    ],
    '🌺': [
        '芙蓉',
        ':hibiscus:',
        ':red:',
        '花'
    ],
    '🏵️': [
        '花朵',
        ':rosette:',
        ':orange:',
        ':yellow:',
        '玫瑰花圖案',
        '花'
    ],
    '🥀': [
        '枯萎花朵',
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
        '凋零',
        '枯萎',
        '花'
    ],
    '🌱': [
        '苗',
        ':seedling:',
        'Spring',
        'Sprout',
        'Sprouting',
        ':green:',
        '幼苗',
        '發芽'
    ],
    '🌲': [
        '常青樹',
        ':evergreen_tree:',
        'Fir Tree',
        'Pine Tree',
        ':green:',
        '松樹',
        '樹',
        '聖誕樹'
    ],
    '🌳': [
        '落葉樹',
        ':deciduous_tree:',
        'Rounded Tree',
        ':green:',
        '樹'
    ],
    '🪾': [
        '沒有葉子的樹',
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
        '乾旱',
        '光禿禿的樹',
        '冬天',
        '貧瘠'
    ],
    '🌴': [
        '棕櫚樹',
        ':palm_tree:',
        'Coconut Tree',
        ':green:',
        '樹',
        '熱帶'
    ],
    '🎋': [
        '七夕',
        ':tanabata_tree:',
        'Tanabata',
        'Wish Tree',
        '七夕樹',
        '樹'
    ],
    '🎍': [
        '盆栽',
        ':pine_decoration:',
        'Bamboo',
        'Kadomatsu',
        'New Year Decoration',
        '開運竹'
    ],
    '🌵': [
        '仙人掌',
        ':cactus:',
        'Desert',
        ':green:',
        '乾旱',
        '多肉植物',
        '沙漠'
    ],
    '🌾': [
        '水稻',
        ':sheaf_of_rice:',
        'Crop',
        'Farming',
        'Wheat',
        'Ear of Rice',
        '稻子',
        '穀物',
        '米'
    ],
    '🌿': [
        '草藥',
        ':herb:',
        'Crop',
        'Plant',
        ':green:',
        '植物',
        '葉子',
        '香草'
    ],
    '🍁': [
        '楓葉',
        ':maple_leaf:',
        'Canada',
        'Canadian',
        'Maple',
        ':brown:',
        '紅葉',
        '落葉'
    ],
    '🍂': [
        '落葉',
        ':fallen_leaf:',
        'Autumn Leaf',
        'Autumn Leaves',
        'Brown Leaves',
        'Fall Leaves',
        'Fallen Leaves',
        ':brown:',
        '枯葉',
        '秋葉'
    ],
    '🍃': [
        '隨風飄落的葉子',
        ':leaf_fluttering_in_wind:',
        ':leaves:',
        'Green Leaves',
        'Spring',
        ':green:',
        '風吹葉落'
    ],
    '🪴': [
        '盆景',
        ':potted_plant:',
        ':green:',
        '室內植物',
        '植物',
        '生長',
        '盆栽',
        '裝飾',
        '觀賞'
    ],
    '🪸': [
        '珊瑚',
        ':coral:',
        'Climate change',
        '氣候變遷',
        '海',
        '海洋',
        '珊瑚礁',
        '礁',
        '礁石'
    ],
    '🪷': [
        '蓮花',
        ':lotus:',
        'Purity',
        'Beauty',
        'Calmness',
        'Serenity',
        '佛教',
        '印度',
        '印度教',
        '寧靜',
        '平和',
        '平靜',
        '純潔',
        '花',
        '越南'
    ],
    '🪻': [
        '風信子',
        ':hyacinth:',
        'Purple flower',
        ':purple:',
        '矢車菊',
        '羽扇豆',
        '花',
        '薰衣草',
        '金魚藻',
        '風信子，紫色，花苞，春天，紫羅蘭，靛藍，紫丁香，薰衣草，植物，花，羽扇豆',
        '魯冰花'
    ],
    '🫛': [
        '豌豆莢',
        ':pea_pod:',
        ':green:',
        '毛豆',
        '蔬菜',
        '豆子',
        '豆子，豆莢，毛豆，蔬菜，豆莖，菜，黃豆，豆類，豆',
        '豆莢',
        '豆類',
        '豌豆'
    ],
    '🫚': [
        '薑',
        ':ginger:',
        'Spice',
        'Flavour',
        ':brown:',
        '啤酒',
        '根',
        '薑，根，香料，香草，大自然，健康，啤酒',
        '調味品',
        '辛辣',
        '香料'
    ],
    '🔑': [
        '鑰匙',
        ':key:',
        'Gold Key',
        ':gold:',
        ':yellow:',
        '密碼',
        '解鎖',
        '鎖'
    ],
    '🗝️': [
        '老鑰匙',
        ':old_key:',
        ':brown:',
        '鑰匙'
    ],
    '🔨': [
        '鎚子',
        ':hammer:',
        'Claw Hammer',
        'Handyman',
        'Tool',
        '榔頭'
    ],
    '⛏️': [
        '十字鎬',
        ':pick:',
        'Pickaxe',
        '鑿'
    ],
    '🪓': [
        '斧頭',
        ':axe:',
        'firefighter',
        '分割',
        '手斧',
        '木頭',
        '短斧',
        '砍'
    ],
    '🪚': [
        '木工鋸',
        ':carpentry_saw:',
        '切',
        '工具',
        '木工',
        '木材',
        '鋸子'
    ],
    '🪛': [
        '螺絲起子',
        ':screwdriver:',
        '一字起子',
        '工具',
        '羅賴把',
        '螺絲'
    ],
    '🪝': [
        '鉤子',
        ':hook:',
        '勾',
        '彎曲',
        '鉤',
        '鉤形'
    ],
    '🪠': [
        '吸把',
        ':plunger:',
        '大便',
        '廁所',
        '通水器',
        '通馬桶'
    ],
    '🪣': [
        '水桶',
        ':bucket:',
        '一桶',
        '提桶',
        '桶',
        '桶子'
    ],
    '🔩': [
        '螺絲',
        ':nut_and_bolt:',
        'Bolt',
        'Screw',
        ':gray:',
        ':grey:',
        '螺栓',
        '螺絲與螺帽'
    ],
    '🗜️': [
        '壓縮機',
        ':clamp:',
        'Table Vice',
        'WinZip',
        'Compression',
        ':gray:',
        ':grey:',
        '壓縮',
        '夾具',
        '鉗子'
    ],
    '🔒': [
        '上鎖',
        ':locked:',
        'Closed Lock',
        'Padlock',
        '私人的',
        '鎖'
    ],
    '🔓': [
        '開鎖',
        ':unlocked:',
        'Open Padlock',
        'Open Lock'
    ],
    '🔏': [
        '鋼筆和鎖',
        ':locked_with_pen:',
        'Lock And Pen',
        'Lock With Fountain Pen',
        'Lock with Ink Pen',
        '以筆上鎖',
        '鋼筆',
        '鎖',
        '隱私'
    ],
    '🔐': [
        '鑰匙和鎖',
        ':locked_with_key:',
        'Closed Lock with Key',
        '腳踏車鎖',
        '鎖',
        '鎖起來',
        '鑰匙'
    ],
    '🗡️': [
        '匕首',
        ':dagger:',
        'Knife Weapon',
        ':gray:',
        ':grey:',
        '刀'
    ],
    '⚔️': [
        '劍',
        ':crossed_swords:',
        ':gray:',
        ':grey:'
    ],
    '🔫': [
        '水槍',
        ':pistol:',
        'Gun',
        'Revolver',
        'Squirt Gun',
        'Water Gun',
        'Water Pistol',
        '手槍',
        '槍',
        '武器'
    ],
    '🧰': [
        '工具箱',
        ':toolbox:',
        ':red:',
        '器具',
        '工具',
        '機械工',
        '箱子',
        '紅盒子'
    ],
    '🧲': [
        '磁鐵',
        ':magnet:',
        ':red:',
        'U 型',
        '五金',
        '吸引',
        '正負',
        '磁力',
        '磁吸',
        '馬蹄'
    ],
    '💉': [
        '針筒',
        ':syringe:',
        'Blood Donation',
        'Blood Test',
        'Needle',
        'Vaccination',
        'blood',
        'sick',
        'ill',
        '注射器'
    ],
    '🧬': [
        'DNA',
        ':dna:',
        'DNA Double Helix',
        '基因',
        '演化',
        '生命',
        '生物',
        '生物學家'
    ],
    '🧪': [
        '試管',
        ':test_tube:',
        ':green:',
        '化學',
        '化學家',
        '實驗',
        '實驗室',
        '科學'
    ],
    '🛏️': [
        '床',
        ':bed:',
        'Bedroom',
        '睡覺'
    ],
    '🛋️': [
        '沙發和立燈',
        ':couch_and_lamp:',
        'Lounge',
        'Settee',
        'Sofa',
        '沙發',
        '立燈'
    ],
    '🪑': [
        '椅子',
        ':chair:',
        '坐',
        '座椅'
    ],
    '🚪': [
        '門',
        ':door:',
        'Doorway',
        'Front Door',
        '前門',
        '後門',
        '櫃子'
    ],
    '🪟': [
        '窗戶',
        ':window:',
        '框',
        '窗',
        '觀景',
        '透明'
    ],
    '🪜': [
        '梯子',
        ':ladder:',
        '梯凳',
        '橫木',
        '爬',
        '踩',
        '階梯'
    ],
    '🪞': [
        '鏡子',
        ':mirror:',
        '化妝',
        '化妝鏡',
        '反射',
        '反射鏡',
        '反映'
    ],
    '🚽': [
        '馬桶',
        ':toilet:',
        'Bathroom',
        'Loo',
        'Restroom',
        'WC',
        ':white:',
        '廁所'
    ],
    '🚿': [
        '淋浴',
        ':shower:',
        'Shower Head',
        '蓮蓬頭'
    ],
    '🛁': [
        '澡盆',
        ':bathtub:',
        'Bubble Bath',
        ':shower:',
        '浴盆',
        '浴缸'
    ],
    '🧴': [
        '乳液瓶',
        ':location_bottle:',
        '乳液',
        '保濕',
        '保濕乳液',
        '洗髮精',
        '防曬',
        '防曬乳'
    ],
    '🧷': [
        '安全別針',
        ':safety_pin:',
        ':gray:',
        ':grey:',
        '尿布',
        '龐克搖滾'
    ],
    '🧺': [
        '籃子',
        ':basket:',
        ':brown:',
        '洗衣',
        '種植',
        '農作',
        '野餐'
    ],
    '🧻': [
        '捲筒衛生紙',
        ':roll_of_paper:',
        'Toilet Paper',
        ':white:',
        '紙巾',
        '紙捲',
        '衛生紙'
    ],
    '🧼': [
        '肥皂',
        ':bar_of_soap:',
        'Tidy',
        'Clean',
        'Scrub',
        '泡沫',
        '洗澡',
        '清潔',
        '肥皂盒',
        '肥皂盤'
    ],
    '🧽': [
        '海綿',
        ':sponge:',
        ':yellow:',
        '吸收',
        '吸水',
        '多孔',
        '浸泡',
        '清潔',
        '透氣'
    ],
    '🧯': [
        '滅火器',
        ':fire_extinguisher:',
        ':red:',
        '撲滅',
        '滅火'
    ],
    '🚬': [
        '吸煙',
        ':cigarette:',
        'Smoke Symbol',
        '抽煙',
        '香菸',
        '點煙'
    ],
    '⚰️': [
        '棺木',
        ':coffin:',
        'Casket',
        'Funeral',
        ':brown:',
        '棺材'
    ],
    '⚱️': [
        '骨灰罈',
        ':funeral_urn:',
        'Vase',
        '骨灰甕'
    ],
    '🛡️': [
        '盾牌',
        ':shield:'
    ],
    '⚙️': [
        '齒輪',
        ':gear:',
        'Settings',
        'Options',
        ':gray:',
        ':grey:'
    ],
    '⚒️': [
        '鎚子和十字鎬',
        ':hammer_and_pick:',
        'Tools',
        'hammer',
        'pick',
        'tool',
        '十字鎬',
        '鎚子'
    ],
    '🛠️': [
        '鎚子和扳手',
        ':hammer_and_wrench:',
        'Tools',
        'hammer',
        'spanner',
        'tool',
        'wrench',
        '扳手',
        '榔頭和扳手',
        '鎚子'
    ],
    '🔧': [
        '扳手',
        ':wrench:',
        'Tools',
        'home',
        'improvement',
        'spanner',
        'tool'
    ],
    '📒': [
        '帳本',
        ':ledger:',
        'Office',
        'notebook',
        '帳簿',
        '筆記本'
    ],
    '💹': [
        '貨幣升值',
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
        '上揚',
        '圖表',
        '市場走向'
    ],
    '✉️': [
        '郵件',
        ':envelope:',
        'Office',
        'Email',
        'e-mail',
        'letter',
        '信',
        '信封'
    ],
    '🗒️': [
        '線圈筆記本',
        ':spiral_notepad:',
        'Office',
        'note',
        'notepad',
        'pad',
        'spiral',
        '筆記本'
    ],
    '⚖️': [
        '天平',
        ':balance_scale:',
        'Scales of Justice',
        '司法',
        '天枰座'
    ],
    '⛓️': [
        '鍊條',
        ':chains:',
        '鍊子'
    ],
    '🔗': [
        '連結',
        ':link:',
        'Chain',
        'Hyperlink',
        'Linked Chain',
        ':gray:',
        ':grey:',
        '連接',
        '鏈結'
    ],
    '⛓️‍💥': [
        '斷掉的鏈條',
        ':broken_chain:',
        'Chain',
        'Hyperlink',
        'Linked Chain',
        'Unlinked chain',
        ':gray:',
        ':grey:',
        '斷掉、斷開、鏈條、手銬、自由'
    ],
    '💀': [
        '骷髏頭',
        ':skull:',
        'Death',
        'Grey Skull',
        'Skeleton',
        ':white:',
        '怪物',
        '頭骨',
        '骷髏'
    ],
    '☠️': [
        '交叉骷髏頭',
        ':skull_and_crossbones:',
        ':white:',
        '死亡',
        '海盜',
        '頭殼',
        '骷髏頭'
    ],
    '🎡': [
        '摩天輪',
        ':ferris_wheel:',
        'Big Wheel',
        'Fairgroundl',
        'Observation Wheel',
        '遊樂區'
    ],
    '⛽': [
        '加油站',
        'fuel_pump:',
        'Oil',
        'Petrol',
        'Gas',
        ':red:',
        '加油',
        '加油幫浦'
    ],
    '🚨': [
        '警車燈',
        ':rotating_light:',
        ':police_police_car:',
        'Emergency Light',
        'Flashing Light',
        'Siren',
        ':red:',
        '急救',
        '警察'
    ],
    '🚥': [
        '紅綠燈',
        ':horizontal_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        '交通號誌'
    ],
    '🚦': [
        '直式紅綠燈',
        ':vertical_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        '交通號誌',
        '十字路口',
        '紅綠燈'
    ],
    '⚓': [
        '錨',
        ':anchor:',
        'Fisherman',
        '船錨'
    ],
    '🚧': [
        '施工',
        ':construction_sign:',
        'Black And Yellow Striped Sign',
        ':yellow:',
        ':black:',
        '工地',
        '施工中'
    ],
    '🪂': [
        '降落傘',
        ':parachute:',
        '懸掛式滑翔',
        '拖曳傘',
        '滑翔翼',
        '跳傘'
    ],
    '💺': [
        '座位',
        ':seat:',
        'Bus Airplane Train Aeroplane',
        '座椅'
    ],
    '🪐': [
        '帶行星環的行星',
        ':saturn:',
        '土星',
        '土星環'
    ],
    '🎆': [
        '爆竹',
        ':fireworks:',
        'Explosion',
        '慶典',
        '焰火',
        '煙花'
    ],
    '🎇': [
        '煙花',
        ':senko_hanabi:',
        'Firework Sparkler',
        '火紅',
        '焰火'
    ],
    '💷': [
        '英鎊',
        ':pound:',
        ':pound_banknote:',
        '£20 Note',
        'Twenty Quid Note',
        'Banknote with Pound Sign',
        ':purple:',
        'Money',
        '貨幣',
        '鈔票',
        '錢'
    ],
    '💶': [
        '歐元',
        ':euro:',
        ':euro_banknote:',
        '€100 Note',
        'Banknote with Euro Sign',
        ':blue:',
        'Money',
        '一百歐元',
        '貨幣',
        '鈔票',
        '錢'
    ],
    '💵': [
        '美金',
        ':dollar:',
        ':dollar_banknote:',
        '$1 Note',
        'Banknote with Dollar Sign',
        'Dollar Bill',
        'American Dollar',
        ':green:',
        'Money',
        '貨幣',
        '鈔票',
        '錢'
    ],
    '💴': [
        '日幣',
        ':yen:',
        ':yen_banknote:',
        '¥1000 Note',
        'Yen Note',
        'Banknote with Yen Sign',
        ':yellow:',
        'Money',
        '貨幣',
        '鈔票',
        '錢'
    ],
    '⛺': [
        '帳篷',
        ':camping_tent:',
        '露營'
    ],
    '⛲': [
        '噴泉',
        ':fountain:',
        'Water Feature',
        'Water Fountain',
        'Park',
        '噴水池'
    ],
    '💰': [
        '錢袋',
        ':money_bag:',
        'Moneybags',
        'Rich',
        '$',
        '一桶金',
        '錢'
    ],
    '🪎': [
        '藏寶箱',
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
        '寶石',
        '戰利品',
        '搶劫',
        '珠寶',
        '財富',
        '貴重物品',
        '金子',
        '銀',
        '錢'
    ],
    '💸': [
        '錢飛了',
        ':money_with_wings:',
        'Flying Money',
        ' Losing Money',
        '沒錢了',
        '錢跑了'
    ],
    '🏷️': [
        '吊牌',
        ':label_tag:',
        '標籤'
    ],
    '🔖': [
        '書籤',
        ':bookmark:',
        'Price Tag',
        'Tag'
    ],
    '📑': [
        '頁籤',
        ':bookmark_tabs:',
        ':white:',
        '分頁標籤',
        '標籤'
    ],
    '📯': [
        '郵件通知',
        ':postal_horn:',
        'Bugle',
        'French Horn',
        '號角',
        '通知'
    ],
    '🪁': [
        '風箏',
        ':kite:',
        ':purple:',
        '上升',
        '放風箏',
        '飛'
    ],
    '🪀': [
        '溜溜球',
        ':yo_yo:',
        ':yo-yo:',
        '搖擺不定',
        '滾動',
        '玩具'
    ],
    '🎊': [
        '五彩紙屑',
        ':confetti_ball:',
        'Confetti',
        '彩球',
        '慶祝'
    ],
    '🎉': [
        '拉炮',
        ':party_popper:',
        'Celebration',
        'Party Hat',
        '太棒了',
        '慶祝'
    ],
    '🎈': [
        '氣球',
        ':balloon:',
        'Party',
        'Red Balloon',
        ':red:',
        '慶祝',
        '生日'
    ],
    '🌡️': [
        '溫度計',
        ':thermometer:',
        'Hot Weather',
        'Temperature',
        ':red:'
    ],
    '🛢️': [
        '油桶',
        ':oil_drum:',
        '石油'
    ],
    '💣': [
        '炸彈',
        ':bomb:',
        'boom',
        '危險',
        '地雷',
        '爆炸',
        '雷區'
    ],
    '🔪': [
        '菜刀',
        ':kitchen_knife:',
        'Knife',
        'Butchers Knife',
        'Hocho',
        '刀'
    ],
    '🏺': [
        '陶罐',
        ':amphora:',
        'Jar',
        'Vase',
        '容器'
    ],
    '🗺️': [
        '世界地圖',
        ':world_map:',
        '世界',
        '地圖'
    ],
    '🎼': [
        '樂譜',
        ':musical_score:',
        'Sheet Music',
        'Treble Clef',
        '音樂',
        '音符'
    ],
    '🎬': [
        '場記板',
        ':clapper_board:',
        'Cut',
        'Action',
        'Director',
        'Film Slate',
        '開麥拉'
    ],
    '🎻': [
        '小提琴',
        ':violin:',
        'String Quartet',
        'Worlds Smallest Violin',
        '樂器'
    ],
    '🎺': [
        '小號',
        ':trumpet:',
        'Horn',
        'Jazz',
        '樂器'
    ],
    '🪊': [
        '長號',
        ':trombone:',
        'brass',
        'instrument',
        'jazz',
        'music',
        'sad',
        'slide',
        '傷心',
        '悲傷',
        '樂器',
        '滑管',
        '爵士樂',
        '銅管樂器',
        '難過',
        '音樂'
    ],
    '🎸': [
        '吉他',
        ':guitar:',
        'Acoustic Guitar',
        'Bass Guitar',
        'Electric Guitar',
        '樂器',
        '電吉他'
    ],
    '🎷': [
        '薩克斯風',
        ':saxophone:',
        'Jazz',
        'Sax',
        '樂器'
    ],
    '🥁': [
        '鼓',
        ':drum:',
        'Drum with Drumsticks',
        '打擊樂',
        '音樂',
        '鼓棒',
        '鼓槌'
    ],
    '🎹': [
        '鋼琴',
        ':piano:',
        'Musical Keyboard',
        ':white:',
        ':black:',
        '樂器',
        '鍵盤樂器',
        '電子琴'
    ],
    '🪕': [
        '斑鳩琴',
        ':banjo:',
        '弦樂器',
        '樂器',
        '音樂'
    ],
    '🪗': [
        '手風琴',
        ':accordion:',
        '六角手風琴',
        '樂器',
        '音樂'
    ],
    '🪘': [
        '長鼓',
        ':long_drum:',
        '小鼓',
        '康加舞',
        '康加鼓',
        '打擊',
        '樂器',
        '節奏',
        '鼓'
    ],
    '🪉': [
        '豎琴',
        ':harp:',
        'cupid',
        'instrument',
        'love',
        'music',
        'orchestra',
        '丘比特',
        '愛',
        '樂器',
        '樂團',
        '音樂'
    ],
    '🫈': [
        '毛怪',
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
        '大腳怪',
        '大腳野人',
        '巨大',
        '林中野人',
        '森林',
        '毛茸茸',
        '神秘',
        '雪怪'
    ],
    '🎨': [
        '調色板',
        ':artist_palette:',
        'Art',
        'Painting',
        '畫畫',
        '調色盤'
    ],
    '🧩': [
        '拼圖',
        ':puzzle_piece:',
        'Jigsaw Puzzle Piece',
        ':green:',
        '拼',
        '片',
        '益智遊戲',
        '相扣',
        '線索',
        '謎題'
    ],
    '🎲': [
        '骰子',
        ':game_die:',
        'Dice',
        ':white:',
        '擲骰子'
    ],
    '🎭': [
        '戲劇',
        'performing_arts',
        'Theatre',
        'Theater',
        'Drama Masks',
        'Greek Theatre Masks',
        'Tragedy and Comedy Masks',
        'Venice',
        '演員',
        '面具'
    ],
    '🔍': [
        '向左的放大鏡',
        ':mag:',
        ':magnifying_glass_tilted_left:',
        'Magnifier',
        'Search Icon',
        'Left-Pointing Magnifying Glass',
        'Find',
        ':transparent:',
        '搜尋',
        '放大鏡'
    ],
    '🔎': [
        '放大鏡',
        ':mag_right:',
        ':magnifying_glass_tilted_right:',
        'Magnifier',
        'Search Icon',
        'Right-Pointing Magnifying Glass',
        'Find',
        ':transparent:',
        '享有的放大鏡',
        '搜尋',
        '放大'
    ],
    '⌛': [
        '沙漏',
        ':hourglass:',
        ':hourglass_done:',
        'Hourglass',
        'Time',
        'Egg timer',
        'Empty',
        'Ended',
        'Finished',
        'Sand Clock'
    ],
    '⏳': [
        '流動的沙漏',
        ':hourglass_flowing_sand:',
        ':hourglass_not_done:',
        'Hourglass with Flowing Sand',
        'Busy',
        'Time',
        'Egg timer',
        'Flowing',
        'Sand Clock',
        '沙漏',
        '等待'
    ],
    '🕐': [
        '一點',
        ':clock1:',
        ':one_oclock:',
        'Clock Face One OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕜': [
        '一點半',
        ':clock130:',
        ':one_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '時鐘',
        '時間'
    ],
    '🕑': [
        '兩點',
        ':clock2:',
        ':two_oclock:',
        'Clock Face Two OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕝': [
        '兩點半',
        ':clock230:',
        ':two_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕒': [
        '三點',
        ':clock3:',
        ':three_oclock:',
        'Clock Face Three OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕞': [
        '三點半',
        ':clock330:',
        ':three_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕓': [
        '四點',
        ':clock4:',
        ':four_oclock:',
        'Clock Face Four OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕟': [
        '四點半',
        ':clock430:',
        ':four_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕔': [
        '五點',
        ':clock5:',
        ':five_oclock:',
        'Clock Face Five OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕠': [
        '五點半',
        ':clock530:',
        ':five_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕕': [
        '六點',
        ':clock6:',
        ':size_oclock:',
        'Clock Face Six OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕡': [
        '六點半',
        ':clock630:',
        ':six_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕖': [
        '七點',
        ':clock7:',
        ':seven_oclock:',
        'Clock Face Seven OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕢': [
        '七點半',
        ':clock730:',
        ':sever_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕗': [
        '八點',
        ':clock8:',
        ':eight_oclock:',
        'Clock Face Eight OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕣': [
        '八點半',
        ':clock830:',
        ':eight_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕘': [
        '九點',
        ':clock9:',
        ':nine_clock:',
        'Clock Face Nine OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕤': [
        '九點半',
        ':clock930:',
        ':nine_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕙': [
        '十點',
        ':clock10:',
        ':ten_oclock:',
        'Clock Face Ten OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕥': [
        '十點半',
        ':clock1030:',
        ':ten_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕚': [
        '十一點',
        ':click11:',
        ':eleven_oclock:',
        'Clock Face Eleven OClock',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕦': [
        '十一點半',
        ':clock1130:',
        ':eleven_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '🕛': [
        '十二點',
        ':clock12:',
        ':twelve_oclock:',
        'Clock Face Twelve OClock',
        ':gray:',
        ':grey:',
        'Time',
        '午夜',
        '正午'
    ],
    '🕧': [
        '十二點半',
        ':clock1230:',
        ':twelve_thirty:',
        ':gray:',
        ':grey:',
        'Time'
    ],
    '♨️': [
        '溫泉',
        ':hot_springs:',
        'Onsen',
        'Steam',
        ':red:',
        '泡湯',
        '熱氣'
    ],
    '💈': [
        '理髮店',
        ':barber_pole:',
        'Barber Shop',
        'Barbers Stripes',
        'Hairdresser',
        ':blue:',
        ':red:',
        '修面',
        '刮鬍',
        '理髮'
    ],
    '🎪': [
        '馬戲團',
        ':circus_tent:',
        'Big Top',
        'Circus',
        '帳篷',
        '馬戲團帳篷'
    ],
    '💢': [
        '怒',
        ':anger_symbol:',
        'Anger Sign',
        'Vein Pop',
        ':red:',
        '火大',
        '爆青筋'
    ],
    '🫯': [
        '打鬥的雲',
        ':fight_cloud:',
        'argument',
        'brawl',
        'debate',
        'disagreement',
        'fight',
        'ruckus',
        'wrestle',
        '不同意',
        '戰鬥',
        '搏鬥',
        '爭論',
        '辯論',
        '騷動',
        '鬥毆'
    ],
    '🗯️': [
        '爆炸對話框',
        ':right_anger_bubble:',
        ':anger_right:',
        'Zig Zag Bubble',
        'Angry Speech Bubble',
        ':white:',
        '對話框'
    ],
    '🗨️': [
        '黑色對話框',
        ':left_speech_bubble:',
        ':speech_left:',
        '對話框'
    ],
    '💊': [
        '藥丸',
        ':pill:',
        'Capsule',
        'Tablet',
        'Drugs',
        'Sick',
        'ill',
        ':yellow:',
        ':red:',
        '生病',
        '維他命',
        '藥'
    ],
    '🎎': [
        '女兒節',
        ':dolls:',
        'Hinamatsuri',
        'Imperial Dolls',
        'Japanese Dolls',
        '日本娃娃',
        '雛祭'
    ],
    '🎏': [
        '鯉魚旗',
        ':carp_streamer:',
        'Fish Flag',
        'Koinobori',
        'Wind Socks'
    ],
    '🎐': [
        '風鈴',
        ':wind_chime:',
        'Furin',
        'Jellyfish',
        'Wind Bell'
    ],
    '🎀': [
        '蝴蝶結',
        ':ribbon_bow:',
        'Pink Bow',
        'Bow',
        ':pink:',
        '彩帶',
        '絲帶'
    ],
    '🎁': [
        '禮物',
        ':wrapped_gift:',
        'Birthday Present',
        'Christmas Present',
        'Gift',
        'Gift Box',
        'Present',
        'Wrapped Present',
        '慶祝',
        '生日禮物',
        '禮盒'
    ],
    '🎫': [
        '門票',
        ':ticket:',
        'Ticket Stub',
        'World Tour Ticket',
        '入場券',
        '票券',
        '票根'
    ],
    '🃏': [
        '鬼牌',
        ':joker:',
        'Joker Card',
        'Playing Card Black Joker',
        '外卡',
        '小丑',
        '皇牌'
    ],
    '💡': [
        '燈泡',
        ':light_bulb:',
        'Idea',
        'Electric Light Bulb'
    ],
    '🔦': [
        '手電筒',
        ':flashlight:',
        'Torch',
        'Electric Torch'
    ],
    '🏮': [
        '燈籠',
        ':izakaya_lantern:',
        ':lantern:',
        ':red_paper_lantern:',
        'Asian Lantern',
        'Japanese Lantern',
        'Red Lantern',
        'Izakaya Lantern',
        ':red:',
        '居酒屋',
        '紅燈籠'
    ],
    '📦': [
        '包裹',
        ':package:',
        'Box',
        'Parcel',
        ':brown:',
        '寄包裹',
        '紙箱'
    ],
    '📇': [
        '索引卡',
        ':card_index:',
        'Rolodex',
        'System Card',
        'Card Index',
        '名片索引'
    ],
    '🕳️': [
        '洞',
        ':hole:',
        ':black:',
        '坑洞'
    ],
    '👁️‍🗨️': [
        '眼睛對話框',
        ':eye_in_speech_bubble:',
        ':eye_speech_bubble:',
        ':eye-in-speech-bubble:',
        'Eye in Speech Bubble',
        '對話框'
    ],
    '⚜️': [
        '鳶尾花',
        ':fleur_de_lis:',
        'Scouts',
        'New Orleans Saints',
        '百合花'
    ],
    '⚗️': [
        '蒸餾器',
        ':alembic:',
        '化學',
        '蒸餾'
    ],
    '🕯️': [
        '蠟燭',
        ':candle:',
        ':white:',
        '光亮'
    ],
    '🖼️': [
        '裱框畫',
        ':framed_picture:',
        'Painting',
        'Picture Frame',
        'Frame with Picture',
        '畫',
        '畫框'
    ],
    '🛍️': [
        '紙袋',
        ':shopping_bags:',
        '購物袋'
    ],
    '🛒': [
        '購物車',
        ':shopping_cart:',
        'Shopping Trolley',
        ':shopping_trolley:',
        ':gray:',
        ':grey:',
        'Market',
        '推車',
        '購物'
    ],
    '🎟️': [
        '入場券',
        ':admission_tickets:',
        'Theater',
        'Theatre',
        'Party',
        '票券'
    ],
    '🛎️': [
        '服務鈴',
        ':bellhop_bell:',
        ':yellow:',
        ':gold:',
        'Hotel',
        'Reception'
    ],
    '🧾': [
        '收據',
        ':receipt:',
        ':white:',
        'Bill',
        '收執聯',
        '會計',
        '發票',
        '簿記',
        '紙本',
        '記帳',
        '證據',
        '證明'
    ],
    '🧮': [
        '算盤',
        ':abacus:',
        '演算',
        '計算',
        '計算機'
    ],
    '🧫': [
        '培養皿',
        ':petri_dish:',
        '培養',
        '基因',
        '實驗',
        '實驗室',
        '生物',
        '生物學家',
        '細菌'
    ],
    '🧹': [
        '掃帚',
        ':broom:',
        'Brush',
        'Sweep',
        ':yellow:',
        'Tidy',
        'Clean',
        '巫婆',
        '掃',
        '掃地',
        '掃把',
        '清潔',
        '清理'
    ],
    '🎰': [
        '吃角子老虎',
        ':slot_machine:',
        'Casino',
        'Fruit Machine',
        'Gambling',
        'Poker Machine',
        '拉霸機',
        '賭博',
        '賭場'
    ],
    '🦽': [
        '輪椅',
        ':manual_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        '行動不便'
    ],
    '🦼': [
        '電動輪椅',
        ':motorized_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        '行動不便'
    ],
    '🪔': [
        '陶碗油燈',
        ':diya_lamp:',
        '油',
        '油燈',
        '燈',
        '陶碗'
    ],
    '🦯': [
        '導盲手杖',
        ':whie_cane:',
        '盲人',
        '行動不便'
    ],
    '🩸': [
        '血滴',
        ':drop_of_blood:',
        ':red:',
        '受傷',
        '捐血',
        '流血',
        '生理期',
        '藥'
    ],
    '🩹': [
        'OK 繃',
        ':adhesive_bandage:',
        '繃帶'
    ],
    '🩺': [
        '聽診器',
        ':stethoscope:',
        '心跳',
        '藥',
        '醫生'
    ],
    '🪶': [
        '羽毛',
        ':feather:',
        'Animal',
        '輕',
        '飄',
        '飛'
    ],
    '🪤': [
        '捕鼠器',
        ':mouse_trap:',
        '捕鼠',
        '捕鼠夾',
        '誘捕',
        '起司',
        '陷阱',
        '餌'
    ],
    '🫖': [
        '茶壺',
        ':teapot:',
        '壺',
        '泡茶',
        '茶',
        '食物',
        '飲品'
    ],
    '🪨': [
        '石頭',
        ':rock:',
        ':gray:',
        ':grey:',
        '岩石',
        '巨石',
        '巨礫',
        '石材',
        '硬'
    ],
    '🪵': [
        '木頭',
        ':wood:',
        ':brown:',
        '木塊',
        '木料',
        '木材'
    ],
    '🪄': [
        '魔杖',
        ':magin_wand:',
        '巫婆',
        '巫師',
        '魔法',
        '魔術',
        '魔術師'
    ],
    '🔮': [
        '水晶球',
        ':crystal_ball:',
        'Clairvoyant',
        'Fortune Teller',
        'Psychic',
        'Purple Crystal',
        ':purple:',
        '占卜',
        '算命'
    ],
    '🪅': [
        '皮納塔',
        ':pinata:',
        ':piñata:',
        '五月節',
        '慶祝',
        '派對',
        '節慶',
        '糖果',
        '墨西哥'
    ],
    '🪆': [
        '俄羅斯娃娃',
        ':nesting_dolls:',
        'Matryoshka',
        '俄羅斯',
        '多層',
        '娃娃'
    ],
    '🪡': [
        '裁縫針',
        ':swing_needle:',
        '刺繡',
        '線',
        '縫',
        '縫紉',
        '縫衣針',
        '針',
        '針線'
    ],
    '🪢': [
        '繩結',
        ':knot:',
        ':red:',
        ':blue:',
        '交織',
        '打結',
        '細繩',
        '結'
    ],
    '🪙': [
        '硬幣',
        ':coin:',
        '寶藏',
        '歐元',
        '金',
        '金屬',
        '金幣',
        '銀',
        '錢',
        '錢幣'
    ],
    '🪃': [
        '迴力鏢',
        ':boomerang:',
        ':brown:',
        '原住民的',
        '回飛棒',
        '武器',
        '澳洲',
        '迴旋',
        '迴旋鏢'
    ],
    '🪥': [
        '牙刷',
        ':toothbrush:',
        '乾淨',
        '刷子',
        '浴室',
        '清潔',
        '牙齒',
        '衛浴用品'
    ],
    '🪦': [
        '墓石',
        ':headstone:',
        ':gray:',
        ':grey:',
        'RIP',
        '墓',
        '墓園',
        '墓碑',
        '墳墓',
        '安息',
        '死',
        '死亡',
        '紀念'
    ],
    '🪧': [
        '告示牌',
        ':placard:',
        '佈告',
        '公告',
        '告示',
        '標示',
        '標語',
        '標語牌'
    ],
    '🪒': [
        '剃刀',
        ':razor:',
        '剃',
        '鋒利'
    ],
    '🫙': [
        '廣口瓶',
        ':jar:',
        ':transparent:',
        '容器',
        '果醬',
        '沒有東西',
        '空瓶',
        '空的',
        '罐子',
        '調味品',
        '貯存品'
    ],
    '🛞': [
        '輪子',
        ':wheel:',
        'Vehicles',
        'Cars',
        ':black:',
        '圓圈',
        '車',
        '車輛',
        '輪胎',
        '轉動'
    ],
    '🛟': [
        '救生圈',
        ':ring_buoy:',
        'Life Preserver',
        'Life Ring',
        'Boats',
        'Safety',
        'Water',
        'Lifesaving',
        ':red:',
        ':white:',
        '保命工具',
        '安全',
        '救援',
        '救生',
        '救生用具',
        '浮具',
        '浮標',
        '游泳'
    ],
    '🪬': [
        '法蒂瑪之手',
        ':hamsa:',
        'Islam',
        'Judaism',
        'Buddhism',
        'Christianity',
        'Religions',
        'Luck',
        'Protection',
        'Guidance',
        'Feminine Power',
        'Faith',
        ':blue:',
        '保護',
        '幸運',
        '手',
        '指引',
        '法蒂瑪',
        '瑪麗',
        '米利暗',
        '護身符',
        '避邪物'
    ],
    '🪩': [
        '鏡面球',
        ':mirror_ball:',
        'Disco Ball',
        '派對',
        '球',
        '發光',
        '跳舞',
        '迪斯可',
        '鏡子'
    ],
    '🪫': [
        '電量不足',
        ':low_battery:',
        ':red:',
        'Energy',
        'Red',
        'Device',
        'Smartphone',
        'Computer',
        'Console',
        '低電力',
        '低電量',
        '耗盡',
        '電',
        '電池'
    ],
    '🩻': [
        'X 光',
        ':x_ray:',
        ':x-ray:',
        ':blue:',
        '醫學',
        '醫生',
        '骨頭',
        '骨骼',
        '骷髏'
    ],
    '🫧': [
        '泡泡',
        ':bubbles:',
        'Soap Suds',
        'Carbonation',
        'Effervescent Personality',
        ':transparent:',
        '打嗝',
        '水中',
        '清潔',
        '漂浮',
        '珍珠',
        '肥皂'
    ],
    '🪪': [
        '識別證',
        ':identification_card:',
        'Identity',
        'Passport',
        'ID',
        'Country',
        'Security',
        'Travel',
        '執照',
        '安全',
        '憑證',
        '授權',
        '證件',
        '證照',
        '身分證',
        '身分證明'
    ],
    '🧿': [
        '邪眼',
        ':nazar_amulet:',
        'Evil Eye',
        ':blue:',
        '珠子',
        '符咒',
        '藍眼',
        '藍色',
        '護身符',
        '避邪'
    ],
    '🧸': [
        '泰迪熊',
        ':teddy_bear:',
        'Toy',
        ':brown:',
        'Baby',
        'Child',
        'Children',
        '填充',
        '填充玩具',
        '娃娃',
        '毛茸茸',
        '玩具',
        '玩具熊',
        '玩物',
        '長毛絨'
    ],
    '🪽': [
        '翅膀',
        ':wing:',
        'Fly',
        ':white:',
        '天使',
        '神話',
        '翼，翅膀，天使，升天，天堂，飛，神話，飛行',
        '飛翔',
        '飛行',
        '鳥'
    ],
    '🪭': [
        '摺扇',
        ':folding_hand_fan:',
        'Fan',
        'Manual fan',
        'Summer',
        ':red:',
        '害羞',
        '扇子',
        '扇子，降溫，調情，跳舞，害羞，拍手，搧，熱',
        '擺動',
        '涼快',
        '熱',
        '舞蹈'
    ],
    '🪮': [
        '梳子',
        ':hair_pick:',
        'Black culture',
        'Black pride',
        ':black:',
        '梳子，梳，頭髮，打扮，蓬髮',
        '梳理',
        '非洲式髮型',
        '頭髮'
    ],
    '🪈': [
        '長笛',
        ':flute:',
        'Plastic flute',
        'Metal plute',
        'Bamboo flute',
        'Musical instrument',
        ':brown:',
        '木管樂器',
        '橫笛',
        '直笛',
        '管樂器',
        '豎笛',
        '長笛，木管樂，長笛手，樂隊，樂儀隊，短笛，管弦樂團，管樂器，豎笛，音樂，橫笛，樂器',
        '音樂'
    ],
    '🪇': [
        '沙鈴',
        ':maracas:',
        '搖動',
        '敲擊',
        '樂器',
        '沙球，跳舞，趴踢，宴會，搖，恰恰，音樂，樂器，敲擊樂器，打擊樂',
        '音樂',
        '響聲'
    ],
    '🪏': [
        '鏟子',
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
        '挖',
        '洞',
        '鏟'
    ],
    '🧨': [
        '鞭炮',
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
        '火花',
        '火藥',
        '炸藥',
        '煙火',
        '爆炸',
        '爆竹',
        '爆裂物'
    ],
    '🧧': [
        '紅包',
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
        '利事',
        '吉利',
        '壓歲錢',
        '好兆頭',
        '好運',
        '禮物',
        '禮金',
        '紅包袋',
        '錢'
    ],
    '📣': [
        '擴音器',
        ':megaphone:',
        'Announcement',
        'cheering',
        'sound',
        '喇叭'
    ],
    '🎤': [
        '麥克風',
        ':microphone:',
        'Music',
        'karaoke',
        'mic',
        'sing',
        'sound',
        'k歌',
        '卡拉OK',
        '唱歌'
    ],
    '🎠': [
        '旋轉木馬',
        ':carousel_horse:',
        'Travel',
        'carousel',
        'entertainment',
        'horse'
    ]
};
