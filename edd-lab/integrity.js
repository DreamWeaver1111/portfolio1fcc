import {tx, owners, docs, publicRecords} from './case.js?v=15'
// Only exact case values are protected from automated translation. Record data, IDs,
// URLs, citations and user-authored content remain original in storage and exports.
const entityNames=[...new Set([
 ...tx.map(t=>t.name), ...tx.map(t=>t.achName).filter(n=>n&&n!=='Name Not Present'),
 ...owners.map(o=>o[0]), ...docs.map(d=>d.org),
 ...publicRecords.map(x=>x.source).filter(x=>!['Trade and commercial directory','Port Briar business registry'].includes(x)),
 'AML with Sarah','Sarah Slate','Glenwick Row Rentals','Alderwick Coffee Co., LLC','Alderwick Coffee Co.',
 'Alderwick','Fernlock','Rillstone','Solvena','Juniperwake','Brindle Pier','Orovale','Mastgrove','Quayfen',
 'Elian Torwick','Port Briar','Mallow Pier','Bay 4','8 Hallow Quay','Sierra Nola','Cordavia','Montierra','Westmere','Linden Reach'
])].sort((a,b)=>b.length-a.length)
const regexEscape=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
const expressions=[
 // URLs and email addresses must match before shorter names or reference tokens.
 'https?://[^\\s<>"“”]+(?<![.,;:!?])',
 '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}',
 ...entityNames.map(regexEscape),
 '\\b(?:SAR|EDD|AML|ACH|PEP|KYC|CDD|USD|FinCEN)\\b',
 '\\b(?:FIN-)?[A-Z0-9]{1,4}-[0-9]{1,4}(?:-[A-Z0-9]+)?\\b',
 '\\b[TRDMP][0-9]{1,2}\\b',
 '••\\s*\\d{4}', '\\b\\d{4}\\b',
 '[+−-]?\\$[0-9]+(?:,[0-9]{3})*(?:\\.[0-9]+)?(?: million)?',
 '\\b[0-9]+(?:\\.[0-9]+)?%'
]
export const evidencePattern = new RegExp(expressions.join('|'),'g')
export function protectedParts(value){
 const text=String(value), pattern=new RegExp(evidencePattern.source,'g')
 return [...text.matchAll(pattern)].map(m=>({value:m[0],index:m.index}))
}
