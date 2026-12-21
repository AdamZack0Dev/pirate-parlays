'use strict';
/* The Lovable reference's player navigation, layered over the existing grouping engine. */
const PlayerShell=(()=>{
 const navGroups=[
  ['Main',[['home','Home','home'],['bets','My Bets','trophy'],['wallet','Wallet','wallet'],['alerts','Alerts','bell'],['profile','Profile','user']]],
  ['Community',[['feed','Feed','chat'],['pools','Pools','swords'],['leaders','Leaderboard','trophy'],['share','Share Bets','share'],['stream','Live Stream','signal']]],
  ['Social',[['groups','Groups','anchor'],['chat','Group Chat','chat'],['dms','DMs','chat'],['bucks','Pirate Bucks','coins']]],
  ['Settings',[['payments','Payments','card'],['personal','Personalize','spark'],['settings','Settings','gear']]],
  ['Group Parlays',[['games','Grouping Games','swords'],['entries','My Groups','anchor']]]
 ];
 const routes=navGroups.flatMap(([,links])=>links.map(([k])=>k));
 const paths={
 home:'m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',trophy:'M8 21h8m-4-4v4M7 4h10v7a5 5 0 0 1-10 0zm0 2H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4',wallet:'M20 8H5a2 2 0 0 1 0-4h12v4M3 6v12a2 2 0 0 0 2 2h15V8m-5 4h6v4h-6a2 2 0 0 1 0-4',bell:'M19 8a7 7 0 0 0-14 0c0 6-2 6-2 8h18c0-2-2-2-2-8m-9 12a2 2 0 0 0 4 0',user:'M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2m-3-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',chat:'M21 11a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 15-4Z',swords:'m3 3 5 1 12 12-4 4L4 8zm18 0-5 1L4 16l4 4L20 8M2 20l2 2m16-2 2 2',share:'M7 13l10 5M7 11l10-5M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0m14-8a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0',signal:'M5 5a10 10 0 0 0 0 14m14-14a10 10 0 0 1 0 14M8 8a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8m-4-5v2',anchor:'M12 8v13M7 11h10M3 15a9 6 0 0 0 18 0M15 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0',coins:'M16 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0m1 3a6 6 0 1 1-6 6m-1-11v4',card:'M3 5h18v14H3zM3 9h18',spark:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',gear:'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8m0-6v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',arrow:'m10 6-6 6 6 6M5 12h15',play:'m8 4 13 8-13 8z',menu:'M3 5h18M3 12h18M3 19h18',heart:'M20 5c-3-3-7-1-8 2-1-3-5-5-8-2-4 4 2 10 8 15 6-5 12-11 8-15'};
 const icon=(n)=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
 const matches=[
  {id:'m1',league:'NFL',date:'Mar 5, 2026 · 8:00 PM',teams:['Tampa Bay Buccaneers','Kansas City Chiefs'],short:['Buccaneers','Chiefs'],markets:[['Moneyline','Buccaneers','Chiefs',2.10,1.75],['Over/Under 46.5','Over 46.5','Under 46.5',1.90,1.90],['Spread','Buccaneers +3.5','Chiefs -3.5',1.85,2.00]]},
  {id:'m2',league:'NBA',date:'Mar 4, 2026 · 7:30 PM',teams:['Los Angeles Lakers','Boston Celtics'],short:['Lakers','Celtics'],score:[87,82],markets:[['Moneyline','Lakers','Celtics',1.65,2.25],['Over/Under 220.5','Over 220.5','Under 220.5',1.88,1.97],['Spread','Lakers -4.5','Celtics +4.5',1.90,1.95]]},
  {id:'m3',league:'EPL',date:'Mar 7, 2026 · 3:00 PM',teams:['Manchester United','Liverpool'],short:['Man United','Liverpool'],markets:[['Moneyline','Man United','Liverpool',2.95,2.10],['Over/Under 2.5','Over 2.5','Under 2.5',1.85,1.95]]}
 ];
 const initialBets=[
  {id:'TX-PP-00001',stake:50,legs:[{match:'Lakers vs Celtics',market:'Moneyline',pick:'Lakers',odd:1.65}]},
  {id:'TX-PP-00002',stake:25,legs:[{match:'Buccaneers vs Chiefs',market:'Spread',pick:'Chiefs -3.5',odd:2},{match:'Man United vs Liverpool',market:'Moneyline',pick:'Liverpool',odd:2.10}]}
 ];
 const pools=[
  ['Weekend Warriors','JackSparrow22','Football','Pick 3 winners from NFL Sunday slate. Most correct picks wins.',8,20,10,80],
  ['NFL Sunday Showdown','ParlayKing','Football','Best 5-leg parlay wins. Must include at least one underdog.',6,10,25,150],
  ['NBA Daily Grind','OddsShark','Basketball','Pick ATS for all NBA games tonight. Tiebreaker: total points.',15,15,5,75]
 ];
 const ranks=[['JackSparrow22','Captain',71.2,12,12400],['OddsShark','First mate',68.5,8,9800],['ParlayKing','First mate',65.1,5,8200],['BetMaster99','Cook',58.9,3,6100],['TreasureHunter','Pilot',60.2,6,5600],['DeadMansHand','Deck hand',57.3,4,4900],['SeaDog77','Cook',55.8,2,4300],['CannonBall','Pilot',61,7,3900],['user1','Pilot',62.3,7,3500]];
 const demoPosts=[
  {id:'captain',user:'JackSparrow22',rank:'Captain',when:'3h ago',body:'3-leg parlay hit! 🔥 Never doubt the Captain!',likes:24,comments:[{name:'OddsShark',body:'Great picks.'},{name:'SeaDog77',body:'Nice call, Captain!'}],card:'winner'},
  {id:'pool',user:'ParlayKing',rank:'First mate',when:'6h ago',body:'Join my NFL Sunday pool! 25 demo credits to enter.',likes:8,comments:[{name:'OddsShark',body:'See you there!'}],card:'pool'}
 ];
 const providers=['PayPal','Venmo','Cash App','Apple Pay','Google Pay'];
 let league='All', search='', matchId='m2', poolTab='public', rankTab='All-time', feedThread='', betsFilter='All', draft=[], panel=false, convo='JackSparrow22', menu=false, message='';
 const storageKey=()=>':player:'+auth.name;
 const data=()=>restore(storageKey(),localStorage)||{};
 const write=(patch)=>save(storageKey(),{...data(),...patch},localStorage);
 const fmt=(n)=>Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
 const money=(n)=>'$'+fmt(n);
 const bets=()=>[...(data().bets||[]),...(auth.name==='user1'?initialBets:[])];
 const credits=()=>1000-(data().bets||[]).reduce((n,b)=>n+b.stake,0);
 const label=(text,tone='')=>'<span class="rlabel '+tone+'">'+esc(text)+'</span>';
 const b=(key,text,v='',className='',pressed)=>'<button type="button" data-r="'+key+'" data-rv="'+esc(v)+'" class="rbtn '+className+'"'+(pressed===undefined?'':' aria-pressed="'+pressed+'"')+'>'+text+'</button>';
 const nav=(dest,label)=>action('nav',label,dest,'rbtn');
 const card=(body,extra='')=>'<section class="rcard '+extra+'">'+body+'</section>';
 const intro=(title,detail='',symbol='')=>'<header class="rheading"><h1>'+ (symbol?icon(symbol):'')+esc(title)+'</h1>'+(detail?'<p>'+esc(detail)+'</p>':'')+'</header>';
 const empty=(title,desc)=>card('<h2>'+esc(title)+'</h2><p class="rmuted">'+esc(desc)+'</p>','rempty');
 const tabs=(action,options,current)=>'<div class="rtabs">'+options.map(([v,n])=>b(action,esc(n),v,current===v?'on':'',current===v)).join('')+'</div>';
 const notice=(t)=>'<p class="rnotice">'+esc(t)+'</p>';
 const field=(name,title,value='',opts='')=>'<label class="rfield">'+esc(title)+'<input name="'+name+'" value="'+esc(value)+'" '+opts+'></label>';
 const listRow=(title,detail,right='')=>'<div class="rline"><div><strong>'+esc(title)+'</strong>'+(detail?'<p class="rmuted">'+esc(detail)+'</p>':'')+'</div>'+right+'</div>';
 const searchItems=()=>matches.filter(m=>(league==='All'||m.league===league)&&(m.teams.join(' ')+' '+m.league).toLowerCase().includes(search.trim().toLowerCase()));
 function matchCards(){return searchItems().map(m=>card('<div class="rline rmatchmeta">'+label(m.league)+'<span class="rmuted">'+(m.score?'<strong class="rgood">ϟ LIVE</strong> &nbsp; ':'')+esc(m.date)+'</span></div>'+
 '<button class="rmatchlink" type="button" data-r="match" data-rv="'+m.id+'">'+m.teams.map((t,i)=>'<span>'+esc(t)+(m.score?'<strong>'+m.score[i]+'</strong>':'')+'</span>').join('<small>VS</small>')+'</button><div class="rodds">'+m.markets[0].slice(1,3).map((t,i)=>b('select',esc(t)+'<strong>'+m.markets[0][i+3].toFixed(2)+'</strong>',m.id+'|0|'+i,'rodd'+(draft.some(x=>x.key===m.id+'|0|'+i)?' on':''))).join('')+'</div>','rmatch')).join('')||empty('No matches found','Try another team or league.');}
 function home(){return intro('Matches','Discover live and upcoming matchups with sample scores and odds.')+
 '<label class="rsearch">'+icon('search')+'<input aria-label="Search matches" placeholder="Search matches..." value="'+esc(search)+'" id="r-search"></label><div class="rchips">'+['All','NFL','NBA','EPL'].map(x=>b('league',x,x,x===league?'on':'',x===league)).join('')+'</div><div id="r-match-list" class="rstack">'+matchCards()+'</div>';}
 function match(){const m=matches.find(x=>x.id===matchId);return b('back',icon('arrow')+' Back','','rback')+card('<div class="rline">'+label(m.league)+(m.score?label('ϟ LIVE','good'):'')+'</div><p class="rmuted">'+m.date+'</p><div class="rscore">'+m.teams.map((t,i)=>'<div><h2>'+esc(t)+'</h2>'+(m.score?'<strong>'+m.score[i]+'</strong>':'')+'</div>').join('<span>VS</span>')+'</div>')+'<h2 class="rsection">Markets</h2><div class="rstack">'+m.markets.map(([market,x,y,o,p],i)=>card('<h3 class="rmuted">'+market+'</h3><div class="rodds">'+[x,y].map((n,j)=>b('select',esc(n)+'<strong>'+[o,p][j].toFixed(2)+' <span class="rmuted">+</span></strong>',m.id+'|'+i+'|'+j,'rodd detail'+(draft.some(z=>z.key===m.id+'|'+i+'|'+j)?' on':''))).join('')+'</div>')).join('')+'</div>';}
 function ticket(bet,share=false){return card('<div class="rline"><code>'+esc(bet.id)+'</code>'+label('PENDING','warm')+'</div>'+bet.legs.map(l=>'<div class="rticketleg"><span class="rmuted">'+esc(l.match)+' · '+esc(l.market)+'</span><div class="rline"><strong>'+esc(l.pick)+'</strong><strong class="rgood">'+fmt(l.odd)+'</strong></div></div>').join('')+'<div class="rline rruled"><p class="rmuted">Demo stake: <strong>'+money(bet.stake)+'</strong> · Example return: <strong class="rgood">'+money(bet.legs.reduce((n,x)=>n*x.odd,bet.stake))+'</strong></p>'+(share?b('share',icon('share')+' Share',bet.id):'')+'</div>',share?'rsharecard':'');}
 function betPage(share){const filtered=betsFilter==='Settled'&&!share?[]:bets();return intro(share?'Bet Sharing':'My Bets',share?'Preview and copy your sample tickets to share.':'Review demo tickets and locked group entries.')+(share?'':tabs('bets-filter',[['All','All'],['Pending','Pending'],['Settled','Settled']],betsFilter))+
 '<div class="rstack">'+(filtered.length?filtered.map(x=>ticket(x,share)).join(''):empty('No tickets to show','Sample tickets appear here after you save a demo slip.'))+'</div>'+(share?'':'<p>'+nav('entries','View my grouping entries')+'</p>');}
 function feed(){const d=data();return intro('Community Feed')+card('<form data-rform="post" class="rcomposer"><span class="ravatar">'+esc(auth.name[0].toUpperCase())+'</span><div><textarea name="body" required maxlength="450" aria-label="Write a post" placeholder="Share your picks, thoughts, or tips…"></textarea><button class="rbtn filled">➤ Post</button></div></form>')+'<div class="rstack">'+[...(d.posts||[]),...demoPosts].map(p=>{
 const liked=(d.likes||[]).includes(p.id),comments=[...(p.comments||[]),...(d.comments?.[p.id]||[])];
 const attached=p.card==='winner'?'<div class="rattach"><div class="rline"><span class="rmuted">Lakers vs Celtics</span>'+label('WON','good')+'</div><strong>Lakers ML + Over 220.5</strong><p class="rmuted">Sample odds: 3.10 &nbsp; Demo stake: $100 &nbsp; <strong class="rgood">Example return: $310.00</strong></p></div>':p.card==='pool'?'<div class="rattach rline"><div><strong>NFL Sunday Showdown</strong><p class="rmuted">'+((d.joined||[]).includes(1)?7:6)+'/10 members</p></div>'+b('pool-detail','View Pool','1')+'</div>':'';
 return card('<div class="rpost"><span class="ravatar">'+esc(p.user[0])+'</span><div><strong>'+esc(p.user)+'</strong> '+(p.rank?label(p.rank,'good'):'')+' <span class="rmuted">'+esc(p.when)+'</span><p>'+esc(p.body)+'</p></div></div>'+attached+'<div class="rpost-actions">'+b('like',icon('heart')+' '+(p.likes+(liked?1:0)),p.id,liked?'on':'',liked)+b('thread',icon('chat')+' '+comments.length,p.id,feedThread===p.id?'on':'',feedThread===p.id)+(p.card==='winner'?b('feed-slip','View Bet'):'')+'</div>'+
 (feedThread===p.id?'<div class="rcomments">'+comments.map(c=>'<p><strong>'+esc(c.name)+'</strong> '+esc(c.body)+'</p>').join('')+'<form data-rform="comment" data-id="'+esc(p.id)+'"><input name="body" aria-label="Comment" placeholder="Add a comment" maxlength="240" required><button class="rbtn">Reply</button></form></div>':''));}).join('')+'</div>';}
 function poolCard(p,i){const joined=(data().joined||[]).includes(i);return card('<div class="rline"><div><h2><span class="rgood">◎</span> '+p[0]+'</h2><p class="rmuted">by '+p[1]+' · '+p[2]+'</p></div><div class="rright">'+label(p[4]===p[5]?'IN PROGRESS':'OPEN',p[4]===p[5]?'warm':'good')+'<p class="rmuted">'+(p[4]+Number(joined))+'/'+p[5]+'</p></div></div><p class="rmuted">'+p[3]+'</p><div class="rline rruled"><span class="rmuted">Demo entry: '+p[6]+' · Example prize: '+p[7]+' · '+(p[4]+Number(joined))+' joined</span>'+(joined?label('Joined','good'):p[4]<p[5]?b('join','Join Demo Pool',String(i)):'')+'</div>');}
 function poolPage(){return intro('Challenges & Pools')+tabs('pool-tab',[['public','Public Pools'],['private','Private Pools']],poolTab)+'<div class="rstack">'+(poolTab==='public'?pools.map(poolCard).join(''):empty('No private pools in this demo','This preview doesn’t send invites or create live pools.'))+'</div>';}
 function leaders(){const arr=rankTab==='Daily'?[...ranks].sort((a,b)=>b[3]-a[3]):rankTab==='Weekly'?[...ranks].sort((a,b)=>b[2]-a[2]):ranks;return intro('Leaderboard','','trophy')+tabs('ranking',['Daily','Weekly','All-time'].map(x=>[x,x]),rankTab)+'<div class="rstack compact">'+arr.map(([n,r,w,s,x],i)=>'<div class="rrank"><span class="ravatar rank'+i+'">'+(['🥇','🥈','🥉'][i]||'#'+(i+1))+'</span><div class="rrank-name"><strong>'+esc(n)+'</strong> '+label(r,'good')+'</div><div class="rrank-stat"><strong>'+w+'%</strong><span>Win</span></div><div class="rrank-stat"><strong>'+s+' ♨</strong><span>Streak</span></div><div class="rrank-stat"><strong class="rgood">'+x.toLocaleString('en-US')+'</strong><span>XP</span></div></div>').join('')+'</div>';}
 function stream(){return intro('Live Stream')+'<section class="rstream"><div class="rline"><span>'+label('● LIVE · SAMPLE','warm')+'</span>'+label('Lakers 87 — 82 Celtics')+label('Q3 4:22')+'</div><div class="rstreamempty"><span>'+icon('play')+'</span><h2>No Live Stream Available</h2><p class="rmuted">Live streams will appear here during events.</p></div></section>'+card(listRow('Lakers vs Celtics','NBA · March 4, 2026 · Sample scoreboard',b('match','Match details','m2')),'rsection');}
 function payment(){const p=data().provider||'PayPal';return intro('Payment Methods')+notice('Not connected: payment providers are not connected. Preferences are saved locally.')+card('<h2>'+icon('card')+' Payment Methods</h2><div class="rstack compact">'+providers.map((n,i)=>'<div class="rmethod '+(p===n?'on':'')+'"><span class="rprovider">'+['💳','▦','＄','●','◆'][i]+'</span><div><strong>'+n+'</strong><p class="rmuted">Not connected</p></div>'+(p===n?'<span class="rgood">✓ Default</span>':b('provider','Set Default',n))+'</div>').join('')+'</div>')+card('<h2>Auto-Withdrawal Settings</h2><form data-rform="auto" class="rsettings"><label class="rline">Enable Auto-Withdrawal <input type="checkbox" name="on" '+(data().auto?.enabled?'checked':'')+'></label><p class="rmuted">Demo preference only. No money can be moved.</p>'+field('threshold','Threshold (demo credits)',data().auto?.threshold||1000,'type="number" min="1" max="1000000" required')+'<button class="rbtn filled">Save settings</button></form>','rsection');}
 function wallet(){return intro('Wallet','Your sample balance and activity. Demo credits have no cash value.')+card('<p class="rmuted">Demo balance</p><h2 class="rbalance">'+money(credits())+'</h2>'+nav('payments','Payment preferences'))+card('<h2>Transaction history</h2>'+((data().bets||[]).map(x=>listRow(x.id,'Demo slip',label('−'+fmt(x.stake)+' credits'))).join('')||listRow('Demo starting balance','Sample credit allocation',label('+1,000 credits','good'))),'rsection');}
 function alerts(){const read=data().alertsRead;return intro('Alerts')+card(listRow('Your demo account is ready','Sample notification for the investor preview.',read?label('Read'):b('read','Mark as read'))+listRow('Match scores are sample data','No notifications are sent outside this browser.',label('Demo')));}
 function profile(){return intro('Profile')+card('<div class="rpost"><span class="ravatar">'+esc(auth.name[0].toUpperCase())+'</span><div><h2>'+esc(data().display||auth.name)+'</h2><p class="rmuted">Player · Demo profile</p></div></div><form class="rsettings" data-rform="profile">'+field('display','Display name',data().display||auth.name,'maxlength="32" required')+'<button class="rbtn filled">Save profile</button></form>');}
 function groups(){return intro('Groups','See your assigned groups and find active group games.')+card(listRow('Assigned grouping games','Locked slips and official group assignments.',nav('entries','My Groups'))+listRow('Group parlay lobby','Pick every match to join the next available group.',nav('games','Grouping Games')));}
 function groupChat(){return intro('Group Chat','Chat access is tied to your assigned group.')+card(listRow('Your group conversations','Chat closes after the final matchup. Moderation does not change an entry.',nav('entries','Open My Groups')));}
 function dms(){const msgs=data().dms?.[convo]||[];return intro('Direct Messages','Private-message preview. Messages stay in this browser.')+tabs('convo',[['JackSparrow22','JackSparrow22'],['ParlayKing','ParlayKing']],convo)+card('<h2>'+esc(convo)+'</h2><div class="rcomments"><p><strong>'+esc(convo)+'</strong> Welcome aboard!</p>'+msgs.map(m=>'<p><strong>You</strong> '+esc(m)+'</p>').join('')+'</div><form class="rinline" data-rform="dm"><input name="body" aria-label="Demo message" placeholder="Write a demo message" required maxlength="240"><button class="rbtn filled">Send</button></form>');}
 function bucks(){return intro('Pirate Bucks','Rewards preview. No redemption or cash value.')+card('<p class="rmuted">Sample rewards balance</p><h2 class="rbalance">250 <small>Pirate Bucks</small></h2>'+listRow('Rewards','Earning and redemption rules are not configured in this demo.',label('Preview')));}
 function personal(){const a=data().accent||'Emerald';return intro('Personalize','Choose the accent for your demo dashboard.')+card('<h2>Accent color</h2>'+tabs('accent',['Emerald','Ocean','Gold'].map(x=>[x,x]),a));}
 function settings(){return intro('Settings')+card('<h2>Notification preferences</h2><form data-rform="settings" class="rsettings">'+['Match alerts','Group updates','Community activity'].map((n,i)=>'<label class="rline">'+n+'<input type="checkbox" name="n'+i+'" '+(data().prefs?.[i]??true?'checked':'')+'></label>').join('')+'<button class="rbtn filled">Save preferences</button></form>');}
 function tray(){
  return '<aside class="rdraft" aria-label="Sample bet slip"><div class="rline"><h2>Demo Bet Slip</h2>'+b('tray','Close')+'</div><p class="rmuted">Sample odds and demo credits only.</p>'+
  (draft.length?draft.map(x=>listRow(x.pick,x.match+' · '+x.market,b('remove','Remove',x.key))).join('')+
  '<form data-rform="bet" class="rsettings">'+field('stake','Demo credits',10,'type="number" min="1" max="'+Math.max(1,credits())+'" step="1" required')+'<button class="rbtn filled">Save demo slip</button></form>':'<p class="rnotice">Select a market to start a sample slip.</p>')+'</aside>';
 }
 const pages={home,match,bets:()=>betPage(false),share:()=>betPage(true),feed,pools:poolPage,leaders,stream,payments:payment,wallet,alerts,profile,groups,chat:groupChat,dms,bucks,personal,settings,
 games:()=>'<div class="rgroup-layout"><div class="stack">'+gameView()+'</div>'+slip()+'</div>',entries:()=>'<div class="stack">'+entries()+'</div>'};
 function render(v){
  const groupsState=['games','entries'].includes(v), prev=document.querySelector('.rnav')?.scrollTop||0;
  const display=data().display||auth.name, theme=data().accent||'Emerald';
  requestAnimationFrame(()=>{const n=document.querySelector('.rnav');if(n)n.scrollTop=prev;});
  return '<div class="rshell" data-accent="'+esc(theme)+'"><a class="rskip" href="#rmain">Skip to content</a><header class="rmobile">'+b('menu',icon('menu')+' Menu','',menu?'on':'',menu)+'<strong>Pirate Parlays</strong>'+label('DEMO','good')+'</header>'+
  '<aside class="rsidebar '+(menu?'r-open':'')+'"><div class="rbrand">'+logo()+'<strong>Pirate Parlays</strong></div><nav class="rnav" aria-label="Player navigation">'+navGroups.map(([section,items])=>'<div class="rnavgroup"><p>'+section+'</p>'+items.map(([k,n,i])=>'<button type="button" data-r="nav" data-rv="'+k+'" '+(v===k||(k==='home'&&v==='match')?'aria-current="page"':'')+'>'+icon(i)+'<span>'+n+'</span></button>').join('')+'</div>').join('')+'</nav><div class="rsidefoot"><span class="rmuted">Demo balance</span><strong class="rgood">'+money(credits())+'</strong><div class="rline"><div><b>'+esc(display)+'</b><p class="rmuted">Player</p></div>'+action('signout','Sign out','','rbtn')+'</div></div></aside>'+
  '<main id="rmain" tabindex="-1" class="rmain '+(groupsState?'rwide group-mode':v==='stream'?'rwide':v==='home'?'rhome':'')+'"><div class="rtop"><span class="rdemomark">INVESTOR DEMO <span>·</span> SAMPLE DATA ONLY</span>'+b('tray',draft.length?'Demo slip ('+draft.length+')':'Demo slip')+'</div>'+
  (message?'<div class="rflash rline" role="status"><span>'+esc(message)+'</span>'+b('dismiss','Dismiss')+'</div>':'')+(pages[v]?.()||home())+
  '<footer class="rfoot">Pirate Parlays · Investor preview · No real wagers, payments or live data.</footer></main>'+(panel?tray():'')+'</div>';
 }
 function visit(v){menu=false;message='';go(v);}
 document.addEventListener('click',async e=>{
  const t=e.target.closest('button[data-r]');if(!t||auth?.role!=='player')return;
  const k=t.dataset.r,v=t.dataset.rv,d=data();message='';
  switch(k){
   case 'nav':if(routes.includes(v)){visit(v);panel=false}break;
   case 'menu':menu=!menu;break;
   case 'back':visit('home');break;
   case 'match':if(matches.some(m=>m.id===v)){matchId=v;visit('match')}break;
   case 'league':league=v;break;
   case 'tray':panel=!panel;break;
   case 'select':{
    const [id,i,j]=v.split('|'),m=matches.find(x=>x.id===id),mt=m?.markets[+i];
    if(!mt||![0,1].includes(+j))return;
    if(draft.some(x=>x.key===v))draft=draft.filter(x=>x.key!==v);
    else{draft=draft.filter(x=>x.id!==id);draft.push({key:v,id,match:m.short.join(' vs '),market:mt[0],pick:mt[1+(+j)],odd:mt[3+(+j)]});panel=true}break;
   }
   case 'remove':draft=draft.filter(x=>x.key!==v);break;
   case 'bets-filter':betsFilter=v;break;
   case 'pool-tab':poolTab=v;break;
   case 'ranking':rankTab=v;break;
   case 'pool-detail':poolTab='public';visit('pools');break;
   case 'join':if(pools[+v]?.[4]<pools[+v]?.[5]&&!(d.joined||[]).includes(+v)){write({joined:[...(d.joined||[]),+v]});message='Joined '+pools[+v][0]+' in this demo. No payment taken.'}break;
   case 'like':{const likes=new Set(d.likes||[]);likes.has(v)?likes.delete(v):likes.add(v);write({likes:[...likes]});break;}
   case 'thread':feedThread=feedThread===v?'':v;break;
   case 'feed-slip':visit('match');matchId='m2';message='Sample winning pick: Lakers moneyline + Over 220.5.';break;
   case 'share':{const q=bets().find(x=>x.id===v);if(!q)return;const copy='Pirate Parlays demo · '+q.legs.map(x=>x.pick+' ('+fmt(x.odd)+')').join(' + ')+' · Sample data only.';
    try{await navigator.clipboard.writeText(copy);message='Sample ticket copied.'}catch{message=copy}break;}
   case 'read':write({alertsRead:true});break;
   case 'convo':convo=v;break;
   case 'provider':if(providers.includes(v)){write({provider:v});message=v+' set as the default preference. No account connected.'}break;
   case 'accent':write({accent:v});break;
   case 'dismiss':break;
   default:return;
  }
  window.setTimeout(()=>{if(auth?.role==='player'){window.PPRefresh();if(k==='nav')document.querySelector('#rmain')?.focus({preventScroll:true});}},0);
 });
 document.addEventListener('input',e=>{if(e.target.id==='r-search'){search=e.target.value;document.querySelector('#r-match-list').innerHTML=matchCards();}});
 document.addEventListener('submit',e=>{
  const f=e.target,k=f.dataset.rform;if(!k||auth?.role!=='player')return;
  e.preventDefault();const fd=new FormData(f), d=data(), body=String(fd.get('body')||'').trim();message='';
  switch(k){
   case 'post':if(!body)return;write({posts:[{id:'post'+Date.now(),user:d.display||auth.name,when:'Just now',body,likes:0},...(d.posts||[])]});message='Posted to this browser’s demo feed.';break;
   case 'comment':{if(!body)return;const id=f.dataset.id, c=d.comments||{};write({comments:{...c,[id]:[...(c[id]||[]),{name:d.display||auth.name,body}]}});break;}
   case 'dm':{if(!body)return;const all=d.dms||{};write({dms:{...all,[convo]:[...(all[convo]||[]),body]}});break;}
   case 'profile':{const name=String(fd.get('display')||'').trim();if(!name)return;write({display:name});message='Demo profile saved.';break;}
   case 'settings':write({prefs:[0,1,2].map(i=>fd.has('n'+i))});message='Notification preferences saved locally.';break;
   case 'auto':{const threshold=Number(fd.get('threshold'));if(!Number.isInteger(threshold)||threshold<1||threshold>1000000)return;write({auto:{enabled:fd.has('on'),threshold}});message='Preference saved locally. No money will be moved.';break;}
   case 'bet':{const stake=Number(fd.get('stake'));if(!draft.length||!Number.isInteger(stake)||stake<1||stake>credits()){message='Choose a valid amount of demo credits.';break;}
    const old=d.bets||[];write({bets:[{id:'TX-PP-'+String(old.length+3).padStart(5,'0'),stake,legs:[...draft]},...old]});draft=[];panel=false;visit('bets');betsFilter='All';message='Demo slip saved. No real wager placed.';break;}
   default:return;
  }
  window.PPRefresh();
 });
 const clear=()=>{league='All';search='';matchId='m2';poolTab='public';rankTab='All-time';feedThread='';betsFilter='All';draft=[];panel=false;menu=false;message='';};
 return {routes,render,clear};
})();
