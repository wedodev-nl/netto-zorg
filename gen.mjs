import fs from 'fs';import {createHash} from 'crypto';import {D,DEF,rank,combos,desc,info,eur} from './src/lib/engine.js'
// adres van de site; de GitHub Pages-workflow vult SITE_URL zelf in
const URL=(process.env.SITE_URL||'https://wedodev-nl.github.io/netto-zorg').replace(/\/$/,''),e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
const pages=[],V=createHash('md5').update(fs.readFileSync('site/app.js')).digest('hex').slice(0,8)
const theme=`<script>try{var t=(JSON.parse(localStorage.getItem('nettopolis')||'{}')||{}).theme;if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')}catch(e){}</script>`
const due=`<p class="due" data-due>Overstappen kan tot en met 31 december 2026.</p>`
const js=`<script>document.querySelectorAll('[data-due]').forEach(function(x){var n=new Date(),d=new Date(2027,0,1),f=new Date(2027,1,1),k=Math.ceil((d-n)/864e5);x.textContent=n<d?(k<=1?'Vandaag is de laatste dag om je zorgverzekering voor 2027 over te zetten.':'Nog '+k+' dagen, vandaag meegerekend: overstappen kan tot en met 31 december.'):n<f?'Heb je v\\u00f3\\u00f3r 1 januari opgezegd? Dan kun je tot en met 31 januari een nieuwe zorgverzekering afsluiten.':'De overstapperiode voor 2027 is voorbij. Vanaf november kun je weer vergelijken voor 2028.'})</script>`
const foot=`<footer><a href="/">Rekentool</a><a href="/zorgverzekering-overstappen/">Overstappen</a><a href="/mondhygienist-vergoeding/">Mondhygiënist</a><a href="/privacy/">Privacy en contact</a></footer>`
const head=(t,d,path,ld)=>`<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">
<link rel="canonical" href="${URL}${path}">
<meta property="og:type" content="website"><meta property="og:locale" content="nl_NL"><meta property="og:site_name" content="Netto-zorg">
<meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:url" content="${URL}${path}"><meta property="og:image" content="${URL}/deel.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/onest.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/site.css">
${theme}${ld?`\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`:''}
</head>`
const out=(path,html,idx=true)=>{fs.mkdirSync('site'+path,{recursive:true});const up=path==='/'?'./':'../';fs.writeFileSync('site'+path+'index.html',html.replace(/(href|src)="\/(?!\/)/g,'$1="'+up));if(idx)pages.push(path)}
const sub=(t,d,path,body,idx)=>out(path,`${head(t,d,path)}\n<body><div class="p"><header><a href="/">Netto-zorg</a><a href="/">Rekentool</a></header>\n<main>${body}</main>\n${foot}</div>${js}</body></html>`,idx)
const base=D.flatMap(v=>v.sets.map(s=>({n:v.n,b:s.b,p:s.p,x:info(v,s)}))).sort((a,b)=>a.p[0]-b.p[0])
const S={...DEF,ctl:2,min:60,ed:{}},tand=D.map(v=>{const c=combos(v,S).filter(c=>c.t&&!c.t.old||c.as.some(a=>a.t))[0];return c}).filter(Boolean).sort((a,b)=>a.net-b.net)
const src=(l,u)=>`<a href="${u}" rel="noopener">${l}</a>`
const RIJK='https://www.rijksoverheid.nl/onderwerpen/zorgverzekering/vraag-en-antwoord/overstappen-zorgverzekeraar'
const faq=[
['Tot wanneer kan ik mijn zorgverzekering wijzigen?','Je kunt tot en met 31 december overstappen naar een andere zorgverzekeraar. Zeg je zelf vóór 1 januari op, dan heb je tot en met 31 januari om een nieuwe verzekering te kiezen. Die gaat met terugwerkende kracht in op 1 januari.'],
['Moet ik mijn oude zorgverzekering zelf opzeggen?','Nee, als je uiterlijk 31 december een nieuwe basisverzekering afsluit, zegt je nieuwe verzekeraar de oude op. Controleer wel of je aanvullende verzekering en tandverzekering ook zijn gestopt.'],
['Wat zijn de netto kosten van een zorgverzekering?','De premie over een heel jaar, min het bedrag dat je bij jouw zorggebruik terugkrijgt. Een pakket met een hogere premie kan daardoor goedkoper uitpakken, en andersom.'],
['Welke gegevens heb ik nodig?','Alleen je huidige pakket en een schatting van je zorg: controles, minuten gebitsreiniging, vullingen, foto’s en fysio. Je hoeft geen naam, geboortedatum, postcode of BSN in te vullen.'],
['Is de goedkoopste zorgverzekering altijd de beste keuze?','Nee. Controleer of je huisarts, ziekenhuis en andere zorgverleners een contract hebben. Bij een budgetpolis krijg je zonder contract vaak maar een deel vergoed.']]
const ld={"@context":"https://schema.org","@graph":[{"@type":"WebApplication",name:"Netto-zorg",url:URL+"/",applicationCategory:"FinanceApplication",operatingSystem:"Web",inLanguage:"nl-NL",offers:{"@type":"Offer",price:"0",priceCurrency:"EUR"}},{"@type":"FAQPage",mainEntity:faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}]}
out('/',`${head('Zorgverzekering vergelijken 2027: bereken je netto kosten','Last minute overstappen? Vul je tandarts- en fysiogebruik in en zie per zorgverzekeraar wat je in 2027 onder de streep betaalt. Gratis en zonder account.','/',ld)}
<body><div id="root"><div class="p"><h1>Wat kost je zorgverzekering onder de streep?</h1><p>De rekentool wordt geladen. Hiervoor moet JavaScript aanstaan.</p></div></div>
<main class="p home">${due}
<h2>Zorgpremies 2027 vergelijken</h2>
<p>Een basisverzekering kost bij de ${D.length} verzekeraars in deze tool tussen ${eur(base[0].p[0],2)} en ${eur(base.at(-1).p[0],2)} per maand, met het verplichte eigen risico van € 400.</p>
<div class="t"><table><thead><tr><th>Verzekeraar</th><th>Basisverzekering</th><th class="r">Per maand</th><th class="r">Bij € 900 eigen risico</th><th class="r">Jaarkorting</th></tr></thead><tbody>${base.map(x=>`<tr><td>${e(x.n)}</td><td>${e(x.b)}</td><td class="r">${eur(x.p[0],2)}</td><td class="r">${eur(x.p[1],2)}</td><td class="r">${x.x.k}%</td></tr>`).join('')}</tbody></table></div>
<p class="m">Gegevens van 28 december 2026. Bronnen: ${src('Pricewise','https://www.pricewise.nl/blog/alle-zorgpremies-2027-op-een-rij-bij-e-400-en-e-900-eigen-risico/')} en ${src('ZorgKiezer','https://www.zorgkiezer.nl/zorgverzekering/info/korting-bij-jaarbetaling-zorgverzekering')}. Niet alle verzekeraars zijn opgenomen.</p>
<h2>Waarom de laagste premie niet alles zegt</h2>
<p>Twee pakketten met bijna dezelfde premie kunnen honderden euro’s verschillen in wat je terugkrijgt. Het ene vergoedt 20 minuten gebitsreiniging per jaar, het andere alles tot € 250. Lees hoe dat zit bij de <a href="/mondhygienist-vergoeding/">vergoeding voor de mondhygiënist</a>, of bekijk <a href="/zorgverzekering-overstappen/">hoe je op tijd overstapt</a>.</p>
<h2>Veelgestelde vragen</h2>${faq.map(([q,a])=>`<h3>${q}</h3><p>${a}</p>`).join('')}
${foot}</main>
${js}<script defer src="/app.js?v=${V}"></script></body></html>`)
sub('Zorgverzekering overstappen 2027: laatste dag en stappen','Overstappen kan tot en met 31 december. Lees wat je op de laatste dag regelt, wie je oude polis opzegt en wat er in januari nog kan.','/zorgverzekering-overstappen/',`
<h1>Zorgverzekering overstappen voor 2027</h1>${due}
<p>Sluit je uiterlijk 31 december een nieuwe basisverzekering af, dan zegt je nieuwe verzekeraar de oude voor je op (${src('Rijksoverheid',RIJK)}).</p>
<p><a class="cta" href="/">Bereken wat overstappen scheelt</a></p>
<h2>In vijf stappen op de laatste dag</h2><ol><li>Pak je huidige polis en je tandarts- en fysiorekeningen van dit jaar erbij.</li><li>Bereken per verzekeraar je netto kosten met de <a href="/">rekentool</a>.</li><li>Zoek je huisarts, ziekenhuis en andere zorgverleners op in de zorgzoeker van de nieuwe verzekeraar. Kies daar de juiste polis en het jaar 2027.</li><li>Sluit de verzekering af op de site van de verzekeraar en bewaar de bevestiging.</li><li>Controleer of ook je oude aanvullende verzekering en tandverzekering stoppen.</li></ol>
<h2>Wat kan er in januari nog?</h2><p>Heb je je oude verzekering vóór 1 januari zelf opgezegd, dan kun je tot en met 31 januari een nieuwe kiezen. Je bent dan met terugwerkende kracht vanaf 1 januari verzekerd.</p><p>Blijf je bij dezelfde verzekeraar, dan kun je soms in januari nog je aanvullende pakket of eigen risico aanpassen. Dat verschilt per verzekeraar, dus wacht er liever niet mee. Zie het ${src('overzicht van Keuze.nl','https://www.keuze.nl/zorgverzekering/wijzigen')}.</p>
<h2>Let op voordat je opzegt</h2><ul><li>Voor de basisverzekering moet elke verzekeraar je accepteren. Voor een aanvullende verzekering hoeft dat niet.</li><li>Sommige oude pakketten kun je na opzeggen niet opnieuw afsluiten.</li><li>Loopt er een behandeling, vraag de nieuwe verzekeraar dan eerst of die vergoed blijft.</li></ul>`)
sub('Vergoeding mondhygiënist 2027 per zorgverzekeraar','Welke tandartsverzekering vergoedt de meeste gebitsreiniging in 2027? Vergelijk minutenlimiet, percentage en netto kosten per verzekeraar.','/mondhygienist-vergoeding/',`
<h1>Vergoeding mondhygiënist in 2027</h1>
<p>Gebitsreiniging (code M03) kost in 2027 maximaal € 17,33 per vijf minuten. Een half uur kost dus tot € 103,98. De basisverzekering betaalt dit voor volwassenen meestal niet, een tandartsverzekering vaak voor een deel.</p>
<h2>Let op de minutenlimiet</h2><p>Sommige pakketten stoppen na 20 minuten per jaar. Ga je twee keer per jaar een half uur, dan betaal je de andere 40 minuten zelf. Andere pakketten kijken alleen naar een maximumbedrag, vaak € 250.</p>
<h2>Netto kosten bij 2 controles en 60 minuten reiniging</h2>
<div class="t"><table><thead><tr><th>Verzekeraar en pakket</th><th>Vergoeding</th><th class="r">Premie per maand</th><th class="r">Terug per jaar</th><th class="r">Netto per jaar</th></tr></thead><tbody>${tand.map(c=>`<tr><td><strong>${e(c.v.n)}</strong><br>${e(c.s.b+' + '+c.mods)}${c.ok?'':' *'}</td><td>${e(desc(c.t??c.as.find(a=>a.t)))}</td><td class="r">${eur(c.pm,2)}</td><td class="r">${eur(c.back)}</td><td class="r">${eur(c.net)}</td></tr>`).join('')}</tbody></table></div>
<p class="m">Premie is inclusief basisverzekering bij € 400 eigen risico, zonder buitenlanddekking. Netto is de jaarpremie min de vergoeding. Een onbekende minutenlimiet is gerekend als geen limiet. * Controleer of deze combinatie af te sluiten is. Bronnen: ${src('Zorgwijzer','https://www.zorgwijzer.nl/vergoeding/tandarts')}, ${src('FBTO','https://www.fbto.nl/zorgverzekering/vergoeding/tandzorg-vanaf-18-jaar-basis')} en ${src('Just','https://www.just.nl/vergoedingen/mondzorg-vanaf-18-jaar')}, stand 28 december 2026.</p>
<p><a class="cta" href="/">Reken het uit met je eigen gebruik</a></p>
<h2>Zo lees je je tandartsrekening</h2><ul><li><strong>M03:</strong> gebitsreiniging, per vijf minuten. Zes keer M03 is een half uur.</li><li><strong>C002:</strong> periodieke controle, maximaal € 29,37.</li><li><strong>X10:</strong> kleine röntgenfoto, maximaal € 21,64. Niet elk pakket vergoedt die.</li><li><strong>T-codes:</strong> tandvleesbehandeling. Die valt vaak buiten een goedkoop tandpakket.</li></ul>`)
sub('Privacy en contact | Netto-zorg','Hoe Netto-zorg met je gegevens omgaat en hoe je contact opneemt.','/privacy/',`
<h1>Privacy en contact</h1><p>Wat je in de rekentool invult, blijft in je eigen browser. Het wordt niet naar ons verstuurd en we kunnen het niet inzien. Je wist het door de websitegegevens in je browser te verwijderen.</p>
<p>Netto-zorg plaatst geen cookies voor statistieken of advertenties. De site staat op GitHub Pages. GitHub kan voor de beveiliging technische gegevens zoals je IP-adres vastleggen.</p>
<h2>Over de uitkomsten</h2><p>De tool geeft een indicatie en is geen verzekeringsadvies. Netto-zorg is geen verzekeraar en ontvangt geen vergoeding van verzekeraars.</p>
<h2>Contact</h2><p>Klopt er iets niet of heb je een vraag? Meld het via <a href="https://github.com/wedodev-nl/netto-zorg/issues" rel="noopener">de projectpagina op GitHub</a>. Zet daar geen persoonlijke of medische gegevens in, want die pagina is openbaar.</p>`)
fs.writeFileSync('site/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p=>`<url><loc>${URL}${p}</loc><lastmod>2026-12-28</lastmod></url>`).join('')}</urlset>\n`)
fs.writeFileSync('site/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${URL}/sitemap.xml\n`)
