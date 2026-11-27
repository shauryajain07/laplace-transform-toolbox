import fs from 'node:fs';import katex from 'katex';
const math=s=>katex.renderToString(s,{displayMode:true,throwOnError:true,strict:'error'});
const {data,examples}=JSON.parse(fs.readFileSync('map-data.json'));
const rows=fs.readFileSync('source.md','utf8').split('\n').filter(l=>l.startsWith('| ')&&!l.includes('Tool |'));
const forward=rows.map((r,i)=>{const c=r.split('|').map(x=>x.trim());return[c[1],'forward',c[2].slice(2,-2),c[3],[examples[i][0]],examples[i][1]]});
const nodes=[...forward,...data].map((n,i)=>({id:'n'+i,title:n[0],group:n[1],formula:math(n[2]),use:n[3],example:n[4].map(math),mistake:n[5]}));
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/nodes.json',JSON.stringify(nodes));console.log(nodes.length+' nodes rendered without math errors');
