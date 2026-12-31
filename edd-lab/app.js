import {key, disclaimer, sections, requests, ratings, findingKinds} from './case.js?v=12'
import {esc, renderers, results, publicResults, searchPublic, detail, source, entry, allItems, flagButton, emptyFilter} from './evidence.js?v=12'
import {icon as i} from './icons.js'
import {recap, debrief, reviewText, independence, aiNotice} from './debrief.js?v=12'

const $=(q,root=document)=>root.querySelector(q)
const $$=(q,root=document)=>[...root.querySelectorAll(q)]
const modal=$('#modal')
const desk=$('main > .desk')
const agreement=$('#agreement')
const termsKey='aml-sarah.alderwick.terms'
const fresh=()=>({tab:0,seen:[0],flags:[],asked:[],requestOptions:false,notes:'',rating:null,why:'',factors:'',narrative:'',next:'',publicQuery:'',searches:[],retained:[],final:false})
let s=fresh(), filters=emptyFilter(), saved=false
try{
 const stored=JSON.parse(localStorage.getItem(key))
 if(stored&&stored.seen&&sections[stored.tab]){
  s={...fresh(),...stored}
  $('#enter-label').textContent=s.final?'Review submitted case':'Continue case'
 }
}catch{}
const storageLabel=()=>saved?'Saved on this device':'Session only · storage unavailable'
function save(){
 try { localStorage.setItem(key,JSON.stringify(s));saved=true }catch{saved=false}
 $$('.saveStatus').forEach(e=>e.textContent=storageLabel())
}
let noticeTimer
function notify(text){
 const message=$('#notice')
 message.textContent=text
 message.classList.add('show')
 clearTimeout(noticeTimer)
 noticeTimer=setTimeout(()=>message.classList.remove('show'),2600)
}
const btn=(action,label,icon,cls='outline',id='')=>`<button type="button" class="${cls}"${cls==='mini'?' aria-label="'+label+(action==='requests'?' information request'+(label==='View'?'s':''):' red flag'+(label==='View'?'s':''))+'"':''} data-do="${action}" data-id="${id}">${icon?i(icon,18):''}${label}</button>`
const kindOf=f=>f.kind||'red'
const kindInfo=k=>findingKinds.find(x=>x[0]===k)||findingKinds[0]
const findingRows=k=>s.flags.map((f,j)=>({f,j})).filter(({f})=>kindOf(f)===k)
function findingBlock([kind,label,single,icon]){
 const rows=findingRows(kind)
 return `<div class="tool-row">
 <button class="tool-label" data-do="flags" data-id="${kind}">${i(icon,19,kind==='red'?'red':'')}${label} <span class="count">${rows.length}</span></button>
 <button class="mini" data-do="${s.final?'flags':'new-finding'}" data-id="${kind}" aria-label="${s.final?'View '+label:'Add '+single.toLowerCase()}">${i(s.final?'right':'plus',16)}${s.final?'View':'Add'}</button>
 </div>
 ${rows.length?`<div class="flag-list finding-${kind}">${rows.slice(0,2).map(({f,j})=>`<button data-do="edit" data-id="${j}"><span>${esc(f.text)}</span>${i(s.final?'right':'pencil',15)}</button>`).join('')}${rows.length>2?btn('flags','View all '+rows.length,null,'quiet',kind):''}</div>`:''}`
}
const primary=()=>s.final?btn('review','View sample analysis & narrative','book','primary'):btn('recommend','Complete EDD review','clipboard','primary')
function workContents(){
 return `<div class="progress-block">
 <div class="progress-text"><span>Sections opened</span><b>${s.seen.length} of 4</b></div>
 <div class="segments">${sections.map(([name],idx)=>`<span title="${name}" class="${s.seen.includes(idx)?'on':''}"></span>`).join('')}</div>
 </div>
 ${findingKinds.map(findingBlock).join('')}
 <div class="tool-row"><button class="tool-label" data-do="requests">${i('mail')}Info requests <span class="count">${s.asked.length}</span></button>
 ${s.final||s.asked.length===requests.length?btn('requests','View',null,'mini'):btn('requests','New','plus','mini')}
 </div>
 ${s.asked.length?btn('requests',s.asked.length+' response'+(s.asked.length===1?'':'s')+' received','done','response-link'):''}
 <div class="notes-area"><label><span class="tool-label">${i('pencil',18)}Case notes</span>
 <textarea name="notes" rows="4" maxlength="6000" placeholder="Record observations, questions, or connections…" ${s.final?'readonly':''}>${esc(s.notes)}</textarea></label></div>
 ${primary()}
 <div class="save">${i(saved?'cloud':'info',16)}<span class="saveStatus">${storageLabel()}</span></div>`
}
function paintWorkspace(){
 $('#side').innerHTML=`<div class="panel workspace"><h2>${i('notebook',24)}Analyst workspace</h2>${workContents()}</div>`
 $('#dock').innerHTML=`${btn('workspace','Workspace','notebook','outline')}${s.final?btn('review','Analysis','book','primary'):btn('recommend','Complete EDD','clipboard','primary')}`
 $('#progress').textContent=s.final?'Submitted':'In progress'
}
function paintSection(){
 $('#section').setAttribute('aria-labelledby','tab'+s.tab)
 $('#section').innerHTML=renderers[s.tab](s,filters)
}
function paint(){
 $('#tabs').innerHTML=sections.map(([name,icon,short],j)=>`<button data-do="tab" data-id="${j}" id="tab${j}" role="tab" aria-selected="${s.tab===j}" aria-controls="section" tabindex="${j===s.tab?0:-1}" aria-label="${name}">${i(icon,19)}<span class="long">${name}</span><span class="short">${short}</span></button>`).join('')
 paintSection()
 paintWorkspace()
}
function changeTab(idx){
 s.tab=idx
 if(!s.seen.includes(idx))s.seen.push(idx)
 save()
 paint()
 $('#tab'+idx).focus({preventScroll:true})
 if($('#tabs').getBoundingClientRect().top<desk.getBoundingClientRect().bottom) $('#evidence').scrollIntoView({block:'start'})
}
$('#tabs').addEventListener('keydown',e=>{
 const idx={ArrowRight:(s.tab+1)%4,ArrowLeft:(s.tab+3)%4,Home:0,End:3}[e.key]
 if(idx!==undefined){e.preventDefault();changeTab(idx)}
})

let stack=[],opener=null
const current=()=>stack.at(-1)
const shut=(label='Close')=>btn('back',label,null,'outline')
function show(name,id='',data={}){
 if(!stack.length)opener=document.activeElement
 else {
  current().scroll=$('.dialog-body',modal).scrollTop
  current().deskOpen=$('.desk',modal)?.open
  current().focus=$$('button,input,textarea,select,summary',modal).indexOf(document.activeElement)
 }
 stack.push({name,id,...data})
 renderModal()
}
function closeAll(){
 stack=[]
 modal.close()
 document.body.classList.remove('dialog-open')
 modal.innerHTML=''
 const replacement=$$('button[data-do]').find(el=>el.getClientRects().length&&el.dataset.do===opener?.dataset?.do&&el.dataset.id===opener?.dataset?.id&&el.className===opener?.className)
 const target=opener?.isConnected&&opener!==document.body?opener:replacement||$('#tab'+s.tab)
 target?.focus()
}
function back(){
 if(stack.length<=1)return closeAll()
 stack.pop()
 renderModal()
}
function dialogView(title,content,actions='',wide=false){
 const frame=current()
 modal.className=wide?'wide':''
 modal.innerHTML=`<div class="dialog-inner">
 <div class="dialog-head"><h2 id="modalTitle" tabindex="-1">${title}</h2><button type="button" class="icon-button" data-do="back" aria-label="Close">${i('close',23)}</button></div>
 <div class="dialog-body">${content}</div>
 ${actions?`<div class="dialog-foot">${['edit','flag','recommend'].includes(frame.name)?'<p class="validation" id="case-warning" role="alert"></p>':''}<div class="dialog-actions">${actions}</div></div>`:''}</div>`
 if(!['reset','remove'].includes(frame.name)){
  const reference=desk.cloneNode(true)
  reference.open=!!frame.deskOpen
  $('.dialog-body',modal).prepend(reference)
 }
 document.body.classList.add('dialog-open')
 if(!modal.open)modal.showModal()
 const prev=$$('button,input,textarea,select,summary',modal)[frame.focus]
 ;(prev||$('#modalTitle')).focus({preventScroll:true})
 $('.dialog-body',modal).scrollTop=frame.scroll||0
}
function guide(){
 dialogView('Case guide',`<p class="kicker">Fictional EDD Training Exercise - Case 001</p>
 <p>You’re reviewing Alderwick’s business account as part of an EDD review opened October 15, 2026. Follow-up records show when the information was received. Identify changes to the customer’s risk factors, and decide whether the evidence warrants referral for SAR consideration. The current rating is context; authorized staff and the institution’s risk model determine any rating changes.</p>
 <ol class="steps">
 <li><b>Review the evidence.</b> Compare the expected activity with the ledger. Open individual transactions, search public records, retain relevant sources and inspect the supporting records. The progress bar counts sections opened.</li>
 <li><b>Document your findings.</b> Use “Add finding” to link an observation to the record it came from. Separate red flags, mitigating factors and unanswered questions. Use Case notes for anything else you want to remember.</li>
 <li><b>Identify information gaps.</b> Before looking at the suggested requests, write down what you still need to verify and why. Use existing customer files, approved research sources or ask the banker for clarification. Do not contact customers or counterparties directly or require new documents. Choose your requests and read the responses in Documents. You may not get all the answers you need.</li>
 <li><b>Complete the review.</b> Document changes to risk factors and explain whether referral for SAR consideration is warranted. Write a concise EDD narrative: customer description and KYC with any attributable derogatory information, broad incoming/outgoing activity, major counterparties with evidence-based explanations, risk-factor updates and conclusion. Keep detailed calculations and excluded matches in your investigative notes. Submit to compare with the sample analysis and sample EDD narrative.</li>
 </ol>
 <div class="hint">Work stays in this browser. Nothing is sent to a customer or reviewer. Case introduction returns to the opening without clearing work. Restart clears your current review, including retained records. Use fictional information only.</div>
 <p class="fine">${disclaimer} ${independence} ${aiNotice}</p>
 <p class="case-links"><a href="terms.html" target="_blank" rel="noopener noreferrer">Terms of Use</a><a href="terms.html#privacy" target="_blank" rel="noopener noreferrer">Lab privacy</a><a target="_blank" rel="noopener noreferrer" href="/privacy.html">Site privacy policy</a><a target="_blank" rel="noopener noreferrer" href="/accessibility.html">Accessibility</a></p>`,btn('back','Return to case',null,'primary'))
}
function renderModal(){
 const frame=current()
 const {name,id}=frame
 switch(name){
 case 'guide': return guide()
 case 'workspace':return dialogView('Analyst workspace',`<div class="workspace mobile-work">${workContents()}</div>`)
 case 'reset':return dialogView('Restart this case?',`<p>This clears the notes, findings, requests, retained evidence, search history and submitted review for Alderwick on this device. You’ll start with the original evidence.</p>`,shut('Cancel')+btn('confirm-reset','Restart case','restart','danger'))
 case 'inspect':{
  const x=entry(id)
  const title=x.rail?'Transaction '+id:x.tag?'Public record '+id:x.ask?'Response '+id:x.title
  const isNew=x.ask&&!s.asked.includes(id)
  return dialogView(title,(isNew?'<p class="hint">This information was not obtained before your review was submitted.</p>':'')+detail(x),
   shut(stack.length>1?'Back':'Done')+flagButton(s,id)+(x.tag&&!s.final?btn('retain',s.retained.includes(id)?'Remove from retained evidence':'Retain supporting evidence',null,'outline',id):''),!!(x.tag||x.rows))
 }
 case 'flags':{
  const [kind,label,single]=kindInfo(id)
  const rows=findingRows(kind)
  return dialogView(label,rows.length?rows.map(({f,j})=>`<button class="saved-flag" data-do="edit" data-id="${j}"><span><b>${source(f.id)}</b><span class="literal">${esc(f.text)}</span></span>${i(s.final?'right':'pencil',18)}</button>`).join(''):`<p>No ${label.toLowerCase()} recorded.</p>`,shut('Done')+(s.final?'':btn('new-finding','Add '+single.toLowerCase(),'plus','primary',kind)))
 }
 case 'edit':
 case 'flag':{
  const edit=name==='edit'
  const original=edit?s.flags[+id]:null
  const link=frame.link??original?.id??(id||'PTMD'[s.tab])
  const kind=frame.kind??(original?kindOf(original):'red')
  const ids=['P','T','M','D',...allItems.filter(x=>!x.ask||s.asked.includes(x.id)).map(x=>x.id)]
  if(s.final&&original)return dialogView(kindInfo(kind)[2],`<b>${source(link)}</b><p class="literal">${esc(original.text)}</p>`,shut('Done'))
  return dialogView(edit?'Edit finding':'Add finding',`<label class="field">Finding type<select name="kind">${findingKinds.map(([k,,single])=>`<option value="${k}" ${k===kind?'selected':''}>${single}</option>`).join('')}</select></label>
  <label class="field">Evidence source<select name="link">${ids.map(code=>`<option value="${code}" ${code===link?'selected':''}>${source(code)}</option>`).join('')}</select></label>
   <label class="field">Observation and significance<textarea name="flagText" maxlength="1400" rows="5" placeholder="Describe what you found or still need to understand…">${esc(frame.text??original?.text??'')}</textarea></label>
   `,(edit?btn('remove','Delete','remove','warn'):'')+shut('Cancel')+btn('store-flag','Save finding','check','primary'))
 }
 case 'remove':return dialogView('Delete finding?',`<p class="literal">${esc(s.flags[+id].text)}</p>`,shut('Cancel')+btn('confirm-remove','Delete finding','remove','danger',id))
 case 'requests':
 if(!s.final&&!s.asked.length&&!s.requestOptions)return dialogView('Identify information gaps',`<p>Before viewing the suggested requests, identify what remains unverified. What would you ask for, through which authorized channel, and why? What would you do if the information were unavailable?</p>
 <label class="field">Case notes (optional)<textarea name="notes" rows="5" maxlength="6000" placeholder="Record your own questions and evidence gaps…">${esc(s.notes)}</textarea></label>
 <p class="fine">Your notes are saved in this browser. Use existing customer records, approved research or the banker. Direct customer or counterparty outreach and new document demands are outside the scope of this review.</p>`,shut('Back')+btn('reveal-requests','Review available information requests','right','primary'),true)
 return dialogView('Information requests',`<p class="secondary">${s.final?'Review the responses in your submitted file.':'Choose what you would verify using the sources listed. The responses appear in Documents. Some may leave questions unanswered.'}</p>
 ${requests.filter(x=>!s.final||s.asked.includes(x.id)).map(x=>`<div class="request"><span class="kicker">${x.id==='R3'?'Approved research desk':x.id==='R2'?'Existing records':'Banker inquiry'} · ${x.to}</span><h3>${x.title}</h3><p>${x.ask}</p>
 ${s.asked.includes(x.id)?btn('inspect','Read response','done','outline compact received',x.id):btn('ask','Request information','mail','outline compact',x.id)}</div>`).join('')||'<p>No information requested.</p>'}`,shut('Done'),true)
 case 'recommend':return recommendation()
 case 'copy-text':return dialogView('Copy review',`<p>Select and copy the review text.</p><label class="field">Review text<textarea readonly rows="12">${esc(reviewText(s))}</textarea></label>`,shut('Back'),true)
 case 'review':return dialogView('EDD review and sample analysis',debrief(s),btn('download','Save review','download','outline')+btn('copy-review','Copy review',null,'outline')+btn('back','Return to case',null,'primary'),true)
 }
}
function recommendation(){
 const pending=[]
 if(s.seen.length<4)pending.push('Unopened sections include '+sections.filter((_,j)=>!s.seen.includes(j)).map(x=>x[0]).join(', ')+'.')
 if(!s.asked.length)pending.push('You haven’t requested additional information.')
 if(!s.flags.length)pending.push('No findings recorded.')
 dialogView('Complete EDD review',`<p class="secondary">Alderwick Coffee Co. · Current risk rating <b>Moderate</b></p><p class="fine">You document risk-factor changes rather than assigning a rating. Authorized staff assess the effect under the bank’s risk model and decide whether to file a SAR. A higher rating or a missing record alone does not establish suspicion.</p>
 ${pending.length?`<div class="hint">${pending.join(' ')} You can return to the evidence before submitting.</div>`:''}
 ${recap(s)}
 <label class="field">Risk-factor updates<textarea name="factors" rows="4" maxlength="5000" placeholder="What has changed in the customer profile or activity? Separate verified facts from reported expectations.">${esc(s.factors)}</textarea></label>
 <fieldset><legend>Does the activity warrant referral for SAR consideration?</legend>
 ${ratings.map(([label,desc],j)=>`<label class="radio"><input type="radio" name="rating" value="${j}" ${s.rating===j?'checked':''}><span><b>${label}</b>${desc}</span></label>`).join('')}</fieldset>
 <label class="field">Decision rationale<textarea name="why" rows="4" maxlength="5000" placeholder="Explain the evidence for your decision, including mitigating information and unresolved questions.">${esc(s.why)}</textarea></label>
 <details><summary>EDD narrative writing guide</summary><p>Describe the customer and corroborated KYC findings, including whether attributable derogatory information was located for the customer and relevant owners or signers. Summarize broad incoming and outgoing transaction types. For significant or unusual counterparties, include relevant amounts, relationships and why the activity is or is not suspicious. Summarize attributable derogatory findings with source, date, status and archived link where applicable. Keep excluded matches and detailed calculations in your supporting file. End with risk-factor updates, decision and follow-up.</p></details>
 <label class="field">Your EDD narrative<textarea name="narrative" rows="9" maxlength="10000" placeholder="Write a concise professional review.">${esc(s.narrative)}</textarea></label>
 <label class="field">Next steps (optional)<textarea name="next" rows="2" maxlength="2000" placeholder="What would you verify or monitor, and when?">${esc(s.next)}</textarea></label>
 <p class="fine">Submitting locks this attempt and reveals the sample analysis and EDD narrative. You may still return to the introduction and inspect evidence.</p>
 `,shut('Back to case')+btn('submit','Submit EDD review','clipboard','primary'),true)
}
function clearError(){
 for(const field of $$('[aria-invalid=true]',modal)){
  field.removeAttribute('aria-invalid')
  field.removeAttribute('aria-describedby')
 }
 $('.validation',modal).textContent=''
}
function error(message,input){
 clearError()
 $('.validation',modal).textContent=message
 for(const field of $$(input,modal)){
  field.setAttribute('aria-invalid','true')
  field.setAttribute('aria-describedby','case-warning')
 }
 $(input,modal).focus()
}
function commitFlag(){
 const text=$('[name=flagText]',modal).value.trim()
 if(!text)return error('Describe the finding before saving.','[name=flagText]')
 const flag={text,id:$('[name=link]',modal).value,kind:$('[name=kind]',modal).value}
 if(current().name==='edit')s.flags[+current().id]=flag
 else s.flags.push(flag)
 save();paint();back()
 if(!stack.length)notify('Finding saved')
}
function submit(){
 if(s.rating===null)return error('Choose whether to refer for SAR consideration.','[name=rating]')
 if(!s.factors.trim())return error('Record the risk-factor changes or explain why none are needed.','[name=factors]')
 if(!s.narrative.trim())return error('Write your EDD narrative before submitting.','[name=narrative]')
 if(!s.why.trim())return error('Explain how the evidence supports your decision.','[name=why]')
 s.final=true;save();paint();stack=[{name:'review'}];renderModal()
}
function copyReview(){
 const content=reviewText(s)
 if(navigator.clipboard&&window.isSecureContext){
  navigator.clipboard.writeText(content).then(()=>notify('Review copied')).catch(()=>show('copy-text'))
 }else show('copy-text')
}
function download(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([reviewText(s)],{type:'text/plain;charset=utf-8'}))
 a.download='AML-with-Sarah-Alderwick-review.txt'
 modal.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
document.addEventListener('input',e=>{
 const t=e.target, n=t.name
 if(t.classList.contains('filter')){
  filters[n]=t.value
  $('#txResults').innerHTML=results(s,filters)
  $('#txStatus').textContent=$$('#txResults .totals div').map(el=>el.firstChild.textContent+' '+el.lastChild.textContent).join('. ')
  if(n==='order')$('[name=order]').focus({preventScroll:true})
  return
 }
 if(s.final)return
 if(n==='notes'||n==='why'||n==='next'||n==='rating'||n==='factors'||n==='narrative'){
  s[n]=n==='rating'?Number(t.value):t.value
  if(n==='notes')$$('[name=notes]').forEach(el=>{if(el!==t)el.value=s.notes})
  save()
 }
 if(n==='flagText')current().text=t.value
 if(n==='link')current().link=t.value
 if(n==='kind')current().kind=t.value
 if(t.hasAttribute('aria-invalid')&&t.value.trim())clearError()
})
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-do]')
 if(!el)return
 const {do:action,id=''}=el.dataset
 switch(action){
 case 'intro':return showIntroduction()
 case 'resume':return enterCase(true)
 case 'public-search':return runPublicSearch()
 case 'retain':
  if(s.final)return
  s.retained=s.retained.includes(id)?s.retained.filter(x=>x!==id):[...s.retained,id];save();paint();return renderModal()
 case 'tab':return changeTab(+id)
 case 'back':return back()
 case 'clear':filters=emptyFilter();paintSection();return $('.searchbox input').focus({preventScroll:true})
 case 'confirm-reset':s=fresh();filters=emptyFilter();save();closeAll();paint();window.scrollTo(0,0);notify('Case restarted');return
 case 'store-flag':return commitFlag()
 case 'remove':return show('remove',current().id)
 case 'confirm-remove':
  s.flags.splice(+id,1);save();paint();stack.pop();if(current()?.name==='edit')back()
  if(!stack.length)notify('Finding deleted')
  return
 case 'reveal-requests':s.requestOptions=true;save();return renderModal()
 case 'ask':
  if(!s.asked.includes(id)){s.asked.push(id);save();paint()}
  return show('inspect',id)
 case 'submit':return submit()
 case 'download':return download()
 case 'copy-review':return copyReview()
 case 'new-finding': return show('flag','',{kind:id})
 case 'flag':return show('flag',id)
 default:return show(action,id)
 }
})
function collapseDesk(event,reference){
 if(!reference?.open)return false
 event.preventDefault()
 reference.open=false
 $('summary',reference).focus()
 return true
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!modal.open&&desk.contains(document.activeElement))collapseDesk(e,desk)
})
modal.addEventListener('cancel',e=>{
 if(collapseDesk(e,$('.desk',modal)))return
 e.preventDefault();back()
})
modal.addEventListener('click',e=>{if(e.target===modal)back()})
$$('[data-icon]').forEach(span=>span.outerHTML=i(span.dataset.icon,span.closest('nav')?18:17))
function runPublicSearch(){
 s.publicQuery=($('[name=publicQuery]')?.value||'').trim()
 if(s.publicQuery&&!s.final&&!s.searches.some(x=>x.q.toLowerCase()===s.publicQuery.toLowerCase()))s.searches.push({q:s.publicQuery,count:searchPublic(s.publicQuery).length})
 save();paintSection();$('[name=publicQuery]')?.focus()
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.name==='publicQuery'){e.preventDefault();runPublicSearch()}})
function showIntroduction(){
 if(modal.open)closeAll()
 $('#welcome').hidden=false
 for(const el of [desk,$('.columns'),$('#dock'),$('.topbar nav')])el.hidden=true
 agreement.hidden=true;$('#resume').hidden=false
 $('.skip').href='#welcome';$('.skip').textContent='Skip to case introduction'
 $('#welcome').focus();window.scrollTo(0,0)
}
function enterCase(moveFocus){
 $('#welcome').hidden=true
 for(const el of [desk,$('.columns'),$('#dock'),$('.topbar nav')])el.hidden=false
 $('.skip').href='#evidence'
 $('.skip').textContent='Skip to evidence'
 save()
 paint()
 if(moveFocus)$('#tab'+s.tab).focus()
}
// Only the terms version is remembered. A change in terms leaves the case record intact.
let accepted=false
try{accepted=localStorage.getItem(termsKey)===agreement.dataset.version}catch{}
if(accepted){agreement.hidden=true;$('#resume').hidden=false}
else {
 agreement.hidden=false
 $('#accept').checked=false
 agreement.addEventListener('submit',e=>{
  e.preventDefault()
  if(!agreement.reportValidity())return
  try{localStorage.setItem(termsKey,agreement.dataset.version)}catch{}
  agreement.hidden=true;$('#resume').hidden=false;enterCase(true)
 })
}

