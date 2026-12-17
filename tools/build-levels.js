// Genereert levels vooraf en schrijft ze naar levels/pack-VVVV-TTTT.json (+ levels/index.json).
// Gebruik:  node tools/build-levels.js <van> <tot> [pakketgrootte=50]
// Voorbeeld: node tools/build-levels.js 1 200        -> 4 pakketten van 50 levels
// Vereist Playwright (met Chromium). De levelgenerator uit index.html wordt zelf gebruikt,
// elk level wordt na het genereren nog gecontroleerd (geen overlap, oplossing speelt door tot een leeg bord).
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const [from,to,size]=[+process.argv[2],+process.argv[3],+process.argv[4]||50];
if(!from||!to||to<from){console.error('Gebruik: node tools/build-levels.js <van> <tot> [pakketgrootte]');process.exit(1)}
const root=path.join(__dirname,'..'),out=path.join(root,'levels');
fs.mkdirSync(out,{recursive:true});
const WORKERS=3;
function ser(l){ // draait in de browser
  const g=gen(l),L=g.L;
  // controle: overlap/buiten bord en de oplossing speelt door tot een leeg bord
  const grid=new Set();
  g.st.forEach((s,i)=>L.blocks[i].cells.forEach(([cx,cy])=>{const X=s.x+cx,Y=s.y+cy,k=X+','+Y;
    if(X<0||Y<0||X>=L.W||Y>=L.H||L.walls[Y*L.W+X]||grid.has(k))throw new Error('ongeldig startbord level '+l);grid.add(k)}));
  let s=g.st.map(x=>({...x})),moves=0;
  for(const [i,d] of g.sol){const r=slide(L,s,i,d);if(!r)throw new Error('ongeldige zet level '+l);s[i]={x:r.x,y:r.y,out:r.out,l:r.l};moves++}
  if(!s.every(x=>x.out))throw new Error('oplossing niet leeg level '+l);
  if(L.blocks.length===1&&l>1)throw new Error('noodlevel (generator faalde) level '+l);
  let walls='';for(let i=0;i<L.walls.length;i++)walls+=L.walls[i]?'#':'.';
  return{W:L.W,H:L.H,walls,tmpl:L.tmpl,twin:L.twin?1:0,blocks:L.blocks,gates:L.gates,vaults:L.vaults||[],
    bomb:L.bomb||null,st:g.st.map(q=>[q.x,q.y]),par:g.par};
}
(async()=>{
  const browser=await chromium.launch();
  const levels={};
  const todo=[];for(let l=from;l<=to;l++)todo.push(l);
  const t0=Date.now();let done=0;
  await Promise.all(Array.from({length:WORKERS},async()=>{
    const page=await browser.newPage();
    page.on('pageerror',e=>console.error('pagina-fout:',e.message));
    await page.goto('file://'+path.join(root,'index.html'));
    await page.waitForTimeout(500);
    await page.evaluate(ser.toString().replace(/^function ser/,'window.ser=function'));
    for(;;){
      const l=todo.shift();if(l===undefined)break;
      levels[l]=await page.evaluate(l=>window.ser(l),l);
      if(++done%10===0)console.log(`${done}/${to-from+1} levels (${Math.round((Date.now()-t0)/1000)}s)`);
    }
    await page.close();
  }));
  await browser.close();
  // wegschrijven per pakket
  for(let a=from;a<=to;a+=size){
    const b=Math.min(a+size-1,to),pack={levels:{}};
    for(let l=a;l<=b;l++)pack.levels[l]=levels[l];
    const name=`pack-${String(a).padStart(4,'0')}-${String(b).padStart(4,'0')}.json`;
    fs.writeFileSync(path.join(out,name),JSON.stringify(pack));
    console.log('geschreven:',name);
  }
  // index opnieuw opbouwen uit alle pakketten in de map
  const idx=fs.readdirSync(out).map(f=>f.match(/^pack-(\d+)-(\d+)\.json$/)).filter(Boolean)
    .map(m=>({from:+m[1],to:+m[2],file:m[0]})).sort((x,y)=>x.from-y.from);
  fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(idx));
  console.log('index:',JSON.stringify(idx));
})().catch(e=>{console.error(e);process.exit(1)});
