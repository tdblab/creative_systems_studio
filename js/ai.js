/* Runs the open source AI models on this computer, in the background. Nothing is uploaded.
   The models live in the models folder and are only loaded when a tool needs them. */
'use strict';
S.PK={'engine-js':1,engine:1,listen:4,write:1,join:1,words:1,quiet:1};
{const got={};
S.packPart=(n,i,b)=>{(got[n]=got[n]||[])[i]=b};
const b64=s=>{const q=atob(s),o=new Uint8Array(q.length);for(let i=0;i<q.length;i++)o[i]=q.charCodeAt(i);return o};
const script=src=>new Promise((a,b)=>{const e=document.createElement('script');e.src=src;e.onload=()=>{e.remove();a()};e.onerror=()=>{e.remove();b(new Error('A file from the models folder is missing. Put the whole models folder next to index.html'))};document.head.append(e)});
/* one packed file, still compressed */
S.pack=async(n,on)=>{const N=S.PK[n],p=[];got[n]=[];for(let i=0;i<N;i++){on?.(i/N);await script(`models/${n}-${i+1}.js`);p.push(b64(got[n][i]));got[n][i]=null}delete got[n];on?.(1);const o=new Uint8Array(p.reduce((a,b)=>a+b.length,0));let k=0;for(const b of p){o.set(b,k);k+=b.length}return o};
S.unzip=async u=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())}

/* ---------- the code below runs inside the background worker ---------- */
S.aiWorker=()=>{
const SS={},RAW={};let gpu=null;
const unzip=async u=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
const hasGpu=async()=>{if(gpu===null)try{gpu=!!(navigator.gpu&&await navigator.gpu.requestAdapter())}catch(e){gpu=false}return gpu};
const sess=async(n,g)=>{if(SS[n])return SS[n];const m=RAW[n]=RAW[n]||await unzip(await need(n));const mk=ep=>ort.InferenceSession.create(m,{executionProviders:ep,graphOptimizationLevel:'all',logSeverityLevel:3});let s;if(g&&await hasGpu())try{s=await mk(['webgpu','wasm']);s.gpu=true}catch(e){}if(!s)s=await mk(['wasm']);SS[n]=s;if(!g)delete RAW[n];return s};
/* run on the graphics card, and fall back to the processor if that fails */
const run=async(n,feeds)=>{let s=await sess(n,true);try{const r=await s.run(feeds()),o=r[s.outputNames[0]],d=await o.getData();if(s.gpu&&!Number.isFinite(d[d.length>>1]))throw new Error('bad numbers');return d}catch(e){if(!s.gpu)throw e;gpu=false;delete SS[n];s=await sess(n,false);const r=await s.run(feeds());return r[s.outputNames[0]].data}};
const need=n=>new Promise(r=>{wait[n]=r;postMessage({need:n})}),wait={};
const T=(d,s)=>new ort.Tensor('float32',d,s);
let stop=false;const prog=(v,m)=>postMessage({p:v,m});
const OP={
async listen(o){return listen(o)}};
/* ---------- speech to text: a small English model, trained only on public domain audiobooks ---------- */
/* how strong each of 80 pitch bands is, every 10 ms */
const bands=(()=>{const N=512,W=400,win=Float32Array.from({length:W},(_,i)=>Math.pow(.5-.5*Math.cos(2*Math.PI*i/(W-1)),.85)),mel=f=>1127*Math.log(1+f/700),lo=mel(20),st=(mel(7600)-lo)/81,F=[];for(let m=0;m<80;m++){const w=[],l=lo+m*st,c=l+st,r=c+st;for(let b=0;b<N/2;b++){const x=mel(b*16000/N);if(x>l&&x<r)w.push([b,x<=c?(x-l)/(c-l):(r-x)/(r-c)])}F.push(w)}
 const rev=new Uint16Array(N);for(let i=0;i<N;i++){let r=0;for(let b=0;b<9;b++)if(i&(1<<b))r|=256>>b;rev[i]=r}const cs=new Float32Array(N/2),sn=new Float32Array(N/2);for(let i=0;i<N/2;i++){cs[i]=Math.cos(2*Math.PI*i/N);sn[i]=-Math.sin(2*Math.PI*i/N)}
 return a=>{const T_=Math.floor((a.length+80)/160),o=new Float32Array(T_*80),re=new Float32Array(N),im=new Float32Array(N),x=new Float32Array(W),L=a.length;for(let t=0;t<T_;t++){const s=t*160-120;let mean=0;for(let i=0;i<W;i++){let k=s+i;if(k<0)k=-k-1;if(k>=L)k=2*L-1-k;x[i]=a[k]||0;mean+=x[i]}mean/=W;for(let i=0;i<W;i++)x[i]-=mean;for(let i=W-1;i>0;i--)x[i]-=.97*x[i-1];x[0]-=.97*x[0];re.fill(0);im.fill(0);for(let i=0;i<W;i++)re[rev[i]]=x[i]*win[i];
  for(let n=2;n<=N;n<<=1){const h=n>>1,q=N/n;for(let i=0;i<N;i+=n)for(let j=0;j<h;j++){const c=cs[j*q],d=sn[j*q],u=i+j,v=u+h,p=re[v]*c-im[v]*d,z=re[v]*d+im[v]*c;re[v]=re[u]-p;im[v]=im[u]-z;re[u]+=p;im[u]+=z}}
  for(let m=0;m<80;m++){let v=0;for(const[b,w]of F[m])v+=w*(re[b]*re[b]+im[b]*im[b]);o[t*80+m]=Math.log(Math.max(1.1920929e-7,v))}}return{o,T_}}})();
let words=null;
const listen=async({a})=>{prog(0,'Getting ready');if(!words)words=new TextDecoder().decode(await unzip(await need('words'))).split('\n');const en=await sess('listen',false),de=await sess('write',false),jo=await sess('join',false),SR=16000,L=a.length,W=[];
 /* cut the sound in the quietest places, into pieces of about 15 to 25 seconds */
 const H=320,E=new Float32Array(Math.ceil(L/H));for(let i=0;i<E.length;i++){let s=0;for(let j=i*H;j<Math.min(L,(i+1)*H);j++)s+=a[j]*a[j];E[i]=Math.sqrt(s/H)}const cut=[0];while(L-cut.at(-1)>25*SR){const p=cut.at(-1)/H,f=Math.round(p+12*50),z=Math.round(p+24*50);let b=1e9,k=z;for(let i=f;i<z;i++){let s=0;for(let j=-8;j<=8;j++)s+=E[i+j]||0;if(s<b*.98){b=s;k=i}}cut.push(k*H)}cut.push(L);
 const I=(v,s)=>new ort.Tensor('int64',BigInt64Array.from(v,BigInt),s),dec=new Map(),deco=async(p,q)=>{const k=p*1000+q;let d=dec.get(k);if(!d){d=(await de.run({y:I([p,q],[1,2])})).decoder_out;dec.set(k,d)}return d};
 for(let c=0;c<cut.length-1;c++){prog(cut[c]/L,`Listening: ${Math.round(cut[c]/SR)} of ${Math.round(L/SR)} seconds`);let e=0;for(let i=Math.floor(cut[c]/H);i<cut[c+1]/H;i++)e=Math.max(e,E[i]||0);if(e<.002)continue;const x=new Float32Array(cut[c+1]-cut[c]+SR*.5);x.set(a.subarray(cut[c],cut[c+1]));const f=bands(x),r=await en.run({x:T(f.o,[1,f.T_,80]),x_lens:I([f.T_],[1])}),D=r.encoder_out.dims[2],N=Number(r.encoder_out_lens.data[0]),O=r.encoder_out.data;let p=0,q=0,d=await deco(0,0),same=0;
  for(let t=0;t<N;){const g=(await jo.run({encoder_out:T(O.slice(t*D,(t+1)*D),[1,D]),decoder_out:d})).logit.data;let b=0;for(let i=1;i<g.length;i++)if(g[i]>g[b])b=i;if(b>2&&same<4){W.push([b,cut[c]/SR+t*.04]);p=q;q=b;d=await deco(p,q);same++}else{t++;same=0}}}
 /* pieces of words to words */
 const ws=[];for(const[k,t]of W){const s=words[k],m=/^<0x(..)>$/.exec(s);if(s[0]==='\u2581'||!ws.length)ws.push({t,b:[],e:t});const w=ws.at(-1);w.e=t;if(m)w.b.push(parseInt(m[1],16));else w.b.push(...new TextEncoder().encode(s.replace('\u2581','')))}
 const segs=[];let cur=null;for(const w of ws){const s=new TextDecoder().decode(new Uint8Array(w.b)).trim();if(!s)continue;if(/^[^\p{L}\p{N}]+$/u.test(s)&&cur){cur.w.at(-1)[1]+=s;cur.b=w.e+.1}else{if(!cur||w.t-cur.b>.9)segs.push(cur={a:w.t,b:w.e,w:[]});cur.w.push([w.t,s]);cur.b=w.e+.25}if(/[.!?]["'\u201d\u2019)]*$/.test(cur?.w.at(-1)[1]))cur=null}
 for(const s of segs){s.t=s.w.map(w=>w[1]).join(' ');s.b=Math.min(L/SR,s.b+.15)}return{segs,lang:'en'}};
self.onmessage=async e=>{const m=e.data;if(m.pack){wait[m.pack](m.u);return}try{if(m.wasm){ort.env.wasm.wasmBinary=(await unzip(m.wasm)).buffer;ort.env.wasm.numThreads=1;ort.env.logLevel='error';postMessage({ready:1});return}const r=await OP[m.op](m.a);postMessage({r},r.o?.buffer?[r.o.buffer]:[])}catch(x){postMessage({err:String(x&&x.message||x)})}};
};
{let W=null,q=Promise.resolve(),boot=null;
const NAMES={listen:'the listening part (68 MB)',write:'the writing part',join:'the writing part',words:'the word list',engine:'the engine'};
/* a background worker made from the engine and the code above, in one piece */
const start=async on=>{on(0,'Loading the engine, only needed once');const js=new TextDecoder().decode(await S.unzip(await S.pack('engine-js'))).replaceAll('import.meta.url','self.location.href'),code=js+'\n{'+S.aiWorker.toString().replace(/^[^{]*\{/,'').replace(/\}\s*$/,'')+'\n}',u=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));const w=new Worker(u);await new Promise(async(a,b)=>{w.onerror=e=>b(new Error('The AI engine could not start in this browser'+(e.message?': '+e.message:'')));w.onmessage=e=>e.data.ready?a():b(new Error(e.data.err));const z=await S.pack('engine');w.postMessage({wasm:z},[z.buffer])});return w};
/* S.ai('cutout',{...},{busy}) : one job at a time. Cancel in the busy window stops it at once */
S.ai=(op,a,o={})=>{const job=q.then(async()=>{const on=o.on||((v,m)=>o.busy?.set(v,m));if(!W){boot=boot||start(on);try{W=await boot}finally{boot=null}}const w=W;return await new Promise((res,rej)=>{const iv=setInterval(()=>{if(o.busy?.stop){clearInterval(iv);w.terminate();W=null;rej(Object.assign(new Error('Stopped'),{stopped:true}))}},120),end=()=>clearInterval(iv);w.onerror=e=>{end();w.terminate();W=null;rej(new Error(e.message||'The AI engine stopped'))};w.onmessage=async e=>{const m=e.data;if(m.need){try{on(0,'Loading '+(NAMES[m.need]||m.need)+', only needed once');const u=await S.pack(m.need,v=>on(v,'Loading '+(NAMES[m.need]||m.need)+', only needed once'));if(!o.busy?.stop)w.postMessage({pack:m.need,u},[u.buffer])}catch(x){end();w.terminate();W=null;rej(x)}}else if('p'in m)on(m.p,m.m);else if(m.err){end();rej(new Error(m.err))}else{end();S.aiGpu=m.r.gpu;res(m.r)}};w.postMessage({op,a},o.move||[])})});q=job.catch(()=>{});return job};
/* show a progress window around a job. Cancel is not an error */
S.work=async(title,fn)=>{const b=S.busy(title);try{return await fn(b)}catch(e){if(!e.stopped)throw e;S.toast('Stopped')}finally{b.close()}}}

/* ---------- helpers for the editors ---------- */
/* remove background noise from a voice. ch = channels at 48000 a second */
S.quiet=async(ch,amount,o={})=>{o.on?.(0,'Loading the noise remover, only needed once');let js=new TextDecoder().decode(await S.unzip(S.quiet.p=S.quiet.p||await S.pack('quiet')));js=js.replaceAll('import.meta.url','self.location.href').replace(/export\s*\{([\s\S]*?)\};?\s*$/,(m,l)=>'const Rnnoise='+/(\w+) as Rnnoise/.exec(l)[1]+';');const code=js+`
self.onmessage=async e=>{try{const{ch,k}=e.data,R=await Rnnoise.load(),F=R.frameSize,N=ch[0].length,out=ch.map(()=>new Float32Array(N));for(let c=0;c<ch.length;c++){const S_=R.createDenoiseState(),f=new Float32Array(F);for(let i=0;i<N+F*2;i+=F){for(let j=0;j<F;j++)f[j]=(ch[c][i+j]||0)*32768;S_.processFrame(f);/* the sound comes out two steps late */const s=i-F*2;for(let j=0;j<F;j++)if(s+j>=0&&s+j<N)out[c][s+j]=f[j]/32768*k+ch[c][s+j]*(1-k);if(i%(F*400)===0)postMessage({p:(c+i/N)/ch.length})}S_.destroy()}postMessage({out},out.map(o=>o.buffer))}catch(x){postMessage({err:String(x&&x.message||x)})}}`;
 const w=new Worker(URL.createObjectURL(new Blob([code],{type:'text/javascript'})));try{return await new Promise((a,b)=>{const iv=setInterval(()=>{if(o.busy?.stop){clearInterval(iv);b(Object.assign(new Error('Stopped'),{stopped:true}))}},120);w.onerror=e=>{clearInterval(iv);b(new Error(e.message||'The noise remover could not start'))};w.onmessage=e=>{const m=e.data;if('p'in m)o.on?.(m.p,'Cleaning the sound');else{clearInterval(iv);m.err?b(new Error(m.err)):a(m.out)}};w.postMessage({ch,k:amount})})}finally{w.terminate()}};
