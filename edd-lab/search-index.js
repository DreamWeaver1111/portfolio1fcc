// Local, bilingual search index for the fictional Case 001 archive.
// These search aliases are derived only from existing records. They do not alter,
// translate, or add evidence to the records or their original legal names.
export const normalizeSearch = value => String(value ?? '').normalize('NFKD')
 .replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
export const searchTokens = value => normalizeSearch(value).split(/\s+/).filter(Boolean)
export const matchesTokens = (query, corpus) => {
 const terms=searchTokens(query), text=normalizeSearch(corpus)
 return terms.length>0 && terms.every(term=>text.includes(term))
}
const spanishRecords = {
 M1: 'Un mayorista de Westmere impugna facturas financiadas por Rillstone Finance LLC. Presentó una demanda civil contra la entidad financiera por presuntos anticipos de fondos respaldados por facturas duplicadas de productos agrícolas. Registro RF-2846. Rillstone niega las alegaciones; afirma que las facturas correspondían a envíos separados. El tribunal aún no ha emitido una resolución. Ni Alderwick ni Fernlock figuran en la demanda. Periódico comercial regional; las facturas y el expediente judicial subyacentes no estaban disponibles. civil lawsuit',
 M2: 'Exadministradora de propiedades condenada por desvío de alquileres. Mira Bellwyn, de 58 años, de Linden Reach, se declaró culpable de desviar pagos de inquilinos al administrar apartamentos para Glenwick Row Rentals. Ocupó el cargo entre 2015 y 2024; la empresa recuperó parte del alquiler faltante. Reportaje judicial local sin fecha de nacimiento ni otros identificadores aparte de nombre, edad, localidad y antiguo empleador.',
 P1: 'Registro mercantil registro de empresas. Sociedad de responsabilidad limitada nacional activa, constituida el 17 de abril de 2019. Domicilio registrado Port Briar, Oregón. Socia administradora registrada Mira Bellwyn. Verifica identidad empresarial, no transacciones individuales. café',
 P2: 'Sitio web de la empresa. Café verde al por mayor. Compra café verde de productores de Cordavia y Montierra y abastece a tostadores nacionales desde el almacén de Port Briar. Mira gestiona el abastecimiento y Theo las ventas. Descripción publicada por la empresa, no verificación independiente de envíos individuales.',
 P3: 'Directorio comercial. Tostado de café al por mayor y comercial en Port Briar; almacén en Bay 4, Mallow Pier. Tostadores.',
 P4: 'Directorio comercial. Tostador y distribuidor nacional de café. Distribución.',
 P5: 'Directorio comercial. Tostado comercial nacional de café.',
 P6: 'Directorio comercial. Cooperativa de productores de café verde en Sierra Nola, Cordavia.',
 P7: 'Directorio comercial. Finca cafetera y exportador de café verde en Orovale, Montierra.',
 P8: 'Directorio comercial. Servicios nacionales de transporte de carga, flete y almacenamiento.',
 P9: 'Directorio comercial. Arrendamiento alquiler de inmuebles propiedades comerciales.'
}
export const publicSearchCorpus = record => [
 record.id,record.name,record.title,record.source,...record.text,spanishRecords[record.id] || ''
].join(' ')
const months={'07':'julio','08':'agosto','09':'septiembre'}
export function transactionSearchCorpus(t) {
 const words = [t.id,t.name,t.memo,t.achName,t.external,t.rail,Math.abs(t.amount),
   '$'+Math.abs(t.amount).toLocaleString('en-US'),months[t.date.slice(0,2)],
   t.rail==='Wire'?'transferencia bancaria transferencias wire wires':'ACH',
   t.amount>0?'entrante ingreso abono crédito incoming':'saliente egreso débito outgoing']
 if(/\bcoffee\b/i.test([t.name,t.memo,t.achName].join(' ')))words.push('café cafe')
 if(/Warehouse rent/i.test(t.memo))words.push('alquiler renta almacén arrendamiento')
 if(/Freight/i.test(t.memo))words.push('flete transporte carga')
 if(/Crop lot/i.test(t.memo))words.push('lote cosecha')
 if(/wages|payroll/i.test(t.memo+' '+t.name))words.push('nómina salarios sueldo')
 return words.join(' ')
}
