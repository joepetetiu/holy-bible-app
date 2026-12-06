(function () {
  const CB = (window.HolyBible = window.HolyBible || {});

  CB.SECTIONS = [
    { id: 'Pentateuch', testament: 'OT', label: 'The Pentateuch (Torah)', count: 5 },
    { id: 'Historical Books', testament: 'OT', label: 'Historical Books', count: 16 },
    { id: 'Wisdom & Poetry', testament: 'OT', label: 'Wisdom & Poetry', count: 7 },
    { id: 'Prophetic Books', testament: 'OT', label: 'Prophetic Books', count: 18 },
    { id: 'Gospels', testament: 'NT', label: 'The Four Gospels', count: 4 },
    { id: 'History', testament: 'NT', label: 'Acts of the Apostles', count: 1 },
    { id: 'Pauline Epistles', testament: 'NT', label: 'Pauline Epistles', count: 14 },
    { id: 'General Epistles', testament: 'NT', label: 'General Epistles', count: 7 },
    { id: 'Apocalypse', testament: 'NT', label: 'Revelation', count: 1 }
  ];

  CB.BOOKS = [
    // ===== OLD TESTAMENT: PENTATEUCH (5) =====
    {
      id: 'GEN', name: 'Genesis', draName: 'Genesis', short: 'Gen',
      aliases: ['gn', 'gen', 'genesis'],
      testament: 'OT', section: 'Pentateuch',
      intro: 'The Book of Origins recounts God’s creation of the cosmos, the fall of humanity, the Flood, and the covenant promises entrusted to the Patriarchs Abraham, Isaac, Jacob, and Joseph.'
    },
    {
      id: 'EXO', name: 'Exodus', draName: 'Exodus', short: 'Exod',
      aliases: ['ex', 'exo', 'exod', 'exodus'],
      testament: 'OT', section: 'Pentateuch',
      intro: 'Israel’s liberation from bondage in Egypt through Moses, the institution of the Passover, the crossing of the Red Sea, and the Sinai Covenant with the Ten Commandments.'
    },
    {
      id: 'LEV', name: 'Leviticus', draName: 'Leviticus', short: 'Lev',
      aliases: ['lv', 'lev', 'leviticus'],
      testament: 'OT', section: 'Pentateuch',
      intro: 'The liturgical handbook of ancient Israel, teaching holiness of worship, priestly sacrifice, the Day of Atonement, and love of neighbor as God’s chosen people.'
    },
    {
      id: 'NUM', name: 'Numbers', draName: 'Numbers', short: 'Num',
      aliases: ['nm', 'num', 'numbers'],
      testament: 'OT', section: 'Pentateuch',
      intro: 'The forty-year pilgrimage of Israel through the wilderness from Mount Sinai to the plains of Moab, testing fidelity to the Lord before entering the Promised Land.'
    },
    {
      id: 'DEU', name: 'Deuteronomy', draName: 'Deuteronomy', short: 'Deut',
      aliases: ['dt', 'deu', 'deut', 'deuteronomy'],
      testament: 'OT', section: 'Pentateuch',
      intro: 'Moses’ parting discourses renewing the Covenant on the threshold of the Promised Land, centered on the great Shema: loving the Lord with all one’s heart, soul, and strength.'
    },

    // ===== OLD TESTAMENT: HISTORICAL BOOKS (16) =====
    {
      id: 'JOS', name: 'Joshua', draName: 'Josue', short: 'Josh',
      aliases: ['jos', 'josh', 'joshua', 'josue'],
      testament: 'OT', section: 'Historical Books',
      intro: 'Under Joshua’s leadership, Israel crosses the Jordan River, enters Canaan, and receives the tribal inheritances promised to their ancestors.'
    },
    {
      id: 'JDG', name: 'Judges', draName: 'Judges', short: 'Judg',
      aliases: ['jgs', 'jdg', 'judg', 'judges'],
      testament: 'OT', section: 'Historical Books',
      intro: 'The turbulent era between Joshua and the monarchy, when charismatic deliverers—Deborah, Gideon, Samson, and others—rose to rescue Israel in cycles of repentance.'
    },
    {
      id: 'RUT', name: 'Ruth', draName: 'Ruth', short: 'Ruth',
      aliases: ['ru', 'rut', 'ruth'],
      testament: 'OT', section: 'Historical Books',
      intro: 'A tender portrait of covenant faithfulness: Ruth the Moabite clings to Naomi and the God of Israel, becoming the great-grandmother of King David and an ancestor of Christ.'
    },
    {
      id: '1SA', name: '1 Samuel', draName: '1 Kings (1 Samuel)', short: '1 Sam',
      aliases: ['1sm', '1sa', '1sam', '1 samuel', 'first samuel', '1 kings dra'],
      testament: 'OT', section: 'Historical Books',
      intro: 'The prophetic ministry of Samuel, the anointing of Israel’s first king Saul, and the rise of the young shepherd David—a man after God’s own heart.'
    },
    {
      id: '2SA', name: '2 Samuel', draName: '2 Kings (2 Samuel)', short: '2 Sam',
      aliases: ['2sm', '2sa', '2sam', '2 samuel', 'second samuel'],
      testament: 'OT', section: 'Historical Books',
      intro: 'King David’s reign over united Israel, the establishment of Jerusalem, and God’s everlasting covenant promising an eternal kingdom through David’s royal line.'
    },
    {
      id: '1KI', name: '1 Kings', draName: '3 Kings (1 Kings)', short: '1 Kgs',
      aliases: ['1kgs', '1ki', '1king', '1 kings', '3 kings', '3kings'],
      testament: 'OT', section: 'Historical Books',
      intro: 'King Solomon’s wisdom and construction of the Jerusalem Temple, the tragic division of the kingdom, and the fiery prophetic witness of Elijah.'
    },
    {
      id: '2KI', name: '2 Kings', draName: '4 Kings (2 Kings)', short: '2 Kgs',
      aliases: ['2kgs', '2ki', '2king', '2 kings', '4 kings', '4kings'],
      testament: 'OT', section: 'Historical Books',
      intro: 'The ministry of Elisha and the parallel histories of Israel and Judah through reform, Assyrian conquest, and the Babylonian exile.'
    },
    {
      id: '1CH', name: '1 Chronicles', draName: '1 Paralipomenon', short: '1 Chr',
      aliases: ['1chr', '1ch', '1 chronicles', '1 paralipomenon', '1par'],
      testament: 'OT', section: 'Historical Books',
      intro: 'A priestly retelling of sacred history from Adam through King David, emphasizing liturgical worship, the Ark of the Covenant, and preparations for the Temple.'
    },
    {
      id: '2CH', name: '2 Chronicles', draName: '2 Paralipomenon', short: '2 Chr',
      aliases: ['2chr', '2ch', '2 chronicles', '2 paralipomenon', '2par'],
      testament: 'OT', section: 'Historical Books',
      intro: 'Solomon’s dedication of the Temple and the reigns of Judah’s kings—highlighting Hezekiah and Josiah’s reforms—closing with Cyrus’s decree of restoration.'
    },
    {
      id: 'EZR', name: 'Ezra', draName: '1 Esdras (Ezra)', short: 'Ezra',
      aliases: ['ezr', 'ezra', '1 esdras', '1esd'],
      testament: 'OT', section: 'Historical Books',
      intro: 'The return of the Jewish exiles from Babylon, the rebuilding of the Second Temple, and the scribe Ezra’s renewal of fidelity to the Law of Moses.'
    },
    {
      id: 'NEH', name: 'Nehemiah', draName: '2 Esdras (Nehemiah)', short: 'Neh',
      aliases: ['neh', 'nehemiah', '2 esdras', '2esd'],
      testament: 'OT', section: 'Historical Books',
      intro: 'Nehemiah’s prayerful courage in rebuilding Jerusalem’s ruined walls and guiding a spiritual renewal of the covenant community.'
    },
    {
      id: 'TOB', name: 'Tobit', draName: 'Tobias', short: 'Tob',
      aliases: ['tb', 'tob', 'tobit', 'tobias'],
      testament: 'OT', section: 'Historical Books', deuterocanon: true,
      intro: 'Deuterocanonical / Apocryphal Book. A cherished story of family devotion, generosity, prayer, marriage, and the hidden providence of God aided by the Archangel Raphael.'
    },
    {
      id: 'JDT', name: 'Judith', draName: 'Judith', short: 'Jdt',
      aliases: ['jdt', 'judith', 'jth'],
      testament: 'OT', section: 'Historical Books', deuterocanon: true,
      intro: 'Deuterocanonical / Apocryphal Book. Through fasting, prayer, and fearless trust in the Lord, the devout widow Judith delivers Bethulia and Israel from overwhelming invasion.'
    },
    {
      id: 'EST', name: 'Esther', draName: 'Esther', short: 'Esth',
      aliases: ['est', 'esth', 'esg', 'esther'],
      testament: 'OT', section: 'Historical Books', deuterocanonAdditions: true,
      intro: 'Queen Esther risks her life to save her people from annihilation. Editions following the Septuagint and Vulgate also preserve Mordecai’s dream, royal decrees, and the prayers of Mordecai and Esther.'
    },
    {
      id: '1MA', name: '1 Maccabees', draName: '1 Machabees', short: '1 Macc',
      aliases: ['1mc', '1ma', '1mac', '1macc', '1 maccabees', '1 machabees'],
      testament: 'OT', section: 'Historical Books', deuterocanon: true,
      intro: 'Deuterocanonical / Apocryphal Book. The historical chronicle of Mattathias, Judas Maccabeus, and his brothers defending Israel’s faith and rededicating the Jerusalem Temple (Hanukkah).'
    },
    {
      id: '2MA', name: '2 Maccabees', draName: '2 Machabees', short: '2 Macc',
      aliases: ['2mc', '2ma', '2mac', '2macc', '2 maccabees', '2 machabees'],
      testament: 'OT', section: 'Historical Books', deuterocanon: true,
      intro: 'Deuterocanonical / Apocryphal Book. A theological narrative of steadfast faithfulness under persecution, resurrection hope, and devotion to the Temple.'
    },

    // ===== OLD TESTAMENT: WISDOM & POETRY (7) =====
    {
      id: 'JOB', name: 'Job', draName: 'Job', short: 'Job',
      aliases: ['jb', 'job'],
      testament: 'OT', section: 'Wisdom & Poetry',
      intro: 'A profound poetic meditation on innocent suffering, divine mystery, and steadfast trust in the Creator who speaks out of the whirlwind.'
    },
    {
      id: 'PSA', name: 'Psalms', draName: 'Psalms', short: 'Ps',
      aliases: ['ps', 'psa', 'psalm', 'psalms'],
      testament: 'OT', section: 'Wisdom & Poetry',
      intro: 'The 150 inspired prayers and hymns at the heart of the Liturgy of the Hours and the Mass—spanning praise, lament, thanksgiving, royal messianic hope, and contrition.'
    },
    {
      id: 'PRO', name: 'Proverbs', draName: 'Proverbs', short: 'Prov',
      aliases: ['pr', 'pro', 'prov', 'proverbs'],
      testament: 'OT', section: 'Wisdom & Poetry',
      intro: 'A treasury of practical wisdom attributed to Solomon and Israel’s sages, grounded in the maxim that “the fear of the Lord is the beginning of wisdom.”'
    },
    {
      id: 'ECC', name: 'Ecclesiastes', draName: 'Ecclesiastes', short: 'Eccl',
      aliases: ['eccl', 'ecc', 'qoh', 'qoheleth', 'ecclesiastes'],
      testament: 'OT', section: 'Wisdom & Poetry',
      intro: 'Qoheleth (“the Preacher”) contemplates the fleeting nature of earthly pursuits, guiding the reader to revere God and receive each day’s gifts with humility.'
    },
    {
      id: 'SOL', name: 'Song of Songs', draName: 'Canticle of Canticles', short: 'Song',
      aliases: ['sg', 'sol', 'song', 'sos', 'cant', 'canticles', 'song of solomon', 'song of songs', 'canticle of canticles'],
      testament: 'OT', section: 'Wisdom & Poetry',
      intro: 'A lyrical celebration of faithful spousal love, cherished across Christian tradition as a poetic portrait of God’s covenant love and Christ’s union with His people.'
    },
    {
      id: 'WIS', name: 'Wisdom', draName: 'Wisdom', short: 'Wis',
      aliases: ['ws', 'wis', 'wisdom', 'wisdom of solomon'],
      testament: 'OT', section: 'Wisdom & Poetry', deuterocanon: true,
      intro: 'Deuterocanonical / Apocryphal Book. Composed in Hellenistic Alexandria, this poetic work affirms that “the souls of the righteous are in the hand of God” and celebrates Divine Wisdom.'
    },
    {
      id: 'SIR', name: 'Sirach', draName: 'Ecclesiasticus', short: 'Sir',
      aliases: ['sir', 'sirach', 'ecclus', 'ecclesiasticus', 'ben sira'],
      testament: 'OT', section: 'Wisdom & Poetry', deuterocanon: true,
      intro: 'Deuterocanonical / Apocryphal Book (also called Ecclesiasticus). Compiled by Jesus ben Sira, offering practical counsel on humility, friendship, honoring parents, prayer, and revering the Lord.'
    },

    // ===== OLD TESTAMENT: PROPHETIC BOOKS (18) =====
    {
      id: 'ISA', name: 'Isaiah', draName: 'Isaias', short: 'Isa',
      aliases: ['is', 'isa', 'isaiah', 'isaias'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Often called the “Fifth Gospel” by the Church Fathers, proclaiming the holiness of the Lord, the Virgin birth of Emmanuel, the Suffering Servant, and the new heavens and new earth.'
    },
    {
      id: 'JER', name: 'Jeremiah', draName: 'Jeremias', short: 'Jer',
      aliases: ['jer', 'jeremiah', 'jeremias'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'The weeping prophet’s call to Judah before Jerusalem’s fall, culminating in the radiant promise of a New Covenant written upon the human heart.'
    },
    {
      id: 'LAM', name: 'Lamentations', draName: 'Lamentations', short: 'Lam',
      aliases: ['lam', 'lamentations'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Five poignant elegies mourning the destruction of Jerusalem, chanted during Holy Week Tenebrae, anchored in the hope that the Lord’s mercies are new every morning.'
    },
    {
      id: 'BAR', name: 'Baruch', draName: 'Baruch', short: 'Bar',
      aliases: ['bar', 'baruch'],
      testament: 'OT', section: 'Prophetic Books', deuterocanon: true,
      intro: 'Deuterocanonical / Apocryphal Book (incorporating the Letter of Jeremiah as Chapter 6). Attributed to Jeremiah’s scribe, offering penitential prayer, a hymn to Wisdom, and consolation in exile.'
    },
    {
      id: 'EZE', name: 'Ezekiel', draName: 'Ezechiel', short: 'Ezek',
      aliases: ['ez', 'eze', 'ezek', 'ezekiel', 'ezechiel'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Priestly visions in Babylonian exile: the chariot-throne of God’s glory, the Good Shepherd, the valley of dry bones raised to life, and the living waters flowing from the new Temple.'
    },
    {
      id: 'DAN', name: 'Daniel', draName: 'Daniel', short: 'Dan',
      aliases: ['dn', 'dan', 'dng', 'daniel'],
      testament: 'OT', section: 'Prophetic Books', deuterocanonAdditions: true,
      intro: 'Includes the Deuterocanonical Additions: the Prayer of Azariah & Song of the Three Young Men (3:24–90), Susanna (Ch. 13), and Bel and the Dragon (Ch. 14), alongside apocalyptic visions of the Son of Man.'
    },
    {
      id: 'HOS', name: 'Hosea', draName: 'Osee', short: 'Hos',
      aliases: ['hos', 'hosea', 'osee'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Uses the tender imagery of steadfast spousal love to reveal God’s mercy toward an unfaithful people: “I desire steadfast love and not sacrifice.”'
    },
    {
      id: 'JOE', name: 'Joel', draName: 'Joel', short: 'Joel',
      aliases: ['jl', 'joe', 'joel'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Summons Israel to rend their hearts in repentance (proclaimed on Ash Wednesday) and foretells the outpouring of the Holy Spirit fulfilled at Pentecost.'
    },
    {
      id: 'AMO', name: 'Amos', draName: 'Amos', short: 'Amos',
      aliases: ['am', 'amo', 'amos'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'A shepherd-prophet from Tekoa demanding authentic social justice and compassion for the poor: “Let justice roll down like waters, and righteousness like an ever-flowing stream.”'
    },
    {
      id: 'OBA', name: 'Obadiah', draName: 'Abdias', short: 'Obad',
      aliases: ['ob', 'oba', 'obad', 'obadiah', 'abdias'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'The shortest book of the Old Testament, affirming God’s sovereign justice against pride and proclaiming that “the kingdom shall be the Lord’s.”'
    },
    {
      id: 'JON', name: 'Jonah', draName: 'Jonas', short: 'Jonah',
      aliases: ['jon', 'jonah', 'jonas'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'The reluctant prophet sent to pagan Nineveh—revealing the astonishing universality of God’s mercy and prefiguring Christ’s three days in the tomb.'
    },
    {
      id: 'MIC', name: 'Micah', draName: 'Micheas', short: 'Mic',
      aliases: ['mi', 'mic', 'micah', 'micheas'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Foretells the Messiah’s birth in humble Bethlehem and summarizes true religion: “to act justly, to love mercy, and to walk humbly with your God.”'
    },
    {
      id: 'NAH', name: 'Nahum', draName: 'Nahum', short: 'Nah',
      aliases: ['na', 'nah', 'nahum'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'A vivid poetic oracle announcing divine comfort to the oppressed and the downfall of ruthless imperial tyranny.'
    },
    {
      id: 'HAB', name: 'Habakkuk', draName: 'Habacuc', short: 'Hab',
      aliases: ['hb', 'hab', 'habakkuk', 'habacuc'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'A candid dialogue with God amidst injustice, arriving at serene faith: “the righteous shall live by his faith.”'
    },
    {
      id: 'ZEP', name: 'Zephaniah', draName: 'Sophonias', short: 'Zeph',
      aliases: ['zep', 'zeph', 'zephaniah', 'sophonias'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Warns of the Day of the Lord while consoling the humble remnant with a joyous promise that God delights and rejoices over His people.'
    },
    {
      id: 'HAG', name: 'Haggai', draName: 'Aggeus', short: 'Hag',
      aliases: ['hg', 'hag', 'haggai', 'aggeus'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Encourages the returned exiles to put God’s house first and rebuild the Temple, promising greater glory to come.'
    },
    {
      id: 'ZEC', name: 'Zechariah', draName: 'Zacharias', short: 'Zech',
      aliases: ['zec', 'zech', 'zechariah', 'zacharias'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'Rich symbolic visions and messianic prophecies cited in the Passion narratives—including the humble King entering Jerusalem upon a donkey.'
    },
    {
      id: 'MAL', name: 'Malachi', draName: 'Malachias', short: 'Mal',
      aliases: ['mal', 'malachi', 'malachias'],
      testament: 'OT', section: 'Prophetic Books',
      intro: 'The closing voice of the Old Testament, foretelling the messenger who prepares the Lord’s way and the pure offering offered among all nations from the rising to the setting of the sun (1:11).'
    },

    // ===== NEW TESTAMENT: GOSPELS (4) =====
    {
      id: 'MAT', name: 'Matthew', draName: 'Matthew', short: 'Matt',
      aliases: ['mt', 'mat', 'matt', 'matthew'],
      testament: 'NT', section: 'Gospels',
      intro: 'Presents Jesus Christ as the promised Messiah and New Moses, featuring the Sermon on the Mount, the Beatitudes, the founding of the Church upon Peter (16:18), and the Great Commission.'
    },
    {
      id: 'MAR', name: 'Mark', draName: 'Mark', short: 'Mark',
      aliases: ['mk', 'mrk', 'mar', 'mark'],
      testament: 'NT', section: 'Gospels',
      intro: 'The earliest and most briskly paced Gospel, capturing St. Peter’s vivid preaching of Jesus the Mighty Healer and Suffering Son of God.'
    },
    {
      id: 'LUK', name: 'Luke', draName: 'Luke', short: 'Luke',
      aliases: ['lk', 'luk', 'luke'],
      testament: 'NT', section: 'Gospels',
      intro: 'The Gospel of Mercy, Prayer, and the Holy Spirit—preserving the Annunciation, the Magnificat, the Nativity, the Good Samaritan, the Prodigal Son, and the Road to Emmaus.'
    },
    {
      id: 'JOH', name: 'John', draName: 'John', short: 'John',
      aliases: ['jn', 'joh', 'john'],
      testament: 'NT', section: 'Gospels',
      intro: 'The contemplative Gospel of the Eternal Word made flesh, revealing Jesus’ seven “I AM” declarations, the Bread of Life Eucharist discourse (Ch. 6), and the High Priestly Prayer.'
    },

    // ===== NEW TESTAMENT: HISTORY (1) =====
    {
      id: 'ACT', name: 'Acts of the Apostles', draName: 'Acts of the Apostles', short: 'Acts',
      aliases: ['ac', 'act', 'acts', 'acts of the apostles'],
      testament: 'NT', section: 'History',
      intro: 'St. Luke’s sequel chronicling the Ascension, Pentecost, the apostolic witness of Peter and Paul, the Council of Jerusalem, and the spread of the Church to Rome.'
    },

    // ===== NEW TESTAMENT: PAULINE EPISTLES (14) =====
    {
      id: 'ROM', name: 'Romans', draName: 'Romans', short: 'Rom',
      aliases: ['rm', 'rom', 'romans'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'St. Paul’s monumental theological synthesis on justification by grace through faith, life in the Holy Spirit, and the unshakable love of God in Christ.'
    },
    {
      id: '1CO', name: '1 Corinthians', draName: '1 Corinthians', short: '1 Cor',
      aliases: ['1co', '1cor', '1 corinthians', 'first corinthians'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'Addresses Christian unity, the Real Presence in the Eucharist (Ch. 10–11), the Body of Christ, the supreme Hymn to Love (Ch. 13), and the Resurrection of the dead (Ch. 15).'
    },
    {
      id: '2CO', name: '2 Corinthians', draName: '2 Corinthians', short: '2 Cor',
      aliases: ['2co', '2cor', '2 corinthians', 'second corinthians'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'St. Paul’s deeply personal defense of apostolic ministry: God’s power is made perfect in weakness, carried like treasure in earthen vessels.'
    },
    {
      id: 'GAL', name: 'Galatians', draName: 'Galatians', short: 'Gal',
      aliases: ['gal', 'galatians'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'A passionate proclamation of Christian freedom in Christ, bearing the fruit of the Spirit through faith working in love.'
    },
    {
      id: 'EPH', name: 'Ephesians', draName: 'Ephesians', short: 'Eph',
      aliases: ['eph', 'ephesians'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'A soaring meditation on the cosmic mystery of Christ and His Bride the Church, Christian marriage, and putting on the full armor of God.'
    },
    {
      id: 'PHI', name: 'Philippians', draName: 'Philippians', short: 'Phil',
      aliases: ['phil', 'phi', 'php', 'philippians'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'Written from prison yet overflowing with joy, containing the ancient Christological hymn of Christ’s self-emptying humility and exaltation (2:6–11).'
    },
    {
      id: 'COL', name: 'Colossians', draName: 'Colossians', short: 'Col',
      aliases: ['col', 'colossians'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'Proclaims the supreme preeminence of Christ—the visible image of the invisible God, in whom all creation holds together.'
    },
    {
      id: '1TH', name: '1 Thessalonians', draName: '1 Thessalonians', short: '1 Thess',
      aliases: ['1th', '1thes', '1thess', '1 thessalonians'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'The earliest preserved New Testament writing, encouraging holiness, unceasing prayer, and serene hope in Christ’s coming.'
    },
    {
      id: '2TH', name: '2 Thessalonians', draName: '2 Thessalonians', short: '2 Thess',
      aliases: ['2th', '2thes', '2thess', '2 thessalonians'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'Steadies the faithful amid tribulation, exhorting them to hold fast to apostolic traditions handed down by word of mouth and by letter (2:15).'
    },
    {
      id: '1TI', name: '1 Timothy', draName: '1 Timothy', short: '1 Tim',
      aliases: ['1ti', '1tm', '1tim', '1 timothy'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'Pastoral guidance on sacred liturgy, bishops and deacons, and guarding sound doctrine in the Church, “the pillar and bulwark of the truth.”'
    },
    {
      id: '2TI', name: '2 Timothy', draName: '2 Timothy', short: '2 Tim',
      aliases: ['2ti', '2tm', '2tim', '2 timothy'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'St. Paul’s final testament before martyrdom: fanning into flame the grace of ordination, proclaiming the inspired Scriptures, and finishing the race.'
    },
    {
      id: 'TIT', name: 'Titus', draName: 'Titus', short: 'Titus',
      aliases: ['ti', 'tit', 'titus'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'Instructions to Titus on Crete for appointing presbyters and cultivating lives adorned by the saving grace of God.'
    },
    {
      id: 'PHM', name: 'Philemon', draName: 'Philemon', short: 'Phlm',
      aliases: ['phlm', 'phm', 'philemon'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'A graceful personal plea demonstrating how Christian brotherhood transforms social bonds in love and forgiveness.'
    },
    {
      id: 'HEB', name: 'Hebrews', draName: 'Hebrews', short: 'Heb',
      aliases: ['heb', 'hebrews'],
      testament: 'NT', section: 'Pauline Epistles',
      intro: 'Unveils Jesus Christ as the eternal High Priest according to the order of Melchizedek, offering the one perfect sacrifice and surrounded by a great cloud of witnesses.'
    },

    // ===== NEW TESTAMENT: GENERAL EPISTLES (7) =====
    {
      id: 'JAM', name: 'James', draName: 'James', short: 'Jas',
      aliases: ['jas', 'jam', 'james'],
      testament: 'NT', section: 'General Epistles',
      intro: 'Practical Christian wisdom teaching that genuine living faith bears fruit in works of mercy, humility, bridling the tongue, and fervent prayer for healing (5:14–16).'
    },
    {
      id: '1PE', name: '1 Peter', draName: '1 Peter', short: '1 Pet',
      aliases: ['1pt', '1pe', '1pet', '1 peter'],
      testament: 'NT', section: 'General Epistles',
      intro: 'Peter strengthens suffering believers as “living stones” and a “royal priesthood,” always ready to give a gentle and respectful reason for their hope in Christ.'
    },
    {
      id: '2PE', name: '2 Peter', draName: '2 Peter', short: '2 Pet',
      aliases: ['2pt', '2pe', '2pet', '2 peter'],
      testament: 'NT', section: 'General Epistles',
      intro: 'Calls believers to grow in grace and knowledge of Christ, recalling the Transfiguration and awaiting the promised new heavens and new earth.'
    },
    {
      id: '1JO', name: '1 John', draName: '1 John', short: '1 John',
      aliases: ['1jn', '1jo', '1john', '1 john'],
      testament: 'NT', section: 'General Epistles',
      intro: 'A radiant meditation on fellowship with the Father and the Son, centered on the proclamation that “God is love.”'
    },
    {
      id: '2JO', name: '2 John', draName: '2 John', short: '2 John',
      aliases: ['2jn', '2jo', '2john', '2 john'],
      testament: 'NT', section: 'General Epistles',
      intro: 'A concise exhortation to walk in truth and love while remaining steadfast in the apostolic confession of Jesus Christ.'
    },
    {
      id: '3JO', name: '3 John', draName: '3 John', short: '3 John',
      aliases: ['3jn', '3jo', '3john', '3 john'],
      testament: 'NT', section: 'General Epistles',
      intro: 'Commends Gaius for generous Christian hospitality and encourages faithful imitation of what is good.'
    },
    {
      id: 'JUD', name: 'Jude', draName: 'Jude', short: 'Jude',
      aliases: ['jude', 'jud'],
      testament: 'NT', section: 'General Epistles',
      intro: 'Urges believers to “contend earnestly for the faith once for all delivered to the saints,” closing with one of Scripture’s grandest doxologies.'
    },

    // ===== NEW TESTAMENT: APOCALYPSE (1) =====
    {
      id: 'REV', name: 'Revelation', draName: 'Apocalypse', short: 'Rev',
      aliases: ['rv', 'rev', 'revelation', 'apoc', 'apocalypse'],
      testament: 'NT', section: 'Apocalypse',
      intro: 'St. John’s heavenly liturgy and apocalyptic vision on Patmos: the victorious Lamb, the prayers of the saints, the Woman clothed with the sun (Ch. 12), and the New Jerusalem where God wipes away every tear.'
    }
  ];

  CB.BOOK_BY_ID = Object.fromEntries(CB.BOOKS.map((b, idx) => [b.id, { ...b, index: idx }]));

  CB.getBookDisplayName = function (bookId, translation) {
    const b = CB.BOOK_BY_ID[bookId];
    if (!b) return bookId;
    if (translation === 'dra') return b.draName;
    if (translation === 'webc') return b.name;
    const tInfo = CB.TRANSLATIONS && CB.TRANSLATIONS[translation];
    const langKey = tInfo ? tInfo.lang : translation;
    if (CB.BOOK_NAMES && CB.BOOK_NAMES[langKey] && CB.BOOK_NAMES[langKey][bookId]) {
      return CB.BOOK_NAMES[langKey][bookId];
    }
    return b.name;
  };

  /**
   * Maps Psalm chapter numbering between Hebrew/NABRE and Latin Vulgate/LXX (DRA & Latin Vulgata).
   * Returns { otherLabel: string, parallelChapter: number, same: boolean }
   */
  CB.getPsalmMapping = function (chapter, fromTrans, toTrans) {
    const c = Number(chapter);
    const fromVulgate = CB.isVulgatePsalms ? CB.isVulgatePsalms(fromTrans) : (fromTrans === 'dra' || fromTrans === 'lat');
    const toVulgate = toTrans
      ? (CB.isVulgatePsalms ? CB.isVulgatePsalms(toTrans) : (toTrans === 'dra' || toTrans === 'lat'))
      : !fromVulgate;

    if (fromVulgate === toVulgate) {
      // Both use the same numbering system — compute opposite badge label for reference, but parallelChapter stays c
      const opposite = CB.getPsalmMapping(c, fromTrans, fromVulgate ? 'webc' : 'dra');
      return { otherLabel: opposite.otherLabel, parallelChapter: c, same: true };
    }

    if (!fromVulgate && toVulgate) {
      // Hebrew -> Vulgate
      if (c <= 8 || c >= 148) return { otherLabel: `Vulgate Ps ${c}`, parallelChapter: c, same: true };
      if (c === 9 || c === 10) return { otherLabel: 'Vulgate Ps 9', parallelChapter: 9, same: false };
      if (c >= 11 && c <= 113) return { otherLabel: `Vulgate Ps ${c - 1}`, parallelChapter: c - 1, same: false };
      if (c === 114 || c === 115) return { otherLabel: 'Vulgate Ps 113', parallelChapter: 113, same: false };
      if (c === 116) return { otherLabel: 'Vulgate Ps 114–115', parallelChapter: 114, same: false };
      if (c >= 117 && c <= 146) return { otherLabel: `Vulgate Ps ${c - 1}`, parallelChapter: c - 1, same: false };
      if (c === 147) return { otherLabel: 'Vulgate Ps 146–147', parallelChapter: 146, same: false };
      return { otherLabel: `Vulgate Ps ${c}`, parallelChapter: c, same: true };
    } else {
      // Vulgate -> Hebrew
      if (c <= 8 || c >= 148) return { otherLabel: `Hebrew Ps ${c}`, parallelChapter: c, same: true };
      if (c === 9) return { otherLabel: 'Hebrew Ps 9–10', parallelChapter: 9, same: false };
      if (c >= 10 && c <= 112) return { otherLabel: `Hebrew Ps ${c + 1}`, parallelChapter: c + 1, same: false };
      if (c === 113) return { otherLabel: 'Hebrew Ps 114–115', parallelChapter: 114, same: false };
      if (c === 114 || c === 115) return { otherLabel: 'Hebrew Ps 116', parallelChapter: 116, same: false };
      if (c >= 116 && c <= 145) return { otherLabel: `Hebrew Ps ${c + 1}`, parallelChapter: c + 1, same: false };
      if (c === 146 || c === 147) return { otherLabel: 'Hebrew Ps 147', parallelChapter: 147, same: false };
      return { otherLabel: `Hebrew Ps ${c}`, parallelChapter: c, same: true };
    }
  };

  // Curated Daily Verses across Scripture (deterministic by day of year)
  CB.DAILY_VERSES = [
    { book: 'JOH', ch: 3, v: 16, note: 'God So Loved the World' },
    { book: 'PSA', ch: 23, v: 1, draCh: 22, note: 'The Good Shepherd' },
    { book: 'JOH', ch: 1, v: 14, note: 'The Word Made Flesh' },
    { book: 'PRO', ch: 3, v: 5, note: 'Trust in the Lord with All Your Heart' },
    { book: 'ISA', ch: 40, v: 31, note: 'Renewed Strength in the Lord' },
    { book: 'ROM', ch: 8, v: 28, note: 'All Things Work Together for Good' },
    { book: 'PHI', ch: 4, v: 13, note: 'Strength in Christ' },
    { book: 'JER', ch: 29, v: 11, note: 'Plans of Peace and Hope' },
    { book: 'MAT', ch: 11, v: 28, note: 'Rest for the Weary' },
    { book: 'JOH', ch: 14, v: 6, note: 'The Way, the Truth, and the Life' },
    { book: '1CO', ch: 13, v: 4, note: 'Love Is Patient and Kind' },
    { book: 'PSA', ch: 51, v: 10, draCh: 50, draV: 12, note: 'Create in Me a Clean Heart' },
    { book: 'EPH', ch: 2, v: 8, note: 'Saved by Grace Through Faith' },
    { book: '1JO', ch: 4, v: 8, note: 'God Is Love' },
    { book: 'REV', ch: 21, v: 4, note: 'Every Tear Wiped Away' },
    { book: 'MIC', ch: 6, v: 8, note: 'Act Justly, Love Mercy, Walk Humbly' },
    { book: 'PSA', ch: 91, v: 1, draCh: 90, note: 'Shelter of the Most High' },
    { book: 'MAT', ch: 5, v: 8, note: 'The Beatitudes' },
    { book: 'ROM', ch: 8, v: 38, note: 'Nothing Can Separate Us from God’s Love' },
    { book: 'JOH', ch: 6, v: 35, note: 'The Bread of Life' },
    { book: 'HEB', ch: 11, v: 1, note: 'The Assurance of Faith' },
    { book: 'PSA', ch: 27, v: 1, draCh: 26, note: 'The Lord Is My Light and Salvation' },
    { book: 'JAM', ch: 1, v: 17, note: 'Every Good and Perfect Gift' },
    { book: '1PE', ch: 5, v: 7, note: 'Cast All Your Anxieties on Him' },
    { book: 'LUK', ch: 1, v: 46, note: 'My Soul Magnifies the Lord' },
    { book: 'JOS', ch: 1, v: 9, note: 'Be Strong and Courageous' },
    { book: 'PSA', ch: 119, v: 105, draCh: 118, note: 'A Lamp to My Feet' },
    { book: 'GAL', ch: 5, v: 22, note: 'The Fruit of the Spirit' },
    { book: 'ROM', ch: 12, v: 2, note: 'Renewing of Your Mind' },
    { book: 'MAT', ch: 28, v: 20, note: 'I Am With You Always' }
  ];

  // Universal Christian Scripture Treasury
  CB.TREASURY = [
    {
      category: 'Prayers, Psalms & Worship',
      items: [
        { title: 'The Lord’s Prayer', ref: 'Matthew 6:9–13', book: 'MAT', ch: 6, v: 9 },
        { title: 'The Good Shepherd', ref: 'Psalm 23', book: 'PSA', ch: 23, draCh: 22, v: 1 },
        { title: 'Prayer for a Clean Heart', ref: 'Psalm 51', book: 'PSA', ch: 51, draCh: 50, v: 1 },
        { title: 'Shelter of the Most High', ref: 'Psalm 91', book: 'PSA', ch: 91, draCh: 90, v: 1 },
        { title: 'My Help Comes from the Lord', ref: 'Psalm 121', book: 'PSA', ch: 121, draCh: 120, v: 1 },
        { title: 'The Great Commandment (Shema)', ref: 'Deuteronomy 6:4–9', book: 'DEU', ch: 6, v: 4 },
        { title: 'The Magnificat (Song of Mary)', ref: 'Luke 1:46–55', book: 'LUK', ch: 1, v: 46 }
      ]
    },
    {
      category: 'Foundations of Christian Faith',
      items: [
        { title: 'Creation — In the Beginning', ref: 'Genesis 1:1–31', book: 'GEN', ch: 1, v: 1 },
        { title: 'The Ten Commandments', ref: 'Exodus 20:1–17', book: 'EXO', ch: 20, v: 1 },
        { title: 'The Suffering Servant', ref: 'Isaiah 53:1–12', book: 'ISA', ch: 53, v: 1 },
        { title: 'God So Loved the World', ref: 'John 3:16–21', book: 'JOH', ch: 3, v: 16 },
        { title: 'The Bread of Life', ref: 'John 6:35–58', book: 'JOH', ch: 6, v: 35 },
        { title: 'The Way, the Truth & the Life', ref: 'John 14:1–14', book: 'JOH', ch: 14, v: 1 },
        { title: 'Saved by Grace Through Faith', ref: 'Ephesians 2:4–10', book: 'EPH', ch: 2, v: 4 }
      ]
    },
    {
      category: 'Christian Living & Eternal Hope',
      items: [
        { title: 'The Beatitudes', ref: 'Matthew 5:1–12', book: 'MAT', ch: 5, v: 1 },
        { title: 'The Hymn of Love', ref: '1 Corinthians 13:1–13', book: '1CO', ch: 13, v: 1 },
        { title: 'More Than Conquerors', ref: 'Romans 8:28–39', book: 'ROM', ch: 8, v: 28 },
        { title: 'The Fruit of the Spirit', ref: 'Galatians 5:22–26', book: 'GAL', ch: 5, v: 22 },
        { title: 'The Armor of God', ref: 'Ephesians 6:10–18', book: 'EPH', ch: 6, v: 10 },
        { title: 'The Resurrection Hope', ref: '1 Corinthians 15:50–58', book: '1CO', ch: 15, v: 50 },
        { title: 'The New Heaven and New Earth', ref: 'Revelation 21:1–7', book: 'REV', ch: 21, v: 1 }
      ]
    }
  ];

  // The Life of Christ Across the Gospels (20 Key Scriptural Meditations)
  CB.ROSARY = [
    {
      set: 'Birth & Early Life of Jesus',
      days: 'The Incarnation',
      mysteries: [
        { num: 'I', title: 'The Annunciation', ref: 'Luke 1:26–38', book: 'LUK', ch: 1, v: 26 },
        { num: 'II', title: 'Mary Visits Elizabeth', ref: 'Luke 1:39–56', book: 'LUK', ch: 1, v: 39 },
        { num: 'III', title: 'The Birth of Jesus in Bethlehem', ref: 'Luke 2:1–20', book: 'LUK', ch: 2, v: 1 },
        { num: 'IV', title: 'Jesus Presented in the Temple', ref: 'Luke 2:22–38', book: 'LUK', ch: 2, v: 22 },
        { num: 'V', title: 'Young Jesus in the Temple', ref: 'Luke 2:41–52', book: 'LUK', ch: 2, v: 41 }
      ]
    },
    {
      set: 'Public Ministry & Miracles',
      days: 'The Light of the World',
      mysteries: [
        { num: 'I', title: 'Baptism of Jesus in the Jordan', ref: 'Matthew 3:13–17', book: 'MAT', ch: 3, v: 13 },
        { num: 'II', title: 'The Wedding Feast at Cana', ref: 'John 2:1–11', book: 'JOH', ch: 2, v: 1 },
        { num: 'III', title: 'Proclamation of the Kingdom', ref: 'Mark 1:14–15', book: 'MAR', ch: 1, v: 14 },
        { num: 'IV', title: 'The Transfiguration', ref: 'Luke 9:28–36', book: 'LUK', ch: 9, v: 28 },
        { num: 'V', title: 'The Last Supper', ref: 'Luke 22:14–20', book: 'LUK', ch: 22, v: 14 }
      ]
    },
    {
      set: 'The Passion & Cross',
      days: 'Redeeming Love',
      mysteries: [
        { num: 'I', title: 'Prayer in Gethsemane', ref: 'Luke 22:39–46', book: 'LUK', ch: 22, v: 39 },
        { num: 'II', title: 'Jesus Before Pilate', ref: 'John 19:1–6', book: 'JOH', ch: 19, v: 1 },
        { num: 'III', title: 'The Crown of Thorns', ref: 'Matthew 27:27–31', book: 'MAT', ch: 27, v: 27 },
        { num: 'IV', title: 'The Road to Golgotha', ref: 'Luke 23:26–32', book: 'LUK', ch: 23, v: 26 },
        { num: 'V', title: 'The Crucifixion of Jesus', ref: 'John 19:17–30', book: 'JOH', ch: 19, v: 17 }
      ]
    },
    {
      set: 'Resurrection & Glory',
      days: 'Victory Over Death',
      mysteries: [
        { num: 'I', title: 'The Resurrection', ref: 'John 20:1–18', book: 'JOH', ch: 20, v: 1 },
        { num: 'II', title: 'The Ascension into Heaven', ref: 'Acts 1:6–11', book: 'ACT', ch: 1, v: 6 },
        { num: 'III', title: 'Pentecost & the Holy Spirit', ref: 'Acts 2:1–13', book: 'ACT', ch: 2, v: 1 },
        { num: 'IV', title: 'The Great Commission', ref: 'Matthew 28:16–20', book: 'MAT', ch: 28, v: 16 },
        { num: 'V', title: 'The New Jerusalem', ref: 'Revelation 21:1–7', book: 'REV', ch: 21, v: 1 }
      ]
    }
  ];
})();
