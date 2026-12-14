// How often do the old rule and the new rule end up differently?
// Runs the dealing and rule code taken straight from index.html over many deals.
// Usage: node check-rules.js [number of deals, default 5000]
const fs=require('fs'),path=require('path');global.window={};require(path.join(__dirname,'data.js'));
const h=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const grab=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw new Error('not found: '+a);return h.slice(i,j)};
eval("const D=window.CARDS;"+grab("const PBUILD=","\n")+"\n"+grab("const CITY=","\n")+"\n"+grab("function rng(","\n")+"\n"+grab("const can=","\n")+"\n"+grab("function nearCity","\n")+"\n"+grab("function deal(seed){","function used(R)")+grab("const sum=","\n")+`
const gw=v=>+(v/1000).toFixed(1),N=+process.argv[2]||5000;let same=0,more=0,less=0,a0=0,a1=0,b0=0,b1=0;
for(let s=1;s<=N;s++){const Rs=deal(s),
  A=Rs.map(R=>botPick(R,(x,y)=>x.year-y.year||x.q-y.q,true)).flat(),B=Rs.map(R=>botPick(R,(x,y)=>x.st-y.st||x.year-y.year||x.q-y.q)).flat(),
  a=[sum(A,c=>c.built),sum(A,c=>!c.built)],b=[sum(B,c=>c.built),sum(B,c=>!c.built)];
  if(gw(a[0])===gw(b[0])&&gw(a[1])===gw(b[1]))same++;if(gw(b[0])>gw(a[0]))more++;if(gw(a[0])>gw(b[0]))less++;a0+=a[0];a1+=a[1];b0+=b[0];b1+=b[1]}
const p=x=>(100*x/N).toFixed(0)+'%',g=x=>(x/N/1000).toFixed(2)+' GW';
console.log('deals: '+N);
console.log('new rule connects more than the old rule: '+p(more)+', less: '+p(less)+', the same: '+p(N-more-less));
console.log('both figures identical for the two rules: '+p(same));
console.log('average old rule: '+g(a0)+' connected, '+g(a1)+' left empty');
console.log('average new rule: '+g(b0)+' connected, '+g(b1)+' left empty');`);
