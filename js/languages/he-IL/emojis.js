// descriptions took from Emojipedia.org
lang = 'he';
//use i18n language code of the browser, more details: https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/i18n/LanguageCode
titles_language[lang] = {
    '🔍': 'Results',
    '🕒': 'Most used emojis',
    '😀': 'Smileys',
    '🙋': 'People',
    '🦊': 'Animals',
    '🅰️': 'Symbols',
    '🍎': 'Food and drinks',
    '🏳️‍🌈': 'Flags',
    '🏊': 'Sports',
    '✈️': 'Travel and places',
    '🖱️': 'Technologies and office',
    '👗': 'Clothes and accessories',
    '🖐️': 'Hands and parts of body',
    '🛎️': 'Other'
};
emojis_language[lang] = [];
/*search*/
emojis_language[lang][0] = {};
/*smileys*/
emojis_language[lang][2] = {
    '😀': [
        'חיוך רחב',
        ':grinning:',
        ':grinning_face:',
        '::):',
        'Happy Face',
        'Smiley Face',
        'חיוך',
        'מחייך',
        'פרצוף',
        'שמח'
    ],
    '😃': [
        'פרצוף עם חיוך רחב ועיניים גדולות',
        ':smiley:',
        ':grinning_face_with_big_eyes:',
        '::D:',
        'Happy Face',
        'Smiley Face',
        'Smiling Face with Open Mouth',
        'חיוך',
        'פה מחייך',
        'פנים מחייכות',
        'פרצוף שמח'
    ],
    '😄': [
        'פרצוף מחייך עם פה פתוח ועיניים מחייכות',
        ':smile:',
        ':grinning_face_with_smiling_eyes:',
        'Happy Face',
        'Smiley Face',
        'Grinning Face With Squinting Eyes',
        'Smiling Face with Open Mouth and Smiling Eyes',
        'חחח',
        'חיוך',
        'פנים מחייכות',
        'צוחק',
        'שמח'
    ],
    '😁': [
        'פרצוף זורח עם עיניים מחייכות',
        ':grin:',
        ':beaming_face_with_smiling_eyes:',
        'Grinning Face with Smiling Eyes',
        'זורח',
        'חיוך',
        'מרוצה',
        'עיניים',
        'פנים מחייכות',
        'פרצוף'
    ],
    '😆': [
        'פרצוף מחייך בפה פתוח ועיניים עצומות',
        ':grinning_squinting_face:',
        ':xD:',
        ':><:',
        'Big Grin',
        'Closed-Eyes Smile',
        'Laughing',
        'Grinning Face With Tightly Closed Eyes',
        'Smiling Face with Open Mouth and Tightly-Closed Eyes',
        'חחח',
        'חיוך',
        'מחייך',
        'עיניים עצומות',
        'פרצוף מחייך',
        'צוחק',
        'צחוק'
    ],
    '😅': [
        'פרצוף מחייך עם טיפת זיעה',
        ':happy_sweat:',
        'Exercise',
        'Happy Sweat',
        'Grinning Face With Squinting Eyes and Sweat Drop',
        'Smiling Face with Open Mouth and Cold Sweat',
        'זיעה',
        'טיפת זיעה',
        'מחייך',
        'מתוח',
        'פרצוף מחייך'
    ],
    '🤣': [
        'מתגלגל על הרצפה מרוב צחוק',
        ':rofl:',
        'Rolling on the Floor Laughing',
        'בוכה',
        'דמעות',
        'חחח',
        'מצחיק',
        'מתגלגל',
        'מתפקע מצחוק',
        'פרצוף',
        'צוחק',
        'צחוק'
    ],
    '😂': [
        'פרצוף עם דמעות שמחה',
        ':lol:',
        'Laughing',
        'Laughing Crying',
        'Laughing Tears',
        'LOL',
        'דמעות',
        'חחח',
        'מצחיק',
        'מתפקע מצחוק',
        'פרצוף',
        'צחוק',
        'שמח',
        'שמחה'
    ],
    '🙂': [
        'פרצוף עם חיוך קטן',
        ':smile:',
        '::):',
        'Slightly Happy',
        'This Is Fine',
        'חיוך',
        'נחמד',
        'פנים מחייכות',
        'פרצוף',
        'פרצוף עם חיוך קל'
    ],
    '🙃': [
        'פרצוף הפוך',
        ':upside-down_face:',
        ':upside_down_face:',
        'Sarcasm',
        'Silly',
        'Upside Down Face',
        'הפוך',
        'פרצוף',
        'פרצוף הפוך מחייך'
    ],
    '😉': [
        'פרצוף קורץ',
        ':winking:',
        ':;):',
        'Wink',
        'Wink Face',
        'Winky Face',
        'פרצוף',
        'קורץ',
        'קריצה'
    ],
    '😊': [
        'פרצוף מחייך עם עיניים מחייכות',
        ':smiling_face:',
        ':^^:',
        'Happy Face',
        'Smile',
        'Smiley Face',
        'חיוך',
        'מסמיק',
        'נבוך',
        'שמח'
    ],
    '😇': [
        'פרצוף מחייך עם הילת מלאך',
        ':smiling_angel:',
        'Angel',
        'Halo',
        'מחייך',
        'מלאך',
        'פני מלאך',
        'פרצוף',
        'תמים'
    ],
    '🥰': [
        'פרצוף מחייך עם לבבות',
        ':smiling_hearts:',
        'In Love Face',
        'Smiling Face with Smiling Eyes and Three Hearts',
        'הערצה',
        'לבבות',
        'לבבות מסביב לפרצוף מחייך',
        'מאוהב',
        'מעריץ',
        'מת עליך'
    ],
    '😍': [
        'פרצוף מחייך עם עיני לבבות',
        'love',
        ':smiling_heart-eyes:',
        ':smiling_heart_eyes:',
        ':*.*:',
        'Heart Eyes',
        'Heart Face',
        'Smiling Face with Heart-Shaped Eyes',
        'אהבה',
        'חולה עליך',
        'חיוך',
        'לבבות',
        'מאוהב',
        'מחייך',
        'עיניים',
        'פרצוף'
    ],
    '🤩': [
        'פרצוף עם עיני כוכבים',
        ':star_eyes:',
        'Excited',
        'Star Eyes',
        'Starry Eyed',
        'Wow Face',
        'Face With Starry Eyes',
        'Grinning Face with Star Eyes',
        'ואו',
        'כוכבים',
        'להט״ב',
        'מחייך',
        'נלהב',
        'עיניים',
        'פרצוף',
        'שמח'
    ],
    '😘': [
        'פרצוף מפריח נשיקה',
        'love',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Blow A Kiss',
        'Blowing Kiss',
        'Kissing',
        'Face Throwing a Kiss',
        'מנשק',
        'נשיקה',
        'פרצוף'
    ],
    '😗': [
        'פרצוף מנשק',
        'kiss',
        ':kissing_face:',
        '::*:',
        '::-*:',
        'Duck Face',
        'Kissy Face',
        'Whistling',
        'אהבה',
        'מנשק',
        'נשיקה',
        'פוצי מוצי',
        'פרצוף'
    ],
    '☺️': [
        'פרצוף מחייך',
        ':smiling_face:',
        'Happy Face',
        'Smiley Face',
        'Smiling',
        'White Smiling Face',
        'חיוך',
        'מחייך',
        'מסופק',
        'פרצוף',
        'רגוע'
    ],
    '😚': [
        'פרצוף מנשק עם עיניים סגורות',
        ':kissing_face:',
        'Kiss Face',
        'Kissy Face',
        'אוהב',
        'מנשק',
        'נשיקה',
        'נשיקה עם עיניים סגורות',
        'סגורות',
        'עיניים',
        'פרצוף'
    ],
    '😙': [
        'פרצוף מנשק עם עיניים מחייכות',
        ':kissing_face:',
        'Kiss Face',
        'Kissy',
        'Whistle',
        'Whistling',
        'אהבה',
        'אוהב',
        'אוהבת',
        'חיוך',
        'מנשק',
        'נשיקה עם עיניים מחייכות',
        'עיניים',
        'פרצוף'
    ],
    '😋': [
        'פרצוף של הנאה מאוכל טעים',
        ':savoring_face:',
        'Goofy',
        'Hungry',
        'Smiling Face Licking Lips',
        'Face Savouring Delicious Food',
        'Yum Yum',
        'אוכל טעים',
        'טעים',
        'יאמי',
        'מוציא לשון',
        'מחייך'
    ],
    '😛': [
        'פרצוף מוציא לשון',
        ':tongue_face:',
        '::P:',
        'Cheeky',
        'Tongue Face',
        'Tongue-Out',
        'Face with Stuck-Out Tongue',
        'דווקא',
        'לשון',
        'מחייך',
        'משרבב לשון',
        'פרצוף'
    ],
    '😜': [
        'פרצוף מוציא לשון וקורץ',
        ':winking:',
        ':;P:',
        'Crazy',
        'Crazy Face',
        'Winking Face With Stuck-Out Tongue',
        'Face with Stuck-Out Tongue and Winking Eye',
        'לשון',
        'מחייך',
        'פרצוף',
        'קורץ',
        'שובב'
    ],
    '🤪': [
        'פרצוף משוגע',
        ':crazy_face:',
        'Crazy Eyes',
        'Excited',
        'Wild',
        'Goofy Face',
        'Grinning Face with One Large and One Small Eye',
        'מוזר',
        'משוגע',
        'עין',
        'עיניים',
        'פסיכי'
    ],
    '😝': [
        'פרצוף מוציא לשון ועוצם עיניים בחוזקה',
        ':tongue_face:',
        ':xP:',
        'Tongue Out',
        'Face With Stuck Out Tongue and Tightly-Closed Eyes',
        'Face with Stuck-Out Tongue and Tightly-Closed Eyes',
        'לועג',
        'לשון',
        'מגעיל',
        'מוציא לשון',
        'מחייך',
        'עיניים עצומות',
        'פרצוף'
    ],
    '🤑': [
        'פרצוף עם סימני דולר בעיניים ובלשון',
        ':money-mouth_face:',
        ':money_mouth_face:',
        '::$:',
        'Dollar Sign Eyes',
        'Money Face',
        'Rich',
        'דולר',
        'כסף',
        'לשון',
        'משכורת',
        'סימני דולר',
        'פרצוף',
        'תאב בצע'
    ],
    '🤗': [
        'פרצוף מחבק',
        ':hugging_face:',
        'Hug',
        'Hugging',
        'Hugs',
        'Happy Face With Hugging Hands',
        'חיבוק',
        'ידיים',
        'מחייך',
        'פרצוף'
    ],
    '🤭': [
        'פרצוף עם יד על הפה',
        ':oops:',
        'Face with Hand Over Mouth',
        'Smiling Face with Smiling Eyes and Hand Covering Mouth',
        'אוי',
        'אופס',
        'טעות'
    ],
    '🤫': [
        'פרצוף עושה סימן לשקט',
        ':shushing_face:',
        'Shush',
        'Shushing Face',
        'Hush',
        'Quiet',
        'Silence',
        'Silent',
        'Face with Finger Covering Closed Lips',
        'הס',
        'סוד',
        'שקט',
        'ששש'
    ],
    '🤔': [
        'פרצוף חושב',
        ':thinking_face:',
        '?',
        'Hmm',
        'Thinking Face',
        'Chin Thumb',
        'Thinker',
        'Throwing Shade',
        'חושב',
        'מהרהר',
        'פרצוף',
        'תוהה'
    ],
    '🤐': [
        'פרצוף עם פה סגור ברוכסן',
        'silent',
        'silence',
        ':zip_face:',
        'Zipper-Mouth Face',
        'Lips Sealed',
        'Sealed Lips',
        'Zip It',
        'Face With a Zipper Mouth',
        'אין מילים',
        'לשתוק',
        'סגור',
        'פה',
        'פרצוף',
        'רוכסן',
        'ריצ׳רץ׳',
        'שותק',
        'שקט'
    ],
    '🤨': [
        'פרצוף עם גבות מורמות',
        ':face_with_raised_eyebrow:',
        'Colbert',
        'The Rock',
        'Face With Raised Eyebrow',
        'Face with One Eyebrow Raised',
        'לא מאמין',
        'מטיל ספק',
        'ספקן',
        'פקפקן',
        'פרצוף'
    ],
    '😐': [
        'פרצוף חסר הבעה',
        ':neutral_face:',
        ':|',
        'Face With Straight Mouth',
        'Straight Faced',
        'חסר הבעה',
        'לא מצחיק',
        'לא משנה',
        'פרצוף'
    ],
    '😑': [
        'פרצוף חסר הבעה ועיניים סגורות',
        ':expressionless_face:',
        '-_-',
        'Face With Straight Mouth',
        'Straight Face',
        'חסר הבעה',
        'פרצוף'
    ],
    '😶': [
        'פרצוף ללא פה',
        ':face_without_mouth:',
        'Blank Face',
        'Mouthless',
        'Silence',
        'Silent',
        'פה',
        'פרצוף',
        'פרצוף בלי פה',
        'שותק',
        'שקט'
    ],
    '😏': [
        'פרצוף זחוח',
        ':smirking_face:',
        'Flirting',
        'Sexual Face',
        'Smug Face',
        'Suggestive Smile',
        'אחלה',
        'בוס',
        'זחוח',
        'משוויץ',
        'סנוב',
        'עף על עצמו',
        'פרצוף'
    ],
    '😒': [
        'פרצוף לא מתרשם',
        ':unamused_face:',
        'Dissatisfied',
        'Meh',
        'Side-Eye',
        'Unimpressed',
        'לא משועשע',
        'לא מתרשם',
        'פרצוף',
        'פרצוף מקנא',
        'פרצוף משועמם'
    ],
    '🙄': [
        'פרצוף מגלגל עיניים',
        ':face_with_rolling_eye:',
        ':eye_roll:',
        'Eye Roll',
        'גלגול עיניים',
        'למעלה',
        'מגלגל',
        'עיניים',
        'פרצוף'
    ],
    '😬': [
        'פרצוף חושף שיניים',
        ':awkward:',
        'Awkward',
        'Eek',
        'Foot In Mounth',
        'Nervous',
        'Snapchat Mutual #1 Best Friend',
        'חושף שיניים',
        'מבוכה',
        'מוטרד',
        'פרצוף',
        'שיניים',
        'שיניים חשוקות'
    ],
    '🤥': [
        'פרצוף עם אף פינוקיו',
        ':lying_face:',
        'Liar',
        'Long Nose',
        'Pinocchio',
        'אף ארוך',
        'פינוקיו',
        'שקר',
        'שקרן'
    ],
    '😌': [
        'פרצוף של אנחת רווחה',
        ':relieved_face:',
        'Content',
        'Pleased',
        'הקלה',
        'מחייך',
        'נחת',
        'סיפוק',
        'עיניים',
        'עצומות',
        'רגוע'
    ],
    '😔': [
        'פרצוף מהורהר',
        ':sad_face:',
        'Pensive Face',
        'Pensive',
        'Sad',
        'Sadface',
        'Sorrowful',
        'Sad Pensive Face',
        'מאוכזב',
        'מהורהר',
        'עיניים עצומות',
        'עצוב',
        'פרצוף'
    ],
    '😪': [
        'פרצוף ישנוני',
        ':sleepy_face:',
        'Side-Tear',
        'Snot Bubble',
        'בוכה',
        'ישנוני',
        'מנוזל',
        'מצונן',
        'עצוב',
        'פרצוף'
    ],
    '🤤': [
        'פרצוף מזיל ריר',
        ':saliva_face:',
        'Drooling Face',
        'Drool',
        'מזיל',
        'מרייר',
        'פרצוף',
        'ריר'
    ],
    '😴': [
        'פרצוף ישן',
        ':sleeping_face:',
        ':zzz:',
        'Zzz',
        'Sleep Face',
        'Snoring',
        'Zzz Face',
        'ישן',
        'ישנה',
        'לילה טוב',
        'נוחר',
        'עייף',
        'פרצוף',
        'שינה'
    ],
    '🥱': [
        'פרצוף מפהק',
        'tired',
        ':yawning_face:',
        'לילה טוב',
        'לישון',
        'עייף',
        'עייפות',
        'פיהוק',
        'שעמום'
    ],
    '😷': [
        'פרצוף עם מסיכת מנתח',
        'sick',
        'doc',
        ':face_with_medical_mask:',
        'Coronavirus',
        'COVID-19',
        'Mask Face',
        'Surgical Mask',
        'ill',
        'זיהום אוויר',
        'חולה',
        'מגיפה',
        'מגפה',
        'מנתח',
        'מסיכה',
        'עשן',
        'קורונה'
    ],
    '🤒': [
        'פרצוף עם מדחום',
        ':face_with_thermometer:',
        ':sick:',
        ':ill:',
        'Ill',
        'Sick',
        'חולה',
        'חום',
        'מדחום',
        'מדידת חום',
        'פרצוף'
    ],
    '🤕': [
        'פרצוף עם תחבושת ראש',
        'hospital',
        'sick',
        ':face_with_head-bandage:',
        ':face_with_head_bandage:',
        'Bandaged Head',
        'Clumsy',
        'Injured',
        'ill',
        'חבול',
        'כואב',
        'פצוע',
        'פציעה',
        'פרצוף',
        'תחבושת על הראש'
    ],
    '🤢': [
        'פרצוף סובל מבחילה',
        'sick',
        ':nauseated_face:',
        'Disgust',
        'Green Face',
        'Vomit',
        ':green:',
        'ill',
        'איכסה',
        'בחילה',
        'הקאה',
        'להקיא',
        'מגעיל',
        'פרצוף'
    ],
    '🤮': [
        'פרצוף מקיא',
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
        'בחילה',
        'הקאה',
        'להקיא'
    ],
    '🤧': [
        'פרצוף מקנח אף',
        'sick',
        ':sneezing_face:',
        'Gesundheit',
        'ill',
        'אף',
        'אפצ׳י',
        'חולה',
        'מצונן',
        'מקנח',
        'מתעטש',
        'פרצוף'
    ],
    '🥵': [
        'מת מחום',
        ':hot_face:',
        'Overheated Face',
        ':red:',
        'חולה',
        'מותש',
        'מזיע',
        'מכת חום',
        'פרצוף אדום'
    ],
    '🥶': [
        'למות מקור',
        ':cold_face:',
        'Cool',
        'Chill',
        'Freezing Face',
        ':blue:',
        'מת מקור',
        'פרצוף',
        'קופא',
        'קפוא',
        'קר',
        'קרח'
    ],
    '🥴': [
        'שיכור',
        ':woozy_face:',
        'Drunk Face',
        'Face with Uneven Eyes and Wavy Mouth',
        'מבולבל',
        'מסוחרר',
        'מעוך',
        'סחרחורת',
        'פרצוף'
    ],
    '😵': [
        'פרצוף עם סחרחורת',
        ':dizzy_face:',
        'Cross Eyes Face',
        'Spiral Eyes Face',
        'מסוחרר',
        'פרצוף'
    ],
    '🤯': [
        'ראש מתפוצץ',
        'boom',
        ':exploding_head:',
        'Mind Blown',
        'Shocked Face with Exploding Head',
        'המום',
        'פרצוף מתפוצץ',
        'שוק'
    ],
    '🤠': [
        'פרצוף עם כובע בוקרים',
        ':cowboy_hat_face:',
        'Cowboy',
        'Cowboy Face',
        'Face with Cowboy Hat',
        'בוקרים',
        'כובע',
        'פרצוף',
        'קאובוי'
    ],
    '🥳': [
        'חגיגה',
        ':partying_face:',
        'Party Face',
        'Face with Party Horn and Party Hat',
        'יום הולדת',
        'מזל טוב',
        'מסיבה',
        'פרצוף חוגג'
    ],
    '😎': [
        'פרצוף מחייך עם משקפי שמש',
        ':smiling_face_with_sunglasses:',
        'Cool',
        'Mutual Best Friends (Snapchat)',
        'Sunglasses',
        'חיוך',
        'מגניב',
        'מחייך',
        'משקפיים',
        'פרצוף',
        'שמח',
        'שמש'
    ],
    '🤓': [
        'פרצוף של חנון',
        ':nerd_face:',
        'Nerdy',
        'אבו ארבע',
        'חכם',
        'חנון',
        'מומחה',
        'מחייך',
        'משקפופר',
        'משקפיים',
        'פרצוף עם משקפיים'
    ],
    '🧐': [
        'פרצוף עם מונוקל',
        ':face_with_monocle:',
        'כבד',
        'משעמם',
        'פרצוף'
    ],
    '😕': [
        'פרצוף מבולבל',
        ':confused_face:',
        '::/:',
        '::S:',
        'Nonplussed',
        'Puzzled',
        'לא יודע',
        'מבולבל',
        'מבלבל',
        'סתם',
        'עצוב',
        'פרצוף'
    ],
    '😟': [
        'פרצוף מודאג',
        ':worried_face:',
        '::(:',
        'Sad',
        'Sadface',
        'לחוץ',
        'מה יהיה',
        'מודאג',
        'מתוח',
        'פרצוף'
    ],
    '🙁': [
        'פרצוף עם מבט עצוב',
        ':slightly_frowning_face:',
        '::(:',
        'Slightly Sad',
        'באסה',
        'מבט עצוב',
        'עצוב',
        'פרצוף'
    ],
    '☹️': [
        'פרצוף עצוב',
        ':frowning_face:',
        '::(:',
        'Megafrown',
        'White Frowning Face',
        'עצוב',
        'פרצוף'
    ],
    '😮': [
        'פרצוף עם פה פתוח',
        ':wow:',
        '::O:',
        'Oh my!',
        'Face with Open Mouth',
        'Open Mouth',
        'Surprised Face With Open Mouth',
        'הפתעה',
        'וואו',
        'מופתע',
        'פה',
        'פרצוף'
    ],
    '😯': [
        'פרצוף מופתע',
        ':husked_face:',
        '::O:',
        'Surprise',
        'Surprised Face',
        'המום',
        'ואו',
        'מה?',
        'מופתע',
        'פרצוף'
    ],
    '😲': [
        'פרצוף נדהם',
        ':shocked_face:',
        '::O:',
        'Wow',
        'Astonished Face',
        'Drunk Face',
        'Gasping Face',
        'המום',
        'נדהם',
        'פה',
        'פה פעור',
        'פרצוף',
        'פתוח'
    ],
    '😳': [
        'פרצוף נדהם וסמוק',
        ':flushed_face:',
        '::$:',
        'Blushing Face',
        'Embarrassed',
        'Shame',
        'Face With Wide Open Eyes',
        'הלם',
        'מסמיק',
        'נדהם',
        'עיניים',
        'שוק',
        'תדהמה'
    ],
    '🫪': [
        'פרצוף מעוות',
        ':distorted_face:',
        'anxiety',
        'bloated',
        'panic',
        'shocked',
        'surprised',
        'vulnerable',
        'המום',
        'חרדה',
        'מופתע',
        'נפוח',
        'פאניקה',
        'פגיע'
    ],
    '🥺': [
        'מתחנן',
        ':pleading_face:',
        '::(:',
        'Begging',
        'Glossy Eyes',
        'Simp',
        'Face with Pleading Eyes',
        'בבקשה',
        'למה',
        'עיניים מתחננות',
        'עצוב',
        'פרצוף מתחנן',
        'רחמים'
    ],
    '😦': [
        'פרצוף עצוב עם פה פתוח',
        ':frowning_face_with_open_mouth:',
        ':D::',
        'Yawning',
        'הלם',
        'עצוב',
        'פה',
        'פרצוף',
        'שוק'
    ],
    '😧': [
        'פרצוף מיוסר',
        ':anguished_face:',
        ':anguished:',
        ':D::',
        'Pained Face',
        'הלם',
        'ואו',
        'מטורף',
        'מיוסר',
        'מפוחד',
        'פוחד',
        'פרצוף'
    ],
    '😨': [
        'פרצוף מפוחד',
        ':scared:',
        ':D::',
        'Fearful Face',
        'Surprised',
        'לחוץ',
        'מפוחד',
        'מפחד',
        'פוחד',
        'פרצוף'
    ],
    '😰': [
        'פרצוף מפחד עם זיעה קרה',
        ':anxious_face_with_sweat:',
        'Blue Face',
        'Concerned Face',
        'Nervous Face',
        'Face with Open Mouth and Cold Sweat',
        'זיעה קרה',
        'מפוחד',
        'מפחד',
        'פרצוף'
    ],
    '😥': [
        'פרצוף מאוכזב עם דמעה',
        ':sad_but_relieved_face:',
        '::(:',
        'Eyebrow Sweat',
        'Disappointed but Relieved Face',
        'דמעה',
        'כמעט',
        'מאוכזב',
        'עצוב',
        'פרצוף'
    ],
    '😢': [
        'פרצוף בוכה',
        ':crying_face:',
        '::(:',
        'Crying',
        'Tear',
        'בוכה',
        'דמעה',
        'מבואס',
        'מתגעגע',
        'עצוב',
        'פרצוף'
    ],
    '😭': [
        'פרצוף בוכה בקול',
        ':loudly_crying_face:',
        'Bawling',
        'Crying',
        'Sad Tears',
        'Sobbing',
        'בוכה',
        'בקול',
        'דמעות',
        'פרצוף'
    ],
    '😱': [
        'פרצוף צורח בפחד',
        ':face_screaming_in_fear:',
        'Home Alone',
        'Scream',
        'Screaming Face',
        'אימה',
        'בהלה',
        'מונק',
        'פחד',
        'פרצוף',
        'צועק',
        'צורח'
    ],
    '😖': [
        'פרצוף מתוסכל',
        ':confounded_face:',
        'Quivering Mouth',
        'Scrunched Face',
        'כועס',
        'מתוסכל',
        'עצבן',
        'פרצוף'
    ],
    '😣': [
        'פרצוף סובל',
        ':persevering_face:',
        'Helpless Face',
        'Scrunched Eyes',
        'כאב',
        'להתרכז',
        'סובל',
        'פרצוף'
    ],
    '😞': [
        'פרצוף מאוכזב',
        ':disappointed_face:',
        '::(:',
        'Sad',
        'Sadface',
        'באסה',
        'מאוכזב',
        'מבאס',
        'עצוב',
        'פרצוף'
    ],
    '😓': [
        'פרצוף עם זיעה קרה',
        ':downcast_face_with_sweat:',
        'Hard Work',
        'Sad Sweat Face',
        'Face with Cold Sweat',
        'באסה',
        'זיעה קרה',
        'טיפה',
        'מבואס',
        'עצוב',
        'פרצוף'
    ],
    '😩': [
        'פרצוף מותש',
        ':weary_face:',
        'Distraught Face',
        'Wailing',
        'באסה',
        'בוכה',
        'מבאס',
        'מותש',
        'עייף',
        'עצוב',
        'פרצוף'
    ],
    '😫': [
        'פרצוף עייף',
        ':tired_face:',
        'Exhausted',
        'Fed Up',
        'Distraught Face',
        'מפהק',
        'עייף',
        'עצוב',
        'פרצוף'
    ],
    '😤': [
        'פרצוף עם קיטור יוצא מהאף',
        ':face_with_steam_from_nose:',
        'Airing of Grievances',
        'Frustrated',
        'Mad Face',
        'Steaming',
        'Huffing With Anger Face',
        'אף',
        'זועם',
        'כועס',
        'פרצוף',
        'קיטור'
    ],
    '😡': [
        'פרצוף זועף',
        'fuck',
        ':pouting_face:',
        'Angry Face',
        'Grumpy Face',
        'Mad Face',
        'Red Face',
        ':red:',
        'זועם',
        'זועף',
        'כועס',
        'פרצוף'
    ],
    '😠': [
        'פרצוף כועס',
        ':angry_face:',
        'Angry',
        'Grumpy Face',
        'זועם',
        'זועף',
        'כועס',
        'פרצוף'
    ],
    '🤬': [
        'פרצוף עם סמלים על הפה',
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
        'כועס',
        'מעוצבן',
        'מקלל',
        'סמלים על הפה',
        'קללות'
    ],
    '🥲': [
        'פרצוף מחייך עם דמעה',
        ':smiling_face_with_tear:',
        'גאווה',
        'דומע',
        'דמעה',
        'חיוך עם דמעה',
        'מחייך',
        'מרגש',
        'מתרגש'
    ],
    '😮‍💨': [
        'פרצוף נושף',
        ':face_exhaling:',
        'Sigh',
        'בלי אוויר',
        'משתנק',
        'משתעל',
        'מתנשם',
        'מתנשף',
        'נושף',
        'נחנק',
        'שיעול'
    ],
    '😵‍💫': [
        'פרצוף עם עיני ספירלה',
        ':face_with_spiral_eyes:',
        'Dizzy Face',
        'בחילה',
        'בלבול',
        'בלבלה',
        'בצרה',
        'היפנוזה',
        'חלחלה',
        'מבולבל',
        'מסוחרר',
        'סחרחורת',
        'פרצוף'
    ],
    '😶‍🌫️': [
        'פרצוף בעננים',
        'smoke',
        ':face_in_clouds:',
        'Brain Fog',
        'Forgetful',
        'Haze',
        'בעננים',
        'בערפל',
        'חולמני',
        'מפוזר',
        'ראש בעננים'
    ],
    '🥸': [
        'פרצוף עם תחפושת',
        ':disguised_face:',
        'גבות',
        'הסוואה',
        'מסיכה',
        'מצחיק',
        'משקפיים',
        'פרצוף',
        'שפם',
        'תחפושת'
    ],
    '🫠': [
        'פרצוף נמס',
        ':melting_face:',
        'איזה חום',
        'חם',
        'מזיע',
        'מתמוסס',
        'נוזל',
        'נמס',
        'נעלם'
    ],
    '🫢': [
        'פרצוף עם יד על הפה ועיניים פעורות',
        ':face_with_open_eyes_and_hand_over_mouth:',
        'omg',
        'הפתעה',
        'חוסר אמון',
        'חרדה',
        'יראה',
        'מביך',
        'מפחד',
        'פרצוף המום',
        'שוק',
        'תדהמה'
    ],
    '🫣': [
        'פרצוף מציץ עם יד על העיניים',
        ':face_with_peeking_eye:',
        'בושה',
        'הצצה',
        'מתבייש',
        'נבוך',
        'פרצוף מסמיק',
        'שקוע במשהו'
    ],
    '🫡': [
        'פרצוף מצדיע',
        ':saluting_face:',
        'Military',
        'Army',
        'RAF',
        'Navy',
        'בהצלחה',
        'דרך צלחה',
        'הצדעה',
        'חם כאן',
        'כן המפקד/ת',
        'צבא'
    ],
    '🫥': [
        'פרצוף עם קו מקווקו',
        ':dotted_line_face:',
        ':transparent:',
        'בלתי נראה',
        'דיכאון',
        'מדוכא',
        'מופנם',
        'מחבוא',
        'מסתתר',
        'נחבא אל הכלים',
        'נעלם',
        'פרצוף מיואש'
    ],
    '🫤': [
        'פרצוף מעקם את הפה',
        ':face_with_diagonal_mouth:',
        'ככה ככה',
        'לא בטוח',
        'מאוכזב',
        'מבולבל',
        'מה',
        'מתוסכל',
        'ספקן'
    ],
    '🥹': [
        'פרצוף עם דמעות',
        ':face_holding_back_tears:',
        'בכי',
        'גאווה',
        'התנגדות',
        'התרגשות',
        'כעס',
        'נחת',
        'עצוב',
        'פרצוף עם דמעות בעיניים',
        'שמחה'
    ],
    '🫨': [
        'פרצוף רועד',
        ':shaking_face:',
        'מופתע',
        'מטורף',
        'פאניקה',
        'פרצוף',
        'רוטט',
        'רועד',
        'רטט',
        'רעידות',
        'רעידת אדמה'
    ],
    '🙂‍↔️': [
        'מנענע ראש מצד לצד',
        ':head_shaking_horizontally:',
        'לא',
        'מנענע'
    ],
    '🙂‍↕️': [
        'מנענע ראש מלמעלה למטה',
        ':head_shaking_vertically:',
        'כן',
        'נד'
    ],
    '🫩': [
        'פרצוף עם שקיות מתחת לעיניים',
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
        'ישנוני',
        'עייף',
        'פרצוף',
        'שקיות',
        'תשוש'
    ],
    '😈': [
        'פרצוף מחייך עם קרניים',
        ':smiling_face_with_horns:',
        'Devil',
        'Devil Horns',
        'Happy Devil',
        'Purple Devil',
        'Red Devil',
        ':purple:',
        'אגדות',
        'חיוך מרושע',
        'חיוך עם קרניים',
        'פרצוף',
        'קרניים',
        'שד',
        'שטן'
    ],
    '👿': [
        'פרצוף כועס עם קרניים',
        ':angry_face_with_horns:',
        'Devil',
        'Devil Horns',
        'Purple Devil',
        'Purple Goblin',
        'Sad Devil',
        'Imp',
        ':purple:',
        'זדוני',
        'זועף',
        'כועס',
        'פרצוף',
        'קרניים',
        'שטן'
    ],
    '🤡': [
        'פרצוף ליצן',
        ':clown_face:',
        'Creepy Clown',
        'Evil Clown',
        'Scary Clown',
        'ליצן',
        'פרצוף'
    ],
    '👽': [
        'חייזר',
        ':alien:',
        'ET',
        'חוצן',
        'חלל',
        'יצור',
        'עב״מ',
        'פרצוף'
    ],
    '👾': [
        'מפלצת חייזרית',
        ':alien_monster:',
        'Space Invader',
        'Video Game Monster',
        'חוצן',
        'חייזר',
        'חלל',
        'משחק מחשב',
        'עב״ם'
    ],
    '🤖': [
        'רובוט',
        ':robot:',
        'Robot Face',
        'פרצוף',
        'פרצוף של רובוט'
    ],
    '👹': [
        'מפלצת',
        ':ogre:',
        'Mask Face',
        'Oni',
        'Red Monster',
        'Japanese Ogre',
        ':red:',
        'אדום',
        'יצור',
        'מפחיד',
        'עוג',
        'פרצוף',
        'קרניים'
    ],
    '👻': [
        'רוח רפאים',
        ':ghost:',
        'Halloween',
        'יצור',
        'לשון',
        'מוות',
        'מחייך',
        'פרצוף'
    ],
    '🗣️': [
        'צללית ראש מדבר',
        ':speaking_head:',
        'Mansplaining',
        'Shout',
        'Shouting',
        'Speaking Head in Silhouette',
        ':blue:',
        'דיבור',
        'מדבר',
        'פרצוף',
        'צללית',
        'ראש',
        'שיעול'
    ],
    '👤': [
        'צללית ראש וחזה',
        ':bust_in_silhouette:',
        'Shadow',
        'Silhouette',
        'User',
        'Silhouette of Person',
        ':blue:',
        'חזה',
        'צל',
        'צללית',
        'ראש'
    ],
    '🫂': [
        'אנשים מתחבקים',
        ':people_hugging:',
        ':blue:',
        'אהבה',
        'חיבוק',
        'ניחום',
        'פרידה',
        'תודה'
    ],
    '👥': [
        'שתי צלליות ראש וחזה',
        ':busts_in_silhouette:',
        'Shadows',
        'Silhouettes',
        'Users',
        'Silhouette of Two People',
        ':blue:',
        'חברים',
        'חזה',
        'צללית',
        'ראש'
    ]
};
/*people*/
emojis_language[lang][3] = {
    '👶{{skin_tone}}': [
        'תינוק',
        ':baby:',
        'Child',
        'Toddler',
        'פעוט',
        'קטן'
    ],
    '🧒{{skin_tone}}': [
        'ילד',
        ':child:',
        'Gender Neutral Child',
        'א-בינארי',
        'ילדה',
        'צעיר'
    ],
    '👧{{skin_tone}}': [
        'בת',
        ':girl:',
        ':woman:',
        'ילדה',
        'נערה',
        'פעוטה',
        'צעירה'
    ],
    '👦{{skin_tone}}': [
        'בן',
        ':boy:',
        ':man:',
        'bright-eyed',
        'child',
        'grandson',
        'kid',
        'son',
        'young',
        'younger',
        'ילד',
        'ינוקא',
        'נער',
        'פעוט',
        'צעיר'
    ],
    '🧑{{skin_tone}}': [
        'אדם',
        ':person:',
        'Gender Neutral Adult',
        'Adult',
        'בגיר',
        'ללא מגדר',
        'מבוגר',
        'מגדר נייטרלי'
    ],
    '🧔{{skin_tone}}': [
        'אדם מזוקן',
        ':person_beard:',
        'Beard',
        'Bearded Person',
        ':person:',
        'אדם',
        'גבר',
        'היפסטר',
        'זקן',
        'מזוקן'
    ],
    '🧑{{skin_tone}}‍🦰': [
        'אדם: שיער ג׳ינג׳י',
        ':person_red_hair:',
        'Ginger Person',
        'Person Redhead',
        'Person With Red Hair',
        ':person:',
        'אדם',
        'בגיר',
        'ללא מגדר',
        'מבוגר',
        'מגדר נייטרלי',
        'שיער ג׳ינג׳י'
    ],
    '🧑{{skin_tone}}‍🦱': [
        'אדם: שיער מתולתל',
        ':person_curly_hair:',
        'Person With Curly Hair',
        ':person:',
        'אדם',
        'בגיר',
        'ללא מגדר',
        'מבוגר',
        'מגדר נייטרלי',
        'שיער מתולתל'
    ],
    '🧑{{skin_tone}}‍🦳': [
        'אדם: שיער לבן',
        ':person_white_hair:',
        'Person With Gray Hair',
        ':person:',
        'אדם',
        'בגיר',
        'ללא מגדר',
        'מבוגר',
        'מגדר נייטרלי',
        'שיער לבן'
    ],
    '🧑{{skin_tone}}‍🦲': [
        'אדם: קירח',
        ':person_bald:',
        'Person With No Hair',
        ':person:',
        'אדם',
        'בגיר',
        'ללא מגדר',
        'מבוגר',
        'מגדר נייטרלי',
        'קירח'
    ],
    '👱{{skin_tone}}': [
        'אדם עם שיער בלונדיני',
        ':person_blond_hair:',
        'Person With Blonde Hair',
        ':person:',
        'אדם',
        'איש',
        'בלונד',
        'בלונדיני',
        'בלורית',
        'גבר',
        'פנים'
    ],
    '👨{{skin_tone}}': [
        'איש',
        ':man:',
        'Male',
        'Moustache Man',
        'בחור',
        'בן אדם',
        'גבר',
        'חבר',
        'נער'
    ],
    '🧔{{skin_tone}}‍♂️': [
        'גבר עם זקן',
        ':man_beard:',
        'Beard',
        'Bearded Man',
        'Bearded Person',
        ':man:',
        'גבר',
        'גבר: זקן',
        'זקן'
    ],
    '👨{{skin_tone}}‍🦰': [
        'איש: שיער ג׳ינג׳י',
        ':man_red_hair:',
        'Ginger Man',
        'Man Redhead',
        'Man With Red Hair',
        ':man:',
        'איש',
        'בחור',
        'בן אדם',
        'גבר',
        'חבר',
        'נער',
        'שיער ג׳ינג׳י'
    ],
    '👨{{skin_tone}}‍🦱': [
        'איש: שיער מתולתל',
        ':man_curly_hair:',
        'Man With Curly Hair',
        ':man:',
        'איש',
        'בחור',
        'בן אדם',
        'גבר',
        'חבר',
        'נער',
        'שיער מתולתל'
    ],
    '👨{{skin_tone}}‍🦳': [
        'איש: שיער לבן',
        ':man_white_hair:',
        'Man With Gray Hair',
        ':man:',
        'איש',
        'בחור',
        'בן אדם',
        'גבר',
        'חבר',
        'נער',
        'שיער לבן'
    ],
    '👨{{skin_tone}}‍🦲': [
        'איש: קירח',
        ':man_bald:',
        'Man With No Hair',
        ':man:',
        'איש',
        'בחור',
        'בן אדם',
        'גבר',
        'חבר',
        'נער',
        'קירח'
    ],
    '👱{{skin_tone}}‍♂️': [
        'בלונדיני',
        ':man_blond_hair:',
        'Man With Blonde Hair',
        ':man:',
        'איש',
        'גבר'
    ],
    '👩{{skin_tone}}': [
        'אישה',
        ':woman:',
        'Female',
        'Lady',
        'Yellow Woman',
        'בחורה',
        'בלונדינית',
        'בת',
        'נערה',
        'עלמה',
        'תספורת'
    ],
    '🧔{{skin_tone}}‍♀️': [
        'אישה עם זקן',
        ':woman_beard:',
        'Beard',
        'Bearded Woman',
        ':woman:',
        'אישה',
        'אישה: זקן',
        'זקן'
    ],
    '👩{{skin_tone}}‍🦰': [
        'אישה: שיער ג׳ינג׳י',
        ':woman_red_hair:',
        'Ginger Woman',
        'Woman Redhead',
        'Woman With Red Hair',
        ':woman:',
        'אישה',
        'בחורה',
        'בלונדינית',
        'בת',
        'נערה',
        'עלמה',
        'שיער ג׳ינג׳י',
        'תספורת'
    ],
    '👩{{skin_tone}}‍🦱': [
        'אישה: שיער מתולתל',
        ':woman_curly_hair:',
        'Woman With Curly Hair',
        ':woman:',
        'אישה',
        'בחורה',
        'בלונדינית',
        'בת',
        'נערה',
        'עלמה',
        'שיער מתולתל',
        'תספורת'
    ],
    '👩{{skin_tone}}‍🦳': [
        'אישה: שיער לבן',
        ':woman_white_hair:',
        'Woman With Gray Hair',
        ':woman:',
        'אישה',
        'בחורה',
        'בלונדינית',
        'בת',
        'נערה',
        'עלמה',
        'שיער לבן',
        'תספורת'
    ],
    '👩{{skin_tone}}‍🦲': [
        'אישה: קירח',
        ':woman_bald:',
        'Woman With No Hair',
        ':woman:',
        'אישה',
        'בחורה',
        'בלונדינית',
        'בת',
        'נערה',
        'עלמה',
        'קירח',
        'תספורת'
    ],
    '👱{{skin_tone}}‍♀️': [
        'בלונדינית',
        ':woman_blond_hair:',
        'Woman With Blonde Hair',
        ':woman:',
        'אישה'
    ],
    '👴{{skin_tone}}': [
        'איש זקן',
        ':older_man:',
        ':older:',
        'Elderly Man',
        'Grandpa',
        'Old Man',
        ':man:',
        'אדם',
        'איש',
        'בן',
        'גבר',
        'זקן',
        'מבוגר'
    ],
    '👵{{skin_tone}}': [
        'אישה זקנה',
        ':older_woman:',
        ':older:',
        'Elderly Woman',
        'Grandma',
        'Nanna',
        'Old Lady',
        'Old Woman',
        ':woman:',
        'אדם',
        'אישה',
        'בת',
        'גברת',
        'זקנה',
        'מבוגרת',
        'סבתא'
    ],
    '🧓{{skin_tone}}': [
        'איש מבוגר',
        ':older_person:',
        ':older:',
        'Gender Neutral Older Adult',
        ':person:',
        'זקן',
        'זקנה',
        'מבוגר',
        'מבוגרת',
        'מגדר נייטרלי'
    ],
    '👼{{skin_tone}}': [
        'מלאך תינוק',
        ':baby_angel:',
        'Angel',
        'Cherub',
        'Cupid',
        'Putto',
        'אגדה',
        'מלאך',
        'פנטסיה',
        'תינוק'
    ],
    '🎅{{skin_tone}}': [
        'סנטה קלאוס',
        ':santa_claus:',
        'Saint Nicholas',
        'Sinterklaas',
        'Father Christmas',
        ':man:',
        'חג המולד',
        'כריסמס',
        'מתנות',
        'סנטה'
    ],
    '🤶{{skin_tone}}': [
        'גב׳ סנטה',
        ':mrs_claus:',
        'Mother Christmas',
        ':woman:',
        'גב’ קלאוס',
        'גברת',
        'חג המולד',
        'סנטה'
    ],
    '🧑{{skin_tone}}‍🎄': [
        'קלאוס',
        ':mx_clause:',
        'Person Christmas',
        ':person:',
        'איש',
        'אישה',
        'גב׳ סנטה',
        'גב’ קלאוס',
        'חג המולד',
        'כריסמס',
        'סנטה',
        'קריסמס'
    ],
    '🤴{{skin_tone}}': [
        'נסיך עם כתר',
        ':price:',
        ':man:',
        'כתר',
        'מלך',
        'נסיך'
    ],
    '👸{{skin_tone}}': [
        'נסיכה',
        ':pricess:',
        'Blonde Girl',
        'Girl With Crown',
        'Girl With Tiara',
        ':woman:',
        'אגדה',
        'כתר',
        'מלכה'
    ],
    '🫅{{skin_tone}}': [
        'פרצוף עם כתר',
        ':person_with_crown:',
        ':person:',
        'אציל',
        'מלך',
        'מלכה',
        'מלכותי',
        'נסיך',
        'נסיכה'
    ],
    '👳{{skin_tone}}‍♂️': [
        'גבר עם טורבן',
        ':man_wearing_turban:',
        ':wearing_turban:',
        'Arab',
        'Muslim',
        'Sikh',
        'Turban',
        ':man:',
        'איש',
        'גבר',
        'טורבן'
    ],
    '👳{{skin_tone}}‍♀️': [
        'אישה עם טורבן',
        ':woman_wearing_turban:',
        ':wearing_turban:',
        'Arab',
        'Muslim',
        'Sikh',
        'Turban',
        ':woman:',
        'אישה',
        'טורבן'
    ],
    '👳{{skin_tone}}': [
        'אדם עם טורבן',
        ':person_wearing_turban:',
        ':wearing_turban:',
        'Arab',
        'Muslim',
        'Sikh',
        'Turban',
        ':person:',
        'אדם',
        'אדם חובש טורבן',
        'איש',
        'גבר',
        'חובש טורבן',
        'טורבן'
    ],
    '👲{{skin_tone}}': [
        'אדם עם כובע סיני',
        ':person_with_skullcap:',
        'Asian Man',
        'Man With Chinese Cap',
        'Man with Gua Pi Mao',
        ':person:',
        'כובע',
        'סיני'
    ],
    '🧕{{skin_tone}}': [
        'אישה עם רעלה',
        ':woman_with_headscarf:',
        'Hijab',
        'Person with Headscarf',
        ':woman:',
        'חג׳אב',
        'חיג׳אב',
        'צעיף',
        'רעלה'
    ],
    '🤵{{skin_tone}}‍♀️': [
        'אישה בטוקסידו',
        ':woman_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Woman In Suit',
        'Wedding',
        ':woman:',
        'אישה',
        'אשה',
        'חליפה',
        'טוקסידו'
    ],
    '🤵{{skin_tone}}‍♂️': [
        'גבר בטוקסידו',
        ':man_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Man In Suit',
        'Wedding',
        ':man:',
        'איש',
        'גבר',
        'חליפה',
        'טוקסידו'
    ],
    '🤵{{skin_tone}}': [
        'איש בטוקסידו',
        ':person_in_tuxedo:',
        ':tuxedo:',
        'Groom',
        'Person In Suit',
        'Wedding',
        ':person:',
        'אדם',
        'איש',
        'חליפה',
        'חליפת ערב',
        'חתן',
        'טוקסידו',
        'פורמלי'
    ],
    '👰{{skin_tone}}‍♂️': [
        'איש עם הינומה',
        ':man_with_veil:',
        ':veil:',
        'Wedding',
        'Bridegroom',
        'Marriage',
        ':man:',
        'איש',
        'איש בהינומה',
        'הינומה'
    ],
    '👰{{skin_tone}}‍♀️': [
        'אישה עם הינומה',
        ':woman_with_veil:',
        ':veil:',
        'Wedding',
        'Bride',
        'Bride with Veil',
        'Marriage',
        ':woman:',
        'אישה',
        'אישה בהינומה',
        'הינומה'
    ],
    '👰{{skin_tone}}': [
        'כלה עם הינומה',
        ':person_with_veil:',
        ':veil:',
        'Wedding',
        'Marriage',
        ':person:',
        'הינומה',
        'חתונה',
        'כלה'
    ],
    '👨{{skin_tone}}‍🍼': [
        'איש מניק תינוק',
        ':man_feeding_baby:',
        ':feeding_baby:',
        ':man:',
        'אבא',
        'איש',
        'איש מניק',
        'הנקה',
        'תינוק'
    ],
    '👩{{skin_tone}}‍🍼': [
        'אישה מניקה תינוק',
        ':woman_feeding_baby:',
        ':feeding_baby:',
        ':woman:',
        'אישה',
        'אמא',
        'הנקה',
        'מניקה',
        'תינוק'
    ],
    '🧑{{skin_tone}}‍🍼': [
        'הנקה של תינוק',
        ':person_feeding_baby:',
        ':feeding_baby:',
        ':person:',
        'אבא',
        'איש',
        'אישה',
        'בקבוק',
        'האכלה',
        'הנקה',
        'חלב',
        'תינוק'
    ],
    '🥷{{skin_tone}}': [
        'נינג׳ה',
        ':ninja:',
        'אומנויות לחימה',
        'לוחם'
    ],
    '🫃{{skin_tone}}': [
        'איש עם בטן היריון',
        ':pregnant_man:',
        ':pregnant:',
        'Pregnancy',
        ':man:',
        'בטן',
        'גבר',
        'היריון',
        'כרס',
        'נפוח',
        'שמן'
    ],
    '🤰{{skin_tone}}': [
        'אישה בהיריון',
        ':pregnant_woman:',
        ':pregnant:',
        'Pregnancy',
        'Pregnant Lady',
        ':woman:',
        'אישה',
        'היריון',
        'הרה',
        'הריונית'
    ],
    '🫄{{skin_tone}}': [
        'בהריון',
        ':pregnant_person:',
        ':pregnant:',
        'Pregnancy',
        ':person:',
        'אישה בהיריון',
        'בטן',
        'היריון',
        'הריון',
        'כרס',
        'נפוח',
        'נפוחה',
        'שמן'
    ],
    '🤱{{skin_tone}}': [
        'אישה מניקה',
        ':breast-feeding:',
        ':breast_feeding:',
        'Breastfeeding',
        'אמהות',
        'הנקה',
        'חלב אם',
        'מיניקה',
        'מניקה',
        'תינוק'
    ],
    '🦸{{skin_tone}}‍♂️': [
        'סופרמן',
        ':man_superhero:',
        ':superhero:',
        ':man:',
        'גיבור',
        'גיבור על'
    ],
    '🦸{{skin_tone}}‍♀️': [
        'סופרוומן',
        ':woman_superhero:',
        ':superhero:',
        ':woman:',
        'אישה',
        'גיבורה',
        'גיבורת על'
    ],
    '🦸{{skin_tone}}': [
        'גיבור על',
        ':person_superhero:',
        ':superhero:',
        ':person:',
        'גיבורה',
        'גיבורת על',
        'טוב',
        'כוחות על'
    ],
    '🦹{{skin_tone}}‍♂️': [
        'רשע בעל כוחות על',
        ':man_supervillain:',
        ':supervillain:',
        ':man:',
        'כוחות הרשע',
        'כוחות על',
        'נבל',
        'פושע',
        'רשע'
    ],
    '🦹{{skin_tone}}‍♀️': [
        'מרשעת על',
        ':woman_supervillain:',
        ':supervillain:',
        ':woman:',
        'כוחות הרשע',
        'מרשעת',
        'פושעת'
    ],
    '🦹{{skin_tone}}': [
        'נבל על',
        ':person_supervillain:',
        ':supervillain:',
        ':person:',
        'כוחות הרשע',
        'נבל',
        'פושע',
        'רשע'
    ],
    '🧙{{skin_tone}}‍♂️': [
        'קוסם עם זקן',
        ':man_mage:',
        ':mage:',
        'Sorcerer',
        'Wizard',
        ':man:',
        'כישוף',
        'מכשף',
        'קוסם',
        'קסם'
    ],
    '🧙{{skin_tone}}‍♀️': [
        'קוסמת',
        ':woman_mage:',
        ':mage:',
        'Witch',
        'Sorceress',
        'Wizard',
        ':woman:',
        'כישוף',
        'מכשפה',
        'קסם'
    ],
    '🧙{{skin_tone}}': [
        'קוסם',
        ':person_mage:',
        ':mage:',
        'Wizard',
        ':person:',
        'אדם',
        'אשף',
        'כישוף',
        'מכשף',
        'משחק תפקידים',
        'פנטזיה',
        'קסם'
    ],
    '🧚{{skin_tone}}‍♂️': [
        'פיה בן',
        ':man_fairy:',
        ':fairy:',
        ':man:',
        'אוברון',
        'פוק'
    ],
    '🧚{{skin_tone}}‍♀️': [
        'פיה בת',
        ':woman_fairy:',
        ':fairy:',
        ':woman:',
        'טיטניה',
        'טינקרבל'
    ],
    '🧚{{skin_tone}}': [
        'פיה',
        ':person_fairy:',
        ':fairy:',
        ':person:',
        'אגדה',
        'טיטניה',
        'טינקרבל',
        'כנפיים',
        'מיתוס',
        'פנטזיה',
        'שדונת'
    ],
    '🧛{{skin_tone}}‍♂️': [
        'ערפד בן',
        ':man_vampire:',
        ':vampire:',
        'Dracula',
        ':man:',
        'דרקולה'
    ],
    '🧛{{skin_tone}}‍♀️': [
        'ערפדית',
        ':woman_vampire:',
        ':vampire:',
        ':woman:',
        'באפי',
        'דרוסילה'
    ],
    '🧛{{skin_tone}}': [
        'ערפד',
        ':person_vampire:',
        ':vampire:',
        ':person:',
        'אדם ערפד',
        'דם',
        'דרקולה',
        'האלווין',
        'חי מת',
        'ניבים',
        'על טבעי',
        'שיניים',
        'תחפושת'
    ],
    '🧜{{skin_tone}}‍♂️': [
        'בן ים',
        ':merman:',
        'Merboy',
        ':man:',
        'טריטון'
    ],
    '🧜{{skin_tone}}‍♀️': [
        'בת הים',
        ':mermaid:',
        'Mergirl',
        ':woman:',
        'סירונית'
    ],
    '🧜{{skin_tone}}': [
        'בתולת ים',
        ':merperson:',
        ':person:',
        'בת הים',
        'בת ים',
        'ים'
    ],
    '🧝{{skin_tone}}‍♂️': [
        'אלף בן',
        ':man_elf:',
        ':elf:',
        ':man:',
        'יצור קסום'
    ],
    '🧝{{skin_tone}}‍♀️': [
        'אלפית',
        ':woman_elf:',
        ':elf:',
        ':woman:',
        'יצור קסום'
    ],
    '🧝{{skin_tone}}': [
        'אלף',
        ':person_elf:',
        ':elf:',
        ':person:',
        'אדם שדון',
        'יצור קסום',
        'מיסטי',
        'מיתוס',
        'פולקלור',
        'פנטזיה',
        'שדון'
    ],
    '🧞‍♂️': [
        'דמון',
        ':man_genie:',
        ':genie:',
        ':man:',
        'אשמדאי',
        'ג׳יני',
        'שד',
        'שדון'
    ],
    '🧞‍♀️': [
        'שדה',
        ':woman_genie:',
        ':genie:',
        ':woman:',
        'ג׳יני',
        'שדונית'
    ],
    '🧞': [
        'שד',
        ':person_genie:',
        ':genie:',
        ':person:',
        'ג׳ין',
        'ג׳יני',
        'משאלה',
        'משאלות',
        'שדון'
    ],
    '🕵{{skin_tone}}‍♂️': [
        'חוקר פרטי',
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
        'איש',
        'בלש',
        'גבר',
        'מרגל'
    ],
    '🕵{{skin_tone}}‍♀️': [
        'חוקרת פרטית',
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
        'אישה',
        'בלשית',
        'מרגלת'
    ],
    '🕵{{skin_tone}}': [
        'בלש',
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
        'מרגל'
    ],
    '💂{{skin_tone}}‍♂️': [
        'מאבטח',
        ':man_guard:',
        ':guard:',
        'British Guardsman',
        'Foot Guard',
        ':man:',
        'איש',
        'גבר',
        'שומר'
    ],
    '💂{{skin_tone}}‍♀️': [
        'שומרת',
        ':woman_guard:',
        ':guard:',
        'British Guardsman',
        'Foot Guard',
        ':woman:',
        'אישה',
        'ארמון באקינגהאם',
        'לונדון',
        'מאבטחת',
        'משמר המלכה'
    ],
    '💂{{skin_tone}}': [
        'שומר',
        ':person_guard:',
        ':guard:',
        'British Guardsman',
        'Foot Guard',
        ':person:',
        'אבטחה',
        'אנגליה',
        'ארמון בקינגהאם',
        'באקינגהאם',
        'לונדון',
        'מאבטח',
        'משמר המלכה',
        'שמירה'
    ],
    '👮{{skin_tone}}‍♂️': [
        'קצין משטרה',
        ':man_police_officer:',
        ':police_officer:',
        'Cop',
        'Police',
        'Policeman',
        ':man:',
        'איש',
        'גבר',
        'משטרה',
        'שוטר'
    ],
    '👮{{skin_tone}}‍♀️': [
        'קצינת משטרה',
        ':woman_police_officer:',
        ':police_officer:',
        'Cop',
        'Police',
        'Policewoman',
        ':woman:',
        'אדם',
        'אישה',
        'חוק',
        'מעצר',
        'משטרה',
        'צו מעצר',
        'שוטרת',
        'שוטרת סמויה'
    ],
    '👮{{skin_tone}}': [
        'שוטר',
        ':person_police_officer:',
        ':police_officer:',
        'Cop',
        'Police',
        ':person:',
        'אדם',
        'זימון לבית משפט',
        'חוק',
        'חוק וסדר',
        'מעצר',
        'משטרה',
        'סוכן חשאי',
        'קצין משטרה'
    ],
    '👨{{skin_tone}}‍🚒': [
        'לוחם אש',
        ':man_firefighter:',
        ':firefighter:',
        ':man:',
        'איש',
        'גבר',
        'כבאי',
        'כיבוי',
        'מכבי אש'
    ],
    '👩{{skin_tone}}‍🚒': [
        'לוחמת אש',
        ':woman_firefighter:',
        ':firefighter:',
        ':woman:',
        'אישה',
        'כבאית',
        'כיבוי',
        'מכבי אש'
    ],
    '🧑{{skin_tone}}‍🚒': [
        'לוחם/ת אש',
        ':person_firefighter:',
        ':firefighter:',
        ':person:',
        'כבאות',
        'כבאי',
        'כבאית',
        'כיבוי',
        'לוחם אש',
        'לוחמת אש',
        'מכבי אש'
    ],
    '👨{{skin_tone}}‍✈️': [
        'טייס',
        ':man_pilot:',
        ':pilot:',
        ':man:',
        'אדם',
        'איש',
        'גבר',
        'מטוס'
    ],
    '👩{{skin_tone}}‍✈️': [
        'טייסת',
        ':woman_pilot:',
        ':pilot:',
        ':woman:',
        'אדם',
        'אישה',
        'מטוס'
    ],
    '🧑{{skin_tone}}‍✈️': [
        'טייס/ת',
        ':person_pilot:',
        ':pilot:',
        ':person:',
        'טייס',
        'טייסת',
        'טיסה',
        'מטוס'
    ],
    '👨{{skin_tone}}‍💻': [
        'טכנולוג',
        ':man_technologist:',
        ':technologist:',
        'Man Technologist',
        ':man:',
        'איש',
        'גבר',
        'הייטק',
        'חוקר',
        'מפתח',
        'מתכנת',
        'תוכנה'
    ],
    '👩{{skin_tone}}‍💻': [
        'טכנולוגית',
        ':woman_technologist:',
        ':technologist:',
        ':woman:',
        'אישה',
        'חוקרת',
        'מפתחת',
        'מתכנתת',
        'תוכנה'
    ],
    '🧑{{skin_tone}}‍💻': [
        'טכנולוג/ית',
        ':person_technologist:',
        ':technologist:',
        ':person:',
        'טכנולוג',
        'טכנולוגית',
        'ממציא',
        'מפתח',
        'מפתחת',
        'מתכנת',
        'מתכנתת'
    ],
    '👨{{skin_tone}}‍🎤': [
        'זמר',
        ':man_singer:',
        ':singer:',
        'Bowie',
        'Aladdin Sane',
        ':man:',
        'איש',
        'בדרן',
        'גבר',
        'כוכב',
        'רוק',
        'שחקן'
    ],
    '👩{{skin_tone}}‍🎤': [
        'זמרת',
        ':woman_singer:',
        ':singer:',
        ':woman:',
        'אישה',
        'בדרנית',
        'כוכבת',
        'רוק',
        'שחקנית'
    ],
    '🧑{{skin_tone}}‍🎤': [
        'זמר/ת',
        ':person_singer:',
        ':singer:',
        ':person:',
        'אומן',
        'אמן',
        'אמנית',
        'זמר',
        'זמרת',
        'שחקן',
        'שחקנית'
    ],
    '👨{{skin_tone}}‍🎨': [
        'אמן',
        ':man_artist:',
        ':artist:',
        ':man:',
        'איש',
        'גבר',
        'צבעים',
        'צייר'
    ],
    '👩{{skin_tone}}‍🎨': [
        'אמנית',
        ':woman_artist:',
        ':artist:',
        ':woman:',
        'אישה',
        'מקצוע',
        'צבעים',
        'ציירת'
    ],
    '🧑{{skin_tone}}‍🎨': [
        'אומן/ית',
        ':person_artist:',
        ':artist:',
        ':person:',
        'אומן',
        'אומנות',
        'אומנית',
        'אמן',
        'אמנות',
        'אמנית',
        'צבעים'
    ],
    '👷{{skin_tone}}‍♂️': [
        'בנאי',
        ':man_contruction_worker:',
        ':contruction_worker:',
        ':man:',
        'איש',
        'בניין',
        'גבר',
        'פועל'
    ],
    '👷{{skin_tone}}‍♀️': [
        'פועלת בניין',
        ':woman_contruction_worker:',
        ':contruction_worker:',
        ':woman:',
        'אישה',
        'בניין',
        'מהנדסת',
        'פועלת'
    ],
    '👷{{skin_tone}}': [
        'פועל בניין',
        ':person_contruction_worker:',
        ':contruction_worker:',
        ':person:',
        'אדם',
        'איש',
        'בטיחות',
        'מהנדס',
        'עובד בבניין',
        'עובד בניין',
        'פועל',
        'קסדה'
    ],
    '👨{{skin_tone}}‍🚀': [
        'אסטרונאוט',
        ':man_astronaut:',
        ':astronaut:',
        'Man Cosmonaut',
        ':man:',
        'איש',
        'גבר',
        'חלל',
        'חללית',
        'משימת חלל'
    ],
    '👩{{skin_tone}}‍🚀': [
        'אסטרונאוטית',
        ':woman_astronaut:',
        ':astronaut:',
        'Woman Cosmonaut',
        ':woman:',
        'אישה',
        'חלל',
        'חללית'
    ],
    '🧑{{skin_tone}}‍🚀': [
        'אסטרונאוט/ית',
        ':person_astronaut:',
        ':astronaut:',
        'Person Cosmonaut',
        ':person:',
        'אסטרונאוט',
        'אסטרונאוטית',
        'חלל',
        'חללית'
    ],
    '👨{{skin_tone}}‍🔬': [
        'מדען',
        ':man_scientist:',
        ':scientist:',
        ':man:',
        'איש',
        'ביולוג',
        'גבר',
        'כימאי',
        'מהנדס',
        'מעבדה',
        'ניסוי',
        'פיזיקאי'
    ],
    '👩{{skin_tone}}‍🔬': [
        'מדענית',
        ':woman_scientist:',
        ':scientist:',
        ':woman:',
        'אישה',
        'ביולוגית',
        'כימאית',
        'מהנדסת',
        'מקצוע',
        'ניסוי',
        'פיזיקאית'
    ],
    '🧑{{skin_tone}}‍🔬': [
        'מדען/ית',
        ':person_scientist:',
        ':scientist:',
        ':person:',
        'ביולוג',
        'ביולוגית',
        'מדען',
        'מדענית',
        'מהנדס',
        'מהנדסת'
    ],
    '👨{{skin_tone}}‍💼': [
        'עובד משרד',
        ':man_office_worker:',
        ':office_worker:',
        'CEO',
        'Businessman',
        ':man:',
        'אדריכל',
        'איש עסקים',
        'גבר',
        'מנהל',
        'משרד',
        'פקיד',
        'צווארון לבן'
    ],
    '👩{{skin_tone}}‍💼': [
        'עובדת משרד',
        ':woman_office_worker:',
        ':office_worker:',
        'Businesswoman',
        'CEO',
        ':woman:',
        'אדריכלית',
        'אישה',
        'אשת עסקים',
        'מנהלת',
        'משרד',
        'פקידה',
        'צווארון לבן'
    ],
    '🧑{{skin_tone}}‍💼': [
        'עובד/ת משרד',
        ':person_office_worker:',
        ':office_worker:',
        'Business',
        'CEO',
        ':person:',
        'אדריכל',
        'אדריכלית',
        'מנהל',
        'מנהלת',
        'עבודה משרדית',
        'עסק',
        'צווארון לבן'
    ],
    '👨{{skin_tone}}‍🏭': [
        'פועל',
        ':man_factory_worker:',
        ':factory_worker:',
        ':man:',
        'איש',
        'גבר',
        'מפעיל',
        'עובד מפעל',
        'עובד תעשייה'
    ],
    '👩{{skin_tone}}‍🏭': [
        'פועלת',
        ':woman_factory_worker:',
        ':factory_worker:',
        ':woman:',
        'אישה',
        'מפעילה',
        'מפעל',
        'מרכיבה',
        'עובדת',
        'עובדת תעשייה'
    ],
    '🧑{{skin_tone}}‍🏭': [
        'פועל/ת',
        ':person_factory_worker:',
        ':factory_worker:',
        ':person:',
        'בית חרושת',
        'מפעל',
        'פועל',
        'פועלת',
        'תעשייה'
    ],
    '👨{{skin_tone}}‍🔧': [
        'מכונאי',
        ':man_mechanic:',
        ':mechanic:',
        ':man:',
        'אינסטלטור',
        'איש',
        'איש מקצוע',
        'גבר',
        'חשמלאי',
        'טכנאי',
        'שיפוצניק',
        'שרברב'
    ],
    '👩{{skin_tone}}‍🔧': [
        'מכונאית',
        ':woman_mechanic:',
        ':mechanic:',
        ':woman:',
        'אינסטלטורית',
        'אישה',
        'אשת מקצוע',
        'חשמלאית',
        'טכנאית',
        'שרברבית'
    ],
    '🧑{{skin_tone}}‍🔧': [
        'מכונאי/ת',
        ':person_mechanic:',
        ':mechanic:',
        ':person:',
        'אינסטלטור',
        'אינסטלטורית',
        'חשמלאי',
        'חשמלאית',
        'מכונאי',
        'מכונאית',
        'שרברב'
    ],
    '👨{{skin_tone}}‍🍳': [
        'טבח',
        ':man_cook:',
        ':cook:',
        'Man Chef',
        'Male Chef',
        ':man:',
        'אדם',
        'גבר',
        'מבשל',
        'מקצוע',
        'שף'
    ],
    '👩{{skin_tone}}‍🍳': [
        'טבחית',
        ':woman_cook:',
        ':cook:',
        'Woman Chef',
        'Female Chef',
        ':woman:',
        'אישה',
        'מבשלת',
        'שפית'
    ],
    '🧑{{skin_tone}}‍🍳': [
        'טבח/ית',
        ':person_cook:',
        ':cook:',
        'Person Chef',
        ':person:',
        'טבח',
        'טבחית',
        'שף',
        'שפית'
    ],
    '👨{{skin_tone}}‍🌾': [
        'חקלאי',
        ':man_farmer:',
        ':farmer:',
        ':man:',
        'אדם',
        'איש',
        'גנן',
        'חוואי'
    ],
    '👩{{skin_tone}}‍🌾': [
        'חקלאית',
        ':woman_farmer:',
        ':farmer:',
        ':woman:',
        'אישה',
        'גננית',
        'חוואית',
        'עובדת משק'
    ],
    '🧑{{skin_tone}}‍🌾': [
        'חקלאי/ת',
        ':person_farmer:',
        ':farmer:',
        ':person:',
        'גנן',
        'גננת',
        'חווה',
        'חקלאות',
        'חקלאי',
        'חקלאית'
    ],
    '👨{{skin_tone}}‍⚖️': [
        'שופט',
        ':man_judge:',
        ':judge:',
        ':man:',
        'אדם',
        'איש',
        'בית משפט',
        'גבר',
        'מאזניים',
        'משפט',
        'צדק'
    ],
    '👩{{skin_tone}}‍⚖️': [
        'שופטת',
        ':woman_judge:',
        ':judge:',
        ':woman:',
        'אדם',
        'אישה',
        'בית משפט',
        'מאזניים',
        'משפט',
        'צדק'
    ],
    '🧑{{skin_tone}}‍⚖️': [
        'שופט/ת',
        ':person_judge:',
        ':judge:',
        ':person:',
        'מאזני הצדק',
        'מאזניים',
        'משפט',
        'משפטים',
        'שופט',
        'שופטת'
    ],
    '👨{{skin_tone}}‍🏫': [
        'מורה',
        ':man_teacher:',
        ':teacher:',
        ':man:',
        'איש',
        'בן',
        'גבר',
        'מנחה',
        'מרצה',
        'פרופסור'
    ],
    '👩{{skin_tone}}‍🏫': [
        'מוֹרָה',
        ':woman_teacher:',
        ':teacher:',
        ':woman:',
        'אישה',
        'מורה',
        'מנחה',
        'מקצוע',
        'מרצה',
        'פרופסורית'
    ],
    '🧑{{skin_tone}}‍🏫': [
        'מצוות המורים',
        ':person_teacher:',
        ':teacher:',
        ':person:',
        'מדריך',
        'מדריכה',
        'מורה',
        'מלמדת',
        'מרצה',
        'עוזר הוראה',
        'צוות הוראה'
    ],
    '👨{{skin_tone}}‍🎓': [
        'סטודנט',
        ':man_student:',
        ':student:',
        ':man:',
        'אוניברסיטה',
        'איש',
        'גבר',
        'הצטיינות',
        'לימודים',
        'מכללה',
        'מצטיין',
        'תלמיד'
    ],
    '👩{{skin_tone}}‍🎓': [
        'סטודנטית',
        ':woman_student:',
        ':student:',
        ':woman:',
        'אוניברסיטה',
        'אישה',
        'בוגרת',
        'בת',
        'מכללה',
        'תלמידה'
    ],
    '🧑{{skin_tone}}‍🎓': [
        'סטודנט/ית',
        ':person_student:',
        ':student:',
        ':person:',
        'בוגר',
        'בוגרת',
        'סטודנט',
        'סטודנטית'
    ],
    '👨{{skin_tone}}‍⚕️': [
        'רופא',
        ':man_health_worker:',
        ':health_worker:',
        'Male Doctor',
        'Male Nurse',
        ':man:',
        'אדם',
        'אח',
        'איש',
        'דוקטור',
        'מטפל',
        'שירותי בריאות'
    ],
    '👩{{skin_tone}}‍⚕️': [
        'רופאה',
        ':woman_health_worker:',
        ':health_worker:',
        'Female Doctor',
        'Female Nurse',
        ':woman:',
        'אדם',
        'אחות',
        'אישה',
        'מטפלת',
        'שירותי בריאות'
    ],
    '🧑{{skin_tone}}‍⚕️': [
        'עובד בשירותי הבריאות',
        ':person_health_worker:',
        ':health_worker:',
        'Person Doctor',
        'Person Nurse',
        ':person:',
        'אח',
        'דוקטור',
        'מטפל',
        'רופא',
        'תרפיסט'
    ],
    '🤷{{skin_tone}}‍♂️': [
        'גבר מושך בכתפיו',
        ':man_shrugging:',
        ':shrugging:',
        'idk man',
        'dunno',
        ':man:',
        'אולי',
        'אין לי מושג',
        'איש',
        'גבר',
        'לא אכפת לי',
        'לא בטוח',
        'לא יודע',
        'מושך בכתפיים',
        'נראה לי',
        'ספק'
    ],
    '🤷{{skin_tone}}‍♀️': [
        'אישה מושכת בכתפיה',
        ':woman_shrugging:',
        ':shrugging:',
        'idk woman',
        'dunno',
        ':woman:',
        'אין לי מושג',
        'אישה',
        'לא אכפת לי',
        'לא בטוחה',
        'לא יודעת',
        'לא משנה לי',
        'מושכת בכתפיים',
        'ספק'
    ],
    '🤷{{skin_tone}}': [
        'מישהי מושכת בכתפיה',
        ':person_shrugging:',
        ':shrugging:',
        'idk person',
        'dunno',
        ':person:',
        'אדישה',
        'אולי',
        'אין לי מושג',
        'אני מנחשת',
        'לא יודעת',
        'לא משנה',
        'תעזבו אותי'
    ],
    '🤦{{skin_tone}}‍♂️': [
        'גבר מתוסכל',
        ':man_facepalming:',
        ':facepalming:',
        ':man:',
        'אדם',
        'אוי לא',
        'אין מצב',
        'איש',
        'גבר',
        'לא מאמין',
        'לא עוד פעם',
        'נו באמת',
        'תסכול'
    ],
    '🤦{{skin_tone}}‍♀️': [
        'אישה מתוסכלת',
        ':woman_facepalming:',
        ':facepalming:',
        ':woman:',
        'אדם',
        'אוי לא',
        'אין מצב',
        'אישה',
        'בהלם',
        'לא מאמינה',
        'לא עוד פעם',
        'נו באמת',
        'תסכול'
    ],
    '🤦{{skin_tone}}': [
        'אישה עם יד על הפנים',
        ':person_facepalming:',
        ':facepalming:',
        ':person:',
        'אוי לא',
        'אישה',
        'הלם',
        'זועמת',
        'זעזוע',
        'כועסת',
        'לא יכול להיות',
        'לא מאמינה'
    ],
    '🙇{{skin_tone}}‍♂️': [
        'גבר משתחווה',
        ':man_bowing:',
        ':bowing:',
        ':man:',
        'איש',
        'גבר',
        'התנצלות',
        'טובה',
        'מצטער',
        'משתחווה',
        'סליחה'
    ],
    '🙇{{skin_tone}}‍♀️': [
        'אישה משתחווה',
        ':woman_bowing:',
        ':bowing:',
        ':woman:',
        'אישה',
        'התנצלות',
        'טובה',
        'מצטערת',
        'משתחווה',
        'מתנצלת',
        'סליחה'
    ],
    '🙇{{skin_tone}}': [
        'אדם משתחווה',
        ':person_bowing:',
        ':bowing:',
        ':person:',
        'אדם קד קידה',
        'התנצלות',
        'מדיטציה',
        'משתחווה',
        'מתנצל',
        'סליחה',
        'קד קידה',
        'קידה',
        'רחמים'
    ],
    '🧏{{skin_tone}}‍♂️': [
        'איש כבד שמיעה',
        ':deaf_man:',
        ':deaf:',
        ':man:',
        'חירש',
        'כבד שמיעה',
        'לקוי שמיעה',
        'לקות שמיעה',
        'נגישות'
    ],
    '🧏{{skin_tone}}‍♀️': [
        'אישה כבדת שמיעה',
        ':deaf_woman:',
        ':deaf:',
        ':woman:',
        'חירשת',
        'כבדת שמיעה',
        'לקוי שמיעה',
        'לקות שמיעה',
        'נגישות'
    ],
    '🧏{{skin_tone}}': [
        'כבד שמיעה',
        ':deaf_person:',
        ':deaf:',
        ':person:',
        'חירש',
        'לקוי שמיעה',
        'לקות שמיעה',
        'נגישות'
    ],
    '🙋{{skin_tone}}‍♂️': [
        'גבר מרים את היד',
        ':man_raising_hand:',
        'Happy Man Raising One Hand',
        ':raising_hand:',
        ':man:',
        'איש',
        'גבר',
        'היי',
        'מצביע',
        'מרים יד',
        'שאלה',
        'שלום'
    ],
    '🙋{{skin_tone}}‍♀️': [
        'אישה מנופפת בידה',
        ':woman_raising_hand:',
        'Happy Woman Raising One Hand',
        ':raising_hand:',
        ':woman:',
        'אישה',
        'אישה מרימה את היד',
        'מצביעה'
    ],
    '🙋{{skin_tone}}': [
        'אישה מרימה את היד',
        ':person_raising_hand:',
        'Happy Person Raising One Hand',
        ':raising_hand:',
        ':person:',
        'אדם',
        'אני יודעת',
        'אני יכולה לעזור',
        'היי',
        'הרמת יד',
        'יד מורמת',
        'שאלה',
        'שלום',
        'שמחה'
    ],
    '💁{{skin_tone}}‍♂️': [
        'איש בדלפק מידע או מבקש טיפ',
        ':man_tipping_hand:',
        'Information Desk Man',
        ':tipping_hand:',
        ':man:',
        'איש',
        'גבר',
        'גבר מבקש טיפ',
        'חצוף',
        'מבקש נדבה',
        'ציני',
        'שובב'
    ],
    '💁{{skin_tone}}‍♀️': [
        'אישה מבקשת טיפ',
        ':woman_tipping_hand:',
        'Information Desk Woman',
        ':tipping_hand:',
        ':woman:',
        'אישה',
        'חוצפה',
        'טיפ',
        'יד',
        'מידע',
        'עזרה'
    ],
    '💁{{skin_tone}}': [
        'אדם בדלפק מידע או מבקש טיפ',
        ':person_tipping_hand:',
        'Information Desk Person',
        ':tipping_hand:',
        ':person:',
        'אישה',
        'ברצינות',
        'חוצפה',
        'טיפ',
        'יד',
        'לא משנה',
        'עזרה',
        'צינית',
        'רכילות'
    ],
    '🙆{{skin_tone}}‍♂️': [
        'גבר עם הידיים על הראש',
        ':man_gesturing_ok:',
        ':gesturing_ok:',
        ':man:',
        'אדם',
        'אימון',
        'איש',
        'גבר',
        'ידיים על הראש'
    ],
    '🙆{{skin_tone}}‍♀️': [
        'אישה עם ידיים על הראש',
        ':woman_gesturing_ok:',
        ':gesturing_ok:',
        ':woman:',
        'אישה',
        'אישה עם הידיים על הראש',
        'בסדר',
        'ידיים על הראש',
        'כן'
    ],
    '🙆{{skin_tone}}': [
        'אישה עם הידיים על הראש',
        ':person_gesturing_ok:',
        ':gesturing_ok:',
        ':person:',
        'אדם',
        'אדם מסמן',
        'אימון',
        'אישה',
        'התעמלות',
        'ידיים על הראש',
        'תנועת ידיים'
    ],
    '🙅{{skin_tone}}‍♂️': [
        'גבר מסמן ״לא״',
        ':man_gesturing_no:',
        ':gesturing_no:',
        ':man:',
        'איש',
        'אסור',
        'גבר',
        'לא',
        'לא בסדר',
        'מסמן ״לא״ עם הידיים'
    ],
    '🙅{{skin_tone}}‍♀️': [
        'אישה מסמנת ״לא״',
        ':woman_gesturing_no:',
        ':gesturing_no:',
        ':woman:',
        'אישה',
        'אסור',
        'לא',
        'לא בסדר',
        'מסמנת ״לא״'
    ],
    '🙅{{skin_tone}}': [
        'אישה מסמנת ״לא בסדר״',
        ':person_gesturing_no:',
        ':gesturing_no:',
        ':person:',
        'אדם',
        'אין סיכוי',
        'אישה מסמנת ׳לא׳',
        'אסור',
        'לא',
        'מסמן',
        'סימן ידיים',
        'עושה לא'
    ],
    '🙎{{skin_tone}}‍♂️': [
        'גבר מבואס',
        ':man_pouting:',
        ':pouting:',
        ':man:',
        'אוף',
        'איש',
        'גבר',
        'מחמיץ פנים',
        'מעקם את האף'
    ],
    '🙎{{skin_tone}}‍♀️': [
        'אישה מבואסת',
        ':woman_pouting:',
        ':pouting:',
        ':woman:',
        'אוף',
        'אישה',
        'מחמיצה פנים',
        'מעקמת את האף'
    ],
    '🙎{{skin_tone}}': [
        'אישה זועפת',
        ':person_pouting:',
        ':pouting:',
        ':person:',
        'אדם',
        'אישה',
        'זועפת',
        'כועסת',
        'כעס',
        'מבט זועף',
        'מדוכאת',
        'פנים זועפות'
    ],
    '🙍{{skin_tone}}‍♂️': [
        'גבר מדוכדך',
        ':man_frowining:',
        ':frowining:',
        ':man:',
        'איש',
        'גבר',
        'זועף',
        'כועס',
        'מדוכא',
        'עצוב'
    ],
    '🙍{{skin_tone}}‍♀️': [
        'אישה מדוכדכת',
        ':woman_frowining:',
        ':frowining:',
        ':woman:',
        'אישה',
        'זועפת',
        'מדוכאת',
        'עצובה'
    ],
    '🙍{{skin_tone}}': [
        'אישה לא מרוצה',
        ':person_frowining:',
        ':frowining:',
        ':person:',
        'אישה מוטרדת',
        'הבעת פנים',
        'זועמת',
        'זועפת',
        'כועסת',
        'כעוסה',
        'לא מרוצה',
        'מאוכזבת',
        'עצובה'
    ],
    '🧟‍♂️': [
        'זומבי גבר',
        ':man_zombie:',
        ':zombie:',
        ':man:',
        'מת מהלך'
    ],
    '🧟‍♀️': [
        'זומבי אישה',
        ':woman_zombie:',
        ':zombie:',
        ':woman:',
        'מתה מהלכת'
    ],
    '🧟': [
        'זומבי',
        ':person_zombie:',
        ':zombie:',
        ':person:',
        'האלווין',
        'מפחיד',
        'מת מהלך'
    ],
    '🚶{{skin_tone}}‍♂️': [
        'גבר הולך',
        ':man_walking:',
        ':walking:',
        ':man:',
        'איש',
        'גבר',
        'הולך',
        'הליכה'
    ],
    '🚶{{skin_tone}}‍♀️': [
        'אישה הולכת',
        ':woman_walking:',
        ':walking:',
        ':woman:',
        'אישה',
        'הולכת',
        'הליכה',
        'צעידה'
    ],
    '🚶{{skin_tone}}': [
        'איש הולך',
        ':person_walking:',
        ':walking:',
        ':person:',
        'אדם',
        'הולך',
        'הליכה',
        'טיול',
        'טיול רגלי',
        'משוטט',
        'צעידה'
    ],
    '🚶{{skin_tone}}‍♂️‍➡️': [
        'גבר הולך: פונה ימינה',
        ':man_walking_facing_right:',
        ':walking:',
        ':man:',
        'איש',
        'גבר',
        'הולך',
        'הליכה',
        'ימינה',
        'פונה'
    ],
    '🚶{{skin_tone}}‍♀️‍➡️': [
        'אישה הולכת: פונה ימינה',
        ':woman_walking_facing_right:',
        ':walking:',
        ':woman',
        'אישה',
        'הולכת',
        'הליכה',
        'ימינה',
        'פונה',
        'צעידה'
    ],
    '🚶{{skin_tone}}‍➡️': [
        'איש הולך: פונה ימינה',
        ':person_walking_facing_right:',
        ':walking:',
        ':person:',
        'אדם',
        'איש הולך',
        'הולך',
        'הליכה',
        'טיול',
        'טיול רגלי',
        'ימינה',
        'משוטט',
        'פונה',
        'צעידה'
    ],
    '🧍{{skin_tone}}‍♂️': [
        'איש עומד',
        ':man_standing:',
        ':standing:',
        ':man:',
        'איש',
        'גבר',
        'עומד',
        'עמידה'
    ],
    '🧍{{skin_tone}}‍♀️': [
        'אישה עומדת',
        ':woman_standing:',
        ':standing:',
        ':woman:',
        'אישה',
        'עומדת',
        'עמידה'
    ],
    '🧍{{skin_tone}}': [
        'אדם עומד',
        ':person_standing:',
        ':standing:',
        ':person:',
        'עומד',
        'עמידה'
    ],
    '🧎{{skin_tone}}‍♂️': [
        'איש כורע ברך',
        ':man_kneeling:',
        ':kneeling:',
        ':man:',
        'איש',
        'גבר',
        'כורע ברך',
        'לכרוע ברך'
    ],
    '🧎{{skin_tone}}‍♀️': [
        'אישה כורעת ברך',
        ':woman_kneeling:',
        ':kneeling:',
        ':woman:',
        'אישה',
        'כורעת ברך'
    ],
    '🧎{{skin_tone}}': [
        'אדם כורע ברך',
        ':person_kneeling:',
        ':kneeling:',
        ':person:',
        'כריעה',
        'כריעת ברך',
        'לכרוע ברך'
    ],
    '🧎{{skin_tone}}‍♂️‍➡️': [
        'איש כורע ברך: פונה ימינה',
        ':man_kneeling_facing_right:',
        ':kneeling:',
        ':man:',
        'איש',
        'איש כורע ברך',
        'גבר',
        'ימינה',
        'כורע ברך',
        'לכרוע ברך',
        'פונה'
    ],
    '🧎{{skin_tone}}‍♀️‍➡️': [
        'אישה כורעת ברך: פונה ימינה',
        ':woman_kneeling_facing_right:',
        ':kneeling:',
        ':woman:',
        'אישה',
        'אישה כורעת ברך',
        'ימינה',
        'כורעת ברך',
        'פונה'
    ],
    '🧎{{skin_tone}}‍➡️': [
        'אדם כורע ברך: פונה ימינה',
        ':person_kneeling_facing_right:',
        ':kneeling:',
        ':person:',
        'אדם כורע ברך',
        'ימינה',
        'כריעה',
        'כריעת ברך',
        'לכרוע ברך',
        'פונה'
    ],
    '👨{{skin_tone}}‍🦯': [
        'איש עם מקל נחייה',
        ':man_with_white_cane:',
        ':white_cane:',
        ':man:',
        'לקוי ראייה',
        'נגישות',
        'עיוור'
    ],
    '👩{{skin_tone}}‍🦯': [
        'אישה עם מקל נחייה',
        ':woman_with_white_cane:',
        ':white_cane:',
        ':woman:',
        'לקויית ראייה',
        'נגישות',
        'עיוורת'
    ],
    '🧑{{skin_tone}}‍🦯': [
        'אדם עם מקל נחייה',
        ':person_with_white_cane:',
        ':white_cane:',
        ':person:',
        'לקוי ראייה',
        'נגישות',
        'עיוור'
    ],
    '👨{{skin_tone}}‍🦯‍➡️': [
        'איש עם מקל נחייה: פונה ימינה',
        ':man_with_white_cane_facing_right:',
        ':white_cane:',
        ':man:',
        'איש עם מקל נחייה',
        'ימינה',
        'לקוי ראייה',
        'נגישות',
        'עיוור',
        'פונה'
    ],
    '👩{{skin_tone}}‍🦯‍➡️': [
        'אישה עם מקל נחייה: פונה ימינה',
        ':woman_with_white_cane_facing_right:',
        ':white_cane:',
        ':woman:',
        'אישה עם מקל נחייה',
        'ימינה',
        'לקויית ראייה',
        'נגישות',
        'עיוורת',
        'פונה'
    ],
    '🧑{{skin_tone}}‍🦯‍➡️': [
        'אדם עם מקל נחייה: פונה ימינה',
        ':person_with_white_cane_facing_right:',
        ':white_cane:',
        ':person:',
        'אדם עם מקל נחייה',
        'ימינה',
        'לקוי ראייה',
        'נגישות',
        'עיוור',
        'פונה'
    ],
    '👨{{skin_tone}}‍🦼': [
        'איש בכסא גלגלים ממונע',
        ':man_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':man:',
        'איש',
        'גבר',
        'כסא גלגלים',
        'נגישות',
        'נכה'
    ],
    '👩{{skin_tone}}‍🦼': [
        'אישה בכסא גלגלים ממונע',
        ':woman_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':woman:',
        'אישה',
        'כסא גלגלים',
        'נגישות',
        'נכה'
    ],
    '🧑{{skin_tone}}‍🦼': [
        'אדם בכסא גלגלים ממונע',
        ':person_in_motorized_wheelchair:',
        ':motorized_wheelchair:',
        ':person:',
        'כסא גלגלים',
        'נגישות',
        'נכה'
    ],
    '👨{{skin_tone}}‍🦼‍➡️': [
        'איש בכסא גלגלים ממונע: פונה ימינה',
        ':man_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':man:',
        'איש',
        'איש בכסא גלגלים ממונע',
        'גבר',
        'ימינה',
        'כסא גלגלים',
        'נגישות',
        'נכה',
        'פונה'
    ],
    '👩{{skin_tone}}‍🦼‍➡️': [
        'אישה בכסא גלגלים ממונע: פונה ימינה',
        ':woman_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':woman:',
        'אישה',
        'אישה בכסא גלגלים ממונע',
        'ימינה',
        'כסא גלגלים',
        'נגישות',
        'נכה',
        'פונה'
    ],
    '🧑{{skin_tone}}‍🦼‍➡️': [
        'אדם בכסא גלגלים ממונע: פונה ימינה',
        ':person_in_motorized_wheelchair_facing_right:',
        ':motorized_wheel:',
        ':person:',
        'אדם בכסא גלגלים ממונע',
        'ימינה',
        'כסא גלגלים',
        'נגישות',
        'נכה',
        'פונה'
    ],
    '👨{{skin_tone}}‍🦽': [
        'איש בכסא גלגלים ידני',
        ':man_manual_wheelchair:',
        ':manual_wheelchair:',
        ':man:',
        'איש',
        'גבר',
        'כיסא גלגלים',
        'כסא גלגלים',
        'כסא גלגלים ידני',
        'נגישות',
        'נכה'
    ],
    '👩{{skin_tone}}‍🦽': [
        'אישה בכסא גלגלים ידני',
        ':woman_manual_wheelchair:',
        ':manual_wheelchair:',
        ':woman:',
        'אישה',
        'כסא גלגלים',
        'נגישות',
        'נכה'
    ],
    '🧑{{skin_tone}}‍🦽': [
        'אדם בכסא גלגלים ידני',
        ':person_manual_wheelchair:',
        ':manual_wheelchair:',
        ':person:',
        'כסא גלגלים',
        'נגישות',
        'נכה'
    ],
    '👨{{skin_tone}}‍🦽‍➡️': [
        'איש בכסא גלגלים ידני: פונה ימינה',
        ':man_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':man:',
        'איש',
        'גבר',
        'ימינה',
        'כיסא גלגלים',
        'כסא גלגלים',
        'כסא גלגלים ידני',
        'נגישות',
        'נכה',
        'פונה'
    ],
    '👩{{skin_tone}}‍🦽‍➡️': [
        'אישה בכסא גלגלים ידני: פונה ימינה',
        ':woman_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':woman:',
        'אישה',
        'אישה בכסא גלגלים ידני',
        'ימינה',
        'כסא גלגלים',
        'נגישות',
        'נכה',
        'פונה'
    ],
    '🧑{{skin_tone}}‍🦽‍➡️': [
        'אדם בכסא גלגלים ידני: פונה ימינה',
        ':person_manual_wheelchair_facing_right:',
        ':manual_wheelchair:',
        ':person:',
        'אדם בכסא גלגלים ידני',
        'ימינה',
        'כסא גלגלים',
        'נגישות',
        'נכה',
        'פונה'
    ],
    '👯{{skin_tone}}‍♂️': [
        'גברים עם אוזני ארנב רוקדים',
        ':men_with_bunny_hears:',
        ':bunny_ears:',
        ':man:',
        'אוזני ארנב',
        'איש',
        'בנים חוגגים',
        'בנים רוקדים עם אוזני ארנב',
        'גבר',
        'מסיבה',
        'רקדן'
    ],
    '👯{{skin_tone}}‍♀️': [
        'נשים עם אוזני ארנב',
        ':women_with_bunny_hears:',
        ':bunny_ears:',
        ':woman:',
        'אישה',
        'בנות חוגגות',
        'חגיגה',
        'מסיבה',
        'נשים רוקדות עם אוזני ארנב',
        'תחפושת'
    ],
    '👯{{skin_tone}}': [
        'נשים עם אוזני ארנב רוקדות',
        ':people_with_bunny_hears:',
        ':bunny_ears:',
        ':person:',
        'אוזני ארנב',
        'אוזני שפן',
        'אישה',
        'ארנבות',
        'מסיבה',
        'רוקדות',
        'רקדניות',
        'שפנפנות',
        'תאומות'
    ],
    '🕴{{skin_tone}}': [
        'אדם בחליפת עסקים מרחף',
        ':person_in_suit_levitating:',
        'Hovering Man',
        'Rude Boy',
        'Walt Jabsco',
        'Man in Business Suit Levitating',
        ':person:',
        'אדם',
        'איש עסקים',
        'חליפה',
        'מרחף בחליפת עסקים'
    ],
    '🧖{{skin_tone}}‍♂️': [
        'גבר בסאונה',
        ':man_in_steamy_room:',
        ':steamy_room:',
        'Man in Sauna',
        ':man:',
        'סאונה',
        'ספא'
    ],
    '🧖{{skin_tone}}‍♀️': [
        'אישה בסאונה',
        ':woman_in_steamy_room:',
        ':steamy_room:',
        'Woman in Sauna',
        ':woman:',
        'סאונה',
        'ספא'
    ],
    '🧖{{skin_tone}}': [
        'מישהי בסאונה',
        ':person_in_steamy_room:',
        ':steamy_room:',
        'Person in Sauna',
        ':person:',
        'אדם',
        'אישה בסאונה',
        'סאונה',
        'ספא',
        'פינוק',
        'פינוק בספא',
        'רגיעה'
    ],
    '👫{{skin_tone}}': [
        'איש ואישה מחזיקים ידיים',
        ':woman_and_man_holding_hands:',
        ':holding_hands:',
        'Heterosexual Couple',
        'Straight Couple',
        'Man and Woman Holding Hands',
        ':woman:',
        'איש',
        'אישה',
        'זוג',
        'ידיים',
        'מחזיקים ידיים'
    ],
    '👬{{skin_tone}}': [
        'שני גברים מחזיקים ידיים',
        ':holding_hands:',
        ':men_holding_hands:',
        'Gay Couple',
        'Two Men Holding Hands',
        ':man:',
        'אהבה',
        'גברים',
        'גיי',
        'זוג',
        'חברים',
        'ידיים',
        'מחזיקים ידיים'
    ],
    '👭{{skin_tone}}': [
        'שתי נשים מחזיקות ידיים',
        ':holding_hands:',
        ':women_holding_hands:',
        'Lesbian Couple',
        'Two Women Holding Hands',
        ':woman:',
        'אחיות',
        'זוג',
        'זוג בנות',
        'חברות',
        'ידיים',
        'לסביות',
        'מחזיקות ידיים',
        'נשים'
    ],
    '🧑{{skin_tone}}‍🤝‍🧑{{skin_tone}}': [
        'אנשים מחזיקים ידיים',
        ':holding_hands:',
        ':people_holding_hands:',
        'Two People Holding Hands',
        'Gender Inclusive Couple',
        'Gender Neutral Couple',
        'Gender Nonconforming Couple',
        ':person:',
        'זוג',
        'יד',
        'ידיים',
        'מחזיקים ידיים',
        'תאומים'
    ],
    '🧑‍🧑‍🧒': [
        'משפחה: הורה, הורה, ילד',
        ':family_adult_adult_child:',
        'Family: Person, Person, Child',
        'הורה',
        'ילד',
        'ילדה',
        'מבוגר',
        'מבוגרת',
        'משפחה: הורה'
    ],
    '👨‍👩‍👦': [
        'משפחה: איש, אישה, בן',
        ':family_with_mother_father_and_son:',
        'Family: Man, Woman, Boy',
        'אבא',
        'איש',
        'אישה',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👩‍👧': [
        'משפחה: איש, אישה, בת',
        ':family_with_mother_father_and_daughter:',
        'Family: Man, Woman, Girl',
        'אבא',
        'איש',
        'אישה',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👨‍👦': [
        'משפחה: איש, איש, בן',
        ':family_with_two_fathers_and_son:',
        'Family: Man, Man, Boy',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👨‍👧': [
        'משפחה: איש, איש, בת',
        ':family_with_two_fathers_and_daughter:',
        'Family: Man, Man, Girl',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👩‍👦': [
        'משפחה: אישה, אישה, בן',
        ':family_with_two_mothers_and_son:',
        'Family: Woman, Woman, Boy',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👩‍👧': [
        'משפחה: אישה, אישה, בת',
        ':family_with_two_mothers_and_daughter:',
        'Family: Woman, Woman, Girl',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '🧑‍🧑‍🧒‍🧒': [
        'משפחה: הורה, הורה, ילד, ילד',
        ':family_adult_adult_child_child:',
        'Family: Person, Person, Child, Child',
        'הורה',
        'ילד',
        'ילדה',
        'מבוגר',
        'משפחה: הורה'
    ],
    '👨‍👩‍👧‍👦': [
        'משפחה: איש, אישה, בת, בן',
        ':family_with_mother_father_son_and_daughter:',
        'Family: Man, Woman, Girl, Boy',
        'אבא',
        'איש',
        'אישה',
        'אמא',
        'בן',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👩‍👦‍👦': [
        'משפחה: איש, אישה, בן, בן',
        ':family_with_mother_father_and_two_sons:',
        'Family: Man, Woman, Boy, Boy',
        'אבא',
        'איש',
        'אישה',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👩‍👧‍👧': [
        'משפחה: איש, אישה, בת, בת',
        ':family_with_mother_father_and_two_daughters:',
        'Family: Man, Woman, Girl, Girl',
        'אבא',
        'איש',
        'אישה',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👨‍👧‍👦': [
        'משפחה: איש, איש, בת, בן',
        ':family_with_two_fathers_son_and_daughter:',
        'Family: Man, Man, Girl, Boy',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בן',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👨‍👦‍👦': [
        'משפחה: איש, איש, בן, בן',
        ':family_with_two_fathers_and_two_sons:',
        'Family: Man, Man, Boy, Boy',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👨‍👧‍👧': [
        'משפחה: איש, איש, בת, בת',
        ':family_with_two_fathers_and_two_daughters:',
        'Family: Man, Man, Girl, Girl',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👩‍👧‍👦': [
        'משפחה: אישה, אישה, בת, בן',
        ':family_with_two_mothers_son_and_daughter:',
        'Family: Woman, Woman, Girl, Boy',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בן',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👩‍👦‍👦': [
        'משפחה: אישה, אישה, בן, בן',
        ':family_with_two_mothers_and_two_sons:',
        'Family: Woman, Woman, Boy, Boy',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👩‍👧‍👧': [
        'משפחה: אישה, אישה, בת, בת',
        ':family_with_two_mothers_and_two_daughters:',
        'Family: Woman, Woman, Girl, Girl',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '🧑‍🧒': [
        'משפחה: הורה, ילד',
        ':family_adult_child:',
        'Family: Person, Child',
        'ילד',
        'ילדה',
        'מבוגרת',
        'משפחה: הורה',
        'משפחה: מבוגר'
    ],
    '👨‍👦': [
        'משפחה: איש, בן',
        ':family_with_father_and_son:',
        'Family: Man, Boy',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👧': [
        'משפחה: איש, בת',
        ':family_with_father_and_daughter:',
        'Family: Man, Girl',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👧': [
        'משפחה: אישה, בת',
        ':family_with_mother_and_daughter:',
        'Family: Woman, Girl',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👧‍👧': [
        'משפחה: איש, בת, בת',
        ':family_with_father_and_two_daughters:',
        'Family: Man, Girl, Girl',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '🧑‍🧒‍🧒': [
        'משפחה: מבוגר, מבוגרת, ילד, ילדה',
        ':family_adult_child_child:',
        'Family: Person, Child, Child',
        'ילד',
        'ילדה',
        'מבוגרת',
        'משפחה: מבוגר'
    ],
    '👨‍👦‍👦': [
        'משפחה: איש, בן, בן',
        ':family_with_father_and_two_sons:',
        'Family: Man, Boy, Boy',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👨‍👧‍👦': [
        'משפחה: איש, בת, בן',
        ':family_with_father_son_and_daughter:',
        'Family: Man, Girl, Boy',
        ':man:',
        'אבא',
        'איש',
        'אמא',
        'בן',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👦': [
        'משפחה: אישה, בן',
        ':family_with_mother_and_son:',
        'Family: Woman, Boy',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👦‍👦': [
        'משפחה: אישה, בן, בן',
        ':family_with_mother_and_two_sons:',
        'Family: Woman, Boy, Boy',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בן',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👧‍👦': [
        'משפחה: אישה, בת, בן',
        ':family_with_mother_son_and_daughter:',
        'Family: Woman, Girl, Boy',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בן',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👩‍👧‍👧': [
        'משפחה: אישה, בת, בת',
        ':family_with_mother_and_two_daughters:',
        'Family: Woman, Girl, Girl',
        ':woman:',
        'אבא',
        'אישה',
        'אמא',
        'בת',
        'הורים',
        'ילד',
        'ילדה',
        'משפחה'
    ],
    '👪': [
        'משפחה',
        ':family:',
        'Families',
        'child',
        'אבא',
        'אמא',
        'הורים',
        'ילד',
        'ילדה'
    ],
    '💑{{skin_tone}}': [
        'זוג עם לב',
        ':couple_with_heart:',
        'Couple In Love',
        'Loving Couple',
        'Gender Neutral Couple',
        ':person:',
        'אהבה',
        'זוג',
        'לב',
        'רומנטי',
        'רומנטיקה'
    ],
    '👩{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        'זוג עם לב: אישה, איש',
        ':man_and_woman_with_heart:',
        'Couple In Love',
        'Loving Couple',
        'Couple With Heart',
        'אהבה',
        'איש',
        'אישה',
        'זוג',
        'זוג עם לב',
        'לב',
        'רומנטי',
        'רומנטיקה'
    ],
    '👨{{skin_tone}}‍❤️‍👨{{skin_tone}}': [
        'זוג עם לב: איש, איש',
        ':two_men_with_heart:',
        'Couple with Heart: Man, Man',
        ':man:',
        'אהבה',
        'איש',
        'זוג',
        'זוג עם לב',
        'לב',
        'רומנטי',
        'רומנטיקה'
    ],
    '👩{{skin_tone}}‍❤️‍👩{{skin_tone}}': [
        'זוג עם לב: אישה, אישה',
        ':two_women_with_heart:',
        'Couple with Heart: Woman, Woman',
        ':woman:',
        'אהבה',
        'אישה',
        'זוג',
        'זוג עם לב',
        'לב',
        'רומנטי',
        'רומנטיקה'
    ],
    '💏{{skin_tone}}': [
        'נשיקה',
        ':couple_kissing:',
        'Kiss',
        'Gender Neutral Couple Kissing',
        ':person:',
        'אהבה',
        'ולנטיין',
        'זוג',
        'טו באב',
        'לב',
        'רומנטי',
        'רומנטיקה'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        'נשיקה: אישה, איש',
        ':man_and_woman_kissing:',
        'אהבה',
        'איש',
        'אישה',
        'ולנטיין',
        'זוג',
        'טו באב',
        'לב',
        'נשיקה',
        'רומנטי',
        'רומנטיקה'
    ],
    '👨{{skin_tone}}‍❤️‍💋‍👨{{skin_tone}}': [
        'נשיקה: איש, איש',
        ':two_men_kissing:',
        'Man and Man Kissing',
        ':man:',
        'אהבה',
        'איש',
        'ולנטיין',
        'זוג',
        'טו באב',
        'לב',
        'נשיקה',
        'רומנטי',
        'רומנטיקה'
    ],
    '👩{{skin_tone}}‍❤️‍💋‍👩{{skin_tone}}': [
        'נשיקה: אישה, אישה',
        ':two_women_kissing:',
        'Woman and Woman Kissing',
        ':woman:',
        'אהבה',
        'אישה',
        'ולנטיין',
        'זוג',
        'טו באב',
        'לב',
        'נשיקה',
        'רומנטי',
        'רומנטיקה'
    ],
    '💆{{skin_tone}}‍♂️': [
        'גבר מקבל עיסוי פנים',
        ':man_getting_head_massage:',
        ':getting_head_massage:',
        ':man:',
        'איש',
        'גבר',
        'מסאג׳',
        'עיסוי',
        'פנים'
    ],
    '💆{{skin_tone}}‍♀️': [
        'אישה מקבלת עיסוי פנים',
        ':woman_getting_head_massage:',
        ':getting_head_massage:',
        ':woman:',
        'אישה',
        'עיסוי',
        'פנים'
    ],
    '💆{{skin_tone}}': [
        'עיסוי פנים',
        ':person_getting_head_massage:',
        ':getting_head_massage:',
        ':person:',
        'טיפול',
        'מכון יופי',
        'מסאז׳',
        'סלון יופי',
        'ספא',
        'עיסוי',
        'פנים',
        'רגיעה',
        'תרפיה'
    ],
    '💇{{skin_tone}}‍♂️': [
        'גבר מסתפר',
        ':man_getting_haircut:',
        ':getting_haircut:',
        ':man:',
        'אדם',
        'איש',
        'גבר',
        'מספרה',
        'תספורת'
    ],
    '💇{{skin_tone}}‍♀️': [
        'אישה מסתפרת',
        ':woman_getting_haircut:',
        ':getting_haircut:',
        ':woman:',
        'אישה',
        'תספורת'
    ],
    '💇{{skin_tone}}': [
        'תספורת',
        ':person_getting_haircut:',
        ':getting_haircut:',
        ':person:',
        'אישה',
        'אישה מסתפרת',
        'טיפוח',
        'יופי',
        'מספרה',
        'סלון יופי',
        'ספר',
        'שיער',
        'תסרוקת'
    ],
    '🛌{{skin_tone}}': [
        'אדם במיטה',
        'tired',
        ':sleeping_accommodation:',
        'Person in Bed',
        'Person Sleeping',
        'חרופ',
        'ישן',
        'לילה',
        'לילה טוב',
        'לישון',
        'מיטה',
        'מלון',
        'עייפות',
        'שינה'
    ],
    '🛀{{skin_tone}}': [
        'אדם באמבטיה',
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
        'אמבטיה',
        'מקלחת'
    ],
    '🧌': [
        'טרול',
        ':troll:',
        'אגדה',
        'יצור',
        'מפלצת',
        'פנטזיה'
    ],
    '👺': [
        'גובלין',
        ':goblin:',
        'Long Nose Face',
        'Red Mask',
        'Tengu',
        'Japanese Goblin',
        'אדום',
        'יצור',
        'מפחיד',
        'מפלצת',
        'פרצוף',
        'קרניים'
    ]
};
/*animals*/
emojis_language[lang][4] = {
    '😺': [
        'חתול מחייך',
        ':happy_cat:',
        ':smiling_cat:',
        '::):',
        'Happy Cat',
        'Smiling Cat',
        'Happy Cat Face',
        'Smiling Cat Face with Open Mouth',
        'חתול',
        'מחייך',
        'פה',
        'פרצוף',
        'פרצוף של חתול מחייך עם פה פתוח'
    ],
    '😸': [
        'חתול מחייך עם עיניים מחייכות',
        ':grinning_cat:',
        '::D:',
        'Grinning Cat',
        'Happy Cat',
        'Grinning Cat Face',
        'חיוך גדול',
        'חתול',
        'מחייך',
        'עיניים',
        'פה',
        'פרצוף'
    ],
    '😹': [
        'חתול עם דמעות שמחה',
        ':laughing_cat:',
        '::):',
        'Happy Tears Cat',
        'Laughing Cat',
        'דמעות',
        'חתול',
        'מחייך',
        'מצחיק',
        'פרצוף',
        'קורע מצחוק',
        'שמחה'
    ],
    '😻': [
        'חתול מחייך עם עיניים בצורת לב',
        ':heart_eyes_cat:',
        ':*.*:',
        'Heart Eyes Cat',
        'Loving Cat',
        'Smiling Cat Face with Heart-Shaped Eyes',
        'אהבה',
        'חתול',
        'לבבות',
        'מחייך',
        'עיניים',
        'עיניים בצורת לב',
        'פרצוף'
    ],
    '😼': [
        'חתול עם חיוך עקום',
        ':cat_with_wry_smile:',
        'Smirking Cat',
        'Smirking Cat Face',
        'Cat Face with Wry Smile',
        'זועם',
        'חיוך עקום',
        'חתול',
        'פרצוף'
    ],
    '😽': [
        'חתול מנשק',
        ':kissing_cat:',
        '::*:',
        'Kissing Cat Face',
        'Kissing Cat Face with Closed Eyes',
        'חתול',
        'מנשק',
        'עיניים סגורות',
        'פרצוף',
        'פרצוף של חתול מנשק עם עיניים סגורות'
    ],
    '🙀': [
        'חתול פוחד',
        ':weary_cat:',
        '::O:',
        'Scared Cat',
        'Screaming Cat',
        'Cat Face Screaming in Fear',
        'Weary Cat Face',
        'בעתה',
        'חתול',
        'מפחד',
        'פחד',
        'פרצוף'
    ],
    '😿': [
        'חתול בוכה',
        ':crying_cat:',
        '::(:',
        'Sad Cat',
        'Crying Cat Face',
        'בוכה',
        'דמעה',
        'חתול',
        'עצוב',
        'פרצוף'
    ],
    '😾': [
        'חתול זועף',
        ':pouting_cat:',
        'Grumpy Cat',
        'Pouting Cat Face',
        'זועף',
        'חתול',
        'כועס',
        'פרצוף',
        'פרצוף של חתול זועף'
    ],
    '🙈': [
        'לא ראיתי',
        'Monkey',
        ':see-no-evil_mokey:',
        ':see_no_evil_mokey:',
        ':monkey:',
        'Mizaru',
        'Monkey Covering Eyes',
        'אסור',
        'מכסה עיניים',
        'פרצוף',
        'קוף'
    ],
    '🙉': [
        'לא שמעתי',
        'Monkey',
        ':hear-no-evil_monkey:',
        ':hear_no_evil_monkey:',
        ':monkey:',
        'Kikazaru',
        'Monkey Covering Ears',
        'אסור',
        'מכסה אוזניים',
        'פרצוף',
        'קוף'
    ],
    '🙊': [
        'לא דיברתי',
        'Monkey',
        ':speak-no-evil_monkey:',
        ':speak_no_evil_monkey:',
        ':monkey:',
        'Iwazaru',
        'Monkey Covering Mouth',
        'No Speaking',
        'אסור',
        'מכסה פה',
        'פרצוף',
        'קוף'
    ],
    '🐵': [
        'פני קוף',
        ':monkey_face:',
        'Monkey',
        'Monkey Head',
        'בעל חיים',
        'פנים',
        'קוף'
    ],
    '🐒': [
        'קוף',
        ':monkey:',
        'Cheeky Monkey',
        'בעל חיים',
        'קופיף'
    ],
    '🦍': [
        'גורילה',
        ':gorilla:',
        'בעל חיים'
    ],
    '🐶': [
        'פני כלב',
        ':dog_face:',
        'Dog',
        'Puppy',
        'חיית מחמד',
        'כלב',
        'כלבלב',
        'פנים'
    ],
    '🐕': [
        'כלב',
        ':dog:',
        'Doggo',
        'Akita Inu',
        'חיית מחמד'
    ],
    '🦮': [
        'כלב נחייה',
        ':seeing_eye_dog:',
        'Guide Dog',
        'נגישות',
        'נחייה',
        'עיוורים'
    ],
    '🐕‍🦺': [
        'כלב שירות',
        ':service_dog:',
        'כלב',
        'נגישות',
        'נחייה',
        'עיוורים',
        'שירות'
    ],
    '🐩': [
        'פודל',
        ':poodle:',
        'Dog',
        'Miniature Poodle',
        'Standard Poodle',
        'Toy Poodle',
        'בעל חיים',
        'חיית מחמד',
        'כלב'
    ],
    '🐺': [
        'זאב',
        ':wolf:',
        'Wolf Face',
        ':gray:',
        ':grey:',
        'בעל חיים',
        'פנים'
    ],
    '🦊': [
        'שועל',
        ':fox:',
        'Fox Face',
        ':orange:',
        'פני שועל',
        'פנים'
    ],
    '🦝': [
        'רקון',
        ':raccoon:',
        'בעל חיים',
        'דביבון',
        'סקרן',
        'ערמומי'
    ],
    '🐱': [
        'פני חתול',
        ':cat_face:',
        ':3',
        'Kitten',
        'Kitty',
        'חיית מחמד',
        'חתול',
        'חתלתול',
        'פנים'
    ],
    '🐈': [
        'חתול',
        ':cat:',
        'Domestic Cat',
        'Feline',
        'Housecat',
        'בעל חיים',
        'חיית מחמד'
    ],
    '🐈‍⬛': [
        'חתול שחור',
        ':black_cat:',
        ':black:',
        'חתול',
        'חתלתול',
        'מיאו',
        'שחור'
    ],
    '🦁': [
        'אריה',
        ':lion:',
        'Lion Face',
        'בעל חיים',
        'ספארי',
        'פני אריה',
        'פנים',
        'פרצוף אריה'
    ],
    '🐯': [
        'פני טיגריס',
        ':tiger_face:',
        'Cute Tiger',
        'חמוד',
        'טיגריס',
        'טייגר',
        'פנים'
    ],
    '🐅': [
        'טיגריס',
        ':tiger:',
        'Bengal Tiger',
        'בעל חיים',
        'טורף',
        'טייגר',
        'יונק'
    ],
    '🐆': [
        'נמר',
        ':leopard:',
        'African Leopard',
        'Jaguar',
        'בעל חיים',
        'ברדלס',
        'טורף'
    ],
    '🐴': [
        'פני סוס',
        ':horse_face:',
        'Horse Head',
        'בעל חיים',
        'סוס',
        'פנים'
    ],
    '🐎': [
        'סוס',
        ':horse:',
        'Galloping Horse',
        'Racehorse',
        'דוהר',
        'מרוצי סוסים',
        'סוס מרוץ'
    ],
    '🦄': [
        'חד קרן',
        ':unicorn:',
        'Unicorn Face',
        'פני חד קרן',
        'פני חד-קרן',
        'פנים'
    ],
    '🦓': [
        'זברה',
        ':zebra:',
        'Zebra Face',
        ':white:',
        ':black:',
        'בעל חיים',
        'פסים'
    ],
    '🦌': [
        'אייל',
        ':deer:',
        'Buck',
        'Reindeer',
        'Stag',
        'איילים',
        'איל',
        'בעל חיים'
    ],
    '🐮': [
        'פני פרה',
        ':cow_face:',
        'Cow',
        'Happy Cow',
        'בעל חיים',
        'חווה',
        'חלב',
        'פנים',
        'פרה'
    ],
    '🐂': [
        'שור',
        ':ox:',
        'Bull',
        'Bullock',
        'Oxen',
        'Steer',
        'בעל חיים',
        'בקר',
        'פר'
    ],
    '🐃': [
        'תאו המים',
        ':water_buffalo:',
        'Buffalo',
        'Domestic Water Buffalo',
        'באפלו',
        'בעל חיים',
        'מים',
        'תאו'
    ],
    '🐄': [
        'פרה',
        ':cow:',
        'Dairy Cow',
        'בעל חיים',
        'חווה',
        'רפת'
    ],
    '🐷': [
        'פני חזיר',
        ':pig_fase:',
        'Pig',
        'Pig Head',
        ':pink:',
        'בעל חיים',
        'חזיר',
        'פנים'
    ],
    '🐖': [
        'חזיר',
        ':pig:',
        'Hog',
        'Sow',
        ':pink:',
        'בעל חיים',
        'חזירה'
    ],
    '🐗': [
        'חזיר בר',
        ':boar:',
        'Warthog',
        'Wild Boar',
        'Wild Pig',
        'בעל חיים',
        'חזיר'
    ],
    '🐽': [
        'אף חזיר',
        ':pig_nose:',
        'אף',
        'חזיר'
    ],
    '🐏': [
        'אַיִל',
        ':ram:',
        'Sheep',
        'אייל',
        'איל',
        'גלגל המזלות',
        'טלה',
        'כבש',
        'מזל טלה'
    ],
    '🐑': [
        'כבשה',
        ':ewe:',
        'Lamb',
        'Sheep',
        'בעל חיים',
        'כבש'
    ],
    '🐐': [
        'תיש',
        ':goat:',
        'בעל חיים',
        'גדי',
        'עז',
        'צאן'
    ],
    '🐪': [
        'גמל',
        ':camel:',
        'Arabian Camel',
        'Dromedary Camel',
        'One-Bump Camel',
        'דבשת',
        'מדבר'
    ],
    '🐫': [
        'גמל דו-דבשתי',
        ':two-hump_camel:',
        ':two_hump_camel:',
        'Asian Camel',
        'Bactrian Camel',
        'גמל',
        'דבשת',
        'דו-דבשתי',
        'מדבר'
    ],
    '🦙': [
        'למה',
        ':llama:',
        'Alpaca',
        'אלפקה',
        'בעל חיים',
        'גואניקו',
        'צמר'
    ],
    '🦒': [
        'ג׳ירף',
        ':giraffe:',
        'Giraffe Face',
        'בעל חיים',
        'בעלי חיים',
        'ג׳ירפה',
        'נקודות'
    ],
    '🐘': [
        'פיל',
        ':elephant:',
        'בעל חיים'
    ],
    '🦏': [
        'קרנף',
        ':rhinoceros:',
        'Rhino',
        'בעל חיים'
    ],
    '🦛': [
        'היפופוטם',
        ':hippopotamus:',
        'Hippo',
        'בעל חיים',
        'היפו'
    ],
    '🐭': [
        'פני עכבר',
        ':mouse_face:',
        'Mouse',
        'בעל חיים',
        'עכבר',
        'פנים'
    ],
    '🐁': [
        'עכבר',
        ':mouse:',
        'Dormouse',
        'Rodent',
        'Mice',
        'בעל חיים'
    ],
    '🐀': [
        'חולדה',
        ':rat:',
        'Rodent',
        'עכבר',
        'עכברוש'
    ],
    '🐹': [
        'אוגר',
        ':hamster:',
        'Hamster Face',
        'בעל חיים',
        'חיית מחמד',
        'פני אוגר',
        'פנים'
    ],
    '🐰': [
        'פני ארנב',
        ':rabbit_face:',
        'Easter Bunny',
        'ארנב',
        'בעל חיים',
        'חיית מחמד',
        'פנים',
        'שפן',
        'שפנפן'
    ],
    '🐇': [
        'ארנב',
        'Bunny',
        ':rabbit:',
        'Bunny Rabbit',
        'ארנבון',
        'ארנבת',
        'בעל חיים',
        'שפן'
    ],
    '🐿️': [
        'סנאי',
        ':chipmunk:',
        'Squirrel',
        'בעל חיים'
    ],
    '🦔': [
        'קיפוד',
        ':hedgehog:',
        'קוצים',
        'קוצני'
    ],
    '🦇': [
        'עטלף',
        ':bat:',
        'Batman',
        ':black:',
        'בעל חיים',
        'מעופף',
        'ערפד'
    ],
    '🐻': [
        'דוב',
        ':bear:',
        'Bear Face',
        'Teddy Bear',
        ':brown:',
        'בעל חיים',
        'דב',
        'דובי',
        'פני דוב',
        'פנים'
    ],
    '🐨': [
        'קואלה',
        ':koala:',
        'Koala Face',
        'אוסטרליה',
        'בעל חיים',
        'חיית כיס',
        'פנים',
        'קוואלה'
    ],
    '🐼': [
        'פנדה',
        ':panda:',
        'Panda Face',
        'בעל חיים',
        'פני פנדה',
        'פנים'
    ],
    '🦘': [
        'קנגורו',
        ':kangaroo:',
        'Roo',
        'אוסטרליה',
        'בעל חיים',
        'חיית כיס',
        'קפיצות'
    ],
    '🦡': [
        'גירית',
        ':badger:',
        'בעל חיים',
        'גירית הדבש',
        'סמוריים'
    ],
    '🦃': [
        'תרנגול הודו',
        ':turkey:',
        'Thanksgiving Turkey',
        'Wild Turkey',
        'בעל חיים',
        'עוף'
    ],
    '🐔': [
        'תרנגולת',
        ':chicken:',
        'Hen',
        'בעל חיים',
        'עוף',
        'ציפור',
        'תרנגול'
    ],
    '🐓': [
        'תרנגול',
        ':cock:',
        'Rooster',
        'Cockerel',
        'בעל חיים',
        'עוף',
        'ציפור'
    ],
    '🐣': [
        'אפרוח בוקע',
        ':hatching_chick:',
        'Baby Chicken',
        'Chick Hatching',
        'Egg',
        ':yellow:',
        'אפרוח',
        'בוקע',
        'ביצה'
    ],
    '🥚': [
        'ביצה',
        ':egg:',
        'אוכל',
        'ביצה קשה',
        'מזון'
    ],
    '🐤': [
        'אפרוח',
        ':baby_chick:',
        'Yellow Bird',
        ':yellow:',
        'בעל חיים',
        'גוזל',
        'ציפור'
    ],
    '🐥': [
        'אפרוח מלפנים',
        ':front_baby_chick:',
        'Baby Chick',
        'Standing Chick',
        ':yellow:',
        'אפרוח',
        'גוזל'
    ],
    '🐦': [
        'ציפור',
        ':bird:',
        'אפרוח',
        'בעל חיים',
        'גוזל'
    ],
    '🐧': [
        'פינגווין',
        ':penguin:',
        'בעל חיים',
        'ציפור'
    ],
    '🕊️': [
        'יונה',
        ':Dove:',
        'Dove of Peace',
        ':white:',
        'עלה זית',
        'שלום'
    ],
    '🦅': [
        'נשר',
        ':Eagle:',
        'Bald Eagle',
        'בעל חיים',
        'עוף דורס',
        'ציפור'
    ],
    '🦆': [
        'ברווז',
        ':Duck:',
        'בעל חיים',
        'עוף'
    ],
    '🦢': [
        'ברבור',
        ':swan:',
        ':white:',
        'בעל חיים',
        'הברווזון המכוער',
        'עופות מים',
        'ציפור'
    ],
    '🦉': [
        'ינשוף',
        ':owl:',
        ':brown:',
        'בעל חיים',
        'דורס לילה',
        'דורסי לילה',
        'חוכמה',
        'ציפור'
    ],
    '🦚': [
        'טווס',
        ':peacock:',
        'בעל חיים',
        'גאוותן',
        'צבעוני',
        'ציפור',
        'ראוותני'
    ],
    '🦜': [
        'תוכי',
        ':parrot:',
        'בעל חיים',
        'ג׳ונגל',
        'ציפור',
        'ציפור מדברת'
    ],
    '🐸': [
        'פני צפרדע',
        ':frog:',
        'Toad',
        'Frog Face',
        ':green:',
        'פנים',
        'צפרדע'
    ],
    '🐊': [
        'תנין',
        ':crocodile:',
        'Alligator',
        'Croc',
        ':green:',
        'אליגטור',
        'קרוקודיל',
        'תמסח'
    ],
    '🐢': [
        'צב',
        ':turtle:',
        'Tortoise',
        ':green:',
        'בעל חיים',
        'שלחופה'
    ],
    '🦎': [
        'לטאה',
        ':lizard:',
        'Gecko',
        ':green:',
        'בעל חיים',
        'זוחל'
    ],
    '🐍': [
        'נחש',
        ':snake:',
        'Serpent',
        'ארסי',
        'בעל חיים',
        'זוחל',
        'קוברה'
    ],
    '🐲': [
        'פני דרקון',
        ':dragon_face:',
        'Dragon Head',
        'אגדה',
        'אגדי',
        'בעל חיים',
        'דרקון',
        'סין',
        'סיני',
        'פרצוף דרקון'
    ],
    '🐉': [
        'דרקון',
        ':dragon:',
        'אגדה',
        'אגדי',
        'משחקי הכס',
        'סיני'
    ],
    '🦕': [
        'סרופוד',
        ':sauropod:',
        'Brachiosaurus',
        'Brontosaurus',
        'Dinosaur',
        'ברונטוזאורוס',
        'ברכיוזאורוס',
        'דינוזאור',
        'דיפלודוקוס'
    ],
    '🦖': [
        'טי-רקס',
        ':t-rex:',
        ':t_rex:',
        'Tyrannosaurus Rex',
        'דינוזאור',
        'טי רקס',
        'טירנוזאורוס-רקס'
    ],
    '🐳': [
        'לווייתן מתיז סילון מים',
        ':spouting_whale:',
        'Cute Whale',
        'בעל חיים',
        'לווייתן',
        'מים',
        'מתיז',
        'סילון'
    ],
    '🐋': [
        'לוויתן',
        ':whale:',
        'בעל חיים',
        'לווייתן'
    ],
    '🐬': [
        'דולפין',
        ':dolphin:',
        'פליפר',
        'קופץ'
    ],
    '🫍': [
        'אורקה',
        ':orca:',
        'marine',
        'ocean',
        'whale',
        'אוקיינוס ​​',
        'ימי',
        'לוויתן'
    ],
    '🐟': [
        'דג',
        ':fish:',
        'Freshwater Fish',
        'גלגל המזלות',
        'מזל דגים'
    ],
    '🐠': [
        'דג טרופי',
        ':tropical_fish:',
        'Fish',
        'Yellow-Blue Fish',
        'דג',
        'דגים',
        'טרופי'
    ],
    '🐡': [
        'אבו נפחא',
        ':blowfish:',
        'Fugu',
        'Pufferfish',
        'בעל חיים',
        'דג',
        'קוצים'
    ],
    '🦈': [
        'כריש',
        ':shark:',
        'Great White Shark',
        'דג'
    ],
    '🐙': [
        'תמנון',
        ':octopus:',
        'אוקטופוס',
        'בעל חיים'
    ],
    '🐚': [
        'צדף מסולסל',
        ':spiral_shell:',
        'Seashell',
        'Shell',
        'מסולסל',
        'צדף',
        'קונכיה'
    ],
    '🐌': [
        'חלזון',
        ':snail:',
        'Slug',
        'Garden Snail',
        'בעל חיים',
        'ברלה',
        'חילזון',
        'שבלול'
    ],
    '🦋': [
        'פרפר',
        ':butterfly:',
        'בעל חיים',
        'חרק',
        'יופי',
        'מעופף'
    ],
    '🐛': [
        'זחל',
        ':bug:',
        'Caterpillar',
        'Insect',
        'חרק',
        'תולעת'
    ],
    '🐜': [
        'נמלה',
        ':ant:',
        'Bug',
        'Insect',
        'בעל חיים',
        'חרק'
    ],
    '🐝': [
        'דבורה',
        ':honeybee:',
        'Bee',
        'Bumblebee',
        ':yellow:',
        ':black:',
        'בעל חיים',
        'דבש',
        'חרק',
        'צרעה'
    ],
    '🐞': [
        'פרת משה רבנו',
        ':lady_beetle:',
        'Ladybird',
        'Ladybug',
        'Bug',
        'באגים',
        'בעל חיים',
        'חיפושית',
        'משה רבנו'
    ],
    '🦗': [
        'צרצר',
        ':cricket:',
        'Grasshopper',
        'חגב',
        'חרק'
    ],
    '🕷️': [
        'עכביש',
        ':spider:',
        'בעל חיים',
        'חרק'
    ],
    '🦂': [
        'עקרב',
        ':scorpion:',
        'ארסי',
        'בעל חיים',
        'מזל עקרב',
        'צהוב',
        'שחור'
    ],
    '🦟': [
        'יתוש',
        ':mosquito:',
        ':black:',
        'בעל חיים',
        'וירוס',
        'חרק',
        'מחלות',
        'מלריה'
    ],
    '🦀': [
        'סרטן',
        ':crab:',
        ':red:',
        'בעל חיים',
        'גלגל המזלות',
        'מזל סרטן'
    ],
    '🦞': [
        'לובסטר',
        ':lobster:',
        'בעל חיים',
        'מאכלי ים',
        'מרק סרטנים',
        'סרטנים'
    ],
    '🦐': [
        'שרימפ',
        ':shrimp:',
        'Prawn',
        'בעל חיים',
        'חסילון',
        'פירות ים'
    ],
    '🦑': [
        'דיונון',
        ':squid:',
        'בעל חיים',
        'פירות ים',
        'קלמרי',
        'תמנון'
    ],
    '🦧': [
        'אורנגאוטן',
        ':orangutan:',
        'אורנג-אוטן',
        'אורנג-אוטנג',
        'בעל חיים',
        'קוף'
    ],
    '🦥': [
        'עצלן',
        ':sloth:',
        'איטי'
    ],
    '🦦': [
        'לוטרה',
        ':otter:',
        'כלב נהר',
        'שעשוע'
    ],
    '🦨': [
        'בואש',
        ':skunk:',
        'מסריח',
        'סירחון'
    ],
    '🦬': [
        'ביזון',
        ':bison:',
        'בופאלו',
        'בעל חיים',
        'בפאלו',
        'חיה',
        'עדר',
        'תאו'
    ],
    '🦣': [
        'ממותה',
        ':mammoth:',
        ':brown:',
        'בעל חיים',
        'חט',
        'נכחד',
        'ענק',
        'פרה היסטורי',
        'צמרי'
    ],
    '🦫': [
        'בונה',
        ':beaver:',
        'בעל חיים',
        'סכר',
        'סכרים'
    ],
    '🐻‍❄️': [
        'דוב קוטב',
        ':polar_bear:',
        ':white:',
        'ארקטי',
        'דוב',
        'לבן',
        'קוטב'
    ],
    '🦤': [
        'ציפור דודו',
        ':dodo:',
        'דודו',
        'זן נכחד',
        'מאוריציוס',
        'ציפור גדולה'
    ],
    '🦭': [
        'כלב ים',
        ':seal:',
        'אריה ים'
    ],
    '🪲': [
        'חיפושית',
        ':beetle:',
        'בעל חיים',
        'חרק'
    ],
    '🪳': [
        'תיקן',
        ':cockroach:',
        'איכס',
        'בעל חיים',
        'ג׳וק',
        'חרק',
        'מקק'
    ],
    '🪰': [
        'זבוב',
        ':fly:',
        'זבוב הבית',
        'זבוב הסוס',
        'טסה טסה',
        'מחלות',
        'צה-צה'
    ],
    '🪱': [
        'תולעת',
        ':worm:',
        'בעל חיים',
        'טפיל',
        'שלשול',
        'תולעים',
        'תולעת פרקים'
    ],
    '🦩': [
        'פלמינגו',
        ':flamingo:',
        'בעל חיים',
        'ורוד',
        'טרופי',
        'עוף מים',
        'צבעוני'
    ],
    '🪹': [
        'קן ריק',
        ':empty_nest:',
        'Birds',
        'Home',
        'בית',
        'בית ריק',
        'ציפורים',
        'קינון',
        'קן'
    ],
    '🪺': [
        'קן עם ביצים',
        ':nest_with_eggs:',
        'Birds',
        'Home',
        'ביצים',
        'גוזלים',
        'ציפורים',
        'קינון',
        'קן לציפור'
    ],
    '🫏': [
        'חמור',
        ':donkey:',
        ':grey:',
        ':gray:',
        'אתון',
        'בועט',
        'בעל חיים',
        'חיה',
        'עקשנות'
    ],
    '🫎': [
        'אייל קורא',
        ':moose:',
        'Moose Face',
        ':brown:',
        'אייל',
        'בעל חיים',
        'חיה',
        'מוס',
        'קרניים'
    ],
    '🪿': [
        'אווז',
        ':goose:',
        ':white:',
        'טפשות',
        'עוף',
        'ציפור'
    ],
    '🪼': [
        'מדוזה',
        ':jellyfish:',
        ':blue:',
        'אאוץ׳',
        'אוקיאנוס',
        'אקווריום',
        'בעל חיים',
        'ג׳לי',
        'ים',
        'כוויה',
        'עקיצה'
    ],
    '🐦‍⬛': [
        'ציפור שחורה',
        ':black_bird:',
        ':raven:',
        'Raven',
        'Crow',
        'Rook',
        ':black:',
        'בעל חיים',
        'מקור',
        'עורב',
        'עורבני',
        'ציפור',
        'קרקור',
        'שחור'
    ],
    '🐦‍🔥': [
        'עוף החול',
        'Fire',
        'Reborn',
        ':phoenix:',
        ':red:',
        'התחדשות',
        'חירום',
        'להשתנות',
        'לידה מחדש',
        'נצחי',
        'פנטזיה',
        'פניקס',
        'ציפור האש',
        'תפארת'
    ]
};
/*symbols*/
emojis_language[lang][5] = {
    '💘': [
        'לב עם חץ',
        ':heart_with_arrow:',
        'Cupid Arrow',
        'Lovestruck',
        ':pink:',
        'אהבה',
        'ולנטיין',
        'חץ',
        'יום האהבה',
        'לב',
        'רומנטיקה'
    ],
    '💝': [
        'לב עם סרט מתנה',
        ':heart_with_ribbon:',
        'Chocolate Box',
        'Gift Box',
        'Gift Heart',
        ':red:',
        'ולנטיין',
        'חג האהבה',
        'ט״ו באב',
        'לב',
        'מתנה',
        'סרט'
    ],
    '💖': [
        'לב מנצנץ',
        ':sparkling_heart:',
        'Sparkle Heart',
        'Sparkly Heart',
        'Stars Heart',
        ':pink:',
        'אהבה',
        'לב',
        'מנצנץ'
    ],
    '💗': [
        'לב גדל',
        ':growing_heart:',
        'Multiple Heart',
        'Triple Heart',
        ':pink:',
        'אהבה',
        'גדל',
        'לב',
        'מתרגש',
        'מתרחב'
    ],
    '💓': [
        'לב פועם',
        ':beating_heart:',
        'Heart Alarm',
        'Heartbeat',
        'Wifi Heart',
        ':pink:',
        'אהבה',
        'לב',
        'פועם',
        'פעימות'
    ],
    '💞': [
        'לבבות נעים במעגל',
        ':revolving_hearts:',
        'Two Hearts',
        ':pink:',
        'אהבה',
        'לבבות',
        'לבבות מסתובבים',
        'מעגל'
    ],
    '💕': [
        'שני לבבות',
        ':two_hearts:',
        'Small Hearts',
        'Two Pink Hearts',
        ':pink:',
        'אהבה',
        'אוהבת',
        'לבבות'
    ],
    '💟': [
        'לב בריבוע ורוד',
        ':heart_decoration:',
        ':purple:',
        'לב'
    ],
    '❣️': [
        'סימן קריאה בצורת לב',
        ':heart_exclamation:',
        'Heart Above Dot',
        'Red Heart As an Exclamation Mark',
        'Heavy Heart Exclamation Mark Ornament',
        ':red:',
        'אהבה',
        'לב',
        'סימן קריאה'
    ],
    '💔': [
        'לב שבור',
        ':broken_heart:',
        'Breaking Heart',
        'Brokenhearted',
        'Heart Broken',
        ':red:',
        'אכזבה',
        'לב',
        'שבור'
    ],
    '❤️‍🩹': [
        'לב שמשתקם',
        ':mending_heart:',
        'Bandaged Heart',
        'Healing Heart',
        'Unbroken Heart',
        ':red:',
        'בריא יותר',
        'מחלים',
        'משתפר',
        'נרפא'
    ],
    '❤️‍🔥': [
        'לב בלהבות',
        ':heart_on_fire:',
        ':red:',
        'לב',
        'עולה באש',
        'שורף',
        'תשוקה'
    ],
    '❤️': [
        'לב אדום',
        ':red_heart:',
        'Red Heart',
        'Heart',
        'Love Heart',
        ':red:',
        'אדום',
        'לב'
    ],
    '🧡': [
        'לב כתום',
        ':orange_heart:',
        'I Love You',
        ':orange:',
        'כתום'
    ],
    '💛': [
        'לב צהוב',
        ':yellow_heart:',
        '#1 BF Snapchat',
        'Gold Heart',
        'I Love You',
        ':yellow:',
        'לב',
        'צהוב'
    ],
    '💚': [
        'לב ירוק',
        ':green_heart:',
        'Jealous Heart',
        'I Love You',
        ':green:',
        'ירוק',
        'לב'
    ],
    '💙': [
        'לב כחול',
        ':blue_heart:',
        'I Love You',
        ':blue:',
        'כחול',
        'לב'
    ],
    '💜': [
        'לב סגול',
        ':purple_heart:',
        'I Love You',
        ':purple:',
        'לב',
        'סגול'
    ],
    '🖤': [
        'לב שחור',
        ':black_heart:',
        'Dark Heart',
        'I Love You',
        ':black:',
        'אפל',
        'כישוף',
        'לב',
        'מאגיה',
        'שחור',
        'שחורה'
    ],
    '🤍': [
        'לב לבן',
        ':white_heart:',
        'I Love You',
        ':white:',
        'לב',
        'לבן'
    ],
    '🤎': [
        'לב חום',
        ':brown_heart:',
        'I Love You',
        ':brown:',
        'חום',
        'לב'
    ],
    '🩷': [
        'לב ורוד',
        ':pink_heart:',
        'I Love You',
        ':pink:',
        'אהבה',
        'אהבתי',
        'ורוד',
        'חמוד',
        'לב',
        'רגש'
    ],
    '🩵': [
        'לב תכלת',
        ':lightblue_heart:',
        'I Love You',
        ':blue:',
        'אהבה',
        'חמוד',
        'ירוק-כחול',
        'כחול בהיר',
        'לב',
        'ציאן',
        'רגש'
    ],
    '🩶': [
        'לב אפור',
        'Gray Heart',
        ':grey_heart:',
        ':gray_heart:',
        'I Love You',
        ':gray:',
        ':grey:',
        'אהבה',
        'אפור',
        'כסוף',
        'לב',
        'רגש'
    ],
    '💯': [
        'ציון 100',
        ':hundred_points:',
        '100',
        '%',
        'Keep It 100',
        'Perfect Score',
        'Hundred Points Symbol',
        'לגמרי',
        'מבחן',
        'מעולה',
        'מצויין',
        'ניקוד',
        'ציון'
    ],
    '💬': [
        'בועת דיבור',
        ':speech_balloon:',
        'Chat Bubble',
        'Speech Bubble',
        ':white:',
        'בועה',
        'בלון',
        'דו-שיח',
        'דיאלוג',
        'שיחה'
    ],
    '💭': [
        'בועת מחשבה',
        ':thought_balloon:',
        'Thinking Bubble',
        'Thought Bubble',
        ':white:',
        'בועה',
        'מחשבה',
        'רעיון'
    ],
    '💤': [
        'סימן נחירה',
        ':zzz:',
        'Bedtime',
        'Boring',
        'Sleep',
        'Sleeping Sign',
        'Sleeping Symbol',
        'zzz',
        'ישן',
        'ישנה',
        'לילה',
        'לישון',
        'נוחר',
        'נחירה',
        'נחירות',
        'שינה'
    ],
    '♠️': [
        'קלף עלה',
        ':spade_suit:',
        'Spades',
        'Black Spade Suit',
        'משחק',
        'עלה',
        'קלף',
        'קלפים'
    ],
    '♥️': [
        'קלף לב',
        ':heart_suit:',
        'Card With Heart',
        'Hearts',
        'Black Heart Suit',
        'אהבה',
        'לב',
        'משחק',
        'קלף'
    ],
    '♦️': [
        'קלף יהלום',
        ':diamond_suit:',
        'Diamonds',
        'Black Diamond Suit',
        'יהלום',
        'משחק',
        'קלף'
    ],
    '♣️': [
        'קלף תלתן',
        ':club_suit:',
        'Clubs',
        'Black Club Suit',
        'משחק',
        'קלף',
        'קלפים',
        'תלתן'
    ],
    '🏧': [
        'שלט כספומט',
        ':atm_sign:',
        'ATM',
        'Automated Telleer Machine',
        ':blue:',
        'בנק',
        'כסף',
        'כספומט',
        'למשוך כסף',
        'מזומן'
    ],
    '🎧': [
        'אוזניה',
        ':headphone:',
        'Earphone',
        'iPod',
        'Headphones',
        'אוזניות',
        'אוזנייה',
        'אזניות',
        'מוזיקה'
    ],
    '🎵': [
        'תו מוזיקלי',
        ':musical_note:',
        'Beamed Pair Of Eighth Notes',
        'Beamed Pair Of Quavers',
        'Music Note',
        'מוזיקה',
        'תו',
        'תווים'
    ],
    '🎶': [
        'תווים מוזיקליים',
        ':musical_notes:',
        'Music',
        'Music Notes',
        'Singing',
        'Multiple Musical Notes',
        'מוזיקה',
        'מוסיקה',
        'תווים'
    ],
    '🔔': [
        'פעמון',
        ':bell:',
        'Liberty Bell',
        'Ringer',
        'Wedding Bell',
        ':yellow:',
        'הפסקה',
        'צליל',
        'צלצול'
    ],
    '🔕': [
        'פעמון מושתק',
        ':bell_with_slash:',
        'Notifications',
        'Ringer Disabled',
        'Muted Bell',
        'Bell with Cancellation Stroke',
        ':yellow:',
        'מושתק',
        'פעמון',
        'שקט'
    ],
    '🔈': [
        'ווליום נמוך',
        ':speaker_low_volum:',
        'Volume',
        'Speaker',
        'ווליום נמוך של הרמקול',
        'נמוך'
    ],
    '🔉': [
        'ווליום בינוני',
        ':speaker_medium_volume:',
        'Reduce Volume',
        'Speaker With Medium Volume',
        'Speaker with One Sound Wave',
        'בינוני',
        'ווליום בינוני של הרמקול'
    ],
    '🔊': [
        'ווליום חזק',
        ':speaker_high_volume:',
        'Increase Volume',
        'Speaker with Three Sound Waves',
        'ווליום',
        'חזק',
        'רמקול'
    ],
    '🔇': [
        'רמקול מושתק',
        ':muted_speaker:',
        'Mute Volume',
        'Speaker with Cancellation Stroke',
        'השתקה',
        'ווליום',
        'להשתיק',
        'מושתק',
        'קול מושתק',
        'רמקול',
        'שקט'
    ],
    '📢': [
        'מגפון',
        ':loudspeaker:',
        'Announcement',
        'PA System',
        'Public Address Loudspeaker',
        'דובר',
        'הודעה',
        'הפגנה',
        'חזק',
        'כרוז'
    ],
    '⛔': [
        'אין כניסה',
        ':no_entry:',
        ':red:',
        'אסור',
        'לא',
        'תמרור'
    ],
    '🚫': [
        'אסור',
        ':prohibited:',
        'Banned',
        'Circle Backslash',
        'No',
        'Red Circle Crossed',
        'Restricted',
        'No Entry Sign',
        ':red:',
        'אין כניסה',
        'איסור',
        'לא'
    ],
    '🚳': [
        'אין כניסה לאופניים',
        ':no_bicycles:',
        'No Bikes Sign',
        ':red:',
        ':black:',
        'אופניים',
        'אין כניסה',
        'איסור',
        'אסור'
    ],
    '🚭': [
        'אסור לעשן',
        ':no_smoking:',
        'No Smoking Symbol',
        ':red:',
        ':black:',
        'איסור',
        'אסור',
        'לא לעשן',
        'עישון'
    ],
    '🚯': [
        'אין להשליך פסולת',
        ':no_littering:',
        'Do Not No Litter Symbol',
        ':red:',
        ':black:',
        'איסור',
        'אסור',
        'אסור להשליך פסולת',
        'לא ללכלך',
        'פסולת'
    ],
    '🚱': [
        'אין לשתות את המים',
        ':non-potable_water:',
        ':non_potable_water:',
        'No Water',
        'No Drinking Water',
        'Non-Potable Water Symbol',
        ':red:',
        ':black:',
        'אסור לשתות',
        'ברז',
        'זיהום',
        'לא לשתות',
        'מזוהם',
        'מים'
    ],
    '🚷': [
        'אין כניסה להולכי רגל',
        ':no_pedestrians:',
        'No People',
        'No Walking',
        ':red:',
        ':black:',
        'אין כניסה',
        'איסור',
        'אסור',
        'הולך רגל',
        'הולכי רגל'
    ],
    '🔞': [
        'מגיל שמונה-עשרה בלבד',
        ':no_one_under_18:',
        'NSFW',
        'No One Under Eighteen Symbol',
        '18',
        ':red:',
        ':black:',
        'איסור',
        'אסור',
        'הגבלת גיל',
        'לא',
        'שמונה עשרה'
    ],
    '📵': [
        'אין להשתמש במכשירים ניידים',
        ':no_mobile_phones:',
        'No Cell Phones',
        'No Phones',
        'No Smartphones',
        ':red:',
        ':black:',
        'אין להשתמש במכשירים סלולריים',
        'איסור',
        'אסור',
        'בלי טלפונים',
        'טלפון',
        'לסגור את הטלפון',
        'נייד',
        'סלולרי'
    ],
    '☢️': [
        'רדיואקטיבי',
        ':radioactive:',
        'International Radiation Symbol',
        'Nuclear',
        'Radioactive Sign',
        ':orange:',
        'אזהרה',
        'גרעיני',
        'זיהום',
        'מסוכן',
        'סכנה'
    ],
    '☣️': [
        'סכנה ביולוגית',
        ':biohazard:',
        'Biohazard Sign',
        ':orange:',
        'אזהרה',
        'ביולוגי',
        'זיהום',
        'מסוכן',
        'סכנה',
        'שלט'
    ],
    '⬆️': [
        'חץ למעלה',
        ':up_arrow_button:',
        'Arrow Pointing Up',
        'Upwards Black Arrow',
        ':blue:',
        'חץ',
        'כיוון',
        'למעלה',
        'צפון'
    ],
    '↗️': [
        'חץ למעלה וימינה',
        ':up-right_arrow_button:',
        ':up_right_arrow_button:',
        'Diagonal Up-Right Arrow',
        'North East Arrow',
        ':blue:',
        'חץ',
        'כיוון',
        'צפון-מזרח'
    ],
    '➡️': [
        'חץ ימינה',
        ':right_arrow_button:',
        'Arrow Pointing Right',
        'Black Rightwards Arrow',
        ':blue:',
        'חץ',
        'ימינה',
        'כיוון',
        'מזרח'
    ],
    '↘️': [
        'חץ למטה וימינה',
        ':down-right_arrow_button:',
        ':down_right_arrow_button:',
        'Diagonal Down-Right Arrow',
        'South East Arrow',
        ':blue:',
        'דרום-מזרח',
        'חץ',
        'חץ מטה וימינה',
        'ימינה',
        'כיוון',
        'למטה'
    ],
    '⬇️': [
        'חץ למטה',
        ':down_arrow_button:',
        'Arrow Pointing Down',
        'Downwards Black Arrow',
        ':blue:',
        'דרום',
        'חץ',
        'כיוון',
        'למטה'
    ],
    '↙️': [
        'חץ למטה ושמאלה',
        ':down-left_arrow_button:',
        ':down_left_arrow_button:',
        'Diagonal Down-Left Arrow',
        'South West Arrow',
        ':blue:',
        'דרום-מערב',
        'חץ',
        'כיוון',
        'למטה',
        'שמאלה'
    ],
    '⬅️': [
        'חץ שמאלה',
        ':left_arrow_button:',
        'Arrow Pointing Left',
        'Leftwards Black Arrow',
        ':blue:',
        'חץ',
        'כיוון',
        'מערב',
        'שמאלה'
    ],
    '↖️': [
        'חץ למעלה ושמאלה',
        ':up-left_arrow_button:',
        ':up_left_arrow_button:',
        'Diagonal Up-Left Arrow',
        'North West Arrow',
        ':blue:',
        'חץ',
        'כיוון',
        'למעלה',
        'צפון-מערב',
        'שמאלה'
    ],
    '↕️': [
        'חץ מעלה ומטה',
        ':up-down_arrow_button:',
        ':up_down_arrow_button:',
        'Vertical Arrows',
        'Up Down Arrow',
        ':blue:',
        'חץ',
        'למטה',
        'למעלה'
    ],
    '↔️': [
        'חץ שמאלה וימינה',
        ':left-right_arrow_button:',
        ':left_right_arrow_button:',
        'Horizontal Arrows',
        'Sideways Arrows',
        'Left Right Arrow',
        ':blue:',
        'חץ',
        'חץ ימינה ושמאלה',
        'ימינה',
        'לשני הכיוונים',
        'שמאלה'
    ],
    '↩️': [
        'חץ ימינה מתעקל שמאלה',
        ':right_arrow_curving_left_button:',
        'Email Reply',
        'Left Curved Arrow',
        'Leftwards Arrow with Hook',
        ':blue:',
        'חץ',
        'מתעקל',
        'פרסה',
        'שמאלה'
    ],
    '↪️': [
        'חץ שמאלה מתעקל ימינה',
        ':left_arrow_curving_right_button:',
        'Email Forward',
        'Right Curved Arrow',
        'Rightwards Arrow with Hook',
        ':blue:',
        'חץ'
    ],
    '⤴️': [
        'חץ ימינה מתעקל מעלה',
        ':right_arrow_curving_up_button:',
        'Arrow Pointing Rightwards Then Curving Upwards',
        ':blue:',
        'חץ',
        'למעלה',
        'מתעקל'
    ],
    '⤵️': [
        'חץ ימינה מתעקל מטה',
        ':right_arrow_curving_down_button:',
        'Curved Down Arrow',
        'Arrow Pointing Rightwards Then Curving Downwards',
        ':blue:',
        'חץ',
        'למטה',
        'מתעקל'
    ],
    '🔃': [
        'חצים אנכיים מתעקלים בכיוון השעון',
        ':clockwise_vertical_button:',
        'Clockwise Downwards and Upwards Open Circle Arrows',
        ':blue:',
        'חצים',
        'טעינה מחדש',
        'מעגל'
    ],
    '🔄': [
        'לחצן חצים נגד כיוון השעון',
        ':counterclockwise_button:',
        'Refresh',
        'Rotate',
        'Switch',
        'Counter-Clockwise Arrows',
        'Anticlockwise Downwards and Upwards Open Circle Arrows',
        ':blue:',
        'אחורה',
        'חץ',
        'לחצן',
        'נגד כיוון השעון'
    ],
    '🔙': [
        'חץ אחורה',
        ':back_arrow:',
        'Back',
        'Back with Leftwards Arrow Above',
        ':black:',
        'אחורה',
        'חזרה',
        'חץ',
        'לאחור'
    ],
    '🔚': [
        'חץ לסוף',
        ':end_arrow:',
        'End',
        'End with Leftwards Arrow Above',
        ':black:',
        'חץ',
        'סוף'
    ],
    '🔛': [
        'חץ פועל!',
        ':on_arrow:',
        'On',
        'On with Exclamation Mark with Left Right Arrow Above',
        ':black:',
        'חץ',
        'פועל'
    ],
    '🔜': [
        'חץ בקרוב',
        ':soon_arrow:',
        'Soon',
        'Soon with Rightwards Arrow Above',
        ':black:',
        'בקרוב',
        'חץ'
    ],
    '🔝': [
        'חץ מעלה',
        ':top_arrow:',
        'Top',
        'Top with Upwards Arrow Above',
        ':black:',
        'הטופ',
        'הכי טוב',
        'חץ',
        'למעלה'
    ],
    '🛐': [
        'בית תפילה',
        ':place_of_worship:',
        'Religious Building',
        ':purple:',
        'דת',
        'תפילה'
    ],
    '⚛️': [
        'סמל האטום',
        ':atom_symbol:',
        ':purple:',
        'אטום',
        'אתאיזם',
        'אתאיסט',
        'גרעיני',
        'כור',
        'סמל אטום'
    ],
    '🕉️': [
        'אום',
        ':om_symbol:',
        'Om',
        'Aumkara',
        'Omkara',
        'Pranava',
        ':purple:',
        'דת',
        'הינדו',
        'הינדי'
    ],
    '✡️': [
        'מגן דוד',
        ':star_of_david:',
        'Magen David',
        ':purple:',
        'דוד',
        'דת',
        'יהדות',
        'יהודי'
    ],
    '☸️': [
        'גלגל הדהרמה',
        ':wheel_of_dharma:',
        'Helm',
        ':purple:',
        'בודהיזם',
        'בודהיסט',
        'גלגל',
        'דהרמה',
        'דת'
    ],
    '☯️': [
        'יין-יאנג',
        ':yin_yang:',
        ':purple:',
        'דאו',
        'דאואיזם',
        'דאואיסט',
        'דת',
        'טאו',
        'יין ויאנג'
    ],
    '✝️': [
        'צלב',
        ':latin_cross:',
        'Christian Cross',
        ':purple:',
        'דת',
        'נוצרי',
        'נצרות'
    ],
    '☦️': [
        'צלב אורתודוכסי',
        ':orthodox_cross:',
        ':purple:',
        'אורתודוכסי',
        'דת',
        'נוצרי',
        'נצרות',
        'צלב'
    ],
    '☪️': [
        'כוכב וסהר',
        ':star_and_crescent:',
        ':purple:',
        'איסלם',
        'דת',
        'כוכב',
        'מוסלמי',
        'סהר'
    ],
    '☮️': [
        'סמל השלום',
        ':peace:',
        'Peace Sign',
        ':purple:',
        'peace',
        'היפי',
        'היפים',
        'שלום'
    ],
    '🕎': [
        'חנוכיה',
        ':menorah:',
        'Candelabrum',
        'Candles',
        'Chanukiah',
        'Menorah',
        'Menorah with Nine Branches',
        ':purple:',
        'דת',
        'חנוכה',
        'יהדות',
        'מנורה'
    ],
    '🔯': [
        'מגן דוד עם נקודה באמצע',
        ':dotted_six-pointed_star:',
        ':dotted_six_pointed_star:',
        'Six Pointed Star with Middle Dot',
        ':purple:',
        'דת',
        'יהדות',
        'יהודי',
        'מגן דוד'
    ],
    '🪯': [
        'סמל סיקי',
        ':khanda:',
        'Sikhism',
        ':purple:',
        'אמונה',
        'דת',
        'סיקים',
        'סמל',
        'קהלסה',
        'קהנדה'
    ],
    '⏸️': [
        'לחצן השהייה',
        ':pause_button:',
        'Pause',
        'bar',
        'button',
        'double',
        'vertical',
        'הפסק',
        'השהה',
        'השהייה',
        'עצור'
    ],
    '⏺️': [
        'לחצן הקלטה',
        ':record_button:',
        'Record',
        'button',
        'circle',
        'הקלט',
        'הקלטה',
        'עיגול'
    ],
    '♈': [
        'מזל טלה',
        ':aries:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'טלה',
        'מזל'
    ],
    '♉': [
        'מזל שור',
        ':taurus:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'מזל',
        'שור'
    ],
    '♊': [
        'מזל תאומים',
        ':gemini:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'מזל',
        'תאומים'
    ],
    '♋': [
        'מזל סרטן',
        ':cancer:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'מזל',
        'סרטן'
    ],
    '♌': [
        'מזל אריה',
        ':leo:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'אריה',
        'גלגל המזלות',
        'מזל'
    ],
    '♍': [
        'מזל בתולה',
        ':virgo:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'בתולה',
        'גלגל המזלות',
        'מזל'
    ],
    '♎': [
        'מזל מאזניים',
        ':libra:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'מאזניים',
        'מזל',
        'משפט',
        'צדק'
    ],
    '♏': [
        'מזל עקרב',
        ':scorpio:',
        ':zodiac:',
        'Scorpius',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'מזל',
        'עקרב'
    ],
    '♐': [
        'מזל קשת',
        ':sagittarius:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'מזל',
        'קשת'
    ],
    '♑': [
        'מזל גדי',
        ':capricorn:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גדי',
        'גלגל המזלות',
        'מזל'
    ],
    '♒': [
        'מזל דלי',
        ':aquarius:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'דלי',
        'מזל',
        'מים'
    ],
    '♓': [
        'מזל דגים',
        ':pisces:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'דגים',
        'מזל'
    ],
    '⛎': [
        'נושא הנחש',
        ':ophiuchus:',
        ':zodiac:',
        'Zodiac',
        ':purple:',
        'גלגל המזלות',
        'מזל'
    ],
    '⏭️': [
        'לחצן מעבר לשיר הבא',
        'Black Right-Pointing Double Triangle with Vertical Bar',
        ':skip_forward_button:',
        'Next Track Button',
        ':blue:',
        'דילוג',
        'השיר הבא',
        'חץ',
        'מעבר'
    ],
    '⏮️': [
        'לחצן מעבר לשיר הקודם',
        'Black Left-Pointing Double Triangle with Vertical Bar',
        ':skip_backward_button:',
        'Last Track Button',
        'Previous Track',
        ':blue:',
        'דילוג',
        'השיר הקודם',
        'חץ',
        'מעבר'
    ],
    '⏯️': [
        'לחצן הפעלה/השהייה',
        'Black Right-Pointing Triangle with Double Vertical Bar',
        ':play_button:',
        ':pause_button:',
        ':play_or_pause_button:',
        'Play Symbol',
        'Pause Symbol',
        ':blue:',
        'השהה',
        'השהייה',
        'חץ'
    ],
    '🔀': [
        'סמל השמעה אקראית',
        ':shuffle_tracks_button:',
        'Twisted Rightwards Arrows',
        ':blue:',
        'חצים',
        'ערבוב'
    ],
    '🔁': [
        'סמל השמעה חוזרת',
        ':repeat_button:',
        'Loop Symbol',
        'Retweet',
        'Clockwise Rightwards and Leftwards Open Circle Arrows',
        ':blue:',
        'בכיוון השעון',
        'חזרה',
        'חצים'
    ],
    '🔂': [
        'סמל חזרה על שיר אחד',
        ':repeat_single_button:',
        'Circle Arrows With Number 1',
        'Loop Once Symbol',
        'Repeat Single Track Symbol',
        'Clockwise Rightwards and Leftwards Open Circle Arrows with Circled One Overlay',
        ':blue:',
        'חזרה',
        'חצים',
        'פעם אחת'
    ],
    '▶️': [
        'לחצן השמעה',
        ':play_button:',
        'Right Triangle',
        'Right-Pointing Triangle',
        'Black Right-Pointing Triangle',
        ':blue:',
        'הפעלה',
        'השמעה',
        'חץ'
    ],
    '◀️': [
        'לחצן השמעה לאחור',
        ':reverse_button:',
        'Left Triangle',
        'Left-Pointing Triangle',
        'Black Left-Pointing Triangle',
        ':blue:',
        'השמעה',
        'חץ',
        'לאחור',
        'משולש'
    ],
    '🔼': [
        'לחצן מעלה',
        ':upwards_button:',
        'Up Triangle',
        'Up-Pointing Triangle',
        'Up-Pointing Small Red Triangle',
        ':blue:',
        'חץ',
        'למעלה'
    ],
    '🔽': [
        'לחצן מטה',
        ':downwards_button:',
        'Down Triangle',
        'Down-Pointing Triangle',
        'Down-Pointing Small Red Triangle',
        ':blue:',
        'חץ',
        'למטה'
    ],
    '⏩': [
        'לחצן הרצה קדימה',
        ':fast-forward_button:',
        ':fast_forward_button:',
        'Fast Forward',
        'Fast Forward Symbol',
        'Black Right-Pointing Double Triangle',
        ':blue:',
        'הרצה',
        'חץ',
        'מהר',
        'קדימה'
    ],
    '⏪': [
        'לחצן הרצה לאחור',
        ':fast_reverse_button:',
        'Rewind',
        'Rewind Symbol',
        'Black Left-Pointing Double Triangle',
        ':blue:',
        'אחורה',
        'הרצה',
        'חץ',
        'מהר'
    ],
    '⏫': [
        'לחצן מעלה במהירות',
        ':fast_up_button:',
        'Up-Pointing Double Triangle',
        'Black Up-Pointing Double Triangle',
        ':blue:',
        'חץ',
        'כפול'
    ],
    '⏬': [
        'לחצן מטה במהירות',
        ':fast_down_button:',
        'Down-Pointing Double Triangle',
        'Black Down-Pointing Double Triangle',
        ':blue:',
        'חץ',
        'כפול'
    ],
    '⏹️': [
        'לחצן עצירה',
        ':stop_button:',
        'Stop',
        'Stop Symbol',
        'Black Square for Stop',
        ':blue:',
        'הפסקה',
        'לעצור',
        'עצירה',
        'ריבוע'
    ],
    '⏏️': [
        'לחצן הוצאה',
        ':eject_button:',
        'Eject Symbol',
        ':blue:',
        'הוצאה',
        'חץ',
        'להוציא'
    ],
    '🎦': [
        'קולנוע',
        ':cinema_button:',
        'Cinema Screen',
        'Movies',
        'Film',
        'Cinema Symbol',
        'Recording',
        ':blue:',
        'מסרטה',
        'סרט',
        'צילום'
    ],
    '📶': [
        'סמל עצמת קליטה',
        ':antenna_bars_button:',
        'Reception Bars',
        'Signal Strength',
        'Stairs',
        'Signal Strength Symbol',
        'Antenna with Bars',
        ':blue:',
        'אות',
        'אנטנה',
        'טלפון',
        'נייד',
        'סלולרי',
        'קליטה'
    ],
    '✖️': [
        'סימן כפל',
        ':multiply:',
        'Times',
        'Multiplication Symbol',
        'Heavy Multiplication X',
        ':black:',
        'איקס עבה',
        'ביטול',
        'כפול X',
        'פסילה'
    ],
    '➕': [
        'סימן חיבור',
        ':plus:',
        'Plus Symbol',
        'Heavy Plus Sign',
        ':black:',
        'חשבון',
        'מתמטיקה',
        'פלוס'
    ],
    '➖': [
        'סימן חיסור',
        ':minus:',
        'Minus Symbol',
        'Heavy Minus Sign',
        ':black:',
        'חשבון',
        'מינוס',
        'מתמטיקה'
    ],
    '➗': [
        'סימן חילוק',
        ':divide:',
        'Division Symbol',
        'Heavy Division Sign',
        ':black:',
        'חילוק',
        'חלקי',
        'חשבון',
        'מתמטיקה',
        'סימן חילוק עבה'
    ],
    '🟰': [
        'סימן שווה עבה',
        ':heavy_equals_sign:',
        'Equals',
        'Result',
        ':black:',
        'אלגברה',
        'חשבון',
        'מתמטיקה',
        'שווה',
        'שני קווים מקבילים'
    ],
    '♾️': [
        'אינסוף',
        ':infinity:',
        'Permanent Paper Sign',
        'אוניברסלי',
        'אין-סוף',
        'בלתי מוגבל'
    ],
    '‼️': [
        'סימן קריאה כפול',
        ':double_exclamation_mark:',
        'Red Double Exclamation Mark',
        ':red:',
        'הדגשה',
        'כפול',
        'סימן קריאה',
        'פיסוק'
    ],
    '⁉️': [
        'סימן שאלה וסימן קריאה',
        ':exclamation_question_mark:',
        'Red Exclamation Mark and Question Mark',
        ':red:',
        'הדגשה',
        'סימן קריאה',
        'סימן שאלה',
        'פיסוק',
        'שאלה'
    ],
    '❓': [
        'סימן שאלה אדום',
        ':question_mark:',
        'Red Question Mark',
        'Black Question Mark Ornament',
        ':red:',
        'למה',
        'מדוע',
        'סימן שאלה',
        'שאלה'
    ],
    '❔': [
        'סימן שאלה לבן',
        ':white_question_mark:',
        ':question_mark:',
        'White Question Mark',
        'White Question Mark Ornament',
        ':white:',
        'סימן שאלה',
        'שאלה'
    ],
    '❗': [
        'סימן קריאה אדום',
        ':exclamation_mark:',
        'Red Exclamation Mark',
        'Heavy Exclamation Mark Symbol',
        ':red:',
        'הדגשה',
        'סימן קריאה'
    ],
    '❕': [
        'סימן קריאה לבן',
        ':white_exclamation_mark:',
        ':exclamation_mark:',
        'White Exclamation Mark Ornament',
        ':white:',
        'הדגשה',
        'סימן קריאה'
    ],
    '⭕': [
        'עיגול אדום חלול',
        ':hollow_red_circle:',
        'Circle',
        'Correct',
        'Red Circle',
        'Circle Mark',
        'Heavy Large Circle',
        ':red:',
        '0',
        'אדום',
        'גדול',
        'חישוק',
        'עיגול'
    ],
    '☑️': [
        'סימן אישור בתוך משבצת',
        ':check_box_with_check:',
        'V',
        'Checkbox',
        'Check Mark In Box',
        'Ballot Box with Check',
        'וי',
        'לסמן',
        'סימון',
        'סימן ביקורת בתוך משבצת',
        'סימן וי',
        'קלפי',
        'תיבה',
        'תיבת קלפי עם סימן ביקורת'
    ],
    '✔️': [
        'סימן אישור ירוק',
        ':check_mark:',
        'V',
        'Check',
        'Tick',
        'Checkmark',
        'Heavy Check Mark',
        ':black:',
        'אישור',
        'לסמן',
        'סימן V',
        'סימן בחירה',
        'סימן ביקורת',
        'סימן וי'
    ],
    '❌': [
        'איקס אדום',
        ':cross_mark:',
        'Cross',
        'X',
        ':red:',
        'איקס',
        'אסור',
        'ביטול',
        'כפל',
        'לא',
        'נפסל',
        'סימון',
        'פסול'
    ],
    '✅': [
        'סימן אישור',
        ':check_mark_button:',
        'V',
        'Green Check Mark',
        'Green Tick',
        'Check Mark',
        'White Heavy Check Mark',
        ':green:',
        'אישור',
        'בחירה',
        'וי',
        'כפתור אישור',
        'לחצן אישור',
        'סימן ביקורת'
    ],
    '❎': [
        'סימן איקס',
        ':cross_mark_button:',
        'Cross',
        'X',
        'X Mark',
        'Negative Squared Cross Mark',
        ':green:',
        'איקס',
        'כפתור סימן איקס',
        'לחצן עם איקס',
        'לסמן',
        'ריבוע'
    ],
    '#️⃣': [
        'מקש: #',
        ':hash_key:',
        '#',
        'Hash Key',
        'Hashtag',
        'Octothorpe',
        'Pound Key',
        'Number Sign',
        ':blue:',
        'מקש'
    ],
    '*️⃣': [
        'מקש: *',
        ':asterisk:',
        'Star Keycap',
        ':blue:',
        'מקש'
    ],
    '0️⃣': [
        'מקש: 0',
        ':number_0:',
        'Keycap Digit Zero',
        '0',
        'אפס',
        'מקש'
    ],
    '1️⃣': [
        'מקש: 1',
        ':number_1:',
        'Keycap Digit One',
        '1',
        'אחת',
        'מקש'
    ],
    '2️⃣': [
        'מקש: 2',
        ':number_2:',
        'Keycap Digit Two',
        '2',
        'מקש',
        'שתיים'
    ],
    '3️⃣': [
        'מקש: 3',
        ':number_3:',
        'Keycap Digit Three',
        '3',
        'מקש',
        'שלוש'
    ],
    '4️⃣': [
        'מקש: 4',
        ':number_4:',
        'Keycap Digit Four',
        '4',
        'ארבע',
        'מקש'
    ],
    '5️⃣': [
        'מקש: 5',
        ':number_5:',
        'Keycap Digit Five',
        '5',
        'חמש',
        'מקש'
    ],
    '6️⃣': [
        'מקש: 6',
        ':number_6:',
        'Keycap Digit Six',
        '6',
        'מקש',
        'שש'
    ],
    '7️⃣': [
        'מקש: 7',
        ':number_7:',
        'Keycap Digit Seven',
        '7',
        'מקש',
        'שבע'
    ],
    '8️⃣': [
        'מקש: 8',
        ':number_8:',
        'Keycap Digit Eight',
        '8',
        'מקש',
        'שמונה'
    ],
    '9️⃣': [
        'מקש: 9',
        ':number_9:',
        'Keycap Digit Nine',
        '9',
        'מקש',
        'תשע'
    ],
    '🔟': [
        'מקש: 10',
        ':number_10:',
        'Keycap: 10',
        '10',
        'Keycap Digit Ten',
        'מקש'
    ],
    '🔠': [
        'לחצן אותיות גדולות',
        ':input_latin_uppercase:',
        'ABCD',
        'Uppercase',
        'Input Symbol for Uppercase Letters',
        'Input Symbol for Latin Capital Letters',
        ':blue:',
        'אותיות',
        'גדולות',
        'לטינית',
        'מקשים',
        'קלט',
        'רישיות'
    ],
    '🔡': [
        'לחצן אותיות קטנות',
        ':input_latin_lowercase:',
        'abcd',
        'Lowercase',
        'Input Symbol for Lowercase Letters',
        'Input Symbol for Latin Small Letters',
        ':blue:',
        'אותיות',
        'הזנה',
        'לטינית',
        'קטנות',
        'קלט'
    ],
    '🔢': [
        'לחצן מספרים',
        ':input_numbers:',
        '1234',
        'Numbers',
        'Numeric Input',
        'Input Symbol for Numbers',
        ':blue:',
        'הזנה',
        'לוח ספרות',
        'מספרים',
        'מקשים',
        'ספרות',
        'קלט'
    ],
    '🔣': [
        'לחצן סמלים',
        ':input_symbols:',
        'Symbols',
        'Symbol Input',
        ':blue:',
        'הזנה',
        'סימנים',
        'סמלים',
        'קלט'
    ],
    '🔤': [
        'לחצן אותיות לטיניות',
        ':input_latin_letters:',
        'abc',
        'Alphabet',
        'Letters',
        'Input Symbol for Letters',
        'Input Symbol for Latin Letters',
        ':blue:',
        'הזנה',
        'לחצן',
        'לטינית',
        'מקש',
        'קלט'
    ],
    '🅰️': [
        'לחצן A (סוג דם)',
        ':a_blood:',
        'Blood Type A',
        'Letter A',
        'Negative Squared Latin Capital Letter A',
        ':red:',
        'a',
        'סוג דם'
    ],
    '🆎': [
        'לחצן AB (סוג דם)',
        ':ab_blood:',
        'Letters AB',
        'Blood Type AB',
        'Negative Squared AB',
        ':red:',
        'ab',
        'סוג דם'
    ],
    '🅱️': [
        'לחצן B (סוג דם)',
        ':b_blood:',
        'Letter B',
        'Blood Type B',
        'Negative Squared Latin Capital Letter B',
        ':red:',
        'b',
        'סוג דם'
    ],
    '🆑': [
        'לחצן CL',
        ':cl_button:',
        'Clear',
        'Clear Button',
        'CL Sign',
        'Squared CL',
        'Letters CL',
        ':red:',
        'cl',
        'מחיקה',
        'מחק'
    ],
    '🆒': [
        'לחצן cool',
        ':cool_button:',
        'Cool Square',
        'Cool Sign',
        'Squared Cool',
        ':blue:',
        'cool',
        'מגניב'
    ],
    '🆓': [
        'לחצן free',
        ':free_button:',
        'Free',
        'Free Sign',
        'Squared Free',
        ':blue:',
        'חופשי',
        'חינם'
    ],
    'ℹ️': [
        'סמל מידע',
        ':info_button:',
        'Info',
        'Lowercase I',
        'Tourist Information',
        'Information Source',
        ':blue:',
        'מודיעין',
        'מידע'
    ],
    '🆔': [
        'לחצן ID',
        ':id_button:',
        'ID',
        'Identification',
        'Identification Sign',
        'Squared ID',
        ':purple:',
        'זהות',
        'זיהוי',
        'מזהה',
        'תעודת זהות'
    ],
    '🆕': [
        'לחצן NEW',
        ':new_button:',
        'New',
        'New Sign',
        'Squared New',
        ':blue:',
        'הוספה',
        'חדש',
        'לחצן'
    ],
    '🅾️': [
        'לחצן O (סוג דם)',
        ':0_blood:',
        'Blood Type O',
        '0',
        'Negative Squared Latin Capital Letter',
        'Letter O',
        ':red:',
        'o',
        'סוג דם'
    ],
    '🆗': [
        'לחצן OK',
        ':ok_button:',
        'OK',
        'Okay',
        'Square',
        'OK Sign',
        'Squared OK',
        ':blue:',
        'אוקיי',
        'אישור',
        'בסדר',
        'טוב'
    ],
    '🅿️': [
        'לחצן P',
        ':p_button:',
        ':parking_sign:',
        'Parking Sign',
        'Negative Squared Latin Capital Letter',
        'Letter P',
        ':blue:',
        'P',
        'חניה',
        'חניון',
        'חנייה'
    ],
    '🆘': [
        'לחצן SOS',
        ':sos_button:',
        'Distress Signal',
        'Emergency',
        'SOS',
        'SOS Sign',
        'Squared SOS',
        'Help',
        ':red:',
        'אס או אס',
        'הצילו',
        'לחצן',
        'מצוקה',
        'עזרה'
    ],
    '🆙': [
        'לחצן up!',
        ':up_button:',
        'Level Up',
        'Up',
        'Up Sign',
        'Squared Up with Exclamation Mark',
        ':blue:',
        'למעלה',
        'מעלה'
    ],
    '🆚': [
        'לחצן VS',
        ':vs_button:',
        'Squared Vs',
        ':orange:',
        'לעומת',
        'מול',
        'נגד'
    ],
    '🆖': [
        'לחצן NG',
        ':ng_button:',
        'Squared NG',
        'No Good Sign',
        'No Good',
        ':ng:',
        'Blooper',
        ':blue:',
        'ng'
    ],
    '🔴': [
        'עיגול אדום',
        ':red_circle:',
        'Large Red Circle',
        ':red:',
        'אדום',
        'יפן',
        'עיגול',
        'צורה'
    ],
    '🟠': [
        'עיגול כתום',
        ':orange_circle:',
        'Large Orange Circle',
        ':orange:',
        'כתום',
        'מעגל',
        'עיגול'
    ],
    '🟡': [
        'עיגול צהוב',
        ':yellow_circle:',
        'Large Yellow Circle',
        ':yellow:',
        'מעגל',
        'עיגול',
        'צהוב'
    ],
    '🟢': [
        'עיגול ירוק',
        ':green_circle:',
        'Large Green Circle',
        ':green:',
        'ירוק',
        'מעגל',
        'עיגול'
    ],
    '🔵': [
        'עיגול כחול',
        ':blue_circle:',
        'Large Blue Circle',
        ':blue:',
        'כחול',
        'עיגול',
        'צורה'
    ],
    '🟣': [
        'עיגול סגול',
        ':purple_circle:',
        'Large Purple Circle',
        ':purple:',
        'מעגל',
        'סגול',
        'עיגול'
    ],
    '🟤': [
        'עיגול חום',
        ':brown_circle:',
        'Large Brown Circle',
        ':brown:',
        'חום',
        'מעגל',
        'עיגול'
    ],
    '⚫': [
        'עיגול שחור',
        ':black_circle:',
        'Medium Black Circle',
        ':black:',
        'חור שחור',
        'עיגול',
        'צורה',
        'שחור'
    ],
    '⚪': [
        'עיגול לבן',
        ':white_circle:',
        'Medium White Circle',
        ':white:',
        'לבן',
        'עיגול',
        'צורה'
    ],
    '🟥': [
        'ריבוע אדום',
        ':red_square:',
        'Large Red Square',
        ':red:',
        'אדום',
        'מרובע',
        'ריבוע'
    ],
    '🟧': [
        'ריבוע כתום',
        ':orange_square:',
        'Large Orange Square',
        ':orange:',
        'כתום',
        'מרובע',
        'ריבוע'
    ],
    '🟨': [
        'ריבוע צהוב',
        ':yellow_square:',
        'Large Yellow Square',
        ':yellow:',
        'מרובע',
        'צהוב',
        'ריבוע'
    ],
    '🟩': [
        'ריבוע ירוק',
        ':green_square:',
        'Large Green Square',
        ':green:',
        'ירוק',
        'מרובע',
        'ריבוע'
    ],
    '🟦': [
        'ריבוע כחול',
        ':blue_square:',
        'Large Blue Square',
        ':blue:',
        'כחול',
        'מרובע',
        'ריבוע'
    ],
    '🟪': [
        'ריבוע סגול',
        ':purple_square:',
        'Large Purple Square',
        ':purple:',
        'מרובע',
        'סגול',
        'ריבוע'
    ],
    '🟫': [
        'ריבוע חום',
        ':brown_square:',
        'Large Brown Square',
        ':brown:',
        'חום',
        'מרובע',
        'ריבוע'
    ],
    '⬛': [
        'ריבוע גדול שחור',
        ':black_large_square:',
        ':black:',
        'צורה',
        'ריבוע',
        'שחור'
    ],
    '⬜': [
        'ריבוע גדול לבן',
        ':white_large_square:',
        ':white:',
        'לבן',
        'צורה',
        'ריבוע'
    ],
    '◼️': [
        'ריבוע שחור בינוני',
        ':black_medium_square:',
        ':black:',
        'צורה',
        'ריבוע',
        'שחור'
    ],
    '◻️': [
        'ריבוע לבן בינוני',
        ':white_medium_square:',
        ':white:',
        'לבן',
        'צורה',
        'ריבוע'
    ],
    '◾': [
        'ריבוע בינוני-קטן שחור',
        ':black_medium_small_square:',
        ':black:',
        'צורה',
        'ריבוע',
        'שחור'
    ],
    '◽': [
        'ריבוע בינוני-קטן לבן',
        ':white_medium_small_square:',
        ':white:',
        'לבן',
        'צורה',
        'ריבוע',
        'ריבוע אפור'
    ],
    '▪️': [
        'ריבוע שחור קטן',
        ':black_small_square:',
        ':black:',
        'צורה',
        'ריבוע',
        'שחור'
    ],
    '▫️': [
        'ריבוע לבן קטן',
        ':white_small_square:',
        ':white:',
        'לבן',
        'צורה',
        'ריבוע'
    ],
    '💠': [
        'מעוין כחול עם נקודה',
        ':diamond_shape_with_dot:',
        'Cuteness',
        'Diamond Flower',
        'Kawaii',
        'גאומטריה',
        'יהלום',
        'כחול',
        'מעויין',
        'מעוין',
        'צורה'
    ],
    '🔶': [
        'מעוין כתום גדול',
        ':large_orange_diamond:',
        ':orange:',
        'כתום',
        'מעויין',
        'מעוין',
        'צורה'
    ],
    '🔷': [
        'מעוין כחול גדול',
        ':large_blue_diamond:',
        ':blue:',
        'כחול',
        'מעוין',
        'צורה'
    ],
    '🔸': [
        'מעוין כתום קטן',
        ':small_orange_diamond:',
        ':orange:',
        'כתום',
        'מעויין',
        'מעוין',
        'צורה'
    ],
    '🔹': [
        'מעוין כחול קטן',
        ':small_blue_diamond:',
        ':blue:',
        'כחול',
        'מעויין',
        'מעוין',
        'צורה'
    ],
    '🔺': [
        'משולש אדום כלפי מעלה',
        ':red_triangle_pointed_up:',
        'Up-Pointing Red Triangle',
        ':red:',
        'אדום',
        'למעלה',
        'משולש',
        'צורה'
    ],
    '🔻': [
        'משולש אדום כלפי מטה',
        ':red_triangle_pointed_down:',
        'Down-Pointing Red Triangle',
        ':red:',
        'אדום',
        'למטה',
        'משולש',
        'צורה'
    ],
    '🔳': [
        'לחצן ריבוע לבן',
        ':white_square_button:',
        ':white:',
        ':black:',
        'לחצן',
        'מסגרת',
        'צורה',
        'ריבוע',
        'ריבוע לבן'
    ],
    '🔲': [
        'לחצן ריבוע שחור',
        ':black_square_button:',
        ':white:',
        ':black:',
        'לחצן',
        'מסגרת',
        'צורה',
        'ריבוע',
        'ריבוע שחור'
    ],
    '©️': [
        'זכויות יוצרים',
        ':copyright:',
        ':c:',
        'Copyright Sign'
    ],
    '®️': [
        'סימן רשום',
        ':registered:',
        ':r:',
        'Registered Sign'
    ],
    '™️': [
        'סימן מסחרי',
        ':trade_mark:',
        ':tm:',
        'Trademark',
        'Trade Mark Sign',
        'tm',
        'זכויות',
        'סימן'
    ],
    '🛅': [
        'שלט אחסון כבודה',
        ':left_luggage:',
        'Bag With Key',
        'Locked Suitcase',
        ':blue:',
        'אחסון',
        'כבודה',
        'מזוודות',
        'תיקים'
    ],
    '🛄': [
        'שלט איסוף כבודה',
        ':baggage_claim:',
        ':blue:',
        'איסוף',
        'כבודה',
        'מזוודות',
        'מטוס',
        'מטען',
        'נסיעה'
    ],
    '🛃': [
        'שלט עמדת מכס',
        ':customs:',
        ':blue:',
        'בדיקה',
        'ביקורת גבולות',
        'בית המכס',
        'דלפק מכס',
        'מכס'
    ],
    '🛂': [
        'שלט עמדת דרכונים',
        ':passport_control:',
        'Border Control',
        ':blue:',
        'ביקורת גבולות',
        'דלפק דרכונים',
        'דרכון',
        'דרכונים'
    ],
    '🛜': [
        'אלחוטי',
        ':wireless:',
        ':wifi:',
        ':wi_fi:',
        'Wifi',
        'wi-fi',
        'wireless connection',
        ':blue:',
        'אינטרנט',
        'וויפי',
        'חיבור',
        'מודם',
        'מחשב',
        'נתב',
        'פס רחב',
        'ראוטר',
        'רשת'
    ],
    '🚰': [
        'שלט מי שתייה',
        ':potable_water_symbol:',
        'Thirst',
        'Thirsty',
        'Water Tap',
        'Water Faucet',
        'ברז',
        'מים',
        'שתייה'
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
        'מכתב אהבה',
        ':love_letter:',
        'Heart Envelope',
        'Love Note',
        'אהבה',
        'דואר',
        'לב',
        'מכתב',
        'מכתב חתום בלב',
        'רומנטיקה'
    ],
    '🚮': [
        'שלט פסולת לפח',
        ':put_litter_in_bing_sign:',
        'Litter in Bin Sign',
        'Put Litter In Trash',
        'Person With Trash',
        'זבל',
        'פח',
        'פסולת'
    ],
    '♿': [
        'שלט לנכים בלבד',
        ':wheelchair_symbol:',
        'Accessible Bathroom',
        'גישה',
        'לנכים בלבד',
        'נגיש',
        'נכה',
        'נכים'
    ],
    '🚹': [
        'שלט שירותי גברים',
        ':mens_symbol:',
        'Mens Symbol',
        'Mens Toilet',
        'Male Restroom',
        'Male WC',
        ':blue:',
        'WC',
        'גברים',
        'ציבוריים',
        'שירותי גברים',
        'שירותים'
    ],
    '🚺': [
        'שלט שירותי נשים',
        ':womens_symbol:',
        'Womens Symbol',
        'Womens Toilet',
        'Female Restroom',
        'Famale WC',
        ':purple:',
        ':pink:',
        'בית שימוש',
        'נוחיות',
        'נשים',
        'ציבוריים',
        'שירותי נשים',
        'שירותים'
    ],
    '🚻': [
        'שלט שירותים',
        ':restroom:',
        'Bathroom Sign',
        'Toilet Sign',
        'WC Sign',
        ':blue:',
        'WC',
        'נוחיות',
        'ציבוריים',
        'שירותים'
    ],
    '🚼': [
        'סמל של תינוק',
        ':baby_symbol:',
        'Baby Change Station',
        'Baby Change Symbol',
        'Nursery',
        ':orange:',
        'החתלה',
        'להחליף חיתול',
        'תינוק'
    ],
    '🚾': [
        'שלט WC',
        ':wc:',
        'WC',
        'Toilet WC',
        ':blue:',
        'בית שימוש',
        'נוחיות',
        'ציבוריים',
        'שירותים'
    ],
    '⚠️': [
        'שלט אזהרה',
        ':warning_sign:',
        'Alert Symbol',
        ':yellow:',
        'אזהרה',
        'זהירות',
        'סכנה'
    ],
    '🚸': [
        'ילדים חוצים',
        ':children_crossing:',
        'Kids Crossing',
        'School Crossing',
        ':yellow:',
        'הולכי רגל',
        'זהירות בדרכים',
        'חוצים',
        'ילדים',
        'כביש',
        'מעבר חצייה'
    ],
    '🔅': [
        'לחצן עמעום תאורה',
        ':low_brightness_symbol:',
        'Dim Button',
        'Decrease Brightness',
        'בהירות',
        'עמעום תאורה'
    ],
    '🔆': [
        'כפתור הגברת עוצמת תאורה',
        ':high_brightness_symbol:',
        'Increase Brightness',
        'Bright Button',
        'בהירות',
        'עצמת תאורה'
    ],
    '📳': [
        'מצב רטט',
        ':vibration_mode:',
        'Phone Heart',
        'Silent Mode',
        ':orange:',
        'מושתק',
        'נייד',
        'סלולרי',
        'רטט'
    ],
    '📴': [
        'נייד כבוי',
        ':mobile_phone_off:',
        ':orange:',
        'כבוי',
        'לכבות',
        'לכבות טלפונים',
        'נייד',
        'סלולרי'
    ],
    '〰️': [
        'קו גלי',
        'Wavy Dash',
        ':wave:',
        'גלי',
        'סימני פיסוק',
        'קו מפריד'
    ],
    '💱': [
        'המרת מטבעות',
        ':currency_exchange:',
        'בנק',
        'המרה',
        'כסף',
        'מטבעות'
    ],
    '💲': [
        'סימן דולר',
        ':dollar_symbol:',
        'Dollar',
        'Dollar Sign',
        'דולר',
        'כסף',
        'לשלם',
        'מטבע'
    ],
    '♻️': [
        'סמל מיחזור',
        ':recycling_symbol:',
        'Recycling Symbol',
        'Recycle Logo',
        ':green:',
        'אקולוגיה',
        'מחזור',
        'מיחזור',
        'סביבה'
    ],
    '🔱': [
        'סמל קילשון',
        ':trident_emblem:',
        'Pitchfork',
        'Trident',
        'סמל',
        'ספינה',
        'עוגן',
        'קילשון',
        'קלשון',
        'שיבה',
        'שיווה'
    ],
    '📛': [
        'תג שם',
        ':name_badge:',
        'Tofu On Fire',
        'Name Tag',
        'Fire Tag',
        'שם',
        'תג'
    ],
    '🔰': [
        'סמל יפני לרמת מתחילים',
        ':japanese_symbol_beginner:',
        'Shoshinsha Mark',
        'Yellow Green Shield',
        ':green:',
        ':yellow:',
        'יפני',
        'מתחיל',
        'עלה',
        'שברון'
    ],
    '➰': [
        'לולאה',
        ':curly_loop:',
        'Curling Loop',
        'Loop',
        'תלתל'
    ],
    '➿': [
        'לולאה כפולה',
        ':double_curly_loop:',
        'Double Curling Loop',
        'Voicemail',
        'כפולה',
        'לולאה',
        'תלתל'
    ],
    '〽️': [
        'סמל יפני מתחום המוזיקה',
        ':part_alternation_mark:',
        'M',
        'McDonalds',
        'מוזיקה',
        'סימון',
        'תחילת שיר'
    ],
    '✳️': [
        'כוכבית עם שמונה פינות',
        ':eight_spoked_asterisk:',
        ':green:',
        'אסטריסק',
        'כוכבית',
        'לחצן כוכבית'
    ],
    '✴️': [
        'כוכב עם שמונה פינות',
        ':eight_pointed_star:',
        'Orange Star',
        'Eight Pointed Star',
        ':orange:',
        'כוכב'
    ],
    '❇️': [
        'נוצץ',
        ':sparkle:',
        ':green:',
        'כוכב',
        'כוכבית',
        'נצנוץ'
    ],
    'Ⓜ️': [
        'M בעיגול',
        'Circled Latin Capital Letter M',
        ':circled_m:',
        'Metro',
        ':blue:',
        'האות אם',
        'עיגול'
    ],
    '🈁': [
        'לחצן ״כאן״ ביפנית',
        'Squared Katakana Koko',
        ':japanese_here:',
        'Here',
        'Destination',
        ':blue:',
        '״כאן״',
        'יפנית',
        'קטאקאנה'
    ],
    '🈂️': [
        'לחצן ״דמי שירות״ ביפנית',
        'Squared Katakana Sa',
        ':japanese_service:',
        ':blue:',
        '״דמי שירות״',
        'חיוב',
        'יפנית',
        'קטאקאנה'
    ],
    '🈷️': [
        'לחצן ״כמות חודשית״ ביפנית',
        'Squared CJK Unified Ideograph-6708',
        ':japanese_monthly_amouny:',
        'Radical 74',
        '月',
        ':orange:',
        '״כמות חודשית״',
        'יפנית',
        'לוגו'
    ],
    '🈶': [
        'לחצן ״לא בחינם״ ביפנית',
        'Squared CJK Unified Ideograph-6709',
        ':japanese_own:',
        'Own',
        '有',
        ':orange:',
        '״לא בחינם״',
        'יפנית',
        'לוגו'
    ],
    '🈯': [
        'לחצן ״מקום שמור״ ביפנית',
        'Squared CJK Unified Ideograph-6307',
        ':japanese_reserved:',
        'Finger Point',
        '指',
        ':green:',
        '״מקום שמור״',
        'יפנית',
        'לוגו'
    ],
    '🉐': [
        'לחצן ״דיל״ ביפנית',
        'Circled Ideograph Advantage',
        ':japanese_acquire:',
        'Acquire',
        '得',
        ':red:',
        '״דיל״',
        'יפנית',
        'לוגו'
    ],
    '🈹': [
        'לחצן ״הנחה״ ביפנית',
        'Squared CJK Unified Ideograph-5272',
        ':japanese_discount:',
        'Bargain Sale',
        '割',
        ':red:',
        '״הנחה״',
        'יפנית',
        'לוגו',
        'מבצע'
    ],
    '🈚': [
        'לחצן ״חינם״ ביפנית',
        'Squared CJK Unified Ideograph-7121',
        ':japanese_lacking:',
        'Lacking',
        '無',
        ':orange:',
        'יפנית',
        'לוגו'
    ],
    '🈲': [
        'לחצן ״אסור״ ביפנית',
        'Squared CJK Unified Ideograph-7981',
        ':japanese_prohibited:',
        'Forbid',
        '禁',
        ':red:',
        'אסור',
        'יפנית',
        'לוגו'
    ],
    '🉑': [
        'לחצן ״מותר״ ביפנית',
        'Circled Ideograph Accept',
        ':japanese_accept:',
        'Accept',
        ':orange:',
        'יפנית',
        'לוגו',
        'מותר'
    ],
    '🈸': [
        'לחצן ״הגשת בקשה״ ביפנית',
        'Squared CJK Unified Ideograph-7533',
        ':japanese_application_form:',
        'Application Form',
        'Monkey',
        'Request',
        '申',
        ':orange:',
        'יפנית',
        'לוגו',
        'לחצן ״הגשת בקשה״ ביפנית“'
    ],
    '🈴': [
        'לחצן ״ציון עובר״ ביפנית',
        'Squared CJK Unified Ideograph-5408',
        ':japanese_agreement:',
        'Agreement',
        '合',
        ':red:',
        'יפנית',
        'לוגו',
        'לחצן ״ציון עובר״ ביפנית“'
    ],
    '🈳': [
        'לחצן ״יש מקום״ ביפנית',
        'Squared CJK Unified Ideograph-7a7a',
        ':japanese_available:',
        'Empty and Available',
        '空',
        ':blue:',
        'יפנית',
        'לוגו',
        'לחצן ״יש מקום פנוי״ ביפנית“'
    ],
    '㊗️': [
        'לחצן ״בשעה טובה״ ביפנית',
        'Circled Ideograph Congratulation',
        ':japanese_congratulations:',
        ':red:',
        'יפנית',
        'לוגו'
    ],
    '㊙️': [
        'לחצן ״סוד״ ביפנית',
        ':japanese_secret:',
        'Japanese Sign Meaning Secret',
        'Secret',
        ':red:',
        '״סוד״',
        'יפנית',
        'לוגו'
    ],
    '🈺': [
        'לחצן ״פתוח״ ביפנית',
        'Squared CJK Unified Ideograph-55b6',
        ':japanese_open_for_business:',
        'Work',
        '営',
        ':orange:',
        'יפנית',
        'לוגו'
    ],
    '🈵': [
        'לחצן ״אין מקום״ ביפנית',
        'Squared CJK Unified Ideograph-6e80',
        ':japanese_full:',
        'Full',
        '満',
        ':red:',
        'יפנית',
        'לוגו'
    ],
    '🔘': [
        'לחצן רדיו',
        ':radio_button:',
        'לחצן',
        'עיגול',
        'צורה',
        'רדיו'
    ],
    '🛑': [
        'תמרור עצור',
        ':stop_sign:',
        'Octagonal Sign',
        ':red:',
        'מתומן אדום',
        'עצור',
        'תמרור'
    ],
    '⚕️': [
        'סמל הרפואה',
        ':medical_symbol:',
        'Aesculapius',
        'Asklepios',
        'Rod of Asclepius',
        'Staff of Aesculapius',
        'אל הרפואה במיתולוגיה היוונית והרומית',
        'אסקלפיוס',
        'רפואה'
    ],
    '🛗': [
        'מעלית',
        ':elevator:',
        ':lift:',
        'Lift',
        'בניין גבוה',
        'לעלות',
        'נגישות'
    ],
    '⚧️': [
        'סמל לטרנסג׳נדר',
        ':transgender_sign:',
        'טרנסג׳נדר'
    ],
    '♂️': [
        'סמל גבר',
        ':male_sign:',
        'Man Symbol',
        'Mars Symbol',
        'איש',
        'גבר',
        'גברים'
    ],
    '♀️': [
        'סמל אישה',
        ':female_sign:',
        'Woman Symbol',
        'Venus Symbol',
        'אישה',
        'נשים'
    ]
};
/*food and drinks*/
emojis_language[lang][6] = {
    '🍇': [
        'ענבים',
        ':grapes:',
        'Grape',
        ':purple:',
        'פרי',
        'קיץ'
    ],
    '🍈': [
        'מלון',
        ':melon:',
        'Cantaloupe',
        'Honeydew',
        'Muskmelon',
        'פרי',
        'קיץ'
    ],
    '🍉': [
        'אבטיח',
        ':watermelon:',
        ':red:',
        'פרי',
        'קיץ'
    ],
    '🍊': [
        'קלמנטינה',
        ':tangerine:',
        'Mandarin',
        ':orange:',
        'חורף',
        'פרי',
        'פרי הדר',
        'תפוז'
    ],
    '🍋': [
        'לימון',
        ':lemon:',
        'Lemonade',
        ':yellow:',
        'פרי',
        'פרי הדר'
    ],
    '🍌': [
        'בננה',
        ':banana:',
        'Plantain',
        ':yellow:',
        'פרי'
    ],
    '🍍': [
        'אננס',
        ':pineapple:',
        'טרופי',
        'פרי'
    ],
    '🥭': [
        'מנגו',
        ':mango:',
        'טרופי',
        'פרי'
    ],
    '🍎': [
        'תפוח אדום',
        ':red_apple:',
        ':apple:',
        'Red Delicious Apple',
        ':red:',
        'אדום',
        'אוכל',
        'מזון',
        'פרי',
        'תפוח'
    ],
    '🍏': [
        'תפוח ירוק',
        ':green_apple:',
        ':apple:',
        'Golden Delicious Apple',
        'Granny Smith Apple',
        ':green:',
        'ירוק',
        'פרי',
        'תפוח'
    ],
    '🍐': [
        'אגס',
        ':pear:',
        'פרי'
    ],
    '🍑': [
        'אפרסק',
        ':peach:',
        'Bottom',
        'Butt',
        ':orange:',
        ':pink:',
        'פרי'
    ],
    '🍒': [
        'דובדבנים',
        ':cherry:',
        'Cherry',
        'Wild Cherry',
        ':red:',
        'דובדבן',
        'פרי'
    ],
    '🍓': [
        'תות שדה',
        ':strawberry:',
        ':red:',
        'פרי',
        'תות'
    ],
    '🥝': [
        'קיווי',
        ':kiwi:',
        'Chinese Gooseberry',
        'Kiwi',
        'Kiwifruit',
        ':green:',
        'אוכל',
        'פרי'
    ],
    '🍅': [
        'עגבנייה',
        ':tomato:',
        ':red:',
        'ירק',
        'עגבניה',
        'פרי'
    ],
    '🥥': [
        'קוקוס',
        ':coconut:',
        'Cocoanut',
        'דקל',
        'פינה קולדה'
    ],
    '🥑': [
        'אבוקדו',
        ':avocado:',
        ':green:',
        'אוכל',
        'מאכל',
        'פרי'
    ],
    '🍆': [
        'חציל',
        ':eggplant:',
        ':aubergine:',
        'Aubergine',
        'Phallic',
        'Purple Vegetable',
        ':purple:',
        'ירק'
    ],
    '🥔': [
        'תפוח אדמה',
        ':potato:',
        'Baked Potato',
        'Idaho Potato',
        'אוכל',
        'ארוחה',
        'מזון',
        'תוספת',
        'תפו״א',
        'תפוד'
    ],
    '🥕': [
        'גזר',
        ':carrot:',
        ':orange:',
        'ירק',
        'סלט'
    ],
    '🌽': [
        'קלח תירס',
        ':ear_of_corn:',
        'Corn',
        'Corn On The Cob',
        'Maize',
        'Ear of Maize',
        'ירק',
        'תירס'
    ],
    '🌶️': [
        'פלפל חריף',
        ':hot_pepper:',
        'Chili Pepper',
        'Spicy',
        ':red:',
        'חריף',
        'ירק',
        'סחוג',
        'פלפל',
        'צ׳ילי'
    ],
    '🥒': [
        'מלפפון',
        ':cucumber:',
        'Gherkin',
        'Pickle',
        ':green:',
        'ירק',
        'סלט'
    ],
    '🥬': [
        'עלים ירוקים',
        ':leafy_green:',
        'Bok Choy',
        'Chinese Cabbage',
        'Cos Lettuce',
        'Romaine Lettuce',
        'Leafy Greens',
        ':green:',
        'באק צ׳וי',
        'באק-צ׳וי',
        'חסה',
        'ירוקים',
        'כרוב',
        'מנגולד',
        'קייל'
    ],
    '🥦': [
        'ברוקולי',
        ':broccoli:',
        ':green:',
        'ירק'
    ],
    '🍋‍🟩': [
        'ליים',
        ':lime:',
        ':green:',
        'חמוץ',
        'טקילה',
        'טרופי',
        'מוחיטו',
        'מיץ',
        'מרגריטה',
        'פרי',
        'פרי הדר',
        'קוקטייל'
    ],
    '🫜': [
        'ירק שורש',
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
        'גינה',
        'ירק',
        'סלק',
        'שורש'
    ],
    '🍄': [
        'פטריה',
        ':mushroom:',
        'Shroom',
        'Toadstool',
        'ירק'
    ],
    '🍄‍🟫': [
        'פטרייה חומה',
        ':brown_mushroom:',
        'Mushroom',
        'Shroom',
        'Toadstool',
        ':brown:',
        'אוכל',
        'טבע',
        'טבעונות',
        'ירקות',
        'פורטובלו',
        'פטריה',
        'פטריות',
        'שיטקי',
        'תוספת לפיצה'
    ],
    '🥜': [
        'בוטנים',
        ':peanuts:',
        'Nuts',
        ':brown:',
        'בוטן',
        'נשנוש',
        'פיצוחים'
    ],
    '🌰': [
        'ערמון',
        ':chestnut:',
        'Acorn',
        'Nut',
        ':brown:',
        'ערמונים'
    ],
    '🍞': [
        'לחם',
        ':bread:',
        'Loaf Of Bread',
        ':brown:',
        'אוכל',
        'כיכר',
        'מזון'
    ],
    '🥐': [
        'קרואסון',
        ':croissant:',
        ':brown:',
        'מאפה',
        'צרפתי',
        'קוראסון',
        'קורסון'
    ],
    '🥖': [
        'באגט',
        ':baguette_bread:',
        'French Bread',
        'Baguette',
        ':brown:',
        'בגט',
        'לחם',
        'צרפתי'
    ],
    '🥨': [
        'בייגלה',
        ':pretzel:',
        ':brown:',
        'פרצל',
        'צורת 8'
    ],
    '🥯': [
        'בייגל',
        ':bagel:',
        ':brown:',
        'ארוחת בוקר',
        'לחם',
        'מאפה'
    ],
    '🥞': [
        'פנקייקס',
        ':pancakes:',
        'Crêpes',
        'Hotcakes',
        ':yellow:',
        'חביתיות',
        'חביתית',
        'חם',
        'פנקייק',
        'קרפ'
    ],
    '🧀': [
        'חריץ גבינה',
        ':cheese_wedge:',
        'Cheese',
        ':yellow:',
        'גבינה'
    ],
    '🍖': [
        'בשר על עצם',
        ':meat_on_bone:',
        'BBQ',
        'Barbecue',
        'Manga Meat',
        ':red:',
        'בשר',
        'עצם'
    ],
    '🍗': [
        'שוק',
        ':poultry_leg:',
        'Drumstick',
        'Turkey Leg',
        ':red:',
        'כרעיים',
        'עוף',
        'פולקע'
    ],
    '🥩': [
        'נתח בשר',
        ':cut_of_meat:',
        'Meat',
        'Steak',
        ':red:',
        'אומצה',
        'בשר אדום',
        'סטייק',
        'צלע כבש'
    ],
    '🥓': [
        'בייקון',
        ':bacon:',
        'Rashers',
        ':red:',
        'חזיר',
        'טרף',
        'לא כשר',
        'קותלי חזיר'
    ],
    '🍔': [
        'המבורגר',
        ':hamburger:',
        'Burger',
        'Cheeseburger',
        'בשר',
        'לחמניה'
    ],
    '🍟': [
        'צ׳יפס',
        ':french_fries:',
        'Chips',
        'Fries',
        'McDonalds Fries',
        ':yellow:',
        'טוגנים',
        'ציפס'
    ],
    '🍕': [
        'פיצה',
        ':pizza:',
        'Pepperoni Pizza',
        'Slice of Pizza',
        ':red:',
        'משולש'
    ],
    '🌭': [
        'נקניקייה בלחמניה',
        ':hot_dog:',
        'Hotdog',
        'Sausage',
        ':red:',
        'לחמניה',
        'נקניקיה',
        'נקניקייה'
    ],
    '🥪': [
        'סנדביץ׳',
        ':sandwich:',
        'כריך'
    ],
    '🌮': [
        'טאקו',
        ':taco:',
        'מקסיקני'
    ],
    '🌯': [
        'בוריטו',
        ':burrito:',
        'Wrap',
        'לאפה',
        'מקסיקני',
        'שווארמה'
    ],
    '🥙': [
        'פיתה עם פלאפל',
        ':stuffed_flatbread:',
        'Doner Kebab',
        'Gyro',
        'Shawarma',
        'Pita Sandwich',
        'אוכל רחוב',
        'לאפה',
        'פיתה',
        'פלאפל',
        'שווארמה'
    ],
    '🍳': [
        'בישול',
        ':cooking:',
        'Breakfast',
        'Fried Egg',
        'Frying Pan',
        'אוכל',
        'ארוחת בוקר',
        'ביצת עין',
        'חביתה',
        'טיגון',
        'מזון'
    ],
    '🥘': [
        'תבשיל קדרה',
        ':shallow_pan_of_food:',
        'Paella',
        'Pan of Food',
        'קאסרול',
        'קדרה',
        'תבשיל'
    ],
    '🍲': [
        'סיר אוכל',
        ':pot_of_food:',
        'Bowl Of Food',
        'Soup',
        'Stew',
        'אדים',
        'אוכל',
        'מרק',
        'נזיד',
        'סיר'
    ],
    '🥣': [
        'קערה עם כף',
        ':bowl_with_spoon:',
        'Cereal Bowl',
        'ארוחת בוקר',
        'דגני בוקר',
        'דייסה'
    ],
    '🥗': [
        'סלט ירקות',
        ':green_salad:',
        'Salad',
        ':green:',
        'סלט',
        'סלט בריאות',
        'סלט ירוק'
    ],
    '🍿': [
        'פופקורן',
        ':popcorn:',
        'Popping Corn',
        'סרט',
        'קולנוע'
    ],
    '🧂': [
        'מלח',
        ':salt:',
        'Salt Shaker',
        ':white:',
        'תבלין',
        'תבלינים'
    ],
    '🥫': [
        'שימורים',
        ':canned_food:',
        'Can of Food',
        'Tin Can',
        'Tinned Food',
        'פחית שימורים',
        'קופסת שימורים'
    ],
    '🍱': [
        'חמגשית עם אוכל',
        ':bento_box:',
        'Lunch Box',
        'אוכל',
        'בנטו',
        'חמגשית',
        'סושי',
        'קופסה'
    ],
    '🍘': [
        'פריכית אורז',
        ':rice_cracker:',
        'Cracker',
        'אורז',
        'פריכיות'
    ],
    '🍙': [
        'כדור אורז',
        ':rice_ball:',
        'Onigiri',
        'אורז',
        'יפני',
        'כדור'
    ],
    '🍚': [
        'אורז מבושל',
        ':cooked_rice:',
        'Boiled Rice',
        'Rice',
        'Bowl Of Rice',
        'Steamed Rice',
        'אוכל',
        'אורז',
        'מבושל',
        'מזון',
        'קערת אורז'
    ],
    '🍛': [
        'אורז קארי',
        ':curry_rice:',
        'Curry',
        'Indian Food',
        'Curry and Rice',
        'אורז',
        'קארי'
    ],
    '🍜': [
        'קערה מהבילה',
        ':steaming_bowl:',
        'Noodles',
        'Noodles With Chopsticks',
        'Ramen',
        'אוכל',
        'אטריות',
        'מוקפץ',
        'נודלס',
        'סיני',
        'ראמן',
        'תאילנדי'
    ],
    '🍝': [
        'ספגטי',
        ':spaghetti:',
        'Pasta',
        'מקרוני',
        'פסטה'
    ],
    '🍠': [
        'בטטה צלויה',
        ':roasted_sweet_potato:',
        'Sweet Potato',
        'Yam',
        'בטטה',
        'צלויה',
        'תפו״א',
        'תפוח אדמה'
    ],
    '🍢': [
        'שיפוד',
        ':oden:',
        'Kebab',
        'Skewer',
        'אוכל',
        'מנגל',
        'על האש',
        'קבב'
    ],
    '🍣': [
        'סושי',
        ':sushi:',
        'Sashimi',
        'Seafood',
        ':pink:',
        'אוכל',
        'יפני'
    ],
    '🍤': [
        'שרימפ מטוגן',
        ':fried_shrimp:',
        'Fried Prawn',
        'Shrimp Tempura',
        'טמפורה',
        'מטוגן',
        'פירות ים',
        'שרימפס'
    ],
    '🍥': [
        'עוגיית אורז עם עיטור',
        ':fish_cake_with_swirl:',
        'Fishcake',
        'Pink Swirl',
        'מאפה',
        'עוגייה',
        'עיטור',
        'קישוט'
    ],
    '🥮': [
        'עוגת ירח סינית',
        ':moon_cake:',
        'Mooncake',
        'חג סיני',
        'סין',
        'פסטיבל אמצע הסתיו'
    ],
    '🍡': [
        'שיפוד כופתאות',
        ':dango:',
        'Dessert Stick',
        'Pink White Green Balls',
        'יפני',
        'מתוק',
        'קינוח',
        'שיפוד'
    ],
    '🥟': [
        'דים-סאם',
        ':dumpling:',
        'Empanada',
        'Pierogi',
        'גיוזה',
        'דים סאם',
        'כופתאות',
        'מומו',
        'פירוגי'
    ],
    '🥠': [
        'עוגיית מזל',
        ':fortune_cookie:',
        'מזל',
        'עוגיה',
        'עוגייה סינית'
    ],
    '🥡': [
        'קופסת משלוח',
        ':takeout_box:',
        'Chinese Food Box',
        'Oyster Pail',
        'טייק-אוויי',
        'משלוח',
        'ערימת צדפות'
    ],
    '🍦': [
        'גלידה בגביע',
        ':soft_ice_cream:',
        'Mr Whippy',
        'Soft Serve',
        'גביע',
        'גלידה',
        'גלידה אמריקאית',
        'מתוק'
    ],
    '🍧': [
        'קערית ברד',
        ':shaved_ice:',
        'Snow Cone',
        'ברד',
        'ממותק',
        'קינוח',
        'קרח'
    ],
    '🍨': [
        'גלידה',
        ':ice_cream:',
        'Bowl Of Ice Cream',
        'Dessert',
        'מתוק',
        'קינוח',
        'קיץ',
        'קר'
    ],
    '🍩': [
        'סופגניה',
        ':doughnut:',
        'Donut',
        'דונט',
        'מאפה',
        'מתוק'
    ],
    '🍪': [
        'עוגיה',
        ':cookie:',
        'Biscuit',
        'Chocolate Chip Cookie',
        ':brown:',
        'מאפה',
        'מתוק',
        'שבבי שוקולד',
        'שוקולד צ׳יפס'
    ],
    '🎂': [
        'עוגת יום הולדת',
        ':birthday_cake:',
        'Birthday',
        'Cake',
        'Cake With Candles',
        'חגיגה',
        'יום הולדת',
        'מאפה',
        'מזל טוב',
        'מסיבה',
        'עוגה'
    ],
    '🍰': [
        'פרוסת עוגה',
        ':shortcake:',
        'Cake',
        'Piece Of Cake',
        'Strawberry Shortcake',
        'מאפה',
        'מתוק',
        'עוגה',
        'פרוסה',
        'קינוח'
    ],
    '🧁': [
        'קפקייק',
        ':cupcake:',
        'Fairy Cake',
        'מאפה',
        'מאפין',
        'מתוק',
        'עוגה',
        'עוגה אישית'
    ],
    '🥧': [
        'פשטידה',
        ':pie:',
        'מאפה',
        'פאי'
    ],
    '🍫': [
        'חפיסת שוקולד',
        ':chocolate_bar:',
        'Candy Bar',
        'Chocolate',
        ':brown:',
        'חטיף',
        'מתוק',
        'שוקולד'
    ],
    '🍬': [
        'סוכריה',
        ':candy:',
        'Lolly',
        'Sweet',
        'ממתק',
        'מתוק',
        'קינוח'
    ],
    '🍭': [
        'סוכריה על מקל',
        ':lollipop:',
        'Sucker',
        'ממתק',
        'מקל',
        'מתוק',
        'סוכריה'
    ],
    '🍮': [
        'פודינג',
        ':custard:',
        'Creme Caramel',
        'Dessert',
        'Flan',
        'Pudding',
        'מתוק',
        'קינוח'
    ],
    '🍯': [
        'צנצנת דבש',
        ':honey_pot:',
        'Honey',
        'Pot',
        ':yellow:',
        'דבש',
        'כד דבש',
        'מתוק'
    ],
    '🍼': [
        'בקבוק של תינוק',
        ':baby_bottle:',
        'Bottle Feeding',
        'בקבוק',
        'חלב',
        'תינוק',
        'תמ״ל'
    ],
    '🥛': [
        'כוס חלב',
        ':glass_of_milk:',
        'Milk',
        ':white:',
        'חלב',
        'כוס'
    ],
    '☕': [
        'משקה חם',
        ':hot_beverage:',
        'Coffee',
        'Espresso',
        'Hot Chocolate',
        'Tea',
        'הפוך',
        'חם',
        'משקה',
        'ספל',
        'קפה',
        'תה'
    ],
    '🍵': [
        'ספל תה בלי ידית',
        ':green_tea:',
        'Green Tea',
        'Matcha',
        'Matcha Green Tea',
        ':green:',
        'חם',
        'משקה',
        'ספל',
        'תה',
        'תה ירוק'
    ],
    '🍶': [
        'סאקה',
        ':sake:',
        'Bottle',
        'Rice Wine',
        'Sake Bottle and Cup',
        'אלכוהול',
        'בר',
        'יפן',
        'משקה'
    ],
    '🍾': [
        'בקבוק שמפניה עם פקק עף',
        ':champagne:',
        'Celebration',
        'Champagne',
        'Sparkling Wine',
        'אלכוהול',
        'בקבוק',
        'בר',
        'הרמת כוסית',
        'מסיבה',
        'משקה',
        'פקק',
        'שמפניה'
    ],
    '🍷': [
        'כוס יין',
        ':wine_glass:',
        'Alcohol',
        'Red Wine',
        'Wine',
        'אלכוהול',
        'בר',
        'הרמת כוסית',
        'יין',
        'יין אדום',
        'כוס',
        'קידוש'
    ],
    '🍸': [
        'כוס קוקטייל',
        ':cocktail_glass:',
        'Cocktail',
        'Martini',
        'אלכוהול',
        'בר',
        'מרטיני',
        'משקה',
        'קוקטייל'
    ],
    '🍹': [
        'קוקטייל טרופי',
        ':tropical_drink:',
        'Fruit Punch',
        'Tiki Drink',
        'אלכוהול',
        'בר',
        'טרופי',
        'מרגריטה',
        'משקה',
        'קוקטייל'
    ],
    '🍺': [
        'כוס בירה',
        ':beer_mug:',
        'Beer',
        'Beer Stein',
        ':yellow:',
        'אלכוהול',
        'בירה',
        'בר',
        'כוס',
        'משקה'
    ],
    '🍻': [
        'השקת כוסות בירה',
        ':clinking_beer_mugs:',
        'Beers',
        'Cheers',
        'אלכוהול',
        'בירה',
        'בר',
        'כוס',
        'לחיים',
        'משקה'
    ],
    '🥂': [
        'השקת כוסות לחיים',
        ':clinking_glasses:',
        'Celebration',
        'Champagne Glasses',
        'Cheers',
        'הרמת כוסית',
        'השקה',
        'חוגגים',
        'יין',
        'כוסות',
        'לחיים',
        'משקה',
        'שמפניה'
    ],
    '🥃': [
        'כוס ויסקי',
        ':tumbler_glass:',
        'Bourbon',
        'Liquor',
        'Rum',
        'Whiskey',
        'Whisky',
        'אלכוהול',
        'ויסקי',
        'כוס',
        'כוסית',
        'משקה חריף'
    ],
    '🥤': [
        'כוס עם קש',
        ':cup_with_straw:',
        'Milkshake',
        'Smoothie',
        'Soda Pop',
        'Soft Drink',
        'כוס חד-פעמית',
        'מיץ',
        'סודה'
    ],
    '🥢': [
        'מקלות אכילה',
        ':chopsticks:',
        'מקלות',
        'סיני',
        'סיניים',
        'צ׳ופסטיק'
    ],
    '🍽️': [
        'סכין ומזלג עם צלחת',
        ':fork_and_knife_with_plate:',
        'Dinner',
        ':white:',
        ':gray:',
        ':grey:',
        'אוכל',
        'ארוחה',
        'מזלג',
        'סכו״ם',
        'סכין',
        'צלחת'
    ],
    '🍴': [
        'סכין ומזלג',
        ':fork_and_knife:',
        'Cutlery',
        'Knife And Fork',
        'Silverware',
        ':gray:',
        ':grey:',
        'אוכל',
        'ארוחה',
        'מזלג',
        'סכו״ם',
        'סכין'
    ],
    '🥄': [
        'כפית',
        ':spoon:',
        ':gray:',
        ':grey:',
        'כלי שולחן',
        'סכו״ם'
    ],
    '🧄': [
        'שום',
        ':garlic:',
        'תבלין'
    ],
    '🧅': [
        'בצל',
        ':onion:',
        'תבלין'
    ],
    '🧇': [
        'וופל',
        ':waffle:',
        'אפיפית',
        'ופל',
        'ופל בלגי'
    ],
    '🧆': [
        'פלאפל',
        ':falafel:',
        'אוכל רחוב',
        'חומוס',
        'כדורים'
    ],
    '🧈': [
        'חמאה',
        ':butter:',
        'מוצרי חלב',
        'מרגרינה'
    ],
    '🦪': [
        'צדפה',
        ':oyster:',
        'אויסטר',
        'חלזונות',
        'פירות ים',
        'צדפות',
        'שבלולים'
    ],
    '🧃': [
        'קופסת מיץ',
        ':beverage_box:',
        'Juice Box',
        'משקאות',
        'קופסת משקה'
    ],
    '🧉': [
        'מאטה',
        ':mate_drink:',
        'Chimarrão',
        'Cimarrón',
        'Yerba Mate',
        'משקאות',
        'קפאין'
    ],
    '🫒': [
        'זית',
        ':olive:',
        ':green:',
        'זיתים',
        'עלה זית',
        'שלום'
    ],
    '🫐': [
        'אוכמניות',
        ':blueberries:',
        ':blue:',
        'כחול',
        'פירות',
        'פירות יער',
        'פרי יער'
    ],
    '🫑': [
        'פלפל אדום',
        ':bell_pepper:',
        ':green:',
        'גמבה',
        'ירק',
        'פלפל',
        'פלפל ירוק'
    ],
    '🫓': [
        'פיתה',
        ':flatbread:',
        'אוכל',
        'ארפה',
        'לאפה',
        'לוואשי',
        'לחם',
        'מאפה',
        'נאן'
    ],
    '🫔': [
        'טמלה',
        ':tamale:',
        'Tamal',
        'אוכל',
        'מקסיקני',
        'ראפ'
    ],
    '🫕': [
        'פונדו',
        ':fondue:',
        'אוכל',
        'גבינות',
        'סיר',
        'שוקולד'
    ],
    '🧋': [
        'באבל טי',
        ':boba:',
        'Boba',
        'אייס קפה',
        'בועות',
        'חלב',
        'טאיוואן',
        'משקה',
        'תה'
    ],
    '🧊': [
        'קוביית קרח',
        ':ice_cube:',
        'קר',
        'קרח'
    ],
    '🫘': [
        'שעועית',
        'Flatulence',
        ':beans:',
        'Coffee beans',
        'Spill the beans',
        'אוכל',
        'קטניות'
    ],
    '🫗': [
        'מוזגים משקה',
        ':puring_liquid:',
        'Pouring Drink',
        'Water',
        'כוס',
        'כוס נופלת',
        'מזיגה',
        'משקה',
        'משקה נשפך',
        'שתייה'
    ]
};
/*flags*/
emojis_language[lang][7] = {
    '🏁': [
        'דגל מירוצים',
        ':chequered_flag:',
        'Checkered Flag',
        'Grid Girl',
        'Racing Flag',
        ':black:',
        ':white:',
        'דגל',
        'התחלה',
        'מירוץ',
        'מירוצים',
        'סיום'
    ],
    '🚩': [
        'דגל משולש אדום',
        ':triangular_flag:',
        'Flag on Pole',
        'Red Flag',
        'Triangular Flag on Post',
        ':red:',
        'אדום',
        'דגל',
        'משולש'
    ],
    '🎌': [
        'דגלים מוצלבים',
        ':crossed_flags:',
        'Two Flags',
        'דגלים',
        'יפן',
        'מוצלבים'
    ],
    '🏴': [
        'דגל שחור',
        ':black_flag:',
        'Waving Black Flag',
        ':black:',
        'דגל',
        'מתנפנף',
        'שחור'
    ],
    '🏳️': [
        'דגל לבן',
        ':white_flag:',
        'Waving White Flag',
        ':white:',
        'דגל',
        'כניעה',
        'לבן',
        'מתנפנף',
        'נכנע'
    ],
    '🏳️‍🌈': [
        'דגל בצבעי הקשת',
        ':rainbow_flag:',
        'Pride Flag',
        'LGBT',
        'LGBTQIA+',
        'Gay',
        'Transgender',
        'Lesbian',
        'Asexual',
        'Queer',
        'ביסקסואלים',
        'גאווה',
        'גייז',
        'דגל',
        'דגל הגאווה',
        'טרנסג׳נדר',
        'טרנסקסואלים',
        'להט״ב',
        'לסביות'
    ],
    '🏳️‍⚧️': [
        'דגל טרנסג׳נדר',
        ':transgender_flag:',
        'Blue, Pink, and White Flag',
        'Trans Flag',
        'Blue',
        'Pink',
        'דגל',
        'טרנסג׳נדר'
    ],
    '🏴‍☠️': [
        'דגל פירטים',
        ':pirate_flag:',
        'Jolly Roger',
        ':black:',
        'Corsair',
        'Privateer',
        'Buccaneer',
        'מטמון',
        'פיראטים',
        'שודדי ים',
        'תיבת אוצר'
    ],
    '🇺🇳': [
        'דגל: האומות המאוחדות',
        ':un:',
        'Flag: United Nations',
        'דגל'
    ],
    '🇪🇺': [
        'דגל: האיחוד האירופי',
        ':eu:',
        'Flag: European Union',
        'EU Flag',
        'דגל'
    ],
    '🇦🇨': [
        'דגל: האי אסנשן',
        ':ac:',
        'דגל'
    ],
    '🇦🇩': [
        'דגל: אנדורה',
        ':ad:',
        'Andorran Flag',
        'דגל'
    ],
    '🇦🇪': [
        'דגל: איחוד האמירויות הערביות',
        ':ae:',
        'Emirati Flag',
        'UAE Flag',
        'דגל'
    ],
    '🇦🇫': [
        'דגל: אפגניסטן',
        ':af:',
        'Afghan Flag',
        'דגל'
    ],
    '🇦🇬': [
        'דגל: אנטיגואה וברבודה',
        ':ag:',
        'דגל'
    ],
    '🇦🇮': [
        'דגל: אנגווילה',
        ':ai:',
        'Anguillan Flag',
        'דגל'
    ],
    '🇦🇱': [
        'דגל: אלבניה',
        ':al:',
        'Albanian Flag',
        'דגל'
    ],
    '🇦🇲': [
        'דגל: ארמניה',
        ':am:',
        'Armenia Flag',
        'דגל'
    ],
    '🇦🇴': [
        'דגל: אנגולה',
        ':ao:',
        'Angolan Flag',
        'דגל'
    ],
    '🇦🇶': [
        'דגל: אנטארקטיקה',
        ':aq:',
        'Antarctic Flag',
        'דגל'
    ],
    '🇦🇷': [
        'דגל: ארגנטינה',
        ':ar:',
        'Argentinian Flag',
        'דגל'
    ],
    '🇦🇸': [
        'דגל: סמואה האמריקנית',
        ':as:',
        'American Samoan Flag',
        'דגל'
    ],
    '🇦🇹': [
        'דגל: אוסטריה',
        ':at:',
        'Austrian Flag',
        'דגל'
    ],
    '🇦🇺': [
        'דגל: אוסטרליה',
        ':au:',
        'Aussie Flag',
        'Australian Flag',
        'דגל'
    ],
    '🇦🇼': [
        'דגל: ארובה',
        ':aw:',
        'Aruban Flag',
        'דגל'
    ],
    '🇦🇽': [
        'דגל: איי אולנד',
        ':ax:',
        'Åland Flag',
        'דגל'
    ],
    '🇦🇿': [
        'דגל: אזרבייג׳ן',
        ':az:',
        'Azerbaijani Flag',
        'דגל'
    ],
    '🇧🇦': [
        'דגל: בוסניה והרצגובינה',
        ':ba:',
        'דגל'
    ],
    '🇧🇧': [
        'דגל: ברבדוס',
        ':bb:',
        'Barbadian Flag',
        'Bajan Flag',
        'דגל'
    ],
    '🇧🇩': [
        'דגל: בנגלדש',
        ':bd:',
        'Bangladeshi Flag',
        'דגל'
    ],
    '🇧🇪': [
        'דגל: בלגיה',
        ':be:',
        'Belgian Flag',
        'דגל'
    ],
    '🇧🇫': [
        'דגל: בורקינה פאסו',
        ':bf:',
        'Burkinabe Flag',
        'דגל'
    ],
    '🇧🇬': [
        'דגל: בולגריה',
        ':bg:',
        'Bulgarian Flag',
        'דגל'
    ],
    '🇧🇭': [
        'דגל: בחריין',
        ':bh:',
        'Bahrani Flag',
        'Bahrainian Flag',
        'דגל'
    ],
    '🇧🇮': [
        'דגל: בורונדי',
        ':bi:',
        'Burundian Flag',
        'דגל'
    ],
    '🇧🇯': [
        'דגל: בנין',
        ':bj:',
        'Beninese Flag',
        'דגל'
    ],
    '🇧🇱': [
        'דגל: סנט ברתולומיאו',
        ':bl:',
        'Flag: St. Barthélemy',
        'דגל'
    ],
    '🇧🇲': [
        'דגל: ברמודה',
        ':bm:',
        'Bermudan Flag',
        'דגל'
    ],
    '🇧🇳': [
        'דגל: ברוניי',
        ':bn:',
        'Bruneian Flag',
        'דגל'
    ],
    '🇧🇴': [
        'דגל: בוליביה',
        ':bo:',
        'Bolivian Flag',
        'דגל'
    ],
    '🇧🇶': [
        'דגל: האיים הקריביים ההולנדיים',
        ':bq:',
        'Bonaire',
        'דגל'
    ],
    '🇧🇷': [
        'דגל: ברזיל',
        ':br:',
        'Brazilian Flag',
        'דגל'
    ],
    '🇧🇸': [
        'דגל: איי בהאמה',
        ':bs:',
        'Bahamian Flag',
        'דגל'
    ],
    '🇧🇹': [
        'דגל: בהוטן',
        ':bt:',
        'Bhutanese Flag',
        'דגל'
    ],
    '🇧🇻': [
        'דגל: האי בובה',
        ':bv:',
        'Flag: Bouvet Island',
        'דגל'
    ],
    '🇧🇼': [
        'דגל: בוטסואנה',
        ':bw:',
        'Batswana Flag',
        'דגל'
    ],
    '🇧🇾': [
        'דגל: בלארוס',
        ':by:',
        'Belarusian Flag',
        'דגל'
    ],
    '🇧🇿': [
        'דגל: בליז',
        ':bz:',
        'Belizean Flag',
        'דגל'
    ],
    '🇨🇦': [
        'דגל: קנדה',
        'Canadian Flag',
        ':ca:',
        'דגל'
    ],
    '🇨🇨': [
        'דגל: איי קוקוס (קילינג)',
        ':cc:',
        'דגל'
    ],
    '🇨🇩': [
        'דגל: קונגו - קינשאסה',
        ':cd:',
        'דגל'
    ],
    '🇨🇫': [
        'דגל: הרפובליקה המרכז-אפריקאית',
        ':cf:',
        'Central African Flag',
        'דגל'
    ],
    '🇨🇬': [
        'דגל: קונגו - ברזאויל',
        ':cg:',
        'דגל'
    ],
    '🇨🇭': [
        'דגל: שווייץ',
        ':ch:',
        'Red Cross',
        'Swiss Flag',
        'דגל'
    ],
    '🇨🇮': [
        'דגל: חוף השנהב',
        ':ci:',
        'Flag: Côte d’Ivoire',
        'דגל'
    ],
    '🇨🇰': [
        'דגל: איי קוק',
        ':ck:',
        'Cook Islander Flag',
        'דגל'
    ],
    '🇨🇱': [
        'דגל: צ׳ילה',
        ':cl:',
        'Chilean Flag',
        'דגל'
    ],
    '🇨🇲': [
        'דגל: קמרון',
        ':cm:',
        'Cameroonian Flag',
        'דגל'
    ],
    '🇨🇳': [
        'דגל: סין',
        ':cn:',
        'Chinese Flag',
        'דגל'
    ],
    '🇨🇴': [
        'דגל: קולומביה',
        ':co:',
        'Colombian Flag',
        'דגל'
    ],
    '🇨🇵': [
        'דגל: האי קליפרטון',
        ':cp:',
        'Flag: Clipperton Island',
        'דגל'
    ],
    '🇨🇷': [
        'דגל: קוסטה ריקה',
        ':cr:',
        'Costa Rican Flag',
        'דגל'
    ],
    '🇨🇺': [
        'דגל: קובה',
        ':cu:',
        'Cuban Flag',
        'דגל'
    ],
    '🇨🇻': [
        'דגל: כף ורדה',
        ':cv:',
        'Cape Verdian Flag',
        'דגל'
    ],
    '🇨🇼': [
        'דגל: קוראסאו',
        ':cw:',
        'Curaçaoan Flag',
        'דגל'
    ],
    '🇨🇽': [
        'דגל: אי חג המולד',
        ':cx:',
        'Christmas Island Flag',
        'דגל'
    ],
    '🇨🇾': [
        'דגל: קפריסין',
        ':cy:',
        'Cypriot Flag',
        'דגל'
    ],
    '🇨🇿': [
        'דגל: צ׳כיה',
        ':cz:',
        'Czech Flag',
        'דגל'
    ],
    '🇩🇪': [
        'דגל: גרמניה',
        ':de:',
        'Deutsch Flag',
        'German Flag',
        'דגל'
    ],
    '🇩🇬': [
        'דגל: דייגו גרסיה',
        ':dg:',
        'Flag: Diego Garcia',
        'דגל'
    ],
    '🇩🇯': [
        'דגל: ג׳יבוטי',
        ':dj:',
        'Djibouti Flag',
        'Djiboutian Flag',
        'דגל'
    ],
    '🇩🇰': [
        'דגל: דנמרק',
        ':dk:',
        'Danish Flag',
        'דגל'
    ],
    '🇩🇲': [
        'דגל: דומיניקה',
        ':dm:',
        'דגל'
    ],
    '🇩🇴': [
        'דגל: הרפובליקה הדומיניקנית',
        ':do:',
        'Dom Rep Flag',
        'Dominican Flag',
        'דגל'
    ],
    '🇩🇿': [
        'דגל: אלג׳יריה',
        ':dz:',
        'Algerian Flag',
        'דגל'
    ],
    '🇪🇦': [
        'דגל: סאוטה ומלייה',
        ':ea:',
        'Flag of Melilla',
        'Flag of Ceuta',
        'Flag: Ceuta & Melilla',
        'דגל'
    ],
    '🇪🇨': [
        'דגל: אקוודור',
        ':ec:',
        'Ecuadorian Flag',
        'דגל'
    ],
    '🇪🇪': [
        'דגל: אסטוניה',
        ':ee:',
        'Estonian Flag',
        'דגל'
    ],
    '🇪🇬': [
        'דגל: מצרים',
        ':eg:',
        'Egyptian Flag',
        'דגל'
    ],
    '🇪🇭': [
        'דגל: סהרה המערבית',
        ':eh:',
        'Western Saharan Flag',
        'דגל'
    ],
    '🇪🇷': [
        'דגל: אריתריאה',
        ':er:',
        'Eritrean Flag',
        'דגל'
    ],
    '🇪🇹': [
        'דגל: אתיופיה',
        ':et:',
        'Ethiopian Flag',
        'דגל'
    ],
    '🇪🇸': [
        'דגל: ספרד',
        ':es:',
        'Spanish Flag',
        'דגל'
    ],
    '🇫🇮': [
        'דגל: פינלנד',
        ':fi:',
        'Finnish Flag',
        'דגל'
    ],
    '🇫🇯': [
        'דגל: פיג׳י',
        ':fj:',
        'Fijian Flag',
        'דגל'
    ],
    '🇫🇰': [
        'דגל: איי פוקלנד',
        ':fk:',
        'Falklander Flag',
        'דגל'
    ],
    '🇫🇲': [
        'דגל: מיקרונזיה',
        ':fm:',
        'Micronesian Flag',
        'דגל'
    ],
    '🇫🇴': [
        'דגל: איי פארו',
        ':fo:',
        'Faroe Islander Flag',
        'דגל'
    ],
    '🇫🇷': [
        'דגל: צרפת',
        ':fr:',
        'French Flag',
        'דגל'
    ],
    '🇬🇦': [
        'דגל: גבון',
        ':ga:',
        'Gabonese Flag',
        'דגל'
    ],
    '🇬🇧': [
        'דגל: בריטניה',
        ':gb:',
        'British Flag',
        'United Kingdom',
        'Union Jack',
        'UK',
        'דגל'
    ],
    '🏴󠁧󠁢󠁥󠁮󠁧󠁿': [
        'דגל: אנגליה',
        ':england:',
        'St Georges Cross',
        'English Flag',
        'דגל'
    ],
    '🏴󠁧󠁢󠁷󠁬󠁳󠁿': [
        'דגל: ויילס',
        ':wales:',
        'Welsh Flag',
        'Red Dragon',
        'Baner Cymru',
        'Y Ddraig Goch',
        'דגל'
    ],
    '🏴󠁧󠁢󠁳󠁣󠁴󠁿': [
        'דגל: סקוטלנד',
        ':scotland:',
        'Scottish Flag',
        'St Andrews Cross',
        'Saltire',
        'דגל'
    ],
    '🇬🇩': [
        'דגל: גרנדה',
        ':gd:',
        'Grenadian Flag',
        'דגל'
    ],
    '🇬🇪': [
        'דגל: גאורגיה',
        ':ge:',
        'Georgian Flag',
        'דגל'
    ],
    '🇬🇫': [
        'דגל: גיאנה הצרפתית',
        ':gf:',
        'French Guinean Flag',
        'דגל'
    ],
    '🇬🇬': [
        'דגל: גרנזי',
        ':gg:',
        'Guernsey Flag',
        'דגל'
    ],
    '🇬🇭': [
        'דגל: גאנה',
        ':gh:',
        'Ghanaian Flag',
        'דגל'
    ],
    '🇬🇮': [
        'דגל: גיברלטר',
        ':gi:',
        'Gibraltarian Flag',
        'דגל'
    ],
    '🇬🇱': [
        'דגל: גרינלנד',
        ':gl:',
        'Greenlandic Flag',
        'דגל'
    ],
    '🇬🇲': [
        'דגל: גמביה',
        ':gm:',
        'Gambian Flag',
        'דגל'
    ],
    '🇬🇳': [
        'דגל: גינאה',
        ':gn:',
        'Guinean Flag',
        'דגל'
    ],
    '🇬🇵': [
        'דגל: גוואדלופ',
        ':gp:',
        'Guadeloupean Flag',
        'דגל'
    ],
    '🇬🇶': [
        'דגל: גינאה המשוונית',
        ':gq:',
        'Equatorial Guinean Flag',
        'Equatoguinean Flag',
        'דגל'
    ],
    '🇬🇷': [
        'דגל: יוון',
        ':gr:',
        'Greek Flag',
        'דגל'
    ],
    '🇬🇸': [
        'דגל: ג׳ורג׳יה הדרומית ואיי סנדוויץ׳ הדרומיים',
        ':gs:',
        'דגל'
    ],
    '🇬🇹': [
        'דגל: גואטמלה',
        ':gt:',
        'Guatemalan Flag',
        'דגל'
    ],
    '🇬🇺': [
        'דגל: גואם',
        ':gu:',
        'Guamanian Flag',
        'Chamorro Flag',
        'דגל'
    ],
    '🇬🇼': [
        'דגל: גינאה-ביסאו',
        ':gw:',
        'Guinea-Bissau Flag',
        'דגל'
    ],
    '🇬🇾': [
        'דגל: גיאנה',
        ':gy:',
        'Guyanese Flag',
        'דגל'
    ],
    '🇭🇰': [
        'דגל: הונג קונג (אזור מנהלי מיוחד של סין)',
        ':hk:',
        'Hong Kong Flag',
        'דגל'
    ],
    '🇭🇲': [
        'דגל: איי הרד ומקדונלד',
        ':hm:',
        'Flag: Heard & McDonald Islands',
        'דגל'
    ],
    '🇭🇳': [
        'דגל: הונדורס',
        ':hn:',
        'Honduran Flag',
        'דגל'
    ],
    '🇭🇷': [
        'דגל: קרואטיה',
        ':hr:',
        'Croatian Flag',
        'דגל'
    ],
    '🇭🇹': [
        'דגל: האיטי',
        ':ht:',
        'Haitian Flag',
        'דגל'
    ],
    '🇭🇺': [
        'דגל: הונגריה',
        ':hu:',
        'Hungarian Flag',
        'דגל'
    ],
    '🇮🇨': [
        'דגל: האיים הקנריים',
        ':ic:',
        'דגל'
    ],
    '🇮🇩': [
        'דגל: אינדונזיה',
        ':id:',
        'Indonesian Flag',
        'דגל'
    ],
    '🇮🇪': [
        'דגל: אירלנד',
        ':ie:',
        'Irish Flag',
        'דגל'
    ],
    '🇮🇱': [
        'דגל: ישראל',
        ':il:',
        'Israeli Flag',
        'דגל'
    ],
    '🇮🇲': [
        'דגל: האי מאן',
        ':im:',
        'Manx Flag',
        'דגל'
    ],
    '🇮🇳': [
        'דגל: הודו',
        ':in:',
        'Indian Flag',
        'דגל'
    ],
    '🇮🇴': [
        'דגל: הטריטוריה הבריטית באוקיינוס ההודי',
        ':io:',
        'British Indian Ocean Territory Flag',
        'דגל'
    ],
    '🇮🇶': [
        'דגל: עיראק',
        ':iq:',
        'Iraqi Flag',
        'דגל'
    ],
    '🇮🇷': [
        'דגל: איראן',
        ':ir:',
        'Iranian Flag',
        'דגל'
    ],
    '🇮🇸': [
        'דגל: איסלנד',
        ':is:',
        'Icelandic Flag',
        'דגל'
    ],
    '🇮🇹': [
        'דגל: איטליה',
        ':it:',
        'Italian Flag',
        'דגל'
    ],
    '🇯🇪': [
        'דגל: ג׳רזי',
        ':je:',
        'Jersey Flag',
        'דגל'
    ],
    '🇯🇲': [
        'דגל: ג׳מייקה',
        ':jm:',
        'Jamaican Flag',
        'דגל'
    ],
    '🇯🇴': [
        'דגל: ירדן',
        ':jo:',
        'Jordanian Flag',
        'דגל'
    ],
    '🇯🇵': [
        'דגל: יפן',
        ':jp:',
        'Japanese Flag',
        'דגל'
    ],
    '🇰🇪': [
        'דגל: קניה',
        ':ke:',
        'Kenyan Flag',
        'דגל'
    ],
    '🇰🇬': [
        'דגל: קירגיזסטן',
        ':kg:',
        'Kyrgyzstani Flag',
        'דגל'
    ],
    '🇰🇭': [
        'דגל: קמבודיה',
        ':kh:',
        'Cambodian Flag',
        'דגל'
    ],
    '🇰🇮': [
        'דגל: קיריבאטי',
        ':ki:',
        'I-Kiribati Flag',
        'דגל'
    ],
    '🇰🇲': [
        'דגל: קומורו',
        ':km:',
        'Comoran Flag',
        'דגל'
    ],
    '🇰🇳': [
        'דגל: סנט קיטס ונוויס',
        ':kn:',
        'דגל'
    ],
    '🇰🇵': [
        'דגל: קוריאה הצפונית',
        ':kp:',
        'North Korean Flag',
        'דגל'
    ],
    '🇰🇷': [
        'דגל: קוריאה הדרומית',
        ':kr:',
        'South Korean Flag',
        'דגל'
    ],
    '🇰🇼': [
        'דגל: כווית',
        ':kw:',
        'Kuwaiti Flag',
        'דגל'
    ],
    '🇰🇾': [
        'דגל: איי קיימן',
        ':ky:',
        'Caymanian Flag',
        'דגל'
    ],
    '🇰🇿': [
        'דגל: קזחסטן',
        ':kz:',
        'Kazakhstani Flag',
        'Kazakh Flag',
        'דגל'
    ],
    '🇱🇦': [
        'דגל: לאוס',
        ':la:',
        'Laotian Flag',
        'Lao Flag',
        'דגל'
    ],
    '🇱🇧': [
        'דגל: לבנון',
        ':lb:',
        'Lebanese Flag',
        'דגל'
    ],
    '🇱🇨': [
        'דגל: סנט לוסיה',
        ':lc:',
        'דגל'
    ],
    '🇱🇮': [
        'דגל: ליכטנשטיין',
        ':lt:',
        'Liechtensteiner Flag',
        'דגל'
    ],
    '🇱🇰': [
        'דגל: סרי לנקה',
        ':lk:',
        'Sri Lankan Flag',
        'דגל'
    ],
    '🇱🇷': [
        'דגל: ליבריה',
        ':lr:',
        'Liberian Flag',
        'דגל'
    ],
    '🇱🇸': [
        'דגל: לסוטו',
        ':ls:',
        'Basotho Flag',
        'דגל'
    ],
    '🇱🇹': [
        'דגל: ליטא',
        ':lt:',
        'Lithuanian Flag',
        'דגל'
    ],
    '🇱🇺': [
        'דגל: לוקסמבורג',
        ':lu:',
        'Luxembourger Flag',
        'דגל'
    ],
    '🇱🇻': [
        'דגל: לטביה',
        ':lv:',
        'Latvian Flag',
        'דגל'
    ],
    '🇱🇾': [
        'דגל: לוב',
        ':ly:',
        'Libyan Flag',
        'דגל'
    ],
    '🇲🇦': [
        'דגל: מרוקו',
        ':ma:',
        'Moroccan Flag',
        'דגל'
    ],
    '🇲🇨': [
        'דגל: מונקו',
        ':mc:',
        'Monégasque Flag',
        'דגל'
    ],
    '🇲🇩': [
        'דגל: מולדובה',
        ':md:',
        'Moldovan Flag',
        'דגל'
    ],
    '🇲🇪': [
        'דגל: מונטנגרו',
        ':me:',
        'Montenegrin Flag',
        'דגל'
    ],
    '🇲🇫': [
        'דגל: סן מרטן',
        ':mf:',
        'Flag: St. Martin',
        'דגל'
    ],
    '🇲🇬': [
        'דגל: מדגסקר',
        ':mg:',
        'Madagascan Flag',
        'דגל'
    ],
    '🇲🇭': [
        'דגל: איי מרשל',
        ':mh:',
        'Marshallese Flag',
        'דגל'
    ],
    '🇲🇰': [
        'דגל: מקדוניה הצפונית',
        ':mk:',
        'Macedonian Flag',
        'דגל'
    ],
    '🇲🇱': [
        'דגל: מאלי',
        ':ml:',
        'Malian Flag',
        'דגל'
    ],
    '🇲🇲': [
        'דגל: מיאנמר (בורמה)',
        ':mm:',
        'Myanmarese Flag',
        'Flag For Burma',
        'Burmese Flag',
        'דגל'
    ],
    '🇲🇳': [
        'דגל: מונגוליה',
        ':mn:',
        'Mongolian Flag',
        'דגל'
    ],
    '🇲🇴': [
        'דגל: מקאו (אזור מנהלי מיוחד של סין)',
        ':mo:',
        'Macanese Flag',
        'דגל'
    ],
    '🇲🇵': [
        'דגל: איי מריאנה הצפוניים',
        ':mp:',
        'Micronesian Flag',
        'דגל'
    ],
    '🇲🇶': [
        'דגל: מרטיניק',
        ':mq:',
        'Snake Flag of Martinique',
        'Martiniquais Flag',
        'דגל'
    ],
    '🇲🇷': [
        'דגל: מאוריטניה',
        ':mr:',
        'Mauritanian Flag',
        'דגל'
    ],
    '🇲🇸': [
        'דגל: מונסראט',
        ':ms:',
        'Montserratian Flag',
        'דגל'
    ],
    '🇲🇹': [
        'דגל: מלטה',
        ':mt:',
        'Maltese Flag',
        'דגל'
    ],
    '🇲🇺': [
        'דגל: מאוריציוס',
        ':mu:',
        'Mauritian Flag',
        'דגל'
    ],
    '🇲🇻': [
        'דגל: האיים המלדיביים',
        ':mv:',
        'Maldivian Flag',
        'דגל'
    ],
    '🇲🇼': [
        'דגל: מלאווי',
        ':mw:',
        'Malawian Flag',
        'דגל'
    ],
    '🇲🇽': [
        'דגל: מקסיקו',
        ':mx:',
        'Mexican Flag',
        'דגל'
    ],
    '🇲🇾': [
        'דגל: מלזיה',
        ':my:',
        'Malaysian Flag',
        'דגל'
    ],
    '🇲🇿': [
        'דגל: מוזמביק',
        ':mz:',
        'Mozambican Flag',
        'דגל'
    ],
    '🇳🇦': [
        'דגל: נמיביה',
        ':na:',
        'Namibian Flag',
        'דגל'
    ],
    '🇳🇨': [
        'דגל: קלדוניה החדשה',
        ':nc:',
        'New Caledonian Flag',
        'דגל'
    ],
    '🇳🇪': [
        'דגל: ניז׳ר',
        ':ne:',
        'Nigerien Flag',
        'דגל'
    ],
    '🇳🇫': [
        'דגל: האי נורפוק',
        ':nf:',
        'Norfolk Island Flag',
        'דגל'
    ],
    '🇳🇬': [
        'דגל: ניגריה',
        ':ng:',
        'Nigerian Flag',
        'דגל'
    ],
    '🇳🇮': [
        'דגל: ניקרגואה',
        ':ni:',
        'Nicaraguan Flag',
        'דגל'
    ],
    '🇳🇱': [
        'דגל: הולנד',
        ':nl:',
        'Dutch Flag',
        'Holland',
        'דגל'
    ],
    '🇳🇴': [
        'דגל: נורווגיה',
        ':no:',
        'Norwegian Flag',
        'דגל'
    ],
    '🇳🇵': [
        'דגל: נפאל',
        ':np:',
        'Nepalese Flag',
        'דגל'
    ],
    '🇳🇷': [
        'דגל: נאורו',
        ':nr:',
        'Nauruan Flag',
        'דגל'
    ],
    '🇳🇺': [
        'דגל: ניווה',
        ':nu:',
        'Niuean Flag',
        'דגל'
    ],
    '🇳🇿': [
        'דגל: ניו זילנד',
        ':nz:',
        'Kiwi Flag',
        'דגל'
    ],
    '🇴🇲': [
        'דגל: עומאן',
        ':om:',
        'Omani Flag',
        'דגל'
    ],
    '🇵🇦': [
        'דגל: פנמה',
        ':pa:',
        'Panamanian Flag',
        'דגל'
    ],
    '🇵🇪': [
        'דגל: פרו',
        ':pe:',
        'Peruvian Flag',
        'דגל'
    ],
    '🇵🇫': [
        'דגל: פולינזיה הצרפתית',
        ':pf:',
        'French Polynesian Flag',
        'דגל'
    ],
    '🇵🇬': [
        'דגל: פפואה גינאה החדשה',
        ':pg:',
        'PNG Flag',
        'Papua New Guinean Flag',
        'דגל'
    ],
    '🇵🇭': [
        'דגל: הפיליפינים',
        ':ph:',
        'דגל'
    ],
    '🇵🇰': [
        'דגל: פקיסטן',
        ':pk:',
        'Pakistani Flag',
        'דגל'
    ],
    '🇵🇱': [
        'דגל: פולין',
        ':pl:',
        'Polish Flag',
        'דגל'
    ],
    '🇵🇲': [
        'דגל: סנט פייר ומיקלון',
        ':pm:',
        'דגל'
    ],
    '🇵🇳': [
        'דגל: איי פיטקרן',
        ':pn:',
        'דגל'
    ],
    '🇵🇷': [
        'דגל: פוארטו ריקו',
        ':pr:',
        'Puerto Rican Flag',
        'דגל'
    ],
    '🇵🇸': [
        'דגל: השטחים הפלסטיניים',
        ':ps:',
        'Palestine',
        'דגל'
    ],
    '🇵🇹': [
        'דגל: פורטוגל',
        ':pt:',
        'Portugese Flag',
        'דגל'
    ],
    '🇵🇼': [
        'דגל: פלאו',
        ':pw:',
        'Palauan Flag',
        'דגל'
    ],
    '🇵🇾': [
        'דגל: פרגוואי',
        ':py:',
        'Paraguayan Flag',
        'דגל'
    ],
    '🇶🇦': [
        'דגל: קטאר',
        ':qa:',
        'Qatari Flag',
        'דגל'
    ],
    '🇷🇪': [
        'דגל: ראוניון',
        ':re:',
        'Réunionnais Flag',
        'דגל'
    ],
    '🇷🇴': [
        'דגל: רומניה',
        ':ro:',
        'Romanian Flag',
        'דגל'
    ],
    '🇷🇸': [
        'דגל: סרביה',
        ':rs:',
        'Serbian Flag',
        'דגל'
    ],
    '🇷🇺': [
        'דגל: רוסיה',
        ':ru:',
        'Russian Flag',
        'דגל'
    ],
    '🇷🇼': [
        'דגל: רואנדה',
        ':rw:',
        'Rwandan Flag',
        'דגל'
    ],
    '🇸🇦': [
        'דגל: ערב הסעודית',
        ':sa:',
        'Saudi Arabian Flag',
        'דגל'
    ],
    '🇸🇧': [
        'דגל: איי שלמה',
        ':sb:',
        'Solomon Islander Flag',
        'דגל'
    ],
    '🇸🇨': [
        'דגל: איי סיישל',
        ':sc:',
        'Seychellois Flag',
        'דגל'
    ],
    '🇸🇩': [
        'דגל: סודן',
        ':sd:',
        'Sudanese Flag',
        'דגל'
    ],
    '🇸🇪': [
        'דגל: שוודיה',
        ':se:',
        'Swedish Flag',
        'דגל'
    ],
    '🇸🇬': [
        'דגל: סינגפור',
        ':sg:',
        'Singaporean Flag',
        'דגל'
    ],
    '🇸🇭': [
        'דגל: סנט הלנה',
        ':sh:',
        'דגל'
    ],
    '🇸🇮': [
        'דגל: סלובניה',
        ':si:',
        'Slovenian Flag',
        'דגל'
    ],
    '🇸🇯': [
        'דגל: סבאלברד ויאן מאיין',
        ':sj:',
        'דגל'
    ],
    '🇸🇰': [
        'דגל: סלובקיה',
        ':sk:',
        'Slovak Flag',
        'Slovakian Flag',
        'דגל'
    ],
    '🇨🇶': [
        'דגל: סרק',
        ':sark:',
        'Sark Flag',
        'flag',
        'דגל'
    ],
    '🇸🇱': [
        'דגל: סיירה לאון',
        ':sl:',
        'Sierra Leonean Flag',
        'דגל'
    ],
    '🇸🇲': [
        'דגל: סן מרינו',
        ':sm:',
        'Sammarinese Flag',
        'דגל'
    ],
    '🇸🇳': [
        'דגל: סנגל',
        ':sn:',
        'Sengalese Flag',
        'דגל'
    ],
    '🇸🇴': [
        'דגל: סומליה',
        ':so:',
        'Somalian Flag',
        'דגל'
    ],
    '🇸🇷': [
        'דגל: סורינאם',
        ':sr:',
        'Surinamer Flag',
        'דגל'
    ],
    '🇸🇸': [
        'דגל: דרום סודן',
        ':ss:',
        'South Sudanese Flag',
        'דגל'
    ],
    '🇸🇹': [
        'דגל: סאו טומה ופרינסיפה',
        ':st:',
        'דגל'
    ],
    '🇸🇻': [
        'דגל: אל סלבדור',
        ':sv:',
        'El Salvadoran Flag',
        'דגל'
    ],
    '🇸🇽': [
        'דגל: סנט מארטן',
        ':sx:',
        'דגל'
    ],
    '🇸🇾': [
        'דגל: סוריה',
        ':sy:',
        'Syrian Flag',
        'דגל'
    ],
    '🇸🇿': [
        'דגל: אסוואטיני',
        ':sz:',
        'Eswatini Flag',
        'דגל'
    ],
    '🇹🇦': [
        'דגל: טריסטן דה קונה',
        ':ta:',
        'דגל'
    ],
    '🇹🇨': [
        'דגל: איי טרקס וקייקוס',
        ':tc:',
        'דגל'
    ],
    '🇹🇩': [
        'דגל: צ׳אד',
        ':td:',
        'Chadian Flag',
        'דגל'
    ],
    '🇹🇫': [
        'דגל: הטריטוריות הדרומיות של צרפת',
        ':tf:',
        'French Southern Lands Flag',
        'דגל'
    ],
    '🇹🇬': [
        'דגל: טוגו',
        ':tg:',
        'Togolese Flag',
        'דגל'
    ],
    '🇹🇭': [
        'דגל: תאילנד',
        ':th:',
        'Thai Flag',
        'דגל'
    ],
    '🇹🇯': [
        'דגל: טג׳יקיסטן',
        ':tj:',
        'Tajik Flag',
        'דגל'
    ],
    '🇹🇰': [
        'דגל: טוקלאו',
        ':tk:',
        'Tokelauan Flag',
        'דגל'
    ],
    '🇹🇱': [
        'דגל: טימור-לסטה',
        ':tl:',
        'Timor-Leste Flag',
        'East Timorese Flag',
        'דגל'
    ],
    '🇹🇲': [
        'דגל: טורקמניסטן',
        ':tm:',
        'Turkmen Flag',
        'דגל'
    ],
    '🇹🇳': [
        'דגל: תוניסיה',
        ':tn:',
        'Tunisian Flag',
        'דגל'
    ],
    '🇹🇴': [
        'דגל: טונגה',
        ':to:',
        'Tongan Flag',
        'דגל'
    ],
    '🇹🇷': [
        'דגל: טורקיה',
        ':tr:',
        'Turkish Flag',
        'דגל'
    ],
    '🇹🇹': [
        'דגל: טרינידד וטובגו',
        ':tt:',
        'דגל'
    ],
    '🇹🇻': [
        'דגל: טובאלו',
        ':tv:',
        'Tuvaluan Flag',
        'דגל'
    ],
    '🇹🇼': [
        'דגל: טייוואן',
        ':tw:',
        'Taiwanese Flag',
        'דגל'
    ],
    '🇹🇿': [
        'דגל: טנזניה',
        ':tz:',
        'Tanzanian Flag',
        'דגל'
    ],
    '🇺🇦': [
        'דגל: אוקראינה',
        ':ua:',
        'Ukrainian Flag',
        'דגל'
    ],
    '🇺🇬': [
        'דגל: אוגנדה',
        ':ug:',
        'Ugandan Flag',
        'דגל'
    ],
    '🇺🇲': [
        'דגל: האיים המרוחקים הקטנים של ארה״ב',
        ':um:',
        'דגל'
    ],
    '🇺🇸': [
        'דגל: ארצות הברית',
        ':us:',
        'American Flag',
        'USA Flag',
        'דגל'
    ],
    '🇺🇾': [
        'דגל: אורוגוואי',
        ':uy:',
        'Uruguayan Flag',
        'דגל'
    ],
    '🇺🇿': [
        'דגל: אוזבקיסטן',
        ':uz:',
        'Uzbekistani Flag',
        'Uzbek Flag',
        'דגל'
    ],
    '🇻🇦': [
        'דגל: הוותיקן',
        ':va:',
        'Vanticanien Flag',
        'דגל'
    ],
    '🇻🇨': [
        'דגל: סנט וינסנט והגרנדינים',
        ':vc:',
        'דגל'
    ],
    '🇻🇪': [
        'דגל: ונצואלה',
        ':ve:',
        'Venezuelan Flag',
        'דגל'
    ],
    '🇻🇬': [
        'דגל: איי הבתולה הבריטיים',
        ':vg:',
        'British Virgin Islander Flag',
        'דגל'
    ],
    '🇻🇮': [
        'דגל: איי הבתולה של ארצות הברית',
        ':vi:',
        'US Virgin Islander Flag',
        'דגל'
    ],
    '🇻🇳': [
        'דגל: וייטנאם',
        ':vn:',
        'Vietnamese Flag',
        'דגל'
    ],
    '🇻🇺': [
        'דגל: ונואטו',
        ':vu:',
        'Ni-Vanuatu Flag',
        'דגל'
    ],
    '🇼🇫': [
        'דגל: איי ווליס ופוטונה',
        ':wf:',
        'דגל'
    ],
    '🇼🇸': [
        'דגל: סמואה',
        ':ws:',
        'Samoan Flag',
        'דגל'
    ],
    '🇽🇰': [
        'דגל: קוסובו',
        ':xk:',
        'Kosovar Flag',
        'דגל'
    ],
    '🇾🇪': [
        'דגל: תימן',
        ':ye:',
        'Yemeni Flag',
        'דגל'
    ],
    '🇾🇹': [
        'דגל: מאיוט',
        ':yt:',
        'Mayotte Flag',
        'דגל'
    ],
    '🇿🇦': [
        'דגל: דרום אפריקה',
        ':za:',
        'South African Flag',
        'דגל'
    ],
    '🇿🇲': [
        'דגל: זמביה',
        ':zm:',
        'Zambian Flag',
        'דגל'
    ],
    '🇿🇼': [
        'דגל: זימבבואה',
        ':zw:',
        'Zimbabwean Flag',
        'Zim Flag',
        'דגל'
    ]
};
/*sports*/
emojis_language[lang][8] = {
    '🧗{{skin_tone}}‍♂️': [
        'איש מטפס',
        ':man_climbing:',
        ':climbing:',
        'Male Rock Climber',
        'Man Climber',
        ':man:',
        'טיפוס',
        'מטפס'
    ],
    '🧗{{skin_tone}}‍♀️': [
        'אישה מטפסת',
        ':woman_climbing:',
        ':climbing:',
        'Female Rock Climber',
        'Woman Climber',
        ':woman:',
        'טיפוס',
        'מטפסת'
    ],
    '🧗{{skin_tone}}': [
        'מישהו מטפס',
        ':person_climbing:',
        ':climbing:',
        'Person Rock Climber',
        'Person Climber',
        ':person:',
        'אדם',
        'הר',
        'טיפוס',
        'טיפוס הרים',
        'טיפוס סלעים',
        'טיפוס על הר',
        'מטפס',
        'מטפסת'
    ],
    '🏇{{skin_tone}}': [
        'מירוצי סוסים',
        ':horse_racing:',
        'Horse Race',
        'Jockey',
        'מירוץ',
        'מרוץ סוסים',
        'מרוצי סוסים',
        'סוס',
        'פרש',
        'רוכב'
    ],
    '⛷️': [
        'גולש סקי',
        ':skier:',
        'ski',
        'snow',
        'גולש',
        'ספורט',
        'סקי',
        'שלג'
    ],
    '🏂{{skin_tone}}': [
        'גולש סנובורד',
        ':snowboarder:',
        'גולש',
        'סנובורד',
        'ספורט',
        'סקי',
        'שלג'
    ],
    '🏌{{skin_tone}}‍♂️': [
        'גבר משחק גולף',
        ':man_golfer:',
        ':golfer:',
        ':man:',
        'איש',
        'גבר',
        'גולף'
    ],
    '🏌{{skin_tone}}‍♀️': [
        'אישה משחקת גולף',
        ':woman_golfer:',
        ':golfer:',
        ':woman:',
        'אישה',
        'גולף'
    ],
    '🏌{{skin_tone}}': [
        'שחקן גולף',
        ':person_golfer:',
        ':golfer:',
        ':person:',
        'גולף',
        'הנפה',
        'ירוק',
        'מחבט',
        'מסלול גולף',
        'משחק',
        'נושא כלים',
        'ספורט',
        'שחקן'
    ],
    '🏄{{skin_tone}}‍♂️': [
        'גבר גולש',
        ':man_surfer:',
        ':surfer:',
        ':man:',
        'איש',
        'גבר',
        'גלישה'
    ],
    '🏄{{skin_tone}}‍♀️': [
        'אישה גולשת',
        ':woman_surfer:',
        ':surfer:',
        ':woman:',
        'אדם',
        'אישה',
        'גלים',
        'גלישה',
        'ים',
        'לגלוש',
        'ספורט'
    ],
    '🛶': [
        'קאנו',
        ':canoe:',
        'Sports',
        'Boat',
        'חתירה',
        'לחתור',
        'סירה'
    ],
    '🛹': [
        'סקייטבורד',
        ':skateboard:',
        'Sports',
        'board',
        'skate',
        'skater',
        'wheels',
        'גלגשת',
        'סקטבורד'
    ],
    '🏄{{skin_tone}}': [
        'גולש גלים',
        ':person_surfer:',
        ':surfer:',
        ':person:',
        'אדם גולש על גלשן',
        'גולש',
        'גלים',
        'גלישה',
        'גלישת גלים',
        'גלשן',
        'חוף',
        'ים',
        'ספורט'
    ],
    '🚣{{skin_tone}}‍♂️': [
        'גבר חותר בסירה',
        ':man_rowing_boat:',
        ':rowing_boat:',
        ':man:',
        'איש',
        'גבר',
        'חתירה',
        'סירה'
    ],
    '🚣{{skin_tone}}‍♀️': [
        'אישה חותרת בסירה',
        ':woman_rowing_boat:',
        ':rowing_boat:',
        ':woman:',
        'אדם',
        'אישה',
        'חתירה',
        'סירה',
        'סירת משוטים'
    ],
    '🚣{{skin_tone}}': [
        'סירת משוטים',
        ':person_rowing_boat:',
        ':rowing_boat:',
        ':person:',
        'אגם',
        'אדם בסירה',
        'אדם חותר בסירת משוטים',
        'דייג',
        'חתירה',
        'ים',
        'משוטים',
        'נהר',
        'סירה',
        'שייט'
    ],
    '🏊{{skin_tone}}‍♂️': [
        'גבר שוחה',
        ':man_swimming:',
        ':swimming:',
        'Man Swimmer',
        ':man:',
        'איש',
        'גבר',
        'שוחה',
        'שחייה',
        'שחיין'
    ],
    '🏊{{skin_tone}}‍♀️': [
        'אישה שוחה',
        ':woman_swimming:',
        ':swimming:',
        'Woman Swimmer',
        ':woman:',
        'אישה',
        'בריכה',
        'לשחות',
        'שוחה',
        'שחיה',
        'שחייה',
        'שחיינית'
    ],
    '🏊{{skin_tone}}': [
        'שחיין',
        ':person_swimming:',
        ':swimming:',
        'Person Swimmer',
        ':person:',
        'אדם שוחה',
        'בריכה',
        'גבר שוחה',
        'טריאתלון',
        'ים',
        'סגנון חופשי',
        'שוחה',
        'שחייה'
    ],
    '⛹{{skin_tone}}‍♂️': [
        'גבר מקפיץ כדור',
        ':man_bouncing_ball:',
        ':bouncing_ball:',
        'Man Basketball Player',
        ':man:',
        'איש',
        'גבר',
        'כדור'
    ],
    '⛹{{skin_tone}}‍♀️': [
        'אישה מקפיצה כדור',
        ':woman_bouncing_ball:',
        ':boucing_ball:',
        'Woman Basketball Player',
        ':woman:',
        'אישה',
        'כדור',
        'כדורסל',
        'כדורסלנית',
        'מכדררת'
    ],
    '⛹{{skin_tone}}': [
        'הקפצת כדור',
        ':person_bouncing_ball:',
        ':boucing_ball:',
        'Person Basketball Player',
        ':person:',
        'ילד מכדרר כדורסל',
        'ילד מקפיץ כדור',
        'כדור',
        'כדורסל',
        'מקפיץ כדור',
        'ספורט'
    ],
    '🏋{{skin_tone}}‍♂️': [
        'גבר מרים משקולות',
        ':man_lifting_weights:',
        ':lifting_weights:',
        'Man Weightlifter',
        ':man:',
        'איש',
        'גבר',
        'משקולות'
    ],
    '🏋{{skin_tone}}‍♀️': [
        'אישה מרימה משקולות',
        ':woman_lifting_weights:',
        ':lifting_weights:',
        'Woman Weightlifter',
        ':woman:',
        'אישה',
        'מרימת משקולות',
        'משקולות',
        'מתעמלת'
    ],
    '🏋{{skin_tone}}': [
        'מרים משקולות',
        ':person_lifting_weights:',
        ':lifting_weights:',
        'Person Weightlifter',
        ':person:',
        'אימון',
        'בודי בילדר',
        'כושר',
        'מרים',
        'משקולות',
        'משקולת',
        'משקל',
        'פיתוח גוף'
    ],
    '🚴{{skin_tone}}‍♂️': [
        'גבר רוכב על אופניים',
        ':man_biking:',
        ':biking:',
        'Man Cyclist',
        'Male Cyclist',
        ':man:',
        'אופניים',
        'איש',
        'גבר',
        'רוכב אופניים',
        'רכיבה על אופניים'
    ],
    '🚴{{skin_tone}}‍♀️': [
        'אישה רוכבת על אופניים',
        ':woman_biking:',
        ':biking:',
        'Woman Cyclist',
        'Female Cyclist',
        ':woman:',
        'אופניים',
        'אישה',
        'ספורט',
        'רוכבת אופניים',
        'רכיבה על אופניים'
    ],
    '🚴{{skin_tone}}': [
        'רוכב אופניים',
        ':person_biking:',
        ':biking:',
        'Person Cyclist',
        ':person:',
        'אדם',
        'אדם רוכב על אופניים',
        'אופניים',
        'ספורט',
        'רוכב על אופניים',
        'רכיבה',
        'רכיבה על אופניים',
        'רכיבת אופניים'
    ],
    '🚵{{skin_tone}}‍♂️': [
        'גבר רוכב על אופני הרים',
        ':man_mountain_bike:',
        ':mountain_bike:',
        'Man Mountain Biker',
        ':man:',
        'אופניים',
        'איש',
        'גבר',
        'הרים',
        'רוכב אופניים'
    ],
    '🚵{{skin_tone}}‍♀️': [
        'אישה רוכבת על אופני הרים',
        ':woman_mountain_bike:',
        ':mountain_bike:',
        'Woman Mountain Biker',
        ':woman:',
        'אדם',
        'אופניים',
        'אישה',
        'הרים',
        'רוכבת אופניים'
    ],
    '🚵{{skin_tone}}': [
        'רוכב אופני הרים',
        ':person_mountain_bike:',
        ':mountain_bike:',
        'Person Mountain Biker',
        ':person:',
        'אדם',
        'אופני הרים',
        'אופניים',
        'ספורט',
        'ספורטאי',
        'רוכב אופניים',
        'רכיבה',
        'רכיבה על אופני הרים',
        'רכיבה על אופניים'
    ],
    '🤸{{skin_tone}}‍♂️': [
        'גבר מבצע גלגלון',
        ':man_cartwheeling:',
        ':cartwheeling:',
        'Man Doing Cartwheel',
        ':man:',
        'אדם',
        'איש',
        'גבר',
        'גלגלון',
        'התעמלות',
        'ילד עושה גלגלון',
        'ספורט',
        'פעילות',
        'שמחה'
    ],
    '🤸{{skin_tone}}‍♀️': [
        'אישה מבצעת גלגלון',
        ':woman_cartwheeling:',
        ':cartwheeling:',
        'Woman Doing Cartwheel',
        ':woman:',
        'אישה',
        'אקרובטיקה',
        'גלגלון',
        'התעמלות',
        'ילדה עושה גלגלון',
        'ספורט',
        'עמידת ידיים',
        'פעילות',
        'שמחה'
    ],
    '🤸{{skin_tone}}': [
        'גלגלון',
        ':person_cartwheeling:',
        ':cartwheeling:',
        'Person Doing Cartwheel',
        ':person:',
        'גלגול',
        'הנאה',
        'התעמלות',
        'ילדה עושה גלגלון',
        'ספורט',
        'פעילות גופנית',
        'שמחה'
    ],
    '🤼{{skin_tone}}‍♂️': [
        'גברים מתאבקים',
        ':men_wrestling:',
        ':wrestling:',
        'Wrestling',
        'Wrestlers',
        ':man:',
        'אדם',
        'גברים',
        'דו-קרב',
        'היאבקות',
        'התאבקות',
        'זירת אגרוף',
        'זירת התאבקות',
        'טורניר היאבקות',
        'קרב'
    ],
    '🤼{{skin_tone}}‍♀️': [
        'נשים מתאבקות',
        ':women_wrestling:',
        ':wrestling:',
        'Wrestling',
        'Wrestlers',
        ':woman:',
        'האבקות',
        'היאבקות',
        'התאבקות',
        'זירה',
        'טורניר התאבקות',
        'נשים',
        'נשים בזירת התאגרפות',
        'קרב'
    ],
    '🤼{{skin_tone}}': [
        'מתאבקים',
        ':people_wrestling:',
        ':wrestling:',
        'Wrestling',
        'Wrestlers',
        ':person:',
        'גברים בזירת היאבקות',
        'היאבקות',
        'זירה',
        'טורניר היאבקות',
        'מתאבק',
        'ספורט',
        'קרב'
    ],
    '🤽{{skin_tone}}‍♂️': [
        'גבר משחק כדור-מים',
        ':man_playing_water_polo:',
        ':playing_water_polo:',
        ':man:',
        'אדם',
        'איש',
        'בריכה',
        'גבר',
        'כדור מים',
        'ספורט מים',
        'פולו מים'
    ],
    '🤽{{skin_tone}}‍♀️': [
        'אישה משחקת כדור-מים',
        ':woman_playing_water_polo:',
        ':playing_water_polo:',
        ':woman:',
        'אישה',
        'בריכה',
        'כדור מים',
        'כדור-מים',
        'כדורמים',
        'ספורט מים',
        'פולו מים',
        'שחייה'
    ],
    '🤽{{skin_tone}}': [
        'כדורמים',
        ':person_playing_water_polo:',
        ':playing_water_polo:',
        ':person:',
        'אדם משחק כדור-מים',
        'בריכה',
        'כדור מים',
        'כדור-מים',
        'ספורט',
        'ספורט במים',
        'ספורט מים',
        'פולו מים',
        'שחייה'
    ],
    '🤾{{skin_tone}}‍♂️': [
        'גבר משחק כדוריד',
        ':man_playing_handball:',
        ':playing_handball:',
        ':man:',
        'אדם',
        'איש',
        'גבר',
        'גבר משחק כדור יד',
        'כדור יד',
        'כדוריד',
        'ספורטאי'
    ],
    '🤾{{skin_tone}}‍♀️': [
        'אישה משחקת כדור יד',
        ':woman_playing_handball:',
        ':playing_handball:',
        ':woman:',
        'אדם',
        'אישה',
        'כדור',
        'כדור יד',
        'כדור-יד',
        'כדוריד',
        'ספורט',
        'ספורטאית',
        'תפיסת כדור'
    ],
    '🤾{{skin_tone}}': [
        'כדוריד',
        ':person_playing_handball:',
        ':playing_handball:',
        ':person:',
        'אדם',
        'הדיפת כדור',
        'הטלת כדור',
        'זריקת כדור',
        'כדור',
        'כדור יד',
        'משחק כדור',
        'ספורט',
        'ספורטאי'
    ],
    '🤹{{skin_tone}}‍♂️': [
        'גבר עושה ג׳גלינג',
        ':man_juggling:',
        ':juggling:',
        'Male Juggler',
        ':man:',
        'אדם',
        'איזון',
        'איש',
        'ג׳אגלינג',
        'ג׳גלינג',
        'גבר מלהטט',
        'זריקת כדורים באוויר',
        'להטוטנות',
        'מולטי-טסקינג',
        'עומס',
        'ריבוי משימות'
    ],
    '🤹{{skin_tone}}‍♀️': [
        'אישה עושה ג׳גלינג',
        ':woman_juggling:',
        ':juggling:',
        'Female Juggler',
        ':woman:',
        'אישה',
        'אישה מלהטטת',
        'ג׳גלינג',
        'להטוטנות',
        'מולטי-טסקינג',
        'עומס',
        'ריבוי משימות'
    ],
    '🤹{{skin_tone}}': [
        'להטוטן',
        ':person_juggling:',
        ':juggling:',
        'Person Juggler',
        ':person:',
        'אדם עושה ג׳גלינג',
        'איזון',
        'ג׳גלינג',
        'זריקת כדורים באוויר',
        'להטוט',
        'מולטי-טסק',
        'מולטיטסקינג',
        'מיומנות',
        'ריבוי משימות'
    ],
    '🧘{{skin_tone}}‍♂️': [
        'איש בתנוחת לוטוס',
        ':man_lotus_position:',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Cross legged',
        'Yoga',
        ':man:',
        'יוגה',
        'לוטוס',
        'מדיטציה'
    ],
    '🧘{{skin_tone}}‍♀️': [
        'אישה בתנוחת לוטוס',
        ':woman_lotus_position:',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Cross legged',
        'Yoga',
        ':woman:',
        'יוגה',
        'לוטוס',
        'מדיטציה'
    ],
    '🧘{{skin_tone}}': [
        'מישהי בתנוחת לוטוס',
        ':person_lotus:_position',
        ':lotus_position:',
        'Meditation',
        'Zen',
        'Cross legged',
        'Yoga',
        ':person:',
        'אישה משלבת רגליים',
        'זן',
        'יוגה',
        'ישיבת לוטוס',
        'ישיבת מדיטציה',
        'לוטוס',
        'מדיטציה',
        'מנוחה',
        'רגליים משולבות',
        'שילוב רגליים'
    ],
    '🏃{{skin_tone}}‍♂️': [
        'גבר רץ',
        ':man_running:',
        ':running:',
        ':man:',
        'איש',
        'גבר',
        'ממהר',
        'מרוץ',
        'מרתון',
        'ריצה'
    ],
    '🏃{{skin_tone}}‍♀️': [
        'אישה רצה',
        ':woman_running:',
        ':running:',
        ':woman:',
        'אישה',
        'ממהרת',
        'מרוץ',
        'מרתון',
        'ריצה'
    ],
    '🏃{{skin_tone}}': [
        'רץ',
        ':person_running:',
        ':running:',
        ':person:',
        'אדם רץ',
        'איש רץ',
        'במהירות',
        'לרוץ',
        'מהר',
        'מרוץ',
        'מרתון',
        'ריצה',
        'תנועה'
    ],
    '🏃{{skin_tone}}‍♂️‍➡️': [
        'גבר רץ: פונה ימינה',
        ':man_running_facing_right:',
        ':running:',
        ':man:',
        'איש',
        'גבר',
        'גבר רץ',
        'ימינה',
        'ממהר',
        'מרוץ',
        'מרתון',
        'פונה',
        'ריצה'
    ],
    '🧑{{skin_tone}}‍🩰': [
        'רקדן בלט',
        ':ballet_dancer:',
        'ballet',
        'dancer',
        'בלט',
        'מחול',
        'ריקוד',
        'רקדנית'
    ],
    '🏃{{skin_tone}}‍♀️‍➡️': [
        'אישה רצה: פונה ימינה',
        'woman_running_facing_right:',
        ':running:',
        ':woman:',
        'אישה',
        'אישה רצה',
        'ימינה',
        'ממהרת',
        'מרוץ',
        'מרתון',
        'פונה',
        'ריצה'
    ],
    '🏃{{skin_tone}}‍➡️': [
        'רץ: פונה ימינה',
        ':person_running_facing_right:',
        ':running:',
        ':person:',
        'אדם רץ',
        'איש רץ',
        'במהירות',
        'ימינה',
        'לרוץ',
        'מהר',
        'מרוץ',
        'מרתון',
        'פונה',
        'ריצה',
        'רץ',
        'תנועה'
    ],
    '🕺{{skin_tone}}': [
        'איש רוקד',
        ':man_dancing:',
        ':dancing:',
        ':man:',
        'אדם',
        'איש',
        'דיסקו',
        'סלסה',
        'פלמנקו',
        'רוקד',
        'ריקוד',
        'רקדן'
    ],
    '💃{{skin_tone}}': [
        'רקדנית',
        ':woman_dancing:',
        ':dancing:',
        ':woman:',
        'אישה רוקדת',
        'טנגו',
        'לרקוד',
        'מסיבה',
        'סלסה',
        'פלמנקו',
        'רוקדת'
    ],
    '🤺': [
        'סייף',
        ':person_fencing:',
        'Fancer',
        ':fencing:',
        'דקירה',
        'סיף',
        'ספורט'
    ],
    '🏆': [
        'גביע',
        ':trophy:',
        'Championship',
        'Winner',
        ':gold:',
        ':yellow:',
        'אלוף',
        'מקום ראשון',
        'ניצחון',
        'ספורט'
    ],
    '🏅': [
        'מדליית ספורט',
        ':sports_medal:',
        ':medal:',
        ':gold:',
        ':yellow:',
        'מדליה',
        'ניצחון',
        'ספורט'
    ],
    '🥇': [
        'מדליית זהב',
        ':first_place_medal:',
        ':gold_medal:',
        'First Place Medal',
        'Gold Medal',
        ':yellow:',
        ':gold:',
        'הצטיינות',
        'מקום ראשון'
    ],
    '🥈': [
        'מדליית כסף',
        ':second_place_medal:',
        ':silver_medal:',
        'Second Place Medal',
        'Silver Medal',
        ':gray:',
        ':grey:',
        ':silver:',
        'מקום שני'
    ],
    '🥉': [
        'מדליית ארד',
        ':third_place_medal:',
        ':bronze_medal:',
        'Third Place Medal',
        'Bronze Medal',
        ':brown:',
        ':bronze:',
        'מקום שלישי'
    ],
    '⚽': [
        'כדורגל',
        ':football:',
        'Soccer',
        ':white:',
        ':black:',
        'כדור',
        'ספורט'
    ],
    '⚾': [
        'כדור בסיס',
        ':baseball:',
        'Softball',
        ':white:',
        'בייסבול',
        'כדור',
        'ספורט'
    ],
    '🥎': [
        'סופטבול',
        ':softball:',
        ':yellow:',
        'בייסבול',
        'כדור',
        'כפפה'
    ],
    '🏀': [
        'כדור סל',
        ':basketball:',
        ':orange:',
        'Basketball and Hoop',
        'כדור',
        'כדורסל',
        'ספורט'
    ],
    '🏐': [
        'כדורעף',
        ':volleyball:',
        ':white:',
        'כדור',
        'משחק',
        'ספורט'
    ],
    '🏈': [
        'פוטבול אמריקאי',
        ':american_football:',
        'Football',
        'Gridiron',
        'Superbowl',
        ':brown:',
        'אמריקאי',
        'כדור',
        'ספורט',
        'פוטבול'
    ],
    '🏉': [
        'כדור רוגבי',
        ':rugby:',
        'Football',
        'League',
        'Rugby',
        'Union',
        'כדור',
        'ספורט',
        'רוגבי'
    ],
    '🎾': [
        'כדור טניס',
        ':tennis:',
        ':ball:',
        'Ball',
        'Racket',
        'Racquet',
        ':yellow:',
        'טניס',
        'כדור',
        'מחבט',
        'ספורט'
    ],
    '🥏': [
        'פריזבי',
        ':flying_disk:',
        'Frisbee',
        'דיסק',
        'צלחת מעופפת'
    ],
    '🎳': [
        'כדור באולינג',
        ':bowling:',
        'Pins',
        'Skittles',
        'Ten Pin Bowling',
        'באולינג',
        'כדור',
        'כדורת',
        'משחק',
        'פינים'
    ],
    '🏏': [
        'קריקט',
        ':cricket:',
        'Bat',
        'Ball',
        'כדור',
        'מחבט',
        'משחק',
        'ספורט'
    ],
    '🏑': [
        'הוקי שדה',
        ':field_hockey:',
        'Ball',
        'Stick',
        'הוקי',
        'מחבט',
        'ספורט',
        'שדה'
    ],
    '🏒': [
        'מקל ודיסקית של הוקי קרח',
        ':ice_hockey:',
        'Ball',
        'Stick',
        'הוקי',
        'מחבט',
        'ספורט',
        'קרח'
    ],
    '🥍': [
        'לקרוס',
        ':lacrosse:',
        'Ball',
        'Stick',
        ':red:',
        'כדור',
        'מקל',
        'משחק רשת'
    ],
    '🏓': [
        'פינג פונג',
        ':ping_pong:',
        ':table_tennis:',
        'Table Tennis',
        'Ball',
        'Paddle',
        'טניס שולחן',
        'כדור',
        'מחבט',
        'משחק'
    ],
    '🏸': [
        'בדמינטון',
        ':badminton:',
        'Shuttlecock',
        'Racquet',
        'כדור נוצה',
        'מחבט',
        'רקטה'
    ],
    '🥊': [
        'כפפת אגרוף',
        ':boxing_glove:',
        ':red:',
        'אגרוף',
        'איגרוף',
        'בוקס',
        'כפפה'
    ],
    '🥋': [
        'חליפת אומנויות לחימה',
        ':martial_arts_uniform:',
        ':judo:',
        ':karate:',
        ':kung_fu:',
        'Judo',
        'Karate',
        'Kung fu',
        'אמנויות לחימה',
        'ג’ודו',
        'חגורה שחורה',
        'חליפה',
        'טקוואנדו',
        'ספורט',
        'קראטה'
    ],
    '⛳': [
        'דגל גולף',
        ':flag_in_hole:',
        ':golf_flag:',
        'Golf Flag',
        'גולף',
        'גומה',
        'דגל',
        'משחק'
    ],
    '⛸️': [
        'נעל החלקה על קרח',
        ':ice_skate:',
        'Skating',
        'החלקה',
        'נעל',
        'קרח'
    ],
    '🎣': [
        'חכת דיג',
        ':fishing:',
        'Pole',
        'Fish',
        'Fishing Rod',
        'דג',
        'דיג',
        'דייג',
        'חכה'
    ],
    '🎽': [
        'חולצת ריצה',
        ':running_shirt:',
        'Singlet',
        'Sash',
        'ג׳וגינג',
        'חולצה',
        'ספורט',
        'ריצה'
    ],
    '🎿': [
        'מגלשי סקי',
        ':skis:',
        'Skiing',
        'Boot',
        'מגלשיים',
        'ספורט',
        'סקי',
        'שלג'
    ],
    '🛷': [
        'מִזְחֶלֶת',
        ':sled:',
        'מזחלת',
        'שלג'
    ],
    '🥌': [
        'אבן קרלינג',
        ':curling_stone:',
        'אבן',
        'משחק'
    ],
    '🎯': [
        'פגיעה בול',
        ':direct_hit:',
        'Archery',
        'Bullseye',
        'Darts',
        'בול',
        'בול פגיעה',
        'חץ',
        'מטרה',
        'משחק',
        'קליעה'
    ],
    '🎱': [
        'כדור ביליארד',
        ':pool_8_ball:',
        'Cue Ball',
        'Snooker',
        'Billiards',
        ':black:',
        'ביליארד',
        'כדור',
        'משחק',
        'סנוקר'
    ],
    '🎮': [
        'משחק וידאו',
        ':video_game_controller:',
        ':playstation:',
        ':xbox:',
        'Playstation',
        'Xbox',
        'Gamepad',
        'Wii U',
        'ג׳ויסטיק',
        'וידאו',
        'מחשב',
        'משחק',
        'קונסולה',
        'שלט משחק'
    ],
    '♟️': [
        'פיון בשחמט',
        ':black_chess_pawn:',
        ':black:',
        'פיון',
        'רגלי',
        'שח',
        'שחמט'
    ],
    '🏹': [
        'חץ וקשת',
        ':arch:',
        'Arch',
        'גלגל המזלות',
        'חץ',
        'כלי נשק',
        'קשת'
    ],
    '🥅': [
        'שער כדורגל',
        ':goal_net:',
        'גול',
        'מטרה',
        'שער רשת'
    ],
    '🀄': [
        'דרקון אדום מה-ג׳ונג',
        ':mahjong:',
        'Mahjong',
        'Mahjong Tile',
        '中',
        'Mahjong Tile Red Dragon',
        'אדום',
        'דרקון',
        'דרקון אדום במה-ג׳ונג',
        'מה-ג׳ונג',
        'משחק'
    ],
    '🎴': [
        'קלפי פרחים',
        ':flower_playing_cards:',
        'Deck Of Cards',
        'Hanafuda',
        'Hwatu',
        'Playing Cards',
        'יפני',
        'משחק',
        'קלף'
    ]
};
/*travel and places*/
emojis_language[lang][9] = {
    '🚂': [
        'קטר',
        ':steam_train:',
        'Steam Train',
        'Railway Locomotive',
        'מנוע',
        'קיטור',
        'רכבת',
        'תחבורה'
    ],
    '🚃': [
        'קרון רכבת',
        ':railway_car:',
        'Railcar',
        'Railroad Car',
        'Railway Carriage',
        'Railway Wagon',
        'חשמלית',
        'טרוליבוס',
        'מכונית',
        'נסיעה',
        'רכבת'
    ],
    '🚄': [
        'רכבת מהירה',
        ':high_speed_train:',
        'מהירות גבוהה',
        'רכבת',
        'שינקנסן'
    ],
    '🚅': [
        'רכבת מהירה עם חרטום בצורת קליע',
        ':bullet_train:',
        'Shinkansen',
        'High-Speed Train with Bullet Nose',
        'מהירה',
        'מהירות',
        'רכבת',
        'תחבורה'
    ],
    '🚆': [
        'רכבת',
        ':train:',
        'פסי רכבת',
        'תחבורה',
        'תחבורה ציבורית'
    ],
    '🚇': [
        'רכבת תחתית',
        ':underground:',
        'Tube',
        'Metro',
        'Subway',
        'מטרו',
        'סאבוויי',
        'תחבורה'
    ],
    '🚈': [
        'רכבת קלה',
        ':light_rail:',
        'Train',
        'חדפס',
        'קלה',
        'רכבת',
        'תחבורה'
    ],
    '🚊': [
        'חשמלית',
        ':tram:',
        'רכבת',
        'תחבורה'
    ],
    '🚝': [
        'רכבת עילית',
        ':monorail:',
        'Train',
        'עילית',
        'רכבת',
        'תחבורה'
    ],
    '🚞': [
        'רכבת בהרים',
        ':mountain_railway:',
        'Funicular',
        'Train And Mountain',
        'הרים',
        'רכבת',
        'רכבת הררית',
        'תחבורה'
    ],
    '🚋': [
        'קרון חשמלית',
        ':tram_car:',
        'חשמלית',
        'קרון',
        'רכבת',
        'תחבורה'
    ],
    '🚌': [
        'אוטובוס',
        ':bus:',
        'Coach',
        'כלי תחבורה',
        'תחבורה',
        'תחבורה ציבורית'
    ],
    '🚍': [
        'אוטובוס מלפנים',
        ':front_of_bus:',
        'Front Of Bus',
        'אוטובוס',
        'כלי תחבורה',
        'תחבורה',
        'תחבורה ציבורית'
    ],
    '🚎': [
        'אוטובוס חשמלי',
        ':trolleybus:',
        'Electical Bus',
        'אוטובוס',
        'חשמלי',
        'טראם',
        'טרולי',
        'תחבורה'
    ],
    '🚐': [
        'מיניבוס',
        ':minibus:',
        'Minivan',
        'People-Mover',
        'ואן',
        'כלי תחבורה',
        'מונית שירות',
        'תחבורה'
    ],
    '🚑': [
        'אמבולנס',
        ':ambulance:',
        'הצלה',
        'חירום',
        'מגן דוד אדום',
        'מד״א'
    ],
    '🚒': [
        'כבאית',
        ':fire_engine:',
        'Fire Department',
        'Fire Truck',
        'הצלה',
        'חירום',
        'כיבוי אש',
        'מכבי אש',
        'שריפה'
    ],
    '🚓': [
        'ניידת משטרה',
        ':police_car:',
        'Cop Car',
        'Side Of Police Car',
        'חירום',
        'משטרה',
        'ניידת',
        'פשע'
    ],
    '🚔': [
        'ניידת משטרה מלפנים',
        ':front_of_police_car:',
        'Front of Police Car',
        'Cop Car',
        'הצלה',
        'חירום',
        'משטרה',
        'ניידת',
        'פשע',
        'רכב חירום'
    ],
    '🚕': [
        'מונית',
        ':taxi:',
        'New York Taxi',
        'Side Of Taxi',
        'טקסי',
        'כלי תחבורה',
        'תחבורה',
        'תחבורה ציבורית'
    ],
    '🚖': [
        'מונית מלפנים',
        ':front_of_taxi:',
        'Oncoming Taxi',
        'Front of Taxi',
        'מונית',
        'תחבורה'
    ],
    '🚗': [
        'מכונית',
        ':car:',
        'Red Car',
        'Side Of Car',
        'Car',
        'אוטו',
        'ניסע',
        'רכב',
        'תחבורה'
    ],
    '🚘': [
        'מכונית מלפנים',
        ':front_of_car:',
        'Red Car',
        'Front Of Car',
        'אוטו',
        'מכונית',
        'מכונית מקדימה',
        'רכב',
        'תחבורה'
    ],
    '🚚': [
        'משאית',
        ':lorry:',
        'Lorry',
        'ואן',
        'משלוח',
        'רכב מסחרי',
        'תחבורה'
    ],
    '🚛': [
        'משאית מפרקית',
        ':articulated_lorry:',
        'Green Truck',
        'העברות',
        'טנדר',
        'מובילים',
        'משאית',
        'משאית קטנה',
        'סמי'
    ],
    '🚜': [
        'טרקטור',
        ':tractor:',
        'Farm',
        'כלי רכב'
    ],
    '🛻': [
        'טנדר',
        ':pickup_truck:',
        'אוטו',
        'כלי רכב',
        'מכונית',
        'משאית קטנה',
        'צעצוע',
        'תחבורה'
    ],
    '🏎️': [
        'מכונית מירוץ',
        ':racing_car:',
        'F1',
        'Formula One',
        'Race Car',
        'מירוץ',
        'מכונית',
        'מרוץ',
        'פורמולה'
    ],
    '🏍️': [
        'אופנוע',
        ':motorbike:',
        'Motorcycle',
        'דו גלגלי',
        'דו-גלגלי',
        'כלי רכב',
        'תחרות'
    ],
    '🛵': [
        'קטנוע',
        ':motor_scooter:',
        'Vespa',
        'Motor Bike',
        'וספה'
    ],
    '🛺': [
        'ריקשה ממונעת',
        ':auto_rickshaw:',
        'Tuk Tuk',
        'אוטו ריקשה',
        'טוק טוק',
        'טוק-טוק'
    ],
    '🚲': [
        'אופניים',
        ':bike:',
        'Bike',
        'אפניים',
        'דו גלגלי',
        'כלי רכב'
    ],
    '🛴': [
        'קורקינט',
        ':kick_scooter:'
    ],
    '⛵': [
        'סירת מפרש',
        ':sailboat:',
        'Dinghy',
        'Yacht',
        'יאכטה',
        'ים',
        'מפרש',
        'מפרשית',
        'סירה'
    ],
    '🚤': [
        'סירת מירוץ',
        ':speedboat:',
        'Motorboat',
        'Powerboat',
        'הפלגה',
        'ים',
        'מירוץ',
        'סירה'
    ],
    '🛳️': [
        'ספינת נוסעים',
        ':passenger_ship:',
        'נוסעים',
        'ספינה',
        'קרוז',
        'שיט',
        'שיט תענוגות'
    ],
    '⛴️': [
        'מעבורת',
        ':ferry:',
        'אוניה',
        'אונייה',
        'אניה',
        'נוסעים',
        'ספינה'
    ],
    '🛥️': [
        'סירת מנוע',
        ':motor_boat:',
        'יאכטה',
        'מנוע',
        'סירה',
        'סירת פאר',
        'קרוז'
    ],
    '🚢': [
        'ספינה',
        ':cruise_ship:',
        'אוניה',
        'אונייה',
        'כלי שיט',
        'קרוז',
        'שיט תענוגות'
    ],
    '✈️': [
        'מטוס',
        ':airplane:',
        'Aeroplane',
        'אווירון',
        'ג׳מבו',
        'טיסה'
    ],
    '🌁': [
        'מזג אוויר ערפילי',
        ':foggy:',
        'Travel',
        'fog',
        'מזג אוויר',
        'ערפל'
    ],
    '🌉': [
        'גשר בלילה',
        ':bridge_at_night:',
        'Travel',
        'at',
        'bridge',
        'night',
        'גשר',
        'לילה',
        'עיר'
    ],
    '🚙': [
        'ג׳יפ',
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
        '4 על 4',
        '4*4',
        'רכב',
        'תחבורה'
    ],
    '🛩️': [
        'מטוס קטן',
        ':small_airplane:',
        'Small Aeroplane',
        'טיסה',
        'מטוס קל'
    ],
    '🚁': [
        'מסוק',
        ':helicopter:',
        'הליקופטר',
        'כלי תעופה'
    ],
    '🚟': [
        'רכבל',
        ':suspension_railway:',
        'כבל',
        'כלי רכב',
        'כלי תחבורה',
        'תלוי'
    ],
    '🚠': [
        'קרון רכבל',
        ':mountain_cableway:',
        'סקי',
        'רכבל'
    ],
    '🚡': [
        'קרון רכבל קטן',
        ':aerial_tramway:',
        'Cable Car',
        'Gondola',
        'Ropeway',
        'רכבל'
    ],
    '🛰️': [
        'לוויין',
        ':satellite:',
        'חלל'
    ],
    '🚀': [
        'טיל',
        ':rocket:',
        'Space Shuttle',
        'חלל',
        'רקטה'
    ],
    '🛸': [
        'צלחת מעופפת',
        ':flying_saucer:',
        'UFO',
        'חוצן',
        'חוצנים',
        'חייזרים',
        'עב״מ'
    ],
    '🚉': [
        'תחנה',
        ':train_station:',
        'Train Platform',
        'רכבת',
        'תחבורה',
        'תחנת רכבת'
    ],
    '🚏': [
        'תחנת אוטובוס',
        ':bus_stop:',
        'אוטובוס',
        'תחבורה',
        'תחנה',
        'תמרור'
    ],
    '🛣️': [
        'כביש מהיר',
        ':motorway:',
        'Road',
        'Highway',
        'Interstate',
        'אוטוסטרדה',
        'בינעירוני',
        'כביש',
        'מהיר'
    ],
    '🛤️': [
        'מסילת רכבת',
        ':railway_track:',
        'מסילה',
        'רכבת'
    ],
    '🛫': [
        'מטוס ממריא',
        ':airplane_departure:',
        'Taking Off',
        'המראה',
        'המראות',
        'המראנו',
        'חופשה',
        'מטוס',
        'ממריא'
    ],
    '🛬': [
        'מטוס נוחת',
        ':airplane_arrival:',
        'Airplane Arriving',
        'Landing',
        'אווירון',
        'בנחיתה',
        'מטוס',
        'נוחת',
        'נוחתים',
        'נחיתה'
    ],
    '🗾': [
        'מפת יפן',
        ':map_of_japan:',
        'יפן',
        'מפה'
    ],
    '⛰️': [
        'הר',
        ':mountain:',
        'גבוה'
    ],
    '🛘': [
        'מפולת',
        ':landslide:',
        'avalanche',
        'danger',
        'disaster',
        'earthquake',
        'mountain',
        'mudslide',
        'rocks',
        'אסון',
        'הר',
        'מפולת בוץ',
        'מפולת שלגים',
        'סכנה',
        'סלעים',
        'רעידת אדמה'
    ],
    '🏔️': [
        'הר עם פסגה מושלגת',
        ':snow_capped_mountain:',
        'גבוה',
        'הר',
        'פסגות',
        'קר',
        'שלג'
    ],
    '🌋': [
        'הר געש',
        ':volcano:',
        'התפרצות',
        'לבה'
    ],
    '🗻': [
        'הר פוג׳י',
        ':mount_fuji:',
        'Fuji-san',
        'הר געש',
        'יפן',
        'פוג׳י'
    ],
    '🏕️': [
        'מחנאות',
        ':camping:',
        'Campsite',
        'אוהל',
        'טיול',
        'מחנה',
        'קמפינג'
    ],
    '🏖️': [
        'חוף עם שמשיה',
        ':beach_with_umbrella:',
        'חוף',
        'חופשה',
        'ים',
        'קיץ',
        'שמשיה'
    ],
    '🏜️': [
        'מדבר',
        ':desert:',
        'חם',
        'יבש',
        'צחיח',
        'קקטוס'
    ],
    '🏝️': [
        'אי בודד',
        ':desert_island:',
        'דקל',
        'הישרדות',
        'חופש',
        'ים'
    ],
    '🏞️': [
        'שמורת טבע',
        ':national_park:',
        'טבע',
        'טיול',
        'פארק'
    ],
    '🏟️': [
        'איצטדיון',
        ':stadium:',
        'Grandstand',
        'Sport Stadium',
        'אצטדיון',
        'ספורט'
    ],
    '🏛️': [
        'מבנה קלאסי',
        ':classical_building:',
        'Greek',
        'Rome',
        'אקרופוליס',
        'ארכיאולוגיה',
        'בניין',
        'העת העתיקה',
        'יוון העתיקה',
        'מבנה',
        'קלאסי'
    ],
    '🏗️': [
        'עבודות בניין',
        ':building_construction:',
        'Crane',
        'בנייה',
        'בניין',
        'מנוף',
        'עבודות',
        'עגורן'
    ],
    '🧱': [
        'לבנה',
        ':brick:',
        'Construction',
        'bricks',
        'clay',
        'mortar',
        'wall',
        'בלוקים',
        'בריק',
        'חומה',
        'לבנים',
        'מלט',
        'קירות'
    ],
    '🏘️': [
        'בתים',
        ':houses_building:',
        'Group of Houses',
        'בית',
        'מבנים',
        'שכונה'
    ],
    '🏚️': [
        'בית מוזנח',
        ':old_house:',
        'Abandoned House',
        'Old House',
        'Haunted House',
        'ישן',
        'מוזנח',
        'נטוש'
    ],
    '🏠': [
        'בית',
        ':home:',
        'House Building',
        'בית פרטי',
        'בניין',
        'וילה',
        'מבנה',
        'צמוד קרקע',
        'קוטג׳'
    ],
    '🏡': [
        'בית עם גינה',
        ':house_with_garden:',
        'House And Tree',
        'בית',
        'בית פרטי',
        'גינה',
        'וילה',
        'צמוד קרקע',
        'קוטג׳'
    ],
    '🏢': [
        'בניין משרדים',
        ':office_building:',
        'City Building',
        'High-Rise Building',
        'בניין',
        'משרדים'
    ],
    '🏣': [
        'בית דואר ביפן',
        ':japanese_post_office:',
        'Japanese Postal Mark',
        'בניין',
        'דואר יפן',
        'יפן'
    ],
    '🏤': [
        'בית דואר',
        ':european_post_office:',
        'European Post Office',
        'בניין',
        'דואר',
        'סניף דואר'
    ],
    '🏥': [
        'בית חולים',
        ':hospital:',
        'ER',
        'A&E',
        'Emergency Room',
        'Accident And Emergency',
        'Red Cross',
        'Medical',
        'רופא',
        'רפואה'
    ],
    '🏦': [
        'בנק',
        ':bank:',
        'BK',
        'Bakkureru',
        'Bank Branch',
        'בניין'
    ],
    '🏨': [
        'בית מלון',
        ':hotel:',
        'Accommodation',
        'H Building',
        'מלון',
        'מלונאות',
        'מלונות'
    ],
    '🏩': [
        'מלון אהבה',
        ':love_hotel:',
        'Love Heart Hotel',
        'אהבה',
        'בית מלון',
        'מלון'
    ],
    '🏪': [
        'חנות נוחות',
        ':convenience_store:',
        '24-Hour Store',
        '7-Eleven',
        'Corner Shop',
        'Kwik-E-Mart',
        '24 שעות',
        'חנות',
        'מכולת',
        'פיצוציה'
    ],
    '🏫': [
        'בית ספר',
        ':school:',
        'Clock Tower',
        'Elementary High Middle',
        'בניין',
        'לימודים',
        'מבנה'
    ],
    '🏬': [
        'כלבו',
        ':department_store:',
        'Shopping Center',
        'Shop',
        'חנות',
        'סופר',
        'קניון',
        'קניות'
    ],
    '🏭': [
        'מפעל',
        ':factory:',
        'Industrial',
        'Industry',
        'Pollution',
        'Smog',
        'בית חרושת',
        'ייצור',
        'עבודה',
        'תעשייה'
    ],
    '🏯': [
        'טירה יפנית',
        ':japanese_castle:',
        'Fortress',
        'אחוזה יפנית',
        'ארמון',
        'טירה',
        'יפן'
    ],
    '🏰': [
        'טירה',
        ':european_castle:',
        'Turrets',
        'ארמון',
        'טירה אירופית'
    ],
    '💒': [
        'חתונה',
        ':church_heart:',
        'Church Wedding',
        'Marriage',
        'אהבה',
        'אולם',
        'אירוע',
        'רומנטיקה'
    ],
    '🗼': [
        'מגדל טוקיו',
        ':tokyo_tower:',
        'Eiffel Tower',
        'Red Tower',
        'טוקיו',
        'מגדל'
    ],
    '🗽': [
        'פסל החירות',
        ':statue_of_liberty:',
        'New York',
        'אמריקה',
        'ניו יורק',
        'ניו-יורק'
    ],
    '⛪': [
        'כנסייה',
        ':church_building:',
        'Cross',
        'דת',
        'נוצרי',
        'נצרות'
    ],
    '🕌': [
        'מסגד',
        ':mosque:',
        'Domed Roof',
        'Minaret',
        'איסלם',
        'דת',
        'מוסלמי'
    ],
    '🛕': [
        'מקדש הינדי',
        ':hindu_temple:',
        'דת',
        'הודו',
        'הינדואיזם',
        'מקדש'
    ],
    '🕍': [
        'בית כנסת',
        ':synagogue:',
        'Jewish',
        'Synagog',
        'Temple',
        'דת',
        'יהדות',
        'יהודי'
    ],
    '⛩️': [
        'מקדש שינטו',
        ':shinto_shrine:',
        'Kami-no-michi',
        'דת',
        'יפן',
        'מקדש',
        'שינטו'
    ],
    '🕋': [
        'כעבה',
        ':kaaba:',
        'Mecca',
        'איסלם',
        'דת',
        'חאג׳',
        'מוסלמי',
        'מכה'
    ],
    '🏙️': [
        'נוף עירוני',
        ':cityscape:',
        'בניינים',
        'גורדי שחקים',
        'מבנים',
        'מגדלים',
        'עיר'
    ],
    '⛱️': [
        'שמשיה',
        ':beach_umbrella:',
        'Beach Umbrella',
        'חוף',
        'ים',
        'צל',
        'קיץ'
    ],
    '🌄': [
        'זריחה בהרים',
        ':sunrise_over_mountains:',
        'Morning',
        'Sunrise',
        'בוקר',
        'הרים',
        'זריחה',
        'נוף'
    ],
    '🌅': [
        'זריחה',
        ':sunrise:',
        ':sunset:',
        'Sunset',
        'בוקר',
        'ים',
        'שמש'
    ],
    '🌆': [
        'נוף עירוני בשעת בין-ערביים',
        ':cityscape_at_dusk:',
        'Orange Sky City',
        'Dusk City',
        'בין-ערביים',
        'בניינים',
        'גורדי שחקים',
        'מגדלים',
        'עיר',
        'שקיעה'
    ],
    '🌇': [
        'שקיעה',
        ':sunset_over_buildings:',
        'City Sunset',
        'בניינים',
        'גורדי שחקים',
        'מגדלים',
        'עיר',
        'ערב',
        'שמש'
    ],
    '🌃': [
        'לילה עם כוכבים',
        ':night_with_stars:',
        'City At Night',
        'Starry Night',
        'בניינים',
        'גורדי שחקים',
        'לילה',
        'עיר'
    ],
    '🗿': [
        'פסל מאיי הפסחא',
        ':moai:',
        'Easter Island Statue',
        'Human Rock Carving',
        'Moyai Statue',
        'איי הפסחא',
        'פנים',
        'פסל',
        'פרה היסטורי',
        'פרצוף'
    ],
    '🌠': [
        'כוכב שביט',
        ':shooting_star:',
        'When You Wish Upon A Star',
        'Meteoroid',
        'חלל',
        'כוכב',
        'כוכב נופל',
        'שביט'
    ],
    '🌌': [
        'שביל החלב',
        ':milky_way:',
        'Galaxy',
        'Night Sky',
        'Space',
        'Stars',
        'Universe',
        'אסטרונומיה',
        'חלל',
        'כוכבים',
        'שמיים'
    ],
    '🎑': [
        'טקס ירח',
        ':moon_viewing_ceremony:',
        'Grass, Dumplings and Moon',
        'Harvest Moon',
        'Mid-Autumn Festival',
        'Tsukimi',
        'חג',
        'חגיגה',
        'טקס',
        'יפני',
        'ירח'
    ],
    '🛖': [
        'בקתה',
        ':hut:',
        'ביקתה',
        'ביתן עגול',
        'יורט',
        'צריף'
    ],
    '🎢': [
        'רכבת הרים',
        ':roller_coaster:',
        'Rollercoaster',
        'Theme Park',
        'לונה פארק'
    ],
    '🛝': [
        'מגלשה',
        ':playground_slide:',
        'Baby',
        'Children',
        'גן משחקים',
        'גן שעשועים',
        'מגלשות',
        'משחקי ילדים'
    ]
};
/*technologies (smartphones, laptops, etc.) and office*/
emojis_language[lang][10] = {
    '⌚': [
        'שעון יד',
        ':watch:',
        'Timepiece',
        'Apple Watch',
        'יד',
        'שעון'
    ],
    '⏰': [
        'שעון מעורר',
        ':alarm_clock:',
        'מעורר',
        'שעון'
    ],
    '⏱️': [
        'שעון עצר',
        ':stopwatch:',
        'סטופר',
        'עצר',
        'שעון'
    ],
    '⏲️': [
        'טיימר',
        ':timer_clock:',
        'בישול',
        'זמן קצוב',
        'שעון'
    ],
    '🕰️': [
        'שעון דקורטיבי',
        ':mantelpiece_clock:',
        'דקורטיבי',
        'שעון'
    ],
    '🧭': [
        'מצפן',
        ':compass:',
        'התמצאות',
        'כיוון',
        'מגנטי',
        'ניווט',
        'צפון'
    ],
    '🕹️': [
        'ג׳ויסטיק',
        ':joystick:',
        'מחשב',
        'משחק',
        'משחקי וידאו'
    ],
    '🎙️': [
        'מיקרופון אולפן',
        ':studio_microphone:',
        'אולפן',
        'הקלטה',
        'מוזיקה',
        'מיקרופון',
        'שירה'
    ],
    '🎚️': [
        'מחוון עוצמת קול',
        ':level_slider:',
        'מחוון',
        'סאונד',
        'סליידר',
        'עוצמה',
        'צליל',
        'קול',
        'רמה'
    ],
    '🎛️': [
        'כפתורי עוצמת קול',
        ':control_knobs:',
        'ווליום',
        'כפתורים',
        'מוזיקה',
        'מוסיקה',
        'סינתי',
        'עוצמת קול',
        'שליטה'
    ],
    '📻': [
        'רדיו',
        ':radio:',
        'Digital Radio',
        'Wireless',
        'מוזיקה',
        'מוסיקה'
    ],
    '📱': [
        'טלפון נייד',
        ':mobile_phone:',
        'Smartphone',
        'iPhone',
        'Cell Phone',
        'Device',
        'טלפון',
        'נייד',
        'סלולרי'
    ],
    '📲': [
        'טלפון נייד עם חץ',
        ':phone_call:',
        'Phone Call',
        'Pointing To Phone',
        'חץ',
        'טלפון',
        'נייד',
        'סלולרי',
        'שיחה נכנסת'
    ],
    '☎️': [
        'טלפון רגיל',
        ':rotary_phone:',
        'Rotary Phone',
        ':red:',
        'דבר איתי',
        'דברי איתי',
        'טלפון',
        'לחייג',
        'לצלצל',
        'שיחה'
    ],
    '📞': [
        'שפופרת טלפון',
        ':phone:',
        'Handset',
        'Phone',
        ':black:',
        'Device',
        'אפרכסת',
        'בשיחה',
        'טלפון',
        'שיחה',
        'שפופרת'
    ],
    '📟': [
        'איתורית',
        ':pager:',
        'Beeper',
        'Bleeper',
        'ביפר',
        'זימונית'
    ],
    '📠': [
        'מכשיר פקס',
        ':fax_machine:',
        'Facsimile',
        'Fax',
        'פקס',
        'פקסימיליה'
    ],
    '🔋': [
        'סוללה',
        ':battery:',
        'AA Battery',
        'Phone Battery',
        'בטריה',
        'טעינה',
        'לטעון',
        'מצבר'
    ],
    '🔌': [
        'תקע חשמלי',
        ':power_cable:',
        'AC Adaptor',
        'Power Cable',
        'Power Plug',
        'חשמל',
        'מתח',
        'תקע'
    ],
    '💻': [
        'מחשב נייד',
        ':laptop:',
        ':computer:',
        'Notebook',
        'Personal Computer',
        'PC',
        'MacBook',
        'Surface',
        'Device',
        'אישי',
        'לפטופ',
        'מחשב',
        'נייד',
        'פי סי'
    ],
    '🖥️': [
        'מחשב שולחני',
        ':desktop_computer:',
        ':computer:',
        'iMac',
        'PC',
        'Device',
        'מחשב',
        'מסך',
        'נייח'
    ],
    '🖨️': [
        'מדפסת',
        ':printer:',
        'Device',
        'מחשב'
    ],
    '⌨️': [
        'מקלדת',
        ':keyboard:',
        ':computer_keyboard:',
        'לוח מקשים',
        'מחשב'
    ],
    '🖱️': [
        'עכבר למחשב',
        ':computer_mouse:',
        'Three Button Mouse',
        'מחשב',
        'עכבר'
    ],
    '🖲️': [
        'גלגלת עכבר',
        ':trackball:',
        'גלגלת',
        'מחשב',
        'עכבר'
    ],
    '💽': [
        'דיסק',
        ':blu_ray:',
        'Minidisc',
        'CD',
        'DVD',
        'Blu-ray',
        'BD',
        'אופטי',
        'דיסק קשיח',
        'מחשב',
        'מינידיסק',
        'תקליטור'
    ],
    '💾': [
        'דיסקט',
        ':floppy_disk:',
        '3.5″ Disk',
        'Disk',
        'מחשב',
        'פלופי'
    ],
    '💿': [
        'דיסק אופטי',
        ':cd:',
        'CD',
        'CD-ROM',
        'Compact Disc',
        'אופטי',
        'דיסק',
        'מחשב',
        'תקליטור'
    ],
    '📀': [
        'Dvd',
        'DVD-ROM',
        ':dvd:',
        'DVD Video',
        'אופטי',
        'דיסק',
        'מחשב',
        'תקליטור'
    ],
    '🎥': [
        'מצלמת קולנוע',
        ':movie_camera:',
        'Film Camera',
        'Hollywood',
        'Movie',
        'מסרטה',
        'מצלמה',
        'סרט',
        'פילם',
        'צילום',
        'קולנוע'
    ],
    '🎞️': [
        'פילם',
        ':film_frames:',
        'סרט',
        'צילום',
        'קולנוע'
    ],
    '📽️': [
        'מקרן קולנוע',
        ':film_projector:',
        'וידאו',
        'מסרטה',
        'מקרן',
        'סרט',
        'קולנוע'
    ],
    '📺': [
        'טלוויזיה',
        ':tv:',
        'TV',
        'וידאו',
        'מסך'
    ],
    '📷': [
        'מצלמה',
        ':digital_camera:',
        'וידאו',
        'מצלמת כיס',
        'צילום'
    ],
    '📸': [
        'מצלמה עם פלאש',
        ':camera_flash:',
        'הבזק',
        'לצלם',
        'מבזק',
        'מצלמה',
        'פלאש',
        'צילום'
    ],
    '📹': [
        'מצלמת וידאו',
        ':video_camera:',
        'Camcorder',
        'וידאו',
        'מצלמה',
        'צילום'
    ],
    '📼': [
        'קלטת וידאו',
        ':vhs:',
        'VHS',
        'VCR',
        'Video Tape',
        'Videocassette',
        'וידאו',
        'קלטת',
        'קסטה'
    ],
    '💳': [
        'כרטיס אשראי',
        ':credit_card:',
        'Debit Card',
        'AMEX',
        'Diners Club',
        'American Express',
        'Mastercard',
        'VISA Card',
        'אשראי',
        'כסף',
        'כרטיס',
        'תשלום'
    ],
    '📧': [
        'אימייל',
        ':email:',
        'Email',
        'דוא״ל',
        'דואר',
        'דואר אלקטרוני',
        'מכתב',
        'מעטפה'
    ],
    '📨': [
        'מעטפה נכנסת',
        ':incoming_envelope:',
        'Envelope With Lines',
        'Fast Envelope',
        'אימייל',
        'דוא״ל נכנס',
        'דואר',
        'מכתב',
        'מעטפה',
        'נכנס',
        'קבלה'
    ],
    '📩': [
        'מעטפה עם חץ',
        ':insert_in_envelope:',
        'Down Arrow Envelope',
        'Insert In Envelope',
        'אימייל',
        'דוא״ל',
        'דואר אלקטרוני',
        'חץ',
        'מכתב',
        'מעטפה',
        'נשלח'
    ],
    '📤': [
        'מגש דואר יוצא',
        ':outbox_tray:',
        'דואר',
        'יוצא',
        'מגש',
        'מכתב',
        'נשלח',
        'תיבה'
    ],
    '📥': [
        'מגש דואר נכנס',
        ':inbox_tray:',
        'דואר',
        'מגש',
        'מכתב',
        'נכנס',
        'קבלה',
        'תיבה'
    ],
    '📮': [
        'תיבת דואר',
        ':postbox:',
        'דואר',
        'מכתב'
    ],
    '📁': [
        'תיקיית מסמכים',
        ':file_folder:',
        'Folder',
        'Directory',
        'Closed File Folder',
        'מסמכים',
        'תיקייה'
    ],
    '📂': [
        'תיקיית מסמכים פתוחה',
        ':open_file_folder:',
        'Directory',
        'מסמכים',
        'פתוחה',
        'תיקיה',
        'תיקייה'
    ],
    '🗂️': [
        'כרטסת עם חוצצים',
        ':card_index_dividers:',
        'חוצצים',
        'כרטיסיות',
        'כרטסת'
    ],
    '📅': [
        'לוח שנה',
        ':calendar:',
        'July 17',
        'World Emoji Day',
        'יומן',
        'תאריך'
    ],
    '🗓️': [
        'לוח שנה עם ספירלה',
        ':spiral_calendar_pad:',
        'לוח שנה',
        'ספירלה'
    ],
    '📆': [
        'לוח שנה לתלישת דפים',
        ':day_calendar:',
        'Day Calendar',
        'Desk Calendar',
        'יומן',
        'לוח שנה',
        'תאריך'
    ],
    '📈': [
        'גרף עולה',
        ':increasing_chart:',
        'Positive Chart',
        'Up Pointing Graph',
        'Chart with Upwards Trend',
        'גידול',
        'גרף',
        'למעלה',
        'מגמה',
        'נתונים',
        'עולה',
        'תרשים'
    ],
    '📉': [
        'גרף יורד',
        ':decreasing_chart:',
        'Negative Chart',
        'Down Pointing Graph',
        'Chart with Downwards Trend',
        'גרף',
        'יורד',
        'ירידה',
        'מגמה',
        'תרשים'
    ],
    '📊': [
        'תרשים עמודות',
        ':bar_chart:',
        'Bar Graph',
        'גרף',
        'נתונים',
        'עמודות',
        'תרשים'
    ],
    '📌': [
        'נעץ',
        ':pushpin:',
        'Thumb Tack',
        ':red:',
        'סיכה'
    ],
    '📋': [
        'לוח כתיבה',
        ':clipboard:',
        'כתיבה',
        'לוח',
        'משימות',
        'רשימה'
    ],
    '📍': [
        'סיכה',
        ':round_pushpin:',
        'Dropped Pin',
        'Map Pin',
        'Pin',
        'Red Pin',
        ':red:',
        'מיקום',
        'נעץ'
    ],
    '📎': [
        'אטב נייר',
        ':paperclip:',
        'Clippy',
        'מהדק'
    ],
    '📏': [
        'סרגל',
        ':straight_ruler:',
        'ישר',
        'למדוד',
        'מדידה'
    ],
    '📐': [
        'סרגל משולש',
        ':triangular_ruler:',
        'Triangle Ruler',
        'הנדסה',
        'משולש',
        'סרגל'
    ],
    '✂️': [
        'מספריים',
        ':scissors:',
        'Cutting',
        'גזירה',
        'יצירה',
        'לגזור'
    ],
    '✏️': [
        'עיפרון',
        ':pencil:',
        'Lead Pencil',
        'כלי כתיבה',
        'לכתוב',
        'עפרון',
        'עפרונות'
    ],
    '✒️': [
        'עט ציפורן שחור',
        ':black_nib:',
        'Pen Nib',
        'Fountain Pen',
        'דיו',
        'עט',
        'עט נובע',
        'ציפורן'
    ],
    '🖋️': [
        'עט נובע',
        ':fountain_pen:',
        'Lower Left Fountain Pen',
        'נובע',
        'עט'
    ],
    '🖊️': [
        'עט',
        ':pen:',
        'Lower Left Ballpoint Pen',
        'Ballpoint Pen',
        'כדורי'
    ],
    '🖌️': [
        'מכחול',
        ':paintbrush:',
        'Brush',
        'Lower Left Paintbrush',
        'ציור'
    ],
    '🖍️': [
        'צבע פנדה',
        ':crayon:',
        'Lower Left Crayon',
        'פנדה',
        'צבע',
        'ציור',
        'קריון'
    ],
    '📝': [
        'פתק תזכורת',
        ':memo:',
        'Memorandum',
        'Note',
        'Pencil And Paper',
        'עיפרון'
    ],
    '🗑️': [
        'סל ניירות',
        ':wastepaper_basket:',
        'Garbage Can',
        'Rubbish Bin',
        'Trash Can',
        'אשפה',
        'סל',
        'פח'
    ],
    '📡': [
        'צלחת לוויין',
        ':satellite_antenna:',
        'אנטנה',
        'לוויין',
        'צלחת',
        'תקשורת'
    ],
    '🔭': [
        'טלסקופ',
        ':telescope:',
        'Stargazing',
        'כוכבים',
        'מדע',
        'מחקר',
        'מצפה כוכבים',
        'צפייה'
    ],
    '🔬': [
        'מיקרוסקופ',
        ':microscope:',
        'Magnify',
        'Science',
        'מדע',
        'מחקר'
    ],
    '📭': [
        'תיבת דואר פתוחה עם דגלון למטה',
        ':open_mailbox_lowered:',
        'דואר',
        'פתוחה',
        'תיבת דואר'
    ],
    '📬': [
        'תיבת דואר פתוחה עם דגלון למעלה',
        ':open_mailbox_raised:',
        'Open Mailbox',
        'דואר',
        'פתוחה',
        'תיבת דואר'
    ],
    '📪': [
        'תיבת דואר סגורה עם דגלון למטה',
        ':closed_mailbox_lowered:',
        'דואר',
        'סגורה',
        'תיבת דואר'
    ],
    '📫': [
        'תיבת דואר סגורה עם דגלון למעלה',
        ':closed_mailbox_raised:',
        'דואר',
        'סגורה',
        'תיבת דואר'
    ],
    '📰': [
        'עיתון',
        ':newspaper:',
        'חדשות',
        'תקשורת'
    ],
    '🗞️': [
        'עיתון מגולגל',
        ':rolled_up_newspaper:',
        'Newspaper Delivery',
        'חדשות',
        'מגולגל',
        'עיתון'
    ],
    '📄': [
        'דף עם הפנים כלפי מעלה',
        ':printed_page:',
        'Printed Page',
        'דף',
        'דף כתוב',
        'מסמך',
        'נייר'
    ],
    '📜': [
        'מגילה',
        ':scroll:',
        'Degree',
        'Parchment',
        'נייר',
        'קלף'
    ],
    '📃': [
        'דף עם קצה מגולגל',
        ':curled_page:',
        'Curled Page',
        'Curly Page',
        'דף',
        'מגולגל',
        'מסמך',
        'נייר'
    ],
    '📓': [
        'מחברת',
        ':notebook:',
        'Black And White Book',
        'יומן',
        'ספרון'
    ],
    '📔': [
        'מחברת עם כריכה מעוטרת',
        ':notebook_decorative_cover:',
        'יומן',
        'כריכה',
        'כתיבה',
        'מחברת',
        'ספר'
    ],
    '📕': [
        'ספר סגור',
        ':closed_book:',
        'Red Book',
        'Red Textbook',
        ':red:',
        'לימודים',
        'סגור',
        'ספר'
    ],
    '📖': [
        'ספר פתוח',
        ':open_book:',
        'Book',
        'Novel',
        'ספר',
        'פתוח',
        'קורא'
    ],
    '📗': [
        'ספר ירוק',
        ':green_book:',
        'Green Textbook',
        ':green:',
        'ירוק',
        'ספר'
    ],
    '📘': [
        'ספר כחול',
        ':blue_book:',
        'Blue Textbook',
        ':blue:',
        'כחול',
        'ספר'
    ],
    '📙': [
        'ספר כתום',
        ':orange_book:',
        'Orange Textbook',
        ':orange:',
        'כתום',
        'לקרוא',
        'ספר',
        'ספריה',
        'קריאה'
    ],
    '📚': [
        'ספרים',
        ':books:',
        'Pile Of Books',
        'Stack Of Books',
        'לימודים',
        'ספר',
        'קריאה'
    ],
    '🗳️': [
        'קלפי עם פתק הצבעה',
        ':ballot_box:',
        'Vote Box',
        'Voting',
        'בחירות',
        'הצבעה',
        'פתק',
        'קלפי'
    ],
    '🗄️': [
        'מגירות מסמכים',
        ':file_cabinet:',
        'Filing Cabinet',
        'ארון',
        'מגירות',
        'מסמכים',
        'תיוק'
    ],
    '🗃️': [
        'קופסת תיוק כרטיסיות',
        ':card_file_box:',
        'כרטיסיות',
        'קופסה',
        'תיוק'
    ],
    '🖇️': [
        'אטבי נייר מחוברים',
        ':linked_paperclips:',
        ':gray:',
        ':grey:',
        'אטבי נייר',
        'מהדקים',
        'מחוברים'
    ]
};
/*clothes and accessories*/
emojis_language[lang][11] = {
    '👣': [
        'טביעות רגל',
        ':footprints:',
        'Feet',
        'Footsteps',
        'כפות רגליים',
        'עקבות'
    ],
    '👓': [
        'משקפיים',
        ':glasses:',
        'Eveyglasses',
        'עיניים'
    ],
    '🕶️': [
        'משקפי שמש',
        ':sunglasses:',
        'משקפיים',
        'שמש'
    ],
    '🥽': [
        'משקפי שחייה',
        ':goggles:',
        'משקפי מגן',
        'משקפיים',
        'משקפת',
        'סקי'
    ],
    '🥼': [
        'חלוק מעבדה',
        ':lab_coat:',
        'חוקר',
        'מדען',
        'רופא'
    ],
    '👔': [
        'חולצה עם עניבה',
        ':necktie:',
        'Business Shirt',
        'Shirt And Tie',
        'בגד',
        'חולצה',
        'מחויט',
        'עניבה',
        'עסקי'
    ],
    '👕': [
        'חולצת טי',
        ':t_shirt:',
        ':t-shirt:',
        'Tee Shirt',
        'Polo Shirt',
        'בגד',
        'חולצה',
        'חולצת טריקו',
        'טי שירט',
        'טי-שירט',
        'קצרה'
    ],
    '👖': [
        'מכנסי ג׳ינס',
        ':jeans:',
        'Denim',
        'Pants',
        'Trousers',
        'בגד',
        'ג׳ינס',
        'מכנסיים'
    ],
    '🧣': [
        'צעיף',
        ':scarf:',
        'חורף',
        'צוואר'
    ],
    '🧤': [
        'כפפות',
        ':gloves:',
        'יד',
        'כפפה'
    ],
    '🧥': [
        'מעיל',
        ':coat:',
        'ג׳קט',
        'ז׳קט',
        'חורף',
        'קר'
    ],
    '🧦': [
        'גרביים',
        ':socks:'
    ],
    '👗': [
        'שמלה',
        ':dress:',
        'Skirt',
        'Gown',
        'בגד',
        'חגיגית',
        'יפה'
    ],
    '👘': [
        'קימונו',
        ':kimono:',
        'Dressing Gown',
        'Japanese Dress',
        'בגד',
        'יפן',
        'יפני',
        'מסורתי'
    ],
    '👙': [
        'ביקיני',
        ':bikini:',
        'Bathers',
        'Swimsuit',
        'בגד',
        'ים',
        'קיץ'
    ],
    '🩱': [
        'בגד ים שלם',
        'one_piece_swimsuit',
        'one-piece_swimsuit',
        'בגד ים',
        'בגד רחצה',
        'ים',
        'שחייה',
        'שלם'
    ],
    '👚': [
        'חולצת אישה',
        ':womans_clothes:',
        'Womans Clothes',
        'Blouse',
        'Pink Shirt',
        'אישה',
        'בגד',
        'חולצה'
    ],
    '👛': [
        'ארנק',
        ':purse:',
        'Wallet',
        'כסף',
        'מטבעות'
    ],
    '👜': [
        'תיק יד',
        ':handbag:',
        'אקססוריז',
        'ארנק',
        'ביגוד'
    ],
    '👝': [
        'תיק ערב',
        ':clutch_bag:',
        'Clutch',
        'Small Bag',
        'Pouch',
        'אקססוריז',
        'פאוץ׳',
        'תיק',
        'תיק קלאץ׳'
    ],
    '🎒': [
        'ילקוט',
        ':backpack:',
        'Bag',
        'School Bag',
        'School Satchel',
        'Rucksack',
        'בית ספר',
        'לימודים',
        'תיק',
        'תיק גב'
    ],
    '👞': [
        'נעל של גבר',
        ':mans_shoe:',
        'Mans Shoe',
        'Shoe',
        'Brown Show',
        'Dress Show',
        'גבר',
        'נעל'
    ],
    '👟': [
        'נעל ריצה',
        ':athletic_shoe:',
        'Running Shoe',
        'Sneaker',
        'Runner',
        'Trainer',
        'Tennis Shoe',
        'אצן',
        'נעל',
        'סניקרס',
        'ספורט',
        'ריצה'
    ],
    '🥾': [
        'נעלי הליכה',
        ':hiking_boot:',
        'הליכה',
        'טיול',
        'טרק',
        'מחנאות',
        'נעליים',
        'נעליים גבוהות'
    ],
    '🥿': [
        'נעל שטוחה',
        ':flat_shoe:',
        'נעלי בובה',
        'נעלי בלט',
        'נעלי סירה'
    ],
    '👠': [
        'נעל עקב גבוה',
        ':high_heeled_shoe:',
        ':high_heel:',
        'Stiletto',
        'High Heels',
        'אופנה',
        'אישה',
        'נעל',
        'עקב'
    ],
    '👡': [
        'סנדל של אישה',
        ':womans_sandal:',
        'Womans Sandal',
        'Heeled Sandal',
        'Sandals',
        'Sandal',
        'אישה',
        'סנדל',
        'עקב',
        'קיץ'
    ],
    '👢': [
        'מגף של אישה',
        ':womans_boots_',
        'Womans Boots',
        'Cowgirl Boots',
        'Knee High Boots',
        'Heeled Boots',
        'אישה',
        'חורף',
        'מגף',
        'נעליים',
        'קניות'
    ],
    '👑': [
        'כתר',
        ':crown:',
        'King',
        'Queen',
        'Prince',
        'Royal',
        'Princess',
        ':gold:',
        ':yellow:',
        'מלך',
        'מלכה'
    ],
    '👒': [
        'כובע של אישה',
        ':hat:',
        'Womans Hat',
        'Hat With Bow',
        'Ladies Hat',
        'אישה',
        'כובע',
        'קיץ',
        'קיצי'
    ],
    '🎩': [
        'מגבעת צילינדר',
        ':top_hat:',
        'Formal Wear',
        'Groom',
        ':black:',
        'ביגוד',
        'גבר',
        'כובע',
        'מגבעת',
        'מהודר',
        'צילינדר',
        'קוסם'
    ],
    '🎓': [
        'כובע סיום לימודים',
        ':graduation_cap:',
        'College',
        'Graduate',
        'Mortar Board',
        'University',
        'Square Academic Cap',
        ':black:',
        'אוניברסיטה',
        'אקדמיה',
        'דיפלומה',
        'כובע',
        'תעודה'
    ],
    '🧢': [
        'כובע מצחייה',
        ':billed_cap:',
        'Baseball Cap',
        'בייסבול',
        'כובע',
        'מצחיה'
    ],
    '⛑️': [
        'קסדה עם צלב לבן',
        ':helmet_with_white_cross:',
        ':helmet_with_cross:',
        ':rescue_worker_helmet:',
        ':rescue_workers_helmet:',
        'Rescue Workers Helmet',
        ':red:',
        ':white:',
        'בטיחות',
        'קסדה',
        'קסדת בטיחות'
    ],
    '💼': [
        'תיק מסמכים',
        ':briefcase:',
        'Suitcase',
        'מזוודה',
        'מסמכים',
        'עסקים',
        'תיק'
    ],
    '🎖️': [
        'מדליה צבאית',
        ':military_medal:',
        ':medal:',
        'Medal',
        'Medallion',
        'Military Decoration',
        'גבורה',
        'גיבור',
        'מדליה',
        'עיטור',
        'צבא'
    ],
    '📿': [
        'מחרוזת תפילה',
        ':prayer_beads:',
        'Dhikr Beads',
        'Rosary Beads',
        'דת',
        'מחרוזת',
        'מסבחה',
        'סביחה',
        'שרשרת',
        'תפילה'
    ],
    '🎗️': [
        'סרט הזדהות',
        ':reminder_ribbo:',
        'זיכרון'
    ],
    '🤿': [
        'מסיכת צלילה',
        ':diving_mask:',
        'לצלול',
        'צלילה',
        'שנורקל'
    ],
    '🦺': [
        'אפוד בטיחות',
        ':safety_vest:',
        'אפוד',
        'בטיחות',
        'חירום',
        'חליפת הצלה'
    ],
    '🥻': [
        'סארי',
        ':sari:',
        'Saree',
        'Shari',
        'בגד',
        'הודו'
    ],
    '🩲': [
        'תחתונים',
        ':briefs:',
        'Undies',
        'Underwear',
        'Underpants',
        'Jocks',
        'Panties',
        'בגד ים',
        'בגד רחצה',
        'הלבשה תחתונה',
        'תחתון'
    ],
    '🩳': [
        'מכנסיים קצרים',
        ':shorts:',
        'בגד ים',
        'בגד רחצה',
        'הלבשה תחתונה',
        'מכנס קצר',
        'תחתונים'
    ],
    '🛼': [
        'גלגיליות',
        ':roller_skate:',
        'Inline Skate',
        'Roller Derby',
        'החלקה',
        'סקטים'
    ],
    '🩴': [
        'כפכפי אצבע',
        ':flip_flop:',
        'Thong Sandal',
        'כפכפים',
        'נעלי אצבע',
        'קיץ'
    ],
    '🪖': [
        'קסדה צבאית',
        ':military_helmet:',
        'חייל',
        'חיילים',
        'צבא',
        'צה״ל',
        'קסדה',
        'קפלס״ט',
        'קפלסט'
    ],
    '🩰': [
        'נעלי בלט',
        ':ballet_shoes:',
        'Pointe Shoe',
        'בלט',
        'בלרינה',
        'נעליים',
        'ריקוד'
    ],
    '🩼': [
        'קביים',
        ':crutch:',
        'מגבלה',
        'מקל',
        'נכות',
        'עזרה',
        'פצוע',
        'פציעה',
        'צליעה',
        'קב'
    ]
};
/*hands and parts of body*/
emojis_language[lang][12] = {
    '👋{{skin_tone}}': [
        'יד מנופפת',
        ':wave:',
        ':waving_hand:',
        'Goodbye',
        'Hand Wave',
        'Hello',
        'Hi',
        'ביי',
        'היי',
        'יד',
        'כיף',
        'להתראות',
        'מנופפת',
        'שלום'
    ],
    '🖐{{skin_tone}}': [
        'כף יד פתוחה מורמת',
        ':hand_splayed:',
        ':raised_hand_with_fingers_splayed:',
        ':hand_with_fingers_splayed:',
        'Five Hand',
        'Splayed Hand',
        'Raised Hand with Fingers Splayed',
        'חמסה',
        'יד',
        'כיף',
        'מורמת',
        'עצור',
        'פתוחה'
    ],
    '🤚{{skin_tone}}': [
        'גב יד פרוש',
        ':raised_back_of_hand:',
        ':back_of_hand:',
        'Backhand',
        'אהלן',
        'גב יד',
        'חמסה',
        'כיף',
        'כלפי מעלה',
        'עצור',
        'שלום'
    ],
    '✋{{skin_tone}}': [
        'כף יד מורמת',
        ':raised_hand:',
        ':hand:',
        'High Five',
        'Stop',
        'חמסה',
        'יד',
        'כיף',
        'מורמת',
        'עצור'
    ],
    '🖖{{skin_tone}}': [
        'הצדעה וולקנית',
        ':vulcan_salute:',
        'Spock',
        'Star Trek',
        'Raised Hand with Part Between Middle and Ring Fingers',
        'אצבעות',
        'ברכת וולקנים',
        'ברכת כהנים',
        'וולקן',
        'וולקנים',
        'יד',
        'ספוק'
    ],
    '👌{{skin_tone}}': [
        'יד מסמנת שהכל בסדר',
        ':ok_hand:',
        'Okay',
        'Perfect',
        'Yes',
        'ok',
        'אוקיי',
        'אחלה',
        'אישור',
        'בסדר',
        'הבנתי',
        'יד',
        'מעולה',
        'סבבה',
        'צביטה'
    ],
    '✌{{skin_tone}}': [
        'אצבעות מסמנות ניצחון',
        ':victory_hand:',
        'Air Quotes',
        'Peace Sign',
        'V Sign',
        'אצבעות',
        'וי',
        'יד',
        'ניצחון',
        'פיס'
    ],
    '🤞{{skin_tone}}': [
        'יד מחזיקה אצבעות',
        ':crossed_fingers:',
        'Fingers Crossed',
        'Good Luck',
        'Hand with Index and Middle Fingers Crossed',
        'אצבעות',
        'בהצלחה',
        'מחזיק'
    ],
    '🤟{{skin_tone}}': [
        'בוהן, אצבע וזרת מורמות',
        ':love_you_gesture:',
        ':i_love_you_hand_sign:',
        'I Love You Hand Sign',
        'אהבה',
        'אצבע וזרת מורמות',
        'בוהן',
        'יד',
        'רוק אנד רול'
    ],
    '🤘{{skin_tone}}': [
        'יד מסמנת קרניים',
        ':the_horns:',
        ':sign_of_the_horns:',
        ':metal:',
        'Devil Fingers',
        'Heavy Metal',
        'Rock On',
        'אצבע מורה',
        'אצבעות',
        'זרת',
        'יד',
        'יד מסמנת קרניים באצבע מורה ובזרת',
        'מטאל',
        'קרניים',
        'רוק אנד רול',
        'רוק-אנ׳-רול'
    ],
    '🤙{{skin_tone}}': [
        'יד מסמנת ’תתקשר אליי’',
        ':call_me_hand:',
        ':call_me:',
        'Phone Hand',
        'Shaka',
        'יד',
        'לגלוש',
        'תתקשר',
        'תתקשר אליי'
    ],
    '🤏{{skin_tone}}': [
        'יד צובטת',
        ':pinching_hand:',
        'בכמות קטנה',
        'טיפונת',
        'מעט',
        'צביטה',
        'קטן',
        'קצת',
        'תנועת צביטה'
    ],
    '👈{{skin_tone}}': [
        'גב יד מצביעה שמאלה',
        ':backhand_index_pointing_left:',
        ':point_left:',
        'White Left Pointing Backhand Index',
        'אצבע',
        'יד',
        'להצביע',
        'מצביעה',
        'צד שמאל',
        'שמאלה'
    ],
    '👉{{skin_tone}}': [
        'גב יד מצביעה ימינה',
        ':backhand_index_pointing_right:',
        ':point_right:',
        'White Right Pointing Backhand Index',
        'אצבע',
        'יד',
        'ימינה',
        'להצביע',
        'מצביעה',
        'צד ימין'
    ],
    '👆{{skin_tone}}': [
        'גב יד מצביעה למעלה',
        ':point_up_2:',
        ':backhand_index_pointing_up:',
        'White Up Pointing Backhand Index',
        'Middle Finger',
        'אצבע',
        'יד',
        'להצביע',
        'למעלה',
        'מצביעה',
        'מקום ראשון'
    ],
    '👇{{skin_tone}}': [
        'גב יד מצביעה למטה',
        ':point_down:',
        ':backhand_index_pointing_down:',
        'White Down Pointing Backhand Index',
        'Pointing Down',
        'אצבע',
        'יד',
        'כאן',
        'להצביע',
        'למטה',
        'מצביעה'
    ],
    '☝{{skin_tone}}': [
        'יד מצביעה למעלה',
        ':point_up:',
        ':index_pointing_up:',
        'White Up Pointing Index',
        'Secret',
        'אצבע',
        'הכי טוב',
        'יד',
        'להצביע',
        'למעלה',
        'מצביעה',
        'מקום ראשון'
    ],
    '🖕{{skin_tone}}': [
        'אצבע משולשת',
        ':middle_finger:',
        'Flipping The Bird',
        'Rude Finger',
        'Reversed Hand with Middle Finger Extended'
    ],
    '👍{{skin_tone}}': [
        'אגודל למעלה',
        ':thumbs_up_sign:',
        'Like',
        'Yes',
        'אגודל',
        'אהבתי',
        'אישור',
        'טוב',
        'כן',
        'לייק',
        'למעלה',
        'מעולה',
        'מצוין',
        'סבבה'
    ],
    '👎{{skin_tone}}': [
        'אגודל למטה',
        ':thumbs_down_sign:',
        'Bad',
        'Dislike',
        'No',
        'בוז',
        'לא אהבתי',
        'לא טוב',
        'למטה',
        'ממש לא',
        'נגד',
        'רע'
    ],
    '✊{{skin_tone}}': [
        'אגרוף מורם',
        ':raised_fist:',
        'Fist Pump',
        'אגרוף',
        'אלימות',
        'התנגדות',
        'טוק טוק',
        'כוח',
        'כח',
        'מכה'
    ],
    '👊{{skin_tone}}': [
        'מכת אגרוף',
        ':oncoming_fist:',
        'Bro Fist',
        'Brofist',
        'Fist Bump',
        'Punch',
        'Closed Fist',
        'Fisted Hand Sign',
        'אגרוף',
        'אלימות',
        'בוקס',
        'כוח',
        'כועס',
        'מכה'
    ],
    '🤛{{skin_tone}}': [
        'יד קמוצה שמאלה',
        ':left_fist_bump:',
        'אגרוף',
        'בוקס',
        'שמאלה'
    ],
    '🤜{{skin_tone}}': [
        'יד קמוצה ימינה',
        ':right_fist:bump:',
        'אגרוף',
        'בוקס',
        'ימינה'
    ],
    '🤌{{skin_tone}}': [
        'יד מסמנת רק רגע',
        ':pinched_fingers:',
        'Ma Che Vuoi',
        'Finger Purse',
        'אצבעות',
        'כף יד',
        'סבלנות',
        'רגע',
        'רק רגע',
        'תיכף'
    ],
    '👏{{skin_tone}}': [
        'מחיאות כפיים',
        ':cap:',
        ':clapping_hands:',
        'Applause',
        'Clap',
        'Clapping',
        'Golf Clap',
        'Round Of Applause',
        'הדרן',
        'ידיים',
        'כל הכבוד',
        'כפיים'
    ],
    '🙌{{skin_tone}}': [
        'כפות ידיים מורמות',
        ':raised_hands:',
        ':raising_hands:',
        'Raising Hands',
        'Arms In The Air',
        'Banzai',
        'Festivus Miracle',
        'Hallelujah',
        'Praise Hands',
        'Two Hands',
        'ברכה',
        'הידד',
        'כפות ידיים',
        'נחת',
        'סימן',
        'שמחה'
    ],
    '👐{{skin_tone}}': [
        'כפות ידיים פתוחות',
        ':open_hands_sign:',
        'Hug',
        'Jazz Hands',
        'חיבוק',
        'ידיים פתוחות',
        'קבלה'
    ],
    '🤲{{skin_tone}}': [
        'כפות ידיים מוצמדות ופונות כלפי מעלה',
        ':palms_up_together:',
        'Dua',
        'דועא',
        'כפות ידיים במחוות תפילה',
        'תפילה'
    ],
    '🤝{{skin_tone}}': [
        'לחיצת יד',
        ':handshake:',
        'Shaking Hands',
        'הסכם',
        'עסקה',
        'פגישה'
    ],
    '🙏{{skin_tone}}': [
        'כפות ידיים מוצמדות',
        ':folded_hands:',
        'Namaste',
        'Please',
        'Prayer',
        'Thank You',
        'Person with Folded Hands',
        'בבקשה',
        'כפות ידיים',
        'מתחנן',
        'נמסטה',
        'נמסקר',
        'סימן ידיים',
        'תודה',
        'תפילה'
    ],
    '✍{{skin_tone}}': [
        'יד כותבת',
        ':writing_hand:',
        'יד',
        'כותבת',
        'כתב יד',
        'כתיבה',
        'לכתוב'
    ],
    '🫱{{skin_tone}}': [
        'יד פונה ימינה',
        ':rightwards_hand:',
        'יד',
        'ימינה',
        'לחיצת יד',
        'נעים להכיר'
    ],
    '🫲{{skin_tone}}': [
        'יד פונה שמאלה',
        ':leftwards_hand:',
        'יד',
        'לחיצת יד',
        'נעים להכיר',
        'שמאלה'
    ],
    '🫳{{skin_tone}}': [
        'כף יד פונה למטה',
        ':palm_down_hand:',
        'לא משנה',
        'להפיל',
        'לך מפה',
        'עזרה',
        'קישטה'
    ],
    '🫴{{skin_tone}}': [
        'כף יד פונה למעלה',
        ':palm_up_hand:',
        'בוא הנה',
        'בקשה',
        'הושטת יד',
        'הצעה',
        'לתפוס',
        'תפיסה'
    ],
    '🫰{{skin_tone}}': [
        'קליק באצבעות',
        ':hand_with_index_finger_and_thumb_crossed:',
        'אהבה',
        'אצבעות',
        'יאללה',
        'יקר',
        'כסף',
        'לצרוד'
    ],
    '🫵{{skin_tone}}': [
        'אצבע מצביעה',
        ':index_pointing_at_the_viewer:',
        'אצבע',
        'את',
        'אתה',
        'הצבעה עליך',
        'להצביע',
        'מצביע'
    ],
    '🫶{{skin_tone}}': [
        'סימן לב עם הידיים',
        ':heart_hands:',
        'Love',
        'אהבה',
        'אוהבים',
        'ידיים לב',
        'לב'
    ],
    '💪{{skin_tone}}': [
        'יד עושה שריר',
        ':flexed_biceps:',
        'Flexing Arm Muscles',
        'Musle',
        'Strong',
        'זרוע',
        'חזק',
        'יד',
        'כוח',
        'כושר',
        'לעשות שריר',
        'שריר'
    ],
    '🦵{{skin_tone}}': [
        'רגל',
        ':leg:',
        'איבר',
        'בעיטה',
        'גפיים'
    ],
    '🦶{{skin_tone}}': [
        'כף רגל',
        ':foot:',
        'בעיטה',
        'רגל'
    ],
    '👂{{skin_tone}}': [
        'אוזן',
        ':ear:',
        'Ears',
        'Hearing',
        'Listening',
        'הקשבה',
        'כולי אוזן',
        'להקשיב',
        'לשמוע',
        'צליל'
    ],
    '👃{{skin_tone}}': [
        'אף',
        ':nose:',
        'Smelling',
        'Sniffing',
        'Stinky',
        'להריח',
        'ריח'
    ],
    '🦻{{skin_tone}}': [
        'אוזן עם מכשיר שמיעה',
        ':ear_with_hearing_aid:',
        'אובדן שמיעה',
        'מכשיר שמיעה',
        'נגישות',
        'קשיי שמיעה'
    ],
    '🧠': [
        'מוח',
        ':brain:',
        ':pink:',
        'אינטליגנציה',
        'שכל'
    ],
    '🦷': [
        'שן',
        ':tooth:',
        ':white:',
        'רופא שיניים',
        'שיניים'
    ],
    '👀': [
        'עיניים',
        ':eyes:',
        'Eyeballs',
        'Shifty Eyes',
        'Wise Eyes',
        'חיפוש',
        'להסתכל',
        'לחפש',
        'לצפות',
        'לראות',
        'מחפש'
    ],
    '👁️': [
        'עין',
        ':eye:',
        'Single Eye',
        'גוף האדם',
        'להסתכל',
        'לצפות',
        'לראות'
    ],
    '👅': [
        'לשון',
        ':tongue_out:',
        ':red:',
        'גוף האדם',
        'ליקוק',
        'ללקק',
        'לק'
    ],
    '👄': [
        'פה',
        ':mouth:',
        'Kissing Lips',
        'Lips',
        ':red:',
        'ליפסטיק',
        'נשיקה',
        'שפתיים'
    ],
    '🫦': [
        'לנשוך שפתיים',
        ':biting_lip:',
        'Lips',
        ':red:',
        'דואג',
        'חרדה',
        'לא נוח',
        'לפלרטט',
        'סקסי',
        'עצבים',
        'עצבנות',
        'פה'
    ],
    '🫀': [
        'לב',
        ':anatomical_heart:',
        ':red:',
        'דופק',
        'מרכז',
        'פעימות לב'
    ],
    '🫁': [
        'ריאות',
        ':lungs:',
        ':red:',
        'מערכת הנשימה',
        'נשימה',
        'ריאה'
    ],
    '🦾': [
        'זרוע מכנית',
        ':mechanical_arm:',
        'Strong',
        ':gray:',
        ':grey:',
        'נגישות',
        'פרוטזה',
        'תותב',
        'תותבת'
    ],
    '🦿': [
        'רגל מכנית',
        ':mechanical_leg:',
        ':gray:',
        ':grey:',
        'נגישות',
        'פרוטזה',
        'תותב',
        'תותבת'
    ],
    '💅{{skin_tone}}': [
        'מריחת לק',
        ':nail_polish:',
        'Fingers',
        'Manicure',
        'Nonchalant',
        'טיפוח',
        'לק',
        'מניקור',
        'מריחת לק על ציפורניים',
        'ציפורניים',
        'קוסמטיקה'
    ],
    '🤳{{skin_tone}}': [
        'יד מצלמת סלפי',
        ':selfie:',
        'Phone Camera',
        'Selfie Hand',
        'טלפון',
        'מצלמה',
        'סלפי',
        'צילום',
        'שיחת וידאו'
    ],
    '🫸{{skin_tone}}': [
        'יד דוחפת ימינה',
        ':rightwards_pushing_hand:',
        'דחיפה',
        'חסימה',
        'יד',
        'כיף',
        'לך מפה',
        'סירוב',
        'עד כאן'
    ],
    '🫷{{skin_tone}}': [
        'יד דוחפת שמאלה',
        ':leftwards_pushing_hand:',
        'דחיפה',
        'חסימה',
        'יד',
        'כיף',
        'לדחוף',
        'לחכות',
        'לך מפה',
        'לסרב',
        'סירוב',
        'עד כאן',
        'עצור'
    ],
    '🫆': [
        'טביעת אצבע',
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
        'אבטחה',
        'זהות',
        'זיהוי',
        'זיהוי פלילי',
        'טביעות אצבע'
    ]
};
/*other*/
emojis_language[lang][13] = {
    '💩': [
        'גוש קקי',
        ':pile_of_poo:',
        'Dog Dirt',
        'Smiling Poop',
        ':brown:',
        'מגעיל',
        'מסריח',
        'צואה',
        'קקי'
    ],
    '💋': [
        'סימן נשיקה',
        ':kiss_mark:',
        'Kissing Lips',
        ':red:',
        'אהבה',
        'נשיקה',
        'שפתיים'
    ],
    '🦴': [
        'עצם',
        ':bone:',
        'כלב',
        'עצמות',
        'שלד'
    ],
    '🧳': [
        'מזוודה',
        ':luggage:',
        'Suitcase',
        'כבודה',
        'מזוודות',
        'מטען',
        'נסיעות'
    ],
    '🌂': [
        'מטריה סגורה',
        ':closed_umbrella:',
        'Collapsed Umbrella',
        'Pink Umbrella',
        ':pink:',
        ':purple:',
        'גשם',
        'חורף',
        'מטריה'
    ],
    '☂️': [
        'מטריה',
        ':umbrella:',
        ':purple:',
        'גשם',
        'חורף',
        'מטרייה'
    ],
    '☔': [
        'מטריה עם טיפות גשם',
        ':umbrella_with_rain_drops:',
        ':umbrella:',
        'Raining',
        'Rainy',
        'גשם',
        'חורף',
        'מטריה'
    ],
    '🧵': [
        'חוט',
        ':spool_of_thread:',
        'מחט',
        'סליל',
        'תפירה'
    ],
    '🧶': [
        'צמר',
        ':ball_of_yarn:',
        'כדור צמר',
        'סריגה',
        'קרושה'
    ],
    '💄': [
        'שפתון',
        ':lipstick:',
        'Lip Gloss',
        'Makeup',
        ':red:',
        'איפור',
        'אישה',
        'טיפוח',
        'יופי',
        'קוסמטיקה'
    ],
    '💍': [
        'טבעת',
        ':ring:',
        'Diamond Ring',
        'Engagement Ring',
        'אירוסין',
        'חתונה',
        'יהלום',
        'נישואין',
        'רומנטיקה',
        'תכשיט'
    ],
    '💎': [
        'יהלום',
        ':gem_stone:',
        'Diamond',
        'Gem',
        'Gemstone',
        'Jewel',
        ':blue:',
        'רומנטיקה',
        'תכשיט'
    ],
    '💥': [
        'פיצוץ',
        ':collision_symbol:',
        'Bang',
        'Explode',
        'Impact',
        'Red Spark',
        'Explosion',
        'בום',
        'פצצה'
    ],
    '💫': [
        'כוכב נע במעגל',
        ':dizzy_symbol:',
        'Circle And Star',
        ':yellow:',
        'כוכב',
        'כוכב במעגל',
        'סחרחורת',
        'קומיקס'
    ],
    '💦': [
        'טיפות זיעה',
        'sweat_drops',
        'sweat_droplets',
        'Plewds',
        'Splashing Water',
        'Water Drops',
        ':blue:',
        'זיעה',
        'טיפה',
        'טיפות',
        'מים'
    ],
    '💨': [
        'ענן בתנועה מהירה',
        ':dashing_away:',
        'Fast',
        'Steam',
        'Vaping',
        'Wind',
        'Dash Symbol',
        'Gust of Wind',
        'מהר',
        'ענן',
        'ענן עשן',
        'פלוץ',
        'רוח',
        'ריצה'
    ],
    '🌬️': [
        'פני רוח נושבת',
        ':wind_face:',
        'Blowing Wind',
        'Mother Nature',
        'Wind Blowing Face',
        ':white:',
        'נושבת',
        'פנים',
        'רוח'
    ],
    '🐾': [
        'טביעות רגל של חיה',
        ':paw_prints:',
        'Cat Paw Prints',
        'Dog Paw Prints',
        'Kitten Paw Prints',
        'Puppy Paw Prints',
        'טביעות רגל',
        'כפות רגל',
        'עקבות'
    ],
    '🕸️': [
        'קורי עכביש',
        ':spider_web:',
        'Cobweb',
        'Web',
        'Spiderweb',
        'עכביש',
        'קורים'
    ],
    '🦠': [
        'מיקרוב',
        ':microbe:',
        'Cell',
        'Coronavirus',
        'COVID-19',
        'Germ',
        'Microorganism',
        'Virus',
        ':green:',
        'אמבה',
        'וירוס',
        'חיידק',
        'מיקרואורגניזם'
    ],
    '💐': [
        'זר פרחים',
        ':bouquet_of_flowers:',
        'זר',
        'מזל טוב',
        'פרחים',
        'רומנטי',
        'רומנטיקה'
    ],
    '🌍': [
        'גלובוס עם אירופה ואפריקה',
        ':globe_showing_europe_africa:',
        ':earth_africa:',
        'Earth',
        'Globe',
        'Planet',
        'World',
        'Globe Showing Europe and Africa',
        ':blue:',
        'אירופה',
        'אפריקה',
        'גלובוס',
        'כדור הארץ',
        'עולם'
    ],
    '🌎': [
        'גלובוס עם אמריקה',
        ':globe_showing_americas:',
        ':earth_americas:',
        'Earth',
        'Globe',
        'Planet',
        'World',
        ':blue:',
        'אמריקה',
        'גלובוס',
        'כדור הארץ',
        'עולם'
    ],
    '🌏': [
        'גלובוס עם אסיה ואוסטרליה',
        ':globe_showing_asia_australia:',
        ':earth_asia:',
        'Earth',
        'Globe',
        'Planet',
        'World',
        'Globe Showing Asia and Australia',
        ':blue:',
        'אוסטרליה',
        'אסיה',
        'גלובוס',
        'כדור הארץ'
    ],
    '🌐': [
        'גלובוס עם קווי אורך ורוחב',
        ':globe_with_meridians:',
        'Internet',
        'World Wide Web',
        'WWW',
        'גלובוס',
        'כדור הארץ',
        'קווי אורך',
        'קווי רוחב'
    ],
    '🌑': [
        'ירח חדש',
        ':new_moon:',
        'Dark Moon',
        'Shadow Moon',
        'Solar Eclipse',
        ':black:',
        'חושך',
        'חלל',
        'חשוך',
        'ירח',
        'מולד'
    ],
    '🌒': [
        'סהר ירח מתמלא',
        ':waxing_crescent_moon:',
        ':yellow:',
        ':black:',
        'חלל',
        'ירח',
        'סהר'
    ],
    '🌓': [
        'חצי ירח מתמלא',
        ':first_quarter_moon:',
        ':yellow:',
        ':black:',
        'ירח',
        'ירח רבעון ראשון',
        'רבעון',
        'שבוע ראשון'
    ],
    '🌔': [
        'ירח כמעט מלא',
        ':moon:',
        ':waxing_gibbous_moon:',
        ':yellow:',
        ':black:',
        'חלל',
        'ירח'
    ],
    '🌕': [
        'ירח מלא',
        ':full_moon:',
        ':yellow:',
        'חלל',
        'ירח',
        'מילוא',
        'שמיים'
    ],
    '🌖': [
        'ירח מתחיל להתרוקן',
        ':waning_gibbous_moon:',
        ':yellow:',
        ':black:',
        'חלל',
        'ירח',
        'סהר'
    ],
    '🌗': [
        'חצי ירח מתרוקן',
        ':last_quarter_moon:',
        ':yellow:',
        ':black:',
        'חצי ירח',
        'ירח',
        'ירח רבעון אחרון',
        'רבעון',
        'שבוע אחרון'
    ],
    '🌘': [
        'סהר ירח מתרוקן',
        ':waning_crescent_moon:',
        ':yellow:',
        ':black:',
        'חלל',
        'ירח',
        'סהר'
    ],
    '🌙': [
        'סהר',
        ':crescent_moon:',
        ':yellow:',
        'ירח'
    ],
    '🌚': [
        'פני ירח חדש',
        ':new_moon_with_face:',
        'Creepy Moon',
        'Dark Moon Face',
        'Molester Moon',
        ':black:',
        ':gray:',
        ':grey:',
        'ירח',
        'פנים'
    ],
    '🌝': [
        'פני ירח מלא',
        ':full_moon_with_face:',
        'Moonface',
        'Smiley Moon',
        'Smiling Moon',
        ':yellow:',
        'ירח',
        'מלא',
        'פנים'
    ],
    '🌛': [
        'פני סהר מתמלא',
        ':first_quarter_moon_with_face:',
        ':first_quarter_moon_face:',
        ':yellow:',
        'ירח',
        'סהר',
        'פנים'
    ],
    '🌜': [
        'פני סהר מתרוקן',
        ':last_quarter_moon_with_face:',
        ':last_quarter_moon_face:',
        ':yellow:',
        'ירח',
        'סהר',
        'פנים'
    ],
    '🌞': [
        'פני שמש',
        ':sun_with_face:',
        'Smiley Sun',
        'Sunface',
        'Smiling Sun',
        ':yellow:',
        'חם',
        'חמה',
        'פנים',
        'קיץ',
        'שמש'
    ],
    '☀️': [
        'שמש',
        ':sun:',
        'Sunshine',
        ':yellow:',
        'אור',
        'חום',
        'חם',
        'קיץ'
    ],
    '⭐': [
        'כוכב',
        ':star:',
        'White Medium Star',
        ':yellow:'
    ],
    '🌟': [
        'כוכב זוהר',
        ':glowing_star:',
        'Shining Star',
        ':yellow:',
        'זוהר',
        'כוכב',
        'מנצנץ'
    ],
    '☁️': [
        'ענן',
        ':cloud:',
        'Cloudy',
        'Overcast',
        ':white:',
        'מזג אוויר',
        'מעונן'
    ],
    '⛅': [
        'שמש מאחורי ענן',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        ':white:',
        'מעונן',
        'ענן',
        'שמש'
    ],
    '⛈️': [
        'ענן עם ברק וגשם',
        ':thunder_cloud_and_rain:',
        ':thunder_cloud_rain:',
        ':cloud_with_lightning_and_rain:',
        'Thunder Cloud and Rain',
        ':white:',
        'ברק',
        'גשם',
        'חורף',
        'סופה',
        'ענן'
    ],
    '🌤️': [
        'שמש מאחורי ענן קטן',
        ':mostly_sunny:',
        ':sun_behind_small_cloud:',
        ':sun_small_cloud:',
        ':white_sun_small_cloud:',
        ':white_sun_with_small_cloud:',
        ':white:',
        'מזג אוויר',
        'מעונן',
        'ענן',
        'שמש'
    ],
    '🌥️': [
        'שמש מאחורי ענן גדול',
        ':sun_behind_large_cloud:',
        'White Sun Behind Cloud',
        ':white:',
        'מעונן',
        'ענן',
        'שמש'
    ],
    '🌦️': [
        'שמש מאחורי ענן עם גשם',
        ':sun_behind_rain_cloud:',
        ':partly_sunny_rain:',
        ':white_sun_rain_cloud:',
        ':white_sun_behind_cloud_with_rain:',
        ':white:',
        'גשם',
        'חורף',
        'מעונן חלקית',
        'ענן',
        'שמש'
    ],
    '🌧️': [
        'ענן עם גשם',
        ':cloud_with_rain:',
        ':white:',
        'גשום',
        'גשם',
        'חורף',
        'ענן'
    ],
    '🌨️': [
        'ענן עם שלג',
        ':cloud_with_snow:',
        ':white:',
        'חורף',
        'ענן',
        'שלג'
    ],
    '🌩️': [
        'ענן עם ברק',
        ':cloud_with_lightning:',
        ':white:',
        'ברק',
        'חורף',
        'ענן'
    ],
    '🌪️': [
        'טורנדו',
        ':tornado:',
        'Cloud with Tornado',
        'סופה',
        'סערה',
        'רוח'
    ],
    '🌫️': [
        'ערפל',
        ':fag:',
        ':white:',
        ':gray:',
        ':grey:',
        'מזג אוויר',
        'מעונן',
        'ענן'
    ],
    '🌈': [
        'קשת בענן',
        ':rainbow:',
        'Gay Pride',
        'Primary Rainbow',
        'LGBTQIA+',
        'LGBT+',
        'בי',
        'גאווה',
        'גיי',
        'גשם',
        'טרנס',
        'להט״ב',
        'לסבית',
        'קשת'
    ],
    '❄️': [
        'פתית שלג',
        ':snowflake:',
        'Snow',
        'Snowing',
        ':white:',
        'חורף',
        'פתית',
        'שלג'
    ],
    '🌀': [
        'הוריקן',
        ':cyclone:',
        'Hurricane',
        'Spiral',
        'Swirl',
        'Tornado',
        'מסתובב',
        'מסתלסל',
        'ספירלה',
        'ציקלון'
    ],
    '⚡': [
        'ברק',
        ':high_voltage_sign:',
        'Lightning Bolt',
        'Thunderbolt',
        'High Voltage',
        'חשמל',
        'מתח גבוה',
        'סכנה'
    ],
    '☃️': [
        'איש שלג',
        ':snowman:',
        'Snowman With Snowflakes',
        ':white:',
        'חורף',
        'שלג'
    ],
    '⛄': [
        'איש שלג בלי שלג',
        'snowman_without_snow',
        ':snowman:',
        'Frosty The Snowman',
        'Olaf',
        'Snowman',
        ':white:',
        'איש שלג',
        'חורף'
    ],
    '☄️': [
        'שביט',
        ':comet:',
        'חלל',
        'כוכב שביט',
        'מטאור'
    ],
    '🔥': [
        'אש',
        ':fire:',
        'Flame',
        'Hot',
        'Lit',
        'Snapstreak',
        ':red:',
        'דליקה',
        'להבה',
        'שלהבת',
        'שריפה'
    ],
    '💧': [
        'טיפה',
        ':droplet:',
        'Water',
        'Water Drop',
        ':blue:',
        'דמעה',
        'מזג אוויר',
        'מזג האוויר',
        'מים',
        'קור',
        'קר'
    ],
    '✨': [
        'נצנוץ',
        ':sparkles:',
        'Glitter',
        'Shiny',
        'New',
        'כוכב',
        'כוכבים',
        'נצנוצים'
    ],
    '🫟': [
        'כתם',
        ':splatter:',
        'drip',
        'holi',
        'ink',
        'liquid',
        'mess',
        'paint',
        'spill',
        'stain',
        'התזה',
        'נשפך',
        'צבע',
        'רבב'
    ],
    '🌊': [
        'גל',
        ':water_wave:',
        'Beach',
        'Ocean Wave',
        'Sea',
        ':blue:',
        'ים',
        'סערה'
    ],
    '🎄': [
        'עץ אשוח מקושט',
        'christmas_tree',
        'Christmas',
        'Xmas Tree',
        ':green:',
        'אשוח',
        'חג המולד',
        'כריסמס',
        'מקושט'
    ],
    '🎃': [
        'מנורת דלעת',
        'jack_o_lantern',
        'Halloween',
        'Pumpkin',
        ':orange:',
        'אור',
        'דלעת',
        'האלווין',
        'ליל כל הקדושים',
        'מנורה'
    ],
    '🌻': [
        'חמניה',
        ':sunflower:',
        'Yellow Flower',
        ':yellow:',
        'אור',
        'פרח',
        'שמש'
    ],
    '🌼': [
        'פריחה',
        ':blossom:',
        'Blossoming Flower',
        'Daisy',
        'Yellow Flower',
        ':yellow:',
        'אביב',
        'חרצית',
        'פרח',
        'שינן'
    ],
    '🌷': [
        'צבעוני',
        ':tulip:',
        ':pink:',
        'הולנד',
        'טוליפ',
        'פרח'
    ],
    '🌹': [
        'ורד',
        ':rose_flower:',
        'Red Rose',
        ':red:',
        'פרח',
        'רומנטי',
        'רומנטיקה',
        'שושנה'
    ],
    '☘️': [
        'תלתן',
        ':shamrock:',
        'Clover',
        'Trefoil',
        ':green:',
        'אירלנד',
        'עלה',
        'צמח'
    ],
    '🍀': [
        'תלתן ארבעה עלים',
        ':four_leaf_clover:',
        'Clover',
        'Ireland',
        'Lucky',
        'Fortune',
        ':green:',
        'אירלנד',
        'מזל',
        'עלה',
        'צמח',
        'תלתן'
    ],
    '🌸': [
        'פריחת דובדבן',
        ':cherry_blossom:',
        'Pink Flower',
        'Sakura',
        ':pink:',
        'דובדבן',
        'פרח',
        'פריחה',
        'פריחת הדובדבן'
    ],
    '💮': [
        'פרח לבן',
        ':white_flower:',
        'Cherry Blossom',
        'Paper Doily',
        'Well Done Stamp',
        ':white:',
        'עיטור',
        'פרח'
    ],
    '🌺': [
        'היביסקוס',
        ':hibiscus:',
        ':red:',
        'פרח'
    ],
    '🏵️': [
        'פרח צהוב',
        ':rosette:',
        ':orange:',
        ':yellow:',
        'פרח',
        'צהוב'
    ],
    '🥀': [
        'פרח נובל',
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
        'נגמרה האהבה',
        'נובל',
        'פרח',
        'קומל',
        'קמל'
    ],
    '🌱': [
        'נבט',
        ':seedling:',
        'Spring',
        'Sprout',
        'Sprouting',
        ':green:',
        'צמח',
        'שתיל'
    ],
    '🌲': [
        'עץ ירוק-עד',
        ':evergreen_tree:',
        'Fir Tree',
        'Pine Tree',
        ':green:',
        'אשוח',
        'ירוק-עד',
        'עץ',
        'עץ חג המולד',
        'צמח'
    ],
    '🌳': [
        'עץ נשיר',
        ':deciduous_tree:',
        'Rounded Tree',
        ':green:',
        'ירוק',
        'משיר',
        'עץ',
        'צל',
        'צמח'
    ],
    '🪾': [
        'עץ בלי עלים',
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
        'בלי עלים',
        'בצורת',
        'חורף',
        'עץ'
    ],
    '🌴': [
        'עץ דקל',
        ':palm_tree:',
        'Coconut Tree',
        ':green:',
        'טרופי',
        'עץ',
        'צמח'
    ],
    '🎋': [
        'קישוט חג יפני',
        ':tanabata_tree:',
        'Tanabata',
        'Wish Tree',
        'חג',
        'חגיגה',
        'יפני',
        'קישוט'
    ],
    '🎍': [
        'קישוט אצטרובלים',
        ':pine_decoration:',
        'Bamboo',
        'Kadomatsu',
        'New Year Decoration',
        'אצטרובלים',
        'במבוק',
        'יפני',
        'קישוט'
    ],
    '🌵': [
        'קקטוס',
        ':cactus:',
        'Desert',
        ':green:',
        'מדבר',
        'צבר',
        'צמח',
        'קוצים',
        'קוצני',
        'קישקשתא'
    ],
    '🌾': [
        'שיבולי אורז',
        ':sheaf_of_rice:',
        'Crop',
        'Farming',
        'Wheat',
        'Ear of Rice',
        'אורז',
        'צמח',
        'שיבולים'
    ],
    '🌿': [
        'צמח תבלין',
        ':herb:',
        'Crop',
        'Plant',
        ':green:',
        'גבעול',
        'עלה',
        'ענף',
        'צמח'
    ],
    '🍁': [
        'עלה מייפל',
        ':maple_leaf:',
        'Canada',
        'Canadian',
        'Maple',
        ':brown:',
        'מייפל',
        'סירופ',
        'סתיו',
        'עלים נושרים',
        'פנקייק',
        'קנדה',
        'שלכת'
    ],
    '🍂': [
        'עלי שלכת',
        ':fallen_leaf:',
        'Autumn Leaf',
        'Autumn Leaves',
        'Brown Leaves',
        'Fall Leaves',
        'Fallen Leaves',
        ':brown:',
        'סתיו',
        'עלים',
        'צמח',
        'שלכת'
    ],
    '🍃': [
        'עלה עף ברוח',
        ':leaf_fluttering_in_wind:',
        ':leaves:',
        'Green Leaves',
        'Spring',
        ':green:',
        'סתיו',
        'עלה נידף',
        'עלים',
        'עלים עפים ברוח',
        'צמח',
        'רוח',
        'שלכת'
    ],
    '🪴': [
        'צמח בעציץ',
        ':potted_plant:',
        ':green:',
        'משעמם',
        'סוקולנט',
        'עציץ',
        'עציץ לבית',
        'צמח'
    ],
    '🪸': [
        'אלמוג',
        ':coral:',
        'Climate change',
        'אוקיינוס',
        'ים',
        'שונית אלמוגים',
        'שינוי אקלים'
    ],
    '🪷': [
        'לוטוס',
        ':lotus:',
        'Purity',
        'Beauty',
        'Calmness',
        'Serenity',
        'בודהיזם',
        'הודו',
        'הינדואיזם',
        'פרח',
        'שלווה'
    ],
    '🪻': [
        'יקינתון',
        ':hyacinth:',
        'Purple flower',
        ':purple:',
        'זר פרחים',
        'לבנדר',
        'סגול',
        'עמוד',
        'פרח',
        'פריחה',
        'צמח',
        'שיח',
        'תפרחת'
    ],
    '🫛': [
        'אפונה',
        ':pea_pod:',
        ':green:',
        'אדממה',
        'ירקות',
        'צמח',
        'קטניות',
        'שעועית'
    ],
    '🫚': [
        'שורש ג׳ינג׳ר',
        ':ginger:',
        'Spice',
        'Flavour',
        ':brown:',
        'אוכל',
        'בירה',
        'ג׳ינג׳ר',
        'זנגוויל',
        'משקה',
        'שורש',
        'תבלין'
    ],
    '🔑': [
        'מפתח',
        ':key:',
        'Gold Key',
        ':gold:',
        ':yellow:',
        'לנעול',
        'סיסמה',
        'רמז'
    ],
    '🗝️': [
        'מפתח ישן',
        ':old_key:',
        ':brown:',
        'ישן',
        'לנעול',
        'מנעול',
        'מפתח',
        'רמז'
    ],
    '🔨': [
        'פטיש',
        ':hammer:',
        'Claw Hammer',
        'Handyman',
        'Tool',
        'בנייה',
        'כלי עבודה'
    ],
    '⛏️': [
        'מכוש',
        ':pick:',
        'Pickaxe',
        'חופר',
        'חפירה',
        'כלי עבודה',
        'לחפור'
    ],
    '🪓': [
        'גרזן',
        ':axe:',
        'firefighter',
        'לבקע',
        'לחתוך',
        'לקצוץ',
        'עץ'
    ],
    '🪚': [
        'מסור',
        ':carpentry_saw:',
        'כלי עבודה',
        'מנסר',
        'מסור ידני',
        'נגר',
        'נגרייה',
        'ניסור'
    ],
    '🪛': [
        'מברג',
        ':screwdriver:',
        'הברגה',
        'כלי עבודה'
    ],
    '🪝': [
        'קרס',
        ':hook:',
        'אנקול',
        'וו'
    ],
    '🪠': [
        'פומפה',
        ':plunger:',
        'אינסטלטור',
        'סתום',
        'סתימה',
        'פמפמת',
        'פתיחת סתימות',
        'שירותים',
        'שרברב'
    ],
    '🪣': [
        'דלי',
        ':bucket:',
        'מיכל',
        'ספונג׳ה'
    ],
    '🔩': [
        'בורג ואום',
        ':nut_and_bolt:',
        'Bolt',
        'Screw',
        ':gray:',
        ':grey:',
        'אום',
        'בורג',
        'הרכבה'
    ],
    '🗜️': [
        'מלחציים',
        ':clamp:',
        'Table Vice',
        'WinZip',
        'Compression',
        ':gray:',
        ':grey:',
        'כלי עבודה'
    ],
    '🔒': [
        'מנעול',
        ':locked:',
        'Closed Lock',
        'Padlock',
        'לסגור',
        'סגור'
    ],
    '🔓': [
        'מנעול פתוח',
        ':unlocked:',
        'Open Padlock',
        'Open Lock',
        'לסגור',
        'מנעול',
        'פתוח'
    ],
    '🔏': [
        'מנעול עם עט',
        ':locked_with_pen:',
        'Lock And Pen',
        'Lock With Fountain Pen',
        'Lock with Ink Pen',
        'מנעול',
        'סגור',
        'עט',
        'פרטיות'
    ],
    '🔐': [
        'מנעול סגור עם מפתח',
        ':locked_with_key:',
        'Closed Lock with Key',
        'מאובטח',
        'מנעול',
        'מפתח',
        'נעול עם מפתח',
        'סגור'
    ],
    '🗡️': [
        'פגיון',
        ':dagger:',
        'Knife Weapon',
        ':gray:',
        ':grey:',
        'חרב',
        'כלי נשק',
        'סכין'
    ],
    '⚔️': [
        'חרבות מוצלבות',
        ':crossed_swords:',
        ':gray:',
        ':grey:',
        'חרבות',
        'כלי נשק',
        'מוצלבות'
    ],
    '🔫': [
        'אקדח מים',
        ':pistol:',
        'Gun',
        'Revolver',
        'Squirt Gun',
        'Water Gun',
        'Water Pistol',
        'אקדח',
        'ירי',
        'יריות',
        'ירייה',
        'כלי נשק',
        'נשק'
    ],
    '🧰': [
        'ארגז כלים',
        ':toolbox:',
        ':red:',
        'ארגז',
        'כלי עבודה',
        'כלים',
        'תיבה',
        'תיקונים'
    ],
    '🧲': [
        'מגנט',
        ':magnet:',
        ':red:',
        'מגנוט',
        'מגנטי',
        'משיכה',
        'פרסה'
    ],
    '💉': [
        'מזרק',
        ':syringe:',
        'Blood Donation',
        'Blood Test',
        'Needle',
        'Vaccination',
        'blood',
        'sick',
        'ill',
        'זריקה',
        'חולה',
        'חיסון',
        'מחט',
        'תרופה'
    ],
    '🧬': [
        'די אנ איי',
        ':dna:',
        'DNA Double Helix',
        'DNA',
        'אבולוציה',
        'ביולוגיה',
        'גנטיקה',
        'גנים',
        'חיים'
    ],
    '🧪': [
        'מבחנה',
        ':test_tube:',
        ':green:',
        'כימיה',
        'מדע',
        'מעבדה',
        'ניסויים'
    ],
    '🛏️': [
        'מיטה',
        ':bed:',
        'Bedroom',
        'לינה',
        'לישון',
        'מלון'
    ],
    '🛋️': [
        'ספה ומנורה',
        ':couch_and_lamp:',
        'Lounge',
        'Settee',
        'Sofa',
        'מלון',
        'מנורה',
        'סלון',
        'ספה'
    ],
    '🪑': [
        'כיסא',
        ':chair:',
        'ישיבה',
        'כסא',
        'לשבת'
    ],
    '🚪': [
        'דלת',
        ':door:',
        'Doorway',
        'Front Door',
        'פתח'
    ],
    '🪟': [
        'חלון',
        ':window:',
        'מסגרת',
        'פתח'
    ],
    '🪜': [
        'סולם',
        ':ladder:',
        'טיפוס',
        'לטפס',
        'עלייה'
    ],
    '🪞': [
        'מראה',
        ':mirror:',
        'בבואה',
        'השתקפות',
        'ראי'
    ],
    '🚽': [
        'אסלה',
        ':toilet:',
        'Bathroom',
        'Loo',
        'Restroom',
        'WC',
        ':white:',
        'בית שימוש',
        'נוחיות',
        'שירותים'
    ],
    '🚿': [
        'מקלחת',
        ':shower:',
        'Shower Head',
        'ברז',
        'דוש',
        'מים'
    ],
    '🛁': [
        'אמבטיה',
        ':bathtub:',
        'Bubble Bath',
        ':shower:',
        'מקלחת'
    ],
    '🧴': [
        'קרם לחות',
        ':location_bottle:',
        'לחות',
        'קרם',
        'קרם הגנה',
        'שמפו',
        'תחליב'
    ],
    '🧷': [
        'סיכת ביטחון',
        ':safety_pin:',
        ':gray:',
        ':grey:',
        'חיתול',
        'סיכה',
        'פאנק רוק'
    ],
    '🧺': [
        'סל',
        ':basket:',
        ':brown:',
        'כביסה',
        'פיקניק'
    ],
    '🧻': [
        'גליל נייר',
        ':roll_of_paper:',
        'Toilet Paper',
        ':white:',
        'בית שימוש',
        'מגבות נייר',
        'נייר טואלט',
        'שירותים'
    ],
    '🧼': [
        'סבון',
        ':bar_of_soap:',
        'Tidy',
        'Clean',
        'Scrub',
        'להתרחץ',
        'לרחוץ',
        'סבון גוף',
        'ספוג'
    ],
    '🧽': [
        'ספוג',
        ':sponge:',
        ':yellow:',
        'לנקות',
        'לספוג',
        'לרחוץ',
        'מקלחת',
        'נקבובי'
    ],
    '🧯': [
        'מטף אש',
        ':fire_extinguisher:',
        ':red:',
        'אש',
        'כיבוי',
        'לכבות אש',
        'מטף כיבוי'
    ],
    '🚬': [
        'סיגריה דולקת',
        ':cigarette:',
        'Smoke Symbol',
        'דולקת',
        'סיגריה',
        'עישון'
    ],
    '⚰️': [
        'ארון קבורה',
        ':coffin:',
        'Casket',
        'Funeral',
        ':brown:',
        'לוויה',
        'מוות',
        'ערפד'
    ],
    '⚱️': [
        'כד אפר',
        ':funeral_urn:',
        'Vase',
        'לוויה',
        'מוות'
    ],
    '🛡️': [
        'מגן',
        ':shield:',
        'אביר',
        'כלי נשק'
    ],
    '⚙️': [
        'גלגל שיניים',
        ':gear:',
        'Settings',
        'Options',
        ':gray:',
        ':grey:',
        'מנגנון'
    ],
    '⚒️': [
        'פטיש ומכוש',
        ':hammer_and_pick:',
        'Tools',
        'hammer',
        'pick',
        'tool',
        'בנייה',
        'חפירה',
        'כלי עבודה',
        'מכוש',
        'עבודה',
        'פטיש'
    ],
    '🛠️': [
        'פטיש ומפתח ברגים',
        ':hammer_and_wrench:',
        'Tools',
        'hammer',
        'spanner',
        'tool',
        'wrench',
        'כלי עבודה',
        'כלים',
        'מפתח ברגים',
        'עבודה',
        'פטיש'
    ],
    '🔧': [
        'מפתח ברגים',
        ':wrench:',
        'Tools',
        'home',
        'improvement',
        'spanner',
        'tool',
        'כלי עבודה',
        'תיקון'
    ],
    '📒': [
        'יומן',
        ':ledger:',
        'Office',
        'notebook',
        'מחברת'
    ],
    '💹': [
        'גרף עולה עם סימן ין',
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
        'גרף',
        'יואן',
        'ין',
        'יפן',
        'כלכלה',
        'כסף',
        'סין',
        'עולה',
        'צמיחה'
    ],
    '✉️': [
        'מעטפה',
        ':envelope:',
        'Office',
        'Email',
        'e-mail',
        'letter',
        'אימייל',
        'דוא״ל',
        'דואר',
        'דואר אלקטרוני',
        'מכתב'
    ],
    '🗒️': [
        'פנקס עם ספירלה',
        ':spiral_notepad:',
        'Office',
        'note',
        'notepad',
        'pad',
        'spiral',
        'ספירלה',
        'פנקס'
    ],
    '⚖️': [
        'מאזניים',
        ':balance_scale:',
        'Scales of Justice',
        'בית משפט',
        'גלגל המזלות',
        'משפט',
        'משקל',
        'צדק'
    ],
    '⛓️': [
        'שרשראות',
        ':chains:',
        'שלשלאות',
        'שרשרת'
    ],
    '🔗': [
        'חוליות משולבות',
        ':link:',
        'Chain',
        'Hyperlink',
        'Linked Chain',
        ':gray:',
        ':grey:',
        'חוליות',
        'קישור',
        'שילוב',
        'שרשרת'
    ],
    '⛓️‍💥': [
        'שרשרת שבורה',
        ':broken_chain:',
        'Chain',
        'Hyperlink',
        'Linked Chain',
        'Unlinked chain',
        ':gray:',
        ':grey:',
        'חירות',
        'קטיעה',
        'שבירה',
        'שלשלאות',
        'שרשרת'
    ],
    '💀': [
        'גולגולת',
        ':skull:',
        'Death',
        'Grey Skull',
        'Skeleton',
        ':white:',
        'מוות',
        'מפחיד',
        'פרצוף',
        'שלד'
    ],
    '☠️': [
        'סמל פיראטים',
        ':skull_and_crossbones:',
        ':white:',
        'גולגולת',
        'מוות',
        'מסוכן',
        'מפחיד',
        'שלד'
    ],
    '🎡': [
        'גלגל ענק',
        ':ferris_wheel:',
        'Big Wheel',
        'Fairgroundl',
        'Observation Wheel',
        'לונה פארק',
        'פארק שעשועים'
    ],
    '⛽': [
        'משאבת דלק',
        'fuel_pump:',
        'Oil',
        'Petrol',
        'Gas',
        ':red:',
        'דלק',
        'תדלוק',
        'תחנת דלק'
    ],
    '🚨': [
        'פנס של ניידת משטרה',
        ':rotating_light:',
        ':police_police_car:',
        'Emergency Light',
        'Flashing Light',
        'Siren',
        ':red:',
        'אורות משטרה',
        'חירום',
        'פנס משטרה',
        'צ׳קלקה',
        'קוז׳אק'
    ],
    '🚥': [
        'רמזור אופקי',
        ':horizontal_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        'רמזור'
    ],
    '🚦': [
        'רמזור אנכי',
        ':vertical_traffic_light:',
        ':green:',
        ':red:',
        ':yellow:',
        ':orange:',
        'רמזור',
        'תנועה'
    ],
    '⚓': [
        'עוגן',
        ':anchor:',
        'Fisherman',
        'אוניה',
        'אונייה',
        'ספינה'
    ],
    '🚧': [
        'מחסום עבודות בכביש',
        ':construction_sign:',
        'Black And Yellow Striped Sign',
        ':yellow:',
        ':black:',
        'כביש חסום',
        'מחסום',
        'עבודות',
        'עבודות בכביש'
    ],
    '🪂': [
        'מצנח',
        ':parachute:',
        'גלישה',
        'גלשן אוויר',
        'צניחה',
        'רחיפה'
    ],
    '💺': [
        'מושב',
        ':seat:',
        'Bus Airplane Train Aeroplane',
        'כיסא'
    ],
    '🪐': [
        'כוכב לכת עם טבעות',
        ':saturn:',
        'כוכב לכת',
        'כוכבים',
        'שבתאי'
    ],
    '🎆': [
        'זיקוקים',
        ':fireworks:',
        'Explosion',
        'זיקוקין',
        'חגיגה',
        'יום העצמאות'
    ],
    '🎇': [
        'זיקוק על מקל',
        ':senko_hanabi:',
        'Firework Sparkler',
        'זיקוקי דינור',
        'זיקוקים',
        'חגיגה'
    ],
    '💷': [
        'שטר לירה שטרלינג',
        ':pound:',
        ':pound_banknote:',
        '£20 Note',
        'Twenty Quid Note',
        'Banknote with Pound Sign',
        ':purple:',
        'Money',
        'כסף',
        'לירה שטרלינג',
        'מטבע',
        'סטפה',
        'פאונד',
        'שטר'
    ],
    '💶': [
        'שטר אירו',
        ':euro:',
        ':euro_banknote:',
        '€100 Note',
        'Banknote with Euro Sign',
        ':blue:',
        'Money',
        'אירו',
        'טחון',
        'כסף',
        'מטבע',
        'עשיר',
        'שטר'
    ],
    '💵': [
        'שטר דולר',
        ':dollar:',
        ':dollar_banknote:',
        '$1 Note',
        'Banknote with Dollar Sign',
        'Dollar Bill',
        'American Dollar',
        ':green:',
        'Money',
        'דולר',
        'כסף',
        'מטבע',
        'שטר'
    ],
    '💴': [
        'שטר ין',
        ':yen:',
        ':yen_banknote:',
        '¥1000 Note',
        'Yen Note',
        'Banknote with Yen Sign',
        ':yellow:',
        'Money',
        'ין',
        'כסף',
        'מטבע',
        'שטר'
    ],
    '⛺': [
        'אוהל',
        ':camping_tent:',
        'מחנה',
        'קמפינג'
    ],
    '⛲': [
        'מזרקה',
        ':fountain:',
        'Water Feature',
        'Water Fountain',
        'Park',
        'מים'
    ],
    '💰': [
        'שק כסף',
        ':money_bag:',
        'Moneybags',
        'Rich',
        '$',
        'בנק',
        'דולר',
        'זכיתי',
        'טחון',
        'כסף',
        'לשלם',
        'מליין',
        'עשיר',
        'שק'
    ],
    '🪎': [
        'תיבת אוצר',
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
        'אבן חן',
        'זהב',
        'חפצי ערך',
        'כסף',
        'עושר',
        'פרס',
        'שלל',
        'תכשיטים'
    ],
    '💸': [
        'כסף עם כנפיים',
        ':money_with_wings:',
        'Flying Money',
        ' Losing Money',
        'דולר',
        'כנפיים',
        'כסף',
        'עף'
    ],
    '🏷️': [
        'תווית',
        ':label_tag:',
        'סימון',
        'תג',
        'תוויות',
        'תיוג'
    ],
    '🔖': [
        'סימנייה',
        ':bookmark:',
        'Price Tag',
        'Tag',
        'סימון'
    ],
    '📑': [
        'תוויות סימניה',
        ':bookmark_tabs:',
        ':white:',
        'דפים',
        'מסמכים',
        'ניירות',
        'סימון',
        'סימניה',
        'סימניות',
        'תוויות'
    ],
    '📯': [
        'קרן דואר',
        ':postal_horn:',
        'Bugle',
        'French Horn',
        'דואר',
        'חצוצרה',
        'קרן'
    ],
    '🪁': [
        'עפיפון',
        ':kite:',
        ':purple:',
        'להעיף',
        'מתעופף',
        'מתרומם'
    ],
    '🪀': [
        'יו-יו',
        ':yo_yo:',
        ':yo-yo:',
        'יויו',
        'עולה ויורד',
        'צעצוע'
    ],
    '🎊': [
        'כדור קונפטי',
        ':confetti_ball:',
        'Confetti',
        'חגיגה',
        'מסיבה',
        'קונפטי'
    ],
    '🎉': [
        'פצצת קונפטי',
        ':party_popper:',
        'Celebration',
        'Party Hat',
        'חגיגה',
        'מסיבה',
        'קונפטי'
    ],
    '🎈': [
        'בלון',
        ':balloon:',
        'Party',
        'Red Balloon',
        ':red:',
        'חגיגה',
        'יום הולדת',
        'לחגוג',
        'מסיבה'
    ],
    '🌡️': [
        'מדחום',
        ':thermometer:',
        'Hot Weather',
        'Temperature',
        ':red:',
        'מזג אוויר',
        'תרמומטר'
    ],
    '🛢️': [
        'חבית נפט',
        ':oil_drum:',
        'חבית',
        'נפט'
    ],
    '💣': [
        'פצצה',
        ':bomb:',
        'boom',
        'בום',
        'קומיקס',
        'רימון'
    ],
    '🔪': [
        'סכין מטבח',
        ':kitchen_knife:',
        'Knife',
        'Butchers Knife',
        'Hocho',
        'בישול',
        'כלי נשק',
        'סכין',
        'שף'
    ],
    '🏺': [
        'כד עתיק',
        ':amphora:',
        'Jar',
        'Vase',
        'ארכאולוגיה',
        'ארכיאולוגיה',
        'יין',
        'כד',
        'משקה',
        'עתיק',
        'עתיקות'
    ],
    '🗺️': [
        'מפת העולם',
        ':world_map:',
        'מפה',
        'עולם'
    ],
    '🎼': [
        'מפתח סול',
        ':musical_score:',
        'Sheet Music',
        'Treble Clef',
        'מוזיקה',
        'מוסיקה',
        'תווים'
    ],
    '🎬': [
        'קלאפר',
        ':clapper_board:',
        'Cut',
        'Action',
        'Director',
        'Film Slate',
        'סרט',
        'צילום',
        'קולנוע'
    ],
    '🎻': [
        'כינור',
        ':violin:',
        'String Quartet',
        'Worlds Smallest Violin',
        'כלי נגינה',
        'מוזיקה',
        'מוסיקה'
    ],
    '🎺': [
        'חצוצרה',
        ':trumpet:',
        'Horn',
        'Jazz',
        'כלי נגינה',
        'מוזיקה',
        'מוסיקה'
    ],
    '🪊': [
        'טרומבון',
        ':trombone:',
        'brass',
        'instrument',
        'jazz',
        'music',
        'sad',
        'slide',
        'ג׳אז',
        'כלי נגינה',
        'כלי נשיפה ממתכת',
        'מוזיקה',
        'סלייד',
        'עצוב'
    ],
    '🎸': [
        'גיטרה',
        ':guitar:',
        'Acoustic Guitar',
        'Bass Guitar',
        'Electric Guitar',
        'חשמלית',
        'כלי נגינה',
        'מוזיקה',
        'מוסיקה',
        'רוק'
    ],
    '🎷': [
        'סקסופון',
        ':saxophone:',
        'Jazz',
        'Sax',
        'כלי נגינה',
        'מוזיקה',
        'מוסיקה'
    ],
    '🥁': [
        'תוף',
        ':drum:',
        'Drum with Drumsticks',
        'מוזיקה',
        'מוסיקה',
        'מקלות תיפוף',
        'סנר',
        'קצב'
    ],
    '🎹': [
        'קלידים',
        ':piano:',
        'Musical Keyboard',
        ':white:',
        ':black:',
        'אורגן',
        'כלי נגינה',
        'מוזיקה',
        'פסנתר'
    ],
    '🪕': [
        'בנג׳ו',
        ':banjo:',
        'כלי מיתר',
        'כלי מיתרים',
        'כלי נגינה',
        'מוזיקה',
        'מוסיקה'
    ],
    '🪗': [
        'אקורדיון',
        ':accordion:',
        'אקורדיאון',
        'מוסיקה',
        'קונצרטינה'
    ],
    '🪘': [
        'תוף גבוה',
        ':long_drum:',
        'לתופף',
        'מתופף',
        'קונגה',
        'קצב',
        'תוף',
        'תופים',
        'תיפוף'
    ],
    '🪉': [
        'נבל',
        ':harp:',
        'cupid',
        'instrument',
        'love',
        'music',
        'orchestra',
        'אהבה',
        'מוזיקה',
        'פריטה',
        'קופידון'
    ],
    '🫈': [
        'יצור שעיר',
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
        'ביגפוט',
        'יטי',
        'ענק',
        'שיער',
        'שעיר'
    ],
    '🎨': [
        'פלטת צבעים',
        ':artist_palette:',
        'Art',
        'Painting',
        'אמן',
        'אמנות',
        'מוזיאון',
        'צבעים',
        'ציור'
    ],
    '🧩': [
        'חלק בפאזל',
        ':puzzle_piece:',
        'Jigsaw Puzzle Piece',
        ':green:',
        'התאמה',
        'חתיכה מהפאזל',
        'פאזל',
        'קשר',
        'רמז'
    ],
    '🎲': [
        'קוביית משחק',
        ':game_die:',
        'Dice',
        ':white:',
        'מהמר',
        'מזל',
        'משחק',
        'קובייה'
    ],
    '🎭': [
        'אמנויות הבמה',
        'performing_arts',
        'Theatre',
        'Theater',
        'Drama Masks',
        'Greek Theatre Masks',
        'Tragedy and Comedy Masks',
        'Venice',
        'במה',
        'דרמה',
        'מסיכות',
        'משחק',
        'פורים',
        'תיאטרון'
    ],
    '🔍': [
        'זכוכית מגדלת נוטה שמאלה',
        ':mag:',
        ':magnifying_glass_tilted_left:',
        'Magnifier',
        'Search Icon',
        'Left-Pointing Magnifying Glass',
        'Find',
        ':transparent:',
        'בלש',
        'זכוכית',
        'חיפוש',
        'מגדלת',
        'שרלוק'
    ],
    '🔎': [
        'זכוכית מגדלת נוטה ימינה',
        ':mag_right:',
        ':magnifying_glass_tilted_right:',
        'Magnifier',
        'Search Icon',
        'Right-Pointing Magnifying Glass',
        'Find',
        ':transparent:',
        'בלש',
        'זכוכית',
        'חוקר',
        'חיפוש',
        'מגדלת'
    ],
    '⌛': [
        'שעון חול',
        ':hourglass:',
        ':hourglass_done:',
        'Hourglass',
        'Time',
        'Egg timer',
        'Empty',
        'Ended',
        'Finished',
        'Sand Clock',
        'זמן'
    ],
    '⏳': [
        'חול זורם בשעון חול',
        ':hourglass_flowing_sand:',
        ':hourglass_not_done:',
        'Hourglass with Flowing Sand',
        'Busy',
        'Time',
        'Egg timer',
        'Flowing',
        'Sand Clock',
        'זורם',
        'חול',
        'שעון'
    ],
    '🕐': [
        'אחת',
        ':clock1:',
        ':one_oclock:',
        'Clock Face One OClock',
        ':gray:',
        ':grey:',
        'Time',
        '01:00',
        '13:00',
        'אחת בצהריים',
        'אחת לפנות בוקר'
    ],
    '🕜': [
        'אחת וחצי',
        ':clock130:',
        ':one_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '01:30',
        '13:30',
        'שעון'
    ],
    '🕑': [
        'שתיים',
        ':clock2:',
        ':two_oclock:',
        'Clock Face Two OClock',
        ':gray:',
        ':grey:',
        'Time',
        '02:00',
        '14:00',
        'שתיים בצהריים',
        'שתיים לפנות בוקר'
    ],
    '🕝': [
        'שתיים וחצי',
        ':clock230:',
        ':two_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '02:30',
        '14:30',
        'שתיים וחצי בצהריים',
        'שתיים וחצי לפנות בוקר'
    ],
    '🕒': [
        'שלוש',
        ':clock3:',
        ':three_oclock:',
        'Clock Face Three OClock',
        ':gray:',
        ':grey:',
        'Time',
        '03:00',
        '15:00',
        'שלוש בצהריים',
        'שלוש לפנות בוקר'
    ],
    '🕞': [
        'שלוש וחצי',
        ':clock330:',
        ':three_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '03:30',
        '15:30',
        'שלוש וחצי בצהריים',
        'שלוש וחצי לפנות בוקר'
    ],
    '🕓': [
        'ארבע',
        ':clock4:',
        ':four_oclock:',
        'Clock Face Four OClock',
        ':gray:',
        ':grey:',
        'Time',
        '04:00',
        '16:00',
        'ארבע אחר הצהריים',
        'ארבע לפנות בוקר'
    ],
    '🕟': [
        'ארבע וחצי',
        ':clock430:',
        ':four_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '04:30',
        '16:30',
        'ארבע וחצי אחר הצהריים',
        'ארבע וחצי לפנות בוקר'
    ],
    '🕔': [
        'חמש',
        ':clock5:',
        ':five_oclock:',
        'Clock Face Five OClock',
        ':gray:',
        ':grey:',
        'Time',
        '05:00',
        '17:00',
        'חמש אחר הצהריים',
        'חמש לפנות בוקר'
    ],
    '🕠': [
        'חמש וחצי',
        ':clock530:',
        ':five_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '05:30',
        '17:30'
    ],
    '🕕': [
        'שש',
        ':clock6:',
        ':size_oclock:',
        'Clock Face Six OClock',
        ':gray:',
        ':grey:',
        'Time',
        '06:00',
        '18:00',
        'שש בבוקר',
        'שש בערב'
    ],
    '🕡': [
        'שש וחצי',
        ':clock630:',
        ':six_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '06:30',
        '18:30'
    ],
    '🕖': [
        'שבע',
        ':clock7:',
        ':seven_oclock:',
        'Clock Face Seven OClock',
        ':gray:',
        ':grey:',
        'Time',
        '07:00',
        '19:00',
        'שבע בבוקר',
        'שבע בערב'
    ],
    '🕢': [
        'שבע וחצי',
        ':clock730:',
        ':sever_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '07:30',
        '19:30'
    ],
    '🕗': [
        'שמונה',
        ':clock8:',
        ':eight_oclock:',
        'Clock Face Eight OClock',
        ':gray:',
        ':grey:',
        'Time',
        '08:00',
        '20:00',
        'שמונה בבוקר',
        'שמונה בערב'
    ],
    '🕣': [
        'שמונה וחצי',
        ':clock830:',
        ':eight_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '08:30',
        '20:30'
    ],
    '🕘': [
        'תשע',
        ':clock9:',
        ':nine_clock:',
        'Clock Face Nine OClock',
        ':gray:',
        ':grey:',
        'Time',
        '09:00',
        '21:00',
        'תשע בבוקר',
        'תשע בערב'
    ],
    '🕤': [
        'תשע וחצי',
        ':clock930:',
        ':nine_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '09:30',
        '21:30'
    ],
    '🕙': [
        'עשר',
        ':clock10:',
        ':ten_oclock:',
        'Clock Face Ten OClock',
        ':gray:',
        ':grey:',
        'Time',
        '10:00',
        '22:00'
    ],
    '🕥': [
        'עשר וחצי',
        ':clock1030:',
        ':ten_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '10:30',
        '22:30'
    ],
    '🕚': [
        'אחת-עשרה',
        ':click11:',
        ':eleven_oclock:',
        'Clock Face Eleven OClock',
        ':gray:',
        ':grey:',
        'Time',
        '11:00',
        '23:00',
        'אחת עשרה בבוקר',
        'אחת עשרה בערב'
    ],
    '🕦': [
        'אחת-עשרה וחצי',
        ':clock1130:',
        ':eleven_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '11:30',
        '23:30',
        'אחת עשרה בבוקר',
        'אחת עשרה בלילה'
    ],
    '🕛': [
        'שתיים-עשרה',
        ':clock12:',
        ':twelve_oclock:',
        'Clock Face Twelve OClock',
        ':gray:',
        ':grey:',
        'Time',
        '12:00',
        '24:00',
        'חצות',
        'צהריים',
        'שתים עשרה'
    ],
    '🕧': [
        'שתיים-עשרה וחצי',
        ':clock1230:',
        ':twelve_thirty:',
        ':gray:',
        ':grey:',
        'Time',
        '00:30',
        '12:30',
        'שתים עשרה וחצי בלילה',
        'שתים עשרה וחצי בצהריים'
    ],
    '♨️': [
        'מעיינות חמים',
        ':hot_springs:',
        'Onsen',
        'Steam',
        ':red:',
        'אדים',
        'חם',
        'מעיינות',
        'קיטור'
    ],
    '💈': [
        'עמוד מספרה',
        ':barber_pole:',
        'Barber Shop',
        'Barbers Stripes',
        'Hairdresser',
        ':blue:',
        ':red:',
        'מספרה',
        'תספורת'
    ],
    '🎪': [
        'אוהל קרקס',
        ':circus_tent:',
        'Big Top',
        'Circus',
        'אוהל',
        'קרקס'
    ],
    '💢': [
        'סמל כעס',
        ':anger_symbol:',
        'Anger Sign',
        'Vein Pop',
        ':red:',
        'כעס',
        'פיצוץ'
    ],
    '🫯': [
        'ענן קרב',
        ':fight_cloud:',
        'argument',
        'brawl',
        'debate',
        'disagreement',
        'fight',
        'ruckus',
        'wrestle',
        'דיון',
        'היאבקות',
        'ויכוח',
        'חילוקי דעות',
        'מהומה',
        'קטטה',
        'קרב'
    ],
    '🗯️': [
        'בועת דיבור כועס מימין',
        ':right_anger_bubble:',
        ':anger_right:',
        'Zig Zag Bubble',
        'Angry Speech Bubble',
        ':white:',
        'בועה',
        'דו-שיח',
        'דיאלוג',
        'דיבור',
        'כועס',
        'ענן'
    ],
    '🗨️': [
        'בועת דיבור משמאל',
        ':left_speech_bubble:',
        ':speech_left:',
        'בועה',
        'דו-שיח',
        'דיאלוג',
        'דיבור',
        'ענן'
    ],
    '💊': [
        'כדור',
        ':pill:',
        'Capsule',
        'Tablet',
        'Drugs',
        'Sick',
        'ill',
        ':yellow:',
        ':red:',
        'חולה',
        'כמוסה',
        'רופא',
        'תרופה'
    ],
    '🎎': [
        'בובות יפניות',
        ':dolls:',
        'Hinamatsuri',
        'Imperial Dolls',
        'Japanese Dolls',
        'בובות',
        'חג',
        'יפני',
        'פסטיבל'
    ],
    '🎏': [
        'דגלים בצורת דגי קוי',
        ':carp_streamer:',
        'Fish Flag',
        'Koinobori',
        'Wind Socks',
        'דגל',
        'חג',
        'חגיגה',
        'יפני',
        'קוי'
    ],
    '🎐': [
        'פעמון רוח',
        ':wind_chime:',
        'Furin',
        'Jellyfish',
        'Wind Bell',
        'חג',
        'חגיגה',
        'יפני',
        'פעמון',
        'רוח'
    ],
    '🎀': [
        'סרט מתנה',
        ':ribbon_bow:',
        'Pink Bow',
        'Bow',
        ':pink:',
        'חגיגה',
        'מסיבה',
        'מתנה',
        'סרט'
    ],
    '🎁': [
        'קופסת מתנה',
        ':wrapped_gift:',
        'Birthday Present',
        'Christmas Present',
        'Gift',
        'Gift Box',
        'Present',
        'Wrapped Present',
        'אריזה',
        'יום הולדת',
        'מסיבה',
        'מתנה',
        'עטוף',
        'קופסה',
        'שי'
    ],
    '🎫': [
        'כרטיס',
        ':ticket:',
        'Ticket Stub',
        'World Tour Ticket',
        'כניסה'
    ],
    '🃏': [
        'ג׳וקר',
        ':joker:',
        'Joker Card',
        'Playing Card Black Joker',
        'משחק',
        'קלף'
    ],
    '💡': [
        'נורה',
        ':light_bulb:',
        'Idea',
        'Electric Light Bulb',
        'אור',
        'חשמל',
        'רעיון'
    ],
    '🔦': [
        'פנס',
        ':flashlight:',
        'Torch',
        'Electric Torch',
        'אור',
        'תאורה'
    ],
    '🏮': [
        'פנס נייר אדום',
        ':izakaya_lantern:',
        ':lantern:',
        ':red_paper_lantern:',
        'Asian Lantern',
        'Japanese Lantern',
        'Red Lantern',
        'Izakaya Lantern',
        ':red:',
        'אדום',
        'יפני',
        'נייר',
        'סיני',
        'פנס'
    ],
    '📦': [
        'חבילה',
        ':package:',
        'Box',
        'Parcel',
        ':brown:',
        'אריזה',
        'מעבר',
        'משלוח',
        'צרור'
    ],
    '📇': [
        'כרטסת',
        ':card_index:',
        'Rolodex',
        'System Card',
        'Card Index',
        'כרטיסיות',
        'רולודקס'
    ],
    '🕳️': [
        'חור',
        ':hole:',
        ':black:',
        'בור'
    ],
    '👁️‍🗨️': [
        'עין בבועת דיבור',
        ':eye_in_speech_bubble:',
        ':eye_speech_bubble:',
        ':eye-in-speech-bubble:',
        'Eye in Speech Bubble',
        'בועת דיבור',
        'עד',
        'עין'
    ],
    '⚜️': [
        'שושן צחור',
        ':fleur_de_lis:',
        'Scouts',
        'New Orleans Saints',
        'חבצלת',
        'מלוכה',
        'פלר דה ליס'
    ],
    '⚗️': [
        'מבחנת כימיה',
        ':alembic:',
        'כימיה',
        'מבחנה',
        'מעבדה',
        'ניסוי'
    ],
    '🕯️': [
        'נר',
        ':candle:',
        ':white:',
        'אור',
        'להבה'
    ],
    '🖼️': [
        'מסגרת עם תמונה',
        ':framed_picture:',
        'Painting',
        'Picture Frame',
        'Frame with Picture',
        'אמנות',
        'מוזיאון',
        'מסגרת',
        'ציור',
        'תמונה'
    ],
    '🛍️': [
        'שקיות קניות',
        ':shopping_bags:',
        'קניות',
        'שופינג',
        'שקיות'
    ],
    '🛒': [
        'עגלת קניות',
        ':shopping_cart:',
        'Shopping Trolley',
        ':shopping_trolley:',
        ':gray:',
        ':grey:',
        'Market',
        'מכולת',
        'סופרמרקט',
        'סל קניות',
        'עגלה',
        'קניות'
    ],
    '🎟️': [
        'כרטיס כניסה',
        ':admission_tickets:',
        'Theater',
        'Theatre',
        'Party',
        'כניסה',
        'כרטיס'
    ],
    '🛎️': [
        'פעמון קבלה',
        ':bellhop_bell:',
        ':yellow:',
        ':gold:',
        'Hotel',
        'Reception',
        'מלון',
        'פעמון',
        'קבלה'
    ],
    '🧾': [
        'קבלה',
        ':receipt:',
        ':white:',
        'Bill',
        'הוכחה',
        'הנהלת חשבונות',
        'חשבונית',
        'ראיית חשבון'
    ],
    '🧮': [
        'חשבונייה',
        ':abacus:',
        'אבקוס',
        'חישוב',
        'חשבון',
        'חשבוניה'
    ],
    '🧫': [
        'צלחת פטרי',
        ':petri_dish:',
        'ביולוגיה',
        'חיידקים',
        'מעבדה',
        'ניסויים',
        'תרבית'
    ],
    '🧹': [
        'מטאטא',
        ':broom:',
        'Brush',
        'Sweep',
        ':yellow:',
        'Tidy',
        'Clean',
        'לטאטא',
        'לנקות',
        'מכשפה'
    ],
    '🎰': [
        'מכונת מזל',
        ':slot_machine:',
        'Casino',
        'Fruit Machine',
        'Gambling',
        'Poker Machine',
        'הימורים',
        'מהמר',
        'מזל',
        'משחק',
        'קזינו'
    ],
    '🦽': [
        'כסא גלגלים ידני',
        ':manual_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        'כיסא גלגלים',
        'כסא גלגלים',
        'נגישות'
    ],
    '🦼': [
        'כסא גלגלים ממונע',
        ':motorized_wheelchair:',
        ':wheelchair:',
        'invalid',
        'disability',
        'accessibility',
        'mobility',
        'כיסא גלגלים',
        'כסא גלגלים',
        'נגישות'
    ],
    '🪔': [
        'מנורת דייה',
        ':diya_lamp:',
        'דייה',
        'הודו',
        'מנורה',
        'מנורת שמן'
    ],
    '🦯': [
        'מקל נחייה',
        ':whie_cane:',
        'נגישות',
        'עיוור'
    ],
    '🩸': [
        'טיפת דם',
        ':drop_of_blood:',
        ':red:',
        'דם',
        'רפואה',
        'תרומת דם'
    ],
    '🩹': [
        'פלסטר',
        ':adhesive_bandage:',
        'חבישה',
        'פצע'
    ],
    '🩺': [
        'סטתוסקופ',
        ':stethoscope:',
        'מַסְכֵּת',
        'רופא'
    ],
    '🪶': [
        'נוצה',
        ':feather:',
        'Animal',
        'לעוף',
        'נוצות',
        'ציפורים'
    ],
    '🪤': [
        'מלכודת עכברים',
        ':mouse_trap:',
        'להפיל בפח',
        'מלכודת',
        'פח'
    ],
    '🫖': [
        'קנקן תה',
        ':teapot:',
        'משקה חם',
        'קנקן',
        'תה'
    ],
    '🪨': [
        'סלע',
        ':rock:',
        ':gray:',
        ':grey:',
        'אבן',
        'בולדר',
        'סלעים',
        'קשה'
    ],
    '🪵': [
        'בול עץ',
        ':wood:',
        ':brown:',
        'בולי עץ',
        'גזע עץ',
        'עץ',
        'עצים',
        'עצים לאח'
    ],
    '🪄': [
        'שרביט קסמים',
        ':magin_wand:',
        'מכשף',
        'מכשפה',
        'קוסם',
        'קוסמים',
        'קסם',
        'קסמים',
        'שרביט'
    ],
    '🔮': [
        'כדור בדולח',
        ':crystal_ball:',
        'Clairvoyant',
        'Fortune Teller',
        'Psychic',
        'Purple Crystal',
        ':purple:',
        'מזל',
        'נבואה',
        'ניבוי',
        'עתידות',
        'קריסטל',
        'ראיית הנולד'
    ],
    '🪅': [
        'פיניאטה',
        ':pinata:',
        ':piñata:',
        'חגיגה',
        'מסיבה',
        'פינייטה'
    ],
    '🪆': [
        'בבושקה',
        ':nesting_dolls:',
        'Matryoshka',
        'בובה',
        'בובות בבושקה',
        'מטריושקה',
        'רוסית'
    ],
    '🪡': [
        'מחט',
        ':swing_needle:',
        'לרקום',
        'לתפור',
        'רקמה',
        'תפירה'
    ],
    '🪢': [
        'קשר',
        ':knot:',
        ':red:',
        ':blue:',
        'חבל',
        'לקשור',
        'עניבה',
        'קשירה'
    ],
    '🪙': [
        'מטבע',
        ':coin:',
        'אוצר',
        'זהב',
        'כסף',
        'מטבעות'
    ],
    '🪃': [
        'בומרנג',
        ':boomerang:',
        ':brown:',
        'אוסטרליה',
        'חרב פיפיות',
        'לחזור כבומרנג'
    ],
    '🪥': [
        'מברשת שיניים',
        ':toothbrush:',
        'דנטלי',
        'היגיינת הפה',
        'לצחצח',
        'מברשת',
        'צחצוח',
        'שיניים'
    ],
    '🪦': [
        'מצבה',
        ':headstone:',
        ':gray:',
        ':grey:',
        'אזכרה',
        'בית עלמין',
        'בית קברות',
        'מוות',
        'מציבה',
        'קבורה',
        'קבר'
    ],
    '🪧': [
        'כרזה',
        ':placard:',
        'הודעה',
        'הפגנה',
        'מודעה',
        'פלקט',
        'שלט'
    ],
    '🪒': [
        'סכין גילוח',
        ':razor:',
        'גילוח',
        'חד',
        'להתגלח',
        'סכין',
        'תער'
    ],
    '🫙': [
        'צנצנת',
        ':jar:',
        ':transparent:',
        'אחסון',
        'מיכל',
        'ריק'
    ],
    '🛞': [
        'גלגל',
        ':wheel:',
        'Vehicles',
        'Cars',
        ':black:',
        'אוטו',
        'מכונית',
        'מעגל',
        'סיבוב',
        'עיגול',
        'צמיג',
        'רכב'
    ],
    '🛟': [
        'גלגל הצלה',
        ':ring_buoy:',
        'Life Preserver',
        'Life Ring',
        'Boats',
        'Safety',
        'Water',
        'Lifesaving',
        ':red:',
        ':white:',
        'בטיחות',
        'גלגל',
        'הצילו',
        'הצלה',
        'מצוף'
    ],
    '🪬': [
        'חמסה',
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
        'הגנה',
        'כף יד',
        'מזל',
        'סמל',
        'עין הרע',
        'קמע'
    ],
    '🪩': [
        'כדור מראה',
        ':mirror_ball:',
        'Disco Ball',
        'בילויים',
        'דיסקו',
        'כדור דיסקו',
        'מסיבות',
        'נצנצים',
        'ריקודים'
    ],
    '🪫': [
        'סוללה נמוכה',
        ':low_battery:',
        ':red:',
        'Energy',
        'Red',
        'Device',
        'Smartphone',
        'Computer',
        'Console',
        'אנרגיה',
        'בטריה',
        'חשמל',
        'מעט אנרגיה',
        'מרוקן',
        'סוללה'
    ],
    '🩻': [
        'רנטגן',
        ':x_ray:',
        ':x-ray:',
        ':blue:',
        'בדיקה',
        'עצמות',
        'קרינה',
        'קרני רנטגן',
        'רופא',
        'רופאה',
        'שיקוף',
        'שלד'
    ],
    '🫧': [
        'בועות',
        ':bubbles:',
        'Soap Suds',
        'Carbonation',
        'Effervescent Personality',
        ':transparent:',
        'גיהוק',
        'מתחת למים',
        'נקי',
        'סבון',
        'פנינים',
        'צדפה',
        'קונכייה',
        'תת-ימי'
    ],
    '🪪': [
        'תעודת זהות',
        ':identification_card:',
        'Identity',
        'Passport',
        'ID',
        'Country',
        'Security',
        'Travel',
        'אבטחה',
        'דרכון',
        'זיהוי',
        'כרטיס',
        'רישיון',
        'רשמי',
        'ת״ז',
        'תעודה מזהה',
        'תעודת זהות ביומטרית'
    ],
    '🧿': [
        'קמע',
        ':nazar_amulet:',
        'Evil Eye',
        ':blue:',
        'אבן טובה',
        'מזל',
        'נגד עין הרע'
    ],
    '🧸': [
        'דובי',
        ':teddy_bear:',
        'Toy',
        ':brown:',
        'Baby',
        'Child',
        'Children',
        'בובה',
        'דובון',
        'ילדים',
        'צעצוע'
    ],
    '🪽': [
        'כנף',
        ':wing:',
        'Fly',
        ':white:',
        'טיסה',
        'כנפיים',
        'מיתולוגיה',
        'מלאכים',
        'עופות',
        'ציפורים',
        'תעופה'
    ],
    '🪭': [
        'מניפת יד מתקפלת',
        ':folding_hand_fan:',
        'Fan',
        'Manual fan',
        'Summer',
        ':red:',
        'חם',
        'לפלרטט',
        'לקרר',
        'לרקוד',
        'מאוורר',
        'מניפה',
        'מניפת יד',
        'קירור'
    ],
    '🪮': [
        'מסרק שיער',
        ':hair_pick:',
        'Black culture',
        'Black pride',
        ':black:',
        'אפרו',
        'טיפוח',
        'מסרק',
        'סידור שיער',
        'שיער',
        'תלתלים'
    ],
    '🪈': [
        'חליל',
        ':flute:',
        'Plastic flute',
        'Metal plute',
        'Bamboo flute',
        'Musical instrument',
        ':brown:',
        'חליל עץ',
        'חלילית',
        'כלי נשיפה',
        'מוזיקה',
        'נגינה'
    ],
    '🪇': [
        'מאראקס',
        ':maracas:',
        'חגיגה',
        'כלי הקשה',
        'לטינית',
        'מוזיקה',
        'מסיבה',
        'מרקה',
        'נגינה',
        'צ׳ה צ׳ה',
        'ריקוד',
        'תיפוף'
    ],
    '🪏': [
        'מעדר',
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
        'את',
        'חפירה',
        'לחפור'
    ],
    '🧨': [
        'זיקוקין די נור',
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
        'דינמיט',
        'זיקוקים',
        'חזיז'
    ],
    '🧧': [
        'מעטפה אדומה',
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
        'כסף',
        'מזל טוב',
        'מתנה',
        'סין'
    ],
    '📣': [
        'מגפון בלי ידית',
        ':megaphone:',
        'Announcement',
        'cheering',
        'sound',
        'כרוז',
        'מגפון',
        'עידוד'
    ],
    '🎤': [
        'מיקרופון',
        ':microphone:',
        'Music',
        'karaoke',
        'mic',
        'sing',
        'sound',
        'הקלטה',
        'לשיר',
        'מוזיקה',
        'קריוקי',
        'שירה'
    ],
    '🎠': [
        'סוס בקרוסלה',
        ':carousel_horse:',
        'Travel',
        'carousel',
        'entertainment',
        'horse',
        'לונה פארק',
        'סוס',
        'פארק שעשועים',
        'קרוסלה'
    ]
};
