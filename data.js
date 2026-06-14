/* ============================================================
   《동수의 숲》 — TCC가 걸려있는 MacOS 섬
   강의 콘텐츠 데이터
   ------------------------------------------------------------
   block 종류:
     narration  : 지문/설명 (회색 둥근 박스)
     dialogue   : 캐릭터 대사 (말풍선 + 초상)
     system     : 시스템 메시지 / 알림 (모노 톤)
     lock       : 🔒 잠금 시스템 메시지
     permission : 권한 요청 체크리스트
     terms      : 약관 체크리스트
     note       : 스터디노트 (덩굴 종이)
     search     : 검색 결과 리스트
     ledger     : 장부
   ============================================================ */

/* 캐릭터 메타:
   name   : 이름표에 표시될 이름
   color  : 이름표 알약 색 (동물의 숲 스타일)
   stand  : 배경 위에 세울 누끼 PNG (없으면 emo 이모지로 대체)
   emo    : 폴백 이모지
   side   : 화면에서 캐릭터가 서는 위치 ('left' | 'right' | 'center')
*/
const CAST = {
  dongsu:   { name: "동수",   color: "#5b8c3e", stand: "assets/goldds.png",   emo:"🦛", side:"right" },
  isabelle: { name: "여울",   color: "#e8a72c", stand: "assets/isabelle.png", emo:"🐶", side:"center" },
  tomnook:  { name: "너굴",   color: "#7a9a5b", stand: "assets/tomnook.png",                        emo:"🦝", side:"center" },
  blathers: { name: "부엉",   color: "#9c7b54", stand: "assets/blathers.png",                        emo:"🦉", side:"left" },
  dozaemon: { name: "도루묵", color: "#c2703a", stand: "assets/shop_keeper.png",                        emo:"🐹", side:"center" },
  spica:    { name: "스피카", color: "#d96ba8", stand: "assets/spica.png",     emo:"🦔", side:"left" },
  miae:     { name: "미애",   color: "#dd7aa6", stand: "assets/miae.png",                        emo:"🐱", side:"left" },
  johnny:   { name: "죠니",   color: "#4d92c4", stand: "assets/johnny.png",                        emo:"🐦", side:"left" },
  mom:      { name: "엄마",   color: "#d98a98", stand: null,                        emo:"💌", side:"center" },
  dongsu_n: { name: "나레이션", color: "#6b7785", stand: null,                      emo:"🍃", side:"center" },
  system:   { name: "섬 시스템", color: "#6b7785", stand: null,                     emo:"⚙️", side:"center" },
};

const SLIDES = [

/* ========================= 표지 ========================= */
{
  type: "cover",
  id: "cover",
  chapter: "프롤로그",
},

/* ===================== 강의 시놉시스 ===================== */
{
  type: "content",
  id: "synopsis",
  chapter: "프롤로그",
  title: "이 섬에 들어가기 전에",
  blocks: [
    { kind: "narration", text: "겉으로는 평화로운 동물의 숲 힐링 라이프. 하지만 동수가 섬에서 살아가며 발견하는 ‘이상한 지름길’들은 사실 모두 실제 macOS 취약점과 권한 모델을 설명하기 위한 은유입니다." },
    { kind: "thesis", text: "“우회 자체가 아니라, 왜 시스템이 그 선택을 허용했는가”" },
    { kind: "narration", text: "각 사건은 TCC(Transparency, Consent, and Control)라는 보안 메커니즘을 한 겹씩 벗겨냅니다. 끝까지 따라오면, 모든 행동의 장부에 왜 ‘동수가 했다’라고 적히는지 알게 될 거예요." },
  ],
},

/* ===================== 프롤로그: 엄마 편지 ===================== */
{
  type: "letter",
  id: "prologue-letter",
  chapter: "프롤로그",
  title: "엄마의 편지",
  from: "엄마가",
  lines: [
    "동수야.",
    "성수는 또 삐쳐서 말을 안 한다.",
    "너도 그럴까 걱정이구나.",
    "도시 생활은 잠깐 쉬고,",
    "섬에 가서 조용히 살아보렴.",
    "밭도 가꾸고, 옷도 사 입고,",
    "박물관에도 들르고.",
  ],
  ps: "“단, 섬의 규칙은 꼭 지켜.”",
},

/* ===================== 프롤로그: 너굴 등장 ===================== */
{
  type: "scene",
  id: "prologue-nook",
  chapter: "프롤로그",
  title: "섬에 도착하다",
  bg: "shop",
  bgm: "animal_crossing",
  blocks: [
    { kind: "dialogue", who: "tomnook", text: "환영한다구리~ 이 섬은 매우 아름다운 섬이라구리~ 특이점도 하나 있다구리~" },
    { kind: "dialogue", who: "tomnook", text: "카메라, 마이크, 사파리 탐색 기록 같은 중요 데이터(출입 금지 구역)를 꽁꽁 숨겨두는 TCC라는 경비 시스템이다구리~ 이 섬에서는 모든 행동이 허가를 받아야 한다구리~" },
    { kind: "permission", title: "권한 요청", items: ["창고 보기", "주민과 대화", "도구 사용"] },
    { kind: "dialogue", who: "dongsu", text: "사나이는 튜토리얼 안 읽지. 배추나 심어서 내다 팔아야겠다." },
  ],
},

/* ========================= 1장 ========================= */
{
  type: "chapter-cover",
  id: "ch1-cover",
  chapter: "1장",
  emoji: "🌱",
  title: "배추밭 사건",
  subtitle: "Finder · 파일 접근",
  bg: "farm",
},
{
  type: "scene",
  id: "ch1-1",
  chapter: "1장",
  title: "창고 앞에서",
  bg: "farm",
  blocks: [
    { kind: "narration", text: "동수는 밭을 받았다. 목표는 배추 심기와 당근 심기. 하지만 씨앗이 든 저장창고를 열려면 허가가 필요하다." },
    { kind: "dialogue", who: "tomnook", text: "창고는 개인 공간이라구리." },
    { kind: "dialogue", who: "dongsu", text: "하… 배추 씨앗을 받으려면 어쩔 수 없이 권한 신청을 해야 하나?" }
  ],
},
{
  type: "scene",
  id: "ch1-2",
  chapter: "1장",
  title: "여울이의 환영 선물",
  bg: "farm",
  blocks: [
    { kind: "dialogue", who: "isabelle", text: "앗, 안녕하세요! 혹시 이번에 저희 섬으로 새로 이사 오신 동수 님이 맞으실까요?"},
    { kind: "dialogue", who: "isabelle", text: "만나서 정말 반가워요! 아우, 제가 정신이 없어서 인사가 늦었네요."},
    { kind: "dialogue", who: "isabelle", text: "만나서 정말 반가워요! 동수 님의 새로운 출발을 축하하는 의미로, 작은 환영 선물을 준비했답니다! 잠시만 여기서 기다려 주시겠어요?"},
    ],
},
{
  type: "scene",
  id: "ch1-2-a",
  chapter: "1장",
  title: "여울이의 환영 선물",
  bg: "work",
  blocks: [
    { kind: "stage", text: "여울이가 돋보기안경을 쓰고 열심히 서류를 작성한다. 도장을 쾅 찍고는 이마의 땀을 닦으며…" },
    { kind: "dialogue", who: "isabelle", text: "휴우~! 드디어 창고 사용 권한 신청이 끝났네요! 짠! 이건 제가 정말 아끼는 ‘스탠리 핑크 네온 레인보우 텀블러’예요!" },
    { kind: "dialogue", who: "isabelle", text: "색상이 아주 화사하고 예쁘죠? 동수 님 방에 장식해 두면 방 안 분위기가 확 살 가구라, 커스텀 키트로 리폼해서 준비해 보았답니다. 마음에 드셨으면 좋겠네요~!"},
    { kind: "dialogue",  who: "isabelle", text: "앗! 어머나, 제 정신 좀 봐요!" },
    { kind: "dialogue",  who: "isabelle", text: "여기에 딱 어울리는 '쿠로미 커스텀 빨대'도 세트로 같이 챙겨드린다는 걸 깜빡할 뻔했지 뭐예요~ 아휴, 정말 큰일 날 뻔했네요! 히힛." },
    ],
},
{
  type: "scene",
  id: "ch1-2-b",
  chapter: "1장",
  title: "여울이의 환영 선물",
  bg: "work2",
  blocks: [
    { kind: "stage", text: "다시 자리에 앉아 수화기를 붙잡고 이상한 주문을 외운다." },
    { kind: "dialogue", who: "isabelle", text: " A-12 창고 관리자님? 아, 네! 여울이입니다! 다름이 아니라 이번에 새로 오신 입주민 동수 님께 환영 선물을 좀 나누어 드리려고 하는데요~ 네, 네! 맞아요! 창고 권한 승인 좀 부탁드릴게요~ 늘 감사해요~!" }
    ],
},
{
  type: "scene",
  id: "ch1-2-c",
  chapter: "1장",
  title: "여울이의 환영 선물",
  bg: "farm",
  blocks: [
    { kind: "dialogue",  who: "isabelle", text: "모쪼록 마음에 드셨으면 좋겠어요. 저희 섬에 머무시는 동안 이 텀블러랑 같이 시원하고 행복한 시간 보내시길 바랄게요!" },
    { kind: "dialogue",  who: "isabelle", text: "그럼, 저는 남은 업무를 보러 가볼게요. 섬 생활 중에 혹시라도 불편한 점이나 궁금한 게 생기시면 언제든지 안내소로 저를 찾아와 주세요!"},
    { kind: "dialogue", who: "dongsu", text: "고마워~ 정말 마음에 든다!" },
    { kind: "dialogue",  who: "isabelle", text: "오늘도 즐겁고 활기찬 하루 보내세요, 동수 님~!"},
    { kind: "dialogue", who: "dongsu", text: "뭐야, 보니까 꼭 권한 신청을 하지 않아도 특정 작업을 하면 직접 창고가 아니라 창고 관리자한테 부탁이 가능하네."},
    { kind: "dialogue", who: "dongsu", text: "내가 안 열고 관리자 너굴이 열면 되는 거 아니야?" },
  ],
},
{
  type: "scene",
  id: "ch1-note",
  chapter: "1장",
  title: "스터디 노트 · Finder 제어를 통한 파일 접근",
  bg: "farm",
  blocks: [
    { kind: "note", title: "🗂 Finder 제어를 통한 파일 접근", body: [
      { h: "내가 못 여는 문, 대신 열어주는 ‘관리자’" },
      { p: "macOS에서 어떤 앱이 사용자의 문서·다운로드 폴더 같은 보호된 위치에 직접 접근하려 하면, TCC가 ‘이 앱, 파일 접근 권한 받았어?’ 하고 막아섭니다. 동수(앱)에게 창고(폴더) 권한이 없는 상황과 똑같죠." },
      { h: "그런데 — Finder는 이미 권한을 갖고 있다" },
      { p: "macOS의 Finder는 시스템 파일 관리자라서 거의 모든 곳에 접근할 수 있는 강력한 권한을 가집니다. 권한 없는 앱이 직접 파일을 읽는 대신, AppleScript 등으로 Finder에게 ‘저 파일 좀 복사해 줘 / 옮겨 줘’라고 시키면, 실제 디스크를 만지는 주체는 Finder가 됩니다." },
      { p: "동수는 창고를 직접 열지 않았지만, 권한을 가진 여울이를 ‘경유’해 원하는 결과를 얻었습니다." },
      { star: "핵심: 직접 접근은 금지되어도, 권한을 가진 구성요소를 대리로 세우면 같은 데이터에 도달할 수 있다. ‘누가 만졌는가’가 아니라 ‘누가 시켰는가’를 봐야 하는 이유의 첫 단추." },
    ]},
    { kind: "result", bgOverride: "farm2", text: "동수는 씨앗을 획득했다." },
  ]
},

/* ========================= 2장 ========================= */
{
  type: "chapter-cover",
  id: "ch2-cover",
  chapter: "2장",
  emoji: "🔦",
  title: "손전등 탐험",
  subtitle: "Automation · AppleScript",
  bg: "night",
},
{
  type: "scene",
  id: "ch2-1",
  chapter: "2장",
  title: "밤이 되었다",
  bg: "night",
  blocks: [
    { kind: "dialogue", who: "dongsu", text: "손전등 사러 가야지." },
      ],
},
{
  type: "scene",
  id: "ch2-1-b",
  chapter: "2장",
  title: "밤이 되었다",
  bg: "shop1",
  blocks: [
    { kind: "stage", text: "상점 안의 공기가 갑자기 무거워지더니, 바닥에서 흙먼지가 풀풀 날린다. 땅속에서 삐죽 튀어나오는 익숙한 안전모…!" },
    { kind: "dialogue", who: "dozaemon", text: "어이!! 거기 새로 온 동수! 뭘 그렇게 어리버리하게 서 있는 거여?! 손전등은 창고 안쪽에 처박혀 있으니까 얼른 가져와서 불이나 켜 봐라, 잉?!" },
    { kind: "stage", text: "하지만 동수 님이 창고 문을 아무리 덜컹거려도, 시스템 메시지만 뜰 뿐 문은 열리지 않습니다.." },
    { kind: "lock", text: "해당 창고에 접근할 수 있는 권한이 없습니다." },
    { kind: "dialogue", who: "dozaemon", text: "아직도 권한 신청을 안 했단 말이야!!!!!??" },
    { kind: "dialogue", who: "dongsu", text: "아까 여울이가 잘 열던데 부탁해볼까 따흐흑." },
    { kind: "dialogue", who: "isabelle", text: "앗! 동수 님, 아직 관리자님의 최종 승인이 안 떨어져서 창고 문이 안 열리는 모양이에요…!"},
   { kind: "dialogue", who: "isabelle", text: "아휴, 어쩌죠? 음…… 그러면 제가 대신 켜드릴까요?" },
    { kind: "stage", text: "결국 동수는 손 하나 까딱하지 않고, 여울이가 호다닥 창고로 들어가 대신 불을 탁! 켜고 나온다." },
  ],
},
{
  type: "scene",
  id: "ch2-note1",
  chapter: "2장",
  title: "스터디 노트 · AppleScript와 Automation 권한",
  bg: "shop1",
  blocks: [
    { kind: "note", title: "💻 동숲으로 이해하는 AppleScript와 Automation 권한", body: [
      { h: "1. 동수(일반 앱)와 여울이(AppleScript / 시스템 기능)" },
      { p: "원래대로라면 동수(유저가 실행한 앱)가 직접 창고(맥의 특정 폴더나 시스템 설정)에 들어가 손전등을 켜야 합니다. 하지만 동수에겐 그럴 권한이 없죠." },
      { p: "이때 동수는 직접 움직이는 대신, 권한이 빵빵한 안내소 직원 ‘여울이’에게 “여울 씨, 대신 좀 해주세요!” 하고 요청서를 보냅니다. 이 요청서 역할을 하는 코드가 바로 AppleScript예요." },
      { h: "2. “대신 켜드릴까요?” (Automation 허용 팝업)" },
      { p: "맥을 쓰다 보면 “‘A 앱’에서 ‘B 앱’을 제어하려고 합니다. 허용하시겠습니까?”라는 팝업이 뜨죠. 이게 바로 여울이가 동수에게 “제가 대신 창고 권한을 써서 불을 켜드릴까요?” 하고 묻는 단계입니다. 맥이 보안을 위해 ‘정말 이 앱이 시스템 기능을 조종하게 둘 거냐?’라고 사용자에게 확인받는 것이죠." },
    ]},
  ],
},
{
  type: "scene",
  id: "ch2-2",
  chapter: "2장",
  title: "그래서, 누가 켰는가?",
  bg: "shop1",
  blocks: [
    { kind: "system", text: "🤔 허가받은 주민에게 시키면, 과연 누가 실제 행동한 걸까?" },
    { kind: "dialogue", who: "dozaemon", text: "야 이 녀석들아! 내 눈에는 여울이가 창고 들어가서 불 켜고 나온 걸로 보이는데, 왜 장부에는 ‘동수가 불을 켰음’이라고 적혀 있는 거여?! 대체 누가 행동한 거냐?!" },
    { kind: "note", title: "🔍 명령은 동수가, 손가락은 여울이가", body: [
      { p: "맥 시스템 구조로 보면 정답은 “명령은 동수(앱)가 내렸고, 실제 물리적인 손가락은 여울이(시스템)가 움직였다”입니다." },
      { h: "실행의 주체 (Requestor): 동수" },
      { p: "이 일을 시작하라고 시킨 대장(프로세스)은 동수입니다. 동수가 여울이에게 ‘손전등 좀 켜줘’라는 AppleScript 명령을 전달했기 때문이죠." },
      { h: "대리 수행자 (Executor): 여울이" },
      { p: "실제 자물쇠를 열고 불을 켠(시스템 자원에 접근한) 것은 여울이입니다. 맥은 여울이의 권한(System Level/Accessibility)을 빌려 작업을 처리합니다." },
      { star: "결론: TCC 관점에서는 ‘동수가 여울이를 조종(Automation)해서 창고에 접근했다’고 판단합니다. 그래서 처음에 반드시 사용자의 허락을 받아야만 이 ‘대리 행동’이 가능해지는 거예요!" },
    ]},
    { kind: "dialogue", who: "dongsu", text: "제기랄. TCC는 주체를 파악해서 권한 관리를 하는구나." },
  ],
},

/* ========================= 3장 ========================= */
{
  type: "chapter-cover",
  id: "ch3-cover",
  chapter: "3장",
  emoji: "🏛",
  title: "박물관 기증 사건",
  subtitle: "CVE-2020-27937 · powerdir",
  bg: "museum1",
},
{
  type: "scene",
  id: "ch3-1",
  chapter: "3장",
  title: "잠긴 정문, 열린 뒷문",
  bg: "museum1",
  blocks: [
    { kind: "narration", text: "밭을 매다가 한눈에 봐도 엄청나게 거대하고 번쩍이는 화석을 발견했다." },
    { kind: "dialogue", who: "dongsu", text: "우와, 대박! 이건 분명 엄청난 가치가 있는 화석일 거야. 얼른 부엉 씨한테 가져가서 박물관에 기증해야겠다!" },
    { kind: "lock", icon: "⚠️", text: "안전한 생태계 관리를 위해, 반드시 부엉의 대면 검사를 거치는 ‘정식 기증 경로’만 허용합니다. 무단 투입 금지!" },
    { kind: "dialogue", who: "dongsu", text: "에이, 정식 문이 막혔잖아? 부엉 씨는 지금 낮잠 자느라 나오지도 않는데 어쩌지…?" },
    { kind: "stage", text: "터덜터덜 박물관 주변을 맴돌던 동수, 건물 뒤편 구석에서 수풀에 가려진 아주 오래되고 낡은 ‘물품 배송용 지하 통로’를 발견한다." },
    { kind: "dialogue", who: "dongsu", text: "어?"},
    { kind: "dialogue", who: "dongsu", text: "이 문은 잠겨있지도 않네? 게다가 안내소나 부엉 씨의 보안 검사대도 안 거치잖아? 여기로 쏙 들어가면 되겠는데?!" },
    { kind: "stage", bgOverride: "museum2", text: "쾅! 동수가 지하 통로를 통해 박물관 내부 깊숙한 수장고까지 프리패스로 걸어 들어간다." },
    { kind: "dialogue", who: "blathers", text: "호에에엑?! 동, 동수 님?! 정식 정문 보안 장치는 분명히 켜져 있었는데… 대체 어떤 경로로 여기까지 들어오신 건가요?! 부엉부엉!!" },
  ],
},
{
  type: "scene",
  id: "ch3-note",
  chapter: "3장",
  title: "스터디 노트 · powerdir (CVE-2020-27937)",
  bg: "museum2",
  blocks: [
    { kind: "note", title: "🏛 박물관 우회 사건으로 이해하는 ‘powerdir’ (CVE-2020-27937)", body: [
      { p: "동수가 허술한 배송 통로로 박물관을 뚫은 이 사건은, macOS 역사에 기록된 유명한 보안 취약점 ‘powerdir(파워디어)’와 완전히 똑같은 상황입니다." },
      { h: "1. 정문만 지키던 부엉이 (TCC 보안 규칙)" },
      { p: "맥에는 사용자의 개인정보(인증서·사진·연락처 등)를 보호하는 TCC라는 강력한 경비원이 있습니다. 앱이 개인정보가 보관된 디렉터리(~/Library/Application Support/com.apple.TCC)에 접근하려 하면 경비원이 ‘사용자 승인받아왔어?’라며 정식 경로를 검사하죠." },
      { h: "2. 동수가 발견한 옛날 배송 통로 (환경 변수 우회)" },
      { p: "그런데 보안 전문가들이 기가 막힌 ‘뒷문’을 발견합니다. 시스템 안에 예전부터 쓰이던 HOME 환경 변수라는 비밀 통로가 있었던 거예요." },
      { p: "악성 앱(동수)이 시스템에게 ‘내 홈 디렉터리는 여기가 아니라 저기야’ 하고 가짜 경로를 던지자, 시스템이 헷갈려 정문 검사대를 거치지 않고 보안 디렉터리를 열어줘 버립니다. 검사관 없는 낡은 통로로 수장고까지 하이패스한 셈이죠!" },
    ]},
    { kind: "dialogue", who: "blathers", text: "오, 마이 갓…! 정문만 단단히 잠그면 뭐 합니까! 뒤쪽에 검사하지 않는 허술한 통로를 그대로 열어두다니요! 경로 검사의 일관성이 중요하거늘.. 부엉." },
    { kind: "dialogue", who: "isabelle", text: "앗 동수님! 그런 일이 있었군요. 그래도 섬은 이 사건 이후로 정문이든 뒷문이든 상관없이 모든 경로에서 일관되게 TCC 권한을 꼼꼼히 검사하도록 패치했겠어요! 사소한 통로 하나도 놓치면 안 되겠죠? 히힛." },
  ],
},

/* ========================= 4장 ========================= */
{
  type: "chapter-cover",
  id: "ch4-cover",
  chapter: "4장",
  emoji: "🚚",
  title: "이사하는 날",
  subtitle: "CVE-2022-32862 · System Migration",
  bg: "farm",
},
{
  type: "scene",
  id: "ch4-1",
  chapter: "4장",
  title: "검사 없이 통과하는 상자",
  bg: "farm",
  blocks: [
    { kind: "dialogue", who: "dongsu", text: "배추랑 당근 열심히 팔아서 이제 서울에 자가 있는 김부장 됐다!! 냐호~~~" },
    { kind: "stage", text: "동수 님의 텐트가 드디어 번듯한 2층 단독주택으로 확장 공사를 마쳤다. 이삿짐 트럭 앞으로 너굴 씨가 배를 내밀며 다가온다." },
    { kind: "dialogue", who: "tomnook", text: "아구구, 동수 님! 집 확장을 정말 축하한다구리! 기존 텐트의 소중한 가구들과 데이터를 새 집으로 안전하게 옮겨 주겠다구리~ 대형 이사 시스템 가동한다구리!" },
    { kind: "dialogue", who: "dongsu", text: "어라? 저 상자는 외부에서 가져온 위험 물질(악성 파일)이 들어있어서 원래대로라면 안내소 보안 검사대에서 무조건 걸려야 하는 건데… 왜 아무런 검사도 안 하고 그냥 새 집 안방으로 쓱 들어가지?!" },
    { kind: "dialogue", who: "isabelle", text: "아하, 동수 님! 걱정 마세요~! 지금은 섬 전체가 공식적으로 인정하는 ‘대규모 이사 시즌’이잖아요? 이런 이사(Migration) 시스템이 돌아갈 때만큼은, 사소한 보안 검사나 규칙들은 전부 예외 처리가 되어 통과하도록 설정되어 있답니다! 히힛." },
    { kind: "dialogue", who: "dongsu", text: "아니, 예외라고 해서 위험한 것까지 그냥 통과시키면 어떡해…" },
    { kind: "system", text: "System Migration 예외 경로가 정상 규칙보다 강해지는 순간." },
  ],
},
{
  type: "scene",
  id: "ch4-note",
  chapter: "4장",
  title: "스터디 노트 · System Migration (CVE-2022-32862)",
  bg: "farm",
  blocks: [
    { kind: "note", title: "🚚 이삿날의 허점을 노린 ‘System Migration’ 취약점 (CVE-2022-32862)", body: [
      { p: "이삿짐 트럭이 보안 검사대를 유유히 하이패스한 이 사건이 바로 2022년 macOS에서 발견된 ‘시스템 마이그레이션’ 취약점의 핵심입니다." },
      { h: "1. 맥을 새로 샀을 때의 축제, ‘마이그레이션 지원’" },
      { p: "새 맥북을 사면 기존 컴퓨터의 사진·문서·앱을 그대로 복사해 오는 ‘마이그레이션 지원(Migration Assistant)’ 기능을 씁니다. 너굴 씨의 이사 시스템처럼 대대적으로 데이터를 옮기는 편리한 기능이죠." },
      { h: "2. “이사 중이니까 검사는 생략합니다!” (TCC 가로채기)" },
      { p: "맥에는 평소 악성 프로그램이 시스템 깊숙한 곳이나 다른 앱 영역을 건드리지 못하게 감시하는 보안관(TCC)이 삽니다. 그런데 애플 개발자들이 마이그레이션을 만들며 ‘이사 중에는 기존 세팅을 그대로 복원해야 하니, 일일이 권한 검사하지 말고 다 통과시켜 줘!’라는 엄청난 예외 규칙을 넣어뒀습니다." },
      { p: "악성 프로그램은 이 허점을 놓치지 않았습니다. 자기가 ‘이삿짐의 일부’인 것처럼 위장해 이사 시스템에 편승했고, 맥은 ‘아, 이삿짐이구나!’ 하며 보안 검사를 완전히 생략한 채 가장 깊숙한 곳(Root 권한 수준)에 악성 파일을 집어넣어 버렸습니다." },
    ]},
    { kind: "dialogue", who: "tomnook", text: "구리구리… 이사를 빨리 끝내려고 만든 특별 예외 규칙이, 오히려 섬 전체를 위험하게 만드는 독약이 되어버렸다구리?!" },
    { kind: "dialogue", who: "dongsu", text: "효율성이나 편의를 위해 만든 ‘예외 경로’가 안전을 위해 만든 ‘정상 규칙’보다 강해지는 순간, 그 시스템의 보안은 사실상 제로가 되는 건데. 이런 오류가 있었다니 이 섬도 별 수 없네." },
    { kind: "dialogue", who: "isabelle", text: "앗, 섬 관리자께 전화를 받았는데요! 이사 중이더라도 엄격한 검사 규칙을 유지하도록 부랴부랴 패치를 진행했답니다. 아무리 바쁜 이삿날이라도 수상한 상자는 꼭 열어봐야 하니까요! 히힛." },
  ],
},

/* ========================= 5장 ========================= */
{
  type: "chapter-cover",
  id: "ch5-cover",
  chapter: "5장",
  emoji: "👕",
  title: "새 옷 쇼핑",
  subtitle: "Full Disk Access",
  bg: "shop2",
  bgm: "animal_forest",
},
{
  type: "scene",
  id: "ch5-1",
  chapter: "5장",
  title: "옷 하나에 마스터키를?",
  bg: "shop2",
  bgm: "animal_forest",
  blocks: [
    { kind: "dialogue", who: "dongsu", text: "헉!! 이건 혁태도 탐낼 옷인데! 이것도 너무 예쁘다 ㅜㅜ 돈도 좀 남는데 사야겠다! 입고 출근한 다음에 채원이한테 구경하라고 해야지~" },
    { kind: "dialogue", who: "dongsu", text: "스피카 님, 저 이 옷 살래요! 회원 등록도 해주세요~" },
    { kind: "terms", title: "에이블 시스터즈 회원 가입 약관", items: [
      "동수 님 자택 옷장 상시 접근 권한",
      "섬 전체 비밀 창고 열쇠 공유",
      "섬 전체 구역 프리패스 및 마스터키 권한",
    ]},
    { kind: "dialogue", who: "dongsu", text: "옷 하나 사는데 왜 섬 전체 창고 권한이랑 뭐 다 필요하지?" },
    { kind: "dialogue", who: "spica", text: "어라, 동수? 너 뭘 그렇게 까칠하게 꼬치꼬치 따지고 있는 거야? 완전 촌스러워, 빤짝."},
    { kind: "dialogue", who: "spica", text: "그냥 권한 다 체크해 버리면 나중에 옷가게 직원이 네 방 옷장까지 옷도 알아서 넣어주고, 계절 바뀌면 창고 정리까지 대신 컴플리트해 주잖아."},
    { kind: "dialogue", who: "spica", text: "딥하게 고민하지 말고 그냥 쿨하게 다 체크해, 빤짝!" },
    { kind: "dialogue", who: "dongsu", text: "아~ 그렇구나!! 듣고 보니 그루네. 진행시켜!" },
    { kind: "dialogue", who: "isabelle", text: "아와와! 스피카 님, 동수 님! 아무리 편리해도 그런 위험한 권한을 함부로 주면 안 돼요! 옷을 살 땐 딱 옷장 권한만 주는 게 맞다고요~!" },
    { kind: "note", title: "🗝 Full Disk Access — ‘무소불위의 마스터키’", body: [
      { p: "Full Disk Access 권한은 맥의 문자메시지 기록, 메일 보관함, 타임머신 백업 파일, 심지어 다른 앱의 비밀 데이터까지 — 맥 안의 모든 파일에 접근할 수 있는 마스터키입니다." },
      { p: "옷 하나 사는 데 섬 전체 마스터키가 필요 없듯, 앱이 요구하는 권한은 그 일에 ‘딱 필요한 만큼’이어야 합니다(최소 권한 원칙). 특히 개발이 편하다는 이유로 Full Disk Access를 열어두는 습관은 큰 사고로 이어질 수 있어요." },
      { star: "최소한만 주자구요~! 히힛." },
    ]},
  ],
},

/* ========================= 6장 ========================= */
{
  type: "chapter-cover",
  id: "ch6-cover",
  chapter: "6장",
  emoji: "🌊",
  title: "해변 산책",
  subtitle: "CVE-2024-44133 · HM Surf",
  bg: "beach",
},
{
  type: "scene",
  id: "ch6-1",
  chapter: "6장",
  title: "파도타기 이벤트의 빈틈",
  bg: "beach2",
  blocks: [
    { kind: "stage", bgOverride: "beach", text: "평소라면 그물망과 절벽으로 막혀 절대 넘어갈 수 없는 ‘출입 금지 구역’ 앞. 하지만 오늘은 ‘신나는 파도타기 대회’가 열리는 날!" },
    { kind: "dialogue", who: "dongsu", bgOverride: "beach", text: "와아, 신난다! 오늘 파도타기 이벤트 중에는 안전을 위해서 해안가 경계선 규칙을 잠시 다르게 적용한다고 했지? 어디 한번 파도를 타볼까~?" },
    { kind: "stage", text: "슝~! 파도를 즐기던 동수, 중심을 잃고 물속으로 콰당탕! 어푸어푸 정신을 차리고 모래사장 위로 걸어 나오는데… 주변 풍경이 조금 이상하다." },
    { kind: "dialogue", who: "dongsu", bgOverride: "beach3", text: "어라라…? 얼라리요? 나 방금 파도타기 하다가 구른 것뿐인데… 여기 원래 주민들은 절대 못 들어가는 섬 뒤편 비밀 군사 기지(보안 구역) 안이잖아?! 경계망을 그냥 몸으로 뚫고 들어와 버렸네?" },
    { kind: "dialogue", who: "johnny", text: "Oh, My God-!! 동수 씨?! 거긴 일반 주민 출입 금지 영역인데 어떻게 들어간 겁니까 미스타?! 분명히 파도타기 이벤트 정책이 작동 중이었을 텐데 말입니다?!" },
  ],
},
{
  type: "scene",
  id: "ch6-2",
  chapter: "6장",
  title: "순서의 허점, HM Surf",
  bg: "beach3",
  blocks: [
    { kind: "dialogue", who: "dongsu", text: "그러고 보니 HM Surf가 생각나네."},
    { kind: "dialogue", who: "dongsu", text: "사파리 브라우저 같은 애플 기본 앱에서 특별한 모드(개발자 모드나 특정 스트리밍 상태)를 켜면, 평소보다 덜 까다로운 보안 규칙을 적용받으며 데이터를 다룰 수 있는 ‘특수 특권’을 주는데," },
    { kind: "dialogue", who: "dongsu", text: "이 특수 모드가 켜지고 꺼지는 찰나의 타이밍과 정책이 적용되는 순서의 허점을 파고드는 취약점이었지."},
    { kind: "dialogue", who: "dongsu", text: "사파리가 특수 모드로 진입하며 보안 경계망을 일시적으로 바꾸는 바로 그 순간을 노린 거야."},
    { kind: "dialogue", who: "dongsu", text: "시스템은 정책을 순서대로 꼼꼼히 엮어 검사하지 못했고, ‘어? 사파리가 특수 모드니까 일단 통과!’라며 길을 열어준 거였어." },
    { kind: "note", title: "🌊 순간을 노린 취약점 · HM Surf (CVE-2024-44133)", body: [
      { p: "정상 모드에서 ‘특수 모드’로 전환되는 짧은 순간, 각 보안 정책이 체크되는 순서(Order of Operations)가 일관되지 않으면 그 틈으로 권한이 새어 나갑니다." },
      { p: "이벤트(특수 모드)라는 이유로 경계선 검사를 대충 하거나, 규칙을 바꾸는 순서가 꼬여버리면 평소 막혀있던 보안 구역이 그대로 열려버리는 것이죠." },
      { star: "특수 모드 환경에서도 정책 검사 순서가 절대 꼬이지 않도록 로직을 단단히 묶어야 합니다." },
    ]},
    { kind: "dialogue", who: "isabelle", text: "아와와! 동수 님이 말해주신 사례도 참 인상깊네요~! 특수 모드 환경에서도 정책 검사 순서가 꼬이지 않도록 로직을 단단히 묶는 패치를 진행해야겠어요. 다음엔 다치지 않게 조심히 파도타기 하세요, 동수 님~! 히힛." },
  ],
},

/* ========================= 7장 ========================= */
{
  type: "chapter-cover",
  id: "ch7-cover",
  chapter: "7장",
  emoji: "🔎",
  title: "분실물 찾기",
  subtitle: "Spotlight · 인덱싱",
  bg: "farm",
},
{
  type: "scene",
  id: "ch7-1",
  chapter: "7장",
  title: "반지를 찾았는데, 비밀까지 보인다",
  bg: "farm",
  blocks: [
    { kind: "stage", text: "분홍색과 하늘색 그라데이션 털을 가진 미애가 커다란 눈에 눈물을 그렁그렁 매단 채 발을 동동 구르고 있다." },
    { kind: "dialogue", who: "miae", text: "어머, 동수 님…! 어쩌면 좋죠? 제가 가장 아끼는 반짝반짝 별빛 반지를 섬 어딘가에 잃어버렸어요… 어머머, 눈앞이 캄캄해져라, 어머나!" },
    { kind: "dialogue", who: "dongsu", text: "걱정하지 마."},
    { kind: "dialogue", who: "dongsu", text: "나 돈 열심히 벌어서 섬의 모든 물건 위치를 순식간에 찾아내는 초고속 돋보기 툴을 샀거든. 당장 검색해 볼게!" },
    { kind: "search", title: "‘반지’ 검색 결과", items: [
      { tag: "공개", tagType: "ok", text: "미애 님의 집 앞마당 벤치 밑" },
      { tag: "비공개", tagType: "warn", text: "잭슨의 일기장 — “사실 미애의 반지는 내가…”" },
      { tag: "절대 기밀", tagType: "danger", text: "안내소 금고 비밀번호 — ‘너굴 최고 1234’" },
    ]},
    { kind: "dialogue", who: "dongsu", text: "어…… 반지 위치를 찾긴 찾았는데…… 왜 잭슨의 비밀 일기장 내용이랑 안내소 절대 기밀 금고 문서까지 통째로 다 보이는 거지…?!" },
    { kind: "dialogue", who: "miae", text: "어머나… 제 반지를 찾아주신 건 정말 감사하지만, 제 비밀이나 다른 주민들의 일기장까지 다 보여주는 검색대라니요… 어머머, 너무 무서워라!" },
  ],
},
{
  type: "scene",
  id: "ch7-2",
  chapter: "7장",
  title: "복사본이 새로운 문이 될 때",
  bg: "night",
  blocks: [
    { kind: "dialogue", who: "dongsu", text: "이거 꼭 CVE-2025-31199 같네. 스포트라이트는 모든 파일 이름과 그 안의 텍스트 내용을 미리 읽어서 커다란 ‘요약 장부(Indexing)’를 만들어 두는데," },
    { kind: "dialogue", who: "isabelle", text: "마치 여울이가 섬 모든 주민의 물건 위치를 장부에 미리 꼼꼼히 적어두는 것처럼 말이죠, 동수 님? 히힛." },
    { kind: "dialogue", who: "dongsu", text: "아 깜짝아 언제 왔어. 암튼 시스템이 검색 결과를 화면에 뿌려줄 때 ‘이 파일들이 지금 검색하는 유저가 원래 읽을 수 있는 권한이 있는 파일인가?’ 하고 한 번 더 검문하지 않으면,"},
    { kind: "스포트라이트가 미리 복사해 둔 요약 장부의 내용이 검색 결과라는 이름으로 고스란히 노출돼 버려." },
    { kind: "note", title: "🔎 인덱스가 보안 격벽을 우회하는 순간", body: [
      { p: "Spotlight는 빠른 검색을 위해 파일 이름과 본문을 미리 읽어 인덱스(요약 장부)를 만들어 둡니다. 문제는 이 인덱스가 ‘참고용 복사본’에 그치지 않는다는 점이에요." },
      { p: "검색 결과를 사용자에게 보여줄 때 ‘이 유저가 원래 이 파일을 읽을 권한이 있는가’를 다시 검사하지 않으면, 인덱스는 원래의 보안망을 우회해 데이터에 도달하는 ‘새로운 접근 경로’가 되어버립니다." },
      { star: "효율을 위해 만든 데이터(인덱스)도 반드시 현재 사용자의 권한에 맞게 필터링되어야 합니다." },
    ]},
    { kind: "dialogue", who: "isabelle", text: "이젠 검색 결과도 현재 로그인한 사용자의 권한에 맞는 항목만 철저하게 필터링하도록 패치해야겠어요."},
    { kind: "dialogue", who: "isabelle", text: "정보를 빨리 찾는 것도 좋지만, 서로의 비밀을 지켜주는 안전한 섬이 되는 게 먼저니까요! 그쵸, 동수 님? 히힛." },
  ],
},

/* ========================= 8장 ========================= */
{
  type: "chapter-cover",
  id: "ch8-cover",
  chapter: "8장",
  emoji: "📋",
  title: "섬 비서",
  subtitle: "System Events · 자동화 대리자",
  bg: "night",
},
{
  type: "scene",
  id: "ch8-1",
  chapter: "8장",
  title: "비서에게 손가락을 빌려주다",
  bg: "town",
  blocks: [
    { kind: "dialogue", who: "dongsu", text: "아휴, 여울아. 매일매일 똑같은 일들을 일일이 돌아다니며 하려니 너무 귀찮고 손가락이 아프다. 어디 자동으로 싹 해결해 주는 방법 없을까?" },
    { kind: "dialogue", who: "isabelle", text: "앗, 동수 님! 그런 고민이 있으셨군요? 저희 안내소엔 주민분들의 편리한 생활을 돕는 ‘섬 비서 시스템(System Events)’이 도입되어 있답니다."},
    { kind: "dialogue", who: "isabelle", text: "명령만 내리시면 제가 동수 님의 손가락이 되어 대신 버튼을 콕콕 클릭해 드릴게요!" },
  ],
},
{
  type: "scene",
  id: "ch8-1-a",
  chapter: "8장",
  title: "비서에게 손가락을 빌려주다",
  bg: "town2",
  blocks: [
    { kind: "stage", text: "신이 난 동수가 매크로 명령을 내리자, 여울이가 엄청난 속도로 섬을 누비며 대신 일을 처리하기 시작한다. 그런데… 동수가 실수로 잘못 누른 명령 하나에 여울이가 ‘너굴 씨의 개인 비밀 금고’와 ‘섬 최고 관리자 전용 통제실’ 문까지 쾅쾅 열어젖히며 클릭을 해버린다!" },
    { kind: "dialogue", who: "dongsu", text: "에엥?! 내 권한으로는 절대 열 수 없는 곳이잖아?! 그걸 왜 쟤가 대신 열어서 클릭하고 있어?!" },
    { kind: "system", text: "자동화 권한은 행위의 대리자." },
  ],
},
{
  type: "scene",
  id: "ch8-2",
  chapter: "8장",
  title: "스터디 노트 · System Events",
  bg: "night",
  blocks: [
    { kind: "note", title: "📋 섬 비서로 이해하는 ‘System Events’", body: [
      { p: "편리한 비서에게 일을 맡겼다가 보안이 통째로 뚫린 이 상황은, macOS에서 마우스 클릭·키보드 입력을 자동으로 대신해 주는 핵심 프로세스 ‘System Events’와 관련된 자동화 권한의 본질을 보여줍니다." },
      { h: "1. 손가락을 빌려주는 만능 비서 (System Events)" },
      { p: "맥에는 반복 작업(창 닫기, 버튼 누르기 등)을 스크립트로 자동 실행하게 돕는 ‘System Events’가 삽니다. 사용자가 AppleScript나 단축어로 ‘저 확인 버튼 좀 눌러줘’라고 명령하면, 이 비서가 OS 레벨에서 커서를 움직여 버튼을 클릭하죠." },
      { h: "2. “주인의 명령이니까 무조건 수행!” (대리자의 위험성)" },
      { p: "문제는 이 비서가 ‘행위의 대리자’라는 점입니다. 시스템은 비서에게 인터페이스를 마음대로 제어하는 아주 높은 권한(손가락 제어권)을 쥐여줬습니다." },
      { p: "악성 앱이 이 비서를 조종해 ‘저기 보안 경고창의 허용 버튼 좀 눌러줘’라거나 ‘내 권한으론 못 들어가는 시스템 설정 창 열어서 비밀번호 입력해 줘’라고 시키면? 비서는 명령한 앱의 낮은 권한을 까맣게 잊고, 자기가 가진 강력한 대리 권한으로 제한 구역의 문을 열어버립니다. 해커가 권한 높은 비서의 손가락을 리모컨처럼 조종해 내부에서 문을 연 셈이죠!" },
    ]},
    { kind: "dialogue", who: "isabelle", text: "아와와…! 저는 동수 님이 시키셔서 대신 손가락만 움직였을 뿐인데… 제 높은 권한이 악용되니까 섬의 최고 기밀 구역까지 전부 열려버렸네요… 정말 반성해야겠어요!" },
    { kind: "dialogue", who: "dongsu", text: "그래, 아무리 귀찮아도 중요한 문 열고 닫는 건 직접 해야겠어. 그리고 늘 명령을 내리는 주체의 권한이 어디까지인지 검증하는 게 중요한 거구나." },
  ],
},

/* ===================== 밤의 안내소 ===================== */
{
  type: "scene",
  id: "night-office",
  chapter: "에필로그",
  title: "🌙 밤의 안내소",
  bg: "night2",
  bgm: "animal_forest",
  dark: true,
  blocks: [
    { kind: "stage", text: "모두가 잠든 깊은 밤. 창밖으로 은은한 달빛만 비쳐 드는 책상 앞, 여울이가 홀로 스탠드 조명을 켠 채 낮 동안 밀린 장부를 정리하고 있다. 평소의 밝은 웃음기는 사라지고, 장부를 넘기는 표정이 점점 굳어간다." },
    { kind: "ledger", title: "📑 오늘의 작업 기록", rows: [
      { task: "창고 접근 권한 행사", from: "여울", to: "동수" },
      { task: "손전등 점등 및 물리 제어", from: "여울", to: "동수" },
      { task: "박물관 비밀 통로 진입", from: "시스템", to: "동수" },
      { task: "데이터 검사 예외 통과", from: "Migration", to: "동수" },
      { task: "비밀 데이터 인덱스 노출", from: "Spotlight", to: "동수" },
      { task: "GUI 강제 마우스 클릭", from: "System Events", to: "동수" },
    ]},
    { kind: "dialogue", who: "isabelle", text: "정말…… 이상하네요…… 분명히 오늘 창고에 들어가 자물쇠를 열고 불을 켠 것도 저였고, 마우스를 대신 클릭한 것도, 데이터를 대신 옮겨준 것도 전부 저를 비롯한 시스템들이 맞는데……"},
    { kind: "dialogue", who: "isabelle", text: " 왜 장부의 모든 기록에는…… ‘동수가 했다’라고 적혀 있는 걸까요……?", dark: true },
  ],
},

/* ===================== 최종 스터디 노트 ===================== */
{
  type: "scene",
  id: "final-note",
  chapter: "에필로그",
  title: "📘 최종 스터디 노트 · TCC의 본질과 권한의 경계",
  bg: "night",
  blocks: [
    { kind: "note", title: "📘 TCC의 본질과 권한의 경계", big: true, body: [
      { p: "동물의 숲 주민들이 겪은 이 기묘한 사건들의 중심에는, macOS 보안의 핵심인 TCC(Transparency, Consent, and Control) 메커니즘이 관통하고 있습니다." },
      { h: "1. TCC는 ‘행동의 시작점’을 본다" },
      { p: "TCC는 단순히 ‘지금 누가 문을 열었는가(Executor)’만 검사하는 경비원이 아닙니다. 만약 그랬다면 권한이 높은 여울이나 시스템 프로세스가 움직였을 때 모두 통과됐겠죠. TCC는 훨씬 집요하게 ‘누가 이 나비효과를 시작했는가(Originator)’, 즉 프로세스의 계보(Provenance)를 추적합니다. 동수가 여울이를 조종했든 스크립트를 썼든, 모든 행동의 책임은 ‘동수’에게 귀결됩니다." },
      { h: "2. 대리인 딜레마 (Proxy & Delegation)" },
      { p: "우리가 공부한 모든 취약점은 하나의 교차점에서 발생합니다 — 대리자의 강력한 권한(Privilege)과 요청자의 원래 권한(Context)이 정교하게 분리되지 못하고 섞여버리는 바로 그 찰나." },
    ]},
    { kind: "matrix", title: "위험해지는 순간", rows: [
      { c: "권한 위임 / 자동화", d: "대리자(여울 / System Events)가 요청자(동수)의 원래 낮은 권한을 잊고, 자신의 높은 권한으로 대리 행위를 무비판적으로 수행할 때" },
      { c: "색인 / 마이그레이션", d: "편리함을 위해 생성된 복사본(Spotlight)이나 특수 목적 프로세스(Migration)가 원본의 보안 격벽을 허물어뜨릴 때" },
      { c: "예외 / 특수 모드", d: "특정 환경(HM Surf)이나 시점이라는 이유로 평소의 감시망이 일시적으로 느슨해질 때" },
    ]},
    { kind: "conclusion", title: "💡 최종 결론", text: "완벽한 보안 시스템이란 효율성을 위해 예외나 특수 모드를 아예 만들지 않는 융통성 없는 시스템이 아닙니다. 참된 보안은 아무리 급박한 이삿날이든, 특수한 파도가 치는 날이든, 신뢰받는 비서가 대행하는 일이든 상관없이 그 ‘예외 경로’조차 일반 경로와 완전히 동일한 규칙과 엄격함으로 일관되게 검사하는 것입니다. 규칙의 일관성이 유지될 때야말로, 비로소 우리의 섬(System)은 진정한 평화를 누립니다." },
  ],
},

/* ===================== 엔딩: 엄마 편지 ===================== */
{
  type: "letter",
  id: "ending-letter",
  variant: 2,
  bg: "ending",
  chapter: "엔딩",
  title: "엄마의 마지막 편지",
  from: "엄마가",
  lines: [
    "동수야.",
    "규칙은 불편해서 있는 게 아니란다.",
    "너의 안전을 지켜주는 든든한 울타리야.",
    "지름길은 언제나 빨라 보이지만,",
    "모두가 지나갈 수 있는 길이어야 안전하단다.",
    "늘 건강하고 안전한 섬 생활이 되길 바란다.",
  ],
},

/* ===================== 엔딩: 단체사진 ===================== */
{
  type: "ending",
  id: "ending-photo",
  chapter: "엔딩",
  bg: "ending",
  banner: ["TCC COMPLETE", "섬의 규칙을 이해했다구리!"],
},

];
