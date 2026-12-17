function mountInvites({root,config,clean,hindiName,showHindiSuggestion,waNumber,params}){
 const el=id=>root.querySelector('#'+id);
 const choice=name=>root.querySelector('input[name="'+name+'"]:checked')?.value;
 let side=['b','bride'].includes(params.get('side'))?'bride':'groom';
 const status=el('hint');
 // The builder language is independent of the opening language saved in guest links.
 const translations=new Map(Object.entries({
  'Invitation link builder':'निमंत्रण लिंक बनाएँ',
  'Builder language':'लिंक बनाने की भाषा',
  'Invitation theme':'निमंत्रण की शैली',
  '1 · Banaras':'१ · बनारस',
  '2 · Shiv–Parvati':'२ · शिव–पार्वती',
  'Opening language':'अतिथि का निमंत्रण किस भाषा में खुले?',
  'Invitation from':'निमंत्रण किसकी ओर से है?',
  'Groom':'वर पक्ष',
  'Bride':'वधू पक्ष',
  '10 digits or full number':'10 अंक या पूरा नंबर',
  'Guest name':'अतिथि का नाम (अंग्रेज़ी)',
  'Hindi name':'नाम (हिंदी)',
  'Invite with family':'परिवार सहित आमंत्रित करें',
  'WhatsApp for this link (optional, +91 by default)':'इस लिंक के लिए WhatsApp नंबर (चाहें तो भरें, देश का कोड +91 है)',
  'Copy link':'लिंक कॉपी करें',
  'Open link':'लिंक खोलें',
  'Open invitation in a new tab':'निमंत्रण नए टैब में खोलें',
  'Share on WhatsApp':'WhatsApp पर भेजें',
  'Close builder':'बंद करें',
  'Anyone with this link can see the guest name and RSVP number.':'जिसके पास यह लिंक है, वह अतिथि का नाम और पुष्टि के लिए दिया गया नंबर देख सकता है।',
  'Anyone with this link can see the guest name.':'जिसके पास यह लिंक है, वह अतिथि का नाम देख सकता है।',
  'Use Open link to open the invitation and copy its address.':'लिंक खोलें दबाएँ और खुले हुए निमंत्रण का पता कॉपी करें।',
  'Link copied.':'लिंक कॉपी हो गया।',
  'Check the RSVP number or leave it blank.':'पुष्टि के लिए दिया गया नंबर जाँचें या खाली छोड़ें।',
 }));
 const ui=el('builderLang'),bindings=[],messages=new Map();
 let uiLang='en';
 const localText=(en,hi=translations.get(en))=>uiLang==='hi'&&hi?hi:en;
 // Capture static labels only once, before rendering guest details.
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
 function applyLocale(lang){
  uiLang=lang==='hi'?'hi':'en';
  root.lang=uiLang;
  for(const b of ui.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.lang===uiLang));
  bindings.forEach(render=>render());
  for(const [node,args] of messages)node.textContent=localText(...args);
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
  // Use the invitation directory without forwarding the builder's query or hash.
  const url=new URL(location.protocol==='file:'?'index.html':'./',location.href);
  if(phone&&!recipient)throw Error('Check the RSVP number or leave it blank.');
  const names=(side==='bride'?[config.bride,config.groom]:[config.groom,config.bride]).map(n=>n[lang]||n.en);
  const theme=choice('theme')||String(config.theme);
  // Personal details stay in the fragment.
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
 async function copy(item){
  try{
   await navigator.clipboard.writeText(item.url);
   show(status,'Link copied.');
  }catch{
   // A temporary field also works in browsers without async clipboard access.
   const field=document.createElement('textarea');
   field.value=item.url;field.readOnly=true;field.tabIndex=-1;
   field.style.cssText='position:fixed;top:0;left:0;opacity:0;pointer-events:none';
   root.append(field);
   let copied=false;
   try{field.focus({preventScroll:true});field.select();copied=document.execCommand('copy')}catch{}
   finally{field.remove();el('copyLink').focus({preventScroll:true})}
   show(status,copied?'Link copied.':'Use Open link to open the invitation and copy its address.');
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
   show(status,s.recipient?'Anyone with this link can see the guest name and RSVP number.':'Anyone with this link can see the guest name.');
  }catch(e){show(status,e.message)}
  const openLink=el('openLink');
  if(item){
   openLink.href=item.url;
   openLink.removeAttribute('aria-disabled');
  }else{
   openLink.removeAttribute('href');
   openLink.setAttribute('aria-disabled','true');
  }
  for(const id of ['copyLink','shareWhatsApp'])el(id).disabled=!item;
  return item;
 }
 root.addEventListener('input',e=>{
  if(e.target.name==='side')side=choice('side');
  update();
 });
 el('copyLink').onclick=()=>{const item=update();if(item)copy(item)};
 el('shareWhatsApp').onclick=()=>{const item=update();if(item)share(item)};
 update();
}
