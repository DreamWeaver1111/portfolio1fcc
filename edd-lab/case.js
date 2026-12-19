// Case 001 — fictional records only. Amounts are signed USD, never inferred from display strings.
export const key = 'aml-sarah.alderwick.v1'
export const disclaimer = "This is an independent educational exercise. The people, organizations, and transactions in the case are fictional. Follow your institution's procedures for live cases."
export const sections = [
 ['Profile','building','Profile'],['Transactions','transfer','Activity'],['Adverse media','news','Media'],['Documents','files','Documents']
]
export const trigger = 'Two incoming wires from a new payer pushed September deposits above the expected range. Assess whether the current risk rating still fits.'
export const profile = [
 ['Legal name','Alderwick Coffee Co., LLC'],['Customer since','April 17, 2019'],
 ['Business type','Limited liability company'],['Current risk rating','Moderate'],
 ['Account','Business checking •• 4618'],['Reported annual revenue','$1.5 million']
]
export const owners = [
 ['Mira Bellwyn','70%','Managing member and authorized signer, age 42. Oversees purchasing.'],
 ['Theo Veylan','30%','Member and authorized signer, age 39. Manages domestic sales.']
]
export const expectations = [
 ['Incoming funds','$100,000–$150,000 a month, typically three to five ACH credits from domestic roasters. Buyers usually pay directly.'],
 ['Outgoing funds','One or two wires a month to established overseas growers, typically $55,000–$95,000 combined, plus domestic freight, rent and payroll.'],
 ['Source of funds','Wholesale coffee sales. Prior account reviews identified no third-party financing arrangements.']
]
const a='Fernlock Roasters', b='Juniperwake Coffee', c='Brindle Pier Roasting', d='Solvena Growers Co-op', e='Orovale Estates', f='Mastgrove Freight', g='Alderwick payroll', h='Quayfen Properties', r='Rillstone Finance LLC'
export const tx = [
 ['07-01',h,'ACH',-5900,'Warehouse rent'],
 ['07-06',a,'ACH',37800,'AW-381'],
 ['07-09',b,'ACH',46000,'AW-383'],
 ['07-13',d,'Wire',-56700,'Crop lot SG-71'],
 ['07-16',f,'ACH',-8900,'Freight MF-710'],
 ['07-21',c,'ACH',41000,'AW-389'],
 ['07-23',e,'Wire',-21600,'Crop lot OE-22'],
 ['07-31',g,'ACH',-24300,'July wages'],
 ['08-03',h,'ACH',-5900,'Warehouse rent'],
 ['08-05',b,'ACH',48500,'AW-397'],
 ['08-07',a,'ACH',40000,'AW-398'],
 ['08-12',d,'Wire',-63800,'Crop lot SG-76'],
 ['08-14',f,'ACH',-9700,'Freight MF-820'],
 ['08-19',c,'ACH',44000,'AW-404'],
 ['08-24',e,'Wire',-19500,'Crop lot OE-27'],
 ['08-31',g,'ACH',-24400,'August wages'],
 ['09-01',h,'ACH',-5900,'Warehouse rent'],
 ['09-03',b,'ACH',42500,'AW-411'],
 ['09-08',a,'ACH',35200,'AW-413'],
 ['09-09',r,'Wire',48000,'AW-419 / Fernlock'],
 ['09-11',e,'Wire',-20800,'Crop lot OE-30'],
 ['09-14',f,'ACH',-14800,'Freight MF-904'],
 ['09-17',c,'ACH',42300,'AW-423'],
 ['09-22',r,'Wire',78000,'AW-426 / Fernlock'],
 ['09-23',d,'Wire',-71500,'Crop lot SG-82'],
 ['09-30',g,'ACH',-25700,'September wages']
].map(([date,name,rail,amount,memo],i)=>({date,name,rail,amount,memo,id:'T'+String(i+1).padStart(2,'0'),location:name===d?'Sierra Nola, Cordavia':name===e?'Orovale, Montierra':name===r?'Westmere, domestic':'Domestic'}))
export const media = [
 {id:'M1',source:'Westmere Trade Ledger', date:'Sep 28, 2026',tag:'Counterparty',name:'Rillstone Finance LLC', title:'Wholesaler challenges invoices financed by Rillstone',
 text:['A Westmere wholesaler has filed a civil complaint against Rillstone Finance LLC, alleging the lender advanced funds against duplicate produce invoices. The complaint identifies Rillstone Finance LLC as the company registered under RF-2846.','Rillstone denies the allegations and says the invoices covered separate shipments. The court has yet to rule. Neither Alderwick nor Fernlock is named in the complaint.'],
 note:'Regional trade newspaper. The report describes a complaint. The underlying invoices and court file were not available for review.'},
 {id:'M2',source:'Linden Reach Gazette',date:'Feb 12, 2026',tag:'Owner name',name:'Mira Bellwyn',title:'Former property manager sentenced in rent diversion case',
 text:['Mira Bellwyn, 58, of Linden Reach, was sentenced on Tuesday after pleading guilty to diverting tenant payments while managing apartments for Glenwick Row Rentals.','Bellwyn held the position from 2015 to 2024. The company said it had recovered part of the missing rent.'],
 note:'Local court reporting. The article gives no birth date or other identifying details beyond her name, age, town and former employer.'}
]
export const docs = [
 {id:'D1',kind:'Customer record',date:'Apr 17, 2026',title:'Annual profile review',org:'Port Briar Commercial Bank',ref:'Review file PB-4618',
 rows:[['Relationship','Alderwick Coffee Co., LLC'],['Account purpose','Wholesale green coffee sales and import costs'],['Ownership verified','Mira Bellwyn, 70%  ·  Theo Veylan, 30%'],['Primary contact','Mira Bellwyn, born May 1984'],['Key buyers','Fernlock Roasters, Brindle Pier Roasting and Juniperwake Coffee'],['Foreign suppliers','Solvena Growers Co-op (Cordavia) and Orovale Estates (Montierra)']],
 text:'The owners report annual revenue of $1.5 million. Expected monthly receipts are $100,000–$150,000. Buyers remit by ACH from their own accounts. No outside payer was disclosed at this review.',source:'Relationship file · Signed by both members'},
 {id:'D2',kind:'Sales invoice',date:'Sep 2, 2026',title:'Invoice AW-419',org:'Alderwick Coffee Co., LLC',ref:'AW-419',
 rows:[['Bill to','Fernlock Roasters'],['Ship to','Bay 4, Mallow Pier, Port Briar'],['Goods','300 bags of green coffee, 20 kg each'],['Unit price','$160.00'],['Total due','$48,000.00'],['Due date','Sep 9, 2026']],
 text:'Remit to Alderwick business checking ending 4618 and quote AW-419. Buyer order FL-288.',source:'Customer-supplied copy · Received Oct 2'},
 {id:'D3',kind:'Sales invoice',date:'Sep 15, 2026',title:'Invoice AW-426',org:'Alderwick Coffee Co., LLC',ref:'AW-426',
 rows:[['Bill to','Fernlock Roasters'],['Ship to','Bay 4, Mallow Pier, Port Briar'],['Goods','480 bags of green coffee, 20 kg each'],['Unit price','$162.50'],['Total due','$78,000.00'],['Due date','Sep 22, 2026']],
 text:'Remit to Alderwick business checking ending 4618 and quote AW-426. Buyer order FL-305.',source:'Customer-supplied copy · Received Oct 2'},
 {id:'D4',kind:'Supplier invoice',date:'Sep 10, 2026',title:'Import purchase SG-82',org:'Solvena Growers Co-op',ref:'SG-82',
 rows:[['Bill to','Alderwick Coffee Co., LLC'],['Origin','Sierra Nola, Cordavia'],['Goods','650 bags of green coffee, 20 kg each'],['Unit price','$110.00'],['Total due','$71,500.00'],['Due date','Sep 23, 2026']],
 text:'October inventory order. Ship to Alderwick Warehouse, Port Briar. Payment requested to the grower account used for SG-71 and SG-76.',source:'Customer-supplied copy · Received Oct 2'},
 {id:'D5',kind:'Correspondence',date:'Oct 2, 2026',title:'Explanation of September wires',org:'Alderwick Coffee Co., LLC',ref:'Email from Mira Bellwyn',
 rows:[['From','mira@alderwick.example'],['To','Relationship team'],['Subject','Fernlock payments']],
 text:'Fernlock was stocking up for a new wholesale contract. They told us Rillstone would pay two extra invoices under a seasonal financing line. The $35,200 was their regular order. We shipped all three orders to the same warehouse. I’ve attached the two invoices you asked for and the Solvena purchase for our October stock.',source:'Customer statement · No financing agreement attached'}
]
export const requests = [
 {id:'R1',to:'Fernlock Roasters',title:'Confirm the payer’s authority',ask:'Which invoices did Fernlock authorize Rillstone to pay? Request the signed instructions.',
 date:'Oct 16, 2026',org:'Buyer confirmation',ref:'Callback and signed instruction',rows:[['Contact route','Authorized relationship team confirmed via the treasury contact in the existing buyer file'],['Authorized payer','Rillstone Finance LLC, Westmere'],['Invoice referenced','AW-419 only'],['Authorized amount','$48,000.00']],
 text:'Fernlock’s controller confirmed the financing arrangement and sent a signed direction for AW-419. She could not locate an instruction for AW-426 and will check with the finance director. She did not dispute the second order.',source:'Confirmation obtained through the relationship team · One signed payment direction received'},
 {id:'R2',to:'Mastgrove Freight',title:'Verify delivery of both orders',ask:'Obtain carrier records for the two extra September sales and compare the quantities and destination.',
 date:'Oct 19, 2026',org:'Delivery confirmations',ref:'Carrier dispatch register',rows:[['Recipient','Fernlock Roasters, Bay 4, Mallow Pier'],['FL-288 / AW-419','300 bags delivered Sep 8, 2026'],['FL-305 / AW-426','480 bags delivered Sep 21, 2026'],['Receiving clerk','Elian Torwick, Fernlock Roasters']],
 text:'The carrier supplied signed receipts for both deliveries to the same warehouse. The carrier’s records do not identify the party responsible for payment.',source:'Carrier receipts obtained through the authorized relationship team'},
 {id:'R3',to:'Registry research desk',title:'Check Rillstone’s identity',ask:'Match the wire originator against the business registry and the details in the press report.',
 date:'Oct 20, 2026',org:'Business registry extract',ref:'Registry record RF-2846',rows:[['Registered name','Rillstone Finance LLC'],['Principal office','8 Hallow Quay, Westmere'],['Business activity','Purchase order and invoice financing'],['Status','Active since 2018']],
 text:'The originator name and full address on both underlying wire messages match this registry entry. The entity number is RF-2846. No court disposition was found in the case search as of October 20.',source:'Registry desk · Wire messages and registry cross-check'},
 {id:'R4',to:'Alderwick Coffee Co.',title:'Clarify future account activity',ask:'Request the seasonal sales forecast and any agreement covering further third-party payments.',
 date:'Oct 21, 2026',org:'Customer follow-up',ref:'Response from Theo Veylan',rows:[['Projected monthly receipts','$180,000–$220,000 through December'],['Forecast basis','Additional Fernlock orders'],['Third-party payments','One more advance possible in November']],
 text:'Theo expects to return to normal volumes in January. He provided a sales forecast but no signed financing agreement. He says the line belongs to Fernlock and that payment instructions came by phone.',source:'Customer statement via relationship team · Forecast has not been independently verified'}
]
export const ratings = [
 ['Low','Lower the rating based on the evidence.'],
 ['Moderate','Keep the current rating and set follow-up actions.'],
 ['High','Raise the rating and propose enhanced oversight.'],
 ['Defer','Keep the existing rating provisionally while you seek more evidence.']
]
export const comparison = [
 'A lower rating needs a strong explanation for why the unverified $78,000 and any repeat advances pose less risk than the activity at the April review. What independent record would support that change? Separately, evaluate whether escalation is warranted.',
 'Keeping Moderate can be defensible if you give substantial weight to the deliveries and known buyer. Set a short deadline to verify AW-426 and explain what would prompt a higher rating. Assess whether the activity warrants escalation regardless of rating.',
 'Your recommendation aligns with the sample investigator’s recommendation. Check whether your reasoning would still hold if the civil complaint disappeared. Which gap matters most and when would you reconsider? Explain any escalation separately.',
 'Deferring can be defensible if you specify who will confirm the second payment, a deadline and how you would handle another advance in the meantime. Consider whether the activity warrants escalation before the missing evidence arrives.'
]
