(function(root) {
  'use strict';
  const CAP = 15, TIERS = [5,10,20], CHOICES = ['home','away','over','under'];
  const SLATES = {
    football: { label:'Pro Football Sunday', league:'NFL', times:['1:00 PM','1:00 PM','4:05 PM','4:25 PM'], games:[
      ['Kansas City Chiefs','Buffalo Bills',47.5],['Detroit Lions','Green Bay Packers',48.5],
      ['Baltimore Ravens','Cincinnati Bengals',49.5],['Philadelphia Eagles','Dallas Cowboys',44.5]
    ] },
    basketball: { label:'Pro Basketball Night', league:'NBA', times:['7:00 PM','7:30 PM','8:00 PM','10:00 PM'], games:[
      ['Los Angeles Lakers','Golden State Warriors',228.5],['Boston Celtics','New York Knicks',214.5],
      ['Denver Nuggets','Phoenix Suns',222.5],['Milwaukee Bucks','Miami Heat',216.5]
    ] }
  };
  const EXAMPLES = {5:150000,10:300000,20:600000}; // illustrative USD cents; not provider odds
  const fresh = () => ({v:1,pools:{},phase:{football:'open',basketball:'open'},results:{}});
  const key = (s,t) => s+'-'+t;
  const signature = p => p.join('|');
  const groups = (state,s,t) => state.pools[key(s,t)] ?? [];
  const exampleShare = (tier,count=CAP) => (EXAMPLES[tier]/count)/100;
  const latest = (state,s,t) => groups(state,s,t).at(-1);
  function submit(state,s,t,user,picks) {
    if(!Object.hasOwn(SLATES,s)||!TIERS.includes(t)||!user) return {error:'Select a valid slate and entry tier.'};
    if(state.phase[s]!=='open') return {error:'Entries are closed. The first game has started.'};
    if(picks.length!==SLATES[s].games.length || Array.from(picks).some(p=>!CHOICES.includes(p))) return {error:'Make one pick for every matchup.'};
    const pool = state.pools[key(s,t)] ??= [];
    let g = pool.at(-1);
    if(!g || g.entries.length>=CAP) {
      g={number:pool.length+1,entries:[],chat:[],muted:[]};pool.push(g);
    }
    if(g.entries.some(e=>e.user===user)) return {error:'One entry per player per group. Your next entry must be in a new group.'};
    if(g.entries.some(e=>signature(e.picks)===signature(picks))) return {error:'That exact slip already exists in this group. Choose a different combination.'};
    g.entries.push({user,picks:[...picks]});
    return {group:g.number,count:g.entries.length};
  }
  function kickoff(state,s) {if(state.phase[s]!=='open')return false;state.phase[s]='live';return true}
  function settle(state,s,results) {
    if(state.phase[s]!=='live'||results.length!==SLATES[s].games.length||
      results.some(r=>!['winner','total'].every(k=>r[k]===null || (k==='winner'?['home','away']:['over','under']).includes(r[k])))) return false;
    state.phase[s]='done';state.results[s]=structuredClone(results);return true;
  }
  function result(state,s,g) {
    if(state.phase[s]!=='done')return {kind:'pending'};
    if(g.entries.length===1)return {kind:'solo'};
    const resultSet=state.results[s];
    const hasLeg=p=>resultSet.some((r,i)=> r[['home','away'].includes(p[i])?'winner':'total']!==null);
    const win=g.entries.filter(e=>hasLeg(e.picks)&&e.picks.every((p,i)=>{
      const r=resultSet[i][['home','away'].includes(p)?'winner':'total'];return r===null||r===p;
    }));
    if(!win.length)return {kind:'loss'};
    if(win.length>1)return {kind:'review'}; // voids or mixed markets can leave multiple qualifying slips
    return {kind:'win',winner:win[0].user};
  }
  function message(state,s,t,number,user,value) {
    const g=groups(state,s,t).find(g=>g.number===number);
    if(!g||!g.entries.some(e=>e.user===user)||state.phase[s]==='done'||g.muted.includes(user))return false;
    const body=value.trim().slice(0,240); if(!body) return false;
    g.chat.push({user,body}); return true;
  }
  function mute(state,s,t,number,user) {
    const g=groups(state,s,t).find(g=>g.number===number);
    if(!g||!g.entries.some(e=>e.user===user)||g.muted.includes(user))return false;
    g.muted.push(user);return true;
  }
  const picksFor = (n,length=4) => Array.from({length},(_,i)=>CHOICES[(n >> (i*2)) & 3]);
  function fixtures(s,t) {
    const st=fresh();
    for(let i=0;i<17;i++)submit(st,s,t,'Sample '+(i+1),picksFor(i));
    return st;
  }
  const api={CAP,TIERS,CHOICES,SLATES,fresh,groups,latest,submit,kickoff,settle,result,message,mute,picksFor,fixtures,exampleShare};
  if(typeof module!=='undefined')module.exports=api;else root.Pirate=api;
})(globalThis);
