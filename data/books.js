/* =========================================================
   성경 66권 메타데이터 (구약 39권 929장 · 신약 27권 260장 = 1,189장)
   새 권의 해설을 추가할 때:
     1) data/books/{번호}-{영문}.js 파일에 window.NIVGUIDE.chapters[id] 등록
     2) index.html 에 <script src="data/books/..."></script> 추가
     3) 아래 항목의 ready:true 로 변경
   ========================================================= */
window.NIVGUIDE = window.NIVGUIDE || {};
window.NIVGUIDE.chapters = window.NIVGUIDE.chapters || {};
window.NIVGUIDE.meta = { totalChapters: 1189, updated: '2026-12-01', version: 23 };

window.NIVGUIDE.books = [
  /* ---------- 구약 39권 ---------- */
  { id:'gen',   ko:'창세기',       en:'Genesis',        abbr:'창',   abbrEn:'Gen',   chapters:50,  testament:'old', ready:true,  file:'data/books/01-genesis.js' },
  { id:'exod',  ko:'출애굽기',     en:'Exodus',         abbr:'출',   abbrEn:'Exod',  chapters:40,  testament:'old', ready:true,  file:'data/books/02-exodus.js' },
  { id:'lev',   ko:'레위기',       en:'Leviticus',      abbr:'레',   abbrEn:'Lev',   chapters:27,  testament:'old', ready:true,  file:'data/books/03-leviticus.js' },
  { id:'num',   ko:'민수기',       en:'Numbers',        abbr:'민',   abbrEn:'Num',   chapters:36,  testament:'old', ready:true,  file:'data/books/04-numbers.js' },
  { id:'deut',  ko:'신명기',       en:'Deuteronomy',    abbr:'신',   abbrEn:'Deut',  chapters:34,  testament:'old', ready:true,  file:'data/books/05-deuteronomy.js' },
  { id:'josh',  ko:'여호수아',     en:'Joshua',         abbr:'수',   abbrEn:'Josh',  chapters:24,  testament:'old', ready:true,  file:'data/books/06-joshua.js' },
  { id:'judg',  ko:'사사기',       en:'Judges',         abbr:'삿',   abbrEn:'Judg',  chapters:21,  testament:'old', ready:true,  file:'data/books/07-judges.js' },
  { id:'ruth',  ko:'룻기',         en:'Ruth',           abbr:'룻',   abbrEn:'Ruth',  chapters:4,   testament:'old', ready:true,  file:'data/books/08-ruth.js' },
  { id:'1sam',  ko:'사무엘상',     en:'1 Samuel',       abbr:'삼상', abbrEn:'1 Sam', chapters:31,  testament:'old', ready:true,  file:'data/books/09-1samuel.js' },
  { id:'2sam',  ko:'사무엘하',     en:'2 Samuel',       abbr:'삼하', abbrEn:'2 Sam', chapters:24,  testament:'old', ready:true,  file:'data/books/10-2samuel.js' },
  { id:'1kgs',  ko:'열왕기상',     en:'1 Kings',        abbr:'왕상', abbrEn:'1 Kgs', chapters:22,  testament:'old', ready:true,  file:'data/books/11-1kings.js' },
  { id:'2kgs',  ko:'열왕기하',     en:'2 Kings',        abbr:'왕하', abbrEn:'2 Kgs', chapters:25,  testament:'old', ready:true,  file:'data/books/12-2kings.js' },
  { id:'1chr',  ko:'역대상',       en:'1 Chronicles',   abbr:'대상', abbrEn:'1 Chr', chapters:29,  testament:'old', ready:true,  file:'data/books/13-1chronicles.js' },
  { id:'2chr',  ko:'역대하',       en:'2 Chronicles',   abbr:'대하', abbrEn:'2 Chr', chapters:36,  testament:'old', ready:true,  file:'data/books/14-2chronicles.js' },
  { id:'ezra',  ko:'에스라',       en:'Ezra',           abbr:'스',   abbrEn:'Ezra',  chapters:10,  testament:'old', ready:true,  file:'data/books/15-ezra.js' },
  { id:'neh',   ko:'느헤미야',     en:'Nehemiah',       abbr:'느',   abbrEn:'Neh',   chapters:13,  testament:'old', ready:true,  file:'data/books/16-nehemiah.js' },
  { id:'esth',  ko:'에스더',       en:'Esther',         abbr:'에',   abbrEn:'Esth',  chapters:10,  testament:'old', ready:true,  file:'data/books/17-esther.js' },
  { id:'job',   ko:'욥기',         en:'Job',            abbr:'욥',   abbrEn:'Job',   chapters:42,  testament:'old', ready:true,  file:'data/books/18-job.js' },
  { id:'ps',    ko:'시편',         en:'Psalms',         abbr:'시',   abbrEn:'Ps',    chapters:150, testament:'old', ready:true,  file:'data/books/19-psalms.js' },
  { id:'prov',  ko:'잠언',         en:'Proverbs',       abbr:'잠',   abbrEn:'Prov',  chapters:31,  testament:'old', ready:true,  file:'data/books/20-proverbs.js' },
  { id:'eccl',  ko:'전도서',       en:'Ecclesiastes',   abbr:'전',   abbrEn:'Eccl',  chapters:12,  testament:'old', ready:true,  file:'data/books/21-ecclesiastes.js' },
  { id:'song',  ko:'아가',         en:'Song of Songs',  abbr:'아',   abbrEn:'Song',  chapters:8,   testament:'old', ready:true,  file:'data/books/22-song-of-solomon.js' },
  { id:'isa',   ko:'이사야',       en:'Isaiah',         abbr:'사',   abbrEn:'Isa',   chapters:66,  testament:'old', ready:true,  file:'data/books/23-isaiah.js' },
  { id:'jer',   ko:'예레미야',     en:'Jeremiah',       abbr:'렘',   abbrEn:'Jer',   chapters:52,  testament:'old', ready:true,  file:'data/books/24-jeremiah.js' },
  { id:'lam',   ko:'예레미야애가', en:'Lamentations',   abbr:'애',   abbrEn:'Lam',   chapters:5,   testament:'old', ready:true,  file:'data/books/25-lamentations.js' },
  { id:'ezek',  ko:'에스겔',       en:'Ezekiel',        abbr:'겔',   abbrEn:'Ezek',  chapters:48,  testament:'old', ready:true,  file:'data/books/26-ezekiel.js' },
  { id:'dan',   ko:'다니엘',       en:'Daniel',         abbr:'단',   abbrEn:'Dan',   chapters:12,  testament:'old', ready:true,  file:'data/books/27-daniel.js' },
  { id:'hos',   ko:'호세아',       en:'Hosea',          abbr:'호',   abbrEn:'Hos',   chapters:14,  testament:'old', ready:true,  file:'data/books/28-hosea.js' },
  { id:'joel',  ko:'요엘',         en:'Joel',           abbr:'욜',   abbrEn:'Joel',  chapters:3,   testament:'old', ready:true,  file:'data/books/29-joel.js' },
  { id:'amos',  ko:'아모스',       en:'Amos',           abbr:'암',   abbrEn:'Amos',  chapters:9,   testament:'old', ready:true,  file:'data/books/30-amos.js' },
  { id:'obad',  ko:'오바댜',       en:'Obadiah',        abbr:'옵',   abbrEn:'Obad',  chapters:1,   testament:'old', ready:true,  file:'data/books/31-obadiah.js' },
  { id:'jonah', ko:'요나',         en:'Jonah',          abbr:'욘',   abbrEn:'Jonah', chapters:4,   testament:'old', ready:true,  file:'data/books/32-jonah.js' },
  { id:'mic',   ko:'미가',         en:'Micah',          abbr:'미',   abbrEn:'Mic',   chapters:7,   testament:'old', ready:true,  file:'data/books/33-micah.js' },
  { id:'nah',   ko:'나훔',         en:'Nahum',          abbr:'나',   abbrEn:'Nah',   chapters:3,   testament:'old', ready:true,  file:'data/books/34-nahum.js' },
  { id:'hab',   ko:'하박국',       en:'Habakkuk',       abbr:'합',   abbrEn:'Hab',   chapters:3,   testament:'old', ready:true,  file:'data/books/35-habakkuk.js' },
  { id:'zeph',  ko:'스바냐',       en:'Zephaniah',      abbr:'습',   abbrEn:'Zeph',  chapters:3,   testament:'old', ready:true,  file:'data/books/36-zephaniah.js' },
  { id:'hag',   ko:'학개',         en:'Haggai',         abbr:'학',   abbrEn:'Hag',   chapters:2,   testament:'old', ready:true,  file:'data/books/37-haggai.js' },
  { id:'zech',  ko:'스가랴',       en:'Zechariah',      abbr:'슥',   abbrEn:'Zech',  chapters:14,  testament:'old', ready:true,  file:'data/books/38-zechariah.js' },
  { id:'mal',   ko:'말라기',       en:'Malachi',        abbr:'말',   abbrEn:'Mal',   chapters:4,   testament:'old', ready:true,  file:'data/books/39-malachi.js' },

  /* ---------- 신약 27권 ---------- */
  { id:'matt',  ko:'마태복음',     en:'Matthew',        abbr:'마',   abbrEn:'Matt',  chapters:28,  testament:'new', ready:true,  file:'data/books/40-matthew.js' },
  { id:'mark',  ko:'마가복음',     en:'Mark',           abbr:'막',   abbrEn:'Mark',  chapters:16,  testament:'new', ready:true,  file:'data/books/41-mark.js' },
  { id:'luke',  ko:'누가복음',     en:'Luke',           abbr:'눅',   abbrEn:'Luke',  chapters:24,  testament:'new', ready:true,  file:'data/books/42-luke.js' },
  { id:'john',  ko:'요한복음',     en:'John',           abbr:'요',   abbrEn:'John',  chapters:21,  testament:'new', ready:true,  file:'data/books/43-john.js' },
  { id:'acts',  ko:'사도행전',     en:'Acts',           abbr:'행',   abbrEn:'Acts',  chapters:28,  testament:'new', ready:true,  file:'data/books/44-acts.js' },
  { id:'rom',   ko:'로마서',       en:'Romans',         abbr:'롬',   abbrEn:'Rom',   chapters:16,  testament:'new', ready:true,  file:'data/books/45-romans.js' },
  { id:'1cor',  ko:'고린도전서',   en:'1 Corinthians',  abbr:'고전', abbrEn:'1 Cor', chapters:16,  testament:'new', ready:true,  file:'data/books/46-1corinthians.js' },
  { id:'2cor',  ko:'고린도후서',   en:'2 Corinthians',  abbr:'고후', abbrEn:'2 Cor', chapters:13,  testament:'new', ready:true,  file:'data/books/47-2corinthians.js' },
  { id:'gal',   ko:'갈라디아서',   en:'Galatians',      abbr:'갈',   abbrEn:'Gal',   chapters:6,   testament:'new', ready:true,  file:'data/books/48-galatians.js' },
  { id:'eph',   ko:'에베소서',     en:'Ephesians',      abbr:'엡',   abbrEn:'Eph',   chapters:6,   testament:'new', ready:true,  file:'data/books/49-ephesians.js' },
  { id:'phil',  ko:'빌립보서',     en:'Philippians',    abbr:'빌',   abbrEn:'Phil',  chapters:4,   testament:'new', ready:true,  file:'data/books/50-philippians.js' },
  { id:'col',   ko:'골로새서',     en:'Colossians',     abbr:'골',   abbrEn:'Col',   chapters:4,   testament:'new', ready:true,  file:'data/books/51-colossians.js' },
  { id:'1thess',ko:'데살로니가전서',en:'1 Thessalonians',abbr:'살전',abbrEn:'1 Thess',chapters:5,  testament:'new', ready:true,  file:'data/books/52-1thessalonians.js' },
  { id:'2thess',ko:'데살로니가후서',en:'2 Thessalonians',abbr:'살후',abbrEn:'2 Thess',chapters:3,  testament:'new', ready:true,  file:'data/books/53-2thessalonians.js' },
  { id:'1tim',  ko:'디모데전서',   en:'1 Timothy',      abbr:'딤전', abbrEn:'1 Tim', chapters:6,   testament:'new', ready:true, file:'data/books/54-1timothy.js' },
  { id:'2tim',  ko:'디모데후서',   en:'2 Timothy',      abbr:'딤후', abbrEn:'2 Tim', chapters:4,   testament:'new', ready:true, file:'data/books/55-2timothy.js' },
  { id:'titus', ko:'디도서',       en:'Titus',          abbr:'딛',   abbrEn:'Titus', chapters:3,   testament:'new', ready:true, file:'data/books/56-titus.js' },
  { id:'phlm',  ko:'빌레몬서',     en:'Philemon',       abbr:'몬',   abbrEn:'Phlm',  chapters:1,   testament:'new', ready:true, file:'data/books/57-philemon.js' },
  { id:'heb',   ko:'히브리서',     en:'Hebrews',        abbr:'히',   abbrEn:'Heb',   chapters:13,  testament:'new', ready:true, file:'data/books/58-hebrews.js' },
  { id:'jas',   ko:'야고보서',     en:'James',          abbr:'약',   abbrEn:'Jas',   chapters:5,   testament:'new', ready:true, file:'data/books/59-james.js' },
  { id:'1pet',  ko:'베드로전서',   en:'1 Peter',        abbr:'벧전', abbrEn:'1 Pet', chapters:5,   testament:'new', ready:true, file:'data/books/60-1peter.js' },
  { id:'2pet',  ko:'베드로후서',   en:'2 Peter',        abbr:'벧후', abbrEn:'2 Pet', chapters:3,   testament:'new', ready:true, file:'data/books/61-2peter.js' },
  { id:'1john', ko:'요한일서',     en:'1 John',         abbr:'요일', abbrEn:'1 John',chapters:5,   testament:'new', ready:true, file:'data/books/62-1john.js' },
  { id:'2john', ko:'요한이서',     en:'2 John',         abbr:'요이', abbrEn:'2 John',chapters:1,   testament:'new', ready:true, file:'data/books/63-2john.js' },
  { id:'3john', ko:'요한삼서',     en:'3 John',         abbr:'요삼', abbrEn:'3 John',chapters:1,   testament:'new', ready:true, file:'data/books/64-3john.js' },
  { id:'jude',  ko:'유다서',       en:'Jude',           abbr:'유',   abbrEn:'Jude',  chapters:1,   testament:'new', ready:true, file:'data/books/65-jude.js' },
  { id:'rev',   ko:'요한계시록',   en:'Revelation',     abbr:'계',   abbrEn:'Rev',   chapters:22,  testament:'new', ready:true, file:'data/books/66-revelation.js' }
];
