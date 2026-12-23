import {JSDOM} from 'jsdom'
import {readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const {window}=new JSDOM('<div id="root"></div>',{url:'http://localhost/'})
Object.assign(globalThis,{window,Element:window.Element,MutationObserver:window.MutationObserver,document:window.document})
Object.assign(window.HTMLDialogElement.prototype,{showModal(){this.open=true},close(){this.open=false}})
window.Element.prototype.scrollIntoView=()=>{}
await import('./dist/assets/'+readdirSync('dist/assets').find(f=>f.endsWith('.js')))
const tick=()=>new Promise(r=>setTimeout(r,35))
await tick()
const $=s=>document.querySelector(s)
const check=s=>assert.ok($('dialog').textContent.includes(s),$('dialog').textContent+' expected '+s)
async function press(...names){
for(const n of names){
let el=[...document.querySelectorAll(($('dialog').open?'dialog ':'')+'button')].find(b=>n==='+'?b.textContent==='+':b.textContent.startsWith(n))
assert.ok(el,n+' '+document.body.textContent)
for(const type of ['pointerdown','pointerup','click'])el.dispatchEvent(new window.PointerEvent(type,{pointerType:'touch',bubbles:true}))
await tick()}}
for(const [type,x] of [['pointerdown',300],['pointerup',35]])$('main').dispatchEvent(new window.PointerEvent(type,{pointerType:'touch',clientX:x,bubbles:true}))
await tick()
assert.match($('h1').textContent,/Shawarma/)
await press('Wrap bar','Pickles','Roll wrap')
assert.ok($('.rolled'))
await press('Add to bag','+')
check('₹398')
await press('Edit','Paneer','Roll wrap','Save')
check('₹358')
await press('+ Browse','Crispy Chicken','Double chicken','Close bun','Add to bag')
check('₹647')
await press('Place demo order','Back to café','Combos','Side fries','Ketchup','Mint lime','Mocha shake')
check('₹418')
assert.ok($('.tray .packet') && $('.tray .d28') && !$('.tray .d27'))
await press('Garlic dip','Iced latte')
check('₹393')
assert.ok(!$('dialog').textContent.includes('Close bun'))
await press('Add to bag')
check('₹393')
await press('Edit')
assert.ok($('.tray .packet'))
await press('Garlic dip','Mocha shake','Save')
check('₹418')
await press('+ Browse','Mocha Shake','Large','Cheesecake')
assert.ok($('.side .d29') && $('.grid .d28'))
check('₹348')
await press('Blend shake','Add to bag')
check('₹766')
await press('Place demo order','Back to café','India','قطر')
assert.equal(document.documentElement.dir,'rtl')
await press('القائمة','دجاج مقرمش','دجاج مضاعف','أغلق','أضف')
check('28 ر.ق')
await press('+ تصفّح','راب شاورما','بانير','لفّ','أضف')
check('44 ر.ق')
await press('تعديل','شيدر','أغلق','حفظ')
check('42 ر.ق')
await press('تأكيد')
check('اكتملت')
console.log('Passed touch swipe, burger, wrap, quantity, editing, checkout and RTL')
window.close()





