/* Auditoría de usabilidad en móviles reales (emulados): abre el juego en varios teléfonos con Playwright
   (Chromium para Android, WebKit = motor de Safari para iPhone), en vertical y en horizontal, y deja que el bot de
   tests/auditoria.js lo recorra todo. Después pasa Lighthouse (rendimiento y accesibilidad de Google) y escribe
   el informe en informe/index.html (y un resumen en informe/resumen.md).
   Uso (en GitHub Actions o con Node instalado):
     npm install --no-save playwright axe-core lighthouse
     npx playwright install --with-deps chromium webkit
     node tests/auditoria-movil.js [partidos]
   Variables opcionales: AUD_SOLO=pixel-7,iphone-se (solo esos móviles), AUD_SIN_LIGHTHOUSE=1. */
const fs=require("fs"),path=require("path"),http=require("http"),zlib=require("zlib"),{execFile}=require("child_process");
/* Lighthouse se lanza sin bloquear Node: el servidor de la página corre en este mismo proceso */
const correr=(cmd,args,o)=>new Promise((ok,ko)=>{const p=execFile(cmd,args,o,(e)=>e?ko(e):ok());p.stdout&&p.stdout.pipe(process.stdout);p.stderr&&p.stderr.pipe(process.stderr);});
const root=path.join(__dirname,'..'),out=path.join(root,'informe'),PORT=8137,URL0=`http://127.0.0.1:${PORT}/index.html`;
const pw=require('playwright');
const MOVILES=[
 {id:'iphone-se',nombre:'iPhone SE (pantalla pequeña)',dev:'iPhone SE',motor:'webkit'},
 {id:'iphone-13',nombre:'iPhone 13',dev:'iPhone 13',motor:'webkit'},
 {id:'iphone-13-horizontal',nombre:'iPhone 13 en horizontal',dev:'iPhone 13 landscape',motor:'webkit'},
 {id:'galaxy-s8',nombre:'Samsung Galaxy S8 (Android estrecho)',dev:'Galaxy S8',motor:'chromium'},
 {id:'pixel-7',nombre:'Google Pixel 7',dev:'Pixel 7',motor:'chromium'},
 {id:'pixel-7-horizontal',nombre:'Google Pixel 7 en horizontal',dev:'Pixel 7 landscape',motor:'chromium'},
 {id:'pixel-7-ingles',nombre:'Google Pixel 7 · versión en inglés',dev:'Pixel 7',motor:'chromium',lang:'en'},
 {id:'ipad-mini',nombre:'iPad Mini (tableta)',dev:'iPad Mini',motor:'webkit'}
];
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json',
 '.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary','.woff2':'font/woff2','.ico':'image/x-icon','.mp3':'audio/mpeg','.ogg':'audio/ogg'};
function servidor(){
 return new Promise(ok=>{const s=http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);
  /* los escudos reales solo existen en la copia local: aquí se sirven vacíos (como si no estuvieran) */
  if(/-reales\.js$/.test(p)&&!fs.existsSync(f)){res.writeHead(200,{'Content-Type':MIME['.js']});res.end('');return;}
  if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end('no');return;}
  /* como GitHub Pages: texto comprimido con gzip y caché revalidable */
  const ty=MIME[path.extname(f).toLowerCase()]||'application/octet-stream',h={'Content-Type':ty,'Cache-Control':'no-cache'};
  if(/text|javascript|json|svg|manifest/.test(ty)&&/gzip/.test(req.headers['accept-encoding']||'')){h['Content-Encoding']='gzip';h['Vary']='Accept-Encoding';res.writeHead(200,h);res.end(zlib.gzipSync(fs.readFileSync(f)));return;}
  res.writeHead(200,h);fs.createReadStream(f).pipe(res);
 });s.listen(PORT,'127.0.0.1',()=>ok(s));});
}
const slug=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
async function auditar(m,partidos){
 const br=await pw[m.motor].launch(),dev=pw.devices[m.dev];
 if(!dev)throw new Error('Playwright no conoce el móvil '+m.dev);
 const ctx=await br.newContext({...dev,serviceWorkers:'block',locale:m.lang==='en'?'en-GB':'es-ES'});
 await ctx.addInitScript(l=>{try{localStorage.setItem('estrella_lang',l);localStorage.setItem('estrella_3d','0');localStorage.setItem('estrella_vel','4');}catch(e){}},m.lang||'es');
 const page=await ctx.newPage(),dir=path.join(out,'capturas',m.id),fallos=[];let n=0;
 fs.mkdirSync(dir,{recursive:true});
 page.on('pageerror',e=>fallos.push(String(e&&e.message||e)));
 page.on('requestfailed',r=>{if(!/fonts\.(googleapis|gstatic)|escudos-reales\.js|datos-reales\.js/.test(r.url()))fallos.push('No carga '+r.url().replace(/^https?:\/\/[^/]+/,'')+' ('+(r.failure()&&r.failure().errorText)+')');});
 await page.exposeFunction('__audShot',async nombre=>{const f=String(++n).padStart(2,'0')+'-'+slug(nombre)+'.jpg';await page.screenshot({path:path.join(dir,f),type:'jpeg',quality:55});return 'capturas/'+m.id+'/'+f;});
 const t0=Date.now();await page.goto(URL0,{waitUntil:'load'});
 const carga=await page.evaluate(()=>{const nv=performance.getEntriesByType('navigation')[0]||{},fcp=performance.getEntriesByName('first-contentful-paint')[0];
  return {dom:Math.round(nv.domContentLoadedEventEnd||0),load:Math.round(nv.loadEventEnd||0),fcp:fcp?Math.round(fcp.startTime):null,bytes:performance.getEntriesByType('resource').reduce((a,r)=>a+(r.transferSize||r.encodedBodySize||0),0)};});
 await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 await page.addScriptTag({path:path.join(__dirname,'auditoria.js')});
 page.setDefaultTimeout(0);
 const r=await page.evaluate(o=>window.AUD.run(o),{partidos,axe:true});
 r.movil={id:m.id,nombre:m.nombre,motor:m.motor==='webkit'?'WebKit (Safari)':'Chromium (Chrome)',lang:m.lang||'es'};r.carga=carga;r.fallosPagina=fallos;r.segundos=Math.round((Date.now()-t0)/1000);
 await br.close();return r;
}
async function lighthouse(){
 const res={};
 for(const [k,ff] of [['movil','mobile'],['escritorio','desktop']]){
  const base=path.join(out,'lighthouse-'+k);
  try{
   const args=['lighthouse',URL0,'--output=json','--output=html','--output-path='+base,'--quiet','--only-categories=performance,accessibility,best-practices,seo',
    '--max-wait-for-load=30000','--chrome-flags=--headless=new --no-sandbox --disable-gpu'].concat(ff==='desktop'?['--preset=desktop']:['--form-factor=mobile']);
   const chrome=["/usr/bin/google-chrome","/usr/bin/google-chrome-stable"].find(f=>fs.existsSync(f))||pw.chromium.executablePath();
   await correr(process.platform==="win32"?"npx.cmd":"npx",args,{env:{...process.env,CHROME_PATH:chrome},timeout:300000,maxBuffer:64*1024*1024});
   const j=JSON.parse(fs.readFileSync(base+'.report.json','utf8'));
   res[k]={cat:Object.fromEntries(Object.entries(j.categories).map(([id,c])=>[id,Math.round((c.score||0)*100)])),
    met:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index','interactive'].map(id=>[id,j.audits[id]?j.audits[id].displayValue:''])),
    mejoras:Object.values(j.audits).filter(a=>a.details&&a.details.type==='opportunity'&&a.score!==null&&a.score<0.9).map(a=>({t:a.title,ahorro:a.displayValue||''})).slice(0,8),
    fallos:Object.values(j.audits).filter(a=>a.score===0&&a.scoreDisplayMode==='binary').map(a=>a.title).slice(0,15),
    html:'lighthouse-'+k+'.report.html'};
  }catch(e){res[k]={error:String(e.message||e).slice(0,300)};}
 }
 return res;
}
(async()=>{
 const partidos=+process.argv[2]||3,solo=(process.env.AUD_SOLO||'').split(',').filter(Boolean);
 fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
 const srv=await servidor(),res=[];
 for(const m of MOVILES.filter(x=>!solo.length||solo.includes(x.id))){
  console.log('== '+m.nombre);
  try{const r=await auditar(m,partidos);res.push(r);console.log(`   ${r.screens.length} pantallas, ${r.partidos} partidos, ${r.errores.length} errores, ${r.saltos.length} saltos, ${r.segundos} s`);}
  catch(e){console.log('   FALLO: '+(e.stack||e));res.push({movil:{id:m.id,nombre:m.nombre,motor:m.motor},fallo:String(e.stack||e),screens:[],errores:[],saltos:[],notas:[]});}
  fs.writeFileSync(path.join(out,'resultados.json'),JSON.stringify(res,null,1));
 }
 const lh=process.env.AUD_SIN_LIGHTHOUSE?{}:await lighthouse();
 srv.close();
 const datos={fecha:new Date().toISOString(),commit:process.env.GITHUB_SHA||'',partidos,moviles:res,lighthouse:lh};
 fs.writeFileSync(path.join(out,'resultados.json'),JSON.stringify(datos,null,1));
 const inf=require('./informe.js').escribir(datos,out);
 console.log('\nInforme: informe/index.html · '+inf.resumen);
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,fs.readFileSync(path.join(out,'resumen.md'),'utf8'));
})().catch(e=>{console.error(e);process.exit(1);});
