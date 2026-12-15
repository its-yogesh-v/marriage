// Used by both builders. Guest lists are processed entirely on this device.
function mountInvites({root,config,clean,hindiName,showHindiSuggestion,waNumber,params,defaultURL}){
 const el=id=>root.querySelector('#'+id);
 const choice=name=>root.querySelector('input[name="'+name+'"]:checked')?.value;
 const defaults={
  groom:{haldi:config.haldi.date,mehndi:config.mehndi.date},
  bride:{haldi:config.haldi.brideDate??'',mehndi:config.mehndi.brideDate??''}
 };
 const dates=JSON.parse(JSON.stringify(defaults));
 let side=['b','bride'].includes(params.get('side'))?'bride':'groom';
 const fields=['haldi','mehndi'];
 const status=el('hint'),out=el('shareLink'),bulk=el('bulk'),rows=el('rows'),list=el('guestList');
 let batch=[],revision=0;
 root.querySelector('[name=side][value='+side+']').checked=true;
 for(const event of fields){
  const input=el(event+'Date');
  if(params.has(event)){
   input.value=params.get(event);
   if(input.value)dates[side][event]=input.value;
  }
  input.max=config.wedding.date;
  input.value=dates[side][event];
 }
 function selection(){
  const lang=choice('lang'),hi=lang==='hi',phone=el('linkPhone').value.trim(),recipient=waNumber(phone);
  const raw=el('baseUrl')?.value.trim()||defaultURL;
  let url;
  try{
   url=new URL(raw);
   if((url.protocol!=='https:'&&url.origin!==location.origin)||url.username||url.password)url=null;
  }catch{}
  const d=dates[side];
  if(!url)throw Error('Enter the full published invitation URL.');
  if(phone&&!recipient)throw Error('Check the RSVP number or leave it blank.');
  if(fields.some(k=>!d[k]||!el(k+'Date').validity.valid))throw Error('Choose both dates on or before the wedding.');
  if(d.haldi>d.mehndi)throw Error('Choose Haldi on or before Mehndi. Both can be on the same day.');
  const names=(side==='bride'?[config.bride,config.groom]:[config.groom,config.bride]).map(n=>n[lang]||n.en);
  const theme=choice('theme')||String(config.theme);
  url.search='';url.hash='';
  return {lang,hi,recipient,url,names,theme,side,dates:{...d}};
 }
 function invite(en,override,s){
  const q=new URLSearchParams(),auto=hindiName(en),hi=override||auto;
  if(en)q.set('g',en);
  if(override&&override!==auto)q.set('h',override);
  if(s.lang!==config.language||!q.size)q.set('l',s.lang);
  if(s.theme!==String(config.theme))q.set('t',s.theme);
  if(s.side==='bride')q.set('s','b');
  if(s.dates.haldi!==defaults[s.side].haldi)q.set('a',s.dates.haldi);
  if(s.dates.mehndi!==defaults[s.side].mehndi)q.set('m',s.dates.mehndi);
  if(s.recipient)q.set('w',s.recipient);
  const url=new URL(s.url);url.hash=q.toString();
  const name=s.hi?hi||en:en||hi;
  const when=new Intl.DateTimeFormat(s.hi?'hi-IN-u-nu-deva':'en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(config.wedding.date));
  const [a,b]=s.names,city=config.wedding.city[s.lang];
  const greeting=s.hi?(name?'प्रिय '+name+',':'सादर नमस्कार,'):(name?'Dear '+name+',':'Dear friends and family,');
  const message=s.hi
   ?'आपको सपरिवार '+a+' और '+b+' के शुभ विवाह पर सादर आमंत्रित करते हैं। '+when+' को '+city+' में आपका इंतज़ार रहेगा।'
   :'We warmly invite you and your family to celebrate the wedding of '+a+' and '+b+' on '+when+' in '+city+'. We hope you’ll join us!';
  return {en,hi,url:url.href,message:greeting+'\n\n'+message+'\n\n'+url.href};
 }
 function share(item){
  window.open('https://wa.me/?text='+encodeURIComponent(item.message),'_blank','noopener,noreferrer');
 }
 async function copy(item,feedback){
  try{await navigator.clipboard.writeText(item.url);feedback.textContent='Link copied.'}
  catch{
   const field=feedback===status?out:el('bulkFallback');
   field.value=item.url;field.hidden=false;field.focus();field.select();
   feedback.textContent='Select Copy to copy the highlighted link.';
  }
 }
 function update(){
  const en=clean(el('englishName').value),hi=clean(el('hindiName').value);
  showHindiSuggestion(en,el('hindiName'),el('spelling'));
  const lang=choice('lang'),names=side==='bride'?[config.bride,config.groom]:[config.groom,config.bride];
  el('sideNames').textContent=names.map(n=>n[lang]).join(lang==='hi'?' संग ':' weds ');
  let item;
  try{
   const s=selection();
   item=invite(en,hi,s);
   out.value=item.url;
   status.textContent=s.recipient?'Anyone with this link can see the guest name and RSVP number.':'Anyone with this link can see the guest name.';
  }catch(e){out.value='';status.textContent=e.message}
  for(const id of ['copyLink','openLink','shareWhatsApp','generate'])el(id).disabled=!item;
  return item;
 }
 function invalidate(){
  batch=[];rows.replaceChildren();el('bulkActions').hidden=true;el('bulkStatus').textContent='';el('bulkFallback').hidden=true;
 }
 root.addEventListener('input',e=>{
  if(e.target===el('sheet'))return;
  if(e.target.name==='side'){
   side=choice('side');
   for(const k of fields)el(k+'Date').value=dates[side][k];
  }
  for(const k of fields)dates[side][k]=el(k+'Date').value;
  if(e.target===list)revision++;
  if(!['englishName','hindiName'].includes(e.target.id))invalidate();
  update();
 });
 root.addEventListener('submit',e=>e.preventDefault());
 el('copyLink').onclick=()=>{const item=update();if(item)copy(item,status)};
 el('openLink').onclick=()=>{const item=update();if(item)window.open(item.url,'_blank','noopener,noreferrer')};
 el('shareWhatsApp').onclick=()=>{const item=update();if(item)share(item)};
 // Accept a plain list, a quoted CSV, or two columns pasted from a spreadsheet.
 function parse(text){
  const sep=text.includes('\t')?'\t':',';
  const data=[];let row=[],value='',quoted=false;
  for(let i=0;i<=text.length;i++){
   const c=text[i]??'\n';
   if(c==='"'&&quoted&&text[i+1]==='"'){value+='"';i++}
   else if(c==='"'&&(quoted||!value))quoted=!quoted;
   else if(!quoted&&(c===sep||c==='\n')){
    row.push(value.trim());value='';
    if(c==='\n'){if(row.some(Boolean))data.push(row);row=[]}
   }else if(c!=='\r')value+=c;
  }
  if(quoted)throw Error('Check the quotation marks in your list.');
  return data;
 }
 // Read the first worksheet only. No formulas, embedded code or links are executed.
 async function workbook(file){
  const bytes=new Uint8Array(await file.arrayBuffer()),v=new DataView(bytes.buffer),files=new Map();
  const u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);
  const decode=b=>new TextDecoder().decode(b);
  let end=bytes.length-22;
  while(end>=0&&u32(end)!==0x06054b50)end--;
  if(end<0||u16(end+10)>2048)throw Error('Use a standard .xlsx workbook or export to CSV.');
  let p=u32(end+16);
  for(let i=0;i<u16(end+10);i++){
   if(u32(p)!==0x02014b50)throw Error('Cannot read this workbook.');
   const size=u16(p+28);
   files.set(decode(bytes.subarray(p+46,p+46+size)),{at:u32(p+42),method:u16(p+10),length:u32(p+20)});
   p+=46+size+u16(p+30)+u16(p+32);
  }
  async function xml(name){
   const part=files.get(name);if(!part)return null;
   const {at,method,length}=part,start=at+30+u16(at+26)+u16(at+28);
   let content=bytes.subarray(start,start+length);
   if(method===8){
    const reader=new Blob([content]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    let chunks=[],total=0;
    while(true){
     const {done,value}=await reader.read();if(done)break;
     if((total+=value.length)>8000000){await reader.cancel();throw Error('Worksheet too large.')}
     chunks.push(value);
    }
    content=await new Blob(chunks).arrayBuffer();
   }else if(method!==0)throw Error('Unsupported compression.');
   const source=decode(content);
   if(source.includes('<!DOCTYPE'))throw Error('Invalid workbook.');
   return new DOMParser().parseFromString(source,'application/xml');
  }
  const book=await xml('xl/workbook.xml'),rels=await xml('xl/_rels/workbook.xml.rels');
  const id=book?.getElementsByTagName('sheet')[0]?.getAttribute('r:id');
  const target=Array.from(rels?.getElementsByTagName('Relationship')||[]).find(n=>n.getAttribute('Id')===id)?.getAttribute('Target');
  const path=target?new URL(target,'https://local.invalid/xl/').pathname.slice(1):'xl/worksheets/sheet1.xml';
  const doc=await xml(path),strings=await xml('xl/sharedStrings.xml');
  const shared=Array.from(strings?.getElementsByTagName('si')||[],x=>x.textContent);
  const table=[];
  for(const row of doc.getElementsByTagName('row')){
   const pair=['',''];
   for(const c of row.getElementsByTagName('c')){
    const ref=c.getAttribute('r')||'';
    if(!/^[AB]\d+$/.test(ref))continue;
    const value=c.getElementsByTagName('v')[0]?.textContent;
    pair[ref[0]==='A'?0:1]=c.getAttribute('t')==='s'?shared[Number(value)]||'':c.getAttribute('t')==='inlineStr'?c.textContent:value||'';
   }
   if(pair.some(Boolean))table.push(pair.map(clean).join('\t'));
  }
  return table.join('\n');
 }
 const notice=el('bulkStatus');
 el('sheet').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  invalidate();const id=++revision;e.target.value='';
  if(file.size>5000000){notice.textContent='Choose a file under 5 MB.';return}
  notice.textContent='Reading guest list…';
  try{
   const text=/\.xlsx$/i.test(file.name)?await workbook(file):await file.text();
   if(id!==revision)return;
   list.value=text.replace(/^\uFEFF/,'');generate();
  }catch{if(id===revision)notice.textContent='Unable to read this file. Paste two columns or choose a CSV instead.'}
 };
 function generate(){
  invalidate();
  try{
   const s=selection(),data=parse(list.value);
   if(/^(guest( name)?|english( name)?|name)$/i.test(data[0]?.[0]))data.shift();
   if(!data.length)throw Error('Enter one guest per line.');
   if(data.length>2000)throw Error('Please split the list into groups of up to 2,000.');
   batch=data.map(([name,hindi])=>invite(clean(name),clean(hindi),s)).filter(o=>o.en||o.hi);
   if(!batch.length)throw Error('No names found in the first two columns.');
   notice.textContent=batch.length+' invitation'+(batch.length===1?'':'s')+' ready.';
   const frag=document.createDocumentFragment();
   for(const item of batch){
    const row=document.createElement('div'),label=document.createElement('span');
    label.textContent=(s.hi?item.hi:item.en)||item.hi;
    row.append(label);
    for(const [text,fn] of [['Copy',()=>copy(item,notice)],['WhatsApp',()=>share(item)]]){
     const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;
     b.setAttribute('aria-label',text+' · '+label.textContent);row.append(b);
    }
    frag.append(row);
   }
   rows.append(frag);el('bulkActions').hidden=false;
  }catch(e){notice.textContent=e.message}
 }
 el('generate').onclick=generate;
 el('csv').onclick=()=>{
  const cell=x=>'"'+(/^[=+@-]/.test(x)?"'":'')+x.replaceAll('"','""')+'"';
  const csv=['Name,Hindi,Invitation,Message',...batch.map(o=>[o.en,o.hi,o.url,o.message].map(cell).join(','))].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
  a.download='wedding-'+side+'-invitations.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
 };
 update();
 return {update,dates};
}
