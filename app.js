
'use strict';
const ROUTINE = [{"id":"P01","dia":"Lunes","sesion":"PUSH","ejercicio":"Press inclinado en Dual Tower Smith","series":3,"min":6,"max":8,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Pecho superior, tríceps","maquina":"Dual Tower Smith","notas":"CORRECCIÓN: máquina roja Taurus confirmada; anota kg por lado."},{"id":"P02","dia":"Lunes","sesion":"PUSH","ejercicio":"Press plano con mancuernas","series":2,"min":8,"max":12,"rirMin":1,"rirMax":2,"descanso":"2–3 min","musculos":"Pecho","maquina":"Mancuernas y banco","notas":"Anota kg de CADA mancuerna."},{"id":"P03","dia":"Lunes","sesion":"PUSH","ejercicio":"Aperturas en polea","series":2,"min":12,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Pecho","maquina":"Poleas","notas":"Misma altura de poleas cada semana."},{"id":"P04","dia":"Lunes","sesion":"PUSH","ejercicio":"Press de hombros en máquina","series":2,"min":8,"max":12,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Hombros y tríceps","maquina":"Máquina","notas":"Ajusta asiento y trayectoria cómoda."},{"id":"P05","dia":"Lunes","sesion":"PUSH","ejercicio":"Elevaciones laterales en polea","series":3,"min":12,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Deltoides laterales","maquina":"Polea","notas":"Anota peso de una polea por brazo."},{"id":"P06","dia":"Lunes","sesion":"PUSH","ejercicio":"Extensión de tríceps sobre la cabeza","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Tríceps","maquina":"Polea","notas":"Controla la fase de estiramiento."},{"id":"T01","dia":"Martes","sesion":"PULL","ejercicio":"Dominadas lastradas / asistidas","series":3,"min":5,"max":8,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Dorsales, bíceps","maquina":"Barra o asistencia","notas":"Lastre +kg; asistencia -kg; sin lastre = 0 kg."},{"id":"T02","dia":"Martes","sesion":"PULL","ejercicio":"Remo con pecho apoyado","series":3,"min":8,"max":12,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Espalda media y dorsales","maquina":"Row dorada","notas":"Máquina Row dorada validada; conserva la misma variante."},{"id":"T03","dia":"Martes","sesion":"PULL","ejercicio":"Jalón unilateral en polea","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Dorsales","maquina":"Polea","notas":"Registra carga por brazo."},{"id":"T04","dia":"Martes","sesion":"PULL","ejercicio":"Aperturas inversas en máquina","series":2,"min":12,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Deltoides posteriores","maquina":"Reverse pec deck","notas":"Mismo ajuste de asiento."},{"id":"T05","dia":"Martes","sesion":"PULL","ejercicio":"Curl inclinado con mancuernas","series":2,"min":8,"max":12,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Bíceps","maquina":"Banco inclinado y mancuernas","notas":"Anota kg de CADA mancuerna."},{"id":"T06","dia":"Martes","sesion":"PULL","ejercicio":"Curl martillo","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Braquial y antebrazo","maquina":"Mancuernas","notas":"Agarre neutro; sin impulso."},{"id":"L01","dia":"Miércoles","sesion":"LEGS","ejercicio":"Sentadilla hack","series":3,"min":6,"max":10,"rirMin":2,"rirMax":3,"descanso":"2–3 min","musculos":"Cuádriceps y glúteos","maquina":"Hack squat","notas":"Anota discos añadidos, de forma consistente."},{"id":"L02","dia":"Miércoles","sesion":"LEGS","ejercicio":"Peso muerto rumano","series":3,"min":8,"max":10,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Isquiotibiales y glúteos","maquina":"Barra recta","notas":"Anota carga TOTAL con barra; bisagra de cadera."},{"id":"L03","dia":"Miércoles","sesion":"LEGS","ejercicio":"Prensa de piernas","series":2,"min":10,"max":15,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Cuádriceps y glúteos","maquina":"Prensa","notas":"Registra discos añadidos, sin cambiar convención."},{"id":"L04","dia":"Miércoles","sesion":"LEGS","ejercicio":"Curl femoral sentado","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Isquiotibiales","maquina":"Máquina","notas":"Controla el descenso."},{"id":"L05","dia":"Miércoles","sesion":"LEGS","ejercicio":"Extensión de cuádriceps","series":2,"min":12,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Cuádriceps","maquina":"Máquina","notas":"No impulses la carga."},{"id":"L06","dia":"Miércoles","sesion":"LEGS","ejercicio":"Gemelos de pie","series":3,"min":8,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Pantorrillas","maquina":"Máquina","notas":"Amplitud cómoda y controlada."},{"id":"L07","dia":"Miércoles","sesion":"LEGS","ejercicio":"Crunch abdominal en polea","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Abdomen","maquina":"Polea","notas":"Flexiona el tronco, no solo la cadera."},{"id":"U01","dia":"Jueves","sesion":"UPPER","ejercicio":"Press horizontal en máquina","series":2,"min":8,"max":12,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Pecho y tríceps","maquina":"Chest Press","notas":"Usa Chest Press normal; Wide como alternativa."},{"id":"U02","dia":"Jueves","sesion":"UPPER","ejercicio":"Remo sentado en polea","series":2,"min":8,"max":12,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Espalda","maquina":"Polea baja","notas":"Tira con los codos sin balancearte."},{"id":"U03","dia":"Jueves","sesion":"UPPER","ejercicio":"Press inclinado en máquina","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"2–3 min","musculos":"Pecho superior","maquina":"Incline Chest Press","notas":"Mantener variante del jueves."},{"id":"U04","dia":"Jueves","sesion":"UPPER","ejercicio":"Jalón al pecho neutro","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"2–3 min","musculos":"Dorsales","maquina":"Polea alta","notas":"Pulldown Machine vertical si está ocupada."},{"id":"U05","dia":"Jueves","sesion":"UPPER","ejercicio":"Elevaciones laterales","series":3,"min":12,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Deltoides laterales","maquina":"Mancuernas o polea","notas":"Mantén la misma variante registrada."},{"id":"U06","dia":"Jueves","sesion":"UPPER","ejercicio":"Aperturas inversas","series":2,"min":12,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Deltoides posteriores","maquina":"Máquina","notas":"Mismo recorrido y ajuste."},{"id":"U07","dia":"Jueves","sesion":"UPPER","ejercicio":"Curl predicador","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Bíceps","maquina":"Banco predicador / máquina","notas":"Codos estables."},{"id":"U08","dia":"Jueves","sesion":"UPPER","ejercicio":"Extensión de tríceps en polea","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Tríceps","maquina":"Polea","notas":"Evita desplazar hombros."},{"id":"B01","dia":"Viernes","sesion":"LOWER","ejercicio":"Prensa de piernas","series":3,"min":10,"max":15,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Cuádriceps y glúteos","maquina":"Prensa","notas":"Registra carga con la misma convención."},{"id":"B02","dia":"Viernes","sesion":"LOWER","ejercicio":"Hip thrust","series":2,"min":8,"max":12,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Glúteos","maquina":"Barra o máquina","notas":"Indica cuál variante se utiliza."},{"id":"B03","dia":"Viernes","sesion":"LOWER","ejercicio":"Sentadilla búlgara","series":2,"min":8,"max":12,"rirMin":2,"rirMax":2,"descanso":"2–3 min","musculos":"Cuádriceps y glúteos","maquina":"Mancuernas/banco","notas":"2 series POR pierna; anota kg por mancuerna."},{"id":"B04","dia":"Viernes","sesion":"LOWER","ejercicio":"Curl femoral acostado","series":3,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Isquiotibiales","maquina":"Máquina","notas":"Controla la bajada."},{"id":"B05","dia":"Viernes","sesion":"LOWER","ejercicio":"Extensión de cuádriceps","series":2,"min":12,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Cuádriceps","maquina":"Máquina","notas":"Anota carga equivalente y constante."},{"id":"B06","dia":"Viernes","sesion":"LOWER","ejercicio":"Gemelos sentado","series":3,"min":10,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Pantorrillas","maquina":"Máquina","notas":"Recorrido completo cómodo."},{"id":"B07","dia":"Viernes","sesion":"LOWER","ejercicio":"Aductores en máquina","series":2,"min":12,"max":20,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Aductores","maquina":"Máquina","notas":"Movimiento controlado."},{"id":"B08","dia":"Viernes","sesion":"LOWER","ejercicio":"Elevaciones de rodillas colgado","series":2,"min":10,"max":15,"rirMin":1,"rirMax":2,"descanso":"90–150 s","musculos":"Abdomen","maquina":"Barra","notas":"Sin lastre: registra 0 kg."}];
const DAYS=['Lunes','Martes','Miércoles','Jueves','Viernes'];
const SESSIONS={Lunes:'PUSH',Martes:'PULL',Miércoles:'LEGS',Jueves:'UPPER',Viernes:'LOWER'};
const XP_LEVEL=350, STORE='ascenso-muscular-ppl-ul-v1';
const THEMES={
 grimorio:{symbol:'✦',name:'GRIMORIO',phrase:'FORJA TU PODER',cine:'EL GRIMORIO DESPIERTA',ranks:['Aprendiz del grimorio','Caballero novato','Caballero de élite','Capitán arcano','Leyenda del grimorio']},
 ring:{symbol:'🥊',name:'RING',phrase:'SUPERA TU LÍMITE',cine:'¡VICTORIA EN EL RING!',ranks:['Boxeador aspirante','Contendiente','Campeón regional','Campeón nacional','Leyenda del ring']},
 ki:{symbol:'⚡',name:'ENERGÍA',phrase:'DESPIERTA TU KI',cine:'¡PODER DESBLOQUEADO!',ranks:['Guerrero aprendiz','Guerrero ascendente','Maestro del ki','Guerrero supremo','Leyenda del ki']}
};
let state={theme:'grimorio',view:'inicio',week:1,day:'Lunes',records:{},startDate:'',sound:false,cineVolume:65,cineMotion:'full',autoScenes:true,totalWeeks:104,bodyMetrics:{},chartWindow:16};
try{const raw=localStorage.getItem(STORE);if(raw){const parsed=JSON.parse(raw);state={...state,...parsed,records:parsed.records||{},bodyMetrics:parsed.bodyMetrics||{}}}}catch(e){console.warn('Almacenamiento local no disponible. Utiliza respaldo JSON.',e)}
const $=(s)=>document.querySelector(s), esc=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(v)=>{if(v===null||v===undefined||String(v).trim()==='')return NaN;let t=String(v).trim().replace(/\s/g,'').replace(',','.');return Number(t)};
let idbMirrorTimer=null;
let hasLocalSnapshot=false;try{hasLocalSnapshot=Boolean(localStorage.getItem(STORE))}catch(e){}
function mirrorIDB(){
 if(!('indexedDB' in window))return;
 clearTimeout(idbMirrorTimer);idbMirrorTimer=setTimeout(()=>{
  let req;try{req=indexedDB.open('ascenso-muscular-respaldo-v1',1)}catch(e){return}
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('snapshots'))req.result.createObjectStore('snapshots')};
  req.onsuccess=()=>{const db=req.result;const tx=db.transaction('snapshots','readwrite');tx.objectStore('snapshots').put(JSON.parse(JSON.stringify(state)),'latest');tx.oncomplete=()=>db.close();tx.onerror=()=>db.close()};
 },300);
}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));mirrorIDB();return true}catch(e){mirrorIDB();toast('No se pudo usar localStorage. Exporta un respaldo JSON para proteger tus datos.');return false}}
function restoreIDBIfNeeded(){
 if(hasLocalSnapshot||!('indexedDB' in window))return;
 let req;try{req=indexedDB.open('ascenso-muscular-respaldo-v1',1)}catch(e){return}
 req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('snapshots'))req.result.createObjectStore('snapshots')};
 req.onsuccess=()=>{const db=req.result;const tx=db.transaction('snapshots','readonly');const get=tx.objectStore('snapshots').get('latest');get.onsuccess=()=>{if(hasLocalSnapshot)return;const old=get.result;if(old&&typeof old.records==='object'&&Object.keys(state.records).length===0){state={...state,...old,records:old.records||{},bodyMetrics:old.bodyMetrics||{}};hasLocalSnapshot=true;save();render();toast('Recuperado el respaldo local disponible.')}};tx.oncomplete=()=>db.close()};
}

function key(w,id){return `${w}:${id}`}
function entry(w,e){return state.records[key(w,e.id)]||{peso:'',reps:'',rir:'',notas:''}}

const MAX_WEEKS=2600; // ampliable por años, evitando índices descontrolados
const ROUTINE_IDS=new Set(ROUTINE.map(e=>e.id));
function recordedWeekMax(){let maximum=0;for(const k of Object.keys(state.records)){const m=/^(\d+):([A-Za-z0-9]+)$/.exec(k);if(m&&ROUTINE_IDS.has(m[2])){const w=Number(m[1]);if(Number.isInteger(w)&&w<=MAX_WEEKS&&w>maximum)maximum=w}}return maximum}
function horizon(){return Math.min(MAX_WEEKS,Math.max(8,Number(state.totalWeeks)||104,recordedWeekMax(),Number(state.week)||1))}
function cycleStart(w){return Math.floor((w-1)/8)*8+1}
function cycleIndex(w){return Math.floor((w-1)/8)+1}
function yearIndex(w){return Math.floor((w-1)/52)+1}
function weekOptions(selected=state.week){let html='';let group=-1;for(let w=1;w<=horizon();w++){const g=cycleIndex(w);if(g!==group){if(group!==-1)html+='</optgroup>';html+=`<optgroup label="Año ${yearIndex(w)} · Ciclo ${g}">`;group=g}html+=`<option value="${w}" ${selected===w?'selected':''}>Semana ${w}</option>`}return html+'</optgroup>'}
function cycleCompleted(w){const from=cycleStart(w),to=Math.min(horizon(),from+7);let done=0;for(let i=from;i<=to;i++)for(const e of ROUTINE)if(status(e,entry(i,e)).done)done++;return{from,to,done,total:ROUTINE.length*(to-from+1),cycles:cycleIndex(w)}}
function changeWeek(delta){state.week=Math.max(1,Math.min(horizon(),state.week+delta));save();render()}
function lastCompletedWeek(){let last=0;for(const [k,v] of Object.entries(state.records)){const m=/^(\d+):([A-Za-z0-9]+)$/.exec(k);if(!m||!ROUTINE_IDS.has(m[2]))continue;const e=ROUTINE.find(x=>x.id===m[2]);if(status(e,v).done)last=Math.max(last,Number(m[1]))}return last}

function status(e,r){const wt=num(r.peso),rv=num(r.rir),reps=String(r.reps||'').split('/').map(x=>x.trim()).filter(Boolean);if(!Number.isFinite(wt)||wt < (e.id==='T01'?-500:0)||wt>2000 || !Number.isFinite(rv)||rv<0||rv>10 || reps.length!==e.series || reps.some(x=>!/^\d+$/.test(x)||Number(x)<1||Number(x)>100))return{done:false,strict:false};const strict=reps.every(x=>Number(x)>=e.min&&Number(x)<=e.max)&&rv>=e.rirMin&&rv<=e.rirMax;return{done:true,strict}}
function stats(){
 let done=0,days=0,perfect=0,activeWeeks=0,xp=0;const byWeek=[];const last=recordedWeekMax();
 const dayExercises=DAYS.map(d=>ROUTINE.filter(e=>e.dia===d));
 for(let w=1;w<=last;w++){
  let n=0,d=0;for(const xs of dayExercises){let all=true;for(const e of xs){const ok=status(e,entry(w,e)).done;if(ok){done++;n++}else all=false}if(all){days++;d++}}
  if(d>=1)activeWeeks++;const bonus=d===5?50:0,wxp=n*10+d*30+bonus;xp+=wxp;if(d===5)perfect++;byWeek.push({week:w,done:n,days:d,xp:wxp});
 }
 return {done,days,perfect,activeWeeks,xp,level:1+Math.floor(xp/XP_LEVEL),progress:xp%XP_LEVEL,byWeek};
}
function rankFor(lvl){const r=THEMES[state.theme].ranks,base=Math.min(r.length-1,Math.floor((lvl-1)/2));const title=r[base];return lvl>r.length*2?title+' · Ascenso '+Math.floor((lvl-r.length*2-1)/10+1):title}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),3200)}
function dateOf(w,day){if(!state.startDate)return '';const m=new Date(`${state.startDate}T12:00:00`);if(Number.isNaN(m.getTime()))return '';m.setDate(m.getDate()+(w-1)*7+DAYS.indexOf(day));return [m.getFullYear(),String(m.getMonth()+1).padStart(2,'0'),String(m.getDate()).padStart(2,'0')].join('-')}
function applyTheme(){document.body.className='theme-'+state.theme;$('#themeSelect').value=state.theme;const t=$('#toggleSound');if(t){t.textContent=state.sound?'🔊 Efectos ACTIVADOS':'🔇 Activar efectos';t.setAttribute('aria-pressed',String(Boolean(state.sound)))}$('#sigil').textContent=THEMES[state.theme].symbol;$('#storyline').textContent=THEMES[state.theme].name+' · '+THEMES[state.theme].phrase}
function head(title,sub){$('#pageTitle').textContent=title;$('#pageSub').textContent=sub}
function renderTop(){let s=stats();$('#topLevel').textContent=s.level;$('#topDone').textContent=s.done;$('#topDays').textContent=s.days;$('#rankName').textContent=rankFor(s.level);$('#xpAmount').textContent=s.xp+' XP acumulados';$('#xpFill').style.width=(100*s.progress/XP_LEVEL).toFixed(1)+'%';$('#xpCurrent').textContent=`${s.progress}/${XP_LEVEL} XP hacia el nivel ${s.level+1}`;document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===state.view))}
function render(){applyTheme();renderTop();if(state.view==='inicio')renderHome();if(state.view==='registro')renderRegister();if(state.view==='logros')renderAchievements();if(state.view==='misiones')renderQuests();if(state.view==='arbol')renderSkillTree();if(state.view==='historia')renderChronicles();if(state.view==='progreso')renderProgress();if(state.view==='trayectoria')renderTimeline();if(state.view==='cine')renderCinemaStudio();if(state.view==='guia')renderGuide();if(state.view==='nube')renderCloud()}
function setView(view){state.view=view;save();render();window.scrollTo({top:0,behavior:'smooth'})}
function renderHome(){
 head('Panel del guerrero','Dos años de trayectoria inicial y sincronización privada opcional, con ciclos de ocho semanas. Tu XP y tus registros se conservan entre ciclos.');
 const st=stats(),cy=cycleCompleted(state.week),pct=cy.total?Math.round(cy.done*100/cy.total):0;
 const reminder=st.done>0&&(!state.lastBackupAt||(Date.now()-new Date(state.lastBackupAt).getTime())>14*86400000)?'<p class="info"><strong>Respaldo recomendado:</strong> llevas registros sin una exportación reciente. Pulsa «Guardar respaldo JSON» para conservar una copia fuera del navegador.</p>':'';
 $('#screen').innerHTML=`<div class="cards"><div class="card"><div class="eyebrow">RUTINA FIJA</div><div class="big">35</div><p>Ejercicios · 81 series por semana · 5 días. Puedes revisar el programa al terminar cada bloque.</p></div><div class="card"><div class="eyebrow">CICLO ${cy.cycles} · SEMANAS ${cy.from}–${cy.to}</div><div class="big">${pct}%</div><p>${cy.done} de ${cy.total} registros completados dentro de este ciclo.</p></div><div class="card"><div class="eyebrow">TRAYECTORIA</div><div class="big">${horizon()}</div><p>Semanas disponibles · ${st.done} ejercicios registrados en total. Historial ampliable.</p></div></div><div class="sectionhead"><h3>Semana seleccionada</h3><div class="description"><select class="selector" id="homeWeek" aria-label="Semana" style="min-width:135px;max-width:245px">${weekOptions()}</select></div></div><div class="weekdays">${DAYS.map(d=>{const a=ROUTINE.filter(e=>e.dia===d),n=a.filter(e=>status(e,entry(state.week,e)).done).length;return `<button class="daycard" data-day="${esc(d)}" style="text-align:left;cursor:pointer;color:var(--text)"><strong>${esc(d)} · ${SESSIONS[d]}</strong><div class="count">${n}/${a.length}</div><div class="bar"><div style="width:${100*n/a.length}%"></div></div></button>`}).join('')}</div><div class="sectionhead"><h3>RPG y misiones</h3></div><div class="rpg-grid">${activeQuests().slice(0,2).map(questCard).join('')}</div><div class="actions"><button class="btn secondary" id="homeQuests">Ver todas las misiones</button><button class="btn ghost" id="homeChronicles">Abrir crónicas</button></div><div class="sectionhead"><h3>Acciones rápidas</h3></div><div class="actions"><button class="btn" id="goLog">Registrar mis ejercicios</button><button class="btn secondary" id="goTimeline">Trayectoria de 2 años</button><button class="btn secondary" id="tryCine">Probar cinemática</button><button class="btn ghost" id="backupHome">Guardar respaldo JSON</button></div>${reminder}<p class="info"><span class="color-dot"></span>Por ejercicio registra peso, todas las repeticiones y RIR final. Puedes elegir cualquier semana o ciclo. No hace falta entrenar al fallo para conseguir XP.</p>`;
 $('#homeWeek').onchange=e=>{state.week=Number(e.target.value);save();render()};document.querySelectorAll('.daycard[data-day]').forEach(b=>b.onclick=()=>{state.day=b.dataset.day;setView('registro')});
 $('#homeQuests').onclick=()=>setView('misiones');$('#homeChronicles').onclick=()=>setView('historia');$('#goLog').onclick=()=>setView('registro');$('#goTimeline').onclick=()=>setView('trayectoria');$('#tryCine').onclick=()=>cinematic(stats().level+1,true);$('#backupHome').onclick=exportJSON;
}
function renderRegister(){head('Tu entrenamiento','Una fila por ejercicio: peso, repeticiones por serie, RIR, historial anterior y temporizador. Guarda al terminar cada ejercicio.');const exercises=ROUTINE.filter(e=>e.dia===state.day);const complete=exercises.filter(e=>status(e,entry(state.week,e)).done).length;$('#screen').innerHTML=`<div class="toolbar"><div class="select-wrap">SEMANA <select id="weekSelect" class="selector">${weekOptions()}</select><div class="week-stepper"><button type="button" id="weekPrev" aria-label="Semana anterior" ${state.week===1?'disabled':''}>‹</button><button type="button" id="weekNext" aria-label="Semana siguiente" ${state.week===horizon()?'disabled':''}>›</button></div></div><div class="pillbar">${DAYS.map(d=>`<button class="pill ${state.day===d?'active':''}" data-day="${esc(d)}">${esc(d)} <small>${SESSIONS[d]}</small></button>`).join('')}</div></div><div class="sectionhead"><h3>${esc(state.day)} · ${SESSIONS[state.day]}</h3><div class="description">${complete}/${exercises.length} ejercicios completos ${dateOf(state.week,state.day)?'· '+dateOf(state.week,state.day):''}</div></div><div class="exercise-list">${exercises.map((e,i)=>{const r=entry(state.week,e),st=status(e,r);return `<article class="ex ${st.done?'done':''}" data-id="${esc(e.id)}"><div class="ex-head"><div><div class="ex-id">${esc(e.id)} · EJERCICIO ${i+1}</div><div class="ex-title">${esc(e.ejercicio)}</div><div class="ex-meta">${e.series} series · ${e.min}–${e.max} reps · RIR ${e.rirMin===e.rirMax?e.rirMin:e.rirMin+'–'+e.rirMax} · descanso ${esc(e.descanso)}<br>${esc(e.maquina)}${e.notas?' · '+esc(e.notas):''}</div></div><span class="tag ${st.done?'done':''}">${st.done?(st.strict?'✓ HECHO':'✓ HECHO · REVISAR RANGO'):'PENDIENTE'}</span></div><div class="ex-tools"><span class="last-stats">${priorHint(state.week,e)}</span><button class="tiny-btn restEx" type="button" data-rest="${esc(e.descanso)}">⏱ Iniciar descanso</button></div><div class="ex-grid"><div><label>PESO (KG)</label><input data-field="peso" type="text" inputmode="decimal" placeholder="ej. 12,5" value="${esc(r.peso)}"></div><div><label>REPETICIONES (${e.series} SERIES)</label><input data-field="reps" type="text" placeholder="${Array(e.series).fill(e.min).join('/')}" value="${esc(r.reps)}"></div><div><label>RIR FINAL</label><input data-field="rir" type="text" inputmode="numeric" placeholder="${e.rirMax}" value="${esc(r.rir)}"></div><div class="note-field"><label>NOTAS (OPCIONAL)</label><input data-field="notas" type="text" placeholder="Técnica, máquina, esfuerzo..." value="${esc(r.notas)}"></div><button class="saveEx" type="button">Guardar</button></div><div class="ex-note">${st.done?'Registrado en semana '+state.week+(st.strict?' · objetivo de repeticiones y RIR cumplido.':' · hay valores fuera del objetivo; registro válido.'):'Completa el número exacto de series indicado. El peso admite coma o punto decimal.'}</div></article>`}).join('')}</div><div class="actions"><button class="btn secondary" id="downloadWeek">Exportar CSV para Excel</button><button class="btn ghost" id="saveBackup">Respaldo JSON</button></div>`;$('#weekSelect').addEventListener('change',e=>{state.week=Number(e.target.value);save();render()});$('#weekPrev').onclick=()=>changeWeek(-1);$('#weekNext').onclick=()=>changeWeek(1);document.querySelectorAll('[data-day]').forEach(b=>b.addEventListener('click',()=>{state.day=b.dataset.day;save();render()}));document.querySelectorAll('.restEx').forEach(b=>b.addEventListener('click',()=>startRest(b.dataset.rest)));document.querySelectorAll('.saveEx').forEach(b=>b.addEventListener('click',()=>{const a=b.closest('.ex'),id=a.dataset.id,exercise=ROUTINE.find(x=>x.id===id),r={};for(const f of ['peso','reps','rir','notas'])r[f]=a.querySelector(`[data-field="${f}"]`).value.trim();const before=stats().level,oldAch=RPG_ACH.filter(x=>x.check(stats())).map(x=>x.name),oldPerfect=stats().perfect;r._updated=new Date().toISOString();state.records[key(state.week,id)]=r;save();scheduleCloudSync();const st=status(exercise,r),after=stats().level,newBadges=RPG_ACH.filter(x=>x.check(stats())&&!oldAch.includes(x.name));render();if(after>before)rpgCinematic('level',false,after);else if(stats().perfect>oldPerfect)rpgCinematic('chapter');else if(newBadges.length&&st.done)rpgCinematic('achievement');else {if(st.done){soundEffect('save')}toast(st.done?(st.strict?'Ejercicio registrado.':'Ejercicio registrado. Revisa el rango de reps o RIR.'):'Datos guardados como borrador; falta completar o corregir alguna casilla.')}}));$('#downloadWeek').addEventListener('click',exportCSV);$('#saveBackup').addEventListener('click',exportJSON)}

/* ========== RPG AVANZADO: logros, misiones, árbol y capítulos ========== */
const RPG_ACH=[
 {icon:'✦',name:'Primer sello',desc:'Registra tu primer ejercicio',check:s=>s.done>=1,req:'1 ejercicio'},
 {icon:'⚒',name:'Forja inicial',desc:'Completa 10 ejercicios',check:s=>s.done>=10,req:'10 ejercicios'},
 {icon:'⚔',name:'Sesión conquistada',desc:'Completa todos los ejercicios de un día',check:s=>s.days>=1,req:'1 día completo'},
 {icon:'✧',name:'Guardián del hábito',desc:'Completa cinco sesiones',check:s=>s.days>=5,req:'5 sesiones'},
 {icon:'♛',name:'Primera semana de gloria',desc:'Completa los cinco días de una misma semana',check:s=>s.perfect>=1,req:'1 semana completa'},
 {icon:'✺',name:'Fuerza perseverante',desc:'Completa 35 ejercicios',check:s=>s.done>=35,req:'35 ejercicios'},
 {icon:'❖',name:'Veterano de la forja',desc:'Completa 100 ejercicios',check:s=>s.done>=100,req:'100 ejercicios'},
 {icon:'✪',name:'Maestro de ciclos',desc:'Completa cuatro semanas con cinco sesiones cada una',check:s=>s.perfect>=4,req:'4 semanas completas'},
 {icon:'★',name:'Ascenso de rango',desc:'Alcanza el nivel 3',check:s=>s.level>=3,req:'Nivel 3'},
 {icon:'◈',name:'Legado de constancia',desc:'Completa 200 ejercicios',check:s=>s.done>=200,req:'200 ejercicios'},
 {icon:'☀',name:'Trayectoria de seis meses',desc:'Sesiones registradas en 26 semanas distintas',check:s=>s.activeWeeks>=26,req:'26 semanas con una sesión completa'},
 {icon:'❖',name:'Primer año de progreso',desc:'Actividad registrada en 52 semanas diferentes',check:s=>s.activeWeeks>=52,req:'52 semanas con una sesión completa'},
 {icon:'♜',name:'Dos años de historia',desc:'Actividad registrada en 104 semanas diferentes',check:s=>s.activeWeeks>=104,req:'104 semanas con una sesión completa'}
];
function weekData(w){const d=DAYS.map(day=>{const xs=ROUTINE.filter(e=>e.dia===day),n=xs.filter(e=>status(e,entry(w,e)).done).length;return {day,done:n,total:xs.length,full:n===xs.length}});return {w,done:d.reduce((a,x)=>a+x.done,0),total:ROUTINE.length,days:d.filter(x=>x.full).length,perfect:d.every(x=>x.full),byDay:d}}
function activeQuests(){const wd=weekData(state.week),today=wd.byDay.find(x=>x.day===state.day),s=stats();return [
 {icon:'⚔',title:'Misión del día',desc:`Completa la sesión ${SESSIONS[state.day]} de ${state.day}.`,type:'DIARIA',v:today.done,max:today.total,prize:'+30 XP por completar la sesión'},
 {icon:'✧',title:'Semana de disciplina',desc:'Completa 35 ejercicios distribuidos entre tus cinco sesiones.',type:'SEMANAL',v:wd.done,max:wd.total,prize:'+10 XP por ejercicio'},
 {icon:'♛',title:'Cinco días, cinco conquistas',desc:'Completa las cinco sesiones planificadas en una misma semana.',type:'SEMANAL',v:wd.days,max:5,prize:'+50 XP por semana completa'},
 {icon:'◈',title:'Rumbo a cien',desc:'Acumula cien ejercicios completos a lo largo del programa.',type:'TRAYECTORIA',v:s.done,max:100,prize:'Insignia «Veterano de la forja»'},
 {icon:'★',title:'Asciende de rango',desc:'Acumula experiencia para alcanzar el nivel 3.',type:'TRAYECTORIA',v:Math.min(s.xp,XP_LEVEL*2),max:XP_LEVEL*2,prize:'Insignia de ascenso'},
 {icon:'☼',title:'Ciclo completo',desc:'Completa una semana sin saltarte entrenamientos. El descanso cuenta como parte del plan.',type:'TRAYECTORIA',v:s.perfect,max:1,prize:'Nueva crónica y medalla'}
]}
const SKILL_BRANCHES=[
 {name:'Disciplina',blurb:'Recompensas por cumplir sesiones; descansar está permitido.',nodes:[
  {icon:'✧',name:'Primera constancia',need:'1 ejercicio completo',test:s=>s.done>=1},
  {icon:'⚔',name:'Rutina establecida',need:'1 sesión completa',test:s=>s.days>=1},
  {icon:'♛',name:'Semana inquebrantable',need:'1 semana completa',test:s=>s.perfect>=1},
  {icon:'✪',name:'Constancia ejemplar',need:'4 semanas completas',test:s=>s.perfect>=4}]},
 {name:'Dominio',blurb:'Desbloqueos simbólicos por práctica repetida.',nodes:[
  {icon:'⚒',name:'Técnica en construcción',need:'10 ejercicios registrados',test:s=>s.done>=10},
  {icon:'◆',name:'Herramientas del guerrero',need:'35 ejercicios registrados',test:s=>s.done>=35},
  {icon:'◈',name:'Maestría de registro',need:'100 ejercicios registrados',test:s=>s.done>=100},
  {icon:'✺',name:'Archivo legendario',need:'200 ejercicios registrados',test:s=>s.done>=200}]},
 {name:'Ascenso',blurb:'Nuevos marcos visuales vinculados a tu nivel RPG.',nodes:[
  {icon:'✦',name:'Aura naciente',need:'Nivel 2',test:s=>s.level>=2},
  {icon:'★',name:'Sello de ascensión',need:'Nivel 3',test:s=>s.level>=3},
  {icon:'☀',name:'Aura de élite',need:'Nivel 5',test:s=>s.level>=5},
  {icon:'♜',name:'Marca legendaria',need:'Nivel 8',test:s=>s.level>=8}]}
];
const CHAPTERS=[
 {icon:'◉',title:'Prólogo · El primer registro',desc:'Una aventura empieza cuando decides medir tu progreso.',test:s=>true},
 {icon:'⚔',title:'I · El pacto de disciplina',desc:'Has completado tu primera sesión. La constancia toma forma.',test:s=>s.days>=1},
 {icon:'✧',title:'II · La forja de la semana',desc:'Cinco sesiones completadas en la misma semana revelan tu primer gran logro.',test:s=>s.perfect>=1},
 {icon:'★',title:'III · El primer ascenso',desc:'Tu personaje alcanza el tercer nivel de experiencia.',test:s=>s.level>=3},
 {icon:'❖',title:'IV · El archivo de cien',desc:'Cien ejercicios registrados muestran una trayectoria sostenida.',test:s=>s.done>=100},
 {icon:'♛',title:'V · Corona de constancia',desc:'Cuatro semanas completas: una temporada de trabajo registrada.',test:s=>s.perfect>=4},
 {icon:'☀',title:'VI · Medio año de constancia',desc:'Sesiones completas en 26 semanas distintas, sin exigir perfección.',test:s=>s.activeWeeks>=26},
 {icon:'✦',title:'VII · Un año de aventuras',desc:'Cincuenta y dos semanas con al menos una sesión completa.',test:s=>s.activeWeeks>=52},
 {icon:'♜',title:'VIII · Legado de dos años',desc:'Ciento cuatro semanas con sesiones registradas: una trayectoria prolongada.',test:s=>s.activeWeeks>=104}
];
function rpgUnlocked(s){return RPG_ACH.filter(a=>a.check(s)).length}
function questCard(q){const pct=Math.max(0,Math.min(100,100*q.v/q.max)),complete=q.v>=q.max;return `<article class="rpg-quest ${complete?'done':''}"><div class="qtop"><span class="qicon" aria-hidden="true">${q.icon}</span><span class="qtype">${q.type}</span></div><h4>${esc(q.title)} ${complete?'✓':''}</h4><p>${esc(q.desc)}</p><div class="rpg-track" role="progressbar" aria-valuenow="${Math.min(q.v,q.max)}" aria-valuemax="${q.max}"><div style="width:${pct}%"></div></div><div class="qbottom"><span>${Math.min(q.v,q.max)} / ${q.max}</span><strong>${esc(q.prize)}</strong></div></article>`}
function rpgArtwork(){const c='var(--accent)',e='var(--accent2)',t=state.theme;
 if(t==='grimorio')return `<svg viewBox="0 0 210 220" role="img" aria-label="Grimorio arcano original flotante"><g class="art-orbit"><circle cx="105" cy="108" r="91" fill="none" stroke="${c}" stroke-dasharray="3 10" opacity=".65"/><circle cx="105" cy="108" r="77" fill="none" stroke="${e}" opacity=".4"/></g><g class="art-core"><path d="M29 47Q64 32 105 52Q151 32 181 47V174Q140 164 105 188Q65 164 29 174Z" fill="#09221e" stroke="${c}" stroke-width="4"/><path d="M105 52V188M40 64Q73 52 94 66V169Q70 157 40 164ZM116 66Q139 52 169 64V164Q142 157 116 169Z" fill="none" stroke="${e}" stroke-width="3"/><path class="art-shine" d="M62 91L78 76L93 91L78 106ZM134 107L150 92L166 107L150 122Z" fill="${c}" opacity=".9"/><path d="M51 126H91M51 139H91M119 137H160M119 148H160" stroke="${c}" opacity=".8" stroke-width="2"/></g></svg>`;
 if(t==='ring')return `<svg viewBox="0 0 210 220" role="img" aria-label="Guante de boxeo original en medallón"><g class="art-orbit"><circle cx="105" cy="107" r="87" fill="none" stroke="${c}" stroke-dasharray="10 9" stroke-width="3"/><path d="M25 107H185M105 20V194" stroke="${e}" opacity=".28" stroke-width="2"/></g><g class="art-core"><path d="M74 71Q57 48 84 40Q109 29 138 51Q169 68 150 99L125 130L109 153L59 132Q54 105 74 71" fill="#923c4b" stroke="${c}" stroke-width="5"/><path d="M70 74Q61 96 83 104L101 111M88 53Q114 56 117 85M116 46Q138 59 137 82" fill="none" stroke="#ffbba5" stroke-width="4" stroke-linecap="round"/><path d="M61 123L107 145L99 172L53 151Z" fill="#2b1620" stroke="${c}" stroke-width="4"/><path d="M64 142L103 159" stroke="${e}" stroke-width="3"/></g></svg>`;
 return `<svg viewBox="0 0 210 220" role="img" aria-label="Guerrero de energía original con aura"><g class="art-orbit"><path d="M105 8L133 45L171 29L163 78L197 104L166 130L180 181L131 165L105 207L79 164L31 180L43 132L10 105L47 80L37 34L78 46Z" fill="${e}" fill-opacity=".10" stroke="${c}" stroke-width="4"/></g><g class="art-core"><path d="M77 78L83 53L94 74L104 38L117 73L131 51L138 82L127 112H85Z" fill="${c}" stroke="${e}" stroke-width="3"/><path d="M74 103Q105 82 138 103L150 164Q108 189 61 164Z" fill="#163c77" stroke="${e}" stroke-width="4"/><path d="M78 115H133M86 135H126" stroke="${c}" stroke-width="4"/><circle class="art-shine" cx="107" cy="119" r="10" fill="${c}"/></g></svg>`;
}
function rpgHero(heading,description){const s=stats();const unlocked=SKILL_BRANCHES.reduce((n,b)=>n+b.nodes.filter(x=>x.test(s)).length,0);return `<section class="rpg-horizon"><div><div class="rpg-kicker">${esc(THEMES[state.theme].name)} · CAPÍTULOS DE CONSTANCIA</div><h3>${esc(heading)}</h3><p>${esc(description)}</p><div class="rpg-hud"><span class="rpg-chip">★ <strong>Nivel ${s.level}</strong></span><span class="rpg-chip">✧ <strong>${rpgUnlocked(s)}/${RPG_ACH.length}</strong> logros</span><span class="rpg-chip">◈ <strong>${unlocked}/12</strong> habilidades</span></div></div><div class="rpg-art"><div class="rpg-halo"></div>${rpgArtwork()}</div></section>`}
function renderQuests(){head('Misiones del guerrero','Retos visuales derivados de tu propia rutina, sin exigir entrenamientos extra.');const qs=activeQuests();const wd=weekData(state.week);
 $('#screen').innerHTML=rpgHero('Tu próxima conquista','Completa los entrenamientos planificados. Las recompensas son estéticas y nunca dependen de levantar más peso o entrenar lesionado.')+`<div class="toolbar"><label class="select-wrap">SEMANA <select class="selector" id="questWeek">${weekOptions()}</select></label><label class="select-wrap">DÍA <select class="selector" id="questDay">${DAYS.map(d=>`<option ${d===state.day?'selected':''}>${esc(d)}</option>`).join('')}</select></label></div><div class="sectionhead"><h3>Misiones activas</h3><span class="description">Semana ${state.week}: ${wd.done}/35 ejercicios</span></div><div class="rpg-grid">${qs.map(questCard).join('')}</div><div class="rpg-btnrow"><button class="btn" id="questRegister">Ir a registrar sesión</button><button class="btn secondary" id="questPreview">Ver escena de misión</button></div>`;
 $('#questWeek').onchange=e=>{state.week=Number(e.target.value);save();renderQuests();renderTop()};$('#questDay').onchange=e=>{state.day=e.target.value;save();renderQuests()};$('#questRegister').onclick=()=>setView('registro');$('#questPreview').onclick=()=>rpgCinematic('quest',true)}
function renderSkillTree(){head('Árbol de habilidades','Las habilidades se desbloquean automáticamente al entrenar y registrar tu progreso. Son recompensas visuales, no capacidades físicas medidas.');const s=stats();
 $('#screen').innerHTML=rpgHero('El árbol del ascenso','Tres caminos que crecen con tu constancia: disciplina, dominio del registro y ascenso de nivel.')+`<div class="sectionhead"><h3>Rutas desbloqueables</h3><span class="description">Sin puntos de habilidad ni microcompras</span></div><div class="rpg-tree">${SKILL_BRANCHES.map(b=>`<section class="rpg-tree-col"><h3>${esc(b.name)}</h3><p>${esc(b.blurb)}</p>${b.nodes.map(n=>{let ok=n.test(s);return `<div class="skill ${ok?'unlocked':'locked'}"><span class="skill-symbol" aria-hidden="true">${n.icon}</span><div><strong>${esc(n.name)} ${ok?'✓':'🔒'}</strong><small>${esc(n.need)}</small></div></div>`}).join('')}</section>`).join('')}</div><div class="rpg-btnrow"><button class="btn secondary" id="treePreview">Probar escena de desbloqueo</button><button class="btn ghost" id="treeQuests">Ver misiones</button></div>`;
 $('#treePreview').onclick=()=>rpgCinematic('skill',true);$('#treeQuests').onclick=()=>setView('misiones')}
function renderChronicles(){head('Crónicas del ascenso','Una historia original cuyos capítulos se desbloquean a partir de tus entrenamientos.');const s=stats(),unlocked=CHAPTERS.filter(c=>c.test(s)).length;
 $('#screen').innerHTML=rpgHero(`Capítulo ${Math.max(0,unlocked-1)} de ${CHAPTERS.length-1}`,'No tienes que hacer actividades adicionales para avanzar en la historia: solo registrar lo que ya está programado.')+`<div class="sectionhead"><h3>Historia del guerrero</h3><span class="description">${unlocked}/${CHAPTERS.length} capítulos disponibles</span></div><div class="chronicle">${CHAPTERS.map((c,i)=>{const on=c.test(s);return `<article class="chapter ${on?'available':'locked'}"><span class="chapter-icon">${c.icon}</span><div><strong>${on?esc(c.title):'Capítulo '+i+' · bloqueado'}</strong><p>${on?esc(c.desc):'Continúa progresando para revelar esta parte de la historia.'}</p></div><div class="chapter-tag">${on?'DESBLOQUEADO':'CERRADO'}</div></article>`}).join('')}</div><div class="rpg-btnrow"><button class="btn" id="chapterPreview">Ver cinemática de capítulo</button><button class="btn ghost" id="chapterSkills">Árbol de habilidades</button></div>`;
 $('#chapterPreview').onclick=()=>rpgCinematic('chapter',true);$('#chapterSkills').onclick=()=>setView('arbol')}
function renderAchievements(){head('Insignias y rangos','Las insignias se activan a partir de tus registros: sin premios por entrenar al fallo o cargar más de lo seguro.');const s=stats(),unlocked=rpgUnlocked(s);
 $('#screen').innerHTML=rpgHero('Archivo de insignias',`Has desbloqueado ${unlocked} de ${RPG_ACH.length} emblemas. No necesitas reclamarlos: se activan automáticamente.`)+`<div class="sectionhead"><h3>Medallas obtenibles</h3><span class="description">${unlocked}/${RPG_ACH.length} desbloqueadas</span></div><div class="achievements">${RPG_ACH.map(a=>{const yes=a.check(s);return `<div class="achievement ${yes?'':'locked'}"><span class="medal">${a.icon}</span><div><strong>${esc(a.name)}</strong><small>${esc(a.desc)} · ${yes?'DESBLOQUEADA':esc(a.req)}</small></div></div>`}).join('')}</div><div class="rpg-btnrow"><button class="btn secondary" id="rpgPreview">Probar escena de insignia</button><button class="btn ghost" id="rpgQuests">Ver misiones</button></div>`;
 $('#rpgPreview').onclick=()=>rpgCinematic('achievement',true);$('#rpgQuests').onclick=()=>setView('misiones')}

/* ====== ESCENAS 2D ORIGINALES · SIN RECURSOS REMOTOS NI 3D ====== */
let cineTimers=[];
const CINEMA_SCENES={
 level:{kind:'level',slug:'Evolución',eyebrow:'ASCENSO DE NIVEL',title:'LEVEL UP',subtitle:'El siguiente capítulo comienza.',description:'Una nueva etapa de constancia y crecimiento.',icon:'✦'},
 quest:{kind:'quest',slug:'Misión',eyebrow:'MISIÓN COMPLETADA',title:'VICTORIA',subtitle:'La disciplina escribe tu historia.',description:'Una sesión cumplida suma experiencia.',icon:'⚔'},
 achievement:{kind:'achievement',slug:'Insignia',eyebrow:'RECOMPENSA CONSEGUIDA',title:'NUEVO LOGRO',subtitle:'Tu esfuerzo queda registrado.',description:'Una insignia por tu constancia.',icon:'★'},
 skill:{kind:'skill',slug:'Habilidad',eyebrow:'HABILIDAD DESBLOQUEADA',title:'DESPERTAR',subtitle:'Una nueva ruta se abre.',description:'El árbol crece con tus registros.',icon:'✧'},
 chapter:{kind:'chapter',slug:'Capítulo',eyebrow:'NUEVO CAPÍTULO',title:'CRÓNICAS',subtitle:'Tu historia continúa.',description:'Un bloque más en tu trayectoria.',icon:'▣'}
};
function cineActorSVG(t){
 const c='var(--accent)',e='var(--accent2)';
 const common=`<defs><radialGradient id="aura"><stop stop-color="${e}" stop-opacity=".50"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><linearGradient id="armor" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${c}" stop-opacity=".9"/><stop offset=".58" stop-color="#142632"/><stop offset="1" stop-color="${e}" stop-opacity=".6"/></linearGradient></defs><circle cx="210" cy="225" r="185" fill="url(#aura)"/><g class="cine-burst-rays" stroke="${e}" stroke-width="2" opacity=".36"><path d="M210 30V420M20 230H400M72 85L350 375M350 90L70 370"/></g>`;
 if(t==='ring')return `<svg viewBox="0 0 420 490" role="img" aria-label="Boxeador original en guardia bajo luces del cuadrilátero">${common}<g stroke="${e}" fill="none"><path d="M20 349H400M12 386H408M24 422H396" opacity=".48" stroke-width="4"/></g><ellipse cx="210" cy="464" rx="112" ry="14" fill="#0006"/><path d="M174 330L169 434L130 460M246 330L255 435L290 460" fill="none" stroke="#a68b85" stroke-width="37" stroke-linecap="round"/><path d="M163 265Q139 305 154 359H267Q289 303 257 265Z" fill="#19202f" stroke="${c}" stroke-width="5"/><path d="M175 236L245 236L259 307L157 305Z" fill="url(#armor)" stroke="${e}" stroke-width="5"/><path d="M175 230Q150 213 123 235L99 283M247 230Q284 206 304 244L325 276" fill="none" stroke="#cfaea3" stroke-width="29" stroke-linecap="round"/><path d="M82 267Q64 249 78 227Q99 215 113 231L139 269Q146 300 116 308L86 298Q72 292 82 267Z" fill="#9a3547" stroke="${c}" stroke-width="5"/><path d="M284 260Q275 237 294 224Q322 218 342 242L346 282Q340 301 310 306L281 291Z" fill="#9a3547" stroke="${c}" stroke-width="5"/><path d="M179 160Q179 110 210 99Q250 105 248 158L241 212Q209 242 179 211Z" fill="#d5b19b" stroke="#fff7" stroke-width="4"/><path d="M180 157Q173 117 194 104Q228 81 249 113L244 147L230 131L211 137L192 120Z" fill="#17202c"/><path d="M194 170H202M226 170H234M199 200Q212 206 226 197" stroke="#25303b" stroke-width="4" stroke-linecap="round"/><path class="cine-light" d="M190 244L210 260L229 243" stroke="${c}" stroke-width="5" fill="none"/></svg>`;
 if(t==='ki')return `<svg viewBox="0 0 420 490" role="img" aria-label="Guerrero de energía original con aura luminosa">${common}<g fill="none" stroke="${c}" stroke-width="5" opacity=".7"><path d="M95 320Q37 231 116 132M320 341Q380 239 310 119M157 445L136 471M273 449L301 481"/></g><ellipse cx="211" cy="462" rx="113" ry="12" fill="#0007"/><path d="M172 327L169 442L142 471M250 329L252 439L282 471" fill="none" stroke="#1d3b76" stroke-width="40" stroke-linecap="round"/><path d="M161 261L148 344Q208 362 270 343L258 262Z" fill="#db712e" stroke="${c}" stroke-width="5"/><path d="M165 240L252 237L277 316Q218 340 141 317Z" fill="#1c467e" stroke="${e}" stroke-width="5"/><path d="M162 255Q130 265 114 334M255 257Q294 266 308 329" fill="none" stroke="#e5b397" stroke-width="28" stroke-linecap="round"/><path d="M109 332L109 359M310 327L315 354" stroke="#d59d7b" stroke-width="21" stroke-linecap="round"/><path d="M179 160Q176 116 210 106Q250 110 248 161L241 215Q215 242 177 211Z" fill="#e3bc9e" stroke="${e}" stroke-width="4"/><path d="M175 164L158 116L181 129L176 75L204 106L219 55L237 112L258 83L254 134L281 116L248 165Z" fill="#192b5b" stroke="${c}" stroke-width="6"/><path d="M190 169L200 165M229 165L238 169M199 199L219 202" stroke="#28303b" stroke-width="4" stroke-linecap="round"/><path class="cine-light" d="M190 278L206 307L228 275" stroke="${c}" stroke-width="4" fill="none"/></svg>`;
 return `<svg viewBox="0 0 420 490" role="img" aria-label="Caballero del grimorio original con túnica y libro mágico">${common}<ellipse cx="210" cy="456" rx="120" ry="15" fill="#0007"/><path d="M184 323L173 445L133 470M241 324L251 445L290 471" fill="none" stroke="#182724" stroke-width="40" stroke-linecap="round"/><path d="M148 204Q107 264 109 450Q218 492 312 450Q298 265 270 202Z" fill="#0b302b" stroke="${c}" stroke-width="5"/><path d="M161 223Q150 269 160 347L260 350L260 225Z" fill="url(#armor)" stroke="${e}" stroke-width="4"/><path d="M157 236Q116 249 116 329M263 240Q304 254 306 330" fill="none" stroke="#bdc8bd" stroke-width="24" stroke-linecap="round"/><path d="M151 145Q160 92 210 86Q260 92 276 149L253 211L167 211Z" fill="#113329" stroke="${c}" stroke-width="5"/><path d="M178 164Q177 134 209 124Q241 135 238 166L229 202Q213 218 187 199Z" fill="#d4baa4"/><path d="M190 165L199 161M223 161L232 165" stroke="#222" stroke-width="3" stroke-linecap="round"/><g class="cine-light"><path d="M111 308Q160 283 211 312Q264 286 309 307V386Q252 363 210 394Q157 369 111 384Z" fill="#082622" stroke="${c}" stroke-width="6"/><path d="M210 311V393M126 324Q169 309 194 327M225 328Q264 312 295 328" fill="none" stroke="${e}" stroke-width="4"/><path d="M195 352L210 335L225 352L210 369Z" fill="${c}"/></g></svg>`;
}
function closeCinema(){cineTimers.forEach(t=>clearTimeout(t));cineTimers=[];$('#cinematicHost').replaceChildren()}
function rpgCinematic(kind='level',test=false,lvl=null){
 if(!CINEMA_SCENES[kind])kind='level';
 if(!test&&state.autoScenes===false){toast('¡Nuevo hito! Puedes ver su escena en Sala de cinemáticas.');return}
 closeCinema();const host=$('#cinematicHost'),o=CINEMA_SCENES[kind],reduced=(state.cineMotion==='lite'||window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const theme=state.theme||'grimorio';
 host.innerHTML=`<div class="cine-v3 theme-${theme}" role="dialog" aria-modal="true" aria-label="${esc(o.eyebrow)}" tabindex="-1" data-stage="0" data-lite="${reduced}"><div class="cine-world"></div><div class="cine-starfield" aria-hidden="true"></div><div class="cine-shockwave"></div><div class="cine-interface"><span class="cine-counter">${test?'VISTA DE PRUEBA':'HITO CONSEGUIDO'} · 2D</span><div class="cine-actions"><button id="skipScene" type="button">Saltar</button><button id="closeScene" type="button" aria-label="Cerrar cinemática">✕</button></div></div><div class="cine-display"><div class="cine-stage-art">${cineActorSVG(theme)}</div><div class="cine-information" aria-live="polite"><span class="cine-eyebrow" id="cineEyebrow">ACTO I · EL DESPERTAR</span><h2 class="cine-title" id="cineTitle">TU HISTORIA</h2><div class="cine-sub" id="cineSub">Cada entrenamiento construye tu camino</div><p class="cine-note" id="cineNote">Escena visual original · los logros no implican ganancias físicas medidas.</p></div></div><div class="cine-bottom" aria-hidden="true"><span class="cine-dot"></span><span class="cine-dot"></span><span class="cine-dot"></span></div></div>`;
 const scene=host.querySelector('.cine-v3');const next=(step)=>{if(!host.contains(scene))return;scene.dataset.stage=String(step);
  const eye=scene.querySelector('#cineEyebrow'),title=scene.querySelector('#cineTitle'),sub=scene.querySelector('#cineSub'),note=scene.querySelector('#cineNote');
  if(step===1){eye.textContent='ACTO II · '+THEMES[theme].name;title.textContent='DESPERTAR';sub.textContent=THEMES[theme].cine;note.textContent='La experiencia recompensa la constancia, no entrenar al fallo.';if(!reduced)soundEffect('unlock')}
  if(step===2){eye.textContent=(test?'DEMOSTRACIÓN · ':'')+o.eyebrow;title.textContent=o.title;sub.textContent=kind==='level'?`NIVEL ${lvl||stats().level} · ${rankFor(lvl||stats().level)}`:o.subtitle;note.textContent=o.description;if(!reduced)soundEffect(kind==='level'?'level':'unlock')}
 };
 if(!reduced){for(let i=0;i<(innerWidth<650?23:54);i++){const p=document.createElement('span'),ang=Math.random()*Math.PI*2,dist=110+Math.random()*Math.min(550,innerWidth*.55);p.className='cine-particle';p.style.cssText=`--sz:${2+Math.random()*5}px;--tx:${Math.cos(ang)*dist}px;--ty:${Math.sin(ang)*dist}px;--duration:${1.2+Math.random()*2}s;--delay:${Math.random()*1.2}s`;scene.querySelector('.cine-starfield').appendChild(p)}}
 scene.querySelector('#closeScene').addEventListener('click',closeCinema);scene.querySelector('#skipScene').addEventListener('click',()=>next(2));
 scene.addEventListener('click',e=>{if(e.target===scene)closeCinema()});scene.focus();
 if(reduced)next(2);else{soundEffect('save');cineTimers.push(setTimeout(()=>next(1),1250),setTimeout(()=>next(2),3400))}
}
function renderCinemaStudio(){
 head('Sala de cinemáticas','Secuencias originales 2D para ascensos, capítulos y logros. Las imágenes se ven directamente en la aplicación.');
 const volume=Number.isFinite(Number(state.cineVolume))?Number(state.cineVolume):65;
 $('#screen').innerHTML=`<section class="cine-studio-head"><div><div class="cine-kicker">ESTUDIO AUDIOVISUAL · ULTIMATE 2.4</div><h3>${esc(THEMES[state.theme].cine)}</h3><p>Una experiencia de anime sin vídeo externo, 3D pesado ni personajes de franquicias. Las escenas usan arte vectorial original, partículas, movimiento 2D y sonidos sintéticos opcionales.</p><button class="btn" id="featuredScene" type="button">▶ Probar secuencia principal</button></div><div class="cine-studio-art">${cineActorSVG(state.theme)}</div></section><div class="sectionhead"><h3>Galería de escenas</h3><span class="description">5 escenas · 3 universos</span></div><div class="cine-grid">${Object.values(CINEMA_SCENES).map((o,i)=>`<article class="cine-card"><div class="stage-num">ESCENA 0${i+1} · ${esc(o.slug).toUpperCase()}</div><h3>${esc(o.title)}</h3><p>${esc(o.description)}</p><button class="btn secondary cine-preview" type="button" data-scene="${esc(o.kind)}">▶ Reproducir escena</button></article>`).join('')}</div><div class="sectionhead"><h3>Configuración audiovisual</h3></div><div class="cine-options"><div class="card"><h3>Sonido</h3><p>Los efectos son sintetizados en el navegador. No usamos música comercial.</p><button class="btn secondary" id="cineSound" type="button">${state.sound?'🔊 Desactivar sonidos':'🔇 Activar sonidos'}</button><label for="cineVolume">Volumen de efectos · <strong id="volumeText">${volume}%</strong></label><input id="cineVolume" type="range" min="0" max="100" step="5" value="${volume}" aria-label="Volumen de los efectos"></div><div class="card"><h3>Accesibilidad y comodidad</h3><p>Durante el registro diario puedes desactivar las escenas automáticas y mantener el modo ligero.</p><label for="cineMotion">Animaciones</label><select class="selector" id="cineMotion"><option value="full" ${state.cineMotion==='full'?'selected':''}>Completas</option><option value="lite" ${state.cineMotion==='lite'?'selected':''}>Reducidas (sin partículas)</option></select><label style="margin:12px 0 0;display:flex;gap:8px;align-items:center"><input id="cineAuto" type="checkbox" ${state.autoScenes===false?'':'checked'}> Mostrar escenas al conseguir hitos</label></div></div><div class="cine-notice">Nota: los temas visuales se cambian desde «Universo visual». La configuración y la rutina permanecen guardadas en el navegador actual. La sincronización de esta fase se activa en Cuenta y sincronización, después de configurar Supabase.</div>`;
 $('#featuredScene').onclick=()=>rpgCinematic('level',true,stats().level+1);
 document.querySelectorAll('.cine-preview').forEach(b=>b.onclick=()=>rpgCinematic(b.dataset.scene,true));
 $('#cineSound').onclick=()=>{state.sound=!state.sound;markSettingsChange();save();scheduleCloudSync();renderCinemaStudio();if(state.sound)soundEffect('unlock')};
 $('#cineVolume').oninput=e=>{state.cineVolume=Number(e.target.value);$('#volumeText').textContent=state.cineVolume+'%';save()};
 $('#cineMotion').onchange=e=>{state.cineMotion=e.target.value;markSettingsChange();save();scheduleCloudSync()};
 $('#cineAuto').onchange=e=>{state.autoScenes=e.target.checked;markSettingsChange();save();scheduleCloudSync()};
}

function renderGuide(){head('Guía y respaldo','La aplicación funciona localmente con un historial previsto para dos años, ampliable. Sincroniza tus registros desde Cuenta y sincronización una vez configurada la nube.');$('#screen').innerHTML=`<div class="helpgrid"><div class="card"><h3>1 · Registrar entrenamientos</h3><p>Elige semana (hasta 104 o más) y día. Tras cada ejercicio escribe <strong>peso, repeticiones por serie separadas por / y RIR final</strong>. Ejemplo: <strong>40 · 8/8/7 · 2</strong>. Presiona Guardar. Si faltan repeticiones, queda en borrador y no suma XP.</p></div><div class="card"><h3>2 · El sistema de niveles y misiones</h3><p>+10 XP por ejercicio registrado, +30 XP por día completo y +50 XP por semana completa. Cada 350 XP subes de nivel y ves una cinemática. Cambia entre tres temas. Misiones, medallas, árbol y capítulos se calculan a partir de los entrenamientos completados.</p></div><div class="card"><h3>3 · Copias de seguridad</h3><p>El navegador conserva una copia local y un espejo en IndexedDB cuando está disponible. La nube se configura desde <strong>Cuenta y sincronización</strong>. <strong>Exporta un JSON cada semana</strong> y guárdalo junto con tu Excel: eso evita perder tu historia si cambias de navegador, equipo o ubicación del archivo.</p></div><div class="card"><h3>4 · Compatibilidad con Excel</h3><p>Exporta un CSV con las mismas columnas de la hoja <strong>REGISTRO</strong> del Excel original. Para traer datos existentes, abre el Excel, selecciona REGISTRO y guárdalo como <strong>CSV UTF-8</strong> (solo esa hoja). La sincronización automática funciona entre dispositivos cuando configuras tu cuenta en la nube.</p></div></div><div class="sectionhead"><h3>Herramientas de archivo</h3></div><div class="actions"><button class="btn" id="exportJSON">Exportar respaldo JSON</button><button class="btn secondary" id="exportCSV">Exportar CSV para Excel</button><button class="btn secondary" id="loadJSON">Importar respaldo JSON</button><button class="btn secondary" id="loadCSV">Importar CSV desde Excel</button></div><div class="card"><h3>Personalización, años e inicio del calendario</h3><div class="row" style="flex-wrap:wrap;gap:10px;margin-bottom:15px"><label for="horizonWeeks">Horizonte de historial</label><select id="horizonWeeks" class="selector" style="max-width:210px"><option value="52" ${horizon()===52?'selected':''}>1 año · 52 semanas</option><option value="104" ${horizon()===104?'selected':''}>2 años · 104 semanas</option><option value="custom" ${![52,104].includes(horizon())?'selected':''}>Personalizado · ${horizon()} semanas</option></select><button class="btn secondary" id="addYear" type="button">+ 1 año (52 semanas)</button></div><p>Los ciclos de ocho semanas son bloques de evaluación; los registros y el nivel RPG nunca se reinician al cambiar de ciclo.</p><div class="row" style="flex-wrap:wrap"><label for="startDate">Fecha del primer lunes</label><input type="date" class="field" id="startDate" style="max-width:210px" value="${esc(state.startDate)}"></div><p>Guarda el archivo HTML y tus respaldos en una carpeta propia. El navegador puede borrar sus datos locales, así que el JSON semanal sigue siendo importante. Al activar la nube, tu historial se almacena en el proyecto Supabase con acceso restringido a tu cuenta mediante políticas RLS. Si lo publicas en GitHub Pages, el código es público; nunca publiques contraseñas ni claves secretas.</p><button class="btn ghost" id="clearData" type="button">Borrar todos mis registros de esta aplicación</button><p class="info">Atención: esta acción solo borra los datos locales de esta aplicación, no borra tus CSV, JSON ni tu archivo de Excel.</p></div>`;$('#exportJSON').onclick=exportJSON;$('#exportCSV').onclick=exportCSV;$('#loadJSON').onclick=()=>$('#importJson').click();$('#loadCSV').onclick=()=>$('#importCsv').click();$('#startDate').addEventListener('change',e=>{state.startDate=e.target.value;markSettingsChange();save();scheduleCloudSync();toast('Fecha inicial actualizada.')});$('#horizonWeeks').onchange=e=>{const v=e.target.value;if(v==='custom')return;state.week=Math.min(state.week,Math.max(recordedWeekMax(),Number(v)));state.totalWeeks=Math.max(recordedWeekMax(),Number(v));markSettingsChange();save();scheduleCloudSync();renderGuide();toast('Horizonte actualizado; tus registros anteriores se conservan.')};$('#addYear').onclick=()=>{state.totalWeeks=Math.min(MAX_WEEKS,horizon()+52);markSettingsChange();save();scheduleCloudSync();renderGuide();toast('Se añadieron 52 semanas más al historial.')};$('#clearData').addEventListener('click',()=>{if(cloudUser){toast('Para proteger tus datos, cierra sesión y usa un respaldo antes de borrar registros.');return}if(confirm('¿Borrar definitivamente los registros locales? Antes exporta un respaldo JSON.')){state.records={};save();render();toast('Registros locales borrados.')}})}
function download(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
function exportJSON(){state.lastBackupAt=new Date().toISOString();save();const payload={app:'AscensoMuscular',version:4,exportedAt:new Date().toISOString(),state};download(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),'Ascenso_Muscular_Respaldo_'+new Date().toISOString().slice(0,10)+'.json');toast('Respaldo completo descargado. Guárdalo en otra carpeta o nube privada.')}
function csvcell(x){const t=String(x??'');return '"'+t.replaceAll('"','""')+'"'}
function exportCSV(){
 const head=['Semana','Fecha','Día','Sesión','ID','Ejercicio','Series plan','Reps objetivo','RIR objetivo','PESO (kg)','REPS REALIZADAS','RIR FINAL','Estado','Notas / variante','Ciclo','Año'];let lines=[head.map(csvcell).join(';')];let count=0;
 const keys=Object.keys(state.records).filter(k=>/^\d+:[A-Za-z0-9]+$/.test(k)).sort((a,b)=>Number(a.split(':')[0])-Number(b.split(':')[0])||a.localeCompare(b));
 for(const k of keys){const [ws,id]=k.split(':'),w=Number(ws),e=ROUTINE.find(x=>x.id===id);if(!e||w<1||w>MAX_WEEKS)continue;const r=entry(w,e);if(![r.peso,r.reps,r.rir,r.notas].some(x=>String(x??'').trim()))continue;const st=status(e,r);
 const line=[w,dateOf(w,e.dia),e.dia,e.sesion,e.id,e.ejercicio,e.series,`${e.min}–${e.max}`,e.rirMin===e.rirMax?e.rirMin:`${e.rirMin}–${e.rirMax}`,r.peso??'',r.reps??'',r.rir??'',st.done?'HECHO':'BORRADOR',r.notas??'',cycleIndex(w),yearIndex(w)];lines.push(line.map(csvcell).join(';'));count++}
 download(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8;'}),'Ascenso_Muscular_Historial_'+new Date().toISOString().slice(0,10)+'.csv');toast('CSV exportado: '+count+' ejercicios registrados. No incluye semanas vacías.');
}
function parseCSV(txt){txt=txt.replace(/^\ufeff/,'');const first=txt.split(/\r?\n/,1)[0];const delim=(first.match(/;/g)||[]).length>=(first.match(/\t/g)||[]).length && (first.match(/;/g)||[]).length>=(first.match(/,/g)||[]).length?';':((first.match(/\t/g)||[]).length>=(first.match(/,/g)||[]).length?'\t':',');let rows=[],row=[],cell='',quoted=false;for(let i=0;i<txt.length;i++){const c=txt[i];if(c==='"'){if(quoted&&txt[i+1]==='"'){cell+='"';i++}else quoted=!quoted}else if(c===delim&&!quoted){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&txt[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v.trim()!==''))rows.push(row);row=[];cell=''}else cell+=c}row.push(cell);if(row.some(v=>v.trim()!==''))rows.push(row);return rows}
function norm(s){return String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')}
$('#importJson').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const payload=JSON.parse(await file.text());if(payload.app!=='AscensoMuscular'||!payload.state||typeof payload.state.records!=='object')throw new Error('No es un respaldo de esta aplicación.');if(!confirm('¿Reemplazar tus registros locales con el respaldo?'))return;const s=payload.state;state={...state,...s,records:s.records||{},bodyMetrics:s.bodyMetrics||{}};for(const rec of Object.values(state.records)){if(rec&&typeof rec==='object')rec._updated=new Date().toISOString()}state._settingsUpdated=new Date().toISOString();if(!THEMES[state.theme])state.theme='grimorio';save();render();scheduleCloudSync();toast('Respaldo importado correctamente.')}catch(err){toast('No se pudo importar el JSON: '+err.message)}finally{e.target.value=''}});
$('#importCsv').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const rows=parseCSV(await file.text());const headerIndex=rows.findIndex(row=>{const c=row.map(norm);return c.includes('semana')&&c.includes('id')&&c.includes('pesokg')});if(headerIndex<0)throw new Error('No encontré la fila de encabezados. Exporta únicamente la hoja REGISTRO como CSV UTF-8.');const h=rows[headerIndex].map(norm);rows.splice(0,headerIndex+1);const ix=(...names)=>names.map(n=>h.indexOf(norm(n))).find(i=>i>=0);const iw=ix('Semana'),iid=ix('ID'),ip=ix('PESO (kg)','Peso kg'),ir=ix('REPS REALIZADAS'),ifinal=ix('RIR FINAL'),inote=ix('Notas / variante','Notas');if([iw,iid,ip,ir,ifinal].some(v=>v===undefined))throw new Error('El CSV no tiene las columnas requeridas de REGISTRO.');let count=0;for(const row of rows){const w=Number(row[iw]),id=row[iid],ref=ROUTINE.find(x=>x.id===id);if(!ref||w<1||w>MAX_WEEKS)continue;if(w>horizon())state.totalWeeks=Math.max(horizon(),w);const record={peso:(row[ip]||'').trim(),reps:(row[ir]||'').trim(),rir:(row[ifinal]||'').trim(),notas:inote===undefined?'':(row[inote]||'').trim()};if(Object.values(record).some(Boolean)){record._updated=new Date().toISOString();state.records[key(w,id)]=record;count++}}save();render();scheduleCloudSync();toast('CSV importado: '+count+' registros con algún dato.')}catch(err){toast('No se pudo importar el CSV: '+err.message)}finally{e.target.value=''}});
function soundEffect(kind='save'){
 if(!state.sound || Number(state.cineVolume)===0)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  const c=new AC(),t=c.currentTime;const patterns={
    save:[523,659],rest:[392,523,783],unlock:[392,494,587,784],level:[392,523,659,784,1046],
    ring:[220,330,440,660],ki:[300,450,600,900]};
  const fs=(kind==='level'&&state.theme==='ring')?patterns.ring:(kind==='level'&&state.theme==='ki')?patterns.ki:(patterns[kind]||patterns.save);
  fs.forEach((hz,i)=>{const o=c.createOscillator(),g=c.createGain(),tm=t+i*(kind==='level'?.16:.11);o.type=state.theme==='ring'?'triangle':state.theme==='ki'?'sawtooth':'sine';o.frequency.setValueAtTime(hz,tm);if(state.theme==='ki')o.frequency.exponentialRampToValueAtTime(hz*1.25,tm+.17);g.gain.setValueAtTime(.0001,tm);g.gain.exponentialRampToValueAtTime((kind==='level'?.065:.035)*Math.max(.01,Number(state.cineVolume??65)/100),tm+.03);g.gain.exponentialRampToValueAtTime(.0001,tm+.28);o.connect(g);g.connect(c.destination);o.start(tm);o.stop(tm+.3)});
  setTimeout(()=>c.close().catch(()=>{}),2000);
 }catch(e){console.info('Audio no disponible',e)}
}
function playChime(){soundEffect('level')}

function cinematic(level,test=false){rpgCinematic('level',test,level)}

/* ===== FASE 5 · GITHUB PAGES + SUPABASE · INICIO DE SESIÓN EXPLÍCITO ===== */
const CLOUD_CONFIG_KEY='ascenso-muscular-cloud-v1';
let cloudClient=null,cloudUser=null,cloudRunning=false,cloudAgain=false,cloudSyncTimer=null;
let cloudStatus='Nube sin conectar',cloudStatusKind='warning',cloudLastSync='',passwordRecoveryMode=false;
const defaultCloudSettings=()=>({url:'',publishableKey:''});
function getCloudConfig(){
 let stored=defaultCloudSettings();
 try{stored={...stored,...JSON.parse(localStorage.getItem(CLOUD_CONFIG_KEY)||'{}')}}catch(e){}
 const file=window.ASCENSO_CLOUD_CONFIG||{};
 if(isCloudValid(file))return {url:file.url.replace(/\/$/,''),publishableKey:file.publishableKey};
 return stored;
}
function isCloudValid(cfg){return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.url||'') && !/REEMPLAZAR/i.test(cfg.url||'') && /^(sb_publishable_[A-Za-z0-9_-]{12,}|eyJ[A-Za-z0-9_-]{30,})$/.test(cfg.publishableKey||'') && !/REEMPLAZAR/i.test(cfg.publishableKey||'')}
function cloudState(message,kind='warning'){cloudStatus=message;cloudStatusKind=kind;updateCloudBadge()}
function updateCloudBadge(){
 const b=$('#syncBadge'),text=$('#syncExplanation');if(!b)return;
 b.textContent='☁ '+cloudStatus;
 text.textContent=cloudUser?'Cuenta: '+cloudUser.email+' · Sincroniza con internet; conserva también respaldos JSON.':'Historial local disponible. Inicia sesión para enviar los cambios a tu cuenta.';
 const btn=$('#syncSidebarBtn');if(btn)btn.textContent=cloudUser?'Ver sincronización':'Cuenta y sincronización';
 const label=$('#cloudLiveStatus');if(label){label.className='cloud-flag '+cloudStatusKind;label.textContent=cloudStatus+(cloudLastSync?' · última: '+cloudLastSync:'')}
}
function markSettingsChange(){state._settingsUpdated=new Date().toISOString()}
function scheduleCloudSync(){if(!cloudUser)return;clearTimeout(cloudSyncTimer);cloudSyncTimer=setTimeout(()=>syncCloud(),850);cloudState(navigator.onLine?'Cambios por sincronizar':'Guardado local · sin conexión')}
function compareRevision(a,b){const x=(a&&a._updated)||'',y=(b&&b._updated)||'';return x.localeCompare(y)}
function samePayload(a,b){return JSON.stringify(a)===JSON.stringify(b)}
let cloudSdkPromise=null;
function loadCloudSdk(){
 if(window.supabase?.createClient)return Promise.resolve();
 if(cloudSdkPromise)return cloudSdkPromise;
 cloudSdkPromise=new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.async=true;
  const t=setTimeout(()=>{reject(new Error('No se pudo cargar Supabase: comprueba internet.'))},15000);
  s.onload=()=>{clearTimeout(t);window.supabase?.createClient?resolve():reject(new Error('Biblioteca Supabase no disponible'))};
  s.onerror=()=>{clearTimeout(t);reject(new Error('No se pudo cargar Supabase. Revisa la conexión.'))};
  document.head.appendChild(s);
 }).catch(e=>{cloudSdkPromise=null;throw e});
 return cloudSdkPromise;
}
async function initializeCloud(){
 const cfg=getCloudConfig();if(!isCloudValid(cfg)){cloudState('Configura Supabase en «Cuenta y sincronización»');return}
 try{
  await loadCloudSdk();if(cloudClient)return;
  cloudClient=window.supabase.createClient(cfg.url,cfg.publishableKey,{auth:{persistSession:false,autoRefreshToken:true,detectSessionInUrl:true}});
  cloudClient.auth.onAuthStateChange((event,session)=>{
   if(event==='PASSWORD_RECOVERY')passwordRecoveryMode=true;
   cloudUser=session?.user||null;
   if(cloudUser){cloudState(passwordRecoveryMode?'Recuperación de contraseña':'Sesión iniciada · comprobando nube');setTimeout(()=>syncCloud(),300)}
   else cloudState('Configurado · inicia sesión');
   if(state.view==='nube')render();else updateCloudBadge();
  });
  const {data,error}=await cloudClient.auth.getSession();if(error)throw error;
  cloudUser=data?.session?.user||null;
  if(cloudUser)await syncCloud();else cloudState('Configurado · inicia sesión');
 }catch(err){cloudState('Sin conexión: '+String(err.message||err),'error')}
 if(state.view==='nube')render();
}
async function syncCloud(){
 if(!cloudClient||!cloudUser)return;
 if(!navigator.onLine){cloudState('Sin internet · registro local conservado');return}
 if(cloudRunning){cloudAgain=true;return}
 cloudRunning=true;cloudState('Sincronizando…');
 try{
  const user=cloudUser;
  if(state._cloudOwner&&state._cloudOwner!==user.id){
   cloudState('Cuenta distinta: no se mezclaron registros','error');
   toast('Este dispositivo tiene datos de otra cuenta. Haz respaldo y usa una copia nueva del navegador.');
   return;
  }
  // Paginación: la API puede limitar la cantidad de filas por respuesta.
  let remoteRecords=[];
  for(let offset=0;offset<MAX_WEEKS*ROUTINE.length;offset+=400){
   const {data,error}=await cloudClient.from('ascenso_records').select('record_key,data').eq('owner_id',user.id).order('record_key').range(offset,offset+399);
   if(error)throw error;remoteRecords.push(...(data||[]));if(!data||data.length<400)break;
  }
  const {data:remoteRow,error:metaError}=await cloudClient.from('ascenso_settings').select('data').eq('owner_id',user.id).maybeSingle();
  if(metaError)throw metaError;
  if(cloudUser?.id!==user.id)return;
  const remoteMap=new Map(remoteRecords.map(r=>[r.record_key,r.data]));
  const validKeys=new Set([...Object.keys(state.records),...remoteMap.keys()].filter(k=>{const m=/^(\d+):([A-Za-z0-9]+)$/.exec(k);return m&&Number(m[1])>=1&&Number(m[1])<=MAX_WEEKS&&ROUTINE_IDS.has(m[2])}));
  let upload=[],pulled=0;
  for(const k of validKeys){
   const local=state.records[k],remote=remoteMap.get(k);
   if(local&&remote){
    if(compareRevision(local,remote)<0||(compareRevision(local,remote)===0&&!samePayload(local,remote))){state.records[k]=remote;pulled++}
    else if(!samePayload(local,remote))upload.push({owner_id:user.id,record_key:k,data:local});
   }else if(remote){state.records[k]=remote;pulled++}
   else if(local)upload.push({owner_id:user.id,record_key:k,data:local});
  }
  const meta=remoteRow?.data;
  const localMeta={theme:state.theme,startDate:state.startDate,sound:state.sound,cineVolume:state.cineVolume,cineMotion:state.cineMotion,autoScenes:state.autoScenes,totalWeeks:state.totalWeeks,bodyMetrics:state.bodyMetrics||{},_updated:state._settingsUpdated||''};
  let uploadMeta=false;
  if(meta){
   if(compareRevision(localMeta,meta)<0||(compareRevision(localMeta,meta)===0&&!samePayload(localMeta,meta))){
    state.theme=THEMES[meta.theme]?meta.theme:'grimorio';state.startDate=meta.startDate||'';state.sound=Boolean(meta.sound);
    state.cineVolume=Number.isFinite(Number(meta.cineVolume))?Number(meta.cineVolume):65;
    state.cineMotion=meta.cineMotion==='lite'?'lite':'full';state.autoScenes=meta.autoScenes!==false;
    state.totalWeeks=Math.min(MAX_WEEKS,Math.max(104,Number(meta.totalWeeks)||104));
    state.bodyMetrics=meta.bodyMetrics&&typeof meta.bodyMetrics==='object'?meta.bodyMetrics:{};
    state._settingsUpdated=meta._updated||'';
   }else if(!samePayload(localMeta,meta))uploadMeta=true;
  }else uploadMeta=true;
  state._cloudOwner=user.id;save();
  // Solicitudes pequeñas para no exceder límites del proveedor.
  for(let i=0;i<upload.length;i+=150){
   const {error}=await cloudClient.from('ascenso_records').upsert(upload.slice(i,i+150),{onConflict:'owner_id,record_key'});if(error)throw error;
  }
  if(uploadMeta){
   const data={theme:state.theme,startDate:state.startDate,sound:state.sound,cineVolume:state.cineVolume,cineMotion:state.cineMotion,autoScenes:state.autoScenes,totalWeeks:state.totalWeeks,bodyMetrics:state.bodyMetrics||{},_updated:state._settingsUpdated||''};
   const {error}=await cloudClient.from('ascenso_settings').upsert({owner_id:user.id,data},{onConflict:'owner_id'});if(error)throw error;
  }
  cloudLastSync=new Date().toLocaleTimeString('es-EC',{hour:'2-digit',minute:'2-digit'});
  cloudState('Sincronizado ✓','ok');if(pulled)toast('Recuperados '+pulled+' registros desde la nube.');
  if(['registro','inicio','logros','nube','trayectoria','progreso'].includes(state.view))render();
 }catch(err){cloudState('Error: '+String(err.message||err),'error');console.warn('Ascenso: sincronización pendiente',err)}
 finally{cloudRunning=false;if(cloudAgain){cloudAgain=false;setTimeout(()=>syncCloud(),600)}}
}
async function saveCloudConfig(){
 const url=$('#cloudUrl').value.trim().replace(/\/$/,''),publishableKey=$('#cloudPublicKey').value.trim();
 if(!isCloudValid({url,publishableKey})){toast('Revisa la URL y la clave publicable de Supabase.');return}
 if(cloudClient){toast('Proyecto ya activo. Para cambiarlo, guarda respaldo y vuelve a abrir la página.');return}
 try{localStorage.setItem(CLOUD_CONFIG_KEY,JSON.stringify({url,publishableKey}))}catch(e){toast('No se puede guardar configuración. Edita cloud-config.js.');return}
 toast('Configuración almacenada.');await initializeCloud();render();
}
async function loginCloud(signup){
 if(!cloudClient){toast('Primero configura Supabase.');return}
 const email=($('#cloudEmail')?.value||'').trim(),password=$('#cloudPassword')?.value||'';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||password.length<8){toast('Correo válido y contraseña de al menos 8 caracteres.');return}
 cloudState(signup?'Creando cuenta…':'Iniciando sesión…');
 try{
  const result=signup?await cloudClient.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}}):await cloudClient.auth.signInWithPassword({email,password});
  if(result.error)throw result.error;
  if(signup&&!result.data.session)toast('Revisa tu correo y confirma tu cuenta. Después inicia sesión.');
  else toast(signup?'Cuenta creada.':'Sesión iniciada; comprobando nube.');
  if($('#cloudPassword'))$('#cloudPassword').value='';
  if(cloudUser)await syncCloud();render();
 }catch(err){cloudState('Acceso: '+String(err.message||err),'error');toast('No se pudo acceder: '+String(err.message||err))}
}
async function requestPasswordReset(){
 if(!cloudClient)return;
 const email=($('#cloudEmail')?.value||'').trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast('Introduce tu correo en la casilla antes de restablecer.');return}
 const {error}=await cloudClient.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
 if(error)toast('No se pudo enviar la recuperación: '+error.message);else toast('Si la cuenta existe, revisa el enlace de recuperación en tu correo.');
}
async function changeRecoveredPassword(){
 if(!cloudClient||!passwordRecoveryMode)return;
 const pass=($('#cloudNewPassword')?.value||'');if(pass.length<10){toast('Usa una contraseña nueva de al menos 10 caracteres.');return}
 const {error}=await cloudClient.auth.updateUser({password:pass});
 if(error){toast('No se pudo cambiar: '+error.message);return}
 passwordRecoveryMode=false;toast('Contraseña actualizada. Cierra sesión e ingresa con la nueva.');await cloudClient.auth.signOut();cloudUser=null;render();
}
async function logoutCloud(){
 if(!cloudClient)return;
 try{
  if(!navigator.onLine){toast('Para cerrar sesión y evitar pérdida de registros pendientes, conéctate a internet.');return}
  await syncCloud();
  if(cloudStatusKind!=='ok'){toast('Primero consigue el estado «Sincronizado ✓» o guarda un JSON.');return}
  const {error}=await cloudClient.auth.signOut();if(error)throw error;
  cloudUser=null;cloudState('Sesión cerrada · datos locales no eliminados');toast('Sesión cerrada. Tus registros locales siguen en este dispositivo.');render();
 }catch(err){toast('No se pudo cerrar sesión: '+err.message)}
}
function renderCloud(){
 head('Cuenta y sincronización','Fase 5 · Historial de 104 semanas ampliables, privado por usuario y accesible desde tus dos dispositivos.');
 const cfg=getCloudConfig(),configured=isCloudValid(cfg),online=navigator.onLine;
 let html=`<div class="card"><div class="row" style="flex-wrap:wrap"><h3>Estado de la nube</h3><span id="cloudLiveStatus" class="cloud-flag ${cloudStatusKind}">${esc(cloudStatus)}</span></div>
 <p>Registra tus entrenamientos normalmente. Al iniciar sesión con internet, los registros locales y remotos se comparan por ejercicio y semana. La aplicación comprueba cambios aproximadamente cada 30 segundos mientras está abierta.</p>
 <div class="cloud-alert">${online?'🟢 Conexión disponible':'🟠 Sin conexión · guarda localmente'}. La contraseña NO se guarda en el código. Nunca publiques claves <strong>secret</strong> ni <strong>service_role</strong>.</div></div>`;
 if(!configured){
  html+=`<div class="card" style="margin-top:14px"><h3>Configura Supabase</h3><p>Primero ejecuta <strong>SUPABASE_TABLAS.sql</strong> en tu proyecto. Luego introduce la URL pública y la clave publishable. Para que funcione automáticamente en ambos dispositivos, edita el archivo <strong>cloud-config.js</strong> antes de publicarlo.</p>
  <div class="cloud-form"><div class="full"><label>URL de tu proyecto</label><input id="cloudUrl" autocomplete="url" placeholder="https://abc123.supabase.co"></div><div class="full"><label>Clave publishable (pública)</label><input id="cloudPublicKey" autocomplete="off" placeholder="sb_publishable_..."></div></div>
  <div class="cloud-actions"><button class="btn" id="cloudSaveCfg">Guardar configuración</button></div></div>`;
 }else if(passwordRecoveryMode){
  html+=`<div class="card" style="margin-top:14px"><h3>Restablecer contraseña</h3><p>Se abrió una sesión temporal de recuperación desde el correo.</p><label>Nueva contraseña (mínimo 10 caracteres)<input type="password" id="cloudNewPassword" autocomplete="new-password"></label>
  <div class="cloud-actions"><button class="btn" id="cloudNewPasswordBtn">Cambiar contraseña</button></div></div>`;
 }else if(!cloudUser){
  html+=`<div class="card" style="margin-top:14px"><h3>Entra con tu cuenta personal</h3><p>Utiliza el mismo correo y contraseña en ambos dispositivos. La app <strong>no mantiene la sesión tras cerrar y reabrir</strong> la página, como solicitaste.</p>
  <div class="cloud-form"><div><label>Correo electrónico</label><input id="cloudEmail" type="email" autocomplete="username" placeholder="tu@correo.com"></div><div><label>Contraseña</label><input id="cloudPassword" type="password" autocomplete="current-password" placeholder="Mínimo 8 caracteres"></div></div>
  <div class="cloud-actions"><button class="btn" id="cloudLogin">Iniciar sesión</button><button class="btn secondary" id="cloudSignup">Crear cuenta una vez</button><button class="btn ghost" id="cloudReset">Olvidé mi contraseña</button></div></div>`;
 }else{
  html+=`<div class="card" style="margin-top:14px"><h3>Cuenta conectada</h3><p><strong>${esc(cloudUser.email||'Cuenta privada')}</strong></p><p>La protección depende de que el SQL de RLS esté aplicado en Supabase. La web pública no expone tu historial por sí sola.</p>
  <p class="cloud-alert">Si registras el <strong>mismo ejercicio y semana simultáneamente sin conexión</strong> en dos equipos, puede prevalecer una edición. Usa un dispositivo a la vez y verifica «Sincronizado ✓» antes de cambiar.</p>
  <div class="cloud-actions"><button class="btn" id="cloudSyncNow">Sincronizar ahora</button><button class="btn secondary" id="cloudBackupNow">Descargar respaldo JSON</button><button class="btn ghost" id="cloudLogout">Cerrar sesión</button></div></div>`;
 }
 html+=`<div class="card" style="margin-top:14px"><h3>Prueba recomendada</h3><ol class="cloud-steps"><li>Desde la laptop, inicia sesión y registra un solo ejercicio de prueba en la semana 1.</li><li>Espera a que diga «Sincronizado ✓».</li><li>Desde el celular abre la misma URL, entra con la misma cuenta y pulsa «Sincronizar ahora».</li><li>Verifica peso, repeticiones y RIR. Después edita el ejercicio en el celular y comprueba el cambio en la laptop.</li><li>Al finalizar puedes empezar tu historial nuevo con registros reales; no hace falta migrar datos antiguos.</li></ol><p class="info">Guarda periódicamente un respaldo JSON privado. Los datos que quedan localmente en el navegador siguen visibles allí aunque cierres sesión.</p></div>`;
 $('#screen').innerHTML=html;updateCloudBadge();
 if($('#cloudSaveCfg'))$('#cloudSaveCfg').onclick=saveCloudConfig;
 if($('#cloudLogin'))$('#cloudLogin').onclick=()=>loginCloud(false);
 if($('#cloudSignup'))$('#cloudSignup').onclick=()=>loginCloud(true);
 if($('#cloudReset'))$('#cloudReset').onclick=requestPasswordReset;
 if($('#cloudNewPasswordBtn'))$('#cloudNewPasswordBtn').onclick=changeRecoveredPassword;
 if($('#cloudSyncNow'))$('#cloudSyncNow').onclick=syncCloud;
 if($('#cloudBackupNow'))$('#cloudBackupNow').onclick=exportJSON;
 if($('#cloudLogout'))$('#cloudLogout').onclick=logoutCloud;
}
$('#syncSidebarBtn').addEventListener('click',()=>setView('nube'));
window.addEventListener('online',()=>syncCloud());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncCloud()});
setInterval(()=>{if(cloudUser && !document.hidden)syncCloud()},30000);


/* === Ascenso Muscular Ultimate: progress screen, rest timer and settings === */
let restEndsAt=0,restRemainingMs=0,restInterval=null,restPaused=false,restTotalMs=0;
function priorHint(week,e){
 for(let w=week-1;w>=1;w--){const r=entry(w,e);if(status(e,r).done)return `Último registro · S${w}: ${esc(r.peso)} kg · ${esc(r.reps)} reps · RIR ${esc(r.rir)}`}
 return 'Primera sesión registrada para este ejercicio';
}
function restDuration(str){if(str.includes('2–3'))return 150;if(str.includes('90–150'))return 120;return 120}
function startRest(spec){restTotalMs=restRemainingMs=restDuration(spec)*1000;restPaused=false;restEndsAt=Date.now()+restRemainingMs;
 $('#restTimer').hidden=false;$('#restTitle').textContent=`Descanso ${spec} · ajustable`;$('#restPause').textContent='Ⅱ';clearInterval(restInterval);restInterval=setInterval(tickRest,170);tickRest()}
function tickRest(){if(restPaused)return;restRemainingMs=Math.max(0,restEndsAt-Date.now());const ss=Math.ceil(restRemainingMs/1000);$('#restTime').textContent=String(Math.floor(ss/60)).padStart(2,'0')+':'+String(ss%60).padStart(2,'0');$('#restFill').style.width=(100*restRemainingMs/Math.max(1,restTotalMs))+'%';
 if(restRemainingMs<=0){clearInterval(restInterval);restInterval=null;$('#restTitle').textContent='¡Descanso terminado!';$('#restTimer').classList.add('rest-finished');soundEffect('rest');setTimeout(()=>$('#restTimer')?.classList.remove('rest-finished'),1800)}}
$('#restPause').addEventListener('click',()=>{if(!restInterval&&restRemainingMs<=0)return;restPaused=!restPaused;if(restPaused){restRemainingMs=Math.max(0,restEndsAt-Date.now());$('#restPause').textContent='▶'}else{restEndsAt=Date.now()+restRemainingMs;$('#restPause').textContent='Ⅱ'}});
$('#restAdd').addEventListener('click',()=>{if($('#restTimer').hidden)return;restRemainingMs+=30000;restTotalMs+=30000;restEndsAt=Date.now()+restRemainingMs;tickRest()});
$('#restClose').addEventListener('click',()=>{clearInterval(restInterval);restInterval=null;$('#restTimer').hidden=true});
$('#toggleSound').addEventListener('click',()=>{state.sound=!state.sound;markSettingsChange();save();scheduleCloudSync();render();if(state.sound)soundEffect('save');toast(state.sound?'Efectos sonoros activados':'Efectos silenciados')});
$('#demoSceneSidebar').addEventListener('click',()=>cinematic(stats().level+1,true));
window.addEventListener('keydown',e=>{if(e.key==='Escape')closeCinema()});
function latestExerciseWeek(e){for(let w=recordedWeekMax();w>=1;w--)if(status(e,entry(w,e)).done)return w;return 0}
function seriesSum(e,r){return String(r.reps).split('/').reduce((a,x)=>a+Number(x||0),0)}
function recommendation(e){
 const w=latestExerciseWeek(e);if(!w)return 'Registra tu primera sesión para activar las recomendaciones.';
 const r=entry(w,e),reps=String(r.reps||'').split('/').map(Number),rir=num(r.rir),kg=num(r.peso);
 if(reps.every(x=>x>=e.max)&&rir>=e.rirMin){
  const increment=kg>=0?Math.max(.5,Math.round(kg*.025*2)/2):null;
  return `Semana ${w}: alcanzaste ${e.max} repeticiones en todas las series. Si la técnica fue estable y la carga es comparable, considera subir aproximadamente 2–5 % en la próxima sesión${increment!==null?' (incremento orientativo desde '+esc(r.peso)+' kg; revisa los discos disponibles)':''}.`;
 }
 if(reps.some(x=>x<e.min))return `Semana ${w}: alguna serie quedó por debajo del mínimo. Prioriza recuperar rendimiento o ajustar la carga para mantener el rango.`;
 return `Semana ${w}: mantén la carga y trata de sumar repeticiones sin sacrificar el RIR objetivo.`;
}
function safeSeriesData(e){const a=[];for(let w=1;w<=recordedWeekMax();w++){const r=entry(w,e);if(status(e,r).done)a.push({w,kg:num(r.peso),reps:seriesSum(e,r)})}return a}
function sparkline(data){
 const vals=data.filter(p=>Number.isFinite(p.kg));if(!vals.length)return '<div class="info">Todavía no hay registros completos para este ejercicio.</div>';
 let ymin=Math.min(...vals.map(x=>x.kg)),ymax=Math.max(...vals.map(x=>x.kg));if(ymin===ymax){ymin-=2;ymax+=2}
 const xMin=vals[0].w,xMax=vals[vals.length-1].w,x=w=>35+(w-xMin)/Math.max(1,xMax-xMin)*340,y=v=>165-(v-ymin)/(ymax-ymin)*120;
 const nodes=vals.map(p=>`${x(p.w)},${y(p.kg)}`).join(' ');
 const ticks=[...new Set([xMin,Math.round(xMin+(xMax-xMin)/4),Math.round((xMin+xMax)/2),Math.round(xMin+3*(xMax-xMin)/4),xMax])];
 return `<svg viewBox="0 0 405 206" role="img" aria-label="Evolución de carga de las semanas ${xMin} a ${xMax}" width="100%"><line x1="30" y1="172" x2="387" y2="172" stroke="var(--line)" stroke-width="2"/><line x1="30" y1="28" x2="30" y2="172" stroke="var(--line)" stroke-width="2"/>${ticks.map(w=>`<text fill="var(--muted)" font-size="10" text-anchor="middle" x="${x(w)}" y="193">S${w}</text>`).join('')}<polyline points="${nodes}" fill="none" stroke="var(--accent2)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${vals.map((p,i)=>`<circle cx="${x(p.w)}" cy="${y(p.kg)}" r="4.2" fill="var(--accent)"/><title>S${p.w} · ${p.kg} kg · ${p.reps} reps</title>${i===0||i===vals.length-1?`<text fill="var(--text)" font-size="10" text-anchor="middle" x="${x(p.w)}" y="${Math.max(17,y(p.kg)-12)}">${p.kg} kg</text>`:''}`).join('')}</svg>`;
}
function renderProgress(){
 head('Progreso muscular','Análisis longitudinal de cargas y repeticiones: historial ampliable por años. Las cargas no miden directamente cuánto músculo ganas.');
 let select=state.progressExercise||'P01';if(!ROUTINE.find(e=>e.id===select))select='P01';const ex=ROUTINE.find(e=>e.id===select),st=stats();
 let complete=0,sets=0,repCount=0;for(const [k,r] of Object.entries(state.records)){const id=k.split(':')[1],e=ROUTINE.find(e=>e.id===id);if(e&&status(e,r).done){complete++;sets+=e.series;repCount+=seriesSum(e,r)}}
 const all=safeSeriesData(ex),last=latestExerciseWeek(ex),win=Number(state.chartWindow)||16;
 const list=win===0?all:all.filter(x=>x.w>=Math.max(1,last-win+1));
 const opts=ROUTINE.map(e=>`<option value="${e.id}" ${e.id===select?'selected':''}>${esc(e.dia)} · ${esc(e.ejercicio)}</option>`).join('');
 const history=st.byWeek.slice(-8);
 $('#screen').innerHTML=`<div class="dashboard-hero"><h3>Tu progreso durante años</h3><p>Compara cargas en el mismo ejercicio y con la misma máquina. El progreso muscular también requiere medidas, fotografías y evaluación de recuperación.</p></div><div class="metric-list"><div class="metric"><strong>${complete}</strong><small>Ejercicios completados</small></div><div class="metric"><strong>${sets}</strong><small>Series registradas</small></div><div class="metric"><strong>${repCount}</strong><small>Repeticiones acumuladas</small></div></div><div class="chart-panel"><h3>Historial de cargas</h3><div class="timeline-tools"><div style="flex:1;min-width:220px"><label for="exerciseChart">Ejercicio</label><select class="selector" id="exerciseChart" style="width:100%;margin-top:8px">${opts}</select></div><div><label for="chartWindow">Período</label><select id="chartWindow" class="selector" style="margin-top:8px"><option value="8" ${win===8?'selected':''}>8 semanas</option><option value="16" ${win===16?'selected':''}>16 semanas</option><option value="32" ${win===32?'selected':''}>32 semanas</option><option value="52" ${win===52?'selected':''}>1 año</option><option value="0" ${win===0?'selected':''}>Todo el historial</option></select></div></div><div style="margin-top:20px">${sparkline(list)}</div><p class="chart-label">${last?'Último registro completo: semana '+last+' · '+esc(entry(last,ex).peso)+' kg · '+esc(entry(last,ex).reps)+' repeticiones.':'Sin registros completos todavía.'}</p><div class="progress-reco"><strong>Próximo paso:</strong> ${recommendation(ex)}</div></div><div class="chart-panel"><h3>Últimas semanas con actividad</h3>${history.length?history.map(row=>`<div style="display:flex;align-items:center;gap:10px;margin:10px 0"><span class="chart-label" style="min-width:75px">Semana ${row.week}</span><div style="flex:1;background:var(--panel2);border-radius:99px;height:13px;overflow:hidden"><div style="width:${row.done/35*100}%;background:var(--accent2);height:100%;border-radius:99px"></div></div><small>${row.done}/35</small></div>`).join(''):'<p class="info">Todavía no hay registros de entrenamiento.</p>'}</div>`;
 $('#exerciseChart').onchange=e=>{state.progressExercise=e.target.value;save();renderProgress()};$('#chartWindow').onchange=e=>{state.chartWindow=Number(e.target.value);save();renderProgress()};
}
function renderTimeline(){
 head('Trayectoria y temporadas','Dos años iniciales, 13 ciclos de ocho semanas y posibilidad de seguir ampliando el historial.');
 const h=horizon(),st=stats(),selectedCycle=cycleIndex(state.week),totalYears=Math.ceil(h/52),lastRec=recordedWeekMax();
 const years=Array.from({length:totalYears},(_,yi)=>{
  const start=yi*52+1,end=Math.min(h,(yi+1)*52);let completions=0,days=0;
  for(let w=start;w<=end;w++)for(const e of ROUTINE)if(status(e,entry(w,e)).done)completions++;
  const cycles=[];for(let from=start;from<=end;){const to=Math.min(end,cycleStart(from)+7);let n=0;const buttons=[];for(let w=from;w<=to;w++){let c=0;for(const e of ROUTINE)if(status(e,entry(w,e)).done)c++;n+=c;buttons.push(`<button class="timeline-week ${c===35?'done':''} ${w===state.week?'active':''}" data-week="${w}" title="Semana ${w} · ${c}/35 ejercicios"><strong>S${w}</strong><small>${c}/35</small></button>`)}cycles.push(`<section class="timeline-cycle"><h4>Ciclo ${cycleIndex(from)} · Semanas ${from}–${to}${from>cycleStart(from)?' (continuación)':''}</h4><p>${n} de ${(to-from+1)*35} ejercicios registrados</p><div class="timeline-weeks">${buttons.join('')}</div></section>`);from=to+1}
  return `<section class="timeline-year"><h3>Año ${yi+1} · semanas ${start}–${end}</h3><p>${completions} de ${(end-start+1)*35} ejercicios registrados. Los ciclos permiten revisar tu rutina sin reiniciar tu personaje.</p><div class="timeline-cycles">${cycles.join('')}</div></section>`;
 }).join('');
 const measures=Object.entries(state.bodyMetrics||{}).sort(([a],[b])=>b.localeCompare(a)).slice(0,12);
 const measureRows=measures.map(([date,m])=>`<tr><td>${esc(date)}</td><td>${esc(m.weight||'—')}</td><td>${esc(m.waist||'—')}</td><td>${esc(m.notes||'—')}</td></tr>`).join('');
 $('#screen').innerHTML=`<section class="timeline-hero"><div><div class="eyebrow">PLAN DE LARGO PLAZO</div><h3>Tu historia continúa después de la semana 8</h3><p>Las 8 semanas son un ciclo de programación, no una fecha de caducidad. Mantienes el mismo personaje, XP y récords a lo largo de toda la trayectoria. Revisa las cargas, los ejercicios y la recuperación al cerrar cada ciclo.</p></div><div class="timeline-stats"><div class="timeline-stat"><b>${h}</b><small>semanas disponibles</small></div><div class="timeline-stat"><b>${selectedCycle}</b><small>ciclo seleccionado</small></div><div class="timeline-stat"><b>${st.activeWeeks}</b><small>semanas con actividad</small></div><div class="timeline-stat"><b>${st.level}</b><small>nivel RPG total</small></div></div><div class="timeline-tools"><button class="btn" id="timelineRegister">Registrar semana ${state.week}</button><button class="btn secondary" id="timelineAdd52">+ 52 semanas</button><button class="btn ghost" id="timelineBackup">Exportar respaldo JSON</button></div></section><p class="timeline-footnote">Puedes seleccionar cualquier semana del año 1 o 2. Si necesitas tres años, amplía 52 semanas más. Las semanas futuras no generan XP hasta que completes registros. No es necesario realizar los mismos ejercicios durante dos años sin revisión.</p>${years}<section class="body-log"><h3>Medidas corporales opcionales</h3><p>Guarda peso y cintura ocasionalmente para complementar las marcas de fuerza. No son una estimación directa de masa muscular. Si no quieres, deja esta sección sin usar.</p><div class="body-fields"><label>Fecha<input id="metricDate" class="field" type="date" value="${new Date().toISOString().slice(0,10)}"></label><label>Peso corporal (kg)<input id="metricWeight" class="field" type="text" inputmode="decimal" placeholder="ej. 93,0"></label><label>Cintura (cm)<input id="metricWaist" class="field" type="text" inputmode="decimal" placeholder="opcional"></label></div><label style="display:block;margin:11px 0;color:var(--muted);font-size:11px">Nota opcional<input class="field" id="metricNotes" type="text" maxlength="180" placeholder="Energía, descanso, medidas..."></label><button class="btn" id="metricSave">Guardar medición</button>${measures.length?`<div style="overflow-x:auto;margin-top:15px"><table class="metric-history"><thead><tr><th>Fecha</th><th>Peso kg</th><th>Cintura cm</th><th>Notas</th></tr></thead><tbody>${measureRows}</tbody></table></div>`:''}</section>`;
 document.querySelectorAll('.timeline-week').forEach(b=>b.onclick=()=>{state.week=Number(b.dataset.week);save();setView('registro')});
 $('#timelineRegister').onclick=()=>setView('registro');$('#timelineAdd52').onclick=()=>{state.totalWeeks=Math.min(MAX_WEEKS,h+52);markSettingsChange();save();scheduleCloudSync();renderTimeline();toast('Se añadieron 52 semanas. Tu historial permanece intacto.')};$('#timelineBackup').onclick=exportJSON;
 $('#metricSave').onclick=()=>{const date=$('#metricDate').value,weight=$('#metricWeight').value.trim(),waist=$('#metricWaist').value.trim(),notes=$('#metricNotes').value.trim();if(!/^\d{4}-\d\d-\d\d$/.test(date)){toast('Elige una fecha válida.');return}if(!weight&&!waist){toast('Introduce al menos una medida.');return}if([weight,waist].some(x=>x&&!Number.isFinite(num(x)))){toast('Las medidas deben ser números.');return}if(weight&&(num(weight)<20||num(weight)>450)){toast('Comprueba el peso corporal.');return}if(waist&&(num(waist)<20||num(waist)>300)){toast('Comprueba la medida de cintura.');return}state.bodyMetrics[date]={weight,waist,notes,_updated:new Date().toISOString()};markSettingsChange();save();scheduleCloudSync();renderTimeline();toast('Medición guardada. También se incluye en el respaldo JSON.')};
}
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('PWA offline no disponible',e)))}

$('#themeSelect').addEventListener('change',e=>{state.theme=e.target.value;markSettingsChange();save();scheduleCloudSync();render();toast('Tema visual actualizado.')});document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));render();restoreIDBIfNeeded();initializeCloud();
