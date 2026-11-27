const fs=require('fs'),path=require('path'),cp=require('child_process');
const src=path.resolve('../ai-film-portfolio/dist');
const ff='C:/Users/29641/AppData/Local/JianyingPro/Apps/11.7.0.14652/ffmpeg.exe';
fs.mkdirSync('site/assets',{recursive:true});
for(const f of fs.readdirSync(src)) if(fs.statSync(path.join(src,f)).isFile()) fs.copyFileSync(path.join(src,f),path.join('site',f));
const audit=JSON.parse(fs.readFileSync('../ai-film-portfolio/asset-cleanup-audit.json','utf8'));
for(const f of audit.used){
 const input=path.join(src,'assets',f),out=path.join('site/assets',f);
 if(!f.endsWith('.mp4')) {fs.copyFileSync(input,out);continue;}
 const rate=f.includes('-480.')?'1400k':f.includes('-720.')?'2800k':'5000k';
 cp.execFileSync(ff,['-hide_banner','-loglevel','error','-y','-i',input,'-c:v','h264_nvenc','-preset','p5','-b:v',rate,'-maxrate',rate,'-bufsize','10000k','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',out],{stdio:'inherit'});
 console.log(f,fs.statSync(out).size);
}
fs.writeFileSync('site/.nojekyll','');
const files=fs.readdirSync('site/assets');const total=files.reduce((s,f)=>s+fs.statSync(path.join('site/assets',f)).size,0);
if(total>950000000)throw Error('Site too large');
for(const f of files)if(fs.statSync(path.join('site/assets',f)).size>99000000)throw Error('Asset too large: '+f);
console.log('Verified assets:',files.length,'Bytes:',total);
