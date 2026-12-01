const {JSDOM}=require('jsdom');const fs=require('fs');const dir=require('path').join(__dirname,'..');
const html={c:fs.readFileSync(dir+'/ai-work-compass/index.html','utf8'),i:fs.readFileSync(dir+'/inbox-triage-board/index.html','utf8')};
let store={};
function open(h){const d=new JSDOM(h,{runScripts:'dangerously',url:'http://localhost/',beforeParse(w){w.crypto.randomUUID=()=>Math.random().toString(36).slice(2);w.confirm=()=>true;
 Object.defineProperty(w,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}});}});return d.window.document;}
const ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
const submit=(doc,id)=>doc.querySelector(id).dispatchEvent(new doc.defaultView.Event('submit',{cancelable:true}));
// Compass
let d=open(html.c);
d.querySelector('#task').value='T';d.querySelector('#ai-use').value='keepme';submit(d,'#session-form');
ok(d.querySelector('#status').className.includes('error')&&d.querySelector('#ai-use').value==='keepme','compass: missing goal -> error, input kept');
d.querySelector('#goal').value='G';d.querySelector('#stop-condition').value='S';submit(d,'#session-form');
ok(d.querySelector('#status').textContent.startsWith('Saved'),'compass: save works');
d=open(html.c);ok(d.querySelector('#active-focus').textContent.includes('G'),'compass: active after reload');
d.querySelector('#end-focus').click();d=open(html.c);
ok(d.querySelector('#active-focus').textContent.startsWith('No active')&&d.querySelectorAll('#history article').length===1,'compass: end keeps history');
// Inbox
store={};d=open(html.i);
for(const b of['today','later','reference']){d.querySelector('#subject').value='s-'+b;d.querySelector('#bucket').value=b;submit(d,'#email-form');}
d=open(html.i);ok(['today','later','reference'].every(b=>d.querySelector('#'+b+'-list').textContent.includes('s-'+b)),'inbox: 3 items persist');
d.querySelector('#later-list button').click();d=open(html.i);
ok(!d.querySelector('#later-list').textContent.includes('s-later')&&d.querySelector('#today-list').textContent.includes('s-today'),'inbox: remove one');
d.querySelector('#summary').value='keep';submit(d,'#email-form');
ok(d.querySelector('#status').className.includes('error')&&d.querySelector('#summary').value==='keep','inbox: blank subject -> error, summary kept');
