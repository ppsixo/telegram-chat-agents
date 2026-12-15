
'use strict';

const $ = selector => document.querySelector(selector);
const view = $('#view'), overlay = $('#overlay'), hint = $('#hint'), tabs = $('#tabs');
const styles = ['Classic','Ponytail','Bob','Topknot','Side Sweep','Buns'];
const names = ['Mike','Pip','Luna','Sunny','Ollie','Coco'];
const people = ['Lisa','Alex','Lily','Noah','Max','Sofia','Mark Davis','Lucas Hill','Kate','Theo'];
const colors = ['ffa990 e85d70','92c6ff 4277da','ffb1d6 eb589c','9ccfe4 43929f','ffc085 ef7f32','ddb6ff 8652db','9ebcff 535ae5','8be7bd 379769','ffb486 f15d7d','79c3fe 4583dd'];
const cards = ['fff5dc ffe6bc','dff5ff cce8ff','ffebf0 ffd5e0','def7ee beefde','efe9ff e3d8ff','fff0df ffe2d5'];
const times = ['9:41','9:38','9:34','9:16','9:05','8:47','Tue','Mon','Sun','Sat'];
const chats = [
  ['12 days already!','I think Mike just moved','Wait, really? 👀','How close are we?','One more message, I think','Come on, Mike! 🐣','Look at those little wings 🥹','Has he been working out? 😂','Time for a new look'],
  ['Dinner by the river?','I’ll book a table.','Meet at six?'],
  ['I made a playlist for the trip.','I added our favorite.','I love that song'],
  ['The new café is open.','Want to try it together?','Coffee tomorrow?'],
  ['My train arrives at noon.','I’ll be at the station.','See you soon ❤️'],
  ['The view from the hill was amazing.','And the colors!','That sunset was unreal'],
  ['Let’s split the cost.','Deal!'],['I heard this on the radio.','Love this song 😄'],
  ['What was the album called?','I found that playlist ❤️'],['See you on Friday!']
];
const summaries = [
  'You and Lisa raised me for 30 days. She joked I’d been working out and loved my new look. 🥹',
  'You’re booking a table by the river. Alex suggested meeting at six.',
  'Lily made a playlist for the trip and loved the song you added.',
  'You talked about trying a new café. Noah suggested coffee tomorrow.',
  'Max arrives by train at noon. You agreed to meet at the station.',
  'You and Sofia loved the colors of the sunset from the hill.'
];
const drafts = ['I think Mike likes it too! 🐥','Six works for me. See you there!','Let’s play it first on our trip.','How about ten tomorrow?','I’ll be by the main entrance.','Let’s go back next weekend!'];
const paths = {
  back:'M15 4l-8 8 8 8', close:'M6 6l12 12M6 18L18 6', plus:'M4 12h16M12 4v16',
  search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 15l6 6',
  clip:'M17 11l-7 7a3 3 0 0 1-4-4L16 4a4 4 0 0 1 5 6L10 21A6 6 0 0 1 2 12L12 2',
  send:'M12 20V4m-7 7 7-7 7 7', check:'M2 13l4 4L17 6m-7 9 2 2L23 6',
  clock:'M21 12a9 9 0 1 1-9-9m0 0v9l6 3M16 3l1 1m2 2 1 1',
  chats:'M3 19l1-4C-1 9 4 3 10 3s10 5 7 11q-3 5-10 4zM10 20c6 0 11-5 10-10 3 2 3 6 1 8l1 3-4-1q-4 2-8 0Z',
  contacts:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 18c0-6 12-6 12 0',
  settings:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  calls:'M4 3q2-2 4 1l2 4-2 3q2 4 6 5l2-2 5 2q2 1 0 4C14 26-2 9 4 3Z',
  edit:'M10 4H4v16h16v-6M10 15l1-4 9-9 3 3-9 9Z',
  photo:'M3 6h4l2-2h6l2 2h4v14H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  calendar:'M3 5h18v16H3ZM3 10h18M8 3v4m8-4v4',
  gift:'M2 8h20v4H2ZM4 12v9h16v-9M12 21V8C1 7 7-3 12 8c5-11 11-1 0 0'
};
function icon(name) {
  const fill = ['calls','chats'].includes(name) ? 'fill="currentColor" stroke-width=".5"' : '';
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}" ${fill}/></svg>`;
}
function escapeHTML(text) {
  return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function avatar(i) {
  const [light,dark] = colors[i].split(' ');
  return `<span class="avatar" aria-hidden="true" style="--light:#${light};--dark:#${dark}">${people[i].split(' ').map(s=>s[0]).join('')}</span>`;
}
function duck(i, size, look='idle', live=false, stage=stages[i], style=looks[i]) {
  const svg = Duck.svg({stage,style,look});
  return `<span class="duck ${live?'live':''}" aria-hidden="true" style="--size:${size}px">${svg}</span>`;
}
function button(action, content, label='', cls='') {
  return `<button type="button" class="${cls}" data-action="${action}" ${label?`aria-label="${escapeHTML(label)}"`:''}>${content}</button>`;
}
function wallpaper() {
  // A small repeating pattern drawn in the same coordinate system as the phone.
  return `<svg class="wallpaper" aria-hidden="true"><defs><pattern id="paper" width="182" height="174" patternUnits="userSpaceOnUse" patternTransform="rotate(-17)">
    <g fill="none" stroke="#286442" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round">
      <path d="M7 25l32-10-19 25-2-10ZM18 30l21-15M71 15q-6-10-12-3t12 21q18-15 12-21t-12 3ZM133 32h24v10q-12 15-24 0zm24 3q12 2 0 8m-14-14c-6-8 5-6 0-13"/>
      <path d="M43 69a15 15 0 1 1 30 0q0 17-17 15l-9 4 2-7q-6-5-6-12zm9-3v2m10-2v2m-10 5q5 6 10 0M100 48l6-15 3 15 13 3-13 3-3 12-4-12-12-3z"/>
      <path d="M10 107V81l19-3v23m-19 6a5 4 0 1 1-1-2m20-4a5 4 0 1 1-1-2M75 143q-7-17 9-20t17 15l-5 10zm5 3-2 7 15 3 1-6m-10 8q1 7 6 2"/>
      <path d="M128 110h32v24h-32zm3 21 9-11 9 10 4-5 5 6m-5-15a3 3 0 1 1-6 0 3 3 0 1 1 6 0M88 86l28-7-6 26-8-7-5 4 1-8zm10 8 18-15"/>
      <circle cx="45" cy="139" r="13"/><path d="M29 142q-3 11 22-1t10-7m81-53 4 6 8-2-4 7 5 6-9-1-3 7-3-7-8 1 5-6-5-7 8 2z"/>
      <path d="M16 55h8m-4-4v8m47 48h8m-4-4v8m46 31h9m-4-4v8m46-82h9m-4-4v8m-14 92q-6-9-9-2t9 13q12-9 9-13t-9 2z"/>
    </g></pattern></defs><rect width="100%" height="100%" fill="url(#paper)"/></svg>`;
}
function bubble(text,mine=false,time='9:41',prefix='',cls='') {
  return `<div class="bubble ${mine?'mine':''} ${cls}">${prefix}${escapeHTML(text)}<time>${time}${mine?icon('check'):''}</time></div>`;
}
function composer() {
  return `<form class="composer">${button('tools',icon('clip'),'Message options')}
    <label><input aria-label="Message" maxlength="160" placeholder="Message" autocomplete="off">${icon('clock')}</label>
    <button class="send" aria-label="Send">${icon('send')}</button></form>`;
}
function header(title,sub,right) {
  return `<header>${button('back',icon('back'),'Back','glass round')}<strong class="glass">${escapeHTML(title)}<small>${sub}</small></strong>${right}</header>`;
}
function fit() {
  const area = $('main');
  $('#frame').style.setProperty('--zoom',Math.min((area.clientWidth-16)/428,area.clientHeight/900,1.3));
}
window.addEventListener('resize', fit);
fit();


let current, page, modal, progress, selection, unlocked, referenced;
let looks, stages, extra, replies, timer = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const primary = (action,text) => button(action,text,'','primary');
const close = () => button('dismiss',icon('close'),'Close','glass close');
const date = text => `<div class="date">${text}</div>`;
const later = (ms, task) => { clearTimeout(timer); timer=setTimeout(task,ms); };
function guide(action,text) {
  hint.dataset.action=action;
  hint.textContent=text;
}
function reset() {
  looks=[0,0,1,0,4,2];
  stages=['egg','baby','grown','grown','grown','grown'];
  extra=people.map(()=>[]);
  replies=names.map(()=>null);
  progress=0;
  unlocked=referenced=false;
  openChat(0);
}
function clearOverlay() {
  overlay.innerHTML='';
  modal='';
  view.inert=tabs.inert=false;
}
function panel(type,html) {
  modal=type;
  view.inert=tabs.inert=true;
  overlay.innerHTML=html;
  (overlay.querySelector('.primary') || overlay.querySelector('button'))?.focus({preventScroll:true});
  if(document.activeElement.matches(':focus-visible')===false) document.activeElement.blur();
}
function navigate(name,content,isChat=false) {
  clearTimeout(timer);
  clearOverlay();
  page=name;
  document.body.dataset.page=name;
  tabs.hidden=isChat;
  view.innerHTML=`<section class="page ${isChat?'chat':''}">${isChat?wallpaper():''}${content}</section>`;
  const messages=$('.messages');
  if(messages) messages.scrollTop=messages.scrollHeight;
}
function chatHint() {
  if(current!==0 || referenced) guide('back',referenced?'Back to agent':'Back to chats');
  else if(progress===0) guide('pet','Tap the egg');
  else if(progress===1) guide('pet','Watch Mike grow');
  else guide('back','Open Chats');
}
function openChat(i,fromQuote=false) {
  current=i;
  referenced=fromQuote;
  const lines= i===0 ? chats[i].slice(0,[5,7,9,9][progress]) : [...chats[i]];
  if(!i && progress===3) lines.push(looks[0]===5?'The little buns!! 🥹':'That’s so Mike 🥹');
  const pet=i<6 ? button('pet',duck(i,119,'idle',true),i===0?(progress?'Mike':'Egg'):`Open ${names[i]}`,`pet ${!i&&!progress?'egg':''}`) : '';
  const online=!i&&!progress?'last seen recently':'<span class="blue">online</span>';
  let messages=date(!i && progress>1?'18 days ago':'Today');
  lines.forEach((text,n)=>{
    const mine=i?n%2===1:n===1||n===4||n===8;
    if(!i&&n===7) messages+=date('Today');
    messages+=bubble(text,mine,!i&&n<5?`9:${36+n}`:times[i],'',fromQuote&&n===(i?lines.length-1:0)?'highlight':'');
  });
  navigate('chat',header(people[i],online,button('profile',avatar(i),'Chat details','glass round'))+pet+
    `<div class="messages">${messages+extra[i].map(text=>bubble(text,true)).join('')}</div>`+composer(),true);
  if(fromQuote) $('.messages').scrollTop=i?$('.messages').scrollHeight:0;
  chatHint();
}
function sheetBody(child,action,text) {
  const pair=progress===0?bubble(chats[0][3],false,'9:39')+bubble(chats[0][4],true,'9:40'):bubble(chats[0][7],false,'9:40')+bubble(chats[0][8],true);
  return `<div class="peek" aria-hidden="true">${pair}</div><section class="sheet" role="dialog" aria-modal="true" aria-label="Mike">${close()}${child}${primary(action,text)}</section>`;
}
function showMike() {
  if(current!==0) return openAgent(current);
  if(progress>=2) return customize();
  const first=progress===0;
  const days=first?12:30;
  const body=`<div id="preview">${duck(0,172,'idle',true,first?'egg':'junior')}</div>
    <h1>Mike</h1><p>Growing together with Lisa for ${days} days.</p>
    ${first?`<div class="progress wait">Egg<span>Hatchling</span></div>
      <div class="info">${icon('chats')}<div><b>Daily Chat</b><small>Grow closer every day you chat with each other.</small></div>
        ${icon('gift')}<div><b>Gifts</b><small>Give your pet extra growth points with gifts.</small></div>
        ${icon('calendar')}<div><b>Milestones</b><small>Choose a new look when Mike is fully grown.</small></div></div>`
    :`<div class="progress">✓ Fully Grown</div><div class="days">${Array.from({length:30},(_,n)=>`<span style="--delay:${n*22}ms">${n+1}</span>`).join('')}</div>`}`;
  panel('grow',sheetBody(body,first?'understood':'customize',first?'👌 Understood':'Customize'));
  guide(first?'understood':'customize',first?'Understood':'Customize Mike');
  later(first?1000:650,()=>{
    if(first) {
      $('.progress').classList.remove('wait');
      $('.progress').textContent='✓ Hatchling';
      $('.peek').innerHTML=bubble(chats[0][4],true,'9:40')+bubble(chats[0][5],false,'9:41','','just-in');
      $('header small').innerHTML='<span class="blue">online</span>';
    }
    $('#preview').innerHTML=duck(0,172,'happy',true,first?'baby':'grown');
    $('#preview').className='morph';
  });
}
function customize() {
  if(page!=='chat') openChat(0);
  clearTimeout(timer);
  selection=looks[0];
  const tiles=styles.map((name,i)=>`<button data-action="style:${i}" aria-pressed="${i===selection}">${duck(0,77,'idle',false,'grown',i)}${name}</button>`).join('');
  panel('style',sheetBody(`<h2>Customize Mike</h2><div id="preview">${duck(0,190,'idle',true,'grown',selection)}</div>
    <h3>Hairstyles</h3><div class="hairstyles">${tiles}</div>`,'save','Save Look'));
  guide('save','Save look');
}
function selectStyle(i) {
  selection=i;
  document.querySelectorAll('.hairstyles button').forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
  $('#preview').innerHTML=duck(0,190,'happy',true,'grown',selection);
  if(!reduced) $('#preview').animate([{transform:'scale(.7,.84) rotate(-8deg)'},{transform:'scale(1.05) rotate(3deg)'},{transform:'none'}],{duration:420,easing:'ease-out'});
}
function returnToLisa(save=false) {
  const hatch=progress===0;
  const origin=$('#preview').getBoundingClientRect();
  if(save) { looks[0]=selection; replies[0]=null; }
  progress=save?3:hatch?1:Math.max(progress,2);
  stages[0]=hatch?'baby':'grown';
  openChat(0);
  const target=$('.pet').getBoundingClientRect();
  const zoom=target.width/120;
  const dy=((origin.top+origin.height/2)-(target.top+target.height/2))/zoom;
  const dx=(origin.left-target.left+(origin.width-target.width)/2)/zoom;
  if(!reduced) $('.pet').animate([{transform:`translate(${dx}px,${dy}px) scale(1.5)`},{transform:`translate(${dx*.34}px,${dy*.16}px) rotate(10deg)`},{transform:'translateY(4px)'},{transform:'none'}],{duration:730,easing:'ease-in-out'});
}
function tabIcon() { return duck(0,27,'happy',false,'grown'); }
function listRows() {
  const filter=$('.search')?.value.toLowerCase()||'';
  return people.map((name,i)=>{
    const last=extra[i].at(-1)||(i?chats[i].at(-1):progress===3?(looks[0]===5?'The little buns!! 🥹':'That’s so Mike 🥹'):chats[0][[4,6,8][progress]]);
    return name.toLowerCase().includes(filter)?button(`chat:${i}`,`${avatar(i)}<span><time>${times[i]}</time><strong>${name}</strong><small>${escapeHTML(page==='contacts'?(i<6?'online':'last seen recently'):last)}</small></span>`,'','row'):'';
  }).join('')||date('No chats found');
}
function home(which='chats') {
  const title={agents:'Agents',chats:'Chats',contacts:'Contacts',settings:'Settings'}[which];
  let content='';
  if(which==='agents') {
    content=`<div class="grid">${names.map((name,i)=>{
      const [lo,hi]=cards[i].split(' ');
      return `<button class="card" data-action="agent:${i}" style="--lo:#${lo};--hi:#${hi};--delay:${i*38}ms">
        ${duck(i,108,i?'idle':'happy',true)}<strong>${name}</strong><small>${avatar(i)}${people[i]}</small></button>`;
    }).join('')}</div>`;
  } else if(which==='settings') {
    content=`<div class="options" style="bottom:315px"><h2>Chat Agents</h2><p>An offline concept. All conversations are examples. Nothing is sent or saved.</p>${button('reset','Replay from the egg')}${button('chats','Return to chats')}</div>`;
  } else content=`<div class="list"><div id="rows"></div></div>`;
  navigate(which,`<header>${button('edit','Edit','','glass')}<strong>${title}</strong>
    ${button(which==='agents'?'new':'search',icon(which==='agents'?'plus':'search'),which==='agents'?'New conversation':'Search','glass round')}</header>${content}`);
  if($('#rows')) $('#rows').innerHTML=listRows();
  const morph=!unlocked&&which==='chats';
  tabs.style.setProperty('--tab',['contacts','agents','chats','settings'].indexOf(which));
  tabs.innerHTML=['Contacts',morph?'Calls':'Agent','Chats','Settings'].map((name,i)=>{
    const action=['contacts','agents','chats','settings'][i];
    return `<button data-action="${action}" ${action===which?'aria-current="page"':''}>${name==='Agent'?tabIcon():icon(name.toLowerCase())}${name}</button>`;
  }).join('');
  if(morph) {
    unlocked=true;
    const slot=tabs.children[1];
    later(620,()=>{
      slot.classList.add('vanish');
      later(185,()=>{
        slot.className='morph';
        slot.innerHTML=tabIcon()+'Agent';
      });
    });
  }
  guide(which==='agents'?'agent:0':'agents',which==='agents'?'Talk to Mike':'Open Agent');
}


function lookAt(look) {
  const hero=$('#hero');
  hero.dataset.look=look;
  hero.innerHTML=duck(current,181,look,true);
}
function prompts() {
  const i=current;
  return `<div class="choices">${date('How can I help?')}
    ${button('summary',avatar(i)+`Summarize my chat with ${people[i]}`,'','prompt')}
    ${button('photos',icon('photo')+'Find shared photos','','prompt')}
    ${button('draft',icon('edit')+'Draft a reply','','prompt')}</div>`;
}
function replyHTML(i,answer) {
  const quote=button('quote',avatar(i)+`<span><strong>${people[i]}</strong>${chats[i].at(i?-1:0)}</span>`+icon('back'),'Open quoted message','quote');
  return bubble(answer,false,'9:41',quote,'just-in');
}
function openAgent(i) {
  current=i;
  const last=replies[i];
  const body=last?`<div class="messages">${date('Today')}${bubble(last.request,true)}${replyHTML(i,last.answer)}</div>`:prompts();
  navigate('agent',header(names[i],'AI agent',button('profile',duck(i,39),'Agent details','glass round'))+
    `<div id="hero" class="${last?'sent':''}"></div>`+body+composer(),true);
  lookAt(last?'left':'down');
  guide(last?'quote':'summary',last?`Open ${people[i]}’s message`:`Summarize chat with ${people[i]}`);
}
function ask(type,custom) {
  const i=current;
  clearOverlay();
  const request=custom||{summary:`Summarize my chat with ${people[i]}`,photos:'Find shared photos',draft:'Draft a reply'}[type];
  const answer=type==='photos'?`I didn’t find any photos in your chat with ${people[i]}.`:type==='draft'?`You could say “${drafts[i]}”`:i===0&&progress<3?'You and Lisa are watching me grow. Lisa remembered it’s been 12 days since we met. 🐣':summaries[i];
  const next=document.createElement('div');
  next.className='messages';
  next.setAttribute('aria-live','polite');
  next.innerHTML=date('Today')+bubble(request,true,'9:41','','just-in');
  $('.choices,.messages').replaceWith(next);
  $('#hero').className='sent';
  $('header small').innerHTML='<span class="blue">••• typing</span>';
  lookAt('right');
  guide('wait',`${names[i]} is typing…`);
  later(460,()=>{
    lookAt('think');
    later(710,()=>{
      replies[i]={request,answer};
      lookAt('left');
      $('header small').textContent='AI agent';
      next.insertAdjacentHTML('beforeend',replyHTML(i,answer));
      next.scrollTop=next.scrollHeight;
      guide('quote',`Open ${people[i]}’s message`);
    });
  });
}
function options(title,body) {
  panel('options',`<section class="options" role="dialog" aria-modal="true"><h2>${title}</h2>${body}${button('dismiss','Cancel')}</section>`);
  guide('dismiss','Close');
}
function back() {
  if(modal==='grow'||modal==='style') return returnToLisa();
  if(modal) {
    clearOverlay();
    if(page==='chat') chatHint();
    else if(page==='agent') guide($('.quote')?'quote':'summary',$('.quote')?'Open quoted message':'Summarize chat');
    else guide('agents','Open Agent');
    return;
  }
  if(page==='chat'&&referenced) openAgent(current);
  else home(page==='agent'?'agents':'chats');
}
function dispatch(action) {
  const [cmd,param]=action.split(':');
  const i=Number(param);
  switch(cmd) {
    case 'reset': reset(); break;
    case 'back': case 'dismiss': case 'understood': back(); break;
    case 'pet': showMike(); break;
    case 'customize': customize(); break;
    case 'style': selectStyle(i); break;
    case 'save': returnToLisa(true); break;
    case 'agents': case 'settings': case 'contacts': case 'chats': home(cmd); break;
    case 'agent': openAgent(i); break;
    case 'chat': openChat(i); break;
    case 'draft': case 'photos': case 'summary': ask(cmd); break;
    case 'quote': openChat(current,true); break;
    case 'search':
      if(!$('#rows')) home();
      if(!$('.search')) $('.list').insertAdjacentHTML('afterbegin','<input class="search" placeholder="Search chats" aria-label="Search chats">');
      $('.search').focus();
      break;
    case 'edit':
      if(page==='agents') options('Edit Mike',button('customize','Change hairstyle'));
      else options('Chats',button('searchChats','Search chats')+button('reset','Replay from the egg'));
      break;
    case 'searchChats': clearOverlay(); home(); dispatch('search'); break;
    case 'new':
      options('New conversation',names.map((name,n)=>button(`fresh:${n}`,`${name} · ${people[n]}`)).join(''));
      break;
    case 'fresh': replies[i]=null; openAgent(i); break;
    case 'profile': case 'tools':
      if(page==='agent') options(`${names[current]} · ${people[current]}`,`<p>Try a sample response from this offline agent.</p>`+button('summary','Summarize chat')+button('draft','Draft a reply')+button('photos','Find shared photos'));
      else options(people[current],'<p>This conversation is a local example. Nothing is sent.</p>'+(current<6?button(`agent:${current}`,`Talk to ${names[current]}`):'')+button('chats','All chats'));
      break;
  }
}
document.addEventListener('click',event=>{
  const btn=event.target.closest('[data-action]');
  if(btn) dispatch(btn.dataset.action);
});
$('#replay').addEventListener('click',reset);
document.addEventListener('input',event=>{
  if(event.target.matches('.search')) $('#rows').innerHTML=listRows();
  if(page==='agent' && !modal) lookAt('down');
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  const input=$('.composer input'), text=input.value.trim();
  if(!text) { input.focus(); return; }
  input.value='';
  input.blur();
  if(page==='agent') ask(/photo|picture/i.test(text)?'photos':/draft|reply/i.test(text)?'draft':'summary',text);
  else {
    extra[current].push(text);
    $('.messages').insertAdjacentHTML('beforeend',bubble(text,true,'9:41','','just-in'));
    $('.messages').scrollTop=$('.messages').scrollHeight;
  }
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape') {
    if(event.target.matches('input')) event.target.blur();
    else back();
    return;
  }
  if(event.target.matches('input')) return;
  if(modal==='style'&&event.key.startsWith('Arrow')) {
    const delta={ArrowLeft:-1,ArrowRight:1,ArrowDown:3,ArrowUp:-3}[event.key];
    selectStyle((selection+delta+6)%6);
    event.preventDefault();
    $('.hairstyles [aria-pressed=true]').focus();
  } else if((event.key==='Enter'||event.key===' ')&&!event.target.matches('button')) {
    event.preventDefault();
    dispatch(hint.dataset.action);
  }
});
reset();
