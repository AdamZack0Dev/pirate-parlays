const games=[
['NBA','lal Los Angeles Lakers','gs Golden State Warriors','Today · 8:30 PM',-3.5,228.5,-155,135],
['NBA','bos Boston Celtics','ny New York Knicks','Today · 7:00 PM',-5.5,214.5,-210,175],
['NBA','den Denver Nuggets','phx Phoenix Suns','Today · 9:00 PM',-4.5,222.5,-180,155],
['NBA','mil Milwaukee Bucks','mia Miami Heat','LIVE · Q3 · 78 – 74',-2.5,216.5,-145,125],
['NFL','kc Kansas City Chiefs','buf Buffalo Bills','Today · 8:15 PM',1.5,47.5,110,-130],
['MLB','nyy New York Yankees','bos Boston Red Sox','LIVE · Top 5th · 3 – 2',-1.5,8.5,-165,140],
['NHL','tor Toronto Maple Leafs','edm Edmonton Oilers','Today · 9:30 PM',1.5,6.5,125,-145]]
const pages=['Sportsbook','Live','My Bets','Promotions','Favorites'],sports=['All','NBA','NFL','MLB','NHL'],money=n=>'$'+(n/100).toFixed(2),plus=n=>n>0?'+'+n:n
let data=JSON.parse(localStorage.pp||'null')||{cash:100000,bets:[],stars:[],used:false},page=0,league=0,legs=[],boost=false,stake=0,markets={}
function save(){localStorage.pp=JSON.stringify(data)}
function go(p,l=0){page=p;league=l;q.value='';slip.classList.remove('open');draw()}
function star(i){let a=data.stars;data.stars=a.includes(i)?a.filter(x=>x!==i):a.concat(i);save();draw()}
function pick(id){let m=markets[id],exists=legs.includes(m);legs=legs.filter(x=>x.i!==m.i);if(!exists)legs.push(m);draw()}
function draw(){
wallet.textContent=money(data.cash)+' · Demo'
let tab=i=>`<button class="${i===page?'active':''}" onclick="go(${i})">${pages[i]}</button>`
nav.innerHTML=[0,1,2,3].map(tab).join('')
let filters=sports.map((s,i)=>`<button class="${league===i?'active':''}" onclick="go(${page===1?1:0},${i})">${s}</button>`).join('')
links.innerHTML=[0,1,4].map(tab).join('')+'<hr><h4>TOP LEAGUES</h4>'+filters
hero.hidden=![0,3].includes(page)
claim.textContent=data.used?'Boost used':boost?'✓ Boost claimed':'Claim boost  ›';claim.disabled=data.used
let html='<h2>'+(page?pages[page]:'Featured Games')+'</h2>'
if(page===2)html+=data.bets.join('')||'No demo bets yet.'
else if(page===3)html+='<p>One boost per browser. Applies to profit on your next parlay with two or more games.</p>'
else{
html+='<div class="tabs">'+filters+tab(4)+'</div>'
let found=false
sports.slice(1).forEach(s=>{
let rows=''
games.forEach(([sport,a,b,t,line,total,m,n],i)=>{
if(s!==sport||league&&sports[league]!==s||page===1&&!t.startsWith('LIVE')||page===4&&!data.stars.includes(i)||!(a+b).toLowerCase().includes(q.value.toLowerCase()))return
rows+=`<div class="event"><small><button onclick="star(${i})">${data.stars.includes(i)?'★':'☆'}</button>${t}</small>`
;[a,b].forEach((team,j)=>{
let name=team.slice(team.indexOf(' ')+1)
rows+=`<div class="team"><span class="line"><img src="${s.toLowerCase()+team.split(' ')[0]}.png">${name}</span>`
;[[plus(j?-line:line),-110],['',j?n:m],[(j?'U ':'O ')+total,-110]].forEach(([label,price],k)=>{
let id=i*6+j*3+k
markets[id]??={i,id,price,text:name+' · '+(label||'ML')+' ('+plus(price)+')'}
rows+=`<button class="${legs.includes(markets[id])?'on':''}" onclick="pick(${id})">${label}<b>${plus(price)}</b></button>`})
rows+='</div>'})
rows+='</div>'})
if(rows){found=true;html+='<div class="card"><div class="team head"><span>◉ '+s+'</span> Spread <span style="display:none"></span><div>Moneyline</div><div>Total</div></div>'+rows+'</div>'}})
if(!found)html+='No matching games. Choose a star to save a favorite.'
}
board.innerHTML=html;ticket()}
function payout(){let d=legs.reduce((a,{price:p})=>a*(1+(p>0?p/100:-100/p)),1);return Math.round(stake*(1+(d-1)*(boost&&legs.length>1?1.2:1)))}
function ticket(){
mobile.textContent=(slip.classList.contains('open')?'Close':'Bet Slip')+' · '+legs.length+' | Demo credits'
slip.innerHTML='<h3><b>▤</b> Bet Slip · '+legs.length+'</h3><hr>'+(legs.length?legs.map(l=>`<button onclick="pick(${l.id})">×</button>${l.text}<br>`).join('')+`<p class="muted">One pick per game · $1 minimum</p><input type="number" placeholder="Stake ($)" value="${stake?stake/100:''}" oninput="stake=Math.round(this.value*100);result.textContent=money(payout())">${[5,10,25].map(n=>`<button onclick="stake=${n*100};ticket()">$${n}</button>`).join('')}<p>Potential return <b id="result">${money(payout())}</b></p><button class="wide green" onclick="place()">Place demo bet</button>`:'<div class="center"><div style="font-size:50px;color:#6c91a2;transform:rotate(-20deg)">▤</div><h3>Your bet slip is empty</h3><p class="muted">Select odds to add a pick<br>to your bet slip.</p></div>')+(boost?'<p>20% boost · 2+ legs</p>':'')+'<hr><div class="muted">Demo mode · Sample odds & credits</div>'}
function place(){
if(!legs.length||!(stake>=100&&stake<=data.cash))return alert('Choose a stake between $1 and your balance.')
data.cash-=stake;data.bets.unshift('<div class="card pad"><h3>'+(legs.length===1?'Single':legs.length+'-leg parlay')+'</h3>'+legs.map(x=>x.text).join('<br>')+'<p>Stake '+money(stake)+' · Potential return <b>'+money(payout())+'</b></p></div>')
if(boost&&legs.length>1){data.used=true;boost=false}
save();legs=[];stake=0;go(2)}
draw()
