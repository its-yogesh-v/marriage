// Used by both builders. Guest lists are processed entirely on this device.
function mountInvites({root,config,clean,hindiName,showHindiSuggestion,waNumber,params,defaultURL}){
 const el=id=>root.querySelector('#'+id);
 const choice=name=>root.querySelector('input[name="'+name+'"]:checked')?.value;
 let side=['b','bride'].includes(params.get('side'))?'bride':'groom';
 const status=el('hint'),out=el('shareLink'),bulk=el('bulk'),rows=el('rows'),list=el('guestList');
 let batch=[],revision=0;
 // The builder language is independent of the opening language saved in guest links.
 const translations=new Map(Object.entries({
  'Invitation settings':'निमंत्रण की सेटिंग',
  'Invitation link builder':'निमंत्रण लिंक बनाएँ',
  'Wedding invitations':'विवाह निमंत्रण',
  'Builder language':'सेटिंग की भाषा',
  'Invitation theme':'निमंत्रण की शैली',
  '1 · Banaras':'१ · बनारस',
  '2 · Shiv–Parvati':'२ · शिव–पार्वती',
  'Opening language':'अतिथि का निमंत्रण किस भाषा में खुले?',
  'Invitation from':'निमंत्रण किसकी ओर से है?',
  'Groom':'वर पक्ष',
  'Bride':'वधू पक्ष',
  'Export settings':'सेटिंग डाउनलोड करें',
  'WhatsApp for exports (optional, +91 by default)':'डाउनलोड की गई फ़ाइल के लिए WhatsApp नंबर (चाहें तो भरें, देश का कोड +91 है)',
  '10 digits or +country code and number':'10 अंक या +देश कोड के साथ नंबर',
  'Download config.js':'config.js डाउनलोड करें',
  'Export standalone HTML':'पूरा निमंत्रण HTML में डाउनलोड करें',
  'Replace config.js beside index.html and refresh to apply your settings. Leave the number blank to let guests choose a WhatsApp chat. Adding a number makes it public. The export includes both schedules, theme, opening language and WhatsApp setting.':'नई सेटिंग लागू करने के लिए index.html के पास रखी config.js बदलें और पेज फिर से खोलें। नंबर खाली रहने पर अतिथि खुद WhatsApp चैट चुन सकेंगे। भरा हुआ नंबर सार्वजनिक होगा। फ़ाइल में दोनों पक्षों के कार्यक्रम, शैली, भाषा और WhatsApp की सेटिंग शामिल हैं।',
  'Guest name':'अतिथि का नाम (अंग्रेज़ी)',
  'Hindi name':'नाम (हिंदी)',
  'Guest name in English':'अतिथि का नाम अंग्रेज़ी में',
  'Guest name in Hindi':'अतिथि का नाम हिंदी में',
  'Invite with family':'परिवार सहित आमंत्रित करें',
  'WhatsApp for this link (optional, +91 by default)':'इस लिंक के लिए WhatsApp नंबर (चाहें तो भरें, देश का कोड +91 है)',
  'WhatsApp for RSVPs (optional, +91 by default)':'उपस्थिति की पुष्टि के लिए WhatsApp नंबर (चाहें तो भरें, देश का कोड +91 है)',
  'Leave blank to choose a chat':'चैट चुनने के लिए खाली छोड़ें',
  'Published invitation URL':'प्रकाशित निमंत्रण का पता',
  'Personalised link':'अतिथि का निमंत्रण लिंक',
  'Copy link':'लिंक कॉपी करें',
  'Open link':'लिंक खोलें',
  'Open invitation in a new tab':'निमंत्रण नए टैब में खोलें',
  'Share on WhatsApp':'WhatsApp पर भेजें',
  'Bulk invitations':'कई अतिथियों के लिए लिंक बनाएँ',
  'Paste one guest per line, or choose a CSV or Excel (.xlsx) file. Use column A for names and column B for optional Hindi spellings.':'हर पंक्ति में एक नाम लिखें या CSV या Excel (.xlsx) फ़ाइल चुनें। कॉलम A में नाम लिखें। चाहें तो कॉलम B में हिंदी नाम भी लिखें।',
  'Guest list':'अतिथियों की सूची',
  'Import guest list':'सूची की फ़ाइल चुनें',
  'All links use the side, language and RSVP number above. Your list stays on this device.':'सभी लिंक में ऊपर चुने गए पक्ष, निमंत्रण की भाषा और पुष्टि के लिए दिए गए नंबर का उपयोग होगा। सूची इसी डिवाइस पर रहेगी।',
  'Generate links':'लिंक बनाएँ',
  'Download CSV':'CSV डाउनलोड करें',
  'Guest link':'अतिथि का लिंक',
  'Continue without a guest name':'बिना नाम के निमंत्रण खोलें',
  'Close settings':'सेटिंग बंद करें',
  'Anyone with this link can see the guest name and RSVP number.':'जिसके पास यह लिंक है, वह अतिथि का नाम और पुष्टि के लिए दिया गया नंबर देख सकता है।',
  'Anyone with this link can see the guest name.':'जिसके पास यह लिंक है, वह अतिथि का नाम देख सकता है।',
  'Link copied.':'लिंक कॉपी हो गया।',
  'Select Copy to copy the highlighted link.':'चुना हुआ लिंक कॉपी करने के लिए कॉपी दबाएँ।',
  'Enter the full published invitation URL.':'प्रकाशित निमंत्रण का पूरा पता डालें।',
  'Check the RSVP number or leave it blank.':'पुष्टि के लिए दिया गया नंबर जाँचें या खाली छोड़ें।',
  'Enter 10 digits for India or a full international number.':'भारत के लिए 10 अंक या देश के कोड सहित पूरा नंबर डालें।',
  'Audio unavailable. Open the published page or the offline preview and try again.':'संगीत उपलब्ध नहीं है। प्रकाशित पेज या ऑफ़लाइन निमंत्रण खोलकर फिर से कोशिश करें।',
  'Replace config.js in your local folder and refresh to apply the updated settings.':'नई सेटिंग लागू करने के लिए अपने फ़ोल्डर में config.js बदलें और पेज फिर से खोलें।',
  'Check the quotation marks in your list.':'सूची में उद्धरण चिह्न जाँचें।',
  'Choose a file under 5 MB.':'5 MB से छोटी फ़ाइल चुनें।',
  'Reading guest list…':'सूची पढ़ी जा रही है…',
  'Unable to read this file. Paste two columns or choose a CSV instead.':'फ़ाइल नहीं खुली। दो कॉलम पेस्ट करें या CSV फ़ाइल चुनें।',
  'Enter one guest per line.':'हर पंक्ति में एक अतिथि का नाम लिखें।',
  'Please split the list into groups of up to 2,000.':'एक बार में अधिकतम 2,000 नाम डालें।',
  'No names found in the first two columns.':'पहले दो कॉलम में कोई नाम नहीं मिला।',
  'Copy':'कॉपी करें'
 }));
 const ui=el('builderLang'),bindings=[],messages=new Map();
 let uiLang='en';
 const localText=(en,hi=translations.get(en))=>uiLang==='hi'&&hi?hi:en;
 // Capture static labels only once, before any names or generated rows are added.
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  const en=node.data.trim();
  if(translations.has(en))bindings.push(()=>{node.data=localText(en)});
 }
 for(const node of root.querySelectorAll('[placeholder],[aria-label],[title]')){
  for(const key of ['placeholder','aria-label','title']){
   const en=node.getAttribute(key);
   if(translations.has(en))bindings.push(()=>node.setAttribute(key,localText(en)));
  }
 }
 function show(node,en,hi){
  messages.set(node,[en,hi]);
  node.textContent=localText(en,hi);
 }
 function rowLabel(button,action,name){
  button.textContent=localText(action);
  button.setAttribute('aria-label',button.textContent+' · '+name);
 }
 function applyLocale(lang){
  uiLang=lang==='hi'?'hi':'en';
  root.lang=uiLang;
  if(root.tagName==='FORM'){
   document.documentElement.lang=uiLang;
   document.title=localText('Yogesh and Naina · Link builder','योगेश और नैना · निमंत्रण लिंक बनाएँ');
  }
  for(const b of ui.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.lang===uiLang));
  bindings.forEach(render=>render());
  for(const [node,args] of messages)node.textContent=localText(...args);
  for(const row of rows.children)rowLabel(row.querySelector('button'),'Copy',row.firstChild.textContent);
 }
 for(const b of ui.querySelectorAll('button'))b.onclick=()=>{
  applyLocale(b.lang);
  try{localStorage.setItem('yn-builder-language',uiLang)}catch{}
 };
 try{uiLang=localStorage.getItem('yn-builder-language')||'en'}catch{}
 applyLocale(uiLang);
 const familyBox=el('inviteFamily');
 if(familyBox)familyBox.checked=params.get('family')!=='0';
 root.querySelector('[name=side][value='+side+']').checked=true;
 function selection(){
  const lang=choice('lang'),hi=lang==='hi',phone=el('linkPhone').value.trim(),recipient=waNumber(phone);
  const raw=el('baseUrl')?.value.trim()||defaultURL;
  let url;
  try{
   url=new URL(raw);
   if((url.protocol!=='https:'&&url.origin!==location.origin)||url.username||url.password)url=null;
  }catch{}
  if(!url)throw Error('Enter the full published invitation URL.');
  if(phone&&!recipient)throw Error('Check the RSVP number or leave it blank.');
  const names=(side==='bride'?[config.bride,config.groom]:[config.groom,config.bride]).map(n=>n[lang]||n.en);
  const theme=choice('theme')||String(config.theme);
  url.search='';url.hash='';
  // Shared by single, WhatsApp and bulk links. Personal details stay in the fragment.
  const modified=Date.parse(document.lastModified);
  if(url.origin===location.origin&&/^https?:$/.test(url.protocol)&&Number.isFinite(modified))
   url.searchParams.set('v',Math.floor(modified/1000).toString(36));
  return {lang,hi,recipient,url,names,theme,side,withFamily:familyBox?.checked??true};
 }
 function invite(en,override,s){
  const q=new URLSearchParams(),auto=hindiName(en),hi=override||auto;
  if(en)q.set('g',en);
  if(override&&override!==auto)q.set('h',override);
  if(s.lang!==config.language||!q.size)q.set('l',s.lang);
  if(s.theme!==String(config.theme))q.set('t',s.theme);
  if(s.side==='bride')q.set('s','b');
  if(!s.withFamily)q.set('f','0');
  if(s.recipient)q.set('w',s.recipient);
  const url=new URL(s.url);url.hash=q.toString();
  const name=s.hi?hi||en:en||hi;
  const when=new Intl.DateTimeFormat(s.hi?'hi-IN-u-nu-deva':'en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(config.wedding.date));
  const [a,b]=s.names,city=config.wedding.city[s.lang];
  const greeting=s.hi?(name?'प्रिय '+name+',':'सादर नमस्कार,'):(name?'Dear '+name+',':'Namaste,');
  const message=s.hi
   ?(s.withFamily?'आपको सपरिवार ':'आपको ')+a+' और '+b+' के शुभ विवाह पर सादर आमंत्रित करते हैं। '+when+' को '+city+' में आपका इंतज़ार रहेगा।'
   :'We warmly invite you'+(s.withFamily?' and your family':'')+' to celebrate the wedding of '+a+' and '+b+' on '+when+' in '+city+'. We hope you’ll join us!';
  return {en,hi,url:url.href,message:greeting+'\n\n'+message+'\n\n'+url.href};
 }
 function share(item){
  window.open('https://wa.me/?text='+encodeURIComponent(item.message),'_blank','noopener,noreferrer');
 }
 async function copy(item,feedback){
  try{await navigator.clipboard.writeText(item.url);show(feedback,'Link copied.')}
  catch{
   const field=feedback===status?out:el('bulkFallback');
   field.value=item.url;field.hidden=false;field.focus();field.select();
   show(feedback,'Select Copy to copy the highlighted link.');
  }
 }
 function update(){
  const en=clean(el('englishName').value),hi=clean(el('hindiName').value);
  showHindiSuggestion(en,el('hindiName'),el('spelling'),show);
  const lang=choice('lang'),names=side==='bride'?[config.bride,config.groom]:[config.groom,config.bride];
  el('sideNames').textContent=names.map(n=>n[lang]).join(lang==='hi'?' संग ':' weds ');
  let item;
  try{
   const s=selection();
   item=invite(en,hi,s);
   out.value=item.url;
   show(status,s.recipient?'Anyone with this link can see the guest name and RSVP number.':'Anyone with this link can see the guest name.');
  }catch(e){out.value='';show(status,e.message)}
  const openLink=el('openLink');
  if(item){
   openLink.href=item.url;
   openLink.removeAttribute('aria-disabled');
  }else{
   openLink.removeAttribute('href');
   openLink.setAttribute('aria-disabled','true');
  }
  for(const id of ['copyLink','shareWhatsApp','generate'])el(id).disabled=!item;
  return item;
 }
 function invalidate(){
  batch=[];rows.replaceChildren();el('bulkActions').hidden=true;show(notice,'');el('bulkFallback').hidden=true;
 }
 root.addEventListener('input',e=>{
  if(e.target===el('sheet'))return;
  if(e.target.name==='side')side=choice('side');
  if(e.target===list)revision++;
  if(!['englishName','hindiName'].includes(e.target.id))invalidate();
  update();
 });
 root.addEventListener('submit',e=>e.preventDefault());
 el('copyLink').onclick=()=>{const item=update();if(item)copy(item,status)};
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
  if(file.size>5000000){show(notice,'Choose a file under 5 MB.');return}
  show(notice,'Reading guest list…');
  try{
   const text=/\.xlsx$/i.test(file.name)?await workbook(file):await file.text();
   if(id!==revision)return;
   list.value=text.replace(/^\uFEFF/,'');generate();
  }catch{if(id===revision)show(notice,'Unable to read this file. Paste two columns or choose a CSV instead.')}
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
   show(notice,batch.length+' invitation'+(batch.length===1?'':'s')+' ready.',batch.length+' निमंत्रण तैयार हैं।');
   const frag=document.createDocumentFragment();
   for(const item of batch){
    const row=document.createElement('div'),label=document.createElement('span');
    label.textContent=(s.hi?item.hi:item.en)||item.hi;
    row.append(label);
    for(const [text,fn] of [['Copy',()=>copy(item,notice)],['WhatsApp',()=>share(item)]]){
     const b=document.createElement('button');b.type='button';b.onclick=fn;
     rowLabel(b,text,label.textContent);row.append(b);
    }
    frag.append(row);
   }
   rows.append(frag);el('bulkActions').hidden=false;
  }catch(e){show(notice,e.message)}
 }
 el('generate').onclick=generate;
 el('csv').onclick=()=>{
  const cell=x=>'"'+(/^[=+@-]/.test(x)?"'":'')+x.replaceAll('"','""')+'"';
  const csv=['Name,Hindi,Invitation,Message',...batch.map(o=>[o.en,o.hi,o.url,o.message].map(cell).join(','))].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
  a.download='wedding-'+side+'-invitations.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
 };
 update();
 return {update,show};
}
