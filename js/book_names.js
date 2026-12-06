(function () {
  const CB = (window.HolyBible = window.HolyBible || {});

  // Canonical 73-book ID order for compact array-to-object expansion
  const IDS = [
    'GEN','EXO','LEV','NUM','DEU',
    'JOS','JDG','RUT','1SA','2SA','1KI','2KI','1CH','2CH','EZR','NEH','TOB','JDT','EST','1MA','2MA',
    'JOB','PSA','PRO','ECC','SOL','WIS','SIR',
    'ISA','JER','LAM','BAR','EZE','DAN','HOS','JOE','AMO','OBA','JON','MIC','NAH','HAB','ZEP','HAG','ZEC','MAL',
    'MAT','MAR','LUK','JOH','ACT',
    'ROM','1CO','2CO','GAL','EPH','PHI','COL','1TH','2TH','1TI','2TI','TIT','PHM','HEB',
    'JAM','1PE','2PE','1JO','2JO','3JO','JUD','REV'
  ];

  function map73(arr) {
    const out = {};
    for (let i = 0; i < IDS.length; i++) out[IDS[i]] = arr[i];
    return out;
  }

  CB.BOOK_NAMES = {
    tgl: map73([
      'Genesis','Exodo','Levitico','Mga Bilang','Deuteronomio',
      'Josue','Mga Hukom','Ruth','1 Samuel','2 Samuel','1 Mga Hari','2 Mga Hari','1 Mga Cronica','2 Mga Cronica','Ezra','Nehemias','Tobit','Judit','Ester','1 Macabeo','2 Macabeo',
      'Job','Mga Awit','Mga Kawikaan','Mangangaral','Awit ni Solomon','Karunungan','Sirac',
      'Isaias','Jeremias','Mga Panaghoy','Baruc','Ezekiel','Daniel','Oseas','Joel','Amos','Obadias','Jonas','Mikas','Nahum','Habakuk','Zefanias','Hagai','Zacarias','Malakias',
      'Mateo','Marcos','Lucas','Juan','Mga Gawa',
      'Mga Taga-Roma','1 Mga Taga-Corinto','2 Mga Taga-Corinto','Mga Taga-Galacia','Mga Taga-Efeso','Mga Taga-Filipos','Mga Taga-Colosas','1 Mga Taga-Tesalonica','2 Mga Taga-Tesalonica','1 Timoteo','2 Timoteo','Tito','Filemon','Mga Hebreo',
      'Santiago','1 Pedro','2 Pedro','1 Juan','2 Juan','3 Juan','Judas','Pahayag'
    ]),
    ceb: map73([
      'Genesis','Exodo','Levitico','Mga Numero','Deuteronomio',
      'Josue','Mga Maghuhukom','Rut','1 Samuel','2 Samuel','1 Mga Hari','2 Mga Hari','1 Mga Cronicas','2 Mga Cronicas','Esdras','Nehemias','Tobit','Judit','Ester','1 Macabeo','2 Macabeo',
      'Job','Mga Salmo','Mga Proverbio','Ecclesiastes','Awit ni Solomon','Kaalam','Sirac',
      'Isaias','Jeremias','Mga Pagbangotan','Baruc','Ezequiel','Daniel','Oseas','Joel','Amos','Abdias','Jonas','Miqueas','Nahum','Habacuc','Sofonias','Hageo','Zacarias','Malaquias',
      'Mateo','Marcos','Lucas','Juan','Mga Buhat',
      'Mga Taga-Roma','1 Mga Taga-Corinto','2 Mga Taga-Corinto','Mga Taga-Galacia','Mga Taga-Efeso','Mga Taga-Filipos','Mga Taga-Colosas','1 Mga Taga-Tesalonica','2 Mga Taga-Tesalonica','1 Timoteo','2 Timoteo','Tito','Filemon','Mga Hebreo',
      'Santiago','1 Pedro','2 Pedro','1 Juan','2 Juan','3 Juan','Judas','Gipadayag'
    ]),
    pam: map73([
      'Genesis','Exodo','Levitico','Ding Bilang','Deuteronomio',
      'Josue','Ding Ukum','Rut','1 Samuel','2 Samuel','1 Ding Ari','2 Ding Ari','1 Ding Cronica','2 Ding Cronica','Esdras','Nehemias','Tobit','Judit','Ester','1 Macabeo','2 Macabeo',
      'Job','Ding Salmo','Ding Kasebian','Talapangaral','Kanta nang Solomon','Kabiasnan','Sirac',
      'Isaias','Jeremias','Ding Panangis','Baruc','Ezequiel','Daniel','Oseas','Joel','Amos','Abdias','Jonas','Miqueas','Nahum','Habacuc','Sofonias','Ageo','Zacarias','Malaquias',
      'Mateo','Marcos','Lucas','Juan','Ding Gawa',
      'Ding Taga-Roma','1 Ding Taga-Corinto','2 Ding Taga-Corinto','Ding Taga-Galacia','Ding Taga-Efeso','Ding Taga-Filipos','Ding Taga-Colosas','1 Ding Taga-Tesalonica','2 Ding Taga-Tesalonica','1 Timoteo','2 Timoteo','Tito','Filemon','Ding Hebreo',
      'Santiago','1 Pedro','2 Pedro','1 Juan','2 Juan','3 Juan','Judas','Kapahayagan'
    ]),
    ilo: map73([
      'Genesis','Exodo','Levitico','Dagiti Numero','Deuteronomio',
      'Josue','Dagiti Uk-ukom','Ruth','1 Samuel','2 Samuel','1 Ar-ari','2 Ar-ari','1 Cronicas','2 Cronicas','Esdras','Nehemias','Tobit','Judit','Ester','1 Macabeo','2 Macabeo',
      'Job','Dagiti Salmo','Dagiti Proverbio','Eclesiastes','Kanta ni Solomon','Sirib','Sirac',
      'Isaias','Jeremias','Dagiti Un-unnoy','Baruc','Ezequiel','Daniel','Oseas','Joel','Amos','Abdias','Jonas','Mikias','Nahum','Habakuk','Sofonias','Hageo','Zacarias','Malakias',
      'Mateo','Marcos','Lucas','Juan','Dagiti Aramid',
      'Dagiti Taga-Roma','1 Dagiti Taga-Corinto','2 Dagiti Taga-Corinto','Dagiti Taga-Galacia','Dagiti Taga-Efeso','Dagiti Taga-Filipos','Dagiti Taga-Colosas','1 Dagiti Taga-Tesalonica','2 Dagiti Taga-Tesalonica','1 Timoteo','2 Timoteo','Tito','Filemon','Dagiti Hebreo',
      'Santiago','1 Pedro','2 Pedro','1 Juan','2 Juan','3 Juan','Judas','Paltiing'
    ]),
    hil: map73([
      'Genesis','Exodo','Levitico','Mga Numero','Deuteronomio',
      'Josue','Mga Hukom','Rut','1 Samuel','2 Samuel','1 Mga Hari','2 Mga Hari','1 Mga Cronica','2 Mga Cronica','Esdras','Nehemias','Tobit','Judit','Ester','1 Macabeo','2 Macabeo',
      'Job','Mga Salmo','Mga Hulubaton','Manugwali','Ambahanon ni Solomon','Kaalam','Sirac',
      'Isaias','Jeremias','Mga Panalambiton','Baruc','Ezequiel','Daniel','Oseas','Joel','Amos','Abdias','Jonas','Miqueas','Nahum','Habacuc','Sofonias','Hageo','Zacarias','Malaquias',
      'Mateo','Marcos','Lucas','Juan','Mga Binuhatan',
      'Mga Taga-Roma','1 Mga Taga-Corinto','2 Mga Taga-Corinto','Mga Taga-Galacia','Mga Taga-Efeso','Mga Taga-Filipos','Mga Taga-Colosas','1 Mga Taga-Tesalonica','2 Mga Taga-Tesalonica','1 Timoteo','2 Timoteo','Tito','Filemon','Mga Hebreo',
      'Santiago','1 Pedro','2 Pedro','1 Juan','2 Juan','3 Juan','Judas','Bugna'
    ]),
    lat: map73([
      'Genesis','Exodus','Leviticus','Numeri','Deuteronomium',
      'Iosue','Iudices','Ruth','1 Regum (1 Samuelis)','2 Regum (2 Samuelis)','3 Regum (1 Regum)','4 Regum (2 Regum)','1 Paralipomenon','2 Paralipomenon','1 Esdrae','2 Esdrae (Nehemiae)','Tobias','Iudith','Esther','1 Machabaeorum','2 Machabaeorum',
      'Iob','Psalmi','Proverbia','Ecclesiastes','Canticum Canticorum','Sapientia','Ecclesiasticus (Sirach)',
      'Isaias','Ieremias','Lamentationes','Baruch','Ezechiel','Daniel','Osee','Ioel','Amos','Abdias','Ionas','Michaeas','Nahum','Habacuc','Sophonias','Aggaeus','Zacharias','Malachias',
      'Matthaeus','Marcus','Lucas','Ioannes','Actus Apostolorum',
      'Ad Romanos','1 Ad Corinthios','2 Ad Corinthios','Ad Galatas','Ad Ephesios','Ad Philippenses','Ad Colossenses','1 Ad Thessalonicenses','2 Ad Thessalonicenses','1 Ad Timotheum','2 Ad Timotheum','Ad Titum','Ad Philemonem','Ad Hebraeos',
      'Iacobi','1 Petri','2 Petri','1 Ioannis','2 Ioannis','3 Ioannis','Iudae','Apocalypsis'
    ]),
    spa: map73([
      'Génesis','Éxodo','Levítico','Números','Deuteronomio',
      'Josué','Jueces','Rut','1 Samuel','2 Samuel','1 Reyes','2 Reyes','1 Crónicas','2 Crónicas','Esdras','Nehemías','Tobías','Judit','Ester','1 Macabeos','2 Macabeos',
      'Job','Salmos','Proverbios','Eclesiastés','Cantar de los Cantares','Sabiduría','Eclesiástico (Sirácida)',
      'Isaías','Jeremías','Lamentaciones','Baruc','Ezequiel','Daniel','Oseas','Joel','Amós','Abdías','Jonás','Miqueas','Nahúm','Habacuc','Sofonías','Hageo','Zacarías','Malaquías',
      'Mateo','Marcos','Lucas','Juan','Hechos de los Apóstoles',
      'Romanos','1 Corintios','2 Corintios','Gálatas','Efesios','Filipenses','Colosenses','1 Tesalonicenses','2 Tesalonicenses','1 Timoteo','2 Timoteo','Tito','Filemón','Hebreos',
      'Santiago','1 Pedro','2 Pedro','1 Juan','2 Juan','3 Juan','Judas','Apocalipsis'
    ]),
    fra: map73([
      'Genèse','Exode','Lévitique','Nombres','Deutéronome',
      'Josué','Juges','Ruth','1 Samuel','2 Samuel','1 Rois','2 Rois','1 Chroniques','2 Chroniques','Esdras','Néhémie','Tobie','Judith','Esther','1 Maccabées','2 Maccabées',
      'Job','Psaumes','Proverbes','Ecclésiaste','Cantique des Cantiques','Sagesse','Siracide (Ecclésiastique)',
      'Isaïe','Jérémie','Lamentations','Baruch','Ézéchiel','Daniel','Osée','Joël','Amos','Abdias','Jonas','Michée','Nahum','Habacuc','Sophonie','Aggée','Zacharie','Malachie',
      'Matthieu','Marc','Luc','Jean','Actes des Apôtres',
      'Romains','1 Corinthiens','2 Corinthiens','Galates','Éphésiens','Philippiens','Colossiens','1 Thessaloniciens','2 Thessaloniciens','1 Timothée','2 Timothée','Tite','Philémon','Hébreux',
      'Jacques','1 Pierre','2 Pierre','1 Jean','2 Jean','3 Jean','Jude','Apocalypse'
    ]),
    por: map73([
      'Gênesis','Êxodo','Levítico','Números','Deuteronômio',
      'Josué','Juízes','Rute','1 Samuel','2 Samuel','1 Reis','2 Reis','1 Crônicas','2 Crônicas','Esdras','Neemias','Tobias','Judite','Ester','1 Macabeus','2 Macabeus',
      'Jó','Salmos','Provérbios','Eclesiastes','Cântico dos Cânticos','Sabedoria','Eclesiástico (Sirácida)',
      'Isaías','Jeremias','Lamentações','Baruque','Ezequiel','Daniel','Oséias','Joel','Amós','Obadias','Jonas','Miquéias','Naum','Habacuque','Sofonias','Ageu','Zacarias','Malaquias',
      'Mateus','Marcos','Lucas','João','Atos dos Apóstolos',
      'Romanos','1 Coríntios','2 Coríntios','Gálatas','Efésios','Filipenses','Colossenses','1 Tessalonicenses','2 Tessalonicenses','1 Timóteo','2 Timóteo','Tito','Filemom','Hebreus',
      'Tiago','1 Pedro','2 Pedro','1 João','2 João','3 João','Judas','Apocalipse'
    ]),
    zhm: map73([
      '创世记','出埃及记','利未记','民数记','申命记',
      '约书亚记','士师记','路得记','撒母耳记上','撒母耳记下','列王纪上','列王纪下','历代志上','历代志下','以斯拉记','尼希米记','多俾亚传','友弟德传','以斯帖记','玛加伯上','玛加伯下',
      '约伯记','诗篇','箴言','传道书','雅歌','智慧书','德训篇',
      '以赛亚书','耶利米书','耶利米哀歌','巴录书','以西结书','但以理书','何西阿书','约珥书','阿摩司书','俄巴底亚书','约拿书','弥迦书','那鸿书','哈巴谷书','西番雅书','哈该书','撒迦利亚书','玛拉基书',
      '马太福音','马可福音','路加福音','约翰福音','使徒行传',
      '罗马书','哥林多前书','哥林多后书','加拉太书','以弗所书','腓立比书','歌罗西书','帖撒罗尼迦前书','帖撒罗尼迦后书','提摩太前书','提摩太后书','提多书','腓利门书','希伯来书',
      '雅各书','彼得前书','彼得后书','约翰一书','约翰二书','约翰三书','犹大书','启示录'
    ]),
    zhc: map73([
      '創世紀','出谷紀','肋未紀','戶籍紀','申命紀',
      '若蘇厄書','民長紀','盧德傳','撒慕爾紀上','撒慕爾紀下','列王紀上','列王紀下','編年紀上','編年紀下','厄斯德拉上','厄斯德拉下','多俾亞傳','友弟德傳','艾斯德爾傳','瑪加伯上','瑪加伯下',
      '約伯傳','聖詠集','箴言','訓道篇','雅歌','智慧篇','德訓篇',
      '依撒意亞','耶肋米亞','哀歌','巴路克','厄則克耳','達尼爾','歐瑟亞','岳厄爾','亞毛斯','亞北底亞','約納','米該亞','納鴻','哈巴谷','索福尼亞','哈蓋','匝加利亞','瑪拉基亞',
      '瑪竇福音','馬爾谷福音','路加福音','若望福音','宗徒大事錄',
      '羅馬書','格林多前書','格林多後書','迦拉達書','厄弗所書','斐理伯書','哥羅森書','得撒洛尼前書','得撒洛尼後書','弟茂德前書','弟茂德後書','弟鐸書','費肋孟書','希伯來書',
      '雅各伯書','伯多祿前書','伯多祿後書','若望一書','若望二書','若望三書','猶達書','默示錄'
    ]),
    zhf: map73([
      '創世記','出埃及記','利未記','民數記','申命記',
      '約書亞記','士師記','路得記','撒母耳記上','撒母耳記下','列王紀上','列王紀下','歷代志上','歷代志下','以斯拉記','尼希米記','多俾亞傳','友弟德傳','以斯帖記','瑪加伯上','瑪加伯下',
      '約伯記','詩篇','箴言','傳道書','雅歌','智慧篇','德訓篇',
      '以賽亞書','耶利米書','耶利米哀歌','巴路克','以西結書','但以理書','何西阿書','約珥書','阿摩司書','俄巴底亞書','約拿書','彌迦書','那鴻書','哈巴谷書','西番雅書','哈該書','撒迦利亞書','瑪拉基書',
      '馬太福音','馬可福音','路加福音','約翰福音','使徒行傳',
      '羅馬書','哥林多前書','哥林多後書','加拉太書','以弗所書','腓立比書','歌羅西書','帖撒羅尼迦前書','帖撒羅尼迦後書','提摩太前書','提摩太後書','提多書','腓利門書','希伯來書',
      '雅各書','彼得前書','彼得後書','約翰一書','約翰二書','約翰三書','猶大書','啟示錄'
    ]),
    kor: map73([
      '창세기','탈출기','레위기','민수기','신명기',
      '여호수아기','판관기','룻기','사무엘기 상권','사무엘기 하권','열왕기 상권','열왕기 하권','역대기 상권','역대기 하권','에즈라기','느헤미야기','토빗기','유딧기','에스테르기','마카베오기 상권','마카베오기 하권',
      '욥기','시편','잠언','코헬렛','아가','지혜서','집회서',
      '이사야서','예레미야서','애가','바룩서','에제키엘서','다니엘서','호세아서','요엘서','아모스서','오바드야서','요나서','미카서','나훔서','하바쿡서','스바니야서','하까이서','즈카르야서','말라키서',
      '마태오 복음서','마르코 복음서','루카 복음서','요한 복음서','사도행전',
      '로마서','코린토 1서','코린토 2서','갈라티아서','에페소서','필리피서','콜로새서','테살로니카 1서','테살로니카 2서','티모테오 1서','티모테오 2서','티토서','필레몬서','히브리서',
      '야고보서','베드로 1서','베드로 2서','요한 1서','요한 2서','요한 3서','유다서','요한 묵시록'
    ]),
    jpn: map73([
      '創世記','出エジプト記','レビ記','民数記','申命記',
      'ヨシュア記','士師記','ルツ記','サムエル記上','サムエル記下','列王記上','列王記下','歴代志上','歴代志下','エズラ記','ネヘミヤ記','トビト記','ユディト記','エステル記','マカバイ記一','マカバイ記二',
      'ヨブ記','詩篇','箴言','伝道の書','雅歌','知恵の書','シラ書',
      'イザヤ書','エレミヤ書','哀歌','バルク書','エゼキエル書','ダニエル書','ホセア書','ヨエル書','アモス書','オバデヤ書','ヨナ書','ミカ書','ナホム書','ハバクク書','ゼパニヤ書','ハガイ書','ゼカリヤ書','マラキ書',
      'マタイによる福音書','マルコによる福音書','ルカによる福音書','ヨハネによる福音書','使徒行伝',
      'ローマ人への手紙','コリント人への第一の手紙','コリント人への第二の手紙','ガラテヤ人への手紙','エペソ人への手紙','ピリピ人への手紙','コロサイ人への手紙','テサロニケ人への第一の手紙','テサロニケ人への第二の手紙','テモテへの第一の手紙','テモテへの第二の手紙','テトスへの手紙','ピレモンへの手紙','ヘブル人への手紙',
      'ヤコブの手紙','ペテロの第一の手紙','ペテロの第二の手紙','ヨハネの第一の手紙','ヨハネの第二の手紙','ヨハネの第三の手紙','ユダの手紙','ヨハネの黙示録'
    ]),
    ind: map73([
      'Kejadian','Keluaran','Imamat','Bilangan','Ulangan',
      'Yosua','Hakim-hakim','Rut','1 Samuel','2 Samuel','1 Raja-raja','2 Raja-raja','1 Tawarikh','2 Tawarikh','Ezra','Nehemia','Tobit','Yudit','Ester','1 Makabe','2 Makabe',
      'Ayub','Mazmur','Amsal','Pengkhotbah','Kidung Agung','Kebijaksanaan Salomo','Sirakh',
      'Yesaya','Yeremia','Ratapan','Barukh','Yehezkiel','Daniel','Hosea','Yoel','Amos','Obaja','Yunus','Mikha','Nahum','Habakuk','Zefanya','Hagai','Zakharia','Maleakhi',
      'Matius','Markus','Lukas','Yohanes','Kisah Para Rasul',
      'Roma','1 Korintus','2 Korintus','Galatia','Efesus','Filipi','Kolose','1 Tesalonika','2 Tesalonika','1 Timotius','2 Timotius','Titus','Filemon','Ibrani',
      'Yakobus','1 Petrus','2 Petrus','1 Yohanes','2 Yohanes','3 Yohanes','Yudas','Wahyu'
    ]),
    rus: map73([
      'Бытие','Исход','Левит','Числа','Второзаконие',
      'Иисус Навин','Судьи','Руфь','1 Царств','2 Царств','3 Царств','4 Царств','1 Паралипоменон','2 Паралипоменон','1 Ездры','Неемия','Товит','Иудифь','Есфирь','1 Маккавейская','2 Маккавейская',
      'Иов','Псалтирь','Притчи','Екклесиаст','Песнь Песней','Премудрость Соломона','Премудрость Сираха',
      'Исаия','Иеремия','Плач Иеремии','Варух','Иезекииль','Даниил','Осия','Иоиль','Амос','Авдий','Иона','Михей','Наум','Аввакум','Софония','Аггей','Захария','Малахия',
      'От Матфея','От Марка','От Луки','От Иоанна','Деяния Апостолов',
      'К Римлянам','1 Коринфянам','2 Коринфянам','К Галатам','К Ефесянам','К Филиппийцам','К Колоссянам','1 Фессалоникийцам','2 Фессалоникийцам','1 Тимофею','2 Тимофею','К Титу','К Филимону','К Евреям',
      'Иакова','1 Петра','2 Петра','1 Иоанна','2 Иоанна','3 Иоанна','Иуды','Откровение'
    ]),
    nob: map73([
      '1. Mosebok','2. Mosebok','3. Mosebok','4. Mosebok','5. Mosebok',
      'Josva','Dommerne','Rut','1. Samuel','2. Samuel','1. Kongebok','2. Kongebok','1. Krønikebok','2. Krønikebok','Esra','Nehemja','Tobit','Judit','Ester','1. Makkabeerbok','2. Makkabeerbok',
      'Job','Salmene','Ordspråkene','Forkynneren','Høysangen','Visdommens bok','Sirak',
      'Jesaja','Jeremia','Klagesangene','Baruk','Esekiel','Daniel','Hosea','Joel','Amos','Obadja','Jona','Mika','Nahum','Habakkuk','Sefanja','Haggai','Sakarja','Malaki',
      'Matteus','Markus','Lukas','Johannes','Apostlenes gjerninger',
      'Romerne','1. Korinter','2. Korinter','Galaterne','Efeserne','Filipperne','Kolosserne','1. Tessaloniker','2. Tessaloniker','1. Timoteus','2. Timoteus','Titus','Filemon','Hebreerne',
      'Jakob','1. Peter','2. Peter','1. Johannes','2. Johannes','3. Johannes','Judas','Johannes’ åpenbaring'
    ]),
    nno: map73([
      '1. Mosebok','2. Mosebok','3. Mosebok','4. Mosebok','5. Mosebok',
      'Josva','Domarane','Rut','1. Samuel','2. Samuel','1. Kongebok','2. Kongebok','1. Krønikebok','2. Krønikebok','Esra','Nehemja','Tobit','Judit','Ester','1. Makkabearbok','2. Makkabearbok',
      'Job','Salmane','Ordtøka','Forkynnaren','Høgsongen','Visdomsboka','Sirak',
      'Jesaja','Jeremia','Klagesongane','Baruk','Esekiel','Daniel','Hosea','Joel','Amos','Obadja','Jona','Mika','Nahum','Habakkuk','Sefanja','Haggai','Sakarja','Malaki',
      'Matteus','Markus','Lukas','Johannes','Apostelgjerningane',
      'Romarane','1. Korintar','2. Korintar','Galatarane','Efesarane','Filipparane','Kolossarane','1. Tessalonikar','2. Tessalonikar','1. Timoteus','2. Timoteus','Titus','Filemon','Hebrearane',
      'Jakob','1. Peter','2. Peter','1. Johannes','2. Johannes','3. Johannes','Judas','Johannes’ openberring'
    ]),
    swe: map73([
      '1 Moseboken','2 Moseboken','3 Moseboken','4 Moseboken','5 Moseboken',
      'Josua','Domarboken','Rut','1 Samuelsboken','2 Samuelsboken','1 Kungaboken','2 Kungaboken','1 Krönikeboken','2 Krönikeboken','Esra','Nehemja','Tobit','Judit','Ester','1 Mackabeerboken','2 Mackabeerboken',
      'Job','Psaltaren','Ordspråksboken','Predikaren','Höga visan','Salomos vishet','Jesus Syraks vishet',
      'Jesaja','Jeremia','Klagovisorna','Baruk','Hesekiel','Daniel','Hosea','Joel','Amos','Obadja','Jona','Mika','Nahum','Habackuk','Sefanja','Haggai','Sakarja','Malaki',
      'Matteus','Markus','Lukas','Johannes','Apostlagärningarna',
      'Romarbrevet','1 Korintierbrevet','2 Korintierbrevet','Galaterbrevet','Efesierbrevet','Filipperbrevet','Kolosserbrevet','1 Tessalonikerbrevet','2 Tessalonikerbrevet','1 Timoteusbrevet','2 Timoteusbrevet','Titusbrevet','Filemonbrevet','Hebreerbrevet',
      'Jakobs brev','1 Petrusbrevet','2 Petrusbrevet','1 Johannesbrevet','2 Johannesbrevet','3 Johannesbrevet','Judas brev','Uppenbarelseboken'
    ]),
    dan: map73([
      '1. Mosebog','2. Mosebog','3. Mosebog','4. Mosebog','5. Mosebog',
      'Josva','Dommerne','Ruth','1. Samuel','2. Samuel','1. Kongebog','2. Kongebog','1. Krønikebog','2. Krønikebog','Ezra','Nehemias','Tobit','Judit','Ester','1. Makkabæerbog','2. Makkabæerbog',
      'Job','Salmerne','Ordsprogene','Prædikeren','Højsangen','Visdommens Bog','Siraks Bog',
      'Esajas','Jeremias','Klagesangene','Baruk','Ezekiel','Daniel','Hoseas','Joel','Amos','Obadias','Jonas','Mika','Nahum','Habakkuk','Sefanias','Haggaj','Zakarias','Malakias',
      'Matthæus','Markus','Lukas','Johannes','Apostlenes Gerninger',
      'Romerne','1. Korinther','2. Korinther','Galaterne','Efeserne','Filipperne','Kolossenserne','1. Thessaloniker','2. Thessaloniker','1. Timotheus','2. Timotheus','Titus','Filemon','Hebræerne',
      'Jakob','1. Peter','2. Peter','1. Johannes','2. Johannes','3. Johannes','Judas','Johannes’ Åbenbaring'
    ]),
    nld: map73([
      'Genesis','Exodus','Leviticus','Numeri','Deuteronomium',
      'Jozua','Rechters','Ruth','1 Samuël','2 Samuël','1 Koningen','2 Koningen','1 Kronieken','2 Kronieken','Ezra','Nehemia','Tobit','Judit','Ester','1 Makkabeeën','2 Makkabeeën',
      'Job','Psalmen','Spreuken','Prediker','Hooglied','Wijsheid','Jezus Sirach',
      'Jesaja','Jeremia','Klaagliederen','Baruch','Ezechiël','Daniël','Hosea','Joël','Amos','Obadja','Jona','Micha','Nahum','Habakuk','Sefanja','Haggaï','Zacharia','Maleachi',
      'Matteüs','Marcus','Lucas','Johannes','Handelingen',
      'Romeinen','1 Korintiërs','2 Korintiërs','Galaten','Efeziërs','Filippenzen','Kolossenzen','1 Tessalonicenzen','2 Tessalonicenzen','1 Timoteüs','2 Timoteüs','Titus','Filemon','Hebreeën',
      'Jakobus','1 Petrus','2 Petrus','1 Johannes','2 Johannes','3 Johannes','Judas','Openbaring'
    ]),
    deu: map73([
      '1. Mose (Genesis)','2. Mose (Exodus)','3. Mose (Levitikus)','4. Mose (Numeri)','5. Mose (Deuteronomium)',
      'Josua','Richter','Rut','1. Samuel','2. Samuel','1. Könige','2. Könige','1. Chronik','2. Chronik','Esra','Nehemia','Tobit','Judit','Ester','1. Makkabäer','2. Makkabäer',
      'Hiob','Psalmen','Sprüche','Prediger','Hoheslied','Weisheit','Jesus Sirach',
      'Jesaja','Jeremia','Klagelieder','Baruch','Hesekiel','Daniel','Hosea','Joel','Amos','Obadja','Jona','Micha','Nahum','Habakuk','Zefanja','Haggai','Sacharja','Maleachi',
      'Matthäus','Markus','Lukas','Johannes','Apostelgeschichte',
      'Römer','1. Korinther','2. Korinther','Galater','Epheser','Philipper','Kolosser','1. Thessalonicher','2. Thessalonicher','1. Timotheus','2. Timotheus','Titus','Philemon','Hebräer',
      'Jakobus','1. Petrus','2. Petrus','1. Johannes','2. Johannes','3. Johannes','Judas','Offenbarung'
    ]),
    pol: map73([
      'Księga Rodzaju','Księga Wyjścia','Księga Kapłańska','Księga Liczb','Księga Powtórzonego Prawa',
      'Księga Jozuego','Księga Sędziów','Księga Rut','1 Księga Samuela','2 Księga Samuela','1 Księga Królewska','2 Księga Królewska','1 Księga Kronik','2 Księga Kronik','Księga Ezdrasza','Księga Nehemiasza','Księga Tobiasza','Księga Judyty','Księga Estery','1 Księga Machabejska','2 Księga Machabejska',
      'Księga Hioba','Księga Psalmów','Księga Przysłów','Księga Koheleta','Pieśń nad Pieśniami','Księga Mądrości','Mądrość Syracha',
      'Księga Izajasza','Księga Jeremiasza','Lamentacje','Księga Barucha','Księga Ezechiela','Księga Daniela','Księga Ozeasza','Księga Joela','Księga Amosa','Księga Abdiasza','Księga Jonasza','Księga Micheasza','Księga Nahuma','Księga Habakuka','Księga Sofoniasza','Księga Aggeusza','Księga Zachariasza','Księga Malachiasza',
      'Ewangelia wg św. Mateusza','Ewangelia wg św. Marka','Ewangelia wg św. Łukasza','Ewangelia wg św. Jana','Dzieje Apostolskie',
      'List do Rzymian','1 List do Koryntian','2 List do Koryntian','List do Galatów','List do Efezjan','List do Filipian','List do Kolosan','1 List do Tesaloniczan','2 List do Tesaloniczan','1 List do Tymoteusza','2 List do Tymoteusza','List do Tytusa','List do Filemona','List do Hebrajczyków',
      'List św. Jakuba','1 List św. Piotra','2 List św. Piotra','1 List św. Jana','2 List św. Jana','3 List św. Jana','List św. Judy','Apokalipsa św. Jana'
    ]),
    lit: map73([
      'Pradžios knyga','Išėjimo knyga','Kunigų knyga','Skaičių knyga','Pakartoto Įstatymo knyga',
      'Jozuės knyga','Teisėjų knyga','Rutos knyga','1 Samuelio knyga','2 Samuelio knyga','1 Karalių knyga','2 Karalių knyga','1 Metraščių knyga','2 Metraščių knyga','Ezdro knyga','Nehemijo knyga','Tobito knyga','Juditos knyga','Esteros knyga','1 Makabiejų knyga','2 Makabiejų knyga',
      'Jobo knyga','Psalmynas','Patarlių knyga','Koheleto knyga','Giesmių giesmė','Išminties knyga','Siracido knyga',
      'Izaijo knyga','Jeremijo knyga','Raudų knyga','Barucho knyga','Ezekielio knyga','Danieliaus knyga','Ozėjo knyga','Joelio knyga','Amoso knyga','Abdijo knyga','Jonos knyga','Michėjo knyga','Nahumo knyga','Habakuko knyga','Sofonijo knyga','Agėjo knyga','Zacharijo knyga','Malachijo knyga',
      'Evangelija pagal Matą','Evangelija pagal Morkų','Evangelija pagal Luką','Evangelija pagal Joną','Apaštalų darbai',
      'Laiškas romiečiams','1 laiškas korintiečiams','2 laiškas korintiečiams','Laiškas galatams','Laiškas efeziečiams','Laiškas filipiečiams','Laiškas kolosiečiams','1 laiškas tesalonikiečiams','2 laiškas tesalonikiečiams','1 laiškas Timotiejui','2 laiškas Timotiejui','Laiškas Titui','Laiškas Filemonui','Laiškas hebrajams',
      'Jokūbo laiškas','1 Petro laiškas','2 Petro laiškas','1 Jono laiškas','2 Jono laiškas','3 Jono laiškas','Judo laiškas','Apreiškimas Jonui'
    ]),
    hrv: map73([
      'Postanak','Izlazak','Levitski zakonik','Brojevi','Ponovljeni zakon',
      'Jošua','Suci','Ruta','1. Samuelova','2. Samuelova','1. Kraljevima','2. Kraljevima','1. Ljetopisa','2. Ljetopisa','Ezra','Nehemija','Tobija','Judita','Estera','1. Makabejcima','2. Makabejcima',
      'Job','Psalmi','Mudre izreke','Propovjednik','Pjesma nad pjesmama','Knjiga Mudrosti','Knjiga Sirahova',
      'Izaija','Jeremija','Tužaljke','Baruh','Ezekiel','Daniel','Hošea','Joel','Amos','Obadija','Jona','Mihej','Nahum','Habakuk','Sefanija','Hagaj','Zaharija','Malahija',
      'Matej','Marko','Luka','Ivan','Djela apostolska',
      'Rimljanima','1. Korinćanima','2. Korinćanima','Galaćanima','Efežanima','Filipljanima','Kološanima','1. Solunjanima','2. Solunjanima','1. Timoteju','2. Timoteju','Titu','Filemonu','Hebrejima',
      'Jakovljeva','1. Petrova','2. Petrova','1. Ivanova','2. Ivanova','3. Ivanova','Judina','Otkrivenje'
    ]),
    ita: map73([
      'Genesi','Esodo','Levitico','Numeri','Deuteronomio',
      'Giosuè','Giudici','Rut','1 Samuele','2 Samuele','1 Re','2 Re','1 Cronache','2 Cronache','Esdra','Neemia','Tobia','Giuditta','Ester','1 Maccabei','2 Maccabei',
      'Giobbe','Salmi','Proverbi','Qoelet','Cantico dei Cantici','Sapienza','Siracide',
      'Isaia','Geremia','Lamentazioni','Baruc','Ezechiele','Daniele','Osea','Gioele','Amos','Abdia','Giona','Michea','Naum','Abacuc','Sofonia','Aggeo','Zaccaria','Malachia',
      'Matteo','Marco','Luca','Giovanni','Atti degli Apostoli',
      'Romani','1 Corinzi','2 Corinzi','Galati','Efesini','Filippesi','Colossesi','1 Tessalonicesi','2 Tessalonicesi','1 Timoteo','2 Timoteo','Tito','Filemone','Ebrei',
      'Giacomo','1 Pietro','2 Pietro','1 Giovanni','2 Giovanni','3 Giovanni','Giuda','Apocalisse'
    ]),
    hin: map73([
      'उत्पत्ति','निर्गमन','लैव्यव्यवस्था','गिनती','व्यवस्थाविवरण',
      'यहोशू','न्यायियों','रूत','1 शमूएल','2 शमूएल','1 राजा','2 राजा','1 इतिहास','2 इतिहास','एज्रा','नहेम्याह','तोबित','यूदित','एस्तेर','1 मक्काबी','2 मक्काबी',
      'अय्यूब','भजन संहिता','नीतिवचन','सभोपदेशक','श्रेष्ठगीत','सुलेमान का ज्ञान','सिराख',
      'यशायाह','यिर्मयाह','विलापगीत','बारूक','यहेजकेल','दानिय्येल','होशे','योएल','आमोस','ओबद्याह','योना','मीका','नहूम','हबक्कूक','सपन्याह','हाग्गै','जकर्याह','मलाकी',
      'मत्ती','मरकुस','लूका','यूहन्ना','प्रेरितों के काम',
      'रोमियों','1 कुरिन्थियों','2 कुरिन्थियों','गलातियों','इफिसियों','फिलिप्पियों','कुलुस्सियों','1 थिस्सलुनीकियों','2 थिस्सलुनीकियों','1 तीमुथियुस','2 तीमुथियुस','तीतुस','फिलेमोन','इब्रानियों',
      'याकूब','1 पतरस','2 पतरस','1 यूहन्ना','2 यूहन्ना','3 यूहन्ना','यहूदा','प्रकाशितवाक्य'
    ]),
    vie: map73([
      'Sáng Thế','Xuất Hành','Lê-vi','Dân Số','Đệ Nhị Luật',
      'Giô-suê','Thủ Lãnh','Rút','1 Sa-mu-en','2 Sa-mu-en','1 Các Vua','2 Các Vua','1 Sử Biên Niên','2 Sử Biên Niên','Ét-ra','Nơ-he-mi-a','Tô-bi-a','Giu-đi-tha','Ét-te','1 Ma-ca-bê','2 Ma-ca-bê',
      'Gióp','Thánh Vịnh','Châm Ngôn','Giảng Viên','Diễm Ca','Khôn Ngoan','Huấn Ca',
      'I-sai-a','Giê-rê-mi-a','Ai Ca','Ba-rúc','Ê-dê-ki-en','Đa-ni-en','Hô-sê','Giô-en','A-mốt','Ô-va-đi-a','Giô-na','Mi-kha','Na-khum','Kha-ba-cúc','Xô-phô-ni-a','Khác-gai','Da-ca-ri-a','Ma-la-khi',
      'Mát-thêu','Mác-cô','Lu-ca','Gio-an','Công Vụ Tông Đồ',
      'Rô-ma','1 Cô-rin-tô','2 Cô-rin-tô','Ga-lát','Ê-phê-xô','Phi-líp-phê','Cô-lô-xê','1 Thê-xa-lô-ni-ca','2 Thê-xa-lô-ni-ca','1 Ti-mô-thê','2 Ti-mô-thê','Ti-tô','Phi-lê-môn','Do Thái',
      'Gia-cô-bê','1 Phê-rô','2 Phê-rô','1 Gio-an','2 Gio-an','3 Gio-an','Giu-đa','Khải Huyền'
    ]),
    tha: map73([
      'ปฐมกาล','อพยพ','เลวีนิติ','กันดารวิถี','เฉลยธรรมบัญญัติ',
      'โยชูวา','ผู้วินิจฉัย','นางรูธ','1 ซามูเอล','2 ซามูเอล','1 พงศ์กษัตริย์','2 พงศ์กษัตริย์','1 พงศาวดาร','2 พงศาวดาร','เอสรา','เนหะมีย์','โทบิต','ยูดิธ','เอสเธอร์','1 มัคคาบี','2 มัคคาบี',
      'โยบ','สดุดี','สุภาษิต','ปัญญาจารย์','เพลงซาโลมอน','ปรีชาญาณ','บุตรสิรา',
      'อิสยาห์','เยเรมีย์','เพลงคร่ำครวญ','บารุค','เอเสเคียล','ดาเนียล','โฮเชยา','โยเอล','อาโมส','โอบาดีห์','โยนาห์','มีคาห์','นาฮูม','ฮาบากุก','เศฟันยาห์','ฮักกัย','เศคาริยาห์','มาลาคี',
      'มัทธิว','มาระโก','ลูกา','ยอห์น','กิจการของอัครทูต',
      'โรม','1 โครินธ์','2 โครินธ์','กาลาเทีย','เอเฟซัส','ฟีลิปปี','โคโลสี','1 เธสะโลนิกา','2 เธสะโลนิกา','1 ทิโมธี','2 ทิโมธี','ทิตัส','ฟีเลโมน','ฮีบรู',
      'ยากอบ','1 เปโตร','2 เปโตร','1 ยอห์น','2 ยอห์น','3 ยอห์น','ยูดา','วิวรณ์'
    ]),
    fas: map73([
      'پیدایش','خروج','لاویان','اعداد','تثنیه',
      'یوشع','داوران','روت','اول سموئیل','دوم سموئیل','اول پادشاهان','دوم پادشاهان','اول تواریخ','دوم تواریخ','عزرا','نحمیا','طوبیت','یهودیت','استر','اول مکابیان','دوم مکابیان',
      'ایوب','مزامیر','امثال','جامعه','غزل غزلها','حکمت سلیمان','یشوع بن سیراخ',
      'اشعیا','ارمیا','مراثی ارمیا','باروک','حزقیال','دانیال','هوشع','یوئیل','عاموس','عوبدیا','یونس','میکاه','ناحوم','حبقوق','صفنیا','حجی','زکریا','ملاکی',
      'متی','مرقس','لوقا','یوحنا','اعمال رسولان',
      'رومیان','اول قرنتیان','دوم قرنتیان','غلاطیان','افسسیان','فیلیپیان','کولسیان','اول تسالونیکیان','دوم تسالونیکیان','اول تیموتائوس','دوم تیموتائوس','تیطس','فیلیمون','عبرانیان',
      'یعقوب','اول پطرس','دوم پطرس','اول یوحنا','دوم یوحنا','سوم یوحنا','یهودا','مکاشفه'
    ]),
    arb: map73([
      'التكوين','الخروج','اللاويين','العدد','التثنية',
      'يشوع','القضاة','راعوث','صموئيل الأول','صموئيل الثاني','الملوك الأول','الملوك الثاني','أخبار الأيام الأول','أخبار الأيام الثاني','عزرا','نحميا','طوبيا','يهوديت','أستير','المكابيين الأول','المكابيين الثاني',
      'أيوب','المزامير','الأمثال','الجامعة','نشيد الأنشاد','الحكمة','يشوع بن سيراخ',
      'إشعياء','إرميا','مراثي إرميا','باروك','حزقيال','دانيال','هوشع','يوئيل','عاموس','عوبديا','يونان','ميخا','ناحوم','حبقوق','صفنيا','حجي','زكريا','ملاخي',
      'متى','مرقس','لوقا','يوحنا','أعمال الرسل',
      'رومية','كورنثوس الأولى','كورنثوس الثانية','غلاطية','أفسس','فيلبي','كولوسي','تسالونيكي الأولى','تسالونيكي الثانية','تيموثاوس الأولى','تيموثاوس الثانية','تيطس','فليمون','العبرانيين',
      'يعقوب','بطرس الأولى','بطرس الثانية','يوحنا الأولى','يوحنا الثانية','يوحنا الثالثة','يهوذا','رؤيا يوحنا'
    ])
  };
  // Swiss German shares German book names
  CB.BOOK_NAMES.gsw = CB.BOOK_NAMES.deu;
})();
