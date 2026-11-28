const fs=require('fs'),crypto=require('crypto');
for(const item of JSON.parse(fs.readFileSync('video-parts.json','utf8'))){fs.writeFileSync(item.output,Buffer.concat(item.parts.map(p=>fs.readFileSync(p))));console.log('Restored',item.output);}
