'use strict';
/* ============================================================
   KOSTOVSKY // CV — данные четырёх резюме и интерактивная логика
   Файл подключается с defer: DOM уже разобран.
============================================================ */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, body=document.body;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand=(a,b)=>a+Math.random()*(b-a), pick=a=>a[(Math.random()*a.length)|0];
const ROMAN=['I','II','III','IV','V','VI','VII','VIII'];

/* ---------- контент резюме ---------- */
const DATA=[
{key:'cpp',num:'01',code:'RENDER',dir:'C++ · СИСТЕМЫ',emblem:'cube',
 accent:'#e60012',accink:'#ffffff',role:'Junior C++ разработчик',tag:'Движки · графика · системный код',
 about:'Выпускник ФПМИ НГТУ (2026). Основной язык — C++17: дипломный проект — собственный 3D-движок с ECS-архитектурой, PBR-рендерингом и многопоточной подгрузкой открытого мира. Математическая база: численные методы, МКЭ, статистика. Параллельные вычисления (OpenMP, MPI), отладка под Linux (GDB). Linux — 9 лет, Git — уверенно.',
 focus:'Ищу команду, где пишут производительный код на современном C++: движки, графика, системные и высоконагруженные компоненты. Готов к предметному интервью: C++17/STL, многопоточность, алгоритмы, отладка под Linux.',
 stats:{labels:['Алгоритмы','Графика','Системы','Математика','Параллелизм','Базы данных'],values:[88,84,86,90,78,66]},
 skills:[['C++17 / STL',90],['OpenGL / GLSL',82],['Многопоточность',78],['OpenMP / MPI',72],['Linux / POSIX / GDB',85],['SQLite / PostgreSQL',66],['Git / Docker',80],['Python / C#',62]],
 projects:[
  {t:'Собственный 3D-движок',m:'Дипломный проект · НГТУ · 2025–2026',b:['Модульный движок на C++17: архитектура Entity-Component-System, физически корректный рендеринг (PBR), отсечение по пирамиде видимости.','Асинхронная подгрузка сегментов открытого мира: пул потоков, хранение чанков в SQLite3 со сжатием LZ4.','SDK проекта: редакторы карт, диалогов и заданий на Dear ImGui, JSON-сериализация состояния мира.','Методика функционального и нагрузочного тестирования движка.'],s:['C++17','OpenGL','SQLite3','LZ4','Dear ImGui','GDB']},
  {t:'Численные методы и МКЭ',m:'Курсовые · НГТУ · 2024–2025',b:['МКЭ для двумерной эллиптической краевой задачи: биквадратичные базисные функции на прямоугольниках.','МКЭ для гиперболического уравнения: трёхслойная неявная схема по времени.','Программа построения одномерных параметрических сплайнов.'],s:['C++','Численная линейная алгебра']},
  {t:'Гибридный шахматный ИИ',m:'Курс «Нейросети» · НГТУ · 2026',b:['Minimax с альфа-бета отсечением, транспозиционная таблица на хешировании Зобриста, упорядочивание ходов MVV-LVA.','CNN-оценка позиций: обучение в PyTorch, экспорт в ONNX.'],s:['C#','Python','PyTorch','ONNX']},
  {t:'Система умного дома',m:'Учебный проект · НГТУ · 2024',b:['Прошивка и отладка ESP-32, обмен через MQTT-брокер, REST API управления, WebSocket.'],s:['ESP-32','MQTT','REST','WebSocket']},
  {t:'Тимлид векторного редактора',m:'Учебный проект · НГТУ · 2026 · команда 15 человек',b:['Распределение задач, код-ревью, архитектурные решения, синхронизация процесса разработки.'],s:['C#','Avalonia','.NET 10']}],
 courses:['2021 — Программирование на C++, Computer Science Center','2025 — Индивидуальный курс Python (Stepik)','2023 — JavaScript + React с нуля (Udemy)']},
{key:'cs',num:'02',code:'SHARP',dir:'C# · .NET',emblem:'knight',
 accent:'#ffd400',accink:'#0c0c10',role:'Junior C# / .NET разработчик',tag:'Desktop · backend · архитектура',
 about:'Выпускник ФПМИ НГТУ (2026). C#/.NET: шахматный движок с ONNX-инференсом и руководство командой из 15 человек на векторном редакторе (Avalonia, .NET 10). Уверенный SQL и проектирование реляционных БД (PostgreSQL, SQLite, ADO.NET), REST API, Docker. Сильная алгоритмическая подготовка.',
 focus:'Интересны desktop- и backend-продукты на .NET: архитектура, данные, UI. Быстро вхожу в новый стек: за плечами руководство командой из 15 человек и проект на .NET 10 от постановки задач до код-ревью.',
 stats:{labels:['Алгоритмы','Desktop UI','Базы данных','Архитектура','Web / API','Лидерство'],values:[88,74,76,70,64,90]},
 skills:[['Алгоритмы и структуры данных',88],['C# / .NET 10',78],['Avalonia',68],['ADO.NET / SQL',76],['PostgreSQL / SQLite',74],['ONNX-инференс',72],['REST / Docker',70],['Git / Linux',82]],
 projects:[
  {t:'Гибридный шахматный ИИ',m:'Курс «Нейросети» · НГТУ · 2026',b:['Шахматный движок на C#: minimax с альфа-бета отсечением, транспозиционная таблица Зобриста, MVV-LVA, пакетная обработка позиций.','Обучил CNN оценки позиций на 200 000 партий Lichess (~13,2 млн позиций), экспорт в ONNX, инференс из C#.'],s:['C#','.NET','ONNX','Python','PyTorch']},
  {t:'Тимлид векторного графического редактора',m:'Учебный проект · НГТУ · 2026 · команда 15 человек',b:['Декомпозиция и распределение задач, код-ревью, архитектурные решения.','Синхронизация процесса разработки в команде из 15 человек.'],s:['C#','Avalonia','.NET 10']},
  {t:'Клиент-серверное веб-приложение',m:'Учебный проект · НГТУ · 2024–2025',b:['REST API на Node.js, проектирование схем БД PostgreSQL.','Контейнеризация сервисов в Docker Compose, работа по Scrum.'],s:['Node.js','React','PostgreSQL','Docker','Scrum']},
  {t:'Собственный 3D-движок',m:'Диплом · 2025–2026',b:['C++17, ECS, PBR, многопоточный стриминг мира (SQLite3 + LZ4) — системное программирование и оптимизация.'],s:['C++17','OpenGL','SQLite3']},
  {t:'Курсовые по МКЭ',m:'НГТУ · 2024–2025',b:['Численные методы и математическое моделирование на C++.'],s:['C++','Численные методы']}],
 courses:['2023 — JavaScript + React с нуля (Udemy)','2021 — C++, Computer Science Center','2025 — Python (Stepik)']},
{key:'adm',num:'03',code:'ROOT',dir:'LINUX · DEVOPS',emblem:'keys',
 accent:'#00a3e0',accink:'#04121c',role:'Системный администратор Linux (Junior)',tag:'Linux · сети · мониторинг',
 about:'Linux — 9 лет. Администрирую личные серверы Ubuntu: SSH, WireGuard, сетевые туннели, сервисы в Docker. Настраивал и администрировал мониторинг Zabbix. Сети: TCP/IP, DNS, MQTT, топологии в GNS3. Автоматизация на Bash и Python. Выпускник ФПМИ НГТУ (2026). Английский B2 — свободно читаю документацию.',
 focus:'Хочу расти в эксплуатации Linux-инфраструктуры: мониторинг, сети, контейнеры, автоматизация. 9 лет практики на личных серверах и инженерная база: пишу скрипты и понимаю системы изнутри.',
 stats:{labels:['Linux','Сети','Мониторинг','Контейнеры','Скрипты','Диагностика'],values:[92,78,70,72,80,76]},
 skills:[['Linux (Ubuntu)',92],['Bash',80],['SSH / WireGuard',82],['TCP/IP / DNS / GNS3',74],['Docker / Compose',72],['Zabbix',68],['PostgreSQL',64],['Python-автоматизация',70]],
 projects:[
  {t:'Мониторинг Zabbix',m:'НГТУ',b:['Развёртывание и администрирование системы мониторинга: настройка узлов, шаблонов и триггеров.'],s:['Zabbix','Linux']},
  {t:'Личная серверная инфраструктура',m:'Linux · 9 лет практики',b:['Администрирование серверов Ubuntu: обновления, upgrade между версиями дистрибутива, права доступа, сопровождение сервисов.','VPN-сервер WireGuard: маршрутизация, split tunneling, политики доступа; SSH-туннели и прокси.','Развёртывание сервисов в Docker Compose.'],s:['Ubuntu','WireGuard','SSH','Docker Compose','Bash']},
  {t:'Производственная практика',m:'НИЛ моделирования и обработки данных наукоёмких технологий · НГТУ',b:['Работа в исследовательской лаборатории: расчётные задачи и сопровождение среды.'],s:['Linux','Наукоёмкие вычисления']},
  {t:'Клиент-серверное приложение',m:'Учебный проект · 2024–2025',b:['Контейнеризация сервисов в Docker Compose, БД PostgreSQL, REST API на Node.js.'],s:['Docker Compose','PostgreSQL','Node.js']},
  {t:'IoT-система умного дома',m:'2024',b:['Сеть устройств ESP-32 через MQTT-брокер, REST API и WebSocket для управления.'],s:['MQTT','ESP-32','REST']},
  {t:'Разработка — кратко',m:'Диплом и командный проект',b:['Дипломный 3D-движок на C++17; тимлид команды из 15 человек.'],s:['C++17','Git','Лидерство']}],
 courses:['2025 — Python (Stepik)','2021 — C++, Computer Science Center','2023 — JavaScript + React (Udemy)']},
{key:'ml',num:'04',code:'ORACLE',dir:'PYTHON · ML',emblem:'constel',
 accent:'#f4efe6',accink:'#0c0c10',role:'Junior ML Engineer / Python (ML)',tag:'Данные · обучение · инференс',
 about:'Выпускник ФПМИ НГТУ (2026): численные методы, МКЭ, математическая статистика. PyTorch: обучил CNN оценки шахматных позиций на ~13,2 млн позиций из 200 000 партий Lichess, экспорт в ONNX, инференс в движке. Python, Linux, SQL, Docker; производительные части — на C++.',
 focus:'Интересны прикладные ML-задачи: обучение моделей, инференс, оптимизация. Сильная математическая база (МКЭ, статистика) и полный цикл проекта: от сбора данных до ONNX-инференса в движке.',
 stats:{labels:['Python / DL','Математика','Данные / SQL','Инженерия','Linux / Ops','Исследования'],values:[78,90,70,76,80,74]},
 skills:[['Матстатистика / линал',88],['Python',80],['PyTorch / ONNX',74],['Работа с данными',66],['SQL / PostgreSQL',70],['C++ (горячий код)',84],['Linux / Docker / Git',80],['Численные методы',82]],
 projects:[
  {t:'Гибридный шахматный ИИ',m:'Курс «Нейросети» · НГТУ · 2026',b:['Сбор и предобработка датасета: 200 000 партий Lichess, ~13,2 млн позиций — парсинг, фильтрация, кодирование.','Обучение CNN-оценки позиций на PyTorch; экспорт в ONNX, пакетный инференс из C#.','Интеграция с поиском: minimax + альфа-бета, транспозиционная таблица Зобриста, MVV-LVA.'],s:['Python','PyTorch','ONNX','C#']},
  {t:'Численные методы и МКЭ',m:'Курсовые · 2024–2025',b:['МКЭ: эллиптическая краевая задача (биквадратичные базисы), гиперболическое уравнение (неявная трёхслойная схема).','Параметрические сплайны; математическое моделирование и оптимизация на C++.'],s:['C++','МКЭ','Оптимизация']},
  {t:'Клиент-серверное приложение',m:'2024–2025',b:['Схемы БД PostgreSQL, REST API, Docker Compose — работа с данными и инфраструктурой.'],s:['PostgreSQL','REST','Docker']},
  {t:'Собственный 3D-движок',m:'Диплом · 2025–2026',b:['C++17, многопоточность, SQLite3 + LZ4 — оптимизация горячего кода и большие объёмы данных.'],s:['C++17','SQLite3','LZ4']},
  {t:'Тимлид команды из 15 человек',m:'2026',b:['Планирование, код-ревью, доведение проекта до результата.'],s:['Лидерство','Код-ревью']}],
 courses:['2025 — Индивидуальный курс Python (Stepik)','2021 — C++, Computer Science Center','2023 — JavaScript + React (Udemy)']}
];

/* ---------- состояние ---------- */
const STORE='kostovsky-cv-v3';
let active=0, sound=true;
try{
  const raw=localStorage.getItem(STORE)||localStorage.getItem('kostovsky-cv-v2');
  if(raw){const j=JSON.parse(raw); active=Math.min(3,Math.max(0,j.a|0)); sound=j.m!==false;}
}catch(e){}
function save(){try{localStorage.setItem(STORE,JSON.stringify({a:active,m:sound}));}catch(e){}}

/* ---------- высота шапки → отступы контента и якорей ---------- */
function syncNavHeight(){
  const nav=$('#topnav'); if(!nav)return;
  const h=Math.round(nav.getBoundingClientRect().height);
  root.style.setProperty('--navh',h+'px');
}

/* ---------- SVG-эмблемы версий ---------- */
function starD(cx,cy,n,ro,ri){let d='';for(let i=0;i<n*2;i++){const r=i%2?ri:ro,a=-Math.PI/2+i*Math.PI/n;
  d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1);}return d+'Z';}
function buildDefs(){
  const burst=starD(120,120,14,112,64), st5=starD(0,0,5,46,19);
  const KN='M84 178 h84 v-14 h-10 c6 -26 -2 -46 -18 -60 c-5 -4 -8 -9 -8 -15 l10 -16 -13 -3 -6 -12 -9 9 c-17 3 -29 15 -33 31 l-10 20 13 6 9 -9 c3 9 9 15 16 19 c-10 6 -16 13 -18 20 h-7 z';
  $('#defs').innerHTML=`<svg width="0" height="0" style="position:absolute"><defs>
  <pattern id="ht" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.5" fill="#f4efe6" opacity=".22"/></pattern>
  <symbol id="p-star" viewBox="-50 -50 100 100"><path d="${st5}"/></symbol>
  <symbol id="p-burst" viewBox="0 0 240 240"><path d="${burst}"/></symbol>
  <symbol id="em-cube" viewBox="0 0 240 240">
    <path d="${burst}" fill="currentColor" opacity=".92"/><circle cx="120" cy="120" r="74" fill="#0b0b10"/><circle cx="120" cy="120" r="74" fill="url(#ht)"/>
    <g stroke="currentColor" fill="none" stroke-linejoin="round">
      <path d="M120 58 L172 88 V152 L120 182 L68 152 V88 Z" stroke-width="11" opacity=".35"/>
      <path d="M120 58 L172 88 V152 L120 182 L68 152 V88 Z" stroke-width="5"/>
      <path d="M120 120 L172 88 M120 120 L120 182 M120 120 L68 88" stroke-width="4"/></g>
    <use href="#p-star" x="152" y="28" width="34" height="34" fill="#f4efe6"/><use href="#p-star" x="46" y="176" width="26" height="26" fill="#f4efe6"/>
  </symbol>
  <symbol id="em-knight" viewBox="0 0 240 240">
    <path d="${burst}" fill="currentColor" opacity=".92"/><circle cx="120" cy="120" r="74" fill="#0b0b10"/><circle cx="120" cy="120" r="74" fill="url(#ht)"/>
    <path d="${KN}" fill="currentColor" opacity=".55" transform="translate(6 6)"/>
    <path d="${KN}" fill="#f4efe6" stroke="#0b0b10" stroke-width="3"/><circle cx="117" cy="84" r="3.4" fill="#0b0b10"/>
    <path d="M140 104 l9 6 -7 6 9 6 -7 6 9 6" stroke="currentColor" stroke-width="4" fill="none"/>
    <use href="#p-star" x="160" y="40" width="30" height="30" fill="#f4efe6"/>
  </symbol>
  <symbol id="em-keys" viewBox="0 0 240 240">
    <path d="${burst}" fill="currentColor" opacity=".92"/><circle cx="120" cy="120" r="74" fill="#0b0b10"/><circle cx="120" cy="120" r="74" fill="url(#ht)"/>
    <path d="M52 160 h34 l12 -12 h28 l10 10 h40" stroke="currentColor" stroke-width="3.5" fill="none" opacity=".85"/>
    <circle cx="86" cy="160" r="4" fill="currentColor"/><circle cx="126" cy="148" r="4" fill="currentColor"/><circle cx="176" cy="158" r="4" fill="currentColor"/>
    <circle cx="120" cy="92" r="26" fill="none" stroke="#f4efe6" stroke-width="6"/>
    <path d="M100 76 A26 26 0 0 1 140 76" stroke="currentColor" stroke-width="6" fill="none"/>
    <g stroke="#f4efe6" stroke-width="5" fill="none" stroke-linecap="round"><circle cx="106" cy="130" r="8"/><path d="M106 138 V174 M106 168 h9 M106 158 h7"/></g>
    <g stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"><circle cx="136" cy="128" r="7"/><path d="M136 135 V166 M136 160 h8"/></g>
    <use href="#p-star" x="52" y="46" width="26" height="26" fill="#f4efe6"/>
  </symbol>
  <symbol id="em-constel" viewBox="0 0 240 240">
    <path d="${burst}" fill="currentColor" opacity=".45"/><circle cx="120" cy="120" r="74" fill="#0b0b10"/><circle cx="120" cy="120" r="74" fill="url(#ht)"/>
    <path d="M70 84 L112 62 L162 74 L182 112 L152 152 L98 162 L68 126 Z M112 62 L124 112 L152 152 M124 112 L68 126 M124 112 L182 112" stroke="#f4efe6" stroke-width="2" fill="none" opacity=".8"/>
    <g fill="#f4efe6"><circle cx="70" cy="84" r="4"/><circle cx="112" cy="62" r="4"/><circle cx="182" cy="112" r="4"/><circle cx="152" cy="152" r="4"/><circle cx="68" cy="126" r="4"/><circle cx="124" cy="112" r="4.5"/></g>
    <circle cx="162" cy="74" r="4.5" fill="#e60012"/><circle cx="98" cy="162" r="4.5" fill="#e60012"/>
    <use href="#p-star" x="118" y="42" width="64" height="64" fill="currentColor" stroke="#0b0b10" stroke-width="2"/>
    <use href="#p-star" x="50" y="150" width="22" height="22" fill="#e60012"/>
  </symbol></defs></svg>`;
}
function setUse(el,id){el.setAttribute('href',id);el.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',id);}

/* ---------- селектор версий ---------- */
function buildSelector(){
  $('#selector').innerHTML=DATA.map((d,i)=>`
  <button class="pcard rv" role="tab" data-i="${i}" aria-pressed="false" aria-label="Версия ${d.num}: ${d.role}" style="--acc:${d.accent};--accink:${d.accink}">
    <span class="pnum" aria-hidden="true">${d.num}</span>
    <svg class="pem" style="color:${d.accent}" viewBox="0 0 240 240" aria-hidden="true"><use href="#em-${d.emblem}"/></svg>
    <span class="pcode">${d.code}</span>
    <span class="pver">${d.dir}</span>
    <span class="prole">${d.role}</span>
    <span class="ptag">${d.tag}</span>
    <span class="pactive" aria-hidden="true">ВЫБРАНО ★</span>
  </button>`).join('');
}

/* ---------- гексагональная диаграмма навыков ---------- */
const NS='http://www.w3.org/2000/svg', CX=180, CY=168, RR=106;
let rPoly,rDots=[],rVals=[],rLabs=[],cur=[0,0,0,0,0,0],tgt=[0,0,0,0,0,0];
const ang=i=>(-90+i*60)*Math.PI/180;
const pt=(i,r)=>[CX+r*Math.cos(ang(i)),CY+r*Math.sin(ang(i))];
function mk(tag,attrs,parent){const el=document.createElementNS(NS,tag);
  for(const k in attrs)el.setAttribute(k,attrs[k]); parent.appendChild(el); return el;}
function buildRadar(){
  const svg=$('#radar');
  [20,40,60,80,100].forEach(l=>{
    mk('polygon',{points:[0,1,2,3,4,5].map(i=>pt(i,RR*l/100).map(v=>v.toFixed(1)).join(',')).join(' '),
      fill:'none',stroke:'rgba(244,239,230,'+(l===100?'.3':'.13')+')','stroke-width':1},svg);});
  for(let i=0;i<6;i++){const p=pt(i,RR);
    mk('line',{x1:CX,y1:CY,x2:p[0],y2:p[1],stroke:'rgba(244,239,230,.1)'},svg);}
  rPoly=mk('polygon',{points:'',fill:'var(--main)','fill-opacity':.5,stroke:'var(--pop)','stroke-width':2.5,
    style:'filter:drop-shadow(0 0 calc(8px * var(--glow)) var(--main))'},svg);
  for(let i=0;i<6;i++){
    rDots.push(mk('circle',{r:4,fill:'var(--pop)',stroke:'var(--ink)','stroke-width':1.5},svg));
    rVals.push(mk('text',{class:'rval','text-anchor':'middle'},svg));
    const lp=pt(i,RR+30), t=mk('text',{class:'rlab','text-anchor':'middle',x:lp[0],y:lp[1]+(i===0?-2:i===3?10:4)},svg);
    rLabs.push(t);
  }
}
function setRadar(d){for(let i=0;i<6;i++)rLabs[i].textContent=d.stats.labels[i]; tgt=d.stats.values.slice();}
function radarTick(dt){
  const k=Math.min(1,dt*5*(RM?20:1));
  let pts='';
  for(let i=0;i<6;i++){
    cur[i]+=(tgt[i]-cur[i])*k;
    const p=pt(i,RR*cur[i]/100); pts+=p[0].toFixed(1)+','+p[1].toFixed(1)+' ';
    rDots[i].setAttribute('cx',p[0]); rDots[i].setAttribute('cy',p[1]);
    const vp=pt(i,RR*cur[i]/100+16);
    rVals[i].setAttribute('x',vp[0]); rVals[i].setAttribute('y',vp[1]+4);
    rVals[i].textContent=Math.round(cur[i]);
  }
  rPoly.setAttribute('points',pts);
}

/* ---------- рендер активного резюме ---------- */
const rank=v=>v>=85?'S':v>=72?'A':v>=60?'B':'C';
function renderResume(i,anim){
  active=i; const d=DATA[i];
  $('#r-head').innerHTML=`
    <div class="sh-left" style="--acc:${d.accent}"><span class="sh-num">${d.num}</span>
      <div><div class="sh-code">${d.code}</div><div class="sh-dir">ВЕРСИЯ ${d.num} · ${d.dir}</div></div></div>
    <div class="sh-right"><div class="sh-role">${d.role}</div><div class="sh-tag">${d.tag}</div></div>`;
  $('#r-about').textContent=d.about;
  $('#r-focus').innerHTML='<b>ФОКУС //</b> '+d.focus;
  $('#bars').innerHTML=d.skills.map(([n,v])=>{const r=rank(v);return `
    <div class="bar"><div class="bar-top"><span>${n}</span><b class="rk rk-${r}">${r}</b></div>
    <div class="bar-track"><i class="bar-fill f-${r}" style="--w:${v}%"></i></div></div>`;}).join('');
  $('#projects').innerHTML=d.projects.map((p,k)=>`
    <article class="proj rv" style="--acc:${d.accent}">
      <div class="proj-idx">${ROMAN[k]}.</div>
      <div><h4>${p.t}</h4><div class="proj-meta">${p.m}</div>
      <ul>${p.b.map(x=>'<li>'+x+'</li>').join('')}</ul>
      <div class="chips">${p.s.map(x=>'<span>'+x+'</span>').join('')}</div></div>
    </article>`).join('');
  $('#courses').innerHTML=d.courses.map(c=>'<li>'+c+'</li>').join('');
  setRadar(d);
  setUse($('#heroUse'),'#em-'+d.emblem); $('#heroEm').style.color=d.accent;
  $('#heroCode').textContent=d.code; $('#heroNum').textContent=d.num;
  $('#heroChip').textContent='ВЕРСИЯ '+d.num+' · '+d.dir;
  const ha=$('#heroArt'); ha.classList.remove('pop'); void ha.offsetWidth; ha.classList.add('pop');
  $$('.pcard').forEach((c,k)=>{c.classList.toggle('active',k===i); c.setAttribute('aria-pressed',String(k===i));});
  document.title='Версия '+d.num+' · '+d.code+' — Костовский Владимир · резюме';
  buildPrint(); watch($('#resumes')); save();
  if(anim){cutin(d); whoosh(); selectSfx();}
}

/* ---------- кат-ин смены версии ---------- */
let cutT=0;
function cutin(d){
  const el=$('#cutin');
  $('#ciCode').textContent=d.code; $('#ciSub').textContent='ВЕРСИЯ '+d.num+' · '+d.dir;
  setUse($('#ciUse'),'#em-'+d.emblem); $('#ciEm').style.color=d.accent;
  el.classList.remove('play'); void el.offsetWidth; el.classList.add('play');
  clearTimeout(cutT); cutT=setTimeout(()=>el.classList.remove('play'),RM?220:840);
}

/* ---------- фоновые частицы ---------- */
const cv=$('#fx'), cx2=cv.getContext('2d');
const DPR=Math.min(window.devicePixelRatio||1,1.75);
const PAL=['#e60012','#ffd400','#f4efe6'];
let W=0,H=0,P=[];
const USTAR=[]; for(let i=0;i<10;i++){const r=i%2?0.42:1,a=-Math.PI/2+i*Math.PI/5;USTAR.push([Math.cos(a)*r,Math.sin(a)*r]);}
function resize(){W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cx2.setTransform(DPR,0,0,DPR,0,0);syncNavHeight();}
function spawn(){return{x:rand(0,W),y:rand(0,H),t:pick(['dot','dot','star','shard']),s:rand(2,7),
  vx:rand(-14,14),vy:rand(-24,-6),rot:rand(0,6.28),vr:rand(-.6,.6),ci:(Math.random()*3)|0,a:rand(.14,.45)};}
function ensureParticles(n){while(P.length<n)P.push(spawn()); if(P.length>n)P.length=n;}
function stepDraw(dt){
  cx2.clearRect(0,0,W,H);
  const mul=RM?0:1;
  for(const p of P){
    p.x+=p.vx*dt*mul; p.y+=p.vy*dt*mul; p.rot+=p.vr*dt*mul;
    if(p.y<-24)p.y=H+20; if(p.y>H+24)p.y=-20; if(p.x<-24)p.x=W+20; if(p.x>W+24)p.x=-20;
    cx2.globalAlpha=p.a; cx2.fillStyle=PAL[p.ci];
    if(p.t==='dot'){cx2.beginPath();cx2.arc(p.x,p.y,p.s*.5,0,6.283);cx2.fill();}
    else{cx2.save();cx2.translate(p.x,p.y);cx2.rotate(p.rot);cx2.beginPath();
      if(p.t==='star'){const s=p.s*1.5;cx2.moveTo(USTAR[0][0]*s,USTAR[0][1]*s);
        for(let i=1;i<10;i++)cx2.lineTo(USTAR[i][0]*s,USTAR[i][1]*s);}
      else{const s=p.s*1.7;cx2.moveTo(-s,s*.35);cx2.lineTo(s,0);cx2.lineTo(-s*.4,-s*.35);}
      cx2.closePath();cx2.fill();cx2.restore();}
  }
  cx2.globalAlpha=1;
}
let last=performance.now();
function frame(t){const dt=Math.min(.05,(t-last)/1000)||0; last=t;
  if(!document.hidden){stepDraw(dt); radarTick(dt);} requestAnimationFrame(frame);}

/* ============================================================
   ЗВУК: джазовый луп + эффекты.
   Автозапуск: браузер не даёт играть звук без касания, поэтому
   пробуем сразу (сработает, если сайт уже разрешён), а затем
   стартуем на ПЕРВОМ же жесте — клик, тап, клавиша, колесо или
   скролл, а не только на pointerdown.
============================================================ */
let AC=null,master,musicG,sfxG,noiseBuf,mTimer=null,nextT=0,barI=0,beatI=0;
let audioBlocked=false, hintTimer=0;
const ROOTS=[73.42,98,65.41,55];
const CHORDS=[[146.83,174.61,220,261.63],[196,246.94,293.66,349.23],[130.81,164.81,196,246.94],[110,164.81,220,261.63]];
function initAudio(){
  if(AC)return;
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return;
  try{
    AC=new Ctx();
    master=AC.createGain(); master.gain.value=sound?0.85:0; master.connect(AC.destination);
    musicG=AC.createGain(); musicG.gain.value=.16; musicG.connect(master);
    sfxG=AC.createGain(); sfxG.gain.value=.5; sfxG.connect(master);
    noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
    const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    AC.onstatechange=()=>{if(AC&&AC.state==='running'){audioBlocked=false; if(sound)startMusic();} updateSoundUI();};
    updateSoundUI();
  }catch(e){AC=null;}
}
/* Автозапуск: если браузер разрешает звук, контекст создаётся сразу в
   состоянии running — тогда просто включаем луп. Если он suspended,
   звук без жеста не разрешён: не дёргаем resume() (это лишнее
   предупреждение в консоли), а ждём первого действия пользователя. */
function tryAutostart(){
  if(!sound)return;
  initAudio();
  if(!AC)return;
  if(AC.state==='running'){audioBlocked=false; startMusic(); updateSoundUI(); return;}
  audioBlocked=true;
  updateSoundUI();
}
function gesture(){
  if(!AC)initAudio();
  if(!AC)return;
  if(AC.state==='suspended')AC.resume().then(()=>{ audioBlocked=false; if(sound)startMusic(); updateSoundUI(); }).catch(()=>{});
  else if(!mTimer&&sound){audioBlocked=false; startMusic(); updateSoundUI();}
  if(!audioBlocked)hideHint();
}
function tone(f,t,d,type,g,dest){const o=AC.createOscillator(),v=AC.createGain();
  o.type=type;o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.012);
  v.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(v);v.connect(dest||sfxG);o.start(t);o.stop(t+d+.05);}
function noiseHit(t,f,type,d,g){const s=AC.createBufferSource();s.buffer=noiseBuf;
  const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;const v=AC.createGain();
  v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0008,t+d);
  s.connect(fl);fl.connect(v);v.connect(musicG);s.start(t);s.stop(t+d+.02);}
function chord(fs,t,d,g){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1300;lp.connect(musicG);
  fs.forEach((f,i)=>{const o=AC.createOscillator(),v=AC.createGain();o.type='triangle';o.frequency.value=f;
    o.detune.value=(i-1)*4;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.01);
    v.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(v);v.connect(lp);o.start(t);o.stop(t+d+.05);});}
function playBeat(b,beat,t,spb){
  const sw=spb*.66;
  noiseHit(t,7000,'highpass',.05,.05); noiseHit(t+sw,8000,'highpass',.035,.032);
  if(beat===1||beat===3)noiseHit(t,1800,'bandpass',.08,.05);
  const root=ROOTS[b];
  if(beat===0){tone(root,t,.5,'triangle',.24,musicG);tone(55,t,.12,'sine',.16,musicG);}
  if(beat===2)tone(root*1.5,t,.42,'triangle',.2,musicG);
  if(beat===3)tone(ROOTS[(b+1)%4]*.9439,t+sw,.2,'triangle',.15,musicG);
  if(beat===1)chord(CHORDS[b],t+sw,.3,.055);
  if(beat===3)chord(CHORDS[b],t,.26,.05);
}
function sched(){if(!AC)return;const spb=60/92;
  /* после сворачивания вкладки часы AudioContext «замирают»: если nextT
     остался в прошлом, сбрасываем его — иначе пачка нот бьёт залпом */
  if(nextT<AC.currentTime)nextT=AC.currentTime+.05;
  while(nextT<AC.currentTime+.28){playBeat(barI,beatI,nextT,spb);
    beatI++; if(beatI===4){beatI=0;barI=(barI+1)%4;} nextT+=spb;}}
function startMusic(){if(!AC||mTimer||!sound)return;nextT=AC.currentTime+.08;barI=0;beatI=0;mTimer=setInterval(sched,90);}
function stopMusic(){if(mTimer){clearInterval(mTimer);mTimer=null;}}
function tickSfx(){if(!AC||!sound)return;const n=performance.now();if(n-tickSfx.last<70)return;tickSfx.last=n;
  tone(1700,AC.currentTime,.045,'square',.05);} tickSfx.last=0;
function selectSfx(){if(!AC||!sound)return;const t=AC.currentTime;tone(523.25,t,.09,'square',.09);tone(784,t+.07,.12,'square',.09);}
function okSfx(){if(!AC||!sound)return;const t=AC.currentTime;[660,880,1320].forEach((f,i)=>tone(f,t+i*.07,.1,'square',.07));}
function whoosh(){if(!AC||!sound)return;const t=AC.currentTime;
  const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;
  const fl=AC.createBiquadFilter();fl.type='bandpass';fl.Q.value=1.2;
  fl.frequency.setValueAtTime(300,t);fl.frequency.exponentialRampToValueAtTime(3200,t+.28);
  const v=AC.createGain();v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.3,t+.06);
  v.gain.exponentialRampToValueAtTime(.0008,t+.34);
  s.connect(fl);fl.connect(v);v.connect(sfxG);s.start(t);s.stop(t+.4);}
function muteToggle(){sound=!sound;
  if(!sound){stopMusic(); if(AC&&master)master.gain.setTargetAtTime(0,AC.currentTime,.02);}
  else{
    initAudio();
    if(AC){
      if(master)master.gain.setTargetAtTime(.85,AC.currentTime,.02);
      const go=()=>{ if(AC.state==='running'){audioBlocked=false; startMusic();} updateSoundUI(); };
      AC.state==='suspended' ? AC.resume().then(go).catch(()=>{audioBlocked=true;updateSoundUI();}) : go();
    }
  }
  updateSoundUI(); save(); showHint(); toast(sound?'ЗВУК ВКЛЮЧЁН':'ЗВУК ВЫКЛЮЧЕН');}
function updateSoundUI(){
  const btn=$('#sndBtn');
  btn.setAttribute('aria-pressed',String(sound));
  $('#sndLbl').textContent=sound?'ЗВУК ВКЛ':'ЗВУК ВЫКЛ';
  const running=!!(sound&&AC&&AC.state==='running'&&mTimer);
  body.classList.toggle('audio-on',running);
  body.classList.toggle('audio-pending',!!(sound&&!running));
  btn.title=sound
    ? (running?'Звук включён: джазовый луп и эффекты (клавиша M)'
             :'Звук включён, но браузер ждёт касания — нажмите в любом месте')
    : 'Звук выключен (клавиша M)';
  btn.setAttribute('aria-label',sound?'Выключить звук (M)':'Включить звук (M)');
  /* подсказка больше не нужна, как только музыка заиграла */
  if(running)hideHint();
}

/* подсказка «нажмите, чтобы включить музыку» — появляется только если
   браузер заблокировал автозапуск, и исчезает после старта */
function ensureHint(){
  if($('#sndHint'))return;
  const b=document.createElement('button');
  b.id='sndHint'; b.type='button'; b.hidden=true;
  b.innerHTML='<span>♪</span> Включить музыку';
  b.addEventListener('click',()=>{sound=true;gesture();updateSoundUI();save();});
  document.body.appendChild(b);
}
function showHint(){
  ensureHint(); const h=$('#sndHint'); if(!h)return;
  clearTimeout(hintTimer);
  if(sound&&!body.classList.contains('audio-on')){
    h.hidden=false; requestAnimationFrame(()=>h.classList.add('show'));
  } else hideHint();
}
function hideHint(){const h=$('#sndHint'); if(!h)return; h.classList.remove('show');
  clearTimeout(hintTimer); hintTimer=setTimeout(()=>{if(h&&!h.classList.contains('show'))h.hidden=true;},260);}

/* ---------- тост, копирование, vCard, печать ---------- */
let toastT=0;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),1800);}
function fallbackCopy(v,done){try{const ta=document.createElement('textarea');ta.value=v;
  ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();
  document.execCommand('copy');ta.remove();done();}catch(e){toast(v);}}
function copyValue(v,msg){const done=()=>{toast(msg);okSfx();};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(done).catch(()=>fallbackCopy(v,done));
  else fallbackCopy(v,done);}
function buildPlain(){
  const d=DATA[active], L=[];
  L.push('КОСТОВСКИЙ ВЛАДИМИР ИГОРЕВИЧ', d.role,
    'Новосибирск · +7 (995) 422-44-22 · vladimirkostovsky@yandex.ru · Telegram: @vkostovsky · github.com/oeiru','',
    'О СЕБЕ', d.about, '', 'ФОКУС', d.focus, '', 'ОПЫТ И ПРОЕКТЫ');
  d.projects.forEach(p=>{L.push(p.t+' — '+p.m); p.b.forEach(x=>L.push('• '+x));
    L.push('Стек: '+p.s.join(', '),'');});
  L.push('НАВЫКИ', d.skills.map(s=>s[0]).join(' · '), '',
    'ОБРАЗОВАНИЕ',
    'НГТУ, ФПМИ, «Компьютерное моделирование и информационные технологии», бакалавриат, 2021–2026.',
    'ЗФТШ при МФТИ (математика, физика), 2019–2021.', '', 'КУРСЫ');
  d.courses.forEach(c=>L.push(c));
  L.push('', 'ДОСТИЖЕНИЯ И ЯЗЫКИ',
    'Цифровой паспорт компетенций; Госуслуги: матстатистика, алгоритмы и структуры данных, Linux, Git, Docker.',
    '2021 — 1-е место, вузовский конкурс машин Голдберга.',
    'Английский — B2 · Русский — родной.');
  return L.join('\n');
}
function downloadVcf(){
  const vcf=['BEGIN:VCARD','VERSION:3.0','N:Костовский;Владимир;Игоревич;;',
    'FN:Костовский Владимир Игоревич','TITLE:Прикладной программист',
    'TEL;TYPE=CELL:+79954224422','EMAIL:vladimirkostovsky@yandex.ru',
    'URL:https://github.com/oeiru','URL:https://t.me/vkostovsky',
    'ADR;TYPE=HOME:;;;Новосибирск;;;Россия',
    'NOTE:Junior-разработчик: C++ / C# .NET / Linux / Python ML','END:VCARD'].join('\r\n');
  const blob=new Blob([vcf],{type:'text/vcard;charset=utf-8'});
  const url=URL.createObjectURL(blob), a=document.createElement('a');
  a.href=url; a.download='Kostovsky_Vladimir.vcf'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  toast('КОНТАКТ СОХРАНЁН (.VCF)'); okSfx();
}
function buildPrint(){
  const d=DATA[active];
  $('#print-sheet').innerHTML=`<h1>Костовский Владимир Игоревич</h1>
  <p class="pp-role">${d.role}</p>
  <p class="pp-c">Новосибирск · +7 (995) 422-44-22 · vladimirkostovsky@yandex.ru · Telegram: @vkostovsky · github.com/oeiru</p>
  <h2>О себе</h2><p>${d.about}</p><p class="pp-s">${d.focus}</p>
  <h2>Опыт и проекты</h2>`+d.projects.map(p=>`<h3>${p.t} — ${p.m}</h3><ul>${p.b.map(x=>'<li>'+x+'</li>').join('')}</ul><p class="pp-s">Стек: ${p.s.join(', ')}</p>`).join('')+
  `<h2>Навыки</h2><p>${d.skills.map(s=>s[0]).join(' · ')}</p>
  <h2>Образование</h2><p>НГТУ, ФПМИ, «Компьютерное моделирование и информационные технологии», бакалавриат, 2021–2026. ЗФТШ при МФТИ (математика, физика), 2019–2021.</p>
  <h2>Курсы и достижения</h2><ul>${d.courses.map(c=>'<li>'+c+'</li>').join('')}
  <li>Цифровой паспорт компетенций; IT-компетенции подтверждены на Госуслугах: матстатистика, алгоритмы и структуры данных, Linux, Git, Docker.</li>
  <li>2021 — 1-е место, вузовский конкурс машин Голдберга. Английский — B2, русский — родной.</li></ul>`;
}
function doPrint(){
  /* на мобильных печать/PDF-диалог берёт время: даём тост-подсказку */
  buildPrint();
  const go=()=>window.print();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(go,30));
  else setTimeout(go,30);
}

/* ---------- появление блоков и активный пункт навигации ---------- */
let io=null;
if('IntersectionObserver' in window){
  io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){
    const d=+x.target.dataset.d||0; setTimeout(()=>x.target.classList.add('in'),RM?0:d); io.unobserve(x.target);}}),{threshold:.1});
}
function watch(scope){
  scope.querySelectorAll('.rv:not(.in)').forEach((el,k)=>{
    if(io){el.dataset.d=Math.min(k*60,360);io.observe(el);}else el.classList.add('in');});
}
function initNav(){
  if(!('IntersectionObserver' in window))return;
  const no=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){
    $$('.nlink').forEach(a=>a.classList.toggle('on',a.dataset.nav===x.target.id));}}),
    {rootMargin:'-40% 0px -55% 0px'});
  ['profile','resumes','contact'].forEach(id=>{const el=document.getElementById(id); if(el)no.observe(el);});
}

/* ---------- заголовок визитки ---------- */
function buildRansom(){
  const words='ОТКРЫТ К ПРЕДЛОЖЕНИЯМ'.split(' ');
  let ci=0;
  $('#ransom').innerHTML=words.map(w=>'<span class="rw">'+[...w].map(ch=>
    `<span class="rl${(ci++)%5}">${ch}</span>`).join('')+'</span>').join('');
  fitRansom();
}
/* самое длинное слово не должно вылезать за карточку на узких экранах:
   подгоняем кегль по фактической ширине */
function fitRansom(){
  const box=$('#ransom'); if(!box)return;
  const words=[...box.querySelectorAll('.rw')]; if(!words.length)return;
  box.style.fontSize='';
  const avail=box.clientWidth;
  const widest=Math.max(...words.map(w=>w.scrollWidth));
  if(!avail||!widest)return;
  if(widest>avail*0.97){
    const base=parseFloat(getComputedStyle(box).fontSize)||18;
    box.style.fontSize=Math.max(10,Math.floor(base*avail*0.97/widest))+'px';
  }
}

/* ---------- события ---------- */
function wire(){
  $('#selector').addEventListener('click',e=>{const c=e.target.closest('.pcard');if(c)renderResume(+c.dataset.i,true);});
  $('#selector').addEventListener('mouseover',e=>{const c=e.target.closest('.pcard');
    if(c&&!(e.relatedTarget&&c.contains(e.relatedTarget)))tickSfx();});
  $('#nextResume').addEventListener('click',()=>renderResume((active+1)%4,true));
  $('#copyText').addEventListener('click',()=>copyValue(buildPlain(),'РЕЗЮМЕ СКОПИРОВАНО ТЕКСТОМ'));
  $('#vcfBtn').addEventListener('click',downloadVcf);
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-print]')){doPrint();return;}
    const c=e.target.closest('[data-copy]');
    if(c)copyValue(c.dataset.copy,'СКОПИРОВАНО: '+c.dataset.copy);});
  $('#sndBtn').addEventListener('click',()=>{initAudio();muteToggle();});
  window.addEventListener('keydown',e=>{
    gesture();
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    const tag=(e.target.tagName||'').toUpperCase();
    if(tag==='INPUT'||tag==='TEXTAREA')return;
    if(e.key>='1'&&e.key<='4')renderResume(+e.key-1,true);
    if(e.key==='m'||e.key==='M'||e.key==='ь'||e.key==='Ь')muteToggle();});
  window.addEventListener('resize',()=>{resize();clearTimeout(fitRansom.t);fitRansom.t=setTimeout(fitRansom,120);});
  if(window.visualViewport)visualViewport.addEventListener('resize',syncNavHeight);
  window.addEventListener('orientationchange',()=>setTimeout(syncNavHeight,150));
  window.addEventListener('beforeprint',buildPrint);
  document.addEventListener('visibilitychange',()=>{if(!AC)return;
    if(document.hidden){AC.suspend().catch(()=>{}); stopMusic();}
    else if(sound)AC.resume().then(()=>{startMusic();updateSoundUI();}).catch(()=>{});});
}

/* первый жест — на любом событии; capture, чтобы сработало раньше
   обработчиков страницы */
function unlockAudio(){
  const evs=['pointerdown','pointerup','mousedown','touchstart','touchend','keydown','wheel','scroll'];
  const once=()=>{gesture(); evs.forEach(t=>window.removeEventListener(t,once,true));};
  evs.forEach(t=>window.addEventListener(t,once,{capture:true,passive:true}));
}

/* ---------- старт ---------- */
function boot(){
  buildDefs(); buildSelector(); buildRansom(); buildRadar();
  resize(); ensureParticles(70); renderResume(active,false);
  watch(document); initNav(); wire(); updateSoundUI();

  /* автозапуск музыки: сразу пробуем, а если браузер запретил —
     вешаем «первый жест» и показываем подсказку */
  tryAutostart();
  unlockAudio();
  setTimeout(()=>{ if(sound&&!body.classList.contains('audio-on')){showHint();} },900);

  requestAnimationFrame(frame);
  const bootOff=()=>{const b=$('#boot');if(!b)return;b.classList.add('off');setTimeout(()=>b.remove(),600);};
  if(document.readyState==='complete')setTimeout(bootOff,350);
  else window.addEventListener('load',()=>setTimeout(bootOff,350));
  setTimeout(bootOff,1800);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
else boot();
