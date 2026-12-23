f=require('fs')
q=f.readdirSync('/input')[0]
r=(f.readFileSync('/input/'+q)+'').split('\n')
r.pop()
k=x=>x.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0))
r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b))
f.writeFileSync('/output/'+q.slice(0,-2)+'out',r.join('\n')+'\n')