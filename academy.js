/* ARVEX Academy — premium interactive learning space. */
const ACADEMY_MISSIONS = [
 {id:"market-structure",track:"MARKET INTELLIGENCE",level:"01",title:"Прочитай структуру рынка",brief:"Цена обновляет максимумы, но последний откат пробил предыдущий локальный минимум.",question:"Какое действие лучше соответствует наблюдаемой структуре?",options:["Сразу открыть LONG: раньше был рост","Отметить возможную смену структуры и дождаться подтверждения","Увеличить плечо, чтобы компенсировать неопределённость"],answer:1,explain:"Пробой важного минимума может указывать на ослабление восходящей структуры. Это не готовый сигнал: дождись подтверждения и заранее определи точку отмены сценария.",reward:40},
 {id:"false-breakout",track:"PRICE ACTION",level:"02",title:"Ложный пробой",brief:"Свеча вышла выше сопротивления, но закрылась обратно под уровнем на повышенном объёме.",question:"Что логичнее проверить перед решением?",options:["Считать пробой подтверждённым по одному касанию","Проверить закрытие, повторный тест и реакцию цены","Открыть позицию только потому, что объём вырос"],answer:1,explain:"Выход за уровень без удержания цены может оказаться ложным пробоем. Нужен контекст: закрытие свечи, ретест и поведение цены после него.",reward:40},
 {id:"risk-engine",track:"RISK ENGINEERING",level:"03",title:"Рассчитай допустимый риск",brief:"Демо-капитал $10 000. Риск на идею — 1%, стоп находится в 2% от входа.",question:"Какой номинал позиции соответствует этому риску без учёта комиссий?",options:["$500","$5 000","$10 000"],answer:1,explain:"1% от $10 000 — это $100 допустимого убытка. $100 / 0,02 = $5 000 номинала. Плечо влияет на маржу, но не отменяет риск позиции.",reward:50},
 {id:"correlation",track:"PORTFOLIO LAB",level:"04",title:"Найди скрытый риск портфеля",brief:"Открыты LONG по BTC и ETH. Обе позиции имеют одинаковый долларовый риск, а рынок резко снижается.",question:"Как правильнее оценить совокупный риск?",options:["Считать позиции полностью независимыми","Оценить общий сценарий падения и корреляцию активов","Учитывать только прибыльную позицию"],answer:1,explain:"Коррелированные активы могут падать одновременно. Риск портфеля оценивают по общему стресс-сценарию, а не только по каждой позиции отдельно.",reward:50},
 {id:"trade-discipline",track:"TRADER PSYCHOLOGY",level:"05",title:"Останови торговлю вовремя",brief:"Дневной лимит потерь достигнут. Через несколько минут появляется очень привлекательная идея.",question:"Какое действие сохраняет торговую дисциплину?",options:["Остановиться до следующего торгового дня","Удвоить размер, чтобы быстрее вернуть убыток","Передвинуть стоп дальше"],answer:0,explain:"Дневной лимит — заранее установленное правило остановки. Попытка отыграться увеличивает риск и разрушает систему.",reward:40},
 {id:"post-trade",track:"PRO WORKFLOW",level:"06",title:"Разбери результат сделки",brief:"Сделка закрылась в плюс, но вход был сделан без подтверждения и с нарушением плана.",question:"Как правильно оценить качество этой сделки?",options:["Хорошая сделка, потому что получена прибыль","Плохая сделка по процессу, даже если результат положительный","Повторить вход тем же размером"],answer:1,explain:"Качество решения оценивают по соблюдению плана и управлению риском, а не только по случайному исходу одной сделки.",reward:50}
];
const ACADEMY_STORAGE_KEY="arvex_academy_progress_v1";
let academyState={completed:{},attempts:0,correct:0,active:null,feedback:null};
let academyRefreshPending=false;
let academyRefreshDone=false;
if(typeof schoolTab!=="undefined"&&schoolTab==="lessons")schoolTab="overview";
function loadAcademyState(){
 try{
  const raw=JSON.parse(localStorage.getItem(ACADEMY_STORAGE_KEY)||"{}");
  const done=raw&&raw.completed&&typeof raw.completed==="object"&&!Array.isArray(raw.completed)?raw.completed:{};
  academyState={completed:Object.fromEntries(Object.entries(done).filter(([id,v])=>ACADEMY_MISSIONS.some(m=>m.id===id)&&v===true)),attempts:Math.max(0,Number(raw.attempts)||0),correct:Math.max(0,Number(raw.correct)||0),active:null,feedback:null};
 }catch(e){academyState={completed:{},attempts:0,correct:0,active:null,feedback:null};}
}
function saveAcademyState(){
 try{localStorage.setItem(ACADEMY_STORAGE_KEY,JSON.stringify({completed:academyState.completed,attempts:academyState.attempts,correct:academyState.correct}));}catch(e){}
}
loadAcademyState();
function academyIsPremium(){return typeof Access!=="undefined"&&Access.isPremium();}
function academyPaywallHTML(){
 return '<section class="academy-paywall"><div class="academy-orbit"><span>✦</span><i></i><b></b></div><div class="academy-kicker">ARVEX · PREMIUM EDUCATION</div><h2>Не просто изучай рынок.<br><em>Учись принимать решения.</em></h2><p>Интерактивная среда для практики анализа, риск-менеджмента и торговой дисциплины. Не набор скучных лекций, а рыночные ситуации и разбор решений.</p><div class="academy-paywall-grid"><div><b>01 / Market Lab</b><span>Структура, уровни и рыночные сценарии.</span></div><div><b>02 / Risk Engine</b><span>Капитал, экспозиция и лимиты.</span></div><div><b>03 / Missions</b><span>Практические задания с обратной связью.</span></div><div><b>04 / Pro Journal</b><span>Разбор решений и дисциплина.</span></div></div><div class="academy-lock-note">Доступ открывается с активным ARVEX Premium.</div><button class="primary academy-buy" data-premium-purchase>Открыть Premium ↗</button><small>Все задания учебные. Академия не обещает доход и не выдаёт торговые сигналы.</small></section>';
}
function academyHeaderHTML(){
 const done=Object.keys(academyState.completed).length,pct=Math.round(done/ACADEMY_MISSIONS.length*100);
 return '<section class="academy-hero"><div class="academy-hero-top"><span class="academy-kicker">ARVEX LEARNING SYSTEM</span><span class="academy-live"><i></i> PREMIUM ACCESS</span></div><h2>Твоя лаборатория<br><em>рыночных решений.</em></h2><p>Изучай сценарии, проверяй гипотезы и тренируй дисциплину на виртуальном рынке.</p><div class="academy-progress"><div><span>Прогресс программы</span><b>'+done+' / '+ACADEMY_MISSIONS.length+' миссий</b></div><i><b style="width:'+pct+'%"></b></i></div></section>';
}
function academyMissionCard(m){
 const done=!!academyState.completed[m.id];
 return '<button class="academy-mission '+(done?'is-done':'')+'" data-academy-action="open" data-id="'+m.id+'"><span class="academy-mission-number">'+m.level+'</span><span class="academy-mission-copy"><small>'+m.track+'</small><b>'+m.title+'</b><em>'+m.brief+'</em></span><span class="academy-mission-status">'+(done?'✓':'↗')+'</span></button>';
}
function academyOverviewHTML(){
 const done=Object.keys(academyState.completed).length,next=ACADEMY_MISSIONS.find(m=>!academyState.completed[m.id])||ACADEMY_MISSIONS[0];
 return academyHeaderHTML()+'<div class="academy-section-head"><div><span>YOUR TRAINING PATH</span><h3>Маршрут развития</h3></div><b>'+done+'/'+ACADEMY_MISSIONS.length+'</b></div><button class="academy-feature" data-academy-action="open" data-id="'+next.id+'"><span class="academy-feature-icon">✦</span><span><small>РЕКОМЕНДУЕМ СЕЙЧАС · '+next.track+'</small><b>'+next.title+'</b><em>'+next.brief+'</em></span><strong>Начать ↗</strong></button><div class="academy-track-grid"><article><span>01</span><b>Market Intelligence</b><small>Структура и поведение цены</small></article><article><span>02</span><b>Risk Engineering</b><small>Капитал и риск-сценарии</small></article><article><span>03</span><b>Portfolio Lab</b><small>Совокупная экспозиция</small></article><article><span>04</span><b>Trader Psychology</b><small>Решения под давлением</small></article></div><div class="academy-section-head"><div><span>CONTINUE LEARNING</span><h3>Последние миссии</h3></div><button class="ghost" data-academy-tab="missions">Все миссии</button></div>'+ACADEMY_MISSIONS.slice(0,3).map(academyMissionCard).join("");
}
function academyMissionsHTML(){
 return academyHeaderHTML()+'<div class="academy-section-head"><div><span>FIELD ASSIGNMENTS</span><h3>Практические миссии</h3></div><b>'+Object.keys(academyState.completed).length+' / '+ACADEMY_MISSIONS.length+'</b></div><p class="academy-intro">Каждая миссия — отдельная рыночная ситуация. Выбери решение, получи разбор и закрепи навык.</p>'+ACADEMY_MISSIONS.map(academyMissionCard).join("");
}
function academyMissionDetailHTML(m){
 const done=!!academyState.completed[m.id];
 return '<button class="back-btn" data-academy-action="back">← К миссиям</button><article class="academy-case"><div class="academy-case-top"><span>'+m.track+'</span><b>CASE '+m.level+'</b></div><h3>'+m.title+'</h3><div class="academy-scenario"><small>MARKET SCENARIO</small><p>'+m.brief+'</p></div><h4>'+m.question+'</h4><div class="academy-options">'+m.options.map((o,i)=>'<button data-academy-action="answer" data-id="'+m.id+'" data-option="'+i+'">'+String.fromCharCode(65+i)+' <span>'+o+'</span></button>').join("")+'</div>'+(academyState.feedback?'<div class="academy-feedback '+(academyState.feedback.correct?'good':'bad')+'"><b>'+(academyState.feedback.correct?'Верное решение':'Разбор ситуации')+'</b><p>'+m.explain+'</p>'+(done?'<small>Миссия уже пройдена. Повтор не меняет прогресс.</small>':'')+'</div>':'')+'<div class="academy-case-foot"><span>Награда за миссию</span><b>+'+m.reward+' XP</b></div></article>';
}
function academyLabHTML(){
 return academyHeaderHTML()+'<div class="academy-section-head"><div><span>RISK ENGINE</span><h3>Лаборатория риска</h3></div><b>SIMULATION</b></div><div class="academy-lab card"><p>Проверь, как расстояние до стопа влияет на размер позиции. Все значения виртуальные.</p><label class="lbl" for="academyCapital">Демо-капитал, $</label><input class="field" id="academyCapital" type="number" min="100" max="1000000" step="100" value="10000"><label class="lbl" for="academyRisk">Риск на идею: <b id="academyRiskLabel">1%</b></label><input id="academyRisk" type="range" min="0.25" max="3" step="0.25" value="1"><label class="lbl" for="academyStop">Стоп-дистанция: <b id="academyStopLabel">2%</b></label><input id="academyStop" type="range" min="0.25" max="10" step="0.25" value="2"><div class="academy-lab-result"><small>РАСЧЁТНЫЙ НОМИНАЛ ПОЗИЦИИ</small><b id="academyNotional">$5,000.00</b><span id="academyLoss">Допустимый убыток: $100.00</span></div><small class="muted">Упрощённая формула: допустимый убыток ÷ стоп-дистанция. Комиссии, гэпы и проскальзывание не включены.</small></div>';
}
function academyLibraryHTML(){
 const terms=typeof GLOSSARY!=="undefined"?GLOSSARY.slice(0,24):[];
 return academyHeaderHTML()+'<div class="academy-section-head"><div><span>REFERENCE DESK</span><h3>Библиотека понятий</h3></div><b>'+terms.length+' TERMS</b></div><div class="academy-library">'+terms.map(t=>'<article><b>'+t.term+'</b><p>'+t.def+'</p></article>').join("")+'</div>';
}
function academyUpdateLab(){
 const cap=Math.max(0,Number($("academyCapital")?.value)||0),risk=Math.max(.25,Number($("academyRisk")?.value)||1),stop=Math.max(.25,Number($("academyStop")?.value)||2),loss=cap*risk/100,notional=loss/(stop/100);
 const fmt=v=>"$"+v.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
 if($("academyRiskLabel"))$("academyRiskLabel").textContent=risk.toFixed(2)+"%";
 if($("academyStopLabel"))$("academyStopLabel").textContent=stop.toFixed(2)+"%";
 if($("academyNotional"))$("academyNotional").textContent=fmt(notional);
 if($("academyLoss"))$("academyLoss").textContent="Допустимый убыток: "+fmt(loss);
}
function academyRenderContent(){
 const box=$("schoolBody");if(!box)return;
 if(academyState.active){const m=ACADEMY_MISSIONS.find(x=>x.id===academyState.active);box.innerHTML=m?academyMissionDetailHTML(m):academyMissionsHTML();return;}
 if(schoolTab==="missions")box.innerHTML=academyMissionsHTML();
 else if(schoolTab==="lab")box.innerHTML=academyLabHTML();
 else if(schoolTab==="library")box.innerHTML=academyLibraryHTML();
 else box.innerHTML=academyOverviewHTML();
 if(schoolTab==="lab")academyUpdateLab();
}
function renderSchool(){
 const box=$("schoolBody");if(!box)return;
 document.querySelectorAll("#schoolSeg button").forEach(b=>b.classList.toggle("on",b.dataset.tab===schoolTab));
 if(!academyIsPremium()){
  box.innerHTML=academyPaywallHTML();
  if(typeof Access!=="undefined"&&typeof Cloud!=="undefined"&&Cloud.isIn()&&!academyRefreshPending&&!academyRefreshDone){academyRefreshPending=true;Access.refresh().finally(()=>{academyRefreshPending=false;academyRefreshDone=true;if(typeof activeScreen==="undefined"||activeScreen==="school")renderSchool();});}
  return;
 }
 if(schoolTab==="masterclass"&&typeof renderLegacySchool==="function"){renderLegacySchool();return;}
 academyRenderContent();
}
document.addEventListener("click",e=>{if(e.target.closest('.nav [data-go="school"]'))academyRefreshDone=false;const seg=e.target.closest("#schoolSeg button[data-tab]");if(seg){academyState.active=null;academyState.feedback=null;}},true);
document.addEventListener("click",e=>{
 const tab=e.target.closest("[data-academy-tab]");
 if(tab){schoolTab=tab.dataset.academyTab;academyState.active=null;renderSchool();return;}
 const b=e.target.closest("[data-academy-action]");if(!b)return;
 const action=b.dataset.academyAction,id=b.dataset.id;
 if(action==="open"&&ACADEMY_MISSIONS.some(m=>m.id===id)){academyState.active=id;academyState.feedback=null;renderSchool();return;}
 if(action==="back"){academyState.active=null;academyState.feedback=null;schoolTab="missions";renderSchool();return;}
 if(action==="answer"){
  const m=ACADEMY_MISSIONS.find(x=>x.id===id),choice=Number(b.dataset.option);if(!m||!Number.isInteger(choice)||choice<0||choice>=m.options.length)return;
  const correct=choice===m.answer;academyState.attempts++;if(correct){academyState.correct++;if(!academyState.completed[id]){academyState.completed[id]=true;if(typeof awardOnce==="function"){const reward=awardOnce("masterclass","academy-"+id,m.reward);if(reward.awarded&&typeof showToast==="function")showToast("Миссия пройдена · +"+m.reward+" XP");}}}
  academyState.feedback={correct:correct,explain:m.explain};saveAcademyState();renderSchool();
 }
});
document.addEventListener("input",e=>{if(["academyCapital","academyRisk","academyStop"].includes(e.target.id))academyUpdateLab();});
