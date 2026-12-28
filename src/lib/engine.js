// tand: c=controles %, cn=max aantal, m=reiniging %, mm=max minuten (null=onbekend), v=vulling %, vm=max € vullingen, vn=max aantal, f=foto % (null=onbekend), fn, max=jaarmaximum
const T=(n,p,c,m,mm,f,x={})=>({n,p,c,m,mm,v:m,f,max:250,...x});
const A=(n,p,fy,x={})=>({n,p,fy,w:1,...x});
const ZT=(cn,vm)=>({c:100,cn,m:100,mm:20,v:100,vm,f:null});
const FEEL={c:100,cn:2,m:100,mm:20,v:100,vm:80,vn:1,f:100,fn:2,hyg:1};
export const D=[
{n:'FBTO',sets:[{b:'Basis',p:[154.75,147.25],a:[A('Buitenland Wereld',2.5,0,{ok:1}),...[[3,4.75],[6,9.95],[9,14.5]].map(([k,p])=>A('Spieren & Gewrichten '+k,p,k,{w:0,ok:1}))],t:[T('Tand Basis',11.5,75,75,null,0,{ok:1,nl:1}),T('Tand € 250',17.25,100,75,null,null,{v:100,ok:1})]}]},
{n:'De Friesland',sets:[{b:'Zelf Bewust Polis',p:[156.75,147.25],a:[A('AV Instap',1.95,0,{ok:1}),A('AV Opstap',9.95,6),A('AV Budget',11.95,9)],t:[T('AV Tand Opstap',13.95,80,80,null,null,{ok:1}),T('AV Tand Standaard',18.25,100,100,null,80)]}]},
{n:'UnitedConsumers',sets:[{b:'Bewuste Keuze',p:[165.4,144.9],a:[A('UC ZorgStart',2,0,{ok:1}),A('UC ZorgBasis',4.5,3),A('ZorgZeker 1',8.8,6)],t:[T('TandStart',6.95,75,75,25,null,{cn:1,max:100,ok:1}),T('TandExtra',8.05,75,75,50,75,{ok:1}),T('TandZeker 250',15.65,100,80,null,80)]}]},
{n:'Univé',sets:[{b:'Zorg Select',p:[165.4,144.9],a:[A('Buitenland',2,0,{ok:1}),A('Buitenland + Fysio 3',4,3),A('Buitenland + Fysio 6',7.5,6)],t:[T('Tand Start',7.25,75,75,25,null,{cn:1,max:100,ok:1}),T('Tand 250',12.5,75,75,60,75),T('Tand Goed',15.75,100,75,60,75)]}]},
{n:'VGZbewuzt',sets:[{b:'Basisverzekering',p:[165.4,144.9],a:[A('bewuzt actief',2.5,0,{ok:1}),A('bewuzt fit',5.6,3)],t:[T('bewuzt Tand 250',9.25,75,75,50,null)]}]},
{n:'VGZ',sets:[{b:'Basis Keuze',p:[167.4,150.4],a:[A('Aanvullend Instap',6.65,6),A('Aanvullend Goed',11.7,9)],t:[T('Tand Goed',16.3,100,80,null,80)]}]},
{n:'a.s.r.',sets:[{b:'Bewuste Keuze',p:[164.5,149.5],a:[A('Ongevallen + Buitenland',1.5,0,{ok:1}),A('ZorgBasis',4.95,3,{w:0}),A('ZorgBewust',8.75,6,{w:0}),A('ZorgGoed',16,9,{w:0})],t:[T('TandBewust',10,75,75,30,null),T('TandGoed',14.5,75,75,40,75),T('TandBeter',16.5,100,100,45,100,{ok:1})]}]},
{n:'CZdirect',sets:[{b:'Basisverzekering',p:[165.15,152.65],a:[A('Wereld',2,0,{ok:1}),A('Fysio 3',4.9,3),A('Fysio 6',8.5,6),A('Fysio 9',15.95,9)],t:[T('Tand 100',7.95,100,75,null,null,{max:100,ok:1}),T('Tand 250',14.6,100,75,null,null)]}]},
{n:'Menzis',sets:[{b:'Basis Voordelig',p:[160.75,143.25],a:[A('Buitenland en Tandongeval',1.99,0),A('ExtraVerzorgd 1',8.6,6)],t:[T('TandVerzorgd 250',14.6,100,75,90,null)]}]},
{n:'Nationale-Nederlanden',sets:[{b:'Zorg Voordelig',p:[164.45,159.45],a:[A('Zorg Basis',2,0),A('Zorg Zeker',4.95,3),A('Zorg Zeker Plus',14.95,9)],t:[T('Zorg Tand',9.95,75,75,20,null),T('TandenGaaf 250',15.75,75,75,null,null)]}]},
{n:'Zilveren Kruis',sets:[{b:'Basis Zeker',p:[164.95,147.45],a:[A('Buitenlandmodule',2.25,0),A('Aanvullend 1 Ster',12.25,8)],t:[T('Tand 1 Ster',14.75,100,75,null,75)]},{b:'Basis Start',p:[159.45,141.95],a:[A('Start Zorg & Tand 1',14.5,3,{t:ZT(1,75)}),A('Start Zorg & Tand 2',19.5,6,{t:ZT(2,150)})],t:[]}]},
{n:'ZieZo',sets:[{b:'Basis',p:[164.95,149.95],a:[A('Wereld & Tandongeval',1.95,0),A('Aanvullend 1',8.5,6)],t:[T('Tand 1',14.5,100,75,null,75)]}]},
{n:'Interpolis',sets:[{b:'ZorgActief',p:[164.95,147.45],a:[A('ZonderMeer',8.82,6)],t:[T('GebitActief 250',17.06,100,75,null,null)]}]},
{n:'Salland',sets:[{b:'Basisverzekering',p:[171.45,149.45],a:[A('Start',6.5,6),A('Extra',14.5,9)],t:[T('TandExtra',17.5,100,75,null,null)]}]},
{n:'OHRA',sets:[{b:'Basisverzekering',p:[177.35,162.35],a:[A('Zorgverzekerd op reis',1.95,0),A('Compact',8.35,6),A('Sterk',11.25,9)],t:[T('Tand Sterk',13.95,75,75,null,null),T('Tand Gaaf € 325',17.95,75,75,null,null,{max:325})]}]},
{n:'Just',sets:[{b:'Just Basic',p:[168.5,146],a:[A('Just Live',4,4,{ok:1}),A('Just Go',5,0,{ok:1,t:{c:100,cn:1,m:0,mm:0,v:100,vm:80,vn:1,f:0}}),A('Just Feel',12.4,3,{ok:1,t:FEEL}),A('Just Move',17.4,6,{ok:1,t:FEEL})],t:[{n:'Just Smile',p:8.95,c:75,cn:2,m:75,mm:20,v:100,vm:150,f:0,ok:1,old:1},{n:'Just Tand 1',p:14.6,c:75,m:75,mm:null,v:75,f:null,max:250,ok:1,old:1}]}]},
{n:'VinkVink',sets:[{b:'Basis',p:[148.4,143.4],a:[],t:[]}]}
];

export const DEF={ctl:2,min:20,vul:0,fot:0,fys:0,jap:false,hyg:true,er:'400',zk:0,pf:42,pv:81.16,now:null,jr:false,zh:false,cmp:[]};
const num=v=>Number.isFinite(+v)&&+v>=0?+v:0, lim=(x,m)=>m==null?x:Math.min(x,m);
export const eur=(x,d=0)=>(x<-0.004?'−':'')+'€\u00a0'+Math.abs(x).toLocaleString('nl-NL',{minimumFractionDigits:d,maximumFractionDigits:d});
export function costs(S){return{ctl:S.ctl*29.37,min:S.min/5*17.33,vul:S.vul*num(S.pv),fot:S.fot*21.64,fys:S.fys*num(S.pf)}}
export const care=S=>Object.values(costs(S)).reduce((a,b)=>a+b,0);
function tand(t,S){const z={ctl:0,min:0,vul:0,fot:0};if(!t)return z;
 const mm=t.hyg&&!S.hyg?0:t.mm;
 z.ctl=lim(S.ctl,t.cn)*29.37*t.c/100;z.min=lim(S.min,mm)/5*17.33*t.m/100;z.fot=lim(S.fot,t.fn)*21.64*(t.f||0)/100;
 z.vul=lim(lim(S.vul,t.vn)*num(S.pv)*t.v/100,t.vm);
 const sum=z.ctl+z.min+z.fot+z.vul;if(t.max&&sum>t.max){for(const k in z)z[k]*=t.max/sum;z.cap=1}return z}
// k = korting % bij jaarbetaling (basispremie), z = vergoeding zorg zonder contract, h = 0: nog niet met alle ziekenhuizen rond
const X={FBTO:{k:1,z:'65% (ggz 60%)'},'De Friesland':{k:1,z:'75% (ggz en wijkverpleging 65%)'},UnitedConsumers:{k:1,z:'60%'},'Univé':{k:1,z:'60%'},VGZbewuzt:{k:2,z:'60%'},VGZ:{k:1,z:'70%'},'a.s.r.':{k:2,z:'65%'},CZdirect:{k:2,z:'65%'},Menzis:{k:1,z:'65 tot 100%, per soort zorg',h:0},'Nationale-Nederlanden':{k:2},'Zilveren Kruis':{k:1},ZieZo:{k:1,z:'75% (ggz 70%)'},Interpolis:{k:1},Salland:{k:4,h:0},OHRA:{k:2},Just:{k:2,z:'60%'},VinkVink:{k:3,z:'50 tot 100%, per soort zorg',h:0}};
export const info=(v,s)=>{const x=X[v.n]??{};return{k:x.k??0,h:x.h!==0,z:v.n=='Zilveren Kruis'?(s.b=='Basis Start'?'70% (ggz 65%)':'75% (ggz 70%)'):x.z??null}};
export const ek=(v,s,S)=>v.n+'|'+s.b+'|'+S.er;
export const bp=(v,s,S)=>S.ed[ek(v,s,S)]??s.p[S.er=='900'?1:0];
export const extras=s=>{const mod=s.a.find(a=>a.w&&!a.fy&&!a.t),al=[[]];for(const a of s.a){al.push([a]);if(!a.w&&mod)al.push([a,mod])}return al};
export const label=as=>as.map(a=>a.n).join(' + ');
export const canTand=(t,as,S)=>!(t.old&&!S.all&&S.now?.t!=t.n||as.some(a=>a.t));
export function calc(v,s,as,t,S){const m=[...as,...(t?[t]:[])],pm=bp(v,s,S)+m.reduce((q,x)=>q+x.p,0);
 const got={ctl:0,min:0,vul:0,fot:0,fys:0};let cap=0;
 for(const x of m){const z=tand(x.c!=null?x:x.t,S);for(const k of['ctl','min','vul','fot'])got[k]+=z[k];cap||=z.cap||0;if(x.fy)got.fys+=Math.min(S.fys,x.fy)*num(S.pf)}
 const korting=S.jr?bp(v,s,S)*12*info(v,s).k/100:0,prem=pm*12-korting;
 const back=Object.values(got).reduce((a,b)=>a+b,0),risk=Math.min(num(S.zk),+S.er);
 return{v,s,as,t,m,pm,got,back,risk,cap,prem,korting,net:prem-back+risk,w:as.some(a=>a.w),ok:m.every(x=>x.ok),mods:m.map(x=>x.n).join(' + ')}}
export function combos(v,S){const out=[];if(S.zh&&!info(v,v.sets[0]).h)return out;for(const s of v.sets)for(const as of extras(s)){if(S.jap&&!as.some(a=>a.w))continue;
 for(const t of[null,...s.t])if(!t||canTand(t,as,S))out.push(calc(v,s,as,t,S))}return out.sort((a,b)=>a.net-b.net)}
export function rank(S){const all=D.map(v=>{const cs=combos(v,S);return{v,cs,best:cs[0]?.net}});
 const list=all.filter(r=>r.cs.length).sort((a,b)=>a.best-b.best);
 const top=[...list].sort((a,b)=>a.best-b.best)[0].cs[0];
 return{list,top,out:all.filter(r=>!r.cs.length).map(r=>({n:r.v.n,h:S.zh&&!info(r.v,r.v.sets[0]).h})),now:current(S)}}
export function desc(x){const o=[];if(x.fy)o.push(x.fy+'x fysio');const t=x.c!=null?x:x.t;
 if(t){o.push(t.cn?`${t.cn}x controle ${t.c}%`:`controles ${t.c}%`);
  if(t.m)o.push(`reiniging ${t.m}%${t.nl?' zonder minutenlimiet':t.mm==null?' (minutenlimiet onbekend)':` tot ${t.mm} min`}${t.hyg?' bij de mondhygiënist':''}`);
  o.push(t.f==null?"foto's onbekend":t.f?`foto's ${t.f}%`:"geen foto's");
  if(t.vm)o.push('vullingen tot €\u00a0'+t.vm);if(t.max)o.push('samen max. €\u00a0'+t.max)}
 if(x.w)o.push('spoedzorg wereldwijd');return o.join(', ')}

export function current(S){const w=S.now,v=w&&D.find(x=>x.n==w.v);if(!v)return null;
 const s=v.sets[w.s]??v.sets[0],as=extras(s).find(a=>label(a)==w.a)??[],t=s.t.find(x=>x.n==w.t&&canTand(x,as,{...S,all:1}))??null;return calc(v,s,as,t,S)}
// oudere bewaarde invoer omzetten
export function migrate(o){const{smi,ed,now,...r}=o;let n=now;
 if(typeof now=='string'){const p=now.split(' + ');n={v:'Just',s:0,a:p.find(x=>!/Smile|Tand/.test(x))??'',t:p.find(x=>/Smile|Tand/.test(x))??''}}
 return{...DEF,...r,now:n??null}}

export const pick=c=>({v:c.v.n,s:c.v.sets.indexOf(c.s),a:label(c.as),t:c.t?.n??''});
export const same=(a,b)=>a.v==b.v&&a.s==b.s&&a.a==b.a&&a.t==b.t;
export const fromPick=(w,S)=>current({...S,now:w});
// eigenschappen van een pakket, voor de vergelijking
export function cover(c){const t=c.t??c.as.find(a=>a.t)?.t,x=info(c.v,c.s),no='Niet vergoed',fy=c.as.reduce((q,a)=>q+a.fy,0);
 return{ctl:t?.c?`${t.cn?`${t.cn}x, `:''}${t.c}%`:no,
  min:t?.m?`${t.m}%, ${t.nl?'geen minutenlimiet':t.mm==null?'minutenlimiet onbekend':`max. ${t.mm} min`}${t.hyg?', bij mondhygiënist':''}`:no,
  vul:t?.v?`${t.v}%${t.vn?`, ${t.vn}x`:''}${t.vm?`, max. €\u00a0${t.vm}`:''}`:no,
  fot:!t?no:t.f==null?'Onbekend':t.f?`${t.fn?`${t.fn}x, `:''}${t.f}%`:no,
  max:!t?'–':t.max?`€\u00a0${t.max}`:'Per onderdeel begrensd',
  fys:fy?`${fy}x`:no,we:c.w?'Volledig':'Tot Nederlands tarief',
  zh:x.h?'Alle toegezegd':'Nog in onderhandeling',z:x.z??'Niet gevonden',k:x.k+'%'}}
