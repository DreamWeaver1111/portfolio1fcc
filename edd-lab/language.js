// Targeted reviewed equivalents for browser-assisted Spanish, not full localization.
// English evidence and learner data remain the canonical source.
import {tx, docs, requests, publicRecords} from './case.js?v=15'
import {reviewedSpanish} from './reviewed-es.js?v=18'
export const phrases=new Map(Object.entries({
 'Analyst workspace':'Espacio de trabajo del analista','Sections opened':'Secciones abiertas','of':'de',
 'Red flags':'Señales de alerta','Red flag':'Señal de alerta','Mitigating factors':'Factores atenuantes','Mitigating factor':'Factor atenuante','Open questions':'Preguntas pendientes','Open question':'Pregunta pendiente',
 'Info requests':'Solicitudes de información','View':'Ver','Add':'Agregar','New':'Nueva','Case notes':'Notas del caso',
 'This case has been submitted. Notes and findings are read-only.':'Este caso ya se envió. Las notas y los hallazgos son de solo lectura.',
 'Complete EDD review':'Completar revisión de EDD','View analysis and EDD narrative':'Ver análisis y narrativa de EDD','Saved on this device':'Guardado en este dispositivo','Session only · storage unavailable':'Solo esta sesión · almacenamiento no disponible',
 'Workspace':'Espacio de trabajo','Analysis':'Análisis','Complete EDD':'Completar EDD','Submitted':'Enviado','In progress':'En curso','Not started':'No se ha iniciado',
 'Finding category':'Categoría del hallazgo','Evidence source':'Fuente de evidencia','Record investigative finding':'Registrar hallazgo de investigación','Edit investigative finding':'Editar hallazgo de investigación','Save investigative finding':'Guardar hallazgo de investigación',
 'Record finding':'Registrar hallazgo','Record another finding':'Registrar otro hallazgo','Observation and significance':'Observación y significado','Incoming ACH':'ACH entrante','Outgoing ACH':'ACH saliente','Wire':'Transferencia bancaria','Wires':'Transferencias bancarias','Incoming Wire':'Transferencia bancaria entrante','Outgoing Wire':'Transferencia bancaria saliente','Posted':'Fecha de contabilización','Business checking •• 4618':'Cuenta corriente empresarial •• 4618',
 'wire review':'revisión de transferencias bancarias','short wire review':'revisión breve de transferencias bancarias',
 'Port Briar, OR':'Port Briar, OR',
 'September receipts were higher than expected, in part because of two incoming wires totaling':'Los ingresos de septiembre fueron superiores a lo esperado, en parte debido a dos transferencias bancarias entrantes por un total de',
 '. Does the activity still make sense for this coffee importer?':'. ¿Esta actividad sigue siendo coherente con el perfil de este importador de café?',
 'This free case is designed for new anti-money laundering (AML) analysts. Start with the customer profile, then review the transactions, documents and adverse media. Make note of any red flags, request information where needed and record any risk-factor updates, write a concise EDD narrative and explain whether the available evidence warrants referral for consideration of a suspicious activity report (SAR).':'Este caso gratuito está diseñado para analistas que se inician en la prevención del lavado de dinero (AML). Comience con el perfil del cliente y revise las transacciones, los documentos y las noticias adversas. Anote las señales de alerta, solicite información cuando sea necesario y documente los cambios en los factores de riesgo. Redacte una narrativa concisa de debida diligencia reforzada (EDD) y explique si la evidencia disponible justifica una remisión para considerar un informe de actividad sospechosa (SAR).',
 'AI generated this fictional case and its sample analysis. They may contain errors. Weigh the evidence yourself and check current guidance. This exercise provides no legal, regulatory or professional advice. Sarah Slate reviewed this exercise and approved it for publication.':'La IA generó este caso ficticio y su análisis de ejemplo. Pueden contener errores. Evalúe la evidencia por su cuenta y consulte las orientaciones vigentes. Este ejercicio no constituye asesoramiento legal, normativo ni profesional. Sarah Slate revisó este ejercicio y aprobó su publicación.',
 'AML with Sarah is independent. The views expressed are Sarah Slate’s own. They do not represent any current or former employer. References to public sources or named organizations do not imply endorsement.':'AML with Sarah es independiente. Las opiniones expresadas son propias de Sarah Slate y no representan a ningún empleador actual ni anterior. Las referencias a fuentes públicas u organizaciones mencionadas no implican respaldo.',
 'A Westmere wholesaler has filed a civil complaint against Rillstone Finance LLC, alleging the lender advanced funds against duplicate produce invoices. The complaint identifies Rillstone Finance LLC as the company registered under RF-2846.':'Un mayorista de Westmere presentó una demanda civil contra Rillstone Finance LLC, alegando que la entidad financiera adelantó fondos respaldados por facturas duplicadas de productos agrícolas. La demanda identifica a Rillstone Finance LLC como la empresa registrada con el número RF-2846.',
 'Rillstone denies the allegations and says the invoices covered separate shipments. The court has yet to rule. Neither Alderwick nor Fernlock is named in the complaint.':'Rillstone niega las alegaciones y afirma que las facturas correspondían a envíos distintos. El tribunal aún no ha emitido una resolución. Ni Alderwick ni Fernlock figuran en la demanda.',
 'Regional trade newspaper. The report describes a complaint. The underlying invoices and court file were not available for review.':'Periódico comercial regional. El informe describe una demanda civil. Las facturas y el expediente judicial subyacentes no estaban disponibles para su revisión.',
 'Does the activity warrant referral for consideration of a suspicious activity report (SAR)?':'¿La actividad justifica una remisión para considerar un informe de actividad sospechosa (SAR)?',
 'Refer for consideration of a suspicious activity report (SAR)':'Remitir para considerar un informe de actividad sospechosa (SAR)',
 'Do not refer at this time':'No remitir en este momento',
 'Terminology in English and Spanish (AML)':'Terminología en inglés y español (AML)',
 'Customer profile':'Perfil del cliente','Transaction history':'Historial de transacciones','Public records':'Registros públicos','Supporting documents':'Documentos de apoyo',
 'Business account-opening questionnaire':'Cuestionario de apertura de cuenta empresarial','Annual profile review':'Revisión anual del perfil','Invoice AW-419':'Factura AW-419','Invoice AW-426':'Factura AW-426','Import purchase SG-82':'Compra de importación SG-82','Explanation of September wires':'Explicación de las transferencias bancarias de septiembre',
 'Clarify the third-party payments':'Aclarar los pagos de terceros','Review existing delivery records':'Revisar los registros de entrega existentes','Check Rillstone’s identity':'Comprobar la identidad de Rillstone','Clarify future account activity':'Aclarar la actividad futura de la cuenta',
 'Wholesale green coffee':'Café verde al por mayor','Wholesaler challenges invoices financed by Rillstone':'El mayorista impugna las facturas financiadas por Rillstone','Former property manager sentenced in rent diversion case':'Exadministradora de propiedades condenada por desvío de pagos de alquiler',
 'More AML practice exercises':'Más ejercicios prácticos de AML','More AML case exercises':'Más ejercicios de casos de AML','Review opened Oct 15, 2026':'Revisión iniciada el 15 de octubre de 2026'
}))
for(const [en,es] of Object.entries(reviewedSpanish))phrases.set(en,es)
const months={Jul:'julio',Aug:'agosto',Sep:'septiembre'}
const spanishDate=(v)=>v.replace(/\b(Jul|Aug|Sep) (\d{1,2})\b/g,(_,m,d)=>d+' de '+months[m])
export function equivalent(value){
 if(phrases.has(value))return phrases.get(value)
 if(/^Crop lot\b/.test(value))return value.replace('Crop lot','Lote de cosecha')
 if(/^\d+ responses? received$/.test(value)){const n=parseInt(value);return n+' '+(n===1?'respuesta recibida':'respuestas recibidas')}
 if(/^View all \d+$/.test(value))return value.replace('View all ','Ver todos: ')
 if(/^(Jul|Aug|Sep) \d{1,2}(?:, 2026)?$/.test(value))return spanishDate(value)
 return null
}
export function sourceSpanish(code,english){
 if(!/^[TRDMP]\d+$/.test(code))return equivalent(english)||english
 const t=tx.find(x=>x.id===code)
 if(t)return spanishDate(english)
 const item=[...docs,...requests,...publicRecords].find(x=>x.id===code)
 return item?code+' · '+(equivalent(item.title)||item.title):english
}
function mark(el,en,es){el.dataset.reviewEn=en;el.dataset.reviewEs=es;el.setAttribute('translate','no');el.classList.add('notranslate')}
export function markReviewed(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[]
 while(walker.nextNode()){
  const node=walker.currentNode,p=node.parentElement
  if(p&&!p.closest('[translate=no],.notranslate,script,style,textarea,option,svg,[data-review-en],.user-text')&&node.nodeValue.trim())nodes.push(node)
 }
 for(const node of nodes){
  const en=node.nodeValue,trim=en.trim(),es=equivalent(trim)
  if(es!==null){const i=document.createElement('i');i.className='reviewed-language';mark(i,en,en.replace(trim,es));i.textContent=en;node.replaceWith(i)}
 }
 for(const opt of root.querySelectorAll('option')){
  if(opt.hasAttribute('data-review-en'))continue
  const en=opt.textContent,es=sourceSpanish(opt.value,en)
  if(es!==en||/^[TRDMP]\d+$/.test(opt.value)){mark(opt,en,es)}
 }
}
export function spanishActive(doc=document){
 const lang=doc.documentElement.lang.toLowerCase()
 if(lang==='es'||lang.startsWith('es-'))return true
 // Chrome may preserve the source lang attribute. Observe untranslated stable
 // landmarks, never the learner's authored text or protected bilingual glossary.
 const labels=[...doc.querySelectorAll('#welcome .entry h3,#tab0 .long,#tab1 .long,#tab3 .long,#tab0 .short,#tab1 .short,#tab3 .short')].map(e=>e.textContent.trim().toLowerCase())
 return labels.some(t=>/^(antes de empezar|antes de comenzar|perfil(?: del cliente)?|actividad|transacciones|documentos)$/.test(t))
}
export function applyReviewed(root,es=spanishActive()){
 for(const el of root.querySelectorAll('[data-review-en]')){
  const value=es?el.dataset.reviewEs:el.dataset.reviewEn
  if(el.textContent!==value)el.textContent=value
  if(el.lang!==(es?'es':'en'))el.lang=es?'es':'en'
 }
}
export function setReviewedText(root,en){
 if(root.querySelector('[data-review-en]')?.dataset.reviewEn===en)return
 root.textContent=en;markReviewed(root);applyReviewed(root)
}
export function watchReviewed(){
 let last=spanishActive(),scheduled=false
 const observer=new MutationObserver(()=>{if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;const now=spanishActive();if(now!==last){last=now;applyReviewed(document,now)}})})
 observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['lang','class']})
 applyReviewed(document,last)
}
