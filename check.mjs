import {JSDOM} from 'jsdom'
import {readdirSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {window}=new JSDOM('<div id="root"></div>',{url:'http://localhost/'})
Object.assign(globalThis,{window,Element:window.Element,MutationObserver:window.MutationObserver,document:window.document})
Object.defineProperty(globalThis,'navigator',{value:window.navigator,configurable:true})
Object.assign(window.HTMLDialogElement.prototype,{showModal(){this.open=true},close(){this.open=false}})
window.Element.prototype.scrollIntoView=()=>{}
globalThis.Path2D=class {}
const printed=[]
window.HTMLCanvasElement.prototype.getContext=()=>({
 fillRect(){},save(){},restore(){},translate(){},scale(){},stroke(){},
 fillText(value){printed.push(value)}
})
const image='data:image/png;base64,'+readFileSync('public/board.png').toString('base64')
window.HTMLCanvasElement.prototype.toDataURL=()=>image
let chat
window.HTMLAnchorElement.prototype.click=function(){chat=new URL(this.href)}
await import('./dist/assets/'+readdirSync('dist/assets').find(f=>/^index-[^.]+\.js$/.test(f)))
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
const navigationToggle=$('.nav-toggle')
assert.equal(navigationToggle.getAttribute('aria-expanded'),'false')
await press('☰')
assert.equal(navigationToggle.getAttribute('aria-expanded'),'true')
$('nav button').dispatchEvent(new window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}))
await tick()
assert.equal(navigationToggle.getAttribute('aria-expanded'),'false')
assert.equal(document.activeElement,navigationToggle)
await press('☰')
for(const [type,x] of [['pointerdown',300],['pointerup',35]])$('main').dispatchEvent(new window.PointerEvent(type,{pointerType:'touch',clientX:x,bubbles:true}))
await tick()
assert.match($('h1').textContent,/Shawarma/)
await press('Wrap bar','Pickles','Roll wrap')
assert.equal(navigationToggle.getAttribute('aria-expanded'),'false')
assert.ok($('.rolled'))
await press('Add to bag','+')
check('₹398')
await press('Edit','Paneer','Roll wrap','Save')
check('₹358')
await press('+ Browse','Crispy Chicken','Double chicken','Close bun','Add to bag')
check('₹647')
async function verifyReceipt(label){
 chat=undefined
 await press(label)
 assert.equal(chat.origin+chat.pathname,'https://wa.me/918943737227')
 const url=new URL(chat.searchParams.get('text').split('\n').pop())
 assert.equal(url.origin,'https://bunfolk-design.vercel.app')
 const original=document.getElementById('root')
 original.id='customer'
 const viewer=document.createElement('div')
 viewer.id='root'
 document.body.append(viewer)
 window.history.replaceState({},'',url.search)
 await import('./dist/assets/'+readdirSync('dist/assets').find(f=>/^index-[^.]+\.js$/.test(f))+'?view='+printed.length)
 for(let i=0;i<100&&!viewer.querySelector('iframe');i++)await tick()
 const file=await (await fetch(viewer.querySelector('iframe').src)).blob()
 viewer.remove()
 original.id='root'
 window.history.replaceState({},'','/')
 assert.equal(file.type,'application/pdf')
 assert.equal(Buffer.from(await file.arrayBuffer()).subarray(0,5).toString(),'%PDF-')
}
await verifyReceipt('Place Order in WhatsApp')
assert.ok(printed.includes('Total: ₹647'))
await press('−','Remove','Remove','+ Browse')
$('.close').click()
await tick()
await press('Combos','Side fries','Ketchup','Mint lime','Mocha shake')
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
await press('Remove','Remove','+ Browse')
$('.close').click()
await tick()
await press('India','قطر')
assert.equal(document.documentElement.dir,'rtl')
await press('القائمة','دجاج مقرمش','دجاج مضاعف','أغلق','أضف')
check('28 ر.ق')
await press('+ تصفّح','راب شاورما','بانير','لفّ','أضف')
check('44 ر.ق')
await press('تعديل','شيدر','أغلق','حفظ')
check('42 ر.ق')
await verifyReceipt('أرسل الطلب عبر واتساب')
assert.ok(printed.includes('الإجمالي: 42 ر.ق'))
console.log('Passed touch swipe, burger, wrap, quantity, editing, checkout and RTL')
window.close()





