window.applyBrand=function(settings={}){
 window.clubBrand=settings
 document.body.dataset.accent=settings.accent||'crimson'
 const slot=document.querySelector('.gate small,.portal footer,aside #brand')
 if(!slot)return
 let tag=document.querySelector('.clubTag')
 if(!tag){tag=document.createElement('div');tag.className='clubTag';slot.after(tag)}
 tag.textContent=settings.tagline||'';tag.hidden=!tag.textContent
}
window.watchBrand=(api,db)=>api.onSnapshot(api.doc(db,'settings','brand'),s=>window.applyBrand(s.data()),()=>window.applyBrand())
if(location.protocol==='file:')window.applyBrand(JSON.parse(localStorage.getItem('lc-brand')||'{}'))
