const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const dir=path.join(__dirname,'src');const out=path.join(__dirname,'png');fs.mkdirSync(out,{recursive:true});
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.html'))){
 const p=await b.newPage();await p.goto('file://'+path.join(dir,f));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 const el=await p.$('.canvas');await el.screenshot({path:path.join(out,f.replace('.html','.png'))});await p.close();}
await b.close()})()
