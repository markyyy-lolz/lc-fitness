const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const src=p=>fs.readFileSync('docs/'+p+'.html','utf8').split('<script>')[1].split('</script>')[0]
const nodes={},storage=new Map(),hooks={}
const el=q=>nodes[q]??={focus(){},querySelectorAll(){return []},classList:{toggle(){},contains(){return false}}}
const ctx=vm.createContext({location:{protocol:'file:'},document:{body:el('body'),querySelector:el,addEventListener(){}},navigator:{onLine:true},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},setTimeout(){},clearTimeout(){},setInterval(){},addEventListener(k,f){hooks[k]=f}})
const run=s=>vm.runInContext(s,ctx)
run(src('kiosk'))
const data=new Map(), f={doc:(_,g,i)=>g+'/'+i,getDocFromServer:async ref=>({data:()=>data.get(ref),exists:()=>data.has(ref)}),setDoc:async(ref,v)=>data.set(ref,v),runTransaction:async(_,fn)=>fn({get:f.getDocFromServer,set:fallback,update:(r,v)=>data.set(r,{...data.get(r),...v})})}
function fallback(r,v){data.set(r,v)}
const active='LC-1234ABCD',expired='LC-01234567',at=Date.parse('2026-12-21T02:00Z')
data.set('badges/00001234',{member:active});data.set('validity/'+active,{end:'2026-12-26'});data.set('cards/'+active,{name:'Test Person',photo:''});data.set('validity/'+expired,{end:'2026-12-20'})
;(async()=>{
 let scan=run('startQueue')(f,null,{uid:'kiosk1'})
 let result=await scan('00001234',at)
 assert.equal(result.action,'in');assert.equal(result.name,'Test Person')
 const spoken=[]
 ctx.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
 ctx.speechSynthesis={cancel(){},speak(v){spoken.push(v)}}
 run('scanResult')(result,at);assert.equal(el('#pass').className,'soon')
 assert.equal(spoken[0].text,'Welcome back, Test!')
 assert(spoken[0].pitch>1 && spoken[0].rate>1)
 run('scanResult')({...result,name:'Member'},at)
 assert.equal(spoken[1].text,'Welcome back, Member!')
 run('scanResult')({...result,action:'expired'},at)
 assert.equal(spoken[2].text,'Please see reception.')
 assert.equal(spoken[2].pitch,undefined)
 storage.set('lc-voice','off')
 run('scanResult')(result,at);assert.equal(spoken.length,3)
 storage.delete('lc-voice')
 const played=[]
 ctx.window=ctx
 run(fs.readFileSync('docs/voice-pack.js','utf8'))
 ctx.Audio=class{constructor(src){this.src=src}pause(){} async play(){played.push(this.src)}}
 for(const [action,end,clip] of [['in','2027-01-31','welcome'],['in','2026-12-22','soon'],['out','2026-12-22','bye'],['expired','2026-12-20','expired']]){
  run('scanResult')({...result,action,end},at)
  assert.equal(played.at(-1),ctx.lcAudio[clip])
  assert.match(played.at(-1),/^data:audio\/wav;base64,UklGR/)
 }
 storage.set('lc-voice','off')
 run('scanResult')(result,at)
 assert.equal(played.length,4)
 storage.set('lc-voice','system')
 run('scanResult')(result,at)
 assert.equal(spoken.at(-1).text,'Welcome back, Test!')
 storage.delete('lc-voice')
 await assert.rejects(scan(active,at+9999),/Already/)
 assert.equal((await scan(active,at+10000)).action,'out')
 await assert.rejects(scan(active,at+19999),/10 seconds/)
 const base='visits/2026-12-21-'+active
 for(let i=1;i<=5;i++){
  const t=at+i*20000
  assert.equal((await scan('00001234',t)).action,'in')
  assert.equal(data.get(base+'-'+(t-20000)).out,t-10000)
  assert.equal(data.get(base).at,t)
  assert.equal((await scan(active,t+10000)).action,'out')
 }
 assert.equal([...data.keys()].filter(k=>k.startsWith(base)).length,6)
 assert.equal((await scan(expired,at)).action,'expired')
 ctx.navigator.onLine=false
 assert.equal((await scan(active,at+86400000)).action,'pending')
 assert.equal((await scan(active,at+86420000)).action,'pending')
 assert.equal(data.has('visits/2026-12-22-'+active),false)
 ctx.navigator.onLine=true;hooks.online();await new Promise(setImmediate)
 assert.equal(data.get('visits/2026-12-22-'+active).out,at+86420000)
 assert.equal(storage.get('lc-scans-kiosk1'),'[]')
 data.set('validity/'+active,{end:'2026-12-26',frozen:true})
 await assert.rejects(scan(active,at+86450000),/frozen/)
 const scope=vm.createContext({setInterval(){},document:ctx.document,location:ctx.location,localStorage:ctx.localStorage})
 vm.runInContext(fs.readFileSync('docs/qr.js','utf8'),scope)
 vm.runInContext(src('member'),scope)
 assert.match(el('#root').innerHTML,/Membership QR code/)
 assert.match(el('#root').innerHTML,/CURRENT STREAK/)
 await vm.runInContext("view='progress';updateLog(today(),{kg:66,minutes:35})",scope)
 assert.match(el('#root').innerHTML,/66 kg/)
 assert.match(el('#root').innerHTML,/35 min/)
 await vm.runInContext("updateLog(today(),null)",scope)
 assert.doesNotMatch(el('#root').innerHTML,/66 kg/)
 assert.match(el('#root').innerHTML,/Mika Santos/)
 assert.match(el('#root').innerHTML,/Attendance/)
 await el('#renew').onclick({target:el('#renew')});assert.match(el('#root').innerHTML,/Renewal requested/)
 vm.runInContext("view='payments';render()",scope)
 assert.match(el('#root').innerHTML,/Cash/)
 console.log('Passed tap-in, tap-out, exact cooldown, expiry, badge, offline replay, member card, renewal and history tests.')
})()
