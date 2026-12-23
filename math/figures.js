// Small vector proofs. Each diagram depends on the reader's selection only.
const dot=(x,y,on=true,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${on?"lit":"off"}"/>`
const line=(x,y,u,v,on=true)=>`<path d="M${x} ${y}L${u} ${v}" class="${on?"lit":"off"}"/>`
const text=(x,y,label,on=true)=>`<text x="${x}" y="${y}" class="${on?"lit":"off"}">${label}</text>`
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("")
function sets(mask){
  return series(16,n=>{
    const x=17+n*23,chosen=n===mask
    return (chosen?`<rect x="${x-10}" y="4" width="20" height="90" rx="9"/>`:"")+
      series(4,i=>dot(x,76-i*19,n&(1<<i),4.5))+
      text(x,111,n,chosen)
  })
}
function sequence(which){
  const pattern=[0,0,3,5,7,0,7,5],j=[0,4,8,10,15][which]
  const at=i=>[18+23*i,84-pattern[i%8]*8]
  return series(16,i=>{
    const [x,y]=at(i)
    return (i?line(...at(i-1),x,y,i!==8):"")+dot(x,y,i%8===j%8,i===j?8:5)+text(x,111,i,i%8===j%8)
  })
}
function logic(which){
  const j=[2,4,5,6,12,13][which]
  return series(16,i=>{
    const a=i%2===0,b=[2,3,6].includes(i>>1),x=18+i*23
    return dot(x,16,a)+dot(x,41,b)+line(x,56,x,64,a&&b)+dot(x,79,a&&b)+text(x,111,i,i===j)+
      (i===j?`<rect x="${x-10}" y="3" width="20" height="90" rx="10"/>`:"")
  })
}
function graph(which){
  const n=which+2
  const points=Array.from({length:n},(_,i)=>{
    const a=i*Math.PI*2/n
    return [187+119*Math.sin(a),61-48*Math.cos(a)]
  })
  return series(n,i=>series(i,j=>line(...points[i],...points[j])))+series(n,i=>dot(...points[i],true,7))
}
function orders(which){
  const names=["F","A♭","C"],rest=[0,1,2].filter(i=>i!==which)
  return series(2,i=>{
    const x=39+i*182
    const order=[which,rest[i],rest[1-i]]
    return order.map((note,k)=>{
      const y=71-26*note,u=x+52*k
      return (k?line(u-52,71-26*order[k-1],u,y):"")+dot(u,y,true,k?5:8)+text(u,106,names[note])
    }).join("")
  })
}
function functions(which){
  const src=[2,0,19][which],to=(src+10)%26
  return series(26,i=>text(14+13.8*i,16,String.fromCharCode(65+i),i===src))+
    line(14+13.8*src,25,14+13.8*to,48)+text(14+13.8*to,62,String.fromCharCode(65+to))+
    line(14+13.8*to,69,36+33.7*(to%10),92)+series(10,i=>text(36+33.7*i,109,i,i===to%10))
}
function boolean(which){
  return series(16,i=>{
    const x=18+i*23,n="1101010111101000"[i]==="1"
    return text(x,26,+n,n)+text(x,55,i%2,i%2)+dot(x,88,n&&i%2,6)
  })+`<rect x="${which*92+7}" y="4" width="90" height="102" rx="9"/>`
}
const labels=[
  "All 16 subsets, from the empty set to all four notes. Each column is one subset.",
  "Sixteen attacks. Matching positions in the two cycles light up together.",
  "Top to bottom, the even test, the pair test and their intersection.",
  "Each line represents one unordered pair of vertices.",
  "The same first pitch with two different endings.",
  "Follow the letter through the alphabet shift to its pitch index.",
  "Top to bottom, the source word, odd-position mask and surviving attacks."
]
export function figure(index,value){
  const art=[sets,sequence,logic,graph,orders,functions,boolean][index](value)
  return '<svg viewBox="0 0 380 120">'+art+'</svg><small>'+labels[index]+'</small>'
}
