# 성경 가이드 · 66권 1,189장 완결(구약 39권 929장 + 신약 27권 260장)

NIV 성경을 읽으며 보는 장별 해설 웹앱입니다. 기존 `deploy/bible-reading-2027/`(성경통독 · 연대기)과는 **별개의 독립 앱**이며, GitHub Pages에 그대로 올릴 수 있는 정적 사이트입니다.

- **66권 1,189장 구조** — 구약 39권 929장 · 신약 27권 260장
- **콘텐츠: 66권 1,189장 전체 완결** — 창세기부터 요한계시록까지 성경 전체. 구약 39권 929장에 신약 27권 260장(사복음서 89장 · 사도행전 28장 · 바울서신 13권 87장 · 히브리서 13장 · 공동서신 7권 21장 · 요한계시록 22장)을 더했습니다. 마지막 7권은 베드로전서 5 + 베드로후서 3 + 요한일서 5 + 요한이서 1 + 요한삼서 1 + 유다서 1 + 요한계시록 22 = 38장. 장마다 핵심 제목, NIV 핵심 영어 표현 2~3개(뜻 + 한국어 뉘앙스 풀이), 한국어 해설(220~350자), 구절이 붙은 묵상 질문 1~4개
- **부분 공개 지원** — 한 권의 일부 장만 열린 경우 장 그리드·진행률·이동이 열린 장까지만 동작하고, 나머지 장은 '준비 중'으로 표시됩니다(현재 66권이 모두 열려 '준비 중' 권은 0권)
- **읽기 체크 · 묵상 메모 · 이어보기** — `localStorage` 키 `bible-niv-guide:v1`
- **테마 5종**(네이비 · 크림 · 세이지 · 라벤더 · 미니멀 블랙) × 라이트/다크, 글자 크기 3단계
- **아이폰 홈 화면 추가** — `manifest.webmanifest`, `apple-touch-icon`

## 파일 구조

```
bible-niv-guide/
├── index.html                  앱 셸 (헤더 · 뷰 컨테이너 · 하단 탭 · 검색 레이어)
├── manifest.webmanifest        PWA 매니페스트
├── assets/
│   ├── styles.css              디자인 토큰(테마 5종 · 다크) + 전체 스타일
│   ├── app.js                  상태 · 라우터 · 화면 렌더링
│   ├── icon-180.png            apple-touch-icon
│   ├── icon-192.png
│   └── icon-512.png
├── data/
│   ├── books.js                66권 메타데이터(한글/영문/약어/장 수/testament/ready)
│   └── books/
│       ├── 01-genesis.js       창세기 50개 장 콘텐츠
│       ├── 02-exodus.js        출애굽기 40개 장 콘텐츠
│       ├── 03-leviticus.js     레위기 27개 장 콘텐츠
│       ├── 04-numbers.js       민수기 36개 장 콘텐츠
│       ├── 05-deuteronomy.js   신명기 34개 장 콘텐츠
│       ├── 06-joshua.js        여호수아 24개 장 콘텐츠
│       ├── 07-judges.js        사사기 21개 장 콘텐츠
│       ├── 08-ruth.js          룻기 4개 장 콘텐츠
│       ├── 09-1samuel.js       사무엘상 31개 장 콘텐츠
│       ├── 10-2samuel.js       사무엘하 24개 장 콘텐츠
│       ├── 11-1kings.js        열왕기상 22개 장 콘텐츠
│       ├── 12-2kings.js        열왕기하 25개 장 콘텐츠
│       ├── 13-1chronicles.js   역대상 29개 장 콘텐츠
│       ├── 14-2chronicles.js   역대하 36개 장 콘텐츠
│       ├── 15-ezra.js          에스라 10개 장 콘텐츠
│       ├── 16-nehemiah.js      느헤미야 13개 장 콘텐츠
│       ├── 17-esther.js        에스더 10개 장 콘텐츠
│       ├── 18-job.js           욥기 42개 장 콘텐츠
│       ├── 19-psalms.js        시편 150편 콘텐츠(완결)
│       ├── 20-proverbs.js      잠언 31장 콘텐츠
│       ├── 21-ecclesiastes.js  전도서 12장 콘텐츠
│       ├── 22-song-of-solomon.js  아가 8장 콘텐츠
│       ├── 23-isaiah.js          이사야 66장 콘텐츠
│       ├── 24-jeremiah.js        예레미야 52장 콘텐츠
│       ├── 25-lamentations.js    예레미야애가 5장 콘텐츠
│       ├── 26-ezekiel.js         에스겔 48장 콘텐츠
│       ├── 27-daniel.js          다니엘 12장 콘텐츠
│       ├── 28-hosea.js           호세아 14장 콘텐츠
│       ├── 29-joel.js            요엘 3장 콘텐츠
│       ├── 30-amos.js            아모스 9장 콘텐츠
│       ├── 31-obadiah.js         오바댜 1장 콘텐츠
│       ├── 32-jonah.js           요나 4장 콘텐츠
│       ├── 33-micah.js           미가 7장 콘텐츠
│       ├── 34-nahum.js           나훔 3장 콘텐츠
│       ├── 35-habakkuk.js        하박국 3장 콘텐츠
│       ├── 36-zephaniah.js       스바냐 3장 콘텐츠
│       ├── 37-haggai.js          학개 2장 콘텐츠
│       ├── 38-zechariah.js       스가랴 14장 콘텐츠
│       ├── 39-malachi.js         말라기 4장 콘텐츠
│       ├── 40-matthew.js         마태복음 28장 콘텐츠
│       ├── 41-mark.js            마가복음 16장 콘텐츠
│       ├── 42-luke.js            누가복음 24장 콘텐츠
│       ├── 43-john.js            요한복음 21장 콘텐츠
│       ├── 44-acts.js            사도행전 28장 콘텐츠
│       ├── 45-romans.js          로마서 16장 콘텐츠
│       ├── 46-1corinthians.js    고린도전서 16장 콘텐츠
│       ├── 47-2corinthians.js    고린도후서 13장 콘텐츠
│       ├── 48-galatians.js       갈라디아서 6장 콘텐츠
│       ├── 49-ephesians.js       에베소서 6장 콘텐츠
│       ├── 50-philippians.js     빌립보서 4장 콘텐츠
│       ├── 51-colossians.js      골로새서 4장 콘텐츠
│       ├── 52-1thessalonians.js  데살로니가전서 5장 콘텐츠
│       ├── 53-2thessalonians.js  데살로니가후서 3장 콘텐츠
│       ├── 54-1timothy.js        디모데전서 6장 콘텐츠
│       ├── 55-2timothy.js        디모데후서 4장 콘텐츠
│       ├── 56-titus.js           디도서 3장 콘텐츠
│       ├── 57-philemon.js        빌레몬서 1장 콘텐츠
│       ├── 58-hebrews.js         히브리서 13장 콘텐츠
│       └── 59-james.js           야고보서 5장 콘텐츠
│       ├── 60-1peter.js          베드로전서 5장 콘텐츠
│       ├── 61-2peter.js          베드로후서 3장 콘텐츠
│       ├── 62-1john.js           요한일서 5장 콘텐츠
│       ├── 63-2john.js           요한이서 1장 콘텐츠
│       ├── 64-3john.js           요한삼서 1장 콘텐츠
│       ├── 65-jude.js            유다서 1장 콘텐츠
│       └── 66-revelation.js      요한계시록 22장 콘텐츠
└── preview/                    390×844 모바일 뷰포트 검증 스크린샷
```

데이터는 전역 레지스트리로 등록됩니다.

```js
window.NIVGUIDE.books                 // 66권 메타 배열
window.NIVGUIDE.chapters.gen          // { intro, chapters: [ {ch, title, expressions, commentary, questions} ] }
window.NIVGUIDE.chapters.exod         // 출애굽기 40장
window.NIVGUIDE.chapters.lev          // 레위기 27장
window.NIVGUIDE.chapters.num          // 민수기 36장
window.NIVGUIDE.chapters.deut         // 신명기 34장
window.NIVGUIDE.chapters.josh         // 여호수아 24장
window.NIVGUIDE.chapters.judg         // 사사기 21장
window.NIVGUIDE.chapters.ruth         // 룻기 4장
window.NIVGUIDE.chapters['1sam']      // 사무엘상 31장
window.NIVGUIDE.chapters['2sam']      // 사무엘하 24장
window.NIVGUIDE.chapters['1kgs']      // 열왕기상 22장
window.NIVGUIDE.chapters['2kgs']      // 열왕기하 25장
window.NIVGUIDE.chapters['1chr']      // 역대상 29장
window.NIVGUIDE.chapters['2chr']      // 역대하 36장
window.NIVGUIDE.chapters.ezra         // 에스라 10장
window.NIVGUIDE.chapters.neh          // 느헤미야 13장
window.NIVGUIDE.chapters.esth         // 에스더 10장
window.NIVGUIDE.chapters.job          // 욥기 42장
window.NIVGUIDE.chapters.ps           // 시편 150편(완결)
window.NIVGUIDE.chapters.prov         // 잠언 31장
window.NIVGUIDE.chapters.eccl         // 전도서 12장
window.NIVGUIDE.chapters.song         // 아가 8장
window.NIVGUIDE.chapters.isa          // 이사야 66장
window.NIVGUIDE.chapters.jer          // 예레미야 52장
window.NIVGUIDE.chapters.lam          // 예레미야애가 5장
window.NIVGUIDE.chapters.ezek         // 에스겔 48장
window.NIVGUIDE.chapters.dan          // 다니엘 12장
window.NIVGUIDE.chapters.hos          // 호세아 14장
window.NIVGUIDE.chapters.joel         // 요엘 3장
window.NIVGUIDE.chapters.amos         // 아모스 9장
window.NIVGUIDE.chapters.obad         // 오바댜 1장
window.NIVGUIDE.chapters.jonah        // 요나 4장
window.NIVGUIDE.chapters.mic          // 미가 7장
window.NIVGUIDE.chapters.nah          // 나훔 3장
window.NIVGUIDE.chapters.hab          // 하박국 3장
window.NIVGUIDE.chapters.zeph         // 스바냐 3장
window.NIVGUIDE.chapters.hag          // 학개 2장
window.NIVGUIDE.chapters.zech         // 스가랴 14장
window.NIVGUIDE.chapters.mal          // 말라기 4장
window.NIVGUIDE.chapters.matt         // 마태복음 28장
window.NIVGUIDE.chapters.mark         // 마가복음 16장
window.NIVGUIDE.chapters.luke         // 누가복음 24장
window.NIVGUIDE.chapters.john         // 요한복음 21장
window.NIVGUIDE.chapters.acts         // 사도행전 28장
window.NIVGUIDE.chapters.rom          // 로마서 16장
window.NIVGUIDE.chapters['1cor']      // 고린도전서 16장
window.NIVGUIDE.chapters['2cor']      // 고린도후서 13장
window.NIVGUIDE.chapters.gal          // 갈라디아서 6장
window.NIVGUIDE.chapters.eph          // 에베소서 6장
window.NIVGUIDE.chapters.phil         // 빌립보서 4장
window.NIVGUIDE.chapters.col          // 골로새서 4장
window.NIVGUIDE.chapters['1thess']    // 데살로니가전서 5장
window.NIVGUIDE.chapters['2thess']    // 데살로니가후서 3장
window.NIVGUIDE.chapters['1tim']      // 디모데전서 6장
window.NIVGUIDE.chapters['2tim']      // 디모데후서 4장
window.NIVGUIDE.chapters.titus        // 디도서 3장
window.NIVGUIDE.chapters.phlm         // 빌레몬서 1장
window.NIVGUIDE.chapters.heb          // 히브리서 13장
window.NIVGUIDE.chapters.jas          // 야고보서 5장
window.NIVGUIDE.chapters['1pet']      // 베드로전서 5장
window.NIVGUIDE.chapters['2pet']      // 베드로후서 3장
window.NIVGUIDE.chapters['1john']     // 요한일서 5장
window.NIVGUIDE.chapters['2john']     // 요한이서 1장
window.NIVGUIDE.chapters['3john']     // 요한삼서 1장
window.NIVGUIDE.chapters.jude         // 유다서 1장
window.NIVGUIDE.chapters.rev          // 요한계시록 22장
```

## 화면

| 화면 | 경로 | 내용 |
|---|---|---|
| 홈 | `#/home` | 이어서 읽기(마지막 읽은 장), 진행률, 오늘의 한 장, 최근 묵상 |
| 성경 66권 | `#/books` | 구약/신약 탭, 권 이름 검색, `5/50` · `준비 중` 구분 |
| 장 목록 | `#/book/gen` | 창세기 소개 + 50장 그리드(읽음 표시). 부분 공개 권은 열린 장만 + '준비 중' 안내(현재 0권) |
| 해설 | `#/read/gen/3` | 핵심 표현 · 해설 · 묵상 질문(구절 표시) · 메모 · 읽기 체크 · 이전/다음 |
| 내 묵상 | `#/notes` | 메모 모아 보기 |
| 검색 | 헤더 돋보기 | 장 제목 · 영어 표현 · 해설 본문 검색 |

## 묵상 질문 문체 규칙 (2026-12-01 확정)

지유 님 지시로 66권 1,189장 3,694문항 전체를 같은 문체로 통일했습니다.

- 각 질문은 `(창 1:3)`처럼 **구절 표시로 시작**하고, 화면에서는 번호(1·2·3…)와 구절 칩으로 보여 줍니다.
- **`~인가?` / `~는가?` / `~않는가?` / `~있는가?`** 처럼 스스로에게 묻는 평서 의문형으로 끝냅니다.
- 존댓말·지시형·서술형은 쓰지 않습니다: `~인가요?` `~나요?` `~까요?` `~해 보세요` `~입니다` 금지.
- **한 문장으로 씁니다(단일 문장).** 구절 표시 뒤 본문에는 문장을 나누는 마침표(`.`)·느낌표(`!`)·물음표(`?`)가 마지막 `?` 하나만 있어야 합니다. 배경 설명 문장을 따로 세우지 말고, 그 사건·진리를 질문의 절이나 수식어(`~하셨듯` / `~처럼` / `~앞에서`) 안에 녹여 한 문장만 읽어도 그 구절의 묵상 포인트가 전달되게 다듬습니다. 예: `(창 1:3) 하나님이 말씀하시니 빛이 있었다. 내 삶의 어두운 자리에 오늘 어떤 말씀이 필요한가?` → `(창 1:3) 빛을 명하신 하나님의 말씀이 오늘 내 삶의 어두운 자리에도 비추기를 구하고 있는가?`
- 앞 문장을 기계적으로 잘라내면 `그 형상` `그 사람`처럼 가리키던 말이 끊깁니다. 잘라내지 말고 문맥을 질문 안으로 옮겨 다시 씁니다.
- `dev/check_data.py` 가 구절 형식과 함께 이 문체(끝이 `~가?`, 금지 어미 없음, 단일 문장)를 전수 검사합니다.

## 새 권을 추가하는 방법

1. `data/books/04-numbers.js` 처럼 파일을 만들고 `window.NIVGUIDE.chapters.num = { intro, chapters: [...] }` 를 등록합니다.
   - 각 장 형식은 `data/books/01-genesis.js` 의 한 항목과 같습니다.
   - `expressions` 는 2~3개, 각 항목은 `phrase` / `meaning` / `nuance`.
   - `questions` 는 장의 분량과 중요도에 따라 1~4개. 각 질문은 `(민 6:24-26)`처럼 구절 표시로 시작하고, **스스로에게 묻는 평서 의문형 한 문장**(배경 설명 문장 분리 금지)으로 씁니다(아래 문체 규칙).
2. `index.html` 하단의 데이터 스크립트 목록에 한 줄을 추가합니다.
   ```html
   <script src="data/books/04-numbers.js"></script>
   ```
3. `data/books.js` 에서 해당 권의 `ready: true` 로 바꾸고 `file` 경로를 적습니다.

앱은 `ready` 와 데이터 존재 여부를 함께 보고, 없으면 자동으로 **준비 중**으로 표시합니다.

## 저작권

- NIV 본문은 **수록하지 않습니다**. 각 장의 핵심 표현만 짧게 인용하고 한국어로 뉘앙스를 풀이합니다.
- NIV는 Zondervan의 저작권이 있는 번역입니다. 본문은 독자가 자신의 NIV 성경이나 성경 앱으로 읽습니다. 해설 화면 하단에 BibleGateway NIV 본문 링크를 두었습니다.
- 해설·묵상 질문은 이 앱을 위해 새로 작성한 한국어 글입니다.

## 개인정보

공개 배포를 전제로 실명·연락처·이메일·주소 등 개인정보를 넣지 않았습니다. 읽기 기록과 메모는 서버로 전송되지 않고 각 기기의 브라우저 저장소에만 남습니다.

## 로컬에서 보기

```bash
cd deploy/bible-niv-guide
python3 -m http.server 8000
# http://localhost:8000
```

`file://` 로 열면 데이터 스크립트는 읽히지만, 홈 화면 추가·매니페스트 동작은 HTTP에서 확인하는 것이 정확합니다.

## 검증 도구

`dev/` 에 390×844 모바일 뷰포트 자동 검증 스크립트가 있습니다(Chromium/Playwright).

```bash
cd /workspace
python3 deploy/bible-niv-guide/dev/verify_mobile.py   # 모바일 전수 검사, 스크린샷은 /tmp/niv-verify
python3 deploy/bible-niv-guide/dev/check_data.py      # 데이터만 빠르게 전수 점검
python3 deploy/bible-niv-guide/dev/screenshots.py      # preview/*.png 재생성
python3 deploy/bible-niv-guide/dev/screenshots_nt.py   # 마태·마가 preview 재생성
python3 deploy/bible-niv-guide/dev/screenshots_gospels.py # 누가·요한 preview 재생성
python3 deploy/bible-niv-guide/dev/screenshots_acts.py  # 사도행전 preview 재생성
python3 deploy/bible-niv-guide/dev/live_check_nt.py    # 라이브 사이트에서 마태·마가 확인
```

검사 항목: 66권 · 1,189장 합계, 66권 1,189장 데이터 완결성(2~3개 표현·해설 길이 220~350자·질문 1~4개·모든 질문의 `(책 장:절)` 구절 표시), 66권/장 목록, '준비 중' 권 0권, 검색, 읽기 체크·메모 저장 및 새로고침 후 유지, 테마·다크·글자 크기, 시편 150편·잠언 31장·전도서 12장·아가 8장·이사야 66장·예레미야 52장·예레미야애가 5장·에스겔 48장·다니엘 12장, 소선지서 12권 67장(호세아~말라기) 완결, 사복음서(마태복음 28장·마가복음 16장·누가복음 24장·요한복음 21장)와 사도행전 28장, 로마서 16장·고린도전서 16장·고린도후서 13장, 갈라디아서 6장·에베소서 6장·빌립보서 4장·골로새서 4장·데살로니가전서 5장·데살로니가후서 3장, 디모데전서 6장·디모데후서 4장·디도서 3장·빌레몬서 1장·히브리서 13장·야고보서 5장, 베드로전서 5장·베드로후서 3장·요한일서 5장·요한이서 1장·요한삼서 1장·유다서 1장·요한계시록 22장 — 칸 수·설명 노트 없음·마지막 장 다음은 해당 권 목록·질문 구절 표시·해설 굵은 글씨 렌더·가로 스크롤 없음, 부제 1줄, 콘솔 오류 없음.

## 미리보기 스크린샷

| 파일 | 화면 |
|---|---|
| `preview/01-main.png` | 홈(이어서 읽기·진행률·오늘의 한 장) |
| `preview/02-genesis.png` | 창세기 50장 목록 |
| `preview/03-genesis-1.png` | 창세기 1장 해설 |
| `preview/04-books.png` | 성경 66권 목록 |
| `preview/05-genesis-1-questions.png` | 묵상 질문·메모·읽기 체크 |
| `preview/06-genesis-50.png` | 창세기 50장 |
| `preview/06b-exodus.png` | 출애굽기 40장 목록 |
| `preview/06c-exodus-3.png` | 출애굽기 3장(떨기나무) |
| `preview/06d-leviticus.png` | 레위기 27장 목록 |
| `preview/06e-leviticus-16.png` | 레위기 16장(대속죄일) |
| `preview/06f-numbers.png` | 민수기 36장 목록 |
| `preview/06g-numbers-6.png` | 민수기 6장(나실인과 축복) |
| `preview/06h-deuteronomy.png` | 신명기 34장 목록 |
| `preview/06i-deuteronomy-6.png` | 신명기 6장(쉐마) |
| `preview/06j-joshua.png` | 여호수아 24장 목록 |
| `preview/06k-joshua-6.png` | 여호수아 6장(여리고) |
| `preview/06l-judges.png` | 사사기 21장 목록 |
| `preview/06m-judges-16.png` | 사사기 16장(삼손과 들릴라) |
| `preview/06n-ruth.png` | 룻기 4장 목록 |
| `preview/06o-ruth-1.png` | 룻기 1장(룻의 고백) |
| `preview/06p-1samuel.png` | 사무엘상 31장 목록 |
| `preview/06q-1samuel-3.png` | 사무엘상 3장(말씀을 듣는 소년) |
| `preview/06r-1samuel-17.png` | 사무엘상 17장(다윗과 골리앗) |
| `preview/06s-2samuel.png` | 사무엘하 24장 목록 |
| `preview/06t-2samuel-7.png` | 사무엘하 7장(다윗 언약) |
| `preview/06u-2samuel-12.png` | 사무엘하 12장(나단의 비유) |
| `preview/06v-1kings.png` | 열왕기상 22장 목록 |
| `preview/06w-1kings-3.png` | 열왕기상 3장(일천 번제와 듣는 마음) |
| `preview/06x-1kings-18.png` | 열왕기상 18장(갈멜 산의 불) |
| `preview/06y-2kings.png` | 열왕기하 25장 목록 |
| `preview/06z-2kings-5.png` | 열왕기하 5장(나아만) |
| `preview/07a-2kings-25.png` | 열왕기하 25장(예루살렘 함락과 여호야긴) |
| `preview/07b-1chronicles.png` | 역대상 29장 목록 |
| `preview/07c-1chronicles-4.png` | 역대상 4장(야베스의 기도) |
| `preview/07d-1chronicles-17.png` | 역대상 17장(다윗 언약) |
| `preview/07e-1chronicles-29.png` | 역대상 29장(모든 것이 주께로부터) |
| `preview/07f-2chronicles.png` | 역대하 36장 목록 |
| `preview/07g-2chronicles-7.png` | 역대하 7장(봉헌과 7:14) |
| `preview/07h-2chronicles-20.png` | 역대하 20장(찬양이 앞장선 전쟁) |
| `preview/07i-2chronicles-36.png` | 역대하 36장(칠십 년과 고레스) |
| `preview/16-ezra.png` | 에스라 10장 목록 |
| `preview/16b-ezra-7.png` | 에스라 7장(율법을 연구하고 준행하며) |
| `preview/16c-nehemiah.png` | 느헤미야 13장 목록 |
| `preview/16d-nehemiah-8.png` | 느헤미야 8장(수문 앞 광장의 율법 낭독) |
| `preview/16e-esther.png` | 에스더 10장 목록 |
| `preview/16f-esther-4.png` | 에스더 4장(이 때를 위함이 아니냐) |
| `preview/18-job.png` | 욥기 42장 목록 |
| `preview/18b-job-19.png` | 욥기 19장(나의 구속자가 살아 계시니) |
| `preview/18c-job-42.png` | 욥기 42장(이제는 내 눈으로 주를 뵈옵나이다) |
| `preview/20a-proverbs.png` | 잠언 31장 목록 |
| `preview/20b-proverbs-1.png` | 잠언 1장(경외가 지식의 근본) |
| `preview/20c-proverbs-31.png` | 잠언 31장(현숙한 여인) |
| `preview/21a-ecclesiastes.png` | 전도서 12장 목록 |
| `preview/21b-ecclesiastes-3.png` | 전도서 3장(범사에 기한이 있다) |
| `preview/21c-ecclesiastes-12.png` | 전도서 12장(창조자를 기억하라) |
| `preview/22a-song.png` | 아가 8장 목록 |
| `preview/22b-song-1.png` | 아가 1장(입맞춤을 구하는 노래) |
| `preview/22c-song-8.png` | 아가 8장(사랑은 죽음같이 강하다) |
| `preview/23a-isaiah.png` | 이사야 66장 목록 |
| `preview/23b-isaiah-1.png` | 이사야 1장(주홍 같은 죄) |
| `preview/23c-isaiah-6.png` | 이사야 6장(거룩 거룩 거룩) |
| `preview/23d-isaiah-40.png` | 이사야 40장(위로하라, 독수리 날개) |
| `preview/23e-isaiah-53.png` | 이사야 53장(고난받는 종) |
| `preview/23f-isaiah-66.png` | 이사야 66장(새 하늘과 새 땅) |
| `preview/24a-jeremiah.png` | 예레미야 52장 목록 |
| `preview/24b-jeremiah-1.png` | 예레미야 1장(태에서 나기 전에 너를 알았다) |
| `preview/24c-jeremiah-31.png` | 예레미야 31장(새 언약) |
| `preview/24d-jeremiah-52.png` | 예레미야 52장(성전이 불탄 뒤) |
| `preview/25a-lamentations.png` | 예레미야애가 5장 목록 |
| `preview/25b-lamentations-1.png` | 예레미야애가 1장(홀로 앉은 성읍) |
| `preview/25c-lamentations-3.png` | 예레미야애가 3장(아침마다 새롭도다) |
| `preview/26a-ezekiel.png` | 에스겔 48장 목록 |
| `preview/26b-ezekiel-1.png` | 에스겔 1장(보좌 환상) |
| `preview/26c-ezekiel-37.png` | 에스겔 37장(마른 뼈) |
| `preview/26d-ezekiel-48.png` | 에스겔 48장(여호와 삼마) |
| `preview/27a-daniel.png` | 다니엘 12장 목록 |
| `preview/27b-daniel-1.png` | 다니엘 1장(열흘의 시험) |
| `preview/27c-daniel-3.png` | 다니엘 3장(풀무불) |
| `preview/27d-daniel-12.png` | 다니엘 12장(끝까지 가서 안식하라) |
| `preview/28a-hosea.png` | 호세아 14장 목록 |
| `preview/28b-hosea-6.png` | 호세아 6장(아침 안개 같은 사랑) |
| `preview/28c-hosea-14.png` | 호세아 14장(이슬 같은 회복) |
| `preview/29a-joel.png` | 요엘 3장 목록 |
| `preview/29b-joel-2.png` | 요엘 2장(마음을 찢으라, 성령을 부으리라) |
| `preview/30a-amos.png` | 아모스 9장 목록 |
| `preview/30b-amos-5.png` | 아모스 5장(정의를 물 같이 흐르게 하라) |
| `preview/31a-obadiah.png` | 오바댜 1장(에돔의 교만과 시온의 구원) |
| `preview/32a-jonah.png` | 요나 4장 목록 |
| `preview/32b-jonah-2.png` | 요나 2장(물고기 뱃속의 기도) |
| `preview/33a-micah.png` | 미가 7장 목록 |
| `preview/33b-micah-5.png` | 미가 5장(베들레헴에서 나올 한 통치자) |
| `preview/34a-nahum.png` | 나훔 3장 목록 |
| `preview/35a-habakkuk.png` | 하박국 3장 목록 |
| `preview/35b-habakkuk-2.png` | 하박국 2장(의인은 믿음으로 살리라) |
| `preview/36a-zephaniah.png` | 스바냐 3장 목록 |
| `preview/37a-haggai.png` | 학개 2장 목록 |
| `preview/38a-zechariah.png` | 스가랴 14장 목록 |
| `preview/38b-zechariah-9.png` | 스가랴 9장(나귀 타고 오시는 겸손한 왕) |
| `preview/38c-zechariah-14.png` | 스가랴 14장(여호와가 온 땅의 왕이 되시는 날) |
| `preview/39a-malachi.png` | 말라기 4장 목록 |
| `preview/39b-malachi-4.png` | 말라기 4장(의로운 해가 떠오르리라) |
| `preview/40a-matthew.png` | 마태복음 28장 목록 |
| `preview/40b-matthew-5.png` | 마태복음 5장(산상수훈·팔복) |
| `preview/40c-matthew-28.png` | 마태복음 28장(모든 민족을 제자로) |
| `preview/41a-mark.png` | 마가복음 16장 목록 |
| `preview/41b-mark-10.png` | 마가복음 10장(섬기러 오신 인자) |
| `preview/41c-mark-16.png` | 마가복음 16장(살아나셨다) |
| `preview/42a-luke.png` | 누가복음 24장 목록 |
| `preview/42b-luke-2.png` | 누가복음 2장(구유에 누인 구원자) |
| `preview/42c-luke-15.png` | 누가복음 15장(잃은 것을 찾는 목자) |
| `preview/42d-luke-24.png` | 누가복음 24장(엠마오로 가는 길) |
| `preview/43a-john.png` | 요한복음 21장 목록 |
| `preview/43b-john-1.png` | 요한복음 1장(말씀이 육신이 되다) |
| `preview/43c-john-11.png` | 요한복음 11장(나는 부활이요 생명) |
| `preview/43d-john-20.png` | 요한복음 20장(빈 무덤과 도마의 고백) |
| `preview/43e-books-four-gospels.png` | 신약 탭 사복음서 열림 |
| `preview/44a-acts.png` | 사도행전 28장 목록 |
| `preview/44b-acts-2.png` | 사도행전 2장(오순절, 성령이 임하다) |
| `preview/44c-acts-9.png` | 사도행전 9장(사울의 회심) |
| `preview/44d-acts-20.png` | 사도행전 20장(밀레도의 고별 설교) |
| `preview/44e-acts-28.png` | 사도행전 28장(말타의 불, 그리고 로마) |
| `preview/44f-books-acts.png` | 신약 탭 사도행전 열림 |
| `preview/45a-romans.png` | 로마서 16장 목록 |
| `preview/45b-romans-3.png` | 로마서 3장(모든 사람이 죄 아래 있다) |
| `preview/45c-romans-8.png` | 로마서 8장(결코 정죄함이 없다) |
| `preview/45d-romans-12.png` | 로마서 12장(산 제물) |
| `preview/46a-1corinthians.png` | 고린도전서 16장 목록 |
| `preview/46b-1corinthians-13.png` | 고린도전서 13장(사랑의 장) |
| `preview/46c-1corinthians-15.png` | 고린도전서 15장(부활) |
| `preview/47a-2corinthians.png` | 고린도후서 13장 목록 |
| `preview/47b-2corinthians-4.png` | 고린도후서 4장(질그릇에 담긴 보배) |
| `preview/47c-2corinthians-12.png` | 고린도후서 12장(약함 속의 은혜) |
| `preview/47d-2corinthians-13.png` | 고린도후서 13장(마지막 축복) |
| `preview/47e-books-new-testament.png` | 신약 탭 로마서·고린도전후서 열림 |
| `preview/48a-galatians.png` | 갈라디아서 6장 목록 |
| `preview/48b-galatians-2.png` | 갈라디아서 2장(그리스도와 함께 못 박혔으니) |
| `preview/48c-galatians-5.png` | 갈라디아서 5장(성령의 열매) |
| `preview/49a-ephesians.png` | 에베소서 6장 목록 |
| `preview/49b-ephesians-2.png` | 에베소서 2장(은혜로 말미암아) |
| `preview/49c-ephesians-6.png` | 에베소서 6장(전신갑주) |
| `preview/50a-philippians.png` | 빌립보서 4장 목록 |
| `preview/50b-philippians-2.png` | 빌립보서 2장(그리스도의 마음) |
| `preview/50c-philippians-4.png` | 빌립보서 4장(넘치는 평강) |
| `preview/51a-colossians.png` | 골로새서 4장 목록 |
| `preview/51b-colossians-1.png` | 골로새서 1장(만물 위에 계신 그리스도) |
| `preview/52a-1thessalonians.png` | 데살로니가전서 5장 목록 |
| `preview/52b-1thessalonians-4.png` | 데살로니가전서 4장(재림의 소망) |
| `preview/53a-2thessalonians.png` | 데살로니가후서 3장 목록 |
| `preview/53b-2thessalonians-3.png` | 데살로니가후서 3장(선을 행하다 낙심하지 말라) |
| `preview/53c-books-paul-letters.png` | 신약 탭 바울서신 10권 열림 |
| `preview/54a-1timothy.png` | 디모데전서 6장 목록 |
| `preview/54b-1timothy-4.png` | 디모데전서 4장(경건에 이르도록 연단하라) |
| `preview/55a-2timothy.png` | 디모데후서 4장 목록 |
| `preview/55b-2timothy-4.png` | 디모데후서 4장(선한 싸움을 마치며) |
| `preview/56a-titus.png` | 디도서 3장 목록 |
| `preview/56b-titus-2.png` | 디도서 2장(구원의 은혜가 가르치는 삶) |
| `preview/57a-philemon.png` | 빌레몬서 1장 목록 |
| `preview/57b-philemon-1.png` | 빌레몬서 1장(종이 아니라 형제로) |
| `preview/58a-hebrews.png` | 히브리서 13장 목록 |
| `preview/58b-hebrews-11.png` | 히브리서 11장(믿음의 장정들) |
| `preview/59a-james.png` | 야고보서 5장 목록 |
| `preview/59b-james-1.png` | 야고보서 1장(시험 중의 기쁨과 말씀의 실천) |
| `preview/59c-books-pastoral-letters.png` | 신약 탭 디모데전서~야고보서 열림 |
| `preview/60a-1peter.png` | 베드로전서 5장 목록 |
| `preview/60b-1peter-1.png` | 베드로전서 1장(산 소망과 연단되는 믿음) |
| `preview/61a-2peter.png` | 베드로후서 3장 목록 |
| `preview/62b-1john-4.png` | 요한일서 4장(영을 분별하고 사랑하라) |
| `preview/63a-2john.png` | 요한이서 1장(진리 안의 사랑과 문 앞의 경계) |
| `preview/64a-3john.png` | 요한삼서 1장(진리 안의 동역자) |
| `preview/65a-jude.png` | 유다서 1장(값진 믿음을 위하여) |
| `preview/66a-revelation.png` | 요한계시록 22장 목록 |
| `preview/66b-revelation-21.png` | 요한계시록 21장(새 하늘과 새 땅) |
| `preview/66c-revelation-22.png` | 요한계시록 22장(오라, 주 예수여 · 성경 마지막 장) |
| `preview/66d-books-complete.png` | 성경 66권 전권 열림(준비 중 0권) |
| `preview/07-theme-menu.png` | 테마 고르기 |
| `preview/08-theme-cream.png` | 크림 테마 |
| `preview/09-dark.png` | 다크 모드 |
| `preview/10-dark-reader.png` | 다크 모드 해설 |
| `preview/11-search.png` | 검색 |
| `preview/12-notes.png` | 내 묵상 |
| `preview/13-full-chapter1.png` | 1장 전체(스크롤 전체) |

## iPhone 홈 화면 추가

Safari에서 페이지를 연 뒤 **공유 → 홈 화면에 추가**. 독립 실행 모드로 열리고, 상단 상태바와 하단 홈 인디케이터를 피한 안전 영역 레이아웃이 적용됩니다.
