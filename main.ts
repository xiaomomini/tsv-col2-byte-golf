f= require('fs')
n='/input/'+f.readdirSync('/input'),k=z=>z.split('\t')[1]?.replace(/\d+/g,m=>m.padStart(99,0))||'',f.writeFileSync(n.replace(/in/g,'out'),f.readFileSync(n,'utf8').split('\n').sort((a,b)=>(k(a)>k(b))-(k(a)<k(b))).join('\n'))
