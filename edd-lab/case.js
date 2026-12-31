// Case 001 — fictional records only. Amounts are signed USD, never inferred from display strings.
export const key = 'aml-sarah.alderwick.v3'
export const disclaimer = "This is an independent educational exercise. The people, organizations, and transactions in the case are fictional. Follow your institution's procedures for live cases."
export const sections = [
 ['Profile','building','Profile'],['Transactions','transfer','Activity'],['Public records','news','Research'],['Documents','files','Documents']
]
export const trigger = 'September receipts were higher than expected. Review the change in activity, document any risk-factor updates and determine whether the findings warrant referral for SAR consideration.'
export const profile = [
 ['Legal name','Alderwick Coffee Co., LLC'],['Customer since','April 17, 2019'],
 ['Business type','Limited liability company'],['Business classification','For-profit wholesale importer'],['Current risk rating','Moderate'],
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
].map(([date,name,rail,amount,memo],i)=>({date,name,rail,amount,memo,id:'T'+String(i+1).padStart(2,'0'),achName:rail==='ACH'?({[a]:'FERNLOCK ROASTERS',[b]:'JUNIPERWAKE COFFEE',[c]:'BRINDLE PIER',[f]:'MASTGROVE FREIGHT',[g]:'ALDERWICK PAYROLL',[h]:'QUAYFEN PROPERTIES'}[name]||'Name Not Present'):'',external:rail==='ACH'?({[a]:'•• 7834',[b]:'•• 2049',[c]:'Not available in ACH record',[f]:'•• 6271',[g]:'Not available in ACH record',[h]:'•• 1196'}[name]||'Not available in ACH record'):'',originator:name===r?'8 Hallow Quay, Westmere':'',location:name===d?'Sierra Nola, Cordavia':name===e?'Orovale, Montierra':name===r?'Westmere, domestic':'Domestic'}))
export const media = [
 {id:'M1',source:'Westmere Trade Ledger', date:'Sep 28, 2026',tag:'Counterparty',name:'Rillstone Finance LLC', title:'Wholesaler challenges invoices financed by Rillstone',
 text:['A Westmere wholesaler has filed a civil complaint against Rillstone Finance LLC, alleging the lender advanced funds against duplicate produce invoices. The complaint identifies Rillstone Finance LLC as the company registered under RF-2846.','Rillstone denies the allegations and says the invoices covered separate shipments. The court has yet to rule. Neither Alderwick nor Fernlock is named in the complaint.'],
 note:'Regional trade newspaper. The report describes a complaint. The underlying invoices and court file were not available for review.'},
 {id:'M2',source:'Linden Reach Gazette',date:'Feb 12, 2026',tag:'Owner name',name:'Mira Bellwyn',title:'Former property manager sentenced in rent diversion case',
 text:['Mira Bellwyn, 58, of Linden Reach, was sentenced on Tuesday after pleading guilty to diverting tenant payments while managing apartments for Glenwick Row Rentals.','Bellwyn held the position from 2015 to 2024. The company said it had recovered part of the missing rent.'],
 note:'Local court reporting. The article gives no birth date or other identifying details beyond her name, age, town and former employer.'}
]
// New fictional account-opening and research exhibits for v2; original transaction amounts and dates unchanged.
export const publicRecords = [...media.map(m=>({...m,url:'https://'+(m.id==='M1'?'westmeretradeledger':'lindenreachgazette')+'.example/archive/'+m.id.toLowerCase(),access:'Oct 15, 2026'})),
 {id:'P1',tag:'Business registry',name:'Alderwick Coffee Co LLC Mira Bellwyn Theo Veylan',source:'Port Briar business registry',date:'Apr 17, 2019',title:'Alderwick Coffee Co., LLC',text:['Active domestic limited liability company formed April 17, 2019; registered office Port Briar, Oregon. Listed managing member: Mira Bellwyn.'],note:'Registry entry supports business identity, not individual transactions.',url:'https://portbriarregistry.example/records/alderwick',access:'Oct 15, 2026'},
 {id:'P2',tag:'Business website',name:'Alderwick Coffee Co Mira Bellwyn Theo Veylan',source:'Alderwick Coffee Co.',date:'Aug 2026',title:'Wholesale green coffee',text:['We source green coffee from growers in Cordavia and Montierra and supply domestic roasters from our warehouse in Port Briar. Mira manages sourcing; Theo manages sales.'],note:'Company-published description, not independent verification of individual shipments.',url:'https://alderwick.example/about',access:'Oct 15, 2026'},
 ...[
 ['P3','Fernlock Roasters','Wholesale and commercial coffee roasting in Port Briar; warehouse at Bay 4, Mallow Pier.'],
 ['P4','Juniperwake Coffee','Domestic coffee roaster and distributor.'],
 ['P5','Brindle Pier Roasting','Domestic commercial coffee roasting.'],
 ['P6','Solvena Growers Co-op','Green coffee growers cooperative based in Sierra Nola, Cordavia.'],
 ['P7','Orovale Estates','Coffee farm and green coffee exporter based in Orovale, Montierra.'],
 ['P8','Mastgrove Freight','Domestic freight and warehousing services.'],
 ['P9','Quayfen Properties','Commercial property leasing.']
 ].map(([id,name,body])=>({id,tag:'Business directory',name,source:'Trade and commercial directory',date:'Sep 2026',title:name,text:[body],note:'Business listing; does not establish the purpose of a particular payment.',url:'https://trade-directory.example/records/'+id.toLowerCase(),access:'Oct 15, 2026'}))
]
export const docs = [
 {id:'D0',kind:'Account-opening record',date:'Apr 17, 2019',title:'Business account-opening questionnaire',org:'Port Briar Commercial Bank',ref:'Account ending 4618',rows:[['Entity','Alderwick Coffee Co., LLC'],['Business','For-profit wholesale green coffee importer'],['Nonprofit','No'],['Purpose','Collect domestic wholesale sales; pay suppliers and operating expenses'],['International activity','Expected outgoing supplier wires to Cordavia and Montierra; no expected foreign receipts'],['Owners / signers','Mira Bellwyn (purchasing), Theo Veylan (sales)'],['PEP / related PEP disclosure','Both signers answered No at opening; self-reported'],['Third-party payments','Not anticipated']],text:'Opening questionnaire reflects information supplied at account opening; the April 2026 annual profile review contains the more recent expected amounts and activity.',source:'Account-opening file · Customer-supplied answers'},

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
 text:'Fernlock was stocking up for a new wholesale contract. They told us Rillstone would pay two extra invoices under a seasonal financing line. The $35,200 was their regular order. We shipped all three orders to the same warehouse. The two sales invoices and the Solvena purchase for our October stock are already in the customer records.',source:'Customer statement · Existing records provided Oct 2'}
]
export const requests = [
 {id:'R1',to:'Alderwick’s banker',title:'Clarify the third-party payments',ask:'Ask the banker why Rillstone paid the invoices instead of Fernlock and what is known about the arrangement.',
 date:'Oct 16, 2026',org:'Banker clarification',ref:'Internal banker response and existing file note',rows:[['Source','Banker relaying customer explanation; existing customer file'],['Payer named in file','Rillstone Finance LLC, Westmere'],['Written direction on file','AW-419 only'],['Amount referenced','$48,000.00']],
 text:'The banker reports that Alderwick described a seasonal financing arrangement belonging to Fernlock. An October 2 customer-supplied payment direction already in the file names Rillstone for AW-419. Alderwick says the AW-426 instruction was verbal. The banker has no independent confirmation from Fernlock.',source:'Banker’s account of customer explanation · Existing customer-supplied direction, not independently authenticated'},
 {id:'R2',to:'Internal customer file',title:'Review existing delivery records',ask:'Look for delivery records for the two additional September sales in the existing customer file. Compare the quantities and delivery location.',
 date:'Oct 19, 2026',org:'Delivery records on file',ref:'Customer-supplied dispatch receipts received Oct 2',rows:[['Recipient','Fernlock Roasters, Bay 4, Mallow Pier'],['FL-288 / AW-419','300 bags delivered Sep 8, 2026'],['FL-305 / AW-426','480 bags delivered Sep 21, 2026'],['Receiving clerk','Elian Torwick, Fernlock Roasters']],
 text:'Two signed delivery receipts already on file show both deliveries to the same warehouse. They do not identify the party responsible for payment. The analyst has no direct confirmation from the carrier.',source:'Internal file search · Customer-supplied receipts attributed to carrier; not independently authenticated'},
 {id:'R3',to:'Registry research desk',title:'Check Rillstone’s identity',ask:'Match the wire originator against the business registry and the details in the press report.',
 date:'Oct 20, 2026',org:'Business registry extract',ref:'Registry record RF-2846',rows:[['Registered name','Rillstone Finance LLC'],['Principal office','8 Hallow Quay, Westmere'],['Business activity','Purchase order and invoice financing'],['Status','Active'],['Formed','2018']],
 text:'The originator name and full address on both underlying wire messages match this registry entry. The entity number is RF-2846. No court disposition was found in the case search as of October 20.',source:'Registry desk · Wire messages and registry cross-check'},
 {id:'R4',to:'Alderwick’s banker',title:'Clarify future account activity',ask:'Ask the banker what the customer expects for future receipts and further third-party payments.',
 date:'Oct 21, 2026',org:'Banker follow-up',ref:'Banker relays Theo Veylan’s explanation',rows:[['Projected monthly receipts','$180,000–$220,000 through December'],['Forecast basis','Additional Fernlock orders'],['Third-party payments','One more advance possible in November']],
 text:'The banker relays Theo’s expectation of a return to normal volumes in January. Theo says Fernlock arranged the financing and instructions came by phone. The banker has no independent support for the forecast or the possible November advance.',source:'Banker relaying customer explanation · Forecast not independently verified'}
]
export const ratings = [
 ['Do not refer at this time','The available evidence does not support suspicion warranting referral. Document your reasoning and remaining gaps.'],
 ['Refer for SAR consideration','Describe the specific facts and pattern that warrant further suspicious activity review. Authorized staff decide whether to file.']
]
export const comparison = [
 'Which records support a legitimate explanation? Address the unresolved authorization and relevant allegation rather than treating a missing document as proof of wrongdoing.',
 'Which facts, taken together, support suspicion beyond unusual activity alone? Explain why the mitigating records are insufficient and leave any filing decision to authorized staff.'
]
export const findingKinds = [
 ['red','Red flags','Red flag','flag'],
 ['mitigant','Mitigating factors','Mitigating factor','done'],
 ['gap','Open questions','Open question','info']
]

