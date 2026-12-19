'use strict';
const E=window.Pirate, root=document.querySelector('#app'), announce=document.querySelector('#announce');
const BASE='pp-investor-v2';
const PRESETS=new Map([['user1',{password:'1234U',role:'player'}],['Admin',{password:'1234A',role:'admin'}]]);
const accounts=new Map(PRESETS);
const restore=(key,store)=>{try{return JSON.parse(store.getItem(BASE+key)||'null')}catch{return null}};
const save=(key,value,store)=>{try{store.setItem(BASE+key,JSON.stringify(value))}catch{}};
let auth=restore(':session',sessionStorage);
if(!auth || !['player','admin'].includes(auth.role)||typeof auth.name!=='string'||(auth.role==='admin'&&auth.name!=='Admin'))auth=null;
let state=restore(':groups',localStorage) || E.fresh();
let mode='signin', view=auth?.role==='admin'?'overview':'games', slate='football', tier=5, picks=[], locked=false, feedback='', danger=false;
const names={home:'Winner',away:'Winner',over:'Total',under:'Total'};
const logos={
 'Kansas City Chiefs':'nflkc','Buffalo Bills':'nflbuf','Los Angeles Lakers':'nbalal','Golden State Warriors':'nbags',
 'Boston Celtics':'nbabos','New York Knicks':'nbany','Denver Nuggets':'nbaden','Phoenix Suns':'nbaphx','Milwaukee Bucks':'nbamil','Miami Heat':'nbamia'
};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const showPhase={open:'Entries open',live:'Kickoff · entries closed',done:'Final · completed'};
const slateData=()=>E.SLATES[slate], phase=()=>state.phase[slate], pool=()=>E.groups(state,slate,tier);
const action=(a,label,value='',cls='btn',on=false,disabled=false,pressed=false)=>'<button type="button" data-a="'+a+'" data-v="'+esc(value)+'" class="'+cls+(on?' selected':'')+'"'+(pressed?' aria-pressed="'+on+'"':'')+(disabled?' disabled':'')+'>'+label+'</button>';
const logo=(cls='')=>'<img class="'+cls+'" src="./logo.jpg" alt="Pirate Parlays" width="756" height="591">';
const pill=t=>'<span class="pill"><i class="dot"></i> '+esc(t)+'</span>';
function flash(s,bad=false){feedback=s;danger=bad;announce.textContent=s}
const note=()=>feedback?'<p class="notice statusline '+(danger?'danger':'ok')+'" '+(danger?'role="alert"':'')+'>'+esc(feedback)+'</p>':'';
function go(v){view=v;locked=false;window.scrollTo({top:0});}
function signIn(name,role){auth={name,role};save(':session',auth,sessionStorage);picks=[];flash('');go(role==='admin'?'overview':'games');render();}
function authView(){
 const signup=mode==='signup';
 return '<main class="auth"><section class="auth-art">'+logo('auth-logo')+'<span class="eyebrow">THE GROUP PARLAY EXPERIENCE</span><h1 class="display">The whole crew.<br><span class="accent">One big game.</span></h1><p class="lead">Make your own picks. Play with a crew. Experience Pirate Parlays from first kickoff to final result.</p><p class="auth-safety">Investor preview · Sample matchups and payouts · No real money</p></section>'+
 '<section class="auth-main"><div class="auth-wrap"><div class="card"><div class="row"><span class="eyebrow">Welcome aboard</span>'+pill('Investor demo')+'</div><h2 class="auth-title">'+(signup?'Create an account':'Sign in to Pirate Parlays')+'</h2><p class="muted">'+(signup?'Create a temporary Player account for this demo.':'Use the Player or Admin credentials shown below.')+'</p>'+
 '<div class="auth-tabs" aria-label="Account action">'+action('mode','Sign in','signin','tab',!signup,false,true)+action('mode','Sign up','signup','tab',signup,false,true)+'</div>'+
 '<form id="authForm" class="auth-form" autocomplete="off"><label class="label" for="demo-user">Username <input class="control" id="demo-user" name="username" placeholder="Enter username" autocomplete="off" maxlength="24" required></label>'+
 '<label class="label" for="demo-pass">Password <span class="passwrap"><input class="control" id="demo-pass" name="password" type="password" autocomplete="off" maxlength="42" placeholder="Enter demo password" required>'+action('reveal','Show')+'</span></label>'+
 (signup?'<label class="label" for="demo-confirm">Confirm password <input class="control" id="demo-confirm" name="confirm" type="password" autocomplete="off" maxlength="42" placeholder="Confirm demo password" required></label>':'')+
 '<button type="submit" class="primary wide">'+(signup?'Create Player account':'Sign in')+'</button><p class="mini">Demo only. Do not use a real password. No database or identity check.</p>'+note()+'</form></div>'+
 '<section class="credentials" aria-label="Demo credentials"><span class="eyebrow">Demo credentials · case-sensitive</span>'+[['Player','user1','1234U'],['Admin','Admin','1234A']].map(([r,n,p])=>'<div class="creds-row"><div><strong>'+r+'</strong><br><code>'+n+'</code> <span class="mini">/</span> <code>'+p+'</code></div>'+action('fill','Use '+r,n)+'</div>').join('')+'</section></div></section></main>';
}
function header(){
 return '<header class="top"><div class="top-left"><div class="top-logo">'+logo()+'<strong>PIRATE<br><small>PARLAYS</small></strong></div><span class="mini">| &nbsp; '+(auth.role==='admin'?'Operations console':'Grouping')+'</span></div><div class="account">'+pill('Demo')+'<span class="avatar" aria-hidden="true">'+esc(auth.name.slice(0,1).toUpperCase())+'</span><strong class="mini">'+esc(auth.name)+'</strong>'+action('signout','Sign out')+'</div></header>';
}
function rail(admin){
 const items=admin?[['overview','Overview'],['operations','Group operations']]:[['games','Grouping Games'],['entries','My Groups']];
 return '<aside class="rail"><nav class="card menu" aria-label="'+(admin?'Admin':'Player')+' navigation"><div class="eyebrow">'+(admin?'ADMIN CONSOLE':'PLAYER MENU')+'</div>'+items.map(([k,n])=>action('nav',n,k,'nav',view===k,false,true)).join('')+'</nav><div class="railsign"><div class="eyebrow">'+(admin?'DEMO OPERATIONS':'INVESTOR PREVIEW')+'</div><p class="mini">'+(admin?'Manage sample groups without live data or payments.':'Operator-created games. One entry per player per group.')+'</p></div></aside>';
}
function hero(admin=false){
 return '<section class="hero'+(admin?' adminhero':'')+'">'+logo('hero-art')+'<span class="eyebrow">'+(admin?'OPERATIONS / CONTROL ROOM':'FEATURED / GROUP PLAY')+'</span><h1 class="display">'+(admin?'Manage <span class="accent">the fleet.</span>':'Set your picks.<br><span class="accent">Join the crew.</span>')+'</h1><p class="muted">'+(admin?'Review sample groups, simulate kickoff and results, and moderate group chat.':'Individual slips. Automatic groups. An equal share if one qualifying slip wins.')+'</p></section>';
}
function slateTabs(){
 return '<div class="controls" aria-label="Grouping game">'+Object.entries(E.SLATES).map(([k,d])=>action('slate',d.label,k,'tab',slate===k,false,true)).join('')+'</div>';
}
function tierTabs(){
 return '<div class="controls" aria-label="Demo entry tier">'+E.TIERS.map(t=>action('tier','$'+t+' entry',t,'tab',tier===t,false,true)).join('')+'</div>';
}
function team(n){
 return (logos[n]?'<img src="../'+logos[n]+'.png" alt="" width="24" height="24">':'')+'<span>'+esc(n)+'</span>';
}
function teamName(n){return n.split(' ').at(-1)}
function match(g,i){
 const [a,b,line]=g, labels=[teamName(a),teamName(b),'Over '+line,'Under '+line];
 return '<article class="match" role="group" aria-label="Match '+(i+1)+'"><div class="matchtop"><div class="teams">'+team(a)+'<span class="versus">vs</span>'+team(b)+'</div><span class="mini">Sample · '+slateData().times[i]+' ET</span></div><div class="picks">'+E.CHOICES.map((p,j)=>action('pick',esc(labels[j])+'<small>'+names[p]+'</small>',i+':'+p,'pick',picks[i]===p,phase()!=='open',true)).join('')+'</div></article>';
}
function gameView(){
 return hero()+'<section class="card select-card"><div class="row"><div><span class="eyebrow">01 / GAME LOBBY</span><h2 class="heading">Choose your game</h2></div>'+pill(slateData().league)+'</div>'+slateTabs()+tierTabs()+'</section>'+
 '<section class="card"><div class="row"><div><span class="eyebrow">02 / MATCH PICKS</span><h2 class="heading">'+esc(slateData().label)+'</h2></div>'+pill(showPhase[phase()])+'</div><p class="muted">Pick a winner or a total in every matchup. Your slip locks when you submit it.</p><div class="matchlist">'+slateData().games.map(match).join('')+'</div></section>';
}
function slip(){
 const total=slateData().games.length, n=picks.filter(Boolean).length, last=pool().at(-1);
 const next=last?(last.entries.length===15&&phase()==='open'?last.number+1:last.number):1;
 return '<aside class="tray stack" aria-label="Slip summary"><div class="card"><span class="eyebrow">03 / REVIEW &amp; JOIN</span><h2 class="heading">Your slip</h2><div class="metric row"><span>Match picks</span><strong>'+n+' / '+total+'</strong></div><div class="meter"><span style="width:'+(n/total*100)+'%"></span></div><div class="metric row"><span>Demo entry</span><strong>$'+tier+'</strong></div><div class="metric row"><span>Next group</span><strong>#'+next+'</strong></div><div class="metric row"><span>Illustrative share</span><strong class="cash">'+usd(E.exampleShare(tier))+'</strong></div><p class="rule sectiongap">Illustrative total divided by 15. No live odds or cash value.</p><div class="sectiongap">'+(locked?'<p class="notice">Confirming locks your sample slip. It can’t be edited or cancelled.</p><div class="controls sectiongap">'+action('cancel','Back')+action('submit','Confirm demo entry','','primary')+'</div>':action('review','Review entry','','primary wide',false,phase()!=='open'||n!==total))+'</div>'+note()+'</div>'+
 '<div class="card"><span class="eyebrow">THE HOUSE RULES</span><p class="rule sectiongap">Groups fill to 15 in order. Entry closes at first kickoff, and the final group keeps the players it has.</p></div></aside>';
}
function lockedLabel(s,i,p){
 const g=E.SLATES[s].games[i];return {home:g[0]+' to win',away:g[1]+' to win',over:'Over '+g[2],under:'Under '+g[2]}[p];
}
function entries(){
 const out=[];
 for(const s of Object.keys(E.SLATES))for(const t of E.TIERS)for(const g of E.groups(state,s,t)){
  const entry=g.entries.find(x=>x.user===auth.name);if(!entry)continue;
  const ph=state.phase[s], result=E.result(state,s,g), muted=g.muted.includes(auth.name);
  const desc={pending:'',solo:'Solo case: no automatic conversion or payout in this demo.',loss:'No perfect slip in this sample group.',review:'Multiple qualifying slips. No payout simulated pending a tie rule.',win:'One perfect slip. Example payout shared equally by the group.'}[result.kind];
  const tag=s+':'+t+':'+g.number;
  out.push('<article class="card entry"><div class="row"><div><span class="eyebrow">'+esc(E.SLATES[s].label)+' / $'+t+' ENTRY</span><h2 class="heading">Group #'+g.number+' · '+g.entries.length+'/15</h2></div>'+pill('Slip locked')+'</div><p class="muted">'+showPhase[ph]+(g.entries.length<15&&ph!=='open'?' · Final group stays at '+g.entries.length+'.':'')+'</p>'+
   (g.entries.length>1&&ph!=='open'?'<div class="metric row"><span>Illustrative share at actual size</span><strong>'+usd(E.exampleShare(t,g.entries.length))+'</strong></div>':'')+
   (desc?'<p class="notice sectiongap">'+desc+'</p>':'')+'<details><summary class="details-title">My locked picks</summary><ol>'+entry.picks.map((p,i)=>'<li>'+esc(lockedLabel(s,i,p))+'</li>').join('')+'</ol></details>'+
   '<h3 class="title">Group chat</h3><p class="mini">'+(muted?'Chat access removed. Your entry is unaffected.':ph==='done'?'Chat closed after the final game.':'Messages are demo-only and stay in this browser.')+'</p>'+
   (muted?'':'<div class="chatlog">'+g.chat.map(m=>'<p><strong>'+esc(m.user)+'</strong> '+esc(m.body)+'</p>').join('')+'</div>'+
   (ph==='done'?'':'<form class="chatline" data-chat="'+tag+'"><input class="control" name="message" maxlength="240" required aria-label="Group message" placeholder="Message your crew"><button class="btn" type="submit">Send</button></form>'))+'</article>');
 }
 return '<div class="card"><span class="eyebrow">PLAYER / ACTIVITY</span><h1 class="heading">My Groups</h1><p class="muted">Track your assignments and locked slips.</p>'+note()+'</div>'+
 (out.join('')||'<section class="card empty"><h2 class="title">No groups yet</h2><p>Submit a sample slip to see your first group here.</p><div class="sectiongap">'+action('nav','Browse grouping games','games','primary')+'</div></section>');
}
function people(){
 const g=pool();
 if(!g.length)return '<div class="empty">No groups in this entry tier yet.</div>';
 return '<div class="tablewrap"><table class="gridtable"><thead><tr><th>Group</th><th>Players</th><th>State</th><th>Chat</th></tr></thead><tbody>'+g.map(x=>'<tr><td><strong>#'+x.number+'</strong></td><td>'+x.entries.length+' / 15</td><td>'+esc(phase()==='open'?(x.entries.length===15?'Full':'Filling'):showPhase[phase()])+'</td><td>'+x.chat.length+' messages · '+x.muted.length+' restricted</td></tr>').join('')+'</tbody></table></div>';
}
function moderation(){
 let users=pool().flatMap(g=>g.entries.map(x=>({g:g.number,name:x.user,muted:g.muted.includes(x.user)})));
 if(!users.length)return '';
 return '<details class="card"><summary class="details-title">Chat access by player</summary><p class="muted sectiongap">Removing chat access does not change their entry.</p><div class="tablewrap"><table class="gridtable"><thead><tr><th>Group</th><th>Sample player</th><th>Chat</th><th>Action</th></tr></thead><tbody>'+users.map(x=>'<tr><td>#'+x.g+'</td><td>'+esc(x.name)+'</td><td>'+(x.muted?'Restricted':'Allowed')+'</td><td>'+action('mute','Remove chat access',x.g+'|'+x.name,'btn',false,x.muted)+'</td></tr>').join('')+'</tbody></table></div></details>';
}
function adminMain(){
 const g=pool(), n=g.reduce((a,b)=>a+b.entries.length,0);
 return (view==='overview'?hero(true):'<section class="card"><span class="eyebrow">ADMIN / OPERATIONS</span><h1 class="heading">Group operations</h1><p class="muted">Review sample participation, simulate kickoff, and manage chat access.</p></section>')+
 '<section class="card select-card"><div class="row"><h2 class="title">Slate &amp; entry tier</h2>'+pill(showPhase[phase()])+'</div>'+slateTabs()+tierTabs()+'</section>'+
 '<div class="kpis"><div class="card kpi"><span class="eyebrow">Groups</span><b>'+g.length+'</b></div><div class="card kpi"><span class="eyebrow">Locked slips</span><b>'+n+'</b></div><div class="card kpi"><span class="eyebrow">Max group size</span><b>15</b></div></div>'+
 '<section class="card"><div class="row"><h2 class="title">Group assignments</h2>'+pill('Sample data')+'</div><div class="sectiongap">'+people()+'</div></section>'+
 '<section class="card"><h2 class="title">Run an investor walkthrough</h2><p class="muted">Load a full group and a two-player final group. The Player demo account is in Group #2. Loading this scenario replaces this browser’s sample entries.</p>'+
 '<div class="controls admin-actions sectiongap">'+action('seed','Load 15 + 2 sample groups','','primary')+action('kick','Simulate first kickoff','','btn',false,phase()!=='open')+action('finish','Simulate final result','','btn',false,phase()!=='live')+action('finishvoid','Final with cancelled match','','btn',false,phase()!=='live')+action('reset','Reset demo data')+'</div>'+note()+'</section>'+moderation();
}
function footer(){return '<footer class="footer"><span class="brandfoot">PIRATE PARLAYS</span> &nbsp; Investor demo · Sample data only · No real wagering or payments</footer>'}
function render(){
 document.title='Pirate Parlays | '+(!auth?'Investor Preview':auth.role==='admin'?'Admin Console':'Player Dashboard');
 if(!auth){root.innerHTML=authView();return}
 if(auth.role==='admin'){
  root.innerHTML=header()+'<main class="admin">'+rail(true)+'<div class="stack">'+adminMain()+'</div></main>'+footer();
 }else{
  root.innerHTML=header()+'<main class="player">'+rail(false)+'<div class="stack">'+(view==='entries'?entries():gameView())+'</div>'+(view==='entries'?'<aside class="tray"></aside>':slip())+'</main>'+footer();
 }
}
function saveGroups(){save(':groups',state,localStorage)}
function exampleResult(cancel){
 const first=pool()[0]?.entries[0]?.picks||E.picksFor(0);
 return first.map((p,i)=>cancel&&i===first.length-1?{winner:null,total:null}:{winner:['home','away'].includes(p)?p:'home',total:['over','under'].includes(p)?p:'over'});
}
const ADMIN_ACTIONS=new Set(['seed','kick','finish','finishvoid','mute','reset']);
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;
 const a=b.dataset.a,v=b.dataset.v;
 if(!auth){
  switch(a){
   case 'mode': mode=v;flash('');render();document.querySelector('#demo-user')?.focus();break;
   case 'reveal': {const f=document.querySelector('#demo-pass');f.type=f.type==='password'?'text':'password';b.textContent=f.type==='text'?'Hide':'Show';break}
   case 'fill': mode='signin';flash('');render();document.querySelector('#demo-user').value=v;document.querySelector('#demo-pass').value=PRESETS.get(v).password;document.querySelector('button[type=submit]').focus();break;
  }
  return;
 }
 if(ADMIN_ACTIONS.has(a)&&auth.role!=='admin')return;
 if(['pick','review','submit','cancel'].includes(a)&&auth.role!=='player')return;
 flash('');
 switch(a){
  case 'signout':auth=null;save(':session',null,sessionStorage);mode='signin';go('games');break;
  case 'nav':if((auth.role==='admin'?['overview','operations']:['games','entries']).includes(v))go(v);break;
  case 'slate': if(Object.hasOwn(E.SLATES,v)){slate=v;picks=[];locked=false}break;
  case 'tier': if(E.TIERS.includes(+v)){tier=+v;locked=false}break;
  case 'pick':{const [i,p]=v.split(':');if(phase()==='open'&&+i>=0&&+i<slateData().games.length&&E.CHOICES.includes(p)){picks[+i]=p;locked=false}break;}
  case 'review':locked=true;break;
  case 'cancel':locked=false;break;
  case 'submit':{
   if(!locked)return;
   const r=E.submit(state,slate,tier,auth.name,picks);
   locked=false;
   if(r.error){flash(r.error,true);break}
   saveGroups();picks=[];go('entries');flash('Your demo slip is locked. You’re assigned to Group #'+r.group+' ('+r.count+'/15).');break;
  }
  case 'seed':{state=E.fixtures(slate,tier);pool()[1].entries[0].user='user1';saveGroups();flash('Loaded Group #1 with 15 players and Group #2 with two players, including user1.');break}
  case 'kick':if(E.kickoff(state,slate)){saveGroups();flash('First kickoff simulated. Entries closed; the last group stays as assigned.')}break;
  case 'finish':case 'finishvoid':if(E.settle(state,slate,exampleResult(a==='finishvoid'))){saveGroups();flash(a==='finishvoid'?'Final result recorded. Cancelled matchup removed. Group chat closed.':'Final result recorded. Group chat closed.')}break;
  case 'mute':{const i=v.indexOf('|');if(E.mute(state,slate,tier,Number(v.slice(0,i)),v.slice(i+1))){saveGroups();flash('Chat access removed. The player’s slip remains locked.')}break}
  case 'reset':state=E.fresh();saveGroups();flash('Sample data reset.');break;
  default:return;
 }
 render();
 if(['pick','tier','slate'].includes(a)){[...root.querySelectorAll('[data-a="'+a+'"]')].find(x=>x.dataset.v===v)?.focus({preventScroll:true})}
 if(a==='review')root.querySelector('[data-a=submit]')?.focus();
});
document.addEventListener('submit',e=>{
 const f=e.target;
 if(f.id==='authForm'&&!auth){
  e.preventDefault();
  const fd=new FormData(f),name=String(fd.get('username')||'').trim(),pass=String(fd.get('password')||'');
  if(mode==='signup'){
   if(!/^[a-z0-9_]{3,24}$/i.test(name))flash('Use 3–24 letters, numbers or underscores for the username.',true);
   else if([...accounts.keys()].some(k=>k.toLowerCase()===name.toLowerCase()))flash('That username is already taken in this demo.',true);
   else if(pass.length<5)flash('Use at least five characters for your demo password.',true);
   else if(pass!==fd.get('confirm'))flash('Passwords don’t match.',true);
   else{accounts.set(name,{password:pass,role:'player'});signIn(name,'player');return}
  }else{
   const acct=accounts.get(name);
   if(acct&&acct.password===pass){signIn(name,acct.role);return}
   flash('Username or password is incorrect. Check the case-sensitive demo credentials below.',true);
  }
  render();document.querySelector('#demo-user').value=name;document.querySelector('#demo-pass').focus();return;
 }
 if(f.dataset.chat&&auth?.role==='player'){
  e.preventDefault();
  const [s,t,n]=f.dataset.chat.split(':');
  if(E.message(state,s,+t,+n,auth.name,String(new FormData(f).get('message')||''))){saveGroups();flash('Demo message sent.')}
  else flash('Chat is not available for this group.',true);
  render();
 }
});
render();
