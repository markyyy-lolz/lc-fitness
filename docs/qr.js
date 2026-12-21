// Version 1-L, byte mode, fixed mask 0. Only the short ASCII membership ID is encoded.
function memberQR(id){
 if(!/^LC-(?:[A-F0-9]{8}|[0-9]{4})$/.test(id))return ''
 const bits=[],append=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push((v>>i)&1)}
 append(4,4);append(id.length,8)
 for(const c of id)append(c.charCodeAt(0),8)
 append(0,4)
 for(let i=0;bits.length<152;i++)append(i%2?17:236,8)
 const ecc=Array(7).fill(0),gen=[127,122,154,164,11,68,117]
 function mul(a,b){let p=0;while(b){if(b&1)p^=a;a=(a<<1)^((a&128)?285:0);b>>=1}return p}
 for(let offset=0;offset<152;offset+=8){
  const f=bits.slice(offset,offset+8).reduce((n,b)=>n*2+b,0)^ecc.shift()
  ecc.push(0);gen.forEach((g,i)=>ecc[i]^=mul(f,g))
 }
 ecc.forEach(b=>append(b,8))
 const grid=Array.from({length:21},()=>Array(21).fill(null))
 for(let i=0;i<21;i++)grid[6][i]=grid[i][6]=1-i%2
 for(const [x,y] of [[3,3],[17,3],[3,17]])for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
  if(grid[y+b]&&x+a>=0&&x+a<21)grid[y+b][x+a]=+[0,1,3].includes(Math.max(Math.abs(a),Math.abs(b)))
 }
 for(let i=0;i<15;i++){
  const bit=(0x77c4>>i)&1
  if(i<8)grid[i<6?i:i+1][8]=grid[8][20-i]=bit
  else grid[8][i===8?7:14-i]=grid[6+i][8]=bit
 }
 grid[13][8]=1
 let k=0,up=true,path=''
 for(let r=20;r>0;r-=2){
  if(r===6)r--
  for(let i=0;i<21;i++)for(let x=r;x>=r-1;x--){
   const y=up?20-i:i
   if(grid[y][x]===null)grid[y][x]=bits[k++]^((x+y)%2===0)
  }
  up=!up
 }
 grid.forEach((row,y)=>row.forEach((v,x)=>{if(v)path+='M'+x+' '+y+'h1v1h-1z'}))
 return '<svg viewBox="-4 -4 29 29" role="img" aria-label="Membership QR code" shape-rendering="crispEdges"><rect x="-4" y="-4" width="29" height="29" fill="white"/><path fill="black" d="'+path+'"/></svg>'
}
