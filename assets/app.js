/* =========================================================
   성경 가이드 — app
   데이터: window.NIVGUIDE.books (66권 메타) + window.NIVGUIDE.chapters[bookId]
   ========================================================= */
(function () {
  'use strict';

  var KEY = 'bible-niv-guide:v1';
  var GUIDE = window.NIVGUIDE || {};
  var BOOKS = (GUIDE.books || []).slice();
  var CHAPTERS = GUIDE.chapters || {};
  var SKINS = { navy: '모던 네이비', cream: '따뜻한 크림', sage: '세이지 그린', lavender: '라벤더 로즈', mono: '미니멀 블랙' };
  var FS = ['sm', 'md', 'lg'];
  var FS_LABEL = { sm: '작게', md: '보통', lg: '크게' };

  /* ---------------- state ---------------- */
  var state = load();
  function load() {
    var base = { v: 1, theme: 'light', skin: 'navy', fs: 'md', read: {}, memos: {}, last: null, updatedAt: null };
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!raw || typeof raw !== 'object') return base;
      base.theme = raw.theme === 'dark' ? 'dark' : 'light';
      base.skin = SKINS[raw.skin] ? raw.skin : 'navy';
      base.fs = FS.indexOf(raw.fs) >= 0 ? raw.fs : 'md';
      base.read = raw.read && typeof raw.read === 'object' ? raw.read : {};
      base.memos = raw.memos && typeof raw.memos === 'object' ? raw.memos : {};
      base.last = raw.last && raw.last.id && raw.last.ch ? raw.last : null;
      base.updatedAt = raw.updatedAt || null;
    } catch (e) {}
    return base;
  }
  var saveTimer = null;
  function save() {
    state.updatedAt = new Date().toISOString();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }, 120);
  }

  /* ---------------- helpers ---------------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return String(n).padStart(2, '0'); }
  /* 해설 본문은 <b>만 허용하고 나머지는 이스케이프한다 */
  function rich(s) {
    return esc(s).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
  }
  function bookOf(id) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i]; return null; }
  function bookIndex(id) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return i; return -1; }
  function dataOf(id) { var d = CHAPTERS[id]; return d && d.chapters ? d : null; }
  /* 한 권에 실제로 들어 있는 장 수 — 시편처럼 일부 장만 공개된 권을 위해 */
  function availCount(id) { var d = dataOf(id); return d && d.chapters ? d.chapters.length : 0; }
  function isPartial(b) { return !!b && !!dataOf(b.id) && availCount(b.id) < b.chapters; }
  function chapterOf(id, ch) {
    var d = dataOf(id);
    if (!d) return null;
    for (var i = 0; i < d.chapters.length; i++) if (d.chapters[i].ch === ch) return d.chapters[i];
    return null;
  }
  function readKey(id, ch) { return id + ':' + ch; }
  function isRead(id, ch) { return !!state.read[readKey(id, ch)]; }
  function memoOf(id, ch) { var m = state.memos[readKey(id, ch)]; return m && m.text ? m : null; }
  function readCount(id) {
    var n = 0, total = availCount(id);
    for (var c = 1; c <= total; c++) if (isRead(id, c)) n++;
    return n;
  }
  function totalRead() { var n = 0; for (var k in state.read) if (state.read[k]) n++; return n; }
  function memoCount() { var n = 0; for (var k in state.memos) if (state.memos[k] && state.memos[k].text) n++; return n; }
  function recentMemos(limit) {
    var arr = [];
    for (var k in state.memos) {
      var m = state.memos[k];
      if (m && m.text) arr.push({ key: k, text: m.text, at: m.at || '' });
    }
    arr.sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); });
    return limit ? arr.slice(0, limit) : arr;
  }
  function firstUnread(id) {
    var total = availCount(id);
    if (!total) return 1;
    for (var c = 1; c <= total; c++) if (!isRead(id, c)) return c;
    return 1;
  }
  function openBooks() {
    return BOOKS.filter(function (b) { return b.ready && dataOf(b.id); });
  }
  function nfmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function openTotal() {
    var n = 0; openBooks().forEach(function (b) { n += availCount(b.id); }); return n;
  }
  function openRead() {
    var n = 0; openBooks().forEach(function (b) { n += readCount(b.id); }); return n;
  }
  function openLabel() {
    return openBooks().map(function (b) { return b.ko; }).join('·');
  }
  /* 헤더 부제: 여섯 권 이상이 열리면 목록 대신 짧은 이름으로 한 줄을 지킨다 */
  function openSubLabel() {
    var ob = openBooks().map(function (b) { return b.id; }).join(',');
    if (ob === 'gen,exod,lev,num,deut') return '모세오경 5권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth') return '창세기~룻기 8권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam') return '창세기~사무엘하 10권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs') return '창세기~열왕기하 12권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr') return '창세기~역대하 14권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth') return '창세기~에스더 17권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job') return '창세기~욥기 18권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps') return '창세기~시편 19권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov') return '창세기~잠언 20권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl') return '창세기~전도서 21권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song') return '창세기~아가 22권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa') return '창세기~이사야 23권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer') return '창세기~예레미야 24권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam') return '창세기~예레미야애가 25권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek') return '창세기~에스겔 26권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan') return '창세기~다니엘 27권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan,hos') return '창세기~호세아 28권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan,hos,joel,amos,obad,jonah,mic,nah,hab,zeph,hag,zech,mal') return '구약 39권 완결 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan,hos,joel,amos,obad,jonah,mic,nah,hab,zeph,hag,zech,mal,matt') return '구약 완결 + 마태복음 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan,hos,joel,amos,obad,jonah,mic,nah,hab,zeph,hag,zech,mal,matt,mark') return '창세기~마가복음 41권 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan,hos,joel,amos,obad,jonah,mic,nah,hab,zeph,hag,zech,mal,matt,mark,luke') return '구약 완결 + 사복음서 중 셋 · ' + openTotal() + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan,hos,joel,amos,obad,jonah,mic,nah,hab,zeph,hag,zech,mal,matt,mark,luke,john') return '사복음서 완결 · 43권 ' + nfmt(openTotal()) + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan,hos,joel,amos,obad,jonah,mic,nah,hab,zeph,hag,zech,mal,matt,mark,luke,john,acts') return '사복음서 + 사도행전 · 44권 ' + nfmt(openTotal()) + '장 해설';
    if (ob === 'gen,exod,lev,num,deut,josh,judg,ruth,1sam,2sam,1kgs,2kgs,1chr,2chr,ezra,neh,esth,job,ps,prov,eccl,song,isa,jer,lam,ezek,dan,hos,joel,amos,obad,jonah,mic,nah,hab,zeph,hag,zech,mal,matt,mark,luke,john,acts,rom,1cor,2cor,gal,eph,phil,col,1thess,2thess,1tim,2tim,titus,phlm,heb,jas,1pet,2pet,1john,2john,3john,jude,rev') return '창세기~요한계시록 66권 · ' + nfmt(openTotal()) + '장';
    return openLabel() + ' · ' + openTotal() + '장 해설';
  }
  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate());
  }
  function ring(pct) {
    var C = 2 * Math.PI * 8;
    var off = C * (1 - Math.max(0, Math.min(1, pct)));
    return '<svg class="mini-ring" viewBox="0 0 20 20" aria-hidden="true"><circle class="bg" cx="10" cy="10" r="8"/>' +
      '<circle class="fg" cx="10" cy="10" r="8" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>';
  }
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 1900);
  }
  function setMetaTheme() {
    var m = $('#metaTheme');
    if (!m) return;
    var bg = getComputedStyle(document.body).backgroundColor;
    if (bg) m.setAttribute('content', bg);
  }

  /* ---------------- theme ---------------- */
  function applyTheme() {
    var el = document.documentElement;
    el.setAttribute('data-theme', state.theme);
    el.setAttribute('data-skin', state.skin);
    el.setAttribute('data-fs', state.fs);
    var t = $('#themeBtn');
    if (t) { t.setAttribute('aria-pressed', state.theme === 'dark' ? 'true' : 'false'); }
    $$('.skin-opt').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.skin === state.skin ? 'true' : 'false'); });
    var cap = $('#skinCap');
    if (cap) cap.textContent = (state.skin === 'navy' ? '기본 · ' : '') + SKINS[state.skin];
    setTimeout(setMetaTheme, 30);
  }
  function toggleDark() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(); save();
  }
  function setSkin(s) {
    if (!SKINS[s]) return;
    state.skin = s; applyTheme(); save();
    closeSkin();
  }
  function closeSkin() {
    var m = $('#skinMenu'), b = $('#skinBtn');
    if (!m) return;
    m.hidden = true; b.setAttribute('aria-expanded', 'false');
  }
  function toggleSkin() {
    var m = $('#skinMenu'), b = $('#skinBtn');
    var open = m.hidden;
    m.hidden = !open;
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function cycleFs() {
    var i = FS.indexOf(state.fs);
    state.fs = FS[(i + 1) % FS.length];
    applyTheme(); save();
    var btn = $('#fsBtn');
    if (btn && btn.lastChild && btn.lastChild.nodeType === 3) btn.lastChild.nodeValue = FS_LABEL[state.fs];
    toast('글자 크기 · ' + FS_LABEL[state.fs]);
    return state.fs;
  }

  /* ---------------- routing ---------------- */
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    if (!parts.length) return { name: 'home' };
    if (parts[0] === 'book' && parts[1]) return { name: 'chapters', id: parts[1] };
    if (parts[0] === 'read' && parts[1] && parts[2]) return { name: 'reader', id: parts[1], ch: parseInt(parts[2], 10) };
    if (parts[0] === 'notes') return { name: 'notes' };
    if (parts[0] === 'books') return { name: 'books' };
    return { name: 'home' };
  }
  function showView(name) {
    ['Home', 'Books', 'Chapters', 'Reader', 'Notes'].forEach(function (v) {
      var el = $('#view' + v);
      if (el) el.hidden = (v.toLowerCase() !== name);
    });
    $$('.tab').forEach(function (t) {
      var n = t.dataset.tab;
      t.classList.toggle('on', (name === 'home' && n === 'home') || (name === 'books' && n === 'books') || (name === 'notes' && n === 'notes'));
      if (t.classList.contains('on')) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    $('.tabbar').hidden = (name === 'reader');
    window.scrollTo(0, 0);
  }
  function go(hash) {
    if (location.hash === hash) { render(); return; }
    location.hash = hash;
  }

  function render() {
    var r = parseHash();
    if (r.name === 'chapters') {
      var b = bookOf(r.id);
      if (!b) { go('#/books'); return; }
      showView('chapters'); renderChapters(b);
    } else if (r.name === 'reader') {
      var bk = bookOf(r.id);
      if (!bk || !dataOf(r.id) || !chapterOf(r.id, r.ch)) { go(bk ? '#/book/' + bk.id : '#/books'); return; }
      showView('reader'); renderReader(bk, r.ch);
    } else if (r.name === 'books') {
      showView('books'); renderBooks();
    } else if (r.name === 'notes') {
      showView('notes'); renderNotes();
    } else {
      showView('home'); renderHome();
    }
    var b0 = bookOf(r.id) || BOOKS[0];
    var sub = $('#brandSub');
    if (sub) sub.textContent = r.name === 'reader' ? (b0.ko + ' ' + r.ch + '장') : openSubLabel();
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    var box = $('#viewHome');
    var contBook = null, contCh = 1;
    if (state.last && bookOf(state.last.id) && dataOf(state.last.id) && chapterOf(state.last.id, state.last.ch)) {
      contBook = bookOf(state.last.id); contCh = state.last.ch;
    } else {
      for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].ready && dataOf(BOOKS[i].id)) { contBook = BOOKS[i]; break; }
      if (contBook) contCh = firstUnread(contBook.id);
    }
    var chInfo = contBook ? chapterOf(contBook.id, contCh) : null;
    var contAvail = contBook ? availCount(contBook.id) : 0;
    var bPct = contBook ? readCount(contBook.id) / contAvail : 0;
    var daySeed = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    var pool = [];
    openBooks().forEach(function (ob) {
      dataOf(ob.id).chapters.forEach(function (c) { pool.push({ b: ob, c: c, read: isRead(ob.id, c.ch) }); });
    });
    var unreadPool = pool.filter(function (x) { return !x.read; });
    var todays = null;
    if (pool.length) todays = unreadPool.length ? unreadPool[daySeed % unreadPool.length] : pool[daySeed % pool.length];

    var html = '';
    if (contBook && chInfo) {
      html += '<section class="hero" aria-label="이어서 읽기">' +
        '<div class="hero-eyebrow"><span class="dot"></span>' + (state.last ? '이어서 읽기' : '첫 장 열기') + '</div>' +
        '<div class="hero-book">' + esc(contBook.ko) + ' · ' + esc(contBook.en) + ' ' + contCh + '</div>' +
        '<h1>' + esc(chInfo.title) + '</h1>' +
        '<div class="hero-ref"><b>' + esc(contBook.abbr) + ' ' + contCh + '장</b><span>NIV 핵심 표현 ' + chInfo.expressions.length + '개 · 묵상 질문 ' + chInfo.questions.length + '개</span></div>' +
        '<div class="hero-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(bPct * 100) + '"><i style="width:' + Math.max(2, bPct * 100) + '%"></i></div>' +
        '<div class="hero-foot"><div class="stat"><b>' + readCount(contBook.id) + '</b> / ' + contAvail + '장 읽음</div>' +
        '<a class="btn btn-light" href="#/read/' + contBook.id + '/' + contCh + '">해설 읽기' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></a></div>' +
        '</section>';
    }
    html += '<div class="stats">' +
      '<div class="stat-card"><b>' + totalRead() + '<small> / 1,189</small></b><span>읽은 장</span></div>' +
      '<div class="stat-card"><b>' + (contBook ? readCount(contBook.id) : 0) + '<small> / ' + contAvail + '</small></b><span>' + (contBook ? esc(contBook.ko) : '읽기') + ' 진행</span></div>' +
      '<div class="stat-card"><b>' + memoCount() + '</b><span>묵상 메모</span></div>' +
      '</div>';

    if (todays) {
      html += '<div class="sec-head"><h2>오늘의 한 장</h2><span class="more">' + esc(todays.b.ko) + ' ' + todays.c.ch + '장</span></div>' +
        '<a class="today-card" href="#/read/' + todays.b.id + '/' + todays.c.ch + '">' +
        '<span class="t-mark">' + pad2(todays.c.ch) + '</span>' +
        '<span><b>' + esc(todays.c.title) + '</b><span>' + esc(todays.b.ko) + ' ' + todays.c.ch + '장 · 핵심 표현 ' + todays.c.expressions.length + '개</span></span>' +
        '<svg class="arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>' +
        '</a>';
    }

    html += '<div class="sec-head"><h2>성경 66권</h2><a class="more" href="#/books">전체 보기</a></div>' +
      '<div class="book2">' +
      '<a class="mini-book" href="#/book/gen"><b>구약 39권</b><span>929장 · ' + (function(){ var n=0,b=0; openBooks().forEach(function(x){ if(x.testament==='old'){ b++; n+=availCount(x.id); } }); return (b===39 && n===929) ? '39권 완결' : b + '권 ' + n + '장 열림'; })() + '</span><span class="bar"><i style="width:' + (openTotal() ? openRead() / openTotal() * 100 : 0) + '%"></i></span></a>' +
      '<a class="mini-book" href="#/books"><b>신약 27권</b><span>260장 · ' + (function(){ var n=0,b=0; openBooks().forEach(function(x){ if(x.testament==='new'){ b++; n+=availCount(x.id); } }); return (b===27 && n===260) ? '27권 완결' : b + '권 ' + n + '장 열림'; })() + '</span><span class="bar"><i style="width:' + (function(){ var n=0,r=0; openBooks().forEach(function(x){ if(x.testament==='new'){ n+=availCount(x.id); r+=readCount(x.id); } }); return n ? r/n*100 : 0; })() + '%"></i></span></a>' +
      '</div>';

    var rm = recentMemos(2);
    if (rm.length) {
      html += '<div class="sec-head"><h2>최근 묵상</h2><a class="more" href="#/notes">모두 보기</a></div><div class="card">';
      rm.forEach(function (m) {
        var p = m.key.split(':'), bb = bookOf(p[0]);
        html += '<a class="note-item" style="display:block" href="#/read/' + p[0] + '/' + p[1] + '">' +
          '<div class="nh"><b>' + esc(bb ? bb.ko : p[0]) + ' ' + p[1] + '장</b><span>' + fmtDate(m.at) + '</span></div>' +
          '<p>' + esc(m.text) + '</p></a>';
      });
      html += '</div>';
    }

    html += '<footer class="foot">' +
      '<b>성경 가이드</b> — NIV 성경을 읽으며 보는 장별 해설입니다. 본문 전체를 수록하지 않고, 각 장의 핵심 영어 표현만 짧게 인용해 뉘앙스를 풀어 드립니다.<br>' +
      'NIV는 Zondervan의 저작권이 있는 번역입니다. 본문은 본인의 NIV 성경이나 성경 앱으로 읽어 주세요.<br>' +
      '읽기 체크와 묵상 메모는 이 기기의 브라우저에 자동으로 저장되며, 다른 기기와는 공유되지 않습니다.' +
      '</footer>';

    box.innerHTML = html;
  }

  /* ---------------- books ---------------- */
  var booksUI = { testament: 'old', q: '' };
  function renderBooks() {
    var box = $('#viewBooks');
    var list = BOOKS;
    var allOpen = openBooks().length === BOOKS.length;
    var html = '<div class="book-head"><div class="eyebrow">Bible Library</div><h1>성경 66권 <small>1,189장</small></h1>' +
      '<p>구약 39권 929장 · 신약 27권 260장. ' + (allOpen
        ? '<b>창세기~요한계시록 66권 1,189장</b>이 모두 열려 있습니다.'
        : '지금은 <b>' + esc(openSubLabel()) + '</b>이 열려 있고, 나머지 권은 순서대로 추가됩니다.') + '</p></div>';

    html += '<div class="seg" role="tablist" aria-label="구약 신약">' +
      '<button role="tab" data-test="old" aria-selected="' + (booksUI.testament === 'old') + '">구약<span class="n">39</span></button>' +
      '<button role="tab" data-test="new" aria-selected="' + (booksUI.testament === 'new') + '">신약<span class="n">27</span></button>' +
      '</div>';

    html += '<label class="field"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.4"/><path d="m16 16 4.2 4.2"/></svg>' +
      '<input id="bookFilter" type="text" placeholder="권 이름 검색 (예: 창세기, Genesis, 창)" value="' + esc(booksUI.q) + '" autocomplete="off" aria-label="권 검색"></label>';

    var q = booksUI.q.trim().toLowerCase();
    var items = list.filter(function (b) {
      if (b.testament !== booksUI.testament) return false;
      if (!q) return true;
      return (b.ko + ' ' + b.en + ' ' + b.abbr + ' ' + b.abbrEn).toLowerCase().indexOf(q) >= 0;
    });

    html += '<div class="card"><div class="list">';
    if (!items.length) {
      html += '<div class="empty"><b>검색 결과가 없습니다</b><p>다른 이름으로 찾아보세요. 한글·영문·약어 모두 됩니다.</p></div>';
    }
    items.forEach(function (b) {
      var idx = bookIndex(b.id) + 1;
      var ready = b.ready && dataOf(b.id);
      var avail = availCount(b.id);
      var partial = ready && avail < b.chapters;
      var rc = ready ? readCount(b.id) : 0;
      html += '<button class="row" data-book="' + b.id + '" data-ready="' + (ready ? '1' : '0') + '">' +
        '<span class="row-no">' + pad2(idx) + '</span>' +
        '<span class="row-main"><b>' + esc(b.ko) + '</b><span>' + esc(b.en) + ' · ' + esc(b.abbr) + ' · ' + b.chapters + '장' + (partial ? ' 중 ' + avail + '장 공개' : '') + '</span></span>' +
        '<span class="row-side">' +
        (ready ? '<span class="chip' + (rc === avail ? ' done' : '') + '">' + (rc === avail ? rc + '/' + avail : (partial ? avail + '장 열림' : '해설 열림')) + '</span>' + ring(rc / avail)
          : '<span class="chip soon">준비 중</span>') +
        '</span></button>';
    });
    html += '</div></div>';
    box.innerHTML = html;

    var input = $('#bookFilter', box);
    input.addEventListener('input', function () {
      booksUI.q = input.value;
      renderBooks();
      var el = $('#bookFilter'); if (el) { el.focus(); var v = el.value; el.setSelectionRange(v.length, v.length); }
    });
    $$('#viewBooks .seg button').forEach(function (b) {
      b.addEventListener('click', function () { booksUI.testament = b.dataset.test; renderBooks(); });
    });
    $$('#viewBooks .row').forEach(function (r) {
      r.addEventListener('click', function () {
        if (r.dataset.ready === '1') go('#/book/' + r.dataset.book);
        else toast(bookOf(r.dataset.book).ko + ' 해설은 다음 단계에서 추가됩니다');
      });
    });
  }

  /* ---------------- chapters ---------------- */
  function renderChapters(b) {
    var box = $('#viewChapters');
    var d = dataOf(b.id);
    var avail = availCount(b.id);
    var partial = d ? avail < b.chapters : false;
    var rc = readCount(b.id);
    var html = '<div class="reader-top"><div class="crumb"><a href="#/books">성경 66권</a>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>' +
      '<span>' + esc(b.ko) + '</span></div><div class="reader-tools">' +
      '<a class="tool" href="#/notes">내 묵상</a></div></div>';

    html += '<div class="book-head"><div class="eyebrow">' + esc(b.abbrEn) + ' · ' + (partial ? avail + ' / ' + b.chapters + ' chapters' : b.chapters + ' chapters') + '</div>' +
      '<h1>' + esc(b.ko) + ' <small>' + esc(b.en) + '</small></h1>';
    if (d && d.intro) html += '<p>' + esc(d.intro) + '</p>';
    html += '<div class="book-actions">' +
      '<a class="btn btn-primary" href="#/read/' + b.id + '/' + firstUnread(b.id) + '">' +
      (rc ? '이어 읽기 · ' + firstUnread(b.id) + '장' : '1장부터 읽기') + '</a>' +
      '<button class="btn btn-ghost" id="jumpLast">마지막 읽은 장</button>' +
      '</div></div>';

    html += '<div class="card"><div class="sec-head" style="margin:0 0 10px"><h2>' + (d ? (partial ? '장별 해설 · ' + avail + '장 공개' : '장별 해설') : '준비 중') + '</h2>' +
      '<span class="more">' + (d ? rc + ' / ' + avail + '장 읽음' : '') + '</span></div>';

    if (!d) {
      html += '<div class="empty"><div class="ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v4.5l3 1.8"/></svg></div>' +
        '<b>' + esc(b.ko) + ' 해설은 준비 중입니다</b><p>' + esc(openLabel()) + ' ' + openTotal() + '장 해설이 열려 있습니다.<br>나머지 권은 이어서 추가됩니다.</p>' +
        '<a class="btn btn-ghost" href="#/book/gen">창세기 보기</a></div>';
    } else {
      html += '<div class="chgrid">';
      d.chapters.forEach(function (c) {
        var rd = isRead(b.id, c.ch);
        html += '<a class="cell" href="#/read/' + b.id + '/' + c.ch + '" data-read="' + (rd ? 1 : 0) + '" aria-label="' + c.ch + '장 ' + esc(c.title) + (rd ? ' (읽음)' : '') + '">' +
          '<span class="tick"></span>' + c.ch + '</a>';
      });
      html += '</div>';
      if (partial) {
        html += '<div class="empty" style="padding:16px 8px 4px"><b>나머지 ' + (b.chapters - avail) + '장은 준비 중입니다</b>' +
          '<p>' + esc(b.ko) + ' ' + (avail + 1) + '~' + b.chapters + '장 해설은 다음 단계에서 이어서 추가됩니다.<br>지금은 ' + avail + '장까지 열려 있습니다.</p></div>';
      }
    }
    html += '</div>';

    html += '<div class="card" style="margin-top:12px"><div class="block-h"><span class="k">이 권에 대하여</span><span class="line"></span></div>' +
      '<p style="font-size:12.5px;line-height:1.85;color:var(--text-2)">' + esc(d && d.intro ? d.intro : '이 권의 해설은 다음 단계에서 추가됩니다.') + '</p></div>';

    box.innerHTML = html;

    var lastBtn = $('#jumpLast', box);
    if (lastBtn) lastBtn.addEventListener('click', function () {
      var t = (state.last && state.last.id === b.id) ? state.last.ch : (recentChapterOf(b.id) || 1);
      go('#/read/' + b.id + '/' + t);
    });
  }
  function recentChapterOf(id) {
    var arr = [];
    for (var k in state.read) if (state.read[k] && k.indexOf(id + ':') === 0) arr.push(parseInt(k.split(':')[1], 10));
    return arr.length ? Math.max.apply(null, arr) : 0;
  }

  /* ---------------- reader ---------------- */
  function renderReader(b, ch) {
    var box = $('#viewReader');
    var data = dataOf(b.id);
    var c = chapterOf(b.id, ch);
    var rd = isRead(b.id, ch);
    var memo = memoOf(b.id, ch);
    state.last = { id: b.id, ch: ch };
    save();

    var html = '<div class="reader-top"><div class="crumb"><a href="#/book/' + b.id + '">' + esc(b.ko) + '</a>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>' +
      '<span>' + ch + '장</span></div><div class="reader-tools">' +
      '<button class="tool" id="fsBtn" aria-label="글자 크기">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 19 9 6l5 13M5.6 15h6.8M15.5 19l3-8 3 8M16.4 16.6h4.2"/></svg>' + FS_LABEL[state.fs] + '</button>' +
      '<a class="tool" href="#/book/' + b.id + '" aria-label="장 선택">장 선택</a>' +
      '</div></div>';

    html += '<header class="reader-head"><div class="num">CHAPTER ' + pad2(ch) + '</div><h1>' + esc(c.title) + '</h1>' +
      '<div class="sub"><span class="pill">' + esc(b.ko) + ' ' + ch + '장</span>' +
      (rd ? '<span class="pill ok">읽음</span>' : '') + (memo ? '<span class="pill">묵상 메모</span>' : '') + '</div></header>';

    html += '<div class="reader-body">';

    /* expressions */
    html += '<section class="block"><div class="block-h"><span class="k">NIV 핵심 표현</span><span class="line"></span><span class="cnt">' + c.expressions.length + '개</span></div>';
    c.expressions.forEach(function (e) {
      html += '<div class="exp"><div class="phrase"><span class="q">&ldquo;</span><span>' + esc(e.phrase) + '</span></div>' +
        '<span class="mean">' + esc(e.meaning) + '</span>' +
        '<div class="nuance">' + e.nuance + '</div></div>';
    });
    html += '</section>';

    /* commentary */
    html += '<section class="block"><div class="block-h"><span class="k">해설</span><span class="line"></span></div><div class="commentary">';
    String(c.commentary).split(/\n\n+/).forEach(function (p) { if (p.trim()) html += '<p>' + rich(p.trim()) + '</p>'; });
    html += '</div></section>';

    /* questions */
    html += '<section class="block"><div class="block-h"><span class="k">묵상 질문</span><span class="line"></span></div><ul class="qlist">';
    c.questions.forEach(function (q, i) {
      var mr = /^\(([^)]+)\)\s*/.exec(q), ref = mr ? mr[1] : '', body = mr ? q.slice(mr[0].length) : q;
      html += '<li><span class="n">' + (i + 1) + '</span><p>' +
        (ref ? '<span class="qref">(' + esc(ref) + ')</span>' : '') + esc(body) + '</p></li>';
    });
    html += '</ul></section>';

    /* memo */
    html += '<section class="block"><div class="block-h"><span class="k">나의 묵상 메모</span><span class="line"></span><span class="cnt" id="memoCnt">' + (memo ? memo.text.length : 0) + '자</span></div>' +
      '<div class="memo-wrap"><textarea id="memo" placeholder="이 장을 읽고 남기고 싶은 생각, 기도, 결단을 적어 두세요. 이 기기에만 저장됩니다." aria-label="묵상 메모">' + esc(memo ? memo.text : '') + '</textarea></div>' +
      '<div class="memo-foot"><span id="memoState">자동 저장</span><span>이 기기에만 보관</span></div></section>';

    /* read */
    html += '<button class="block read-card" id="readToggle" aria-pressed="' + (rd ? 'true' : 'false') + '">' +
      '<span class="check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17.5 19 6.5"/></svg></span>' +
      '<span><b>' + (rd ? '읽기 완료' : '이 장 읽기 완료로 표시') + '</b><span>' + (rd ? '장 목록에 체크되어 있습니다' : '체크하면 장 목록과 진행률에 반영됩니다') + '</span></span></button>';

    /* pager */
    var prevC = ch > 1 ? chapterOf(b.id, ch - 1) : null;
    var nextC = chapterOf(b.id, ch + 1);
    html += '<nav class="pager" aria-label="이전 다음 장">';
    if (ch > 1) html += '<a href="#/read/' + b.id + '/' + (ch - 1) + '"><span>‹ 이전 장</span><b>' + (ch - 1) + '장' + (prevC ? ' · ' + esc(prevC.title) : '') + '</b></a>';
    else html += '<a href="#/book/' + b.id + '"><span>‹ 목록</span><b>' + esc(b.ko) + ' 전체</b></a>';
    if (nextC) html += '<a class="next" href="#/read/' + b.id + '/' + (ch + 1) + '"><span>다음 장 ›</span><b>' + (ch + 1) + '장 · ' + esc(nextC.title) + '</b></a>';
    else if (ch < b.chapters) html += '<a class="next" href="#/book/' + b.id + '"><span>다음 ›</span><b>' + (ch + 1) + '장 준비 중</b></a>';
    else html += '<a class="next" href="#/book/' + b.id + '"><span>다음 ›</span><b>' + esc(b.ko) + ' 마칩니다</b></a>';
    html += '</nav>';

    html += '<footer class="foot">NIV는 Zondervan의 저작권이 있는 번역입니다. 이 앱은 본문 전체를 수록하지 않고 핵심 표현만 짧게 인용합니다. 본문은 NIV 성경으로 직접 읽어 보세요.' +
      '<div class="links"><a href="https://www.biblegateway.com/passage/?search=' + encodeURIComponent(b.en + ' ' + ch) + '&amp;version=NIV" target="_blank" rel="noopener">NIV 본문 읽기 ↗</a>' +
      '<a href="#/notes">내 묵상 모아 보기</a></div></footer>';

    html += '</div>';
    box.innerHTML = html;

    $('#fsBtn', box).addEventListener('click', function () { cycleFs(); });
    var ta = $('#memo', box);
    var mt = null;
    function storeMemo() {
      var txt = ta.value.trim();
      if (txt) state.memos[readKey(b.id, ch)] = { text: ta.value, at: new Date().toISOString() };
      else delete state.memos[readKey(b.id, ch)];
      save();
      var st = $('#memoState');
      if (st) { st.textContent = '저장됨'; st.classList.add('saved'); }
      clearTimeout(mt);
      mt = setTimeout(function () { var s2 = $('#memoState'); if (s2) { s2.textContent = '자동 저장'; s2.classList.remove('saved'); } }, 1600);
    }
    ta.addEventListener('input', function () {
      var cnt = $('#memoCnt'); if (cnt) cnt.textContent = ta.value.length + '자';
      var st = $('#memoState'); if (st) { st.textContent = '저장 중…'; st.classList.remove('saved'); }
      clearTimeout(ta._t);
      ta._t = setTimeout(storeMemo, 450);
    });
    ta.addEventListener('blur', function () { clearTimeout(ta._t); storeMemo(); });

    $('#readToggle', box).addEventListener('click', function () {
      var now = !isRead(b.id, ch);
      if (now) state.read[readKey(b.id, ch)] = 1; else delete state.read[readKey(b.id, ch)];
      save();
      var btn = this;
      btn.setAttribute('aria-pressed', now ? 'true' : 'false');
      btn.querySelector('b').textContent = now ? '읽기 완료' : '이 장 읽기 완료로 표시';
      btn.querySelector('span span:last-child').textContent = now ? '장 목록에 체크되어 있습니다' : '체크하면 장 목록과 진행률에 반영됩니다';
      var sub = $('.reader-head .sub');
      if (sub) {
        var ok = sub.querySelector('.pill.ok');
        if (now && !ok) { var s = document.createElement('span'); s.className = 'pill ok'; s.textContent = '읽음'; sub.appendChild(s); }
        if (!now && ok) ok.remove();
      }
      toast(now ? '읽기 완료 · ' + b.ko + ' ' + ch + '장' : '읽기 체크를 해제했습니다');
    });
  }

  /* ---------------- notes ---------------- */
  function renderNotes() {
    var box = $('#viewNotes');
    var arr = recentMemos();
    var html = '<div class="book-head"><div class="eyebrow">My Notes</div><h1>내 묵상 <small>' + arr.length + '개</small></h1>' +
      '<p>각 장에 남긴 메모를 모았습니다. 이 기기의 브라우저에만 저장되며, 다른 기기와 자동으로 동기화되지는 않습니다.</p></div>';

    var total = totalRead();
    html += '<div class="stats" style="margin-bottom:14px">' +
      '<div class="stat-card"><b>' + total + '<small> / 1,189</small></b><span>읽은 장</span></div>' +
      '<div class="stat-card"><b>' + openRead() + '<small> / ' + nfmt(openTotal()) + '</small></b><span>해설 열린 장</span></div>' +
      '<div class="stat-card"><b>' + arr.length + '</b><span>묵상 메모</span></div></div>';

    if (!arr.length) {
      html += '<div class="card"><div class="empty"><div class="ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.6h9.2L20 8.4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.6a1 1 0 0 1 1-1z"/><path d="M14.6 3.8V8h4.2"/></svg></div>' +
        '<b>아직 남긴 묵상이 없습니다</b><p>장을 열어 묵상 질문에 답을 적어 보세요.<br>글이 길지 않아도 괜찮습니다.</p>' +
        '<a class="btn btn-primary" href="#/read/gen/1">창세기 1장 열기</a></div></div>';
    } else {
      html += '<div class="card"><div class="list">';
      arr.forEach(function (m) {
        var p = m.key.split(':'), bb = bookOf(p[0]), c = chapterOf(p[0], parseInt(p[1], 10));
        html += '<a class="note-item" style="display:block" href="#/read/' + p[0] + '/' + p[1] + '">' +
          '<div class="nh"><b>' + esc(bb ? bb.ko : p[0]) + ' ' + p[1] + '장' + (c ? ' · ' + esc(c.title) : '') + '</b><span>' + fmtDate(m.at) + '</span></div>' +
          '<p>' + esc(m.text) + '</p></a>';
      });
      html += '</div></div>';
    }
    html += '<footer class="foot">메모는 이 기기의 브라우저에 자동으로 저장됩니다. 브라우저 기록을 지우면 함께 사라집니다.</footer>';
    box.innerHTML = html;
  }

  /* ---------------- search ---------------- */
  function openSearch() {
    $('#searchLayer').hidden = false;
    $('#searchBody').innerHTML = '<div class="sr-hint">장 제목, NIV 영어 표현, 한국어 해설에서 찾습니다.</div>' +
      '<div class="sr-group">바로 가기</div>' +
      '<button class="sr" data-jump="#/read/gen/1"><div class="sr-h"><b>창세기 1장</b><span>태초의 창조</span></div><p>가장 먼저 읽는 장</p></button>' +
      '<button class="sr" data-jump="#/read/exod/1"><div class="sr-h"><b>출애굽기 1장</b><span>고통 속의 백성</span></div><p>구원의 이야기 시작</p></button>' +
      '<button class="sr" data-jump="#/read/lev/1"><div class="sr-h"><b>레위기 1장</b><span>번제</span></div><p>거룩과 예배의 규례</p></button>' +
      '<button class="sr" data-jump="#/read/num/6"><div class="sr-h"><b>민수기 6장</b><span>나실인과 축복</span></div><p>여호와는 네게 복을 주시고</p></button>' +
      '<button class="sr" data-jump="#/read/deut/6"><div class="sr-h"><b>신명기 6장</b><span>쉐마</span></div><p>마음을 다해 사랑하라</p></button>' +
      '<button class="sr" data-jump="#/books"><div class="sr-h"><b>성경 66권</b><span>1,189장</span></div><p>권별 장 목록과 진행률</p></button>' +
      '<button class="sr" data-jump="#/notes"><div class="sr-h"><b>내 묵상</b><span></span></div><p>남긴 메모 모아 보기</p></button>';
    setTimeout(function () { var i = $('#searchInput'); if (i) i.focus(); }, 60);
  }
  function closeSearch() {
    $('#searchLayer').hidden = true;
    var i = $('#searchInput'); if (i) i.value = '';
    $('#searchClear').hidden = true;
  }
  function runSearch(q) {
    var body = $('#searchBody');
    q = q.trim();
    if (!q) { openSearch(); return; }
    var lq = q.toLowerCase(), res = [];
    var bookHits = BOOKS.filter(function (b) {
      return (b.ko + ' ' + b.en + ' ' + b.abbr + ' ' + b.abbrEn).toLowerCase().indexOf(lq) >= 0;
    }).slice(0, 6);
    BOOKS.forEach(function (b) {
      var d = dataOf(b.id); if (!d) return;
      d.chapters.forEach(function (c) {
        var hay = [c.title, c.commentary].concat(c.questions).join(' ');
        var exHay = c.expressions.map(function (e) { return e.phrase + ' ' + e.meaning + ' ' + e.nuance; }).join(' ');
        if ((hay + ' ' + exHay).toLowerCase().indexOf(lq) >= 0) res.push({ b: b, c: c });
      });
    });
    var html = '<div class="sr-hint">' + (res.length || bookHits.length ? (res.length + '개 장' + (bookHits.length ? ' · ' + bookHits.length + '개 권' : '') + '에서 찾았습니다') : '결과가 없습니다') + ' · &ldquo;' + esc(q) + '&rdquo;</div>';
    if (!res.length && !bookHits.length) {
      html += '<div class="empty"><b>다른 말로 찾아보세요</b><p>예: &lsquo;언약&rsquo;, &lsquo;image&rsquo;, &lsquo;씨름&rsquo;, &lsquo;요셉&rsquo;</p></div>';
    }
    if (bookHits.length) {
      html += '<div class="sr-group">권</div>';
      bookHits.forEach(function (b) {
        html += '<button class="sr" data-jump="#/book/' + b.id + '">' +
          '<div class="sr-h"><b>' + esc(b.ko) + '</b><span>' + esc(b.en) + ' · ' + b.chapters + '장</span></div>' +
          '<p>' + (b.ready ? '해설 열림' : '준비 중 · 다음 단계에서 추가됩니다') + '</p></button>';
      });
    }
    if (res.length) html += '<div class="sr-group">장</div>';
    res.slice(0, 40).forEach(function (r) {
      var snippet = pickSnippet(r.c, q);
      html += '<button class="sr" data-jump="#/read/' + r.b.id + '/' + r.c.ch + '">' +
        '<div class="sr-h"><b>' + esc(r.b.ko) + ' ' + r.c.ch + '장</b><span>' + esc(r.c.title) + '</span></div>' +
        '<p>' + snippet + '</p></button>';
    });
    body.innerHTML = html;
  }
  function pickSnippet(c, q) {
    var lq = q.toLowerCase();
    var cands = [c.commentary].concat(c.questions);
    c.expressions.forEach(function (e) { cands.push(e.phrase, e.meaning, e.nuance); });
    cands.push(c.title);
    var hit = null, hitAt = -1, plain = [];
    for (var i = 0; i < cands.length; i++) {
      var text = String(cands[i]).replace(/<[^>]+>/g, '');
      plain.push(text);
      if (hitAt < 0 && text.toLowerCase().indexOf(lq) >= 0) { hit = text; hitAt = i; }
    }
    if (hitAt < 0) return esc(plain[0].slice(0, 110)) + (plain[0].length > 110 ? '…' : '');
    if (hitAt === cands.length - 1) return esc(plain[0].slice(0, 110)) + (plain[0].length > 110 ? '…' : '');
    var idx = hit.toLowerCase().indexOf(lq);
    if (idx < 0) return esc(hit.slice(0, 110)) + (hit.length > 110 ? '…' : '');
    var start = Math.max(0, idx - 34), end = Math.min(hit.length, idx + lq.length + 70);
    var out = (start > 0 ? '…' : '') + hit.slice(start, end) + (end < hit.length ? '…' : '');
    return highlight(out, q);
  }
  function highlight(text, q) {
    var e = esc(text);
    var eq = esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try { return e.replace(new RegExp('(' + eq + ')', 'ig'), '<em>$1</em>'); } catch (err) { return e; }
  }

  /* ---------------- events ---------------- */
  function bind() {
    $('#themeBtn').addEventListener('click', toggleDark);
    $('#skinBtn').addEventListener('click', function (ev) { ev.stopPropagation(); toggleSkin(); });
    $$('.skin-opt').forEach(function (b) { b.addEventListener('click', function () { setSkin(b.dataset.skin); }); });
    document.addEventListener('click', function (ev) {
      var m = $('#skinMenu');
      if (!m || m.hidden) return;
      if (!m.contains(ev.target) && ev.target !== $('#skinBtn')) closeSkin();
    });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { closeSkin(); if (!$('#searchLayer').hidden) closeSearch(); } });

    $('#searchBtn').addEventListener('click', openSearch);
    $('#searchClose').addEventListener('click', closeSearch);
    $('#searchInput').addEventListener('input', function () {
      var v = this.value;
      $('#searchClear').hidden = !v;
      runSearch(v);
    });
    $('#searchClear').addEventListener('click', function () { $('#searchInput').value = ''; this.hidden = true; runSearch(''); $('#searchInput').focus(); });
    $('#searchBody').addEventListener('click', function (ev) {
      var t = ev.target.closest('[data-jump]');
      if (!t) return;
      closeSearch();
      location.hash = t.dataset.jump;
    });

    window.addEventListener('hashchange', render);

    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { clearTimeout(saveTimer); try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} } });
    window.addEventListener('pagehide', function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} });
  }

  /* ---------------- boot ---------------- */
  applyTheme();
  bind();
  if (!location.hash) location.replace('#/home');
  render();

  /* expose for quick debugging in console */
  window.NIVGUIDE_APP = { state: state, save: save };
})();
