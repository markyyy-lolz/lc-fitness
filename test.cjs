const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync('public/index.html','utf8').split('<script>')[1].split('</script>')[0]
let els={},click,store,fields
function el(s){return els[s]??={value:'',innerHTML:'',insertAdjacentHTML(_,html){this.innerHTML+=html},showModal(){},close(){},querySelector:el}}
const c=vm.createContext({document:{querySelector:el,addEventListener(_,f){click=f}},location:{protocol:'file:'},localStorage:{getItem(){return store},setItem(_,v){store=v}},crypto,clearTimeout,setTimeout(){},setInterval(){},FormData:class {constructor(){return Object.entries(fields)}}})
const run=s=>vm.runInContext(s,c)
run(source)
const press=(act,id='')=>click({target:{closest:()=>({dataset:{act,id}})}})
async function submit(d){fields=d;await el('dialog form').onsubmit({preventDefault(){},submitter:{}});return el('.error').textContent}
;(async()=>{
assert.match(el('main').innerHTML,/Gym attendance/)
for(let i=1;i<=4;i++)press('nav',String(i))
press('plan');assert.equal(await submit({name:'Test',price:'100',days:'3'}),'')
el('select[name=plan]').value='P1'
press('add');assert.equal(await submit({name:'Test <X>',phone:'',plan:'P1',method:'Cash'}),'')
let id=run('members[0].id')
assert.equal(run('members[0].end===shift(today(),29)'),true)
press('check');assert.equal(await submit({code:id}),'')
press('check');assert.match(await submit({code:id}),/Already/)
press('check');assert.match(await submit({code:'LC-1020'}),/expired/)
press('renew',id);assert.equal(await submit({plan:'P1',method:'GCash'}),'')
assert.equal(run('members[0].end===shift(today(),59)'),true)
assert.equal(JSON.parse(store).payments.length,22)
assert.equal(run("shift('2028-02-28',1)"),'2028-02-29')
assert.equal(run("dateKey(Date.parse('2026-12-20T16:00Z'))"),'2026-12-21')
assert.match(run('person(members[0])'),/&#60;X&#62;/)
console.log('Passed demo dashboard, navigation, plan, signup, payment, renewal, check-in, duplicate, expiry, dates and escaping.')
})()
