const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let handlers={},nodes={},storage=new Map(),cb
const $=q=>nodes[q]??={focus(){}}
let ctx=vm.createContext({location:{protocol:'file:'},document:{querySelector:$,addEventListener(k,f){handlers[k]=f}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},setTimeout(fn){cb=fn},clearTimeout(){},setInterval(){}})
let run=s=>vm.runInContext(s,ctx)
run(fs.readFileSync('docs/kiosk.html','utf8').split('<script>')[1].split('</script>')[0])
async function scan(value){$('#code').value=value;await $('form').onsubmit({preventDefault(){}});assert.equal($('#code').value,'');return $('output').textContent}
;(async()=>{
assert.equal(run("normalize('lc-ab12CD34')"),'LC-AB12CD34')
assert.equal(run("normalize('../bad')"),null)
let pending
$('form').requestSubmit=()=>pending=$('form').onsubmit({preventDefault(){}})
$('#code').value='0000123456'
handlers.keydown({key:'Enter',preventDefault(){}})
await pending
assert.match($('output').textContent,/Checked in/)
assert.equal($('#who').textContent,'Mika Santos')
assert.equal($('#number').textContent,'LC-1001')
assert.equal($('#initials').textContent,'MS')
assert.equal($('#pass').hidden,false)
run("showPass({name:'Test',id:'LC-12345678',photo:'data:image/jpeg;base64,abc'},Date.now())")
assert.equal($('#face').hidden,false)
cb();assert.equal($('#face').src,'');assert.equal($('#who').textContent,'')
assert.equal($('#pass').hidden,true)
$('#code').value='LC-1001'
handlers.keydown({key:'Tab',preventDefault(){}})
await pending
assert.match($('output').textContent,/Already/)
cb();assert.equal($('output').textContent,'')
assert.match(await scan('1001'),/Already/)
assert.match(await scan('LC-1002'),/front desk/)
assert.match(await scan('x'),/try again/)
assert.equal(run("day(Date.parse('2026-12-21T16:00:00Z'))"),'2026-12-22')
console.log('Kiosk ID, check-in, duplicate, invalid ID, privacy reset and midnight tests passed.')
})()
