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
  {id:'m1',league:'NFL',date:'Mar 5, 2026 · 8:00 PM',teams:['Tampa Bay Buccaneers','Kansas City Chiefs'],short:['Buccaneers','Chiefs'],markets:[['Moneyline','Buccaneers','Chiefs',2.10,1.75],['Over/Under 48.5','Over 48.5','Under 48.5',1.90,1.95],['Spread','Buccaneers +3.5','Chiefs -3.5',1.85,2.00]]},
  {id:'m2',league:'NBA',date:'Mar 4, 2026 · 7:30 PM',teams:['Los Angeles Lakers','Boston Celtics'],short:['Lakers','Celtics'],score:[87,82],markets:[['Moneyline','Lakers','Celtics',1.65,2.25],['Over/Under 220.5','Over 220.5','Under 220.5',1.88,1.97],['Spread','Lakers -4.5','Celtics +4.5',1.90,1.95]]},
  {id:'m3',league:'EPL',date:'Mar 7, 2026 · 3:00 PM',teams:['Manchester United','Liverpool'],short:['Man United','Liverpool'],markets:[['Moneyline','Man United','Liverpool',3.20,2.10,'Draw',3.40],['Over/Under 2.5','Over 2.5','Under 2.5',1.80,2.05]]}
 ];
 const marketChoices=mt=>mt[5]?[[mt[1],mt[3],0],[mt[5],mt[6],2],[mt[2],mt[4],1]]:[[mt[1],mt[3],0],[mt[2],mt[4],1]];
 const privatePools=[
  ['VIP High Rollers','JackSparrow22','Football','Invite-only parlay contest.',3,5,100,300],
  ['Crew Only Pool','ParlayKing','Basketball','Private pool for the crew.',8,8,50,400]
 ];
 const walletExamples=[['Deposit','Feb 28, 2026 · Visa','+500.00','Completed'],['Deposit','Mar 1, 2026 · Mastercard','+1,000.00','Completed'],['Bet','Mar 2, 2026','−50.00','Completed'],['Bet','Mar 2, 2026','−25.00','Completed'],['Payout','Mar 1, 2026','+150.00','Completed'],['Withdrawal','Mar 2, 2026 · Bank transfer','−200.00','Pending']];
 const rewardItems=[['Demo $5 Bet Token',50],['Demo $10 Bet Token',100],['Demo $25 Bet Token',200],['Pirate Parlays T-Shirt',50],['Pirate Parlays Hat',75],['Custom Avatar Frame',30],['VIP Pool Entry',150],['Odds Boost Token',40]];
 const rewardHistory=[['5-day login streak bonus','Mar 3, 2026','+50'],['Parlay win bonus','Mar 2, 2026','+25'],['Redeemed: $10 demo token','Mar 1, 2026','−100'],['Weekly challenge completed','Feb 28, 2026','+75'],['Referred a friend','Feb 27, 2026','+30'],['Pool winner bonus','Feb 25, 2026','+100'],['Redeemed: Pirate Parlays T-Shirt','Feb 24, 2026','−50']];
 const dmList=[['JackSparrow22','Nice hit on that parlay! 🔥','2h ago'],['ParlayKing','Joining your pool now','5h ago'],['OddsShark','What do you think about the UFC card?','1d ago']];
 const sampleNotes=[['Bet Placed','Sample: a 50-credit Lakers moneyline ticket was placed.','Mar 2 · 2:30 PM'],['Pirate Bucks Bonus!','Example weekend bonus for parlays.','Mar 2 · 10:00 AM'],['Match Result','Celtics vs Heat final: 112–105.','Mar 1 · 10:00 PM'],['Bet Won!','Example parlay returned 150 demo credits.','Mar 1 · 10:05 PM']];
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
 let league='All', search='', matchId='m2', poolTab='public', rankTab='All-time', feedThread='', betsFilter='All', draft=[], panel=false, convo='', menu=false, message='', walletTab='All', rewardTab='shop', legal='';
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
 '<button class="rmatchlink" type="button" data-r="match" data-rv="'+m.id+'">'+m.teams.map((t,i)=>'<span>'+esc(t)+(m.score?'<strong>'+m.score[i]+'</strong>':'')+'</span>').join('<small>VS</small>')+'</button><div class="rodds '+(m.markets[0][5]?'three':'')+'">'+marketChoices(m.markets[0]).map(([t,odd,i])=>b('select',esc(t)+'<strong>'+odd.toFixed(2)+'</strong>',m.id+'|0|'+i,'rodd'+(draft.some(x=>x.key===m.id+'|0|'+i)?' on':''))).join('')+'</div>','rmatch')).join('')||empty('No matches found','Try another team or league.');}
 function home(){return intro('Matches','Discover live and upcoming matchups with sample scores and odds.')+
 '<label class="rsearch">'+icon('search')+'<input aria-label="Search matches" placeholder="Search matches..." value="'+esc(search)+'" id="r-search"></label><div class="rchips">'+['All','NFL','NBA','EPL'].map(x=>b('league',x,x,x===league?'on':'',x===league)).join('')+'</div><div id="r-match-list" class="rstack">'+matchCards()+'</div>';}
 function match(){const m=matches.find(x=>x.id===matchId);return b('back',icon('arrow')+' Back','','rback')+card('<div class="rline">'+label(m.league)+(m.score?label('ϟ LIVE','good'):'')+'</div><p class="rmuted">'+m.date+'</p><div class="rscore">'+m.teams.map((t,i)=>'<div><h2>'+esc(t)+'</h2>'+(m.score?'<strong>'+m.score[i]+'</strong>':'')+'</div>').join('<span>VS</span>')+'</div>')+'<h2 class="rsection">Markets</h2><div class="rstack">'+m.markets.map((mt,i)=>card('<h3 class="rmuted">'+mt[0]+'</h3><div class="rodds '+(mt[5]?'three':'')+'">'+marketChoices(mt).map(([n,odd,j])=>b('select',esc(n)+'<strong>'+odd.toFixed(2)+' <span class="rmuted">+</span></strong>',m.id+'|'+i+'|'+j,'rodd detail'+(draft.some(z=>z.key===m.id+'|'+i+'|'+j)?' on':''))).join('')+'</div>')).join('')+'</div>';}
 function ticket(bet,share=false){return card('<div class="rline"><code>'+esc(bet.id)+'</code>'+label('PENDING','warm')+'</div>'+bet.legs.map(l=>'<div class="rticketleg"><span class="rmuted">'+esc(l.match)+' · '+esc(l.market)+'</span><div class="rline"><strong>'+esc(l.pick)+'</strong><strong class="rgood">'+fmt(l.odd)+'</strong></div></div>').join('')+'<div class="rline rruled"><p class="rmuted">Demo stake: <strong>'+money(bet.stake)+'</strong> · Example return: <strong class="rgood">'+money(bet.legs.reduce((n,x)=>n*x.odd,bet.stake))+'</strong></p>'+(share?b('share',icon('share')+' Share',bet.id):'')+'</div>',share?'rsharecard':'');}
 function betPage(share){const filtered=betsFilter==='Settled'&&!share?[]:bets();return intro(share?'Bet Sharing':'My Bets',share?'Preview and copy your sample tickets to share.':'Review demo tickets and locked group entries.')+(share?'':tabs('bets-filter',[['All','All'],['Pending','Pending'],['Settled','Settled']],betsFilter))+
 '<div class="rstack">'+(filtered.length?filtered.map(x=>ticket(x,share)).join(''):empty('No tickets to show','Sample tickets appear here after you save a demo slip.'))+'</div>'+(share?'':'<p>'+nav('entries','View my grouping entries')+'</p>');}
 function feed(){const d=data();return intro('Community Feed')+card('<form data-rform="post" class="rcomposer"><span class="ravatar">'+esc(auth.name[0].toUpperCase())+'</span><div><textarea name="body" required maxlength="450" aria-label="Write a post" placeholder="Share your picks, thoughts, or tips…"></textarea><button class="rbtn filled">➤ Post</button></div></form>')+'<div class="rstack">'+[...(d.posts||[]),...demoPosts].map(p=>{
 const liked=(d.likes||[]).includes(p.id),comments=[...(p.comments||[]),...(d.comments?.[p.id]||[])];
 const attached=p.card==='winner'?'<div class="rattach"><div class="rline"><span class="rmuted">Lakers vs Celtics</span>'+label('WON','good')+'</div><strong>Lakers ML + Over 220.5</strong><p class="rmuted">Sample odds: 3.10 &nbsp; Demo stake: $100 &nbsp; <strong class="rgood">Example return: $310.00</strong></p></div>':p.card==='pool'?'<div class="rattach rline"><div><strong>NFL Sunday Showdown</strong><p class="rmuted">'+((d.joined||[]).includes(1)?7:6)+'/10 members</p></div>'+b('pool-detail','View Pool','1')+'</div>':'';
 return card('<div class="rpost"><span class="ravatar">'+esc(p.user[0])+'</span><div><strong>'+esc(p.user)+'</strong> '+(p.rank?label(p.rank,'good'):'')+' <span class="rmuted">'+esc(p.when)+'</span><p>'+esc(p.body)+'</p></div></div>'+attached+'<div class="rpost-actions">'+b('like',icon('heart')+' '+(p.likes+(liked?1:0)),p.id,liked?'on':'',liked)+b('thread',icon('chat')+' '+comments.length,p.id,feedThread===p.id?'on':'',feedThread===p.id)+(p.card==='winner'?b('feed-slip','View Bet'):'')+'</div>'+
 (feedThread===p.id?'<div class="rcomments">'+comments.map(c=>'<p><strong>'+esc(c.name)+'</strong> '+esc(c.body)+'</p>').join('')+'<form data-rform="comment" data-id="'+esc(p.id)+'"><input name="body" aria-label="Comment" placeholder="Add a comment" maxlength="240" required><button class="rbtn">Reply</button></form></div>':''));}).join('')+'</div>';}
 function poolCard(p,i,isPrivate=false){const joined=!isPrivate&&(data().joined||[]).includes(i);return card('<div class="rline"><div><h2><span class="rgood">◎</span> '+p[0]+'</h2><p class="rmuted">by '+p[1]+' · '+p[2]+'</p></div><div class="rright">'+label(isPrivate&&i===1?'SETTLED':p[4]===p[5]?'IN PROGRESS':'OPEN',p[4]===p[5]?'warm':'good')+'<p class="rmuted">'+(p[4]+Number(joined))+'/'+p[5]+'</p></div></div><p class="rmuted">'+p[3]+'</p><div class="rline rruled"><span class="rmuted">Demo entry: '+p[6]+' · Example prize: '+p[7]+' · '+(p[4]+Number(joined))+' joined</span>'+(isPrivate?label('Invite only'):joined?label('Joined','good'):p[4]<p[5]?b('join','Join Demo Pool',String(i)):'')+'</div>');}
 function poolPage(){return intro('Challenges & Pools')+tabs('pool-tab',[['public','Public Pools'],['private','Private Pools']],poolTab)+'<div class="rstack">'+(poolTab==='public'?pools.map((p,i)=>poolCard(p,i)).join(''):privatePools.map((p,i)=>poolCard(p,i,true)).join(''))+'</div>';}
 function leaders(){const arr=rankTab==='Daily'?[...ranks].sort((a,b)=>b[3]-a[3]):rankTab==='Weekly'?[...ranks].sort((a,b)=>b[2]-a[2]):ranks;return intro('Leaderboard','','trophy')+tabs('ranking',['Daily','Weekly','All-time'].map(x=>[x,x]),rankTab)+'<div class="rstack compact">'+arr.map(([n,r,w,s,x],i)=>'<div class="rrank"><span class="ravatar rank'+i+'">'+(['🥇','🥈','🥉'][i]||'#'+(i+1))+'</span><div class="rrank-name"><strong>'+esc(n)+'</strong> '+label(r,'good')+'</div><div class="rrank-stat"><strong>'+w+'%</strong><span>Win</span></div><div class="rrank-stat"><strong>'+s+' ♨</strong><span>Streak</span></div><div class="rrank-stat"><strong class="rgood">'+x.toLocaleString('en-US')+'</strong><span>XP</span></div></div>').join('')+'</div>';}
 function stream(){return intro('Live Stream')+'<section class="rstream"><div class="rline"><span>'+label('● LIVE · SAMPLE','warm')+'</span>'+label('Lakers 87 — 82 Celtics')+label('Q3 4:22')+'</div><div class="rstreamempty"><span>'+icon('play')+'</span><h2>No Live Stream Available</h2><p class="rmuted">Live streams will appear here during events.</p></div></section>'+card(listRow('Lakers vs Celtics','NBA · March 4, 2026 · Sample scoreboard',b('match','Match details','m2')),'rsection')+card('<h2>Visual Analytics</h2>'+[['Possession','54%','46%'],['FG%','48.2%','45.8%'],['Rebounds','32','28'],['Turnovers','8','11']].map(([name,x,y])=>listRow(name,'Lakers · Celtics',label(x+' / '+y))).join('')+'<h3 class="rsection">Score Timeline</h3><div class="rtimeline">'+['Q1','Q2','Q3','Q4'].map((n,i)=>label(n,i===2?'good':'')).join('')+'</div>','rsection');}
 function payment(){const p=data().provider||'PayPal';return intro('Payment Methods')+notice('Not connected: payment providers are not connected. Preferences are saved locally.')+card('<h2>'+icon('card')+' Payment Methods</h2><div class="rstack compact">'+providers.map((n,i)=>'<div class="rmethod '+(p===n?'on':'')+'"><span class="rprovider">'+['💳','▦','＄','●','◆'][i]+'</span><div><strong>'+n+'</strong><p class="rmuted">Not connected</p></div>'+(p===n?'<span class="rgood">✓ Default</span>':b('provider','Set Default',n))+'</div>').join('')+'</div>')+card('<h2>Auto-Withdrawal Settings</h2><form data-rform="auto" class="rsettings"><label class="rline">Enable Auto-Withdrawal <input type="checkbox" name="on" '+(data().auto?.enabled?'checked':'')+'></label><p class="rmuted">Demo preference only. No money can be moved.</p>'+field('threshold','Threshold (demo credits)',data().auto?.threshold||1000,'type="number" min="1" max="1000000" required')+'<button class="rbtn filled">Save settings</button></form>','rsection');}
 function wallet(){
  const entries=[...(data().bets||[]).map(x=>['Bet',x.id,'−'+fmt(x.stake),'Completed']),...walletExamples];
  const visible=entries.filter(x=>walletTab==='All'||x[0]===walletTab);
  return intro('Wallet','Demo credits have no cash value.')+card('<p class="rmuted">Available Balance</p><h2 class="rbalance">'+money(credits())+'</h2><div class="rchips">'+b('transfer','Deposit','Deposit')+b('transfer','Withdraw','Withdraw')+nav('payments','Payment preferences')+'</div>')+card('<h2>Transaction History</h2>'+tabs('wallet-tab',['All','Deposit','Withdrawal','Bet','Payout'].map(x=>[x,x]),walletTab)+visible.map(([name,date,amt,status])=>listRow(name,date,label(amt+' · '+status,status==='Pending'?'warm':'good'))).join(''),'rsection');
 }
 function alerts(){
  const marked=data().alertsRead||[];
  return intro('Notifications',Math.max(0,2-marked.filter(i=>i<2).length)+' unread')+card(sampleNotes.map(([title,desc,time],i)=>listRow(title,desc+' · '+time,i>=2||marked.includes(i)?label('Read'):b('read','Mark as read',String(i)))).join(''));
 }
 function profile(){
  const d=data(), sports=['Football','Basketball','Baseball','Hockey','Soccer','MMA','Tennis','Golf'];
  return intro('My Profile')+card('<div class="rpost"><span class="ravatar">'+esc(auth.name[0].toUpperCase())+'</span><div><h2>'+esc(d.display||auth.name)+'</h2>'+label('🧭 Pilot','good')+'<p class="rmuted">'+esc(d.bio||'Arrr! Full-time parlay pirate. NFL & NBA specialist.')+'</p></div></div>'+
  '<details class="redit"><summary>Edit profile</summary><form class="rsettings" data-rform="profile">'+field('display','Display name',d.display||auth.name,'maxlength="32" required')+field('bio','Bio',d.bio||'','maxlength="150"')+'<h3>Sports Interests</h3><div class="rchecks">'+sports.map(x=>'<label><input type="checkbox" name="sport" value="'+x+'" '+((d.sports||['Football','Basketball']).includes(x)?'checked':'')+'> '+x+'</label>').join('')+'</div><button class="rbtn filled">Save profile</button></form></details><h3 class="rsection">Sports Interests</h3><div class="rchecks">'+(d.sports||['Football','Basketball']).map(x=>label(x,'good')).join('')+'</div>')+
  card('<h2>Performance Stats</h2><div class="rmetrics">'+[['Total Bets','142'],['Win Rate','62.3%'],['Win Streak','7'],['Ranking','#23'],['XP','4,850'],['Pirate Bucks','320']].map(([k,v])=>'<div><span class="rmuted">'+k+'</span><strong>'+v+'</strong></div>').join('')+'</div><p class="rmuted">Sample profile statistics</p>','rsection');
 }
 function groups(){return intro('Groups','See your assigned groups and find active group games.')+card(listRow('Assigned grouping games','Locked slips and official group assignments.',nav('entries','My Groups'))+listRow('Group parlay lobby','Pick every match to join the next available group.',nav('games','Grouping Games')));}
 function groupChat(){return intro('Group Chat','Chat access is tied to your assigned group.')+card(listRow('Your group conversations','Chat closes after the final matchup. Moderation does not change an entry.',nav('entries','Open My Groups')));}
 function dms(){
  if(!convo)return intro('Messages','Demo conversations stay in this browser.')+card(dmList.map(([name,body,time])=>listRow(name,body,b('convo',esc(time)+' · Open',name))).join(''));
  const msgs=data().dms?.[convo]||[], example=dmList.find(x=>x[0]===convo);
  return b('convo',icon('arrow')+' Back to messages')+card('<h2>'+esc(convo)+'</h2><div class="rcomments">'+(convo==='JackSparrow22'?'<p><strong>JackSparrow22</strong> Hey! You joining my pool tonight?</p><p><strong>You</strong> Yeah for sure! What’s the buy-in?</p><p><strong>JackSparrow22</strong> 25 demo credits. 🏴‍☠️</p>':'')+'<p><strong>'+esc(convo)+'</strong> '+esc(example[1])+'</p>'+msgs.map(m=>'<p><strong>You</strong> '+esc(m)+'</p>').join('')+'</div><form class="rinline" data-rform="dm"><input name="body" aria-label="Demo message" placeholder="Type a message..." required maxlength="240"><button class="rbtn filled">Send</button></form>','rsection');
 }
 function bucks(){
  return intro('Pirate Bucks','Sample rewards. No live redemption, shipping or cash value.')+card('<p class="rmuted">Your Balance</p><h2 class="rbalance">🪙 320 <small>Pirate Bucks</small></h2>')+
  '<div class="rsection">'+tabs('reward-tab',[['shop','Redeem Shop'],['history','Earn/Spend History']],rewardTab)+'</div>'+
  card(rewardTab==='shop'?rewardItems.map(([n,c])=>listRow(n,'Sample shop item',label('🪙 '+c,'good'))).join(''):rewardHistory.map(([n,date,c])=>listRow(n,date,label(c,'good'))).join(''));
 }
 function personal(){
  const d=data(), switches=[['Friend Activity','When friends place demo bets or win'],['Challenges','New challenges and pool invites'],['Streak Milestones','Win streak achievements'],['Bonus & Community','Pirate Bucks bonuses and community updates']];
  return intro('Personalization & Alerts')+card('<h2>AI Bet Suggestions</h2><label class="rline"><div><strong>Enable AI Suggestions</strong><p class="rmuted">Shows sample recommendation cards only. No live model or advice.</p></div><input type="checkbox" data-rchange="suggestions" '+(d.suggestions!==false?'checked':'')+'></label>'+
  (d.suggestions!==false?'<div class="rstack compact rsection">'+[['🔥 Hot 3-Leg Parlay','Chiefs ML · Over 48.5 · Lakers ML','5.15'],['⚡ Quick Pick','Yankees ML · Under 8.5','3.10'],['🎯 Value Play','Poirier ML · Maple Leafs ML · Man United Draw','12.40']].map(([n,x,o])=>card(listRow(n,x,label('Sample odds: '+o)))).join('')+'</div>':''))+
  card('<h2>Theme Selection</h2>'+tabs('theme',[['dark','Dark'],['light','Light']],d.theme||'dark')+'<h3>Accent color</h3>'+tabs('accent',['Emerald','Ocean','Gold'].map(x=>[x,x]),d.accent||'Emerald'),'rsection')+
  card('<h2>Notification Preferences</h2><form data-rform="personal" class="rsettings">'+switches.map(([n,x],i)=>'<label class="rline"><div><strong>'+n+'</strong><p class="rmuted">'+x+'</p></div><input type="checkbox" name="n'+i+'" '+((d.personalAlerts?.[i]??(i<3))?'checked':'')+'></label>').join('')+'<button class="rbtn filled">Save preferences</button></form>','rsection');
 }
 function settings(){
  const d=data();return intro('Settings')+card('<div class="rpost"><span class="ravatar">'+esc(auth.name[0].toUpperCase())+'</span><div><h2>'+esc(d.display||auth.name)+'</h2><p class="rmuted">Local demo account</p></div></div><details class="redit"><summary>Update Email / Phone</summary><p class="rmuted">Contact information is not collected in the investor demo.</p></details><details class="redit"><summary>Change Password</summary><p class="rmuted">Demo credentials are fixed. No real account password is stored by this preview.</p></details><div class="rsettings"><label class="rline">Push Notifications <input type="checkbox" data-rchange="push" '+(d.push!==false?'checked':'')+'></label><label class="rline">Dark Mode <input type="checkbox" data-rchange="dark" '+(d.theme!=='light'?'checked':'')+'></label></div>')+
  card(listRow('Terms & Conditions','Investor preview',b('legal','View','terms'))+listRow('Privacy Policy','Demo data is stored in this browser.',b('legal','View','privacy'))+(legal?notice(legal==='terms'?'Demo only: no real wagers, payments, prizes or account verification.':'Demo preferences, posts and picks stay in this browser. Do not enter personal or payment information.'):'')+action('signout','Log Out','','rbtn'),'rsection');
 }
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
  return '<div class="rshell" data-accent="'+esc(theme)+'" data-theme="'+(data().theme==='light'?'light':'dark')+'"><a class="rskip" href="#rmain">Skip to content</a><header class="rmobile">'+b('menu',icon('menu')+' Menu','',menu?'on':'',menu)+'<strong>Pirate Parlays</strong>'+label('DEMO','good')+'</header>'+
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
    const choice=mt&&marketChoices(mt).find(x=>x[2]===+j);if(!choice)return;
    if(draft.some(x=>x.key===v))draft=draft.filter(x=>x.key!==v);
    else{draft=draft.filter(x=>x.id!==id);draft.push({key:v,id,match:m.short.join(' vs '),market:mt[0],pick:choice[0],odd:choice[1]});panel=true}break;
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
   case 'read':write({alertsRead:[...(d.alertsRead||[]),+v]});break;
   case 'wallet-tab':walletTab=v;break;
   case 'transfer':message=v+' is not connected in this demo. No money was moved.';break;
   case 'reward-tab':rewardTab=v;break;
   case 'theme':write({theme:v});break;
   case 'legal':legal=v;break;
   case 'convo':convo=v;break;
   case 'provider':if(providers.includes(v)){write({provider:v});message=v+' set as the default preference. No account connected.'}break;
   case 'accent':write({accent:v});break;
   case 'dismiss':break;
   default:return;
  }
  window.setTimeout(()=>{if(auth?.role==='player'){window.PPRefresh();if(k==='nav')document.querySelector('#rmain')?.focus({preventScroll:true});}},0);
 });
 document.addEventListener('input',e=>{if(e.target.id==='r-search'){search=e.target.value;document.querySelector('#r-match-list').innerHTML=matchCards();}});
 document.addEventListener('change',e=>{const n=e.target.dataset.rchange;if(!n||auth?.role!=='player')return;const checked=e.target.checked;if(n==='dark')write({theme:checked?'dark':'light'});else write({[n]:checked});window.PPRefresh();});
 document.addEventListener('submit',e=>{
  const f=e.target,k=f.dataset.rform;if(!k||auth?.role!=='player')return;
  e.preventDefault();const fd=new FormData(f), d=data(), body=String(fd.get('body')||'').trim();message='';
  switch(k){
   case 'post':if(!body)return;write({posts:[{id:'post'+Date.now(),user:d.display||auth.name,when:'Just now',body,likes:0},...(d.posts||[])]});message='Posted to this browser’s demo feed.';break;
   case 'comment':{if(!body)return;const id=f.dataset.id, c=d.comments||{};write({comments:{...c,[id]:[...(c[id]||[]),{name:d.display||auth.name,body}]}});break;}
   case 'dm':{if(!body)return;const all=d.dms||{};write({dms:{...all,[convo]:[...(all[convo]||[]),body]}});break;}
   case 'profile':{const name=String(fd.get('display')||'').trim();if(!name)return;write({display:name,bio:String(fd.get('bio')||'').trim(),sports:fd.getAll('sport')});message='Demo profile saved.';break;}
   case 'personal':write({personalAlerts:[0,1,2,3].map(i=>fd.has('n'+i))});message='Notification preferences saved locally.';break;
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
