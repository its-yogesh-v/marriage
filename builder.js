function mountInvites({root,config,clean,hindiName,params}){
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
  'Guest name':'अतिथि का नाम (अंग्रेज़ी)',
  'Enter a name to personalise the invite':'निमंत्रण में नाम जोड़ने के लिए यहाँ लिखें',
  'Hindi spelling':'हिंदी में नाम',
  'Hindi name':'अतिथि का नाम (हिंदी)',
  'Invite with family':'परिवार सहित आमंत्रित करें',
  'Copy link':'लिंक कॉपी करें',
  'Open link':'लिंक खोलें',
  'Open invitation in a new tab':'निमंत्रण नए टैब में खोलें',
  'Share on WhatsApp':'WhatsApp पर भेजें',
  'Close builder':'बंद करें',
  'Use Open link to open the invitation and copy its address.':'लिंक खोलें दबाएँ और खुले हुए निमंत्रण का पता कॉपी करें।',
  'Link copied.':'लिंक कॉपी हो गया।',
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
  const lang=choice('lang');
  // Use the invitation directory without forwarding the builder's query or hash.
  const url=new URL(location.protocol==='file:'?'index.html':'./',location.href);
  const theme=choice('theme')||String(config.theme);
  // Personal details stay in the fragment.
  const modified=Date.parse(document.lastModified);
  if(url.origin===location.origin&&/^https?:$/.test(url.protocol)&&Number.isFinite(modified))
   url.searchParams.set('v',Math.floor(modified/1000).toString(36));
  return {lang,url,theme,side,withFamily:familyBox?.checked??true};
 }
 function invite(en,override,s){
  const q=new URLSearchParams();
  if(en)q.set('g',en);
  if(override&&override!==hindiName(en))q.set('h',override);
  if(s.lang!==config.language||!q.size)q.set('l',s.lang);
  if(s.theme!==String(config.theme))q.set('t',s.theme);
  if(s.side==='bride')q.set('s','b');
  if(!s.withFamily)q.set('f','0');
  const url=new URL(s.url);url.hash=q.toString();
  return {url:url.href};
 }
 function share(item){
  window.open('https://wa.me/?text='+encodeURIComponent(item.url),'_blank','noopener,noreferrer');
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
  el('hindiName').placeholder=hindiName(en)||'हिंदी नाम';
  const lang=choice('lang'),names=side==='bride'?[config.bride,config.groom]:[config.groom,config.bride];
  el('sideNames').textContent=names.map(n=>n[lang]).join(lang==='hi'?' संग ':' weds ');
  let item;
  try{
   const s=selection();
   item=invite(en,hi,s);
   show(status,'');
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
  // A collapsed correction must never carry over to the next guest.
  if(e.target===el('englishName'))el('hindiName').value='';
  if(e.target.name==='side')side=choice('side');
  update();
 });
 el('copyLink').onclick=()=>{const item=update();if(item)copy(item)};
 el('shareWhatsApp').onclick=()=>{const item=update();if(item)share(item)};
 update();
}
