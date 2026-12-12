import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
await fs.mkdir('.review',{recursive:true});
const browser=await chromium.launch({channel:'chrome'});
for(const [name,viewport] of [['desktop',{width:1440,height:1000}],['mobile',{width:390,height:844}]]){
 const page=await browser.newPage({viewport});
 for(const [file,route] of [['home','/'],['service','/premium-garment-care/'],['contact','/contact/'],['about','/about-us/']]){
  await page.goto((process.env.PREVIEW_URL || 'http://127.0.0.1:3010')+route);await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'.review/'+name+'-'+file+'.jpg',quality:85,fullPage:false});
  if(file==='home')await page.screenshot({path:'.review/'+name+'-home-full.jpg',quality:75,fullPage:true});
 }
 await page.close();
}
await browser.close();
console.log('Saved visual reviews in .review');
