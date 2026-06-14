/* ============================================================
   《동수의 숲》 — app.js  (게임형 씬 엔진)
   풀스크린 배경 + 캐릭터 + 하단 다이얼로그 박스(▼ 한 줄씩 진행)
   ============================================================ */
(() => {
  const $ = (id) => document.getElementById(id);
  const scene      = $('scene');
  const bgLayer    = $('bgLayer');
  const charLayer  = $('charLayer');
  const overlay    = $('overlay');
  const boxWrap    = $('dialogueWrap');
  const namePlate  = $('namePlate');
  const dlgText    = $('dialogueText');
  const nextArrow  = $('nextArrow');
  const chapterDots= $('chapterDots');
  const bellNum    = $('bellNum');
  const bellCounter= $('bellCounter');
  const progressFill = $('progressFill');
  const brandHome  = $('brandHome');
  const navLabel   = $('navLabel');

  /* 배경 매핑 */
  const BG = {
    beach:'assets/beach.png', beach2:'assets/beach2.png', beach3:'assets/beach3.png',
    farm:'assets/farm.jpg', farm_2:'assets/farm2.png',
    shop:'assets/shop.png', shop1:'assets/shop1.png', shop2:'assets/shop2.png',
    museum:'assets/museum.png', museum1:'assets/museum1.png', museum2:'assets/museum2.png',
    night:'assets/night.png', night2:'assets/night2.png',
    ending:'assets/ending.png', office:'assets/office.png',
    work: 'assets/isabelle_work.png', work2: 'assets/isabelle_work_2.png',
    town: 'assets/town.png', town2: 'assets/town2.png',
  };

  /* BGM 매핑 */
  const BGM = {
    animal_crossing: 'assets/animal_crossing.mp3',
    animal_forest:   'assets/animal_forest.mp3',
  };
  let bgmEl = null;          // 현재 오디오 엘리먼트
  let curBgmName = null;     // 현재 재생중인 트랙 이름
  let bgmStarted = false;    // 사용자 상호작용 후 재생 시작 여부

  function ensureBgmEl(){
    if (bgmEl) return bgmEl;
    bgmEl = new Audio();
    bgmEl.loop = true;
    bgmEl.volume = 0.45;
    bgmEl.preload = 'auto';
    return bgmEl;
  }
  /* 슬라이드 bgm 지정(없으면 animal_crossing 기본) */
  function setBgm(name){
    const track = name || 'animal_crossing';
    if (track === curBgmName) return;
    curBgmName = track;
    const url = BGM[track];
    if (!url) return;
    const el = ensureBgmEl();
    el.src = url;
    if (bgmStarted){
      el.currentTime = 0;
      el.play().catch(()=>{});
    }
  }
  /* 첫 사용자 입력 때 오디오 재생 시작(브라우저 자동재생 정책 대응) */
  function startBgmOnce(){
    if (bgmStarted) return;
    bgmStarted = true;
    const el = ensureBgmEl();
    if (!el.src){ setBgm(curBgmName || 'animal_crossing'); }
    el.play().catch(()=>{});
  }

  const esc = (s)=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  /* ---------- 비트(beat) 시퀀스로 평탄화 ----------
     각 슬라이드를 한 화면 단위의 beat 배열로 변환.
     beat.mode: 'say'(대사/지문) | 'panel'(노트·권한 등 오버레이) | 'card'(표지/편지/엔딩)
  */
  function buildBeats(slide){
    const beats = [];
    const t = slide.type;

    if (t === 'cover'){ beats.push({mode:'card', card:'cover', slide}); return beats; }
    if (t === 'chapter-cover'){ beats.push({mode:'card', card:'chapter', slide}); return beats; }
    if (t === 'letter'){ beats.push({mode:'card', card:'letter', slide}); return beats; }
    if (t === 'ending'){ beats.push({mode:'card', card:'ending', slide}); return beats; }

    if (t === 'content'){
      // 시놉시스 등: 내레이션/주제문을 한 줄씩 say 로
      (slide.blocks||[]).forEach(b=>{
        if (b.kind==='thesis') beats.push({mode:'say', who:'dongsu_n', text:b.text, accent:true, big:true});
        else beats.push({mode:'say', who:'dongsu_n', text:b.text});
      });
      return beats;
    }

    // scene
    (slide.blocks||[]).forEach(b=>{
      const ov = { bgOverride:b.bgOverride, standOverride:b.standOverride };
      switch(b.kind){
        case 'dialogue': beats.push({mode:'say', who:b.who, text:b.text, dark:b.dark, ...ov}); break;
        case 'narration':beats.push({mode:'say', who:'dongsu_n', text:b.text, ...ov}); break;
        case 'stage':    beats.push({mode:'say', who:'dongsu_n', text:b.text, italic:true, ...ov}); break;
        case 'result':   beats.push({mode:'say', who:'dongsu_n', text:b.text, accent:true, ...ov}); break;
        case 'thesis':   beats.push({mode:'say', who:'dongsu_n', text:b.text, accent:true, big:true, ...ov}); break;
        // 시스템 메시지 → 화면 중앙 비상 알림
        case 'system':   beats.push({mode:'alert', text:b.text, ...ov}); break;
        case 'lock':     beats.push({mode:'say', who:'system', text:(b.icon||'🔒')+'  '+b.text, lock:true, ...ov}); break;
        // 패널형: 오버레이 카드로
        case 'note':       beats.push({mode:'panel', panel:'note', data:b}); break;
        case 'permission': beats.push({mode:'panel', panel:'perm', data:b}); break;
        case 'terms':      beats.push({mode:'panel', panel:'perm', data:b, terms:true}); break;
        case 'search':     beats.push({mode:'panel', panel:'search', data:b}); break;
        case 'ledger':     beats.push({mode:'panel', panel:'ledger', data:b}); break;
        case 'matrix':     beats.push({mode:'panel', panel:'matrix', data:b}); break;
        case 'conclusion': beats.push({mode:'panel', panel:'conclusion', data:b}); break;
        default: break;
      }
    });
    if (!beats.length) beats.push({mode:'say', who:'dongsu_n', text:'…'});
    return beats;
  }

  /* ---------- 상태 ---------- */
  let si = 0;                 // slide index
  let beats = [];
  let bi = 0;                 // beat index
  let typing = null;          // 타이핑 인터벌
  let fullText = '';
  let curBgName = null;
  const visited = new Set();

  /* ---------- 배경 ---------- */
  function setBg(name){
    if (name === curBgName) return;
    curBgName = name;
    const url = BG[name];
    if (url){
      bgLayer.style.backgroundImage =
        `linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,.18) 100%), url('${url}')`;
      bgLayer.classList.remove('bg-fallback');
    } else {
      bgLayer.style.backgroundImage = '';
      bgLayer.classList.add('bg-fallback');
    }
    // 밤 배경이면 어둡게 (night, night2)
    scene.classList.toggle('night', name==='night' || name==='night2');
    bgLayer.classList.remove('kenburns'); void bgLayer.offsetWidth; bgLayer.classList.add('kenburns');
  }

  /* ---------- 캐릭터 ---------- */
  function setCharacter(who, opts={}){
    charLayer.innerHTML = '';
    if (!who) return;
    const c = CAST[who]; if (!c) return;
    if (who==='dongsu_n' || who==='system') return; // 나레이션/시스템은 캐릭터 없음

    const side = c.side || 'center';
    const wrap = document.createElement('div');
    wrap.className = `char char-${side}`;
    const standSrc = opts.stand || c.stand;
    if (standSrc){
      const img = document.createElement('img');
      img.src = standSrc; img.alt = c.name; img.className='char-img';
      img.onerror = () => { wrap.innerHTML = emojiAvatar(c); };
      wrap.appendChild(img);
    } else {
      wrap.innerHTML = emojiAvatar(c);
    }
    charLayer.appendChild(wrap);
    // 등장 애니메이션
    void wrap.offsetWidth; wrap.classList.add('enter');
  }
  function emojiAvatar(c){
    return `<div class="char-emoji" style="--ec:${c.color}"><span>${esc(c.emo||'❓')}</span>
            <span class="char-emoji-name">${esc(c.name)}</span></div>`;
  }

  /* ---------- 다이얼로그 박스 ---------- */
  function showSay(beat){
    if (beat.bgOverride) setBg(beat.bgOverride);
    overlay.classList.remove('show','alert-mode'); overlay.innerHTML='';
    boxWrap.classList.remove('hidden');
    const c = CAST[beat.who] || CAST.system;

    // 이름표
    if (beat.who==='dongsu_n'){
      namePlate.style.display='none';
    } else {
      namePlate.style.display='';
      namePlate.textContent = c.name;
      namePlate.style.background = c.color;
    }
    // 박스 톤
    boxWrap.classList.toggle('lock', !!beat.lock);
    boxWrap.classList.toggle('sys', beat.who==='system');
    dlgText.className = 'dialogue-text'
      + (beat.italic?' italic':'') + (beat.accent?' accent':'')
      + (beat.big?' big':'');
    // 화자 위치에 따라 박스 꼬리 정렬
    boxWrap.classList.toggle('tail-right', (c.side==='right'));

    setCharacter(beat.who, { stand: beat.standOverride });
    typeOut(beat.text || '');
  }

  /* ---------- 시스템 비상 알림 (화면 중앙) ---------- */
  function showAlert(beat){
    if (beat.bgOverride) setBg(beat.bgOverride);
    setCharacter(null);
    boxWrap.classList.add('hidden');
    overlay.innerHTML = `<div class="panel alert-panel" role="alert">
        <div class="alert-ico">⚠️</div>
        <div class="alert-label">SYSTEM ALERT</div>
        <div class="alert-text">${esc(beat.text||'')}</div>
        <button class="panel-next" data-next>확인 ▼</button>
      </div>`;
    overlay.classList.add('show','alert-mode');
    overlay.querySelectorAll('[data-next]').forEach(btn=>
      btn.addEventListener('click',(e)=>{ e.stopPropagation(); advance(); }));
  }

  function typeOut(text){
    clearInterval(typing);
    fullText = text;
    dlgText.textContent = '';
    nextArrow.classList.remove('show');
    // 강조: 괄호 안 (개념)은 그대로, **키워드** 마크는 색 강조
    const plain = text.replace(/\*\*/g,'');
    let i = 0;
    const speed = plain.length > 90 ? 12 : 18;
    typing = setInterval(()=>{
      i += 1;
      dlgText.textContent = plain.slice(0,i);
      if (i >= plain.length){
        clearInterval(typing); typing=null;
        renderAccents(text);
        nextArrow.classList.add('show');
      }
    }, speed);
  }
  function renderAccents(text){
    // **키워드** → 파란 강조 span
    const html = esc(text).replace(/\*\*(.+?)\*\*/g, '<b class="kw">$1</b>');
    dlgText.innerHTML = html;
  }
  function finishTyping(){
    if (typing){ clearInterval(typing); typing=null; renderAccents(fullText); nextArrow.classList.add('show'); return true; }
    return false;
  }

  /* ---------- 패널(노트/권한/검색/장부/표) ---------- */
  function showPanel(beat){
    if (beat.bgOverride) setBg(beat.bgOverride);
    setCharacter(null);
    boxWrap.classList.add('hidden');
    overlay.innerHTML = panelHTML(beat);
    overlay.classList.add('show');
    overlay.classList.remove('alert-mode');
    wirePanel();
    // 패널도 ▼로 진행: 패널 자체에 작은 계속 버튼
  }
  function panelHTML(beat){
    const b = beat.data;
    if (beat.panel==='note'){
      const inner=(b.body||[]).map(seg=>{
        if(seg.h) return `<h4>${esc(seg.h)}</h4>`;
        if(seg.star) return `<div class="np-star">${esc(seg.star)}</div>`;
        return `<p>${esc(seg.p)}</p>`;
      }).join('');
      return `<div class="panel note-panel dark-note ${b.big?'big-note':''}">
        <div class="np-badge">📓 STUDY NOTE</div>
        <h3 class="np-title">${esc(b.title)}</h3>
        <div class="np-body">${inner}</div>
        <button class="panel-next" data-next>계속 ▼</button>
      </div>`;
    }
    if (beat.panel==='perm'){
      const items=(b.items||[]).map(t=>
        `<label class="perm-row"><input type="checkbox"><span class="cbx"></span><span class="pl">${esc(t)}</span>${beat.terms?'<span class="req">필수</span>':''}</label>`).join('');
      return `<div class="panel perm-panel ${beat.terms?'terms':''}">
        <div class="perm-head"><span class="perm-ico">${beat.terms?'📄':'🔐'}</span>${esc(b.title||'권한 요청')}</div>
        ${items}
        <button class="panel-next" data-next>${beat.terms?'동의하고 계속 ▼':'허용하고 계속 ▼'}</button>
      </div>`;
    }
    if (beat.panel==='search'){
      const rows=(b.items||[]).map((it,i)=>
        `<div class="srow ${it.tagType||'ok'}" style="animation-delay:${i*0.1}s">
          <span class="stag ${it.tagType||'ok'}">${esc(it.tag)}</span><span>${esc(it.text)}</span></div>`).join('');
      return `<div class="panel search-panel">
        <div class="sbar"><span>🔎</span><span><b>반지</b> 검색 결과 ${(b.items||[]).length}건</span></div>
        ${rows}
        <button class="panel-next" data-next>계속 ▼</button>
      </div>`;
    }
    if (beat.panel==='ledger'){
      const rows=(b.rows||[]).map(r=>
        `<div class="lrow"><span class="lt">☐ ${esc(r.task)}</span><span class="lf">${esc(r.from)}</span><span class="la">→</span><span class="lto">${esc(r.to)}</span></div>`).join('');
      return `<div class="panel ledger-panel">
        <h3 class="lhead">📋 ${esc(b.title)}</h3>${rows}
        <button class="panel-next" data-next>계속 ▼</button>
      </div>`;
    }
    if (beat.panel==='matrix'){
      const rows=(b.rows||[]).map(r=>
        `<div class="mrow"><div class="mc">${esc(r.c)}</div><div class="md">${esc(r.d)}</div></div>`).join('');
      return `<div class="panel matrix-panel"><div class="mhead">${esc(b.title)}</div>${rows}
        <button class="panel-next" data-next>계속 ▼</button></div>`;
    }
    if (beat.panel==='conclusion'){
      return `<div class="panel concl-panel"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p>
        <button class="panel-next" data-next>계속 ▼</button></div>`;
    }
    return '';
  }
  function wirePanel(){
    overlay.querySelectorAll('[data-next]').forEach(btn=>
      btn.addEventListener('click',(e)=>{ e.stopPropagation(); advance(); }));
    overlay.querySelectorAll('.perm-row').forEach(r=>{
      r.addEventListener('click',()=> r.classList.toggle('checked'));
    });
  }

  /* ---------- 카드(표지/챕터/편지/엔딩) ---------- */
  function showCard(beat){
    setCharacter(null);
    boxWrap.classList.add('hidden');
    overlay.innerHTML = cardHTML(beat);
    overlay.classList.remove('alert-mode');
    overlay.classList.add('show','card-mode');
    if (beat.card==='ending'){
      const rb=overlay.querySelector('#restartBtn');
      if(rb) rb.addEventListener('click',()=>go(0));
    } else {
      const cb=overlay.querySelector('[data-next]');
      if(cb) cb.addEventListener('click',(e)=>{e.stopPropagation();advance();});
    }
  }
  function cardHTML(beat){
    const s = beat.slide;
    if (beat.card==='cover'){
      return `<div class="card cover-card">
        <div class="signboard">
          <span class="sb-leaf">🍃</span>
          <h1>동수의 숲</h1>
          <div class="sb-sub">— TCC가 걸려있는 MacOS 섬 —</div>
          <div class="sb-tags"><span>동물의 숲 × macOS 보안</span><span>인터랙티브 강의</span><span>8개 챕터</span></div>
        </div>
        <button class="start-btn" data-next>섬으로 들어가기 ▶</button>
      </div>`;
    }
    if (beat.card==='chapter'){
      return `<div class="card chapter-card">
        <span class="cc-num">${esc(s.chapter)}</span>
        <span class="cc-emoji">${s.emoji||'🍃'}</span>
        <h2>${esc(s.title)}</h2>
        <span class="cc-sub">${esc(s.subtitle||'')}</span>
        <button class="cc-next" data-next>들어가기 ▼</button>
      </div>`;
    }
    if (beat.card==='letter'){
      const lines=(s.lines||[]).map((ln,i)=>`<div class="lt-line" style="animation-delay:${i*0.16+0.1}s">${esc(ln)}</div>`).join('');
      const ps=s.ps?`<div class="lt-ps">${esc(s.ps)}</div>`:'';
      const from=s.from?`<div class="lt-from">${esc(s.from)} —</div>`:'';
      return `<div class="card letter-card ${s.variant===2?'v2':''}">
        <div class="letter-paper" data-letter>
          <div class="lt-title">${esc(s.title)}</div>
          <div class="lt-body">${lines}${ps}${from}</div>
        </div>
        <button class="lt-next" data-next>계속 ▼</button>
      </div>`;
    }
    if (beat.card==='ending'){
      return `<div class="card ending-card">
        <div class="banner">
          <div class="bn-leaves">🍃 🍃 🍃 🍃 🍃</div>
          <h2>${esc(s.banner[0])}</h2>
          <div class="bn-ko">${esc(s.banner[1])}</div>
          <div class="bn-leaves">🍃 🍃 🍃 🍃 🍃</div>
        </div>
        <button class="restart-btn" id="restartBtn">🍃 처음부터 다시 보기</button>
      </div>`;
    }
    return '';
  }

  /* ---------- 진행 로직 ---------- */
  function renderBeat(){
    const beat = beats[bi];
    // 현재 비트까지의 마지막 bgOverride를 찾아 배경 일관성 유지(뒤로가기 대응)
    let eff = SLIDES[si] && SLIDES[si].bg || 'farm';
    for (let k=0;k<=bi;k++){ if (beats[k] && beats[k].bgOverride) eff = beats[k].bgOverride; }
    setBg(eff);
    if (beat.mode==='say') showSay(beat);
    else if (beat.mode==='alert') showAlert(beat);
    else if (beat.mode==='panel') showPanel(beat);
    else if (beat.mode==='card') showCard(beat);
    updateChrome();
  }

  function advance(){
    // 타이핑 중이면 먼저 완성
    if (beats[bi] && beats[bi].mode==='say' && finishTyping()) return;
    if (bi < beats.length-1){ bi++; renderBeat(); }
    else { nextSlide(); }
  }
  function back(){
    if (bi > 0){ bi--; renderBeat(); }
    else if (si > 0){ loadSlide(si-1, true); }
  }

  function loadSlide(n, atEnd=false){
    si = Math.max(0, Math.min(SLIDES.length-1, n));
    const s = SLIDES[si];
    setBg(s.bg || 'farm');
    setBgm(s.bgm);
    beats = buildBeats(s);
    bi = atEnd ? beats.length-1 : 0;
    overlay.classList.remove('card-mode','alert-mode');
    renderBeat();
    awardBell(s);
  }
  function nextSlide(){ if (si < SLIDES.length-1) loadSlide(si+1); }
  function go(n){ loadSlide(n); }

  /* ---------- 상단 UI ---------- */
  function updateChrome(){
    // 진행도: 슬라이드 + 비트 진행을 합산
    const frac = (si + (beats.length? bi/beats.length:0)) / SLIDES.length;
    progressFill.style.width = (frac*100).toFixed(1)+'%';
    const s = SLIDES[si];
    navLabel.textContent = `${si+1} / ${SLIDES.length}　·　${s.chapter||''}`;
    chapterDots.querySelectorAll('.cdot').forEach((d,i)=>{
      d.classList.toggle('active', i===si);
      d.classList.toggle('done', i<si);
    });
  }
  function buildDots(){
    chapterDots.innerHTML = SLIDES.map((s,i)=>
      `<button class="cdot" data-i="${i}" title="${esc(s.title||s.chapter||'')}"></button>`).join('');
    chapterDots.querySelectorAll('.cdot').forEach(d=>
      d.addEventListener('click',()=>go(parseInt(d.dataset.i,10))));
  }

  /* ---------- 깨달음(벨) ---------- */
  function awardBell(s){
    if (visited.has(s.id)) return;
    visited.add(s.id);
    const hasNote = (s.blocks||[]).some(b=>b.kind==='note');
    if (hasNote){
      const cur = parseInt(bellNum.textContent,10)||0;
      bellNum.textContent = cur+1;
      bellCounter.classList.remove('pop'); void bellCounter.offsetWidth; bellCounter.classList.add('pop');
      toast('💡 깨달음 +1');
    }
  }
  let toastT;
  function toast(msg){
    let t=document.querySelector('.toast');
    if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
    t.textContent=msg; t.classList.add('show');
    clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),1700);
  }

  /* ---------- 입력 ---------- */
  scene.addEventListener('click',(e)=>{
    startBgmOnce();
    if (e.target.closest('.panel-next,.start-btn,.cc-next,.lt-next,.restart-btn,.perm-row,input,.cdot,.topbar,.navbar')) return;
    advance();
  });
  nextArrow.addEventListener('click',(e)=>{e.stopPropagation();startBgmOnce();advance();});
  document.addEventListener('keydown',(e)=>{
    if (e.key==='ArrowRight'||e.key===' '||e.key==='Enter'){ e.preventDefault(); startBgmOnce(); advance(); }
    else if (e.key==='ArrowLeft'){ e.preventDefault(); startBgmOnce(); back(); }
  });
  // 모바일 스와이프
  let tx=null;
  scene.addEventListener('touchstart',e=>{startBgmOnce();tx=e.changedTouches[0].clientX;},{passive:true});
  scene.addEventListener('touchend',e=>{
    if(tx===null)return; const dx=e.changedTouches[0].clientX-tx;
    if(Math.abs(dx)>55){ dx<0?advance():back(); } else { /* tap */ advance(); }
    tx=null;
  },{passive:true});

  brandHome.addEventListener('click',()=>go(0));

  /* ---------- 잎사귀 ---------- */
  function leaves(){
    const f=$('leafField'); if(!f) return;
    const set=['🍃','🌿','🍂'];
    const N = window.innerWidth<640?6:12;
    for(let i=0;i<N;i++){
      const el=document.createElement('span'); el.className='leaf';
      el.textContent=set[Math.floor(Math.random()*set.length)];
      el.style.left=Math.random()*100+'vw';
      el.style.fontSize=(12+Math.random()*14)+'px';
      el.style.animationDuration=(13+Math.random()*12)+'s';
      el.style.animationDelay=(-Math.random()*18)+'s';
      el.style.opacity=(0.3+Math.random()*0.3).toFixed(2);
      f.appendChild(el);
    }
  }

  /* ---------- init ---------- */
  buildDots();
  leaves();
  loadSlide(0);
})();