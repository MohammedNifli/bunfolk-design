import React,{useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'
const items=[
['Crispy Chicken','دجاج مقرمش','Crunchy chicken, cheddar, tomato and lettuce on a toasted sesame bun.','دجاج مقرمش مع الشيدر والطماطم والخس في خبز بالسمسم.',189,18,'#ffda65'],
['Classic Smash','سماش كلاسيك','A seared patty with melted cheddar, pickles and house sauce.','برغر مشوي مع الشيدر الذائب والمخلل وصلصة البيت.',219,22,'#ffb781'],
['Masala Fries','بطاطس ماسالا','Crisp fries tossed in our house spice blend. Pick your portion and a dip.','بطاطس رفيعة ومقرمشة ببهارات الماسالا. اختر الحجم والصلصة.',89,9,'#ffe783'],
['Iced Latte','لاتيه مثلج','Espresso over ice with cold milk and a ribbon of caramel.','إسبريسو مع الثلج والحليب البارد ولمسة كراميل.',129,14,'#ebc2a1'],
['Paneer Melt','ساندويتش بانير','Spiced paneer and vegetables pressed between slices of golden toast.','جبن بانير متبل وخضار بين شريحتين من الخبز المحمص.',149,16,'#c7dc93']]

const burger='<svg width="43" height="43" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M4 21C4 1 44 1 44 21ZM4 33H44Q44 42 36 42H12Q4 42 4 33ZM4 27Q9 23 14 27T24 27T34 27T44 27M18 14h.3M25 11h.3M31 15h.3"/></svg>'
const bag='<svg width="21" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none"><path d="M4 7H20L21 22H3ZM8 10V6A4 4 0 0 1 16 6V10"/></svg>'

items.push(['Shawarma Wrap','راب شاورما','Grilled chicken or paneer, crisp greens and garlic sauce in warm flatbread.','اختر الدجاج المشوي أو البانير، ثم أضف الحشوات ولفّ الخبز.',159,15,'#f9ae85'])
items.push(
 ['Saffron Chai','شاي بالزعفران','Black tea simmered with milk, crushed cardamom and saffron.','شاي أسود بالحليب والهيل المطحون والزعفران.',69,6],
 ['Mint Lime','ليمون بالنعناع','Fresh lime, torn mint leaves and crushed ice.','ليمون طازج وأوراق نعناع وثلج مجروش.',99,10],
 ['Mocha Shake','مخفوق الموكا','Espresso and chocolate blended with vanilla ice cream.','إسبريسو وشوكولاتة مع آيس كريم الفانيليا.',169,16],
 ['Biscuit Cheesecake','تشيز كيك البسكويت','A caramel biscuit crust, creamy cheesecake and a golden crumb.','طبقة من بسكويت الكراميل وحشوة جبن كريمية وفتات ذهبي.',149,15])
const greens=[['Lettuce','خس',0,0,3],['Tomato','طماطم',0,0,4],['Onion','بصل',0,0,5],['Pickles','مخلل',10,1,6]]
const cheese=['Cheddar','شيدر',20,2,10]
const fries=['Side fries','بطاطس جانبية',60,6,12]
const extras=[
 [...greens,cheese,['Double chicken','دجاج مضاعف',80,8,1]],
 [...greens,cheese,['Double smash','لحم مضاعف',90,9,7],fries],
 [['Large','كبير',40,4,12],['Ketchup','كاتشب',10,1,11]],
 [['Large','كبير',35,3,13],['Espresso shot','جرعة إسبريسو',25,2,15]],
 [['Extra sandwich','ساندويتش إضافي',75,7,14],fries],
 [['Chicken','دجاج',20,2,1],['Paneer','بانير',0,0,2],['Garlic sauce','صلصة الثوم',10,1,9],...greens]
]
const defaults=[[1,1,0,0,1,0],[0,0,0,1,1,0,0],[0,0],[0,0],[0,0],[1,0,1,1,0,0,0]]

for(let n=6;n<10;n++){
 defaults.push([0,0])
 extras.push([[n===9?'Extra slice':'Large',n===9?'شريحة إضافية':'كبير',n===9?119:30,n===9?12:3,20+n],
 n===9?['Saffron chai','شاي بالزعفران',69,6,26]:['Cheesecake','تشيز كيك',149,15,29]])
}
const drinks=[3,6,7,8]
const prep={3:['Pour latte','صبّ اللاتيه'],6:['Pour chai','صبّ الشاي'],7:['Mix lime','اخلط الليمون'],8:['Blend shake','اخلط الموكا']}
extras[1].pop();defaults[1].pop()
const meal=[fries,['Ketchup','كاتشب',10,1,11],['Garlic dip','صلصة الثوم',15,1,9],['Mint lime','ليمون بالنعناع',79,8,27],['Iced latte','لاتيه مثلج',99,10,13],['Mocha shake','مخفوق الموكا',139,13,28]]
for(const k of [0,1,5]){extras[k].push(...meal);defaults[k].push(...meal.map(()=>0))}
function Art({html}){return <span className="art" dangerouslySetInnerHTML={{__html:html}}/>}
function Icon({n}){return n===11?<i className="packet"/>:n===15||n===9?<i className={"tool tool"+n}/>:n>=26?<i className={'drink d'+n}/>:n<9?<i className="tile" style={{backgroundPosition:n%3*50+'% '+Math.floor(n/3)*50+'%'}}/>:n>=12&&n<=14?<i className={'single p'+(n-10)}/>:<i className={'sauce s'+n}/>}
function Food({id,o=defaults[id],closed=true}){
 if(id===5)return <div className={'pic tortilla '+(closed?'rolled':'')}>
 <div className="middle"><Icon n={0}/></div>
 {o.slice(0,7).map((v,j)=><div key={j} className={'filling f'+j+(v?' on':' off')}>{j===2?<svg viewBox="0 0 100 100"><path d="M32 23L68 29 30 39 69 45 31 54 68 62 35 72" fill="none" stroke="ivory" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></svg>:<div className="strip" style={{backgroundPosition:(j>2?j-1:j)*20+'% 0'}}/>}</div>)}
 {['foot','left','right'].map(side=><div key={side} className={'flap '+side}><Icon n={0}/></div>)}</div>
 if(id>=6)return <div className={'pic drink d'+(id+20)+(o[0]&&id!==9?' big':'')}/>
 if(id>1)return <div className={'pic single p'+id+(o[0]&&id!==4?' big':'')}/>
 let y=0
 const cut=id?[0,0,148]:[1002,1282,190]
 const layers=[[1282,1536,165,true],[...cut,true,7],[...cut,o[5],7],[774,1002,78,o[4]],[570,774,90,o[1]],[0,0,78,o[2],5],[0,0,86,o[3],6],[352,570,106,o[0]],[0,352,310,closed]]
 const stack=layers.map(([a,b,h,on,s],n)=>{
 const row=({4:1,5:2,6:3,7:0})[n]
 const style=row!==undefined?{height:'25%',backgroundImage:'var(--garnish)',backgroundSize:'100% 400%',backgroundPosition:'center '+row*100/3+'%',width:n===7?'105%':'94%',left:n===7?'-2.5%':'3%'}:b?{height:(b-a)/10.24+'%',backgroundSize:'100% '+153600/(b-a)+'%',backgroundPosition:'center '+a*100/(1536-b+a)+'%'}:{height:s===7?'100%':'14%',background:'none',marginBottom:s===7?'-39%':0}
 const bottom=y/10.24+'%'
 if(on)y+=h
 return <b key={n} className={on?'on':'off'} style={{...style,bottom,'--n':n}}>{row===undefined&&!b&&Array.from({length:s===7?1:3},(_,j)=><Icon key={j} n={s}/>)}</b>})
 return <div className="pic stack" style={{scale:Math.min(1,980/y)}}>{stack}</div>
}
function App(){
 const [combo,pack]=useState(false),[step,stage]=useState(0)
 const swipe=useRef(false)
 const [cat,filter]=useState(0)
 const [navigationOpen,setNavigationOpen]=useState(false)
 const [ar,lang]=useState(false),[i,select]=useState(0),[page,set]=useState(''),[cart,save]=useState([]),[draft,edit]=useState({id:0,o:defaults[0],q:1}),[closed,seal]=useState(false),[msg,note]=useState('')
 const dialog=useRef(),start=useRef(),timer=useRef()
 const t=(a,b)=>ar?b:a,cash=p=>ar?p+' ر.ق':'₹'+p,name=k=>items[k][+ar],fee=x=>x[2+Number(ar)]
 const price=(k,o=defaults[k])=>items[k][4+Number(ar)]+o.reduce((s,v,j)=>s+(v?fee(extras[k][j]):0),0)
 const total=cart.reduce((s,x)=>s+price(x.id,x.o)*x.q,0)
 function placeWhatsAppOrder(){
   const rows=cart.map(({id,q,o})=>[id,q,...o.map(Number)])
   const receipt=new URL('https://bunfolk-design.vercel.app/')
   receipt.searchParams.set('order',btoa(JSON.stringify([Number(ar),...rows])).replace(/=+$/,''))
   const message=[
     t('Order request · Tenkasi','طلب شراء · قطر'),
     ...cart.map(({id,q})=>q+' × '+name(id)),
     t('Total: ','الإجمالي: ')+cash(total),
     t('Order PDF','ملف الطلب')+'\n'+receipt.href
   ].join('\n')
   const link=document.createElement('a')
   link.href='https://wa.me/918943737227?text='+encodeURIComponent(message)
   link.target='_blank'
   link.rel='noopener noreferrer'
   document.body.append(link)
   link.click()
   link.remove()
 }
 const {id,o,q,index}=draft, build=id<2||id===5,drink=drinks.includes(id),offset=id===5?7:6
 const parts=build?o.slice(offset):[]
 const paired=parts.some(Boolean)
 const needsPrep=!combo&&!closed&&(build||drink)
 const actionLabel=needsPrep
   ? (drink?prep[id][+ar]:id===5?t('Roll wrap','لفّ الراب'):t('Close bun','أغلق البرغر'))
   : index<0?t('Add to bag','أضف للسلة'):t('Save','حفظ')
 useEffect(()=>{document.documentElement.dir=ar?'rtl':'ltr';document.documentElement.lang=ar?'ar':'en';document.title=t('Bunfolk Café','مقهى بان فولك');},[ar,i])
 useEffect(()=>{let d=dialog.current;if(page){d.showModal();d.scrollTop=0}else d.close()},[page])
 function feedback(s){note(s);clearTimeout(timer.current);timer.current=setTimeout(()=>note(''),1800)}
 function open(k,j=-1,box=false){pack(box || (j>=0 && [0,1,5].includes(k) && cart[j].o.slice(-meal.length).some(Boolean)));stage(0);edit(j<0?{id:k,o:defaults[k].map(Boolean),q:1,index:j}:{...cart[j],index:j});seal(false);set('build')}
 function toggle(j){
 const side=build&&j>=offset
 if(!side&&!(drink&&j===1&&id!==3))seal(false)
 stage(s=>s+1)
 edit({...draft,o:o.map((v,r)=>{
 if(id===5&&j<2&&r<2)return r===j
 if(side&&j>=offset+3&&r>=offset+3)return r===j?!v:false
 return r===j?!v:v})})
 }
 function add(){
 if(needsPrep){seal(true);return}
 const next=cart.slice();next[index<0?cart.length:index]={id,o,q};save(next);feedback(index<0?t('Added to bag','تمت الإضافة للسلة'):t('Changes saved','تم حفظ التعديلات'));set('bag')}
 function change(j,v){save(cart.map((x,r)=>j===r?{...x,q:x.q+v}:x).filter(x=>x.q));feedback(cart[j].q+v?t('Quantity updated','تم تحديث الكمية'):t('Item removed','تم حذف الصنف'))}

 const sequence=[0,5,1,2,3,4,6,7,8,9]
 const categories=[t('All','الكل'),t('Burgers','برغر'),t('Wraps & bites','راب ووجبات خفيفة'),t('Drinks','مشروبات'),t('Desserts','حلويات')]
 function browse(){set('');document.getElementById('menu').scrollIntoView()}
 function product(k){return k===5?<div className="pic"><Icon n={8}/></div>:k===1?<div className="pic single p1"/>:<Food id={k}/>}
 const group=[1,1,2,3,2,2,3,3,3,4]
 const advance=v=>select(sequence[(sequence.indexOf(i)+6+v)%6])
 const titles={menu:t('Menu','القائمة'),build:name(id),bag:t('Your bag','سلّتك'),places:t('Our cafés','فروعنا'),region:t('Region','المنطقة'),done:t('Demo complete','اكتملت التجربة')}
 const count=cart.reduce((s,x)=>s+x.q,0)
 const action=k=>k===5?t('Build my wrap','حضّر الراب'):k<2?t('Build my burger','حضّر برغرك'):t('Customise','خصّص طلبك')
 return <>
 <header className={navigationOpen?'navigation-open':''} onBlur={event=>{
   if(!event.currentTarget.contains(event.relatedTarget))setNavigationOpen(false)
 }} onKeyDown={event=>{
   if(event.key==='Escape'&&navigationOpen){
     setNavigationOpen(false)
     event.currentTarget.querySelector('.nav-toggle').focus()
   }
 }}>
 <strong><Art html={burger}/>{t('Bunfolk','بان فولك')}</strong>
 <button className="nav-toggle" aria-label={t('Navigation','التنقل')} aria-expanded={navigationOpen} aria-controls="site-navigation region-control" onClick={()=>setNavigationOpen(open=>!open)}>
   <span aria-hidden="true">{navigationOpen?'×':'☰'}</span>
 </button>
 <nav id="site-navigation" aria-label={t('Main navigation','التنقل الرئيسي')} onClick={()=>setNavigationOpen(false)}><button onClick={event=>{
   if(navigationOpen)event.currentTarget.closest('header').querySelector('.nav-toggle').focus()
   select(0)
   window.scrollTo(0,0)
 }}>{t('Home','الرئيسية')}</button><button onClick={browse}>{titles.menu}</button><button onClick={()=>open(5)}>{t('Wrap bar','ركن الراب')}</button><button onClick={()=>open(0,-1,true)}>{t('Combos','الوجبات')}</button><button onClick={()=>set('places')}>{t('Locations','الفروع')}</button></nav>
 <button id="region-control" className="lang" onClick={()=>{setNavigationOpen(false);set('region')}}>{t('India / EN','قطر / عربي')} ⌄</button>
 <button className="dark" onClick={()=>{setNavigationOpen(false);set('bag')}}><Art html={bag}/>{t('Bag','السلة')}<span key={count}>{count}</span></button></header>
 <main className={'feature item'+i} onClickCapture={e=>{if(swipe.current&&e.detail){e.stopPropagation();swipe.current=false}}} onPointerDown={e=>{swipe.current=false;start.current=[e.clientX,e.clientY]}} onPointerCancel={()=>start.current=null} onPointerUp={e=>{if(!start.current)return;let [x,y]=start.current;start.current=null;let dx=x-e.clientX;if(Math.abs(dx)>Math.max(45,Math.abs(y-e.clientY))){swipe.current=true;advance(Math.sign(dx)*(ar?-1:1))}}}>
 <h1 key={'label'+i}>{name(i)}</h1>
 <div className="orbit">{sequence.slice(0,6).map((k,n)=>{
 const diff=(n-sequence.indexOf(i)+9)%6-3
 const pos=diff*(ar?-1:1)
 return <button key={k} aria-label={name(k)} tabIndex={Math.abs(diff)>1?-1:0} className={'orbitItem at'+pos} onClick={()=>diff?select(k):open(k)}>{product(k)}</button>})}</div>
 <div className="heroInfo"><div key={i}><b>{name(i)}</b><p>{items[i][2+Number(ar)]}</p></div><button className="red" onClick={()=>open(i)}>{action(i)}<span>{cash(price(i))}</span></button></div></main>
 <footer><button className="arrow" onClick={()=>advance(-1)} aria-label={t('Previous','السابق')}>‹</button>{sequence.slice(0,6).map(k=><button key={k} aria-label={name(k)} aria-pressed={k===i} className="thumb" onClick={()=>select(k)}>{product(k)}</button>)}<button className="arrow" onClick={()=>advance(1)} aria-label={t('Next','التالي')}>›</button></footer>
 <section id="menu"><h2>{t('Our menu','قائمة الطعام')}</h2>
 <div className="filters">{categories.map((a,j)=><button key={a} aria-pressed={cat===j} onClick={()=>filter(j)}>{a}</button>)}</div>
 <div className="catalog">{sequence.filter(k=>!cat||cat===group[k]).map(k=><button className="dish" key={k} onClick={()=>open(k)}><div className="plate">{product(k)}</div><h3>{name(k)}</h3><p>{items[k][2+Number(ar)]}</p><div className="cost">{cash(price(k))} <span>{k<2||k===5?t('Build','حضّر'):t('Choose','اختر')} ＋</span></div></button>)}</div></section>
 <section className="visit"><strong><Art html={burger}/>{t('Bunfolk Café','مقهى بان فولك')}</strong><span>{t('Tamil Nadu','تاميل نادو')}</span><span>{t('Qatar','قطر')}</span><button onClick={()=>window.scrollTo(0,0)}>{t('Back to top','إلى الأعلى')} ↑</button></section>
 <dialog ref={dialog} className={page+(page==='build'&&id===5&&!combo?' station':'')} aria-labelledby="title" onCancel={()=>set('')} onClick={e=>{if(e.target===dialog.current)set('')}}>
 <div key={page} className="panel"><button className="close" aria-label={t('Close','إغلاق')} onClick={()=>set('')}>×</button><h2 id="title">{titles[page]}</h2>
 {page==='region'&&[false,true].map(a=><button key={String(a)} className="row" onClick={()=>{lang(a);set('')}}>{a?'قطر · العربية':'India · English'}</button>)}
 {page==='places'&&<><h3>{t('Tenkasi, Tamil Nadu','تينكاسي، تاميل نادو')}</h3><p>{t('Our first café in India.','مقهانا الأول في الهند.')}</p><h3>{t('Qatar','قطر')}</h3><p>{t('Planned location. Opening date to be announced.','نخطط لافتتاح فرع في قطر. سنعلن الموعد لاحقاً.')}</p></>}
 {page==='menu'&&sequence.map(k=><button key={k} className="row" onClick={()=>open(k)}><Food id={k}/>{name(k)}<em>{cash(price(k))}</em></button>)}
 {page==='build'&&<>
 {build&&<div className="tabs"><button aria-pressed={!combo} onClick={()=>pack(false)}>{id===5?t('Fillings','الحشوة'):t('Burger','البرغر')}</button><button aria-pressed={combo} onClick={()=>pack(true)}>{t('Make it a combo','حوّلها إلى وجبة')} {paired?'✓':''}</button></div>}
 <div className="work"><div className={"board type"+id+(combo?' boxed':'')}>
 {combo?<div className="tray"><div className="mainDish"><Food id={id} o={o}/></div>{parts.map((v,n)=>v?<div key={n} className={'meal m'+n}><Icon n={meal[n][4]}/></div>:null)}{!paired&&<span>{t('Choose sides or a drink','اختر طبقاً جانبياً أو مشروباً')}</span>}</div>:drink?<div key={String(closed)+String(o[0])+String(id===3&&o[1])} className={'brew '+(closed?'pour ':'')+(o[0]?'tall':'')}><Food id={id}/>{closed&&<><div className="stream"/><div className="foam"/>{id===7&&<div className="lime tool"/>}{id===6&&<div className="mist">〰</div>}</>}</div>:<Food id={id} o={o} closed={!build||closed}/>}
 {id===5&&!combo&&<div className="spit" key={step}><i className="tool"/><div className="knife"/><i className="tool tool9"/></div>}
 {(id===4||id===9)&&o[0]&&<div className="duplicate"><Food id={id}/></div>}
 {(id>1&&id!==5&&o[1])?<div className="side"><Icon n={id>=6?id===9?26:29:id===2?11:id===3?15:12}/></div>:null}</div>
 {build&&<aside className="receipt"><b>{t('Your selection','اختياراتك')}</b><div>{name(id)} <em>{cash(items[id][4+Number(ar)])}</em></div>{extras[id].map((x,j)=>o[j]?<div key={j}>{x[+ar]} <em>{fee(x)?cash(fee(x)):'✓'}</em></div>:null)}<strong>{t('Total','المجموع')} <em>{cash(price(id,o)*q)}</em></strong></aside>}
 <div className="controls"><div className="line">{combo?t('Sides, dips & one drink','إضافات وصلصات ومشروب واحد'):closed?t('Ready to add','جاهز للإضافة'):id===5?t('Pick a filling and toppings','اختر الحشوة والإضافات'):t('Make it yours','اختر إضافاتك')} <button onClick={()=>{seal(false);edit({...draft,o:defaults[id].map(Boolean),q:1})}}>{t('Reset','إعادة ضبط')}</button></div>
 <div className="grid">{extras[id].map((x,j)=>build&&(j>=offset)!==combo?null:<button key={j} aria-pressed={!!o[j]} onClick={e=>{if(!o[j]&&x[4]!==11&&Element.prototype.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const dest=dialog.current.querySelector('.board').getBoundingClientRect(),chip=e.currentTarget.querySelector('i'),r=chip.getBoundingClientRect()
 const ghost=chip.cloneNode(true)
 ghost.classList.add('toss')
 dialog.current.appendChild(ghost)
 const box=dialog.current.getBoundingClientRect()
 ghost.style.left=r.left-box.left+'px';ghost.style.top=r.top-box.top+dialog.current.scrollTop+'px'
 const x=dest.left+dest.width/2-r.left-20,y=dest.top+dest.height/2-r.top-20
 ghost.animate([{transform:'translate(0,0)'},{transform:'translate('+x*.6+'px,'+(y*.6-55)+'px) rotate(14deg) scale(1.35)'},{transform:'translate('+x+'px,'+y+'px)',opacity:0}],{duration:410,easing:'ease-out'}).onfinish=()=>ghost.remove()
 }toggle(j)}}><Icon n={x[4]}/><span>{x[+ar]}</span><small>{fee(x)?'+ '+cash(fee(x)):t('Included','مشمول')}</small></button>)}</div>
 <div className="summary">{t('Base','الأساس')} {cash(items[id][4+Number(ar)])} · {t('Extras','الإضافات')} {cash(price(id,o)-items[id][4+Number(ar)])}</div></div></div>
 <div className="actions"><button disabled={q===1} onClick={()=>edit({...draft,q:q-1})}>−</button>{q}<button onClick={()=>edit({...draft,q:q+1})}>+</button>
 <button className="red" onClick={add}>{actionLabel} · <span aria-live="polite" key={price(id,o)*q}>{cash(price(id,o)*q)}</span></button></div>
 </>}
 {page==='bag'&&<><div role="status" key={msg+count}>{msg&&'✓ '+msg}</div>
 {cart.map((x,j)=><article key={j}><button className="row" onClick={()=>open(x.id,j)}><Food id={x.id} o={x.o}/>{name(x.id)}<em key={x.q}>{cash(price(x.id,x.o)*x.q)}</em></button>
 <div>{extras[x.id].filter((_,n)=>x.o[n]).map(a=>a[+ar]).join(' · ')}</div>
 <div className="actions"><button onClick={()=>change(j,-1)}>{x.q===1?t('Remove','حذف'):'−'}</button>{x.q}<button onClick={()=>change(j,1)}>+</button><button onClick={()=>open(x.id,j)}>{t('Edit','تعديل')}</button></div></article>)}
 {total?<div className="whatsapp-checkout">
 <button className="red" onClick={placeWhatsAppOrder}>{t('Place Order in WhatsApp','أرسل الطلب عبر واتساب')} <span>{cash(total)}</span></button>
 </div>:<p>{t('Your bag is empty.','سلّتك فارغة.')}</p>}
 <button className="row" onClick={()=>{filter(0);set('menu')}} >+ {t('Browse menu','تصفّح القائمة')}</button></>}
 {page==='done'&&<><div className="done">✓</div><p>{t('No payment taken or order sent.','لم يُخصم أي مبلغ ولم يُرسل أي طلب.')}</p><button className="red" onClick={()=>set('')}>{t('Back to café','العودة للمقهى')}</button></>}
 </div></dialog></>}
async function showReceipt(encoded,root){
 try {
   const [language,...rows]=JSON.parse(atob(encoded))
   if(![0,1].includes(language)||!rows.length||rows.length>40)throw Error()
   const cash=value=>language?value+' ر.ق':'₹'+value
   let total=0
   const lines=rows.map(([id,quantity,...options])=>{
     if(!Number.isInteger(id)||!items[id]||!Number.isInteger(quantity)||quantity<1||quantity>9999||
        options.length!==defaults[id].length||options.some(v=>v!==0&&v!==1))throw Error()
     const selected=extras[id].filter((_,i)=>options[i])
     const subtotal=quantity*(items[id][4+language]+selected.reduce((sum,x)=>sum+x[2+language],0))
     total+=subtotal
     return {quantity,name:items[id][language],options:selected.map(x=>x[language]),subtotal:cash(subtotal)}
   })
   const {orderPdf}=await import('./order-pdf.js')
   const file=orderPdf({
     arabic:!!language,brand:language?'مقهى بان فولك':'Bunfolk Café',
     branch:language?'قطر':'Tenkasi, India',title:language?'طلب شراء':'Order request',
     logoPath:burger.match(/<path d="([^"]+)"/)[1],lines,
     total:(language?'الإجمالي: ':'Total: ')+cash(total)
   })
   const pdf=URL.createObjectURL(file)
   const view=document.createElement('iframe')
   view.title='Order PDF'
   view.src=pdf
   view.style.cssText='width:100%;height:90svh;border:none'
   const link=document.createElement('a')
   link.href=pdf
   link.textContent=language?'فتح ملف الطلب':'Open order PDF'
   root.replaceChildren(link,view)
 } catch {
   root.textContent='Unable to load this order. / تعذّر فتح الطلب'
 }
}
const root=document.getElementById('root')
const order=new URLSearchParams(window.location.search).get('order')
if(order)showReceipt(order,root)
else createRoot(root).render(<App/>)

import './builder.css'
import './cafe.css'
import './studio.css'







