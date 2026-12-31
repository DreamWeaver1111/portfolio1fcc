import {profile, trigger, owners, expectations, tx, publicRecords, docs, requests} from './case.js?v=12'
import {icon as i} from './icons.js'

export const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
export const money = n => '$'+Math.abs(n).toLocaleString('en-US')
export const date = t => ({'07':'Jul','08':'Aug','09':'Sep'}[t.date.slice(0,2)]+' '+Number(t.date.slice(-2)))
export const allItems = [...tx,...publicRecords,...docs,...requests]
export const entry = id => allItems.find(x=>x.id===id)
export const source = id => {
 const item=entry(id)
 if(!item) return ({P:'Customer profile',T:'Transaction history',M:'Public records',D:'Supporting documents'})[id] || 'Case file'
 return id+' · '+(item.rail ? date(item)+' · '+item.name+' · '+money(item.amount) : item.title)
}
export const emptyFilter=()=>({month:'all',type:'all',q:'',order:'date'})
export function flagged(s,id){return s.flags.some(f=>f.id===id)}
export function flagButton(s,id,label='Add finding'){
 if(s.final) return ''
 const active=flagged(s,id)
 return `<button class="outline compact flag-btn" data-do="flag" data-id="${id}">${i('flag',16,active?'filled':'')}${active?'Add another finding':label}</button>`
}
export const pairs=rows=>`<dl class="pairs">${rows.map(([label,value])=>`<div><dt>${label}</dt><dd>${label==='Current risk rating'?`<span class="rating">${value}</span>`:value}</dd></div>`).join('')}</dl>`
export const lines=rows=>`<dl class="lines">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
const heading=(s,title,id)=>`<div class="section-head"><h2>${title}</h2>${flagButton(s,id,'Add finding')}</div>`
export function profileHTML(s){
 return `${heading(s,'Customer profile','P')}
 <div class="callout"><div>${i('search',21)}</div><div><h3>Reason for review</h3><p>${trigger}</p><p>Oct 1: activity identified for review. Oct 2: customer explanation and existing account records were logged. Oct 15: EDD review opened.</p></div></div>
 ${pairs(profile)}
 <h3 class="subhead">Business overview</h3>
 <p>Alderwick imports green coffee from growers in Cordavia and Montierra. It stores the beans at its Port Briar warehouse and sells them to domestic coffee roasters.</p>
 <h3 class="subhead">Beneficial owners</h3>
 ${owners.map(([n,p,d])=>`<div class="owner"><div class="initials">${n.split(' ').map(w=>w[0]).join('')}</div><div><b>${n}</b> · ${p}<p>${d}</p></div></div>`).join('')}
 <h3 class="subhead">Expected account activity</h3>
 <p class="secondary">From the April 2026 review of business checking •• 4618</p>
 ${lines(expectations)}
 <div class="panel-foot"><button class="outline" data-do="tab" data-id="1">${i('transfer')}Review transactions</button></div>`
}
export const matching=f=>{
 const rows=tx.filter(t=>(f.month==='all'||t.date.startsWith(f.month))&&(f.type==='all'||f.type==='in'&&t.amount>0||f.type==='out'&&t.amount<0||t.rail===f.type)&&[t.id,t.name,t.memo,t.achName,t.external,t.rail,String(Math.abs(t.amount)),money(t.amount),date(t)].join(' ').toLowerCase().includes(f.q.trim().toLowerCase()))
 return f.order==='date'?rows:f.order==='recent'?rows.reverse():rows.sort((x,y)=>Math.abs(y.amount)-Math.abs(x.amount))
}
const option=(value,label,target)=>`<option value="${value}" ${target===value?'selected':''}>${label}</option>`
const filter=(name,label,values,f)=>`<select aria-label="${label}" name="${name}" class="filter">${values.map(([v,l])=>option(v,l,f[name])).join('')}</select>`
export function txHTML(s,f){
 return `${heading(s,'Transactions','T')}<p class="secondary">Business checking •• 4618 &nbsp;·&nbsp; Jul 1 – Sep 30, 2026 &nbsp;·&nbsp; USD</p><p class="fine">The transaction history ends Sep 30. Running balances and October activity are not available, so keep those limitations in mind during your review.</p>
 <div class="filterbar">
 <label class="searchbox">${i('search',17)}<input name="q" class="filter" type="search" aria-label="Search transactions" placeholder="Search transactions" value="${esc(f.q)}"></label>
 ${filter('month','Month',[['all','All months'],['07','July'],['08','August'],['09','September']],f)}
 ${filter('type','Activity type',[['all','All activity'],['in','Incoming'],['out','Outgoing'],['ACH','ACH'],['Wire','Wires']],f)}
 </div>
 <div class="sr-only" role="status" id="txStatus"></div><div id="txResults">${results(s,f)}</div>
 <div class="panel-foot"><button class="outline" data-do="tab" data-id="2">${i('news')}Review public records</button></div>`
}
export function results(s,f){
 const rows=matching(f)
 const sum=dir=>rows.reduce((v,t)=>v+(Math.sign(t.amount)===dir?t.amount:0),0)
 return `<div class="totals"><div>Incoming<b>${money(sum(1))}</b></div><div>Outgoing<b>${money(sum(-1))}</b></div><div>Records<b>${rows.length} of ${tx.length}</b></div></div>
 <div class="sortbar">${filter('order','Sort by',[['date','Oldest first'],['recent','Newest first'],['amount','Largest first']],f)}<button class="quiet" data-do="clear">Clear filters</button></div>
 ${rows.length?`<div class="tableheader ledger"><span>Date</span><span>Counterparty / Memo</span><span>Type</span><span>Amount</span></div>
 ${rows.map(t=>`<button class="ledger record" data-do="inspect" data-id="${t.id}"><span>${date(t)}</span><span>${flagged(s,t.id)?i('flag',15,'filled')+'<span class="sr-only"> Finding recorded </span>':''}${t.name}<small>${t.memo}</small></span><span>${t.rail}</span><b class="${t.amount>0?'credit':''}">${t.amount>0?'+':'−'}${money(t.amount)}</b>${i('right',16)}</button>`).join('')}`:'<p class="empty">No transactions match these filters.</p>'}`
}
export function searchPublic(q){
 const tokens=q.toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim().split(/\s+/).filter(Boolean)
 return tokens.length?publicRecords.filter(m=>tokens.every(word=>[m.name,m.title,m.source,...m.text].join(' ').toLowerCase().includes(word))):[]
}
export function publicResults(s){
 const q=s.publicQuery||'', hits=searchPublic(q)
 return !q.trim()?'<p class="secondary">Enter a name or keyword to search the archive.</p>':`<p role="status">${hits.length} result${hits.length===1?'':'s'} for “${esc(q)}”</p>`+(hits.length?hits.map(m=>`<article class="story"><span class="kicker">${m.tag} · ${m.id}</span><h3>${m.title}</h3><p class="secondary">${m.source} · ${m.date}</p><div class="actions"><button class="outline compact" data-do="inspect" data-id="${m.id}">Open record</button>${s.retained.includes(m.id)?'<span class="fine">Retained</span>':''}</div></article>`).join(''):'<p>No records matched. Try a shorter name or different spelling. No result does not establish an absence of derogatory information.</p>')
}
export function mediaHTML(s){
 return `${heading(s,'Public records','M')}
 <p class="secondary">Search the available fictional archive for customers, owners, counterparties and relevant public information.</p>
 <details><summary>How to search public records</summary><p>Start with a full individual or business name. Try a distinctive portion of a name, alternate spellings, a location or activity, and combinations of words. Search separately for each relevant party. Use names shown on payment records as clues, not proof of identity. Compare identifiers, dates, business activities and locations before attributing a result. A search with no results is not an exhaustive adverse-media check. This archive is limited and is not the live internet.</p></details>
 <div class="filterbar"><label class="searchbox"><input type="search" name="publicQuery" aria-label="Search public records" placeholder="Name or keyword" value="${esc(s.publicQuery||'')}"></label><button class="outline" data-do="public-search">Search</button></div>
 <div id="publicResults">${publicResults(s)}</div>
 <h3 class="subhead">Search history</h3><p class="fine">${s.searches.map(x=>esc(x.q)+' ('+x.count+')').join(' · ')||'No searches yet.'}</p>
 <h3 class="subhead">Retained supporting evidence (${s.retained.length})</h3><p class="fine">Keep relevant records, including potential matches you reasonably exclude. Retaining a record does not establish a match.</p>
 ${s.retained.map(id=>`<button class="doc" data-do="inspect" data-id="${id}"><strong>${source(id)}</strong></button>`).join('')||'<p class="secondary">No records retained.</p>'}
 <div class="panel-foot"><button class="outline" data-do="tab" data-id="3">${i('files')}Review documents</button></div>`
}
export const docRow=(s,d)=>`<button data-do="inspect" data-id="${d.id}" class="doc">
 <span class="paper-icon">${i(d.kind?'file':'mail',21)}</span>
 <span><span class="fine">${d.id} &nbsp;·&nbsp; ${d.kind||'Response'} &nbsp;·&nbsp; ${d.date}</span><strong>${d.kind?d.title:d.org} ${flagged(s,d.id)?i('flag',15,'filled')+'<span class="sr-only"> Finding recorded </span>':''}</strong></span>${i('right',18)}</button>`
export function docsHTML(s){
 return `${heading(s,'Documents','D')}<p class="secondary">Open each record to see where the information came from and what it tells you.</p>
 <div class="doclist">${docs.map(d=>docRow(s,d)).join('')}</div>
 <h3 class="subhead">Information requests (${s.asked.length})</h3>
 ${s.asked.length?`<div class="doclist">${s.asked.map(id=>docRow(s,entry(id))).join('')}</div>`:'<p class="secondary">Responses to your requests will appear here.</p>'}
 ${s.final?'':'<button class="outline spacer" data-do="requests">'+i('mail')+'Request information</button>'}`
}
export const renderers=[profileHTML,txHTML,mediaHTML,docsHTML]
export function detail(item){
 if(item.rail) return `<div class="amount ${item.amount>0?'credit':''}">${item.amount>0?'+':'−'}${money(item.amount)}</div>
 ${lines([['Posted',date(item)+', 2026'],['Account','Business checking •• 4618'],['Activity',(item.amount>0?'Incoming ':'Outgoing ')+item.rail], [item.amount>0?'From':'To',item.name],['Location',item.location],...(item.rail==='ACH'?[['ACH payment name',item.achName],['External account number',item.external]]:[]),...(item.originator?[['Originator address',item.originator]]:[]),['Memo',item.memo],['Record ID',item.id]])}`
 if(item.tag) return `<article class="press"><span class="kicker">${item.source} &nbsp;·&nbsp; ${item.date}</span><h3>${item.title}</h3>${item.text.map(p=>`<p>${p}</p>`).join('')}<div class="hint"><b>Source note</b><p>${item.note}</p><p class="fine">Archived URL: ${item.url}<br>Accessed: ${item.access}<br>Fictional archived record; not a live website.</p></div></article>`
 return `${item.ask?`<div class="ask"><b>Requested from ${item.to}</b><p>${item.ask}</p></div>`:''}
 <article class="paper"><div class="kicker">${item.id} &nbsp; / &nbsp; ${item.date}</div><h3>${item.org}</h3><b>${item.ref}</b>${lines(item.rows)}<p>${item.text}</p><div class="signature">${item.source}</div></article>`
}

