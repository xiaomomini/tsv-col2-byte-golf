let e=require('node:fs')
p='/input/'+e.readdirSync('/input')[0],h=s=>s.split('\t')[1]?.replace(/\d+/g,t=>t.padStart(99,'0')),e.writeFileSync(p.replace(/in/g,'out'),e.readFileSync(p,'utf8').split('\n').sort((x,y)=>h(x)<h(y)?-1:+(h(x)>h(y))).join('\n'))
