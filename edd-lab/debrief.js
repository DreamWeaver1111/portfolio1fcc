export const independence = "AML with Sarah is independent. The views expressed are Sarah Slate’s own. They do not represent any current or former employer. References to public sources or named organizations do not imply endorsement."
import {ratings,comparison,disclaimer,findingKinds} from './case.js?v=11'
import {esc,entry,source} from './evidence.js?v=11'
import {icon as i} from './icons.js'

export const aiNotice = 'AI helped create the fictional scenario and sample analysis. The scenario and sample analysis may contain errors. Check the records and current guidance. This exercise provides no legal, regulatory or professional advice.'
const sampleLabel = 'Sample Investigator Analysis'
const changedFactsAnswer = 'Verifying the buyer’s authorization for AW-426 would address part of the concern about the third-party payment arrangement. The civil complaint still relates to other invoices and the allegations have not been proven. Seeing one payment per invoice does not confirm that an invoice was never financed elsewhere. I would review subsequent credits for additional payments referencing AW-419 or AW-426, look into any new third-party payers and compare receipts with the supported business profile. Moderate may still be appropriate if the available information continues to support the business activity.'

const sample = [
 ['Reason for review and transaction findings','Alderwick received $124,800 in July and $132,500 in August. September receipts totaled $246,000, which is $96,000 above the expected maximum. Without the $126,000 from Rillstone, credits from familiar buyers totaled $120,000. The increase is explained by the two wires, but the third-party payments still need to be understood. Fernlock-related receipts were $161,200 (about 66% of September credits), compared with $37,800 and $40,000 in July and August. The three September ACH credits are within the expected count.',['D1','T02','T10','T19','T20','T24']],
 ['Mitigating evidence and limitations','Both wires match Fernlock invoices in amount, date and memo. Existing customer-supplied delivery receipts support both shipments, though the carrier has not independently confirmed them. The banker relayed the financing explanation and found a customer-supplied written direction for AW-419 on file. That direction supports the $48,000 payment but has not been independently authenticated. For AW-426, customer-reported verbal authority remains unverified. The records support the customer’s explanation, but not all of the details could be verified independently.',['T20','T24','D2','D3','D5','R1','R2']],
 ['Adverse media','The wire originator’s name and address match the registry entry RF-2846, the company named in the civil complaint. The complaint concerns invoice financing, which is relevant to the payment arrangement, but does not directly involve Alderwick. Rillstone denies the claim; neither Alderwick nor Fernlock is named and the court has not ruled. The second article (M2) appears to be a false positive. The person in the article is 58, which does not match the owner’s birth year of 1984. Document the age discrepancy rather than attributing the article to this customer.',['M1','R3','M2','D1']],
 ['Review of outgoing funds','The $71,500 outgoing wire was sent one day after the $78,000 credit. Solvena was paid in both July and August. Invoice SG-82 is dated before the incoming wire and matches the outgoing wire amount and due date. September’s two supplier wires total $92,300, within the expected range. No unrelated outbound beneficiary appears in this ledger. The timing alone does not establish a connection between the wires. Running balances and activity after September 30 are unavailable.',['T04','T12','T21','T24','T25','D4']],
 ['Open questions','The payment authority for AW-426 is unverified. The customer’s $180,000–$220,000 monthly forecast through December is 20–47% above the prior ceiling, and another third-party advance is possible in November. The banker has no independent support for the forecast. The transaction history does not include October. Review that activity through approved internal records when it becomes available, including any additional payments referencing AW-419 or AW-426.',['T24','R1','R4','D1']],
 ['Risk recommendation','Recommend retaining Moderate. The unusual credits correspond to the customer’s stated business, existing invoices and delivery records provide meaningful support, and known supplier activity is consistent with the profile. On the information available, I would follow up on the unresolved payment authorization, the concentration of receipts and the possibility of more third-party payments rather than recommend a higher rating now. High could also be reasonable if the analyst concludes that the unresolved risks and possible recurrence require enhanced oversight under the case criteria. A missing record alone is not enough.',['D1','D2','D3','R1','R2','R3','R4']],
 ['Follow-up and reassessment','Recommend a 30-day follow-up on November 20. Review available subsequent activity for repeat third-party credits, duplicate remittances, unrelated beneficiaries and receipts beyond the supported profile. Ask the banker for any available clarification about the payer arrangement and expected activity. Document the forecast as the customer’s expectation, not verified activity. Reassess the rating and level of oversight if new information contradicts the authorization, unexplained activity continues or the customer’s risk changes. If no additional information is available, document the limitation and make a supported decision on the available record.',['R1','R4','T20','T24']]
]
const tags=(s,ids)=>ids.length?`<div class="tags">${ids.map(id=>`<button data-do="inspect" data-id="${id}" aria-label="Read ${source(id)}${id.startsWith('R')&&!s.asked.includes(id)?', not requested':''}" title="${source(id)}">${i('file',14)}${id}${id.startsWith('R')&&!s.asked.includes(id)?' · not requested':''}</button>`).join('')}</div>`:''
export const recap=s=>`<details class="recap"><summary>Your case record · ${s.flags.length} finding${s.flags.length===1?'':'s'}</summary>
 ${findingKinds.map(([k,label])=>`<h4>${label}</h4>${s.flags.filter(f=>(f.kind||'red')===k).map(f=>`<p><b>${source(f.id)}</b></p><p class="literal">${esc(f.text)}</p>`).join('')||'<p>None recorded.</p>'}`).join('')}
 <h4>Information requested</h4><p>${s.asked.map(id=>entry(id).title).join(' · ')||'None'}</p>
 <h4>Case notes</h4><p class="literal">${esc(s.notes)||'No notes recorded.'}</p></details>`
export function debrief(s){
 return `<div class="decision"><span class="kicker">Your recommendation</span><h3>${ratings[s.rating][0]}</h3>
 <p class="literal">${esc(s.why)}</p>${s.next.trim()?`<h4>Your next steps</h4><p class="literal">${esc(s.next)}</p>`:''}${recap(s)}</div>
 <div class="sample">
 <span class="kicker">${sampleLabel}</span><h3>Retain Moderate and follow up</h3>
 <p>The sample analysis includes all four information request responses received through October 21, 2026. Your recommendation may differ. Which findings influenced your decision?</p>
 <div class="hint"><b>Compare your judgment</b><p>${comparison[s.rating]}</p></div>
 ${sample.map(([heading,body,refs])=>`<h4>${heading}</h4><p>${body}</p>${tags(s,refs)}`).join('')}
 <div class="hint transfer"><b>Reassessment scenario</b><p>Suppose an existing customer record establishing authorization for AW-426 is located and verified on October 22. What concern remains, and how would you adjust monitoring?</p>
 <details><summary>Review sample reassessment</summary><p>${changedFactsAnswer}</p></details></div>
 </div>
 <p class="fine">${disclaimer} ${independence} ${aiNotice}</p>
 <p class="case-links"><a href="terms.html" target="_blank" rel="noopener noreferrer">Terms of Use</a><a href="terms.html#privacy" target="_blank" rel="noopener noreferrer">Lab privacy</a><a target="_blank" rel="noopener noreferrer" href="/privacy.html">Site privacy policy</a><a target="_blank" rel="noopener noreferrer" href="/accessibility.html">Accessibility</a></p>`
}
export const reviewText=s=>[
 'AML with Sarah | EDD Case Lab','CASE 001   /   Alderwick Coffee Co.   /   Review opened October 15, 2026',disclaimer,aiNotice,independence,
 'Terms of Use and privacy\nhttps://www.sarahslate.com/edd-lab/terms.html',
 'YOUR RECOMMENDATION   /   '+ratings[s.rating][0],s.why,s.next.trim()?'Next steps\n'+s.next:'',
 ...findingKinds.flatMap(([k,label])=>['YOUR '+label.toUpperCase(),s.flags.filter(f=>(f.kind||'red')===k).map(f=>source(f.id)+'\n'+f.text).join('\n\n')||'None']),
 'INFORMATION REQUESTS',s.asked.map(id=>source(id)+'\n'+entry(id).text).join('\n\n')||'None',
 'CASE NOTES',s.notes.trim()||'None',
 sampleLabel+'   /   Moderate with targeted follow-up','One possible assessment based on the complete available evidence through October 21, 2026. There is no single correct answer.',
 comparison[s.rating],...sample.map(([h,p,refs])=>h+'\n'+p+(refs.length?'\nEvidence  ·  '+refs.join(', '):'')), 'Reassessment scenario\nSuppose an existing customer record establishing authorization for AW-426 is located and verified on October 22. What concern remains, and how would you adjust monitoring?\n'+changedFactsAnswer
].filter(Boolean).join('\n\n')

