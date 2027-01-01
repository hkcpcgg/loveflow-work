const {execFile}=require('child_process'),fs=require('fs');const C={};let n=0,run=0,Q=[];
const go=()=>{while(run<8&&Q.length){const [k,ok]=Q.shift();run++;const f='/tmp/lv'+process.pid+'_'+(++n);execFile('curl',['-sS','-m','40','--retry','3','-o',f,'-w','%{http_code}|%{content_type}|%{redirect_url}',k],(e,o)=>{run--;const [s,t,l]=String(o||'502||').split('|');let b=Buffer.alloc(0);try{b=fs.readFileSync(f);fs.unlinkSync(f)}catch(x){}ok({s:+s||502,t,l,b});go()})}};
module.exports=k=>C[k]=C[k]||new Promise(ok=>{Q.push([k,ok]);go()});
