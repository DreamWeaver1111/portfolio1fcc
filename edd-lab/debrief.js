export const independence = "AML with Sarah is independent. The views expressed are Sarah Slate’s own. They do not represent any current or former employer. References to public sources or named organizations do not imply endorsement."
import {ratings,comparison,disclaimer} from './case.js?v=8'
import {esc,entry,source} from './evidence.js?v=8'
import {icon as i} from './icons.js'

export const aiNotice = 'AI helped create the fictional scenario and sample analysis. They may contain errors. Check the records and current guidance. This exercise provides no legal, regulatory or professional advice.'
const sampleLabel = 'Sample Investigator Analysis'
const changedFactsAnswer = 'Assuming the verified agreement establishes authority for both payments, that gap closes. The civil complaint remains relevant but unproven and concerns other invoices; the agreement alone does not establish that these invoices were not financed twice. I’d update the investigation referral, assess available records for duplicate financing indicators, recommend additional verification through approved channels if warranted, document any remaining limitations, and check whether future activity supports the forecast. Moderate with a revised profile may be reasonable if the remaining risks are adequately addressed.'

const sample = [
 ['Compare the deposits with the profile','Alderwick received $124,800 in July and $132,500 in August. September brought in $246,000, which is $96,000 above the expected ceiling. Excluding Rillstone’s $126,000 leaves $120,000 from familiar buyers. The two new wires explain the spike.',['D1','T02','T03','T06','T10','T11','T14','T18','T19','T20','T23','T24']],
 ['Separate delivery from authority to pay','Both wires match Fernlock invoices in amount, date and memo. Carrier receipts support delivery of 300 and 480 bags. Fernlock confirmed Rillstone’s authority for the $48,000 payment. The only signed direction covers AW-419. The evidence supports the sale behind AW-426. It still leaves open whether Fernlock authorized Rillstone to pay the $78,000.',['T20','T24','D2','D3','D5','R1','R2']],
 ['Weigh each media hit separately','The registry links the wire originator to RF-2846, the firm named in the civil complaint. The claim concerns invoice financing, which makes it relevant. Rillstone denies it, and there is no finding against Alderwick. I would give little weight to the rent case. The reported age of 58 conflicts with the owner’s birth year of 1984. A shared name alone is weak evidence.',['M1','R3','M2','D1']],
 ['Test the apparent movement of funds','A $71,500 wire followed the $78,000 receipt by one day. Solvena was paid in July and August, and its invoice predates the receipt. The amount and due date match. September’s two supplier wires total $92,300, within the expected range. Timing alone does not establish that Alderwick passed Rillstone’s funds through.',['T04','T12','T21','T24','T25','D4']],
 ['Set a decision point','I would recommend raising the customer’s risk rating to High and, separately, escalating the activity for further investigation and SAR consideration. The unverified $78,000 represents about 32% of September receipts and is a material departure from the customer’s expected activity. Another advance may arrive before authorization is verified. The unresolved payment authority, possible recurrence and relevant but unproven financing allegation together warrant closer oversight under the established risk rating criteria. A missing document alone would not justify High. I would ask the authorized relationship team to seek confirmation and the agreement covering AW-426 within ten business days. I would document the evidence and unresolved concerns in the escalation, recommend reviewing new third-party credits in the interim, and reassess the rating when additional evidence becomes available. The escalation is a recommendation, not a SAR filing decision or a decision about the banking relationship.',['T24','M1','R1','R4']],
 ['What could change the recommendation?','If authorized follow-up confirms the second advance, the agreement covers it, the financing concern is adequately evaluated and future receipts fit a supported activity profile, I would consider Moderate again. If Fernlock denies authorization or inconsistent payments continue, I would promptly update the escalation with those findings. Another analyst could reasonably keep Moderate with a short review window and documented controls. The reason for escalation and any SAR determination should be considered separately from the risk rating.',[]]
]
const tags=(s,ids)=>ids.length?`<div class="tags">${ids.map(id=>`<button data-do="inspect" data-id="${id}" aria-label="Read ${source(id)}${id.startsWith('R')&&!s.asked.includes(id)?', not requested':''}" title="${source(id)}">${i('file',14)}${id}${id.startsWith('R')&&!s.asked.includes(id)?' · not requested':''}</button>`).join('')}</div>`:''
export const recap=s=>`<details class="recap"><summary>Your case record · ${s.flags.length} red flag${s.flags.length===1?'':'s'}</summary>
 ${s.flags.map(f=>`<h4>${source(f.id)}</h4><p class="literal">${esc(f.text)}</p>`).join('')}
 <h4>Information requested</h4><p>${s.asked.map(id=>entry(id).title).join(' · ')||'None'}</p>
 <h4>Case notes</h4><p class="literal">${esc(s.notes)||'No notes recorded.'}</p></details>`
export function debrief(s){
 return `<div class="decision"><span class="kicker">Your recommendation</span><h3>${ratings[s.rating][0]}</h3>
 <p class="literal">${esc(s.why)}</p>${s.next.trim()?`<h4>Your next steps</h4><p class="literal">${esc(s.next)}</p>`:''}${recap(s)}</div>
 <div class="sample">
 <span class="kicker">${sampleLabel}</span><h3>Raise to High pending verification</h3><p><b>Separate recommendation:</b> Escalate for further investigation and SAR consideration.</p>
 <p>This analysis incorporates the responses to all four information requests through October 21, 2026. Other recommendations can be reasonable. Which facts led you to the same conclusion or a different one?</p>
 <div class="hint"><b>Compare your judgment</b><p>${comparison[s.rating]}</p></div>
 ${sample.map(([heading,body,refs])=>`<h4>${heading}</h4><p>${body}</p>${tags(s,refs)}`).join('')}
 <div class="hint transfer"><b>Reassessment scenario</b><p>Suppose Fernlock sends a verified, signed agreement covering both payments on October 22. What concern remains, and how would you adjust monitoring?</p>
 <details><summary>Review sample reassessment</summary><p>${changedFactsAnswer}</p></details></div>
 </div>
 <p class="fine">${disclaimer} ${independence} ${aiNotice}</p>
 <p class="case-links"><a href="terms.html" target="_blank" rel="noopener noreferrer">Terms of Use</a><a href="terms.html#privacy" target="_blank" rel="noopener noreferrer">Lab privacy</a><a target="_blank" rel="noopener noreferrer" href="/privacy.html">Site privacy policy</a><a target="_blank" rel="noopener noreferrer" href="/accessibility.html">Accessibility</a></p>`
}
export const reviewText=s=>[
 'AML with Sarah | EDD Case Lab','CASE 001   /   Alderwick Coffee Co.   /   Review opened October 15, 2026',disclaimer,aiNotice,independence,
 'Terms of Use and privacy\nhttps://www.sarahslate.com/edd-lab/terms.html',
 'YOUR RECOMMENDATION   /   '+ratings[s.rating][0],s.why,s.next.trim()?'Next steps\n'+s.next:'',
 'YOUR RED FLAGS',s.flags.map(f=>source(f.id)+'\n'+f.text).join('\n\n')||'None',
 'INFORMATION REQUESTS',s.asked.map(id=>source(id)+'\n'+entry(id).text).join('\n\n')||'None',
 'CASE NOTES',s.notes.trim()||'None',
 sampleLabel+'   /   High pending verification','Separate recommendation: Escalate for further investigation and SAR consideration.','One possible assessment based on the complete available evidence through October 21, 2026. There is no single correct answer.',
 comparison[s.rating],...sample.map(([h,p,refs])=>h+'\n'+p+(refs.length?'\nEvidence  ·  '+refs.join(', '):'')), 'Reassessment scenario\nSuppose Fernlock sends a verified, signed agreement covering both payments on October 22. What concern remains, and how would you adjust monitoring?\n'+changedFactsAnswer
].filter(Boolean).join('\n\n')

