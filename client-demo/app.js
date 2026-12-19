'use strict';
const E=window.Pirate, root=document.getElementById('body'), live=document.getElementById('live');
const STORAGE='pirate-parlays-review-v1';
let state=E.fresh(), local=true;
try {const backup=JSON.parse(localStorage.getItem(STORAGE)||'null');if(backup?.v===1)state=backup;} catch {local=false;}
let view='games', slate='football', tier=5, user='You', picks=[], status='', error=false, armed=false;
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const labels={home:'Home winner',away:'Away winner',over:'Over',under:'Under'};
const phaseText={open:'Open until first kickoff',live:'Locked • games underway',done:'Completed • final game ended'};
const btn=(act,name,value='',cls='tab',selected=false,off=false)=>'<button type="button" data-act="'+act+'" data-val="'+value+'" class="'+cls+(selected?' on':'')+'"'+(['slate','tier','pick'].includes(act)?' aria-pressed="'+selected+'"':'')+(off?' disabled':'')+'>'+name+'</button>';
const data=()=>E.SLATES[slate];
const phase=()=>state.phase[slate];
const pool=()=>E.groups(state,slate,tier);
const count=()=>Array.from(picks).filter(Boolean).length;
const outcome=(s,g)=>E.result(state,s,g);
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(state));}catch{local=false;}}
function flash(t,bad=false){status=t;error=bad;live.textContent=t;}
function setView(v){view=v;armed=false;window.scrollTo({top:0});}
function options(){
  return '<div class="card"><div class="meta">01 / GAME &amp; ENTRY</div><h2>Choose a grouping game</h2><p class="muted">The operator sets the slate. Players only choose the entry amount and their picks.</p><div class="tabs" aria-label="Scheduled slate">'+Object.entries(E.SLATES).map(([k,d])=>btn('slate',d.label,k,'tab',slate===k)).join('')+'</div><div class="tabs" aria-label="Demo entry amount">'+E.TIERS.map(t=>btn('tier','$'+t+' demo entry',t,'tab',tier===t)).join('')+'</div></div>';
}
function match(i,g){
  const names=[safe(g[0]),safe(g[1]),'Over '+g[2],'Under '+g[2]];
  return '<div class="match" role="group" aria-label="Match '+(i+1)+'"><div class="row"><h3>'+safe(g[0])+' vs '+safe(g[1])+'</h3><span class="muted">Sample · '+data().times[i]+' ET</span></div><div class="picks">'+E.CHOICES.map((p,j)=>btn('pick',names[j]+'<span>'+labels[p]+'</span>',i+':'+p,'choice',picks[i]===p,phase()!=='open')).join('')+'</div></div>';
}
function composer(){
  return '<div class="stack">'+options()+'<div class="card"><div class="row"><div><div class="meta">02 / YOUR SLIP</div><h2>'+data().label+'</h2></div><span class="pill">'+phaseText[phase()]+'</span></div><p class="muted">One winner or total pick per matchup. Choose all '+data().games.length+' to submit.</p>'+data().games.map((g,i)=>match(i,g)).join('')+'</div></div>'+ticket();
}
function pct(n,d){return Math.max(0,Math.min(100,n/d*100));}
function ticket(){
  const g=E.latest(state,slate,tier), seats=g?.entries.length||0,
    next=phase()==='open'&&seats===E.CAP?(g.number+1):(g?.number||1), filled=seats===E.CAP&&phase()==='open'?0:seats;
  return '<aside class="card sticky"><div class="meta">03 / REVIEW & JOIN</div><h2>Demo slip</h2><div class="metric row"><span>Picks completed</span><strong>'+count()+' / '+data().games.length+'</strong></div><div class="progress"><i style="width:'+pct(count(),data().games.length)+'%"></i></div><div class="metric row"><span>Demo entry</span><strong>$'+tier+'</strong></div><div class="metric row"><span>Estimated share*</span><strong class="money">'+usd(E.exampleShare(tier))+'</strong></div><div class="metric row"><span>'+ (phase()==='open'?'Next assignment':'Last assigned group') +'</span><strong>#'+next+' · '+filled+'/15</strong></div><p class="muted" style="margin-top:10px">*Illustrative payout divided by 15. Not live odds or a guarantee. A short final group keeps its actual members.</p>'+
  (armed?'<div class="status warn">This demo slip locks immediately. Confirm to join; no edits or cancellation.</div><div class="row">'+btn('cancel','Back to picks','','ghost')+btn('submit','Confirm demo entry','','primary')+'</div>':btn('arm','Review demo entry','','primary cta',false,phase()!=='open'||count()!==data().games.length))+
  '<p class="status '+(error?'warn':'ok')+'">'+safe(status)+'</p></aside>';
}
function entryCard(s,t,g,e){
  const ph=state.phase[s], r=outcome(s,g), share=g.entries.length>1&&ph!=='open'?usd(E.exampleShare(t,g.entries.length)):'';
  const resultText={pending:'',solo:'Single entry: solo handling is not simulated.',loss:'No perfect qualifying slip in this sample result.',review:'More than one slip qualified. No payout shown without a confirmed tie rule.',win:'One perfect slip. Example payout is shared equally by this group.'}[r.kind];
  const tag=s+':'+t+':'+g.number;
  const chat=g.chat||[], muted=g.muted.includes(user);
  return '<article class="card"><div class="row"><div><div class="meta">'+safe(E.SLATES[s].league)+' / $'+t+' DEMO ENTRY</div><h2>Group #'+g.number+' · '+g.entries.length+'/15</h2></div><span class="pill">Slip locked</span></div><p class="muted">'+phaseText[ph]+(g.entries.length<15&&ph!=='open'?' · Final group stays at '+g.entries.length+'.':'')+'</p>'+
  (share?'<div class="metric row"><span>Example share at actual group size</span><b>'+share+'</b></div>':'')+(resultText?'<p class="status '+(r.kind==='win'?'ok':'warn')+'">'+resultText+'</p>':'')+
  '<details class="details"><summary>View my locked picks</summary><ol>'+e.picks.map((p,i)=>'<li>'+safe(E.SLATES[s].games[i][0])+' vs '+safe(E.SLATES[s].games[i][1])+': <strong>'+safe(lockedLabel(s,i,p))+'</strong></li>').join('')+'</ol></details>'+
  '<div class="details"><h3>Group chat</h3><p class="muted">'+(muted?'Chat access removed. Your entry remains locked.':ph==='done'?'Chat closed after the final game.':'Demo messages are visible in this browser only.')+'</p>'+
  (muted?'':'<div class="chatlog">'+chat.map(m=>'<p><b>'+safe(m.user)+'</b> '+safe(m.body)+'</p>').join('')+'</div>'+
  (ph==='done'?'':'<form class="chatline" data-chat="'+tag+'"><input class="input" name="message" maxlength="240" required aria-label="Message for group '+g.number+'" placeholder="Message your group"><button class="ghost">Send</button></form>'))+'</div></article>';
}
function lockedLabel(s,i,p){const g=E.SLATES[s].games[i];return {home:g[0]+' to win',away:g[1]+' to win',over:'Over '+g[2],under:'Under '+g[2]}[p];}
function entries(){
  let html='';
  Object.keys(E.SLATES).forEach(s=>E.TIERS.forEach(t=>E.groups(state,s,t).forEach(g=>{const e=g.entries.find(e=>e.user===user);if(e)html+=entryCard(s,t,g,e);})));
  return '<div class="stack"><div class="card"><div class="meta">YOUR ACTIVITY</div><h2>My Groups</h2><p class="muted">Viewing as '+safe(user)+'. Submitted demo slips cannot be edited or cancelled.</p><p class="status '+(error?'warn':'ok')+'">'+safe(status)+'</p></div>'+(html||'<div class="card"><h3>No groups yet</h3><p class="muted">Submit a demo slip to see your group assignment here.</p>'+btn('goto','Back to grouping games','games','ghost')+'</div>')+'</div>'+rules();
}
function rules(){
  return '<aside class="card sticky"><div class="meta">CLIENT RULES</div><h3>How grouping works</h3><ul class="muted"><li>New groups fill in order, 15 per group per entry tier.</li><li>Entries close at the first kickoff; the last group keeps its actual size, without a minimum or opt-out.</li><li>A perfect slip wins for the group. A cancelled matchup is removed from scoring.</li><li>No fees, rewards redemption or cash transactions in this proof of concept.</li></ul><p class="muted">Single-player and multiple-winner exceptions do not make automatic payout decisions.</p></aside>';
}
function review(){
  const g=pool(), show=g.map(group=>'<li>Group #'+group.number+' · '+group.entries.length+'/15</li>').join('');
  const canMute=g.some(group=>group.entries.some(e=>e.user===user)&&!group.muted.includes(user));
  return '<div class="stack">'+options()+'<div class="card"><div class="meta">DEMO ONLY / NO LINK TO THE LIVE APP</div><h2>Run a review scenario</h2><p class="muted">Use the controls to simulate first kickoff and final results. Loading sample groups replaces this browser’s demo state.</p><div class="tabs">'+
  btn('seed','Load 15 + 2 sample groups','','ghost')+btn('kick','Simulate first kickoff','','ghost',false,phase()!=='open')+btn('finish','Simulate final result','','ghost',false,phase()!=='live')+btn('finishvoid','Final result with cancelled match','','ghost',false,phase()!=='live')+'</div>'+
  '<p class="details muted">Current slate: <strong>'+data().label+'</strong> · '+phaseText[phase()]+'</p><ul>'+show+'</ul><label for="persona">Review as a sample player</label> <select class="input" id="persona">'+['You','Sample 1','Sample 2','Sample 16','Sample 17'].map(u=>'<option'+(u===user?' selected':'')+'>'+u+'</option>').join('')+'</select>'+
  '<div class="tabs">'+btn('mute','Remove this player’s chat access','','ghost',false,!canMute)+btn('reset','Reset demo','','ghost')+'</div><p class="status '+(error?'warn':'ok')+'">'+safe(status)+'</p></div></div>'+rules();
}
function render(){
  document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  root.innerHTML=view==='entries'?entries():view==='review'?review():composer();
  if(!local)root.insertAdjacentHTML('beforeend','<p class="warn">Browser storage unavailable. Demo progress will not survive reload.</p>');
}
function solidResult(cancel){
  const group=pool()[0], pattern=group?.entries[0]?.picks || E.picksFor(0);
  return pattern.map((p,i)=>cancel&&i===pattern.length-1?{winner:null,total:null}:{winner:['home','away'].includes(p)?p:'home',total:['over','under'].includes(p)?p:'over'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const a=b.dataset.act,v=b.dataset.val;
 if(b.dataset.view){status='';setView(b.dataset.view);render();return;}
 if(!a)return;
 const oldStatus=status;status='';
 switch(a){
   case 'goto':setView(v);break;
   case 'slate':slate=v;picks=[];armed=false;break;
   case 'tier':tier=Number(v);armed=false;break;
   case 'pick':{const [i,p]=v.split(':');picks[+i]=p;armed=false;break;}
   case 'arm':armed=true;break;
   case 'cancel':armed=false;break;
   case 'submit':{if(!armed)return;const r=E.submit(state,slate,tier,user,picks);armed=false;if(r.error){flash(r.error,true);break;}persist();picks=[];setView('entries');flash('Demo entry locked. Assigned to Group #'+r.group+' ('+r.count+'/15).');break;}
   case 'seed':state=E.fixtures(slate,tier);picks=[];armed=false;user='Sample 16';persist();flash('Loaded a full Group #1 and a two-player Group #2.');break;
   case 'kick':E.kickoff(state,slate);persist();flash('First kickoff simulated. Entries closed; final group remains as assigned.');break;
   case 'finish':case 'finishvoid':E.settle(state,slate,solidResult(a==='finishvoid'));persist();flash(a==='finishvoid'?'Final result simulated. The cancelled matchup was excluded.':'Final result simulated. Group chat is now closed.');break;
   case 'mute':pool().forEach(g=>E.mute(state,slate,tier,g.number,user));persist();flash('Chat access removed for '+user+'. Their entry remains locked.');break;
   case 'reset':state=E.fresh();user='You';picks=[];armed=false;persist();flash('Demo reset.');break;
   default:status=oldStatus;return;
 }
 render();
 if(a==='pick'){const next=root.querySelector('[data-act="pick"][data-val="'+v+'"]');next?.focus({preventScroll:true});}
 if(a==='arm')root.querySelector('[data-act="submit"]')?.focus();
});
document.addEventListener('change',e=>{if(e.target.id==='persona'){user=e.target.value;flash('Viewing as '+user+'.');render();document.getElementById('persona')?.focus();}});
document.addEventListener('submit',e=>{const f=e.target;if(!f.dataset.chat)return;e.preventDefault();const [s,t,n]=f.dataset.chat.split(':');if(E.message(state,s,+t,+n,user,new FormData(f).get('message')||'')){persist();flash('Demo message sent.');}else flash('This group cannot receive that message.',true);render();});
render();
