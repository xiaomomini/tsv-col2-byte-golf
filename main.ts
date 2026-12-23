const fs=require('fs'),i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output',f=fs.readdirSync(i)[0],r=fs.readFileSync(i+'/'+f,'utf8').split('\n').slice(0,-1);
fs.writeFileSync(o+'/'+f.replace('.in','.out'),r.map(x=>[x.split('\t')[1].replace(/\d+/g,n=>n.padStart(100,'0')),x]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(x=>x[1]).join('\n')+'\n');
