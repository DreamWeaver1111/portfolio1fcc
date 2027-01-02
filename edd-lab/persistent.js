// Keep translated DOM nodes. Compare against a separate, untranslated snapshot;
// do not compare translated text against English or rebuild a whole dialog.
const elementKey=n=>n.nodeType!==1?'#text':[
 n.tagName,n.getAttribute('name')||'',n.getAttribute('data-do')||'',
 n.getAttribute('data-id')||'',n.getAttribute('data-view-key')||'',
 n.getAttribute('class')||''
].join('|')
const bind=(source,live,map)=>{
 map.set(source,live)
 ;[...source.childNodes].forEach((n,j)=>bind(n,live.childNodes[j],map))
}
function anchor(node,parent){
 if(!node||!parent.contains(node))return null
 while(node.parentNode!==parent&&node.parentNode)node=node.parentNode
 return node.parentNode===parent?node:null
}
function patch(old,next,live,map,out){
 out.set(next,live)
 if(next.nodeType!==1){
  if(old.nodeValue!==next.nodeValue&&live)live.nodeValue=next.nodeValue
  return
 }
 if(old.isEqualNode(next)){
  // Map corresponding source nodes, but never read translated child text.
  const copy=(a,b)=>{out.set(b,map.get(a));[...a.childNodes].forEach((c,j)=>copy(c,b.childNodes[j]))}
  copy(old,next);return
 }
 for(const a of [...old.attributes])if(!next.hasAttribute(a.name))live.removeAttribute(a.name)
 for(const a of [...next.attributes])if(old.getAttribute(a.name)!==a.value)live.setAttribute(a.name,a.value)
 if(next.matches('[data-review-en],.seen-count,.count,.saveStatus')){
  // Dynamic labels/counts may have had their text nodes replaced externally.
  live.replaceChildren(...Array.from(next.childNodes,n=>n.cloneNode(true)));bind(next,live,out);return
 }
 if(next.matches('textarea')){
  live.value=next.value;live.defaultValue=next.value;return
 }
 const prev=[...old.childNodes], incoming=[...next.childNodes], used=new Set()
 // First match identical children and stable elements, so inserted rows never
 // replace an existing translated heading or other instructional content.
 const matches=incoming.map(n=>{
  const k=prev.findIndex((p,i)=>!used.has(i)&&p.isEqualNode(n))
  if(k>=0)used.add(k);return k
 })
 incoming.forEach((n,j)=>{
  if(matches[j]>=0)return
  let k=prev.findIndex((p,i)=>!used.has(i)&&elementKey(p)===elementKey(n))
  if(k<0&&prev[j]?.nodeType===n.nodeType&&prev[j]?.nodeName===n.nodeName&&!used.has(j))k=j
  if(k>=0)used.add(k);matches[j]=k
 })
 // Remove obsolete structural children before placing new ones.
 prev.forEach((p,j)=>{if(!used.has(j)){const n=anchor(map.get(p),live);if(n)n.remove()}})
 let cursor=null
 incoming.forEach((n,j)=>{
  const k=matches[j], original=k>=0?prev[k]:null, mapped=original?map.get(original):null
  let child=anchor(mapped,live)
  if(child){
   patch(original,n,mapped,map,out)
   // For unchanged ordering, do not touch translation-engine wrappers.
   if(cursor&&cursor.nextSibling!==child)live.insertBefore(child,cursor.nextSibling)
   cursor=child
  }else if(original&&original.isEqualNode(n)&&n.nodeType===3){
   // Chrome may have replaced this text node with a translated wrapper.
   // The original source is unchanged: keep its displayed translation.
   const candidate=cursor?cursor.nextSibling:live.firstChild
   if(candidate){out.set(n,candidate.nodeType===3?candidate:candidate.firstChild);cursor=candidate}
  }else{
   child=n.cloneNode(true);bind(n,child,out)
   live.insertBefore(child,cursor?cursor.nextSibling:live.firstChild);cursor=child
  }
 })
 if(next.matches('select'))live.value=next.value
 if(next.matches('input')){live.checked=next.checked;live.value=next.value}
}
export function stableView(cache,key,source){
 let record=cache.get(key)
 if(!record){
  const live=source.cloneNode(true),map=new WeakMap();bind(source,live,map)
  record={source,live,map};cache.set(key,record);return live
 }
 const out=new WeakMap();patch(record.source,source,record.live,record.map,out)
 record.source=source;record.map=out
 return record.live
}
