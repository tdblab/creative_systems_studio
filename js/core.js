/* Studio core: small helpers, dialogs, menus, history, file writers. Shared by all three editors through window.S */
'use strict';
const S={mode:'',ed:{},menus:{}};
S.$=(s,r=document)=>r.querySelector(s);
S.$$=(s,r=document)=>[...r.querySelectorAll(s)];
S.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
S.lerp=(a,b,t)=>a+(b-a)*t;
S.uid=()=>Math.random().toString(36).slice(2,10);
S.r2=n=>+(+n).toFixed(2);
S.copy=o=>o===undefined?undefined:JSON.parse(JSON.stringify(o));
S.h=(tag,props,...kids)=>{const e=document.createElement(tag);for(const k in props||{}){const v=props[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='style'&&typeof v==='object')Object.assign(e.style,v);else if(k==='data')Object.assign(e.dataset,v);else if(k.startsWith('on'))e[k]=v;else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v===true?'':v)}
 for(const c of kids.flat(9))if(c!=null&&c!==false)e.append(c);return e};
S.canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
S.clone=c=>{const n=S.canvas(c.width,c.height);n.getContext('2d').drawImage(c,0,0);return n};
S.rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
S.hex=(r,g,b)=>'#'+[r,g,b].map(v=>S.clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
S.toast=(m,act,fn)=>{const t=S.$('#toast');t.textContent=m;if(act)t.append(S.h('button',{onclick:()=>{t.classList.remove('on');fn()}},act));t.classList.add('on');clearTimeout(S.toast.h);S.toast.h=setTimeout(()=>t.classList.remove('on'),act?12000:3000)};
S.img=src=>new Promise((a,b)=>{const i=new Image();i.onload=()=>a(i);i.onerror=()=>b(new Error('This picture could not be read'));i.src=src});
S.dataURL=f=>new Promise((a,b)=>{const r=new FileReader();r.onload=()=>a(r.result);r.onerror=b;r.readAsDataURL(f)});
S.blob=(c,type='image/png',q)=>new Promise(r=>c.toBlob(r,type,q));
S.pick=(accept,multi)=>new Promise(r=>{const i=S.h('input',{type:'file',accept,multiple:!!multi});i.onchange=()=>r([...i.files]);i.click()});
S.pause=()=>new Promise(r=>setTimeout(r));
S.base=n=>String(n||'untitled').replace(/\.[^.]+$/,'');

/* ---- saving ---- */
S.dl=null;(async()=>{try{S.dl=await window.claude?.use?.('downloads')||null}catch(e){}})();
S.save=async(blob,name)=>{
 name=name.replace(/[^\p{L}\p{N} ._-]+/gu,'').trim()||'file';
 if(S.dl){try{await S.dl.save({filename:name,data:blob});S.toast('Saved '+name)}catch(e){S.toast('Not saved: '+(e?.message||'cancelled'),'Try again',()=>S.save(blob,name))}return}
 if(window.claude?.use){return S.toast('Saving is not ready yet.','Save now',()=>S.save(blob,name))}
 const u=URL.createObjectURL(blob),a=S.h('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);S.toast('Saved '+name+' to your downloads')};

/* ---- icons (drawn for this app) ---- */
S.I={part:'M4 6.500C4 5 5 4 6.500 4H13c1.500 0 2.500 1 2.500 2.500V9M4 6.500V13c0 1.500 1 2.500 2.500 2.500H9M11.500 11.500l3 9 1.800-3.700 3.700-1.800z',move:'M12 3v18M3 12h18M9.5 5.5L12 3l2.5 2.5M9.5 18.5L12 21l2.5-2.5M5.5 9.5L3 12l2.5 2.5M18.5 9.5L21 12l-2.5 2.5',marquee:'M4 8V4h4M12 4h2M18 4h2v4M20 12v2M20 18v2h-4M12 20h-2M6 20H4v-4M4 12v-1',emarquee:'M12 4a8 8 0 0 1 3 .6M18.5 7.5A8 8 0 0 1 20 12M19 16a8 8 0 0 1-3 3M12 20a8 8 0 0 1-4-1M5 16a8 8 0 0 1-1-4M5 8a8 8 0 0 1 3-3',lasso:'M12 4c5 0 9 2.500 9 6s-4 6-9 6-9-2.500-9-6 4-6 9-6zM7 15c-2 1-2 4 0 4s2 2 0 3',poly:'M4 18L7 5l12 3-4 6 5 5z',wand:'M5 20L15 10M17 3v4M15 5h4M20 10v3M18.500 11.500h3M10 4v2M9 5h2',crop:'M7 2v15h15M2 7h15v15',brush:'M4 20c3.500 0 5-1.500 5-4a2.500 2.500 0 0 0-2.500-2.500C4 13.500 4 17 4 20zM9.500 12.500L20 3',eraser:'M9 20h11M4 14.500L13.500 5l6 6L11 20H9z',fill:'M4 11l7-7 7 7-7 7zM20 15c1 1.500 1.500 2.300 1.500 3.200a1.500 1.500 0 0 1-3 0c0-.9.5-1.700 1.500-3.200z',gradient:'M4 5h16v14H4zM8 5v14M11 5v14M13 5v14',pick:'M14 5l5 5M16.500 7.500L8 16l-4 4M12 7l5 5M17 3l4 4-3 2-3-3z',text:'M5 7V4h14v3M12 4v16M9 20h6',stamp:'M9 13c0-3-2-4-2-6a5 5 0 0 1 10 0c0 2-2 3-2 6h4v4H5v-4zM5 21h14',heal:'M4 14L14 4a4 4 0 0 1 6 6L10 20a4 4 0 0 1-6-6zM9 9l6 6M12 12h.01',dodge:'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM14.500 14.500L21 21',smudge:'M8 21c-3-3-4-6-3-9l2 1V5a1.500 1.500 0 0 1 3 0v6l7 1c2 .5 2 3 1 5l-2 4z',shape:'M3 10h10v10H3zM15 4a5 5 0 1 1 0 10',hand:'M8 13V6a1.500 1.500 0 0 1 3 0v5M11 10V4.500a1.500 1.500 0 0 1 3 0V11M14 10V6a1.500 1.500 0 0 1 3 0v8c0 4-2 7-6 7-3 0-4.500-2-7-6 0 0-1-2 1-2 1 0 2 1 3 2',zoom:'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500L21 21M8 10.500h5M10.500 8v5',
 arrow:'M5 3l14 8-6.500 1.800L10 19z',node:'M5 3l13 8-6 1.500L9.500 18zM15 16h5v5h-5z',rect:'M4 6h16v12H4z',ellipse:'M12 6c5 0 8.500 2.700 8.500 6s-3.500 6-8.500 6-8.500-2.700-8.500-6S7 6 12 6z',polygon:'M12 3l8 6-3 10H7L4 9z',star:'M12 3l2.700 6 6.300.6-4.800 4.300 1.500 6.300L12 17l-5.700 3.200 1.500-6.300L3 9.600 9.300 9z',line:'M4 20L20 4',arrowl:'M4 20L20 4M12 4h8v8',spiral:'M12 12c0-1 1.500-1 2 0 .8 2-1 4-3 3.500-3-.5-4-4-2.500-6.500C10.500 6 15 6 17 9c2.500 4 0 9-5 10-6 1-10-4-9-9',pen:'M12 3l5 9-5 9-5-9zM12 12h.01M12 12v9',pencil:'M4 20l1.200-4.800L16 4.400l3.600 3.600L8.800 18.800z',blob:'M4 17C6 9 9 15 12 10s6-6 8-3-3 6-6 8-9 6-10 2z',scissors:'M6 4a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM8 8l12 10M8 16L20 6',artboard:'M7 3v18M17 3v18M3 7h18M3 17h18',scale:'M4 17h16M4 13v8M20 13v8M9 9h6',measure:'M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',off:'M3 3l18 18M6 7c-2.500 2-4 5-4 5s4 7 10 7c1.500 0 3-.4 4-1M10 5c7-1 12 7 12 7l-2 3',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',unlock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 7-2.500',sound:'M4 9v6h4l5 4V5L8 9zM16 9c1.500 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11',mute:'M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6',
 al:'M4 3v18M8 7h12M8 15h7',ac:'M12 3v18M5 7h14M8 15h8',ar:'M20 3v18M4 7h12M9 15h7',at:'M3 4h18M7 8v12M15 8v7',am:'M3 12h18M7 5v14M15 8v8',ab:'M3 20h18M7 4v12M15 9v7',dh:'M4 3v18M20 3v18M10 7h4v10h-4z',dv:'M3 4h18M3 20h18M7 10h10v4H7z',un:'M4 4h11v5h5v11H9v-5H4z',sb:'M4 4h11v5H9v6H4zM15 9h5v11H9v-5',is:'M4 4h11v11H4zM9 9h11v11H9zM9 9h6v6H9z',ex:'M4 4h11v11H4zM9 9h11v11H9zM10 14l4-4',flip:'M12 3v18M9 7L4 17h5zM15 7l5 10h-5z',flipd:'M3 12h18M7 9L17 4v5zM7 15l10 5v-5z',up:'M12 20V5M6 11l6-6 6 6',down:'M12 4v15M6 13l6 6 6-6',dv2:'M4 4h11v11H4zM9 9h11v11H9z'};
S.ic=n=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','ic');s.setAttribute('viewBox','0 0 24 24');const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',S.I[n]||'');s.append(p);return s};

/* ---- panel controls ---- */
const {h}=S;
/* slider: o={l,min,max,step,v,d(default),in(value),done(),start()} */
S.sl=o=>{const st=o.step||1,fx=st>=1?0:st>=.1?1:2,clean=v=>+(+v).toFixed(fx);let on=false;const go=()=>{if(!on){on=true;o.start?.()}},end=()=>{if(on){on=false;o.done?.()}};
 const r=h('input',{type:'range',min:o.min,max:o.max,step:st,'aria-label':o.l}),n=h('input',{type:'number',min:o.nmin??o.min,max:o.nmax??o.max,step:st,'aria-label':o.l+' value'});r.value=o.v;n.value=clean(o.v);
 r.oninput=()=>{go();n.value=clean(r.value);o.in(+r.value)};r.onchange=end;
 n.onchange=()=>{go();const v=S.clamp(+n.value||0,+n.min,+n.max);n.value=clean(v);r.value=v;o.in(v);end()};
 const lab=h('span',{title:'Double-click to reset',ondblclick:()=>{go();r.value=o.d??0;n.value=clean(r.value);o.in(+r.value);end()}},o.l,S.hq(o.l));
 const e=h('div',{class:'fl'},lab,r,n);e.set=v=>{if(document.activeElement!==n)n.value=clean(v);r.value=v};return e};
S.kv=(l,...c)=>h('div',{class:'kv'},h('span',{},l,S.hq(l)),h('div',{},c));
S.sel=(opts,v,fn)=>{const s=h('select',{onchange:()=>fn(s.value)},opts.map(o=>{const[a,b]=Array.isArray(o)?o:[o,o];return h('option',{value:a},b)}));s.value=v;return s};
S.num=(v,fn,o={})=>{const i=h('input',{type:'number',value:S.r2(v),step:o.step||1,title:o.t||'',min:o.min??'',onchange:()=>fn(+i.value||0)});return i};
S.col=(v,fn,done,t)=>{const i=h('input',{type:'color',value:v,title:t||'Color',oninput:()=>fn(i.value),onchange:()=>done?.(i.value)});return i};
S.chk=(l,v,fn)=>{const i=h('input',{type:'checkbox',checked:!!v,onchange:()=>fn(i.checked)});return h('label',{class:'row n',style:{gap:'6px',color:'var(--mute)'}},h('span',{class:'n'},i),h('span',{},l,S.hq(l)))};
S.bt=(l,fn,o={})=>h('button',{onclick:fn,title:o.t||'',class:o.c||'',disabled:o.dis},o.ic?S.ic(o.ic):null,o.ic?null:l,o.ic?null:S.hq(l));
S.gr=(n,...b)=>{const e=h('div',{class:'gr'},b);e.style.setProperty('--n',n);return e};
S.panel=(title,open=true)=>{const b=h('div'),e=h('details',{class:'pn',open},h('summary',{},title),b);e.body=b;e.fill=(...c)=>{b.replaceChildren(...c.flat(9).filter(x=>x!=null&&x!==false))};return e};
S.SW=['#000000','#444444','#888888','#cccccc','#ffffff','#e63946','#f77f00','#ffd23f','#2a9d4b','#1d9bf0','#3a4ed5','#8338ec','#ff5da2','#7a4a2b','#e69f00','#56b4e9','#009e73','#f0e442','#0072b2','#d55e00','#cc79a7'];
S.swatches=fn=>h('div',{class:'sw'},S.SW.map((c,i)=>h('button',{style:{background:c},title:c+(i>13?' (safe for color-blind readers)':''),onclick:()=>fn(c)})));
/* gradient stops editor. stops=[{o:0..1,c:'#rrggbb',a:0..1}] */
S.gcss=(st,dir='to right')=>`linear-gradient(${dir},${[...st].sort((a,b)=>a.o-b.o).map(s=>{const[r,g,b]=S.rgb(s.c);return`rgba(${r},${g},${b},${s.a??1}) ${s.o*100}%`}).join()})`;
S.gradEd=(stops,on,done)=>{let k=0;const bar=h('div',{class:'gbar',title:'Click to add a color'}),ctl=h('div'),box=h('div',{},bar,ctl);
 const draw=()=>{bar.style.background=S.gcss(stops)+',#999';bar.replaceChildren(...stops.map((s,i)=>{const d=h('i',{class:i===k?'on':'',style:{left:s.o*100+'%',background:s.c}});d.onpointerdown=e=>{e.stopPropagation();k=i;draw();const r=bar.getBoundingClientRect(),mv=ev=>{s.o=S.clamp((ev.clientX-r.left)/r.width,0,1);bar.children[i].style.left=s.o*100+'%';bar.style.background=S.gcss(stops);on()},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);done?.()};addEventListener('pointermove',mv);addEventListener('pointerup',up)};return d}));
  const s=stops[k];ctl.replaceChildren(h('div',{class:'row'},h('span',{class:'n'},S.col(s.c,v=>{s.c=v;on();bar.style.background=S.gcss(stops);bar.children[k].style.background=v},()=>done?.())),S.bt('Remove color',()=>{if(stops.length>2){stops.splice(k,1);k=0;on();done?.();draw()}},{dis:stops.length<3}),S.bt('Reverse',()=>{stops.forEach(s=>s.o=1-s.o);on();done?.();draw()})),S.sl({l:'See-through',min:0,max:1,step:.01,v:1-(s.a??1),in:v=>{s.a=1-v;on();bar.style.background=S.gcss(stops)},done}))};
 bar.onpointerdown=e=>{const r=bar.getBoundingClientRect(),o=S.clamp((e.clientX-r.left)/r.width,0,1);stops.push({o,c:S.gradAt(stops,o).c,a:1});k=stops.length-1;on();done?.();draw()};draw();return box};
S.gradAt=(stops,o)=>{const s=[...stops].sort((a,b)=>a.o-b.o);if(o<=s[0].o)return{...s[0]};for(let i=1;i<s.length;i++)if(o<=s[i].o){const a=s[i-1],b=s[i],t=(o-a.o)/((b.o-a.o)||1),x=S.rgb(a.c),y=S.rgb(b.c);return{o,c:S.hex(...x.map((v,j)=>S.lerp(v,y[j],t))),a:S.lerp(a.a??1,b.a??1,t)}}return{...s[s.length-1]}};
S.GRADS=[['#000000','#ffffff'],['#1d2671','#c33764'],['#ff512f','#f09819'],['#0f9b8e','#c6f68d'],['#141e30','#4b8bbe','#f6d365'],['#440154','#3b528b','#21918c','#5ec962','#fde725'],['#0d0887','#7e03a8','#cc4778','#f89540','#f0f921'],['#2166ac','#f7f7f7','#b2182b'],['#ff5da2','#8338ec','#1d9bf0']].map(a=>a.map((c,i)=>({o:i/(a.length-1),c,a:1})));
S.gradPresets=fn=>h('div',{class:'sw'},S.GRADS.map(g=>h('button',{style:{background:S.gcss(g),width:'36px'},title:'Use this gradient',onclick:()=>fn(S.copy(g))})));

/* ---- dialogs ---- */
S.dlg=(title,body,o={})=>{const sh=o.shade?h('div',{class:'shade'}):null,close=()=>{d.remove();sh?.remove();S.dlgs=S.dlgs.filter(x=>x!==api);removeEventListener('resize',place)},
 ok=async()=>{const r=await o.ok?.();if(r!==false)close()},cancel=()=>{o.cancel?.();close()};
 const hd=h('header',{},title),d=h('div',{class:'dlg'+(o.wide?' wide':''),role:'dialog','aria-label':title},hd,h('div',{class:'bd'},body),h('footer',{},o.extra||null,o.ok?h('button',{onclick:cancel},o.no||'Cancel'):null,h('button',{class:'pri',onclick:o.ok?ok:cancel},o.yes||(o.ok?'OK':'Close'))));
 if(sh)document.body.append(sh);document.body.append(d);
 const place=()=>{const r=d.getBoundingClientRect();d.style.left=(o.side?Math.max(8,innerWidth-r.width-310):Math.max(8,(innerWidth-r.width)/2))+'px';d.style.top=(o.side?96:Math.max(54,(innerHeight-r.height)/2.4))+'px'};place();
 hd.onpointerdown=e=>{const r=d.getBoundingClientRect(),ox=e.clientX-r.left,oy=e.clientY-r.top;hd.setPointerCapture(e.pointerId);hd.onpointermove=v=>{d.style.left=S.clamp(v.clientX-ox,-200,innerWidth-80)+'px';d.style.top=S.clamp(v.clientY-oy,0,innerHeight-40)+'px'};hd.onpointerup=()=>hd.onpointermove=null};
 const api={ok,cancel,close,el:d,place};S.dlgs.push(api);{const i=d.querySelector('.bd input:not([type=range]):not([type=color]),.bd textarea');if(i&&!o.nofocus){i.focus();i.select?.()}}return api};
S.dlgs=[];
/* ask: quick form. fields {k,l,t:'num|range|sel|color|text|area|chk|note',v,min,max,step,o} */
S.ask=(title,fields,ok,live,o={})=>{const v={},els={};const body=h('div');const chg=()=>live?.(v,els);
 for(const f of fields){if(f.t==='note'){body.append(h('p',{class:'hint'},f.l));continue}v[f.k]=S.copy(f.v);const set=x=>{v[f.k]=x;f.on?.(x,v,els);chg()};let e;
  if(f.t==='range')e=S.sl({l:f.l,min:f.min,max:f.max,step:f.step,v:f.v,d:f.d??f.v,in:set});
  else if(f.t==='grad'){e=h('div',{},h('div',{class:'sub'},f.l),S.gradEd(v[f.k],chg))}
  else{let c;if(f.t==='sel')c=S.sel(f.o,f.v,set);else if(f.t==='color')c=S.col(f.v,set);else if(f.t==='area'){c=h('textarea',{value:f.v,rows:f.rows||4,oninput:()=>set(c.value)})}else if(f.t==='chk'){c=h('input',{type:'checkbox',checked:f.v,onchange:()=>set(c.checked)})}else if(f.t==='text'){c=h('input',{type:'text',value:f.v,oninput:()=>set(c.value)})}else{c=h('input',{type:'number',value:f.v,step:f.step||'any',oninput:()=>set(S.clamp(+c.value||0,f.min??-1e9,f.max??1e9))})}e=S.kv(f.l,c);e.ctl=c;e.set=x=>{v[f.k]=x;if(document.activeElement!==c)c.value=x}}
  els[f.k]=e;body.append(e)}
 const d=S.dlg(title,body,{ok:()=>ok(v),yes:o.yes,cancel:o.cancel,side:o.side,wide:o.wide,extra:o.extra,shade:!o.side});if(live)chg();return{...d,v,els,chg}};
S.confirm=(title,text,yes,fn)=>S.dlg(title,h('p',{class:'hint'},text),{ok:fn,yes,shade:true});
S.busy=(title)=>{let stop=false;const p=h('progress',{max:1,value:0}),t=h('p',{class:'hint'},'Starting');const d=S.dlg(title,h('div',{},p,t),{shade:true,no:'',cancel:()=>stop=true});d.el.querySelector('footer button').textContent='Cancel';return{set:(v,m)=>{p.value=v;if(m)t.textContent=m},get stop(){return stop},close:d.close}};

/* ---- menus ---- */
S.closeMenu=()=>{S.$$('.menu').forEach(m=>m.remove());S.$$('#menubar button').forEach(b=>b.classList.remove('on'))};
S.popup=(items,x,y)=>{S.closeMenu();const m=h('div',{class:'menu'},items.filter(Boolean).map(it=>{if(it==='-')return h('hr');if(typeof it==='string')return h('h6',{},it,S.hq(it));const[l,k,fn,en]=it;return h('button',{disabled:en?!en():false,onclick:()=>{S.closeMenu();S.run(fn)}},h('span',{},typeof l==='function'?l():l,S.hq(typeof l==='function'?l().replace(/^\u2713 /,''):l)),h('kbd',{},k||''))}));document.body.append(m);const r=m.getBoundingClientRect();m.style.left=S.clamp(x,4,innerWidth-r.width-6)+'px';m.style.top=S.clamp(y,4,Math.max(4,innerHeight-r.height-6))+'px';return m};
S.run=async fn=>{try{await fn()}catch(e){console.error(e);S.toast('That did not work: '+(e.message||e))}};
S.drawMenus=()=>{const bar=S.$('#menubar');bar.replaceChildren(...(S.menus[S.mode]||[]).map(([n,items])=>{const b=h('button',{},n);const op=()=>{const r=b.getBoundingClientRect();S.popup(typeof items==='function'?items():items,r.left,r.bottom+2);b.classList.add('on')};b.onpointerdown=e=>{e.stopPropagation();const was=b.classList.contains('on');S.closeMenu();if(!was)op()};b.onclick=e=>{if(!e.detail)op()};b.onpointerenter=()=>{if(S.$('.menu')&&S.$('#menubar .on')&&!b.classList.contains('on'))op()};return b}))};
addEventListener('pointerdown',e=>{if(!e.target.closest('.menu'))S.closeMenu()});
S.allCmds=()=>(S.menus[S.mode]||[]).flatMap(([n,it])=>(typeof it==='function'?it():it).filter(x=>Array.isArray(x)).map(x=>({g:n,l:typeof x[0]==='function'?x[0]():x[0],k:x[1],fn:x[2],en:x[3]})));
S.palette=()=>{const inp=h('input',{type:'search',placeholder:'Type what you want to do'}),lst=h('div',{class:'lst'});let hit=[],k=0;const all=S.allCmds();const draw=()=>{const q=inp.value.toLowerCase().split(/\s+/).filter(Boolean);hit=all.filter(c=>q.every(w=>(c.g+' '+c.l).toLowerCase().includes(w))).slice(0,60);k=S.clamp(k,0,hit.length-1);lst.replaceChildren(...hit.map((c,i)=>h('div',{class:'li'+(i===k?' on':''),onclick:()=>{d.close();S.run(c.fn)}},h('span',{class:'nm',style:{whiteSpace:'normal'}},c.l,S.HELP[c.l]?h('small',{style:{display:'block'}},S.HELP[c.l]):null),h('small',{},c.g+(c.k?'  '+c.k:'')))))};
 inp.oninput=()=>{k=0;draw()};inp.onkeydown=e=>{if(e.key==='ArrowDown'){k++;draw();e.preventDefault()}else if(e.key==='ArrowUp'){k--;draw();e.preventDefault()}else if(e.key==='Enter'&&hit[k]){e.preventDefault();e.stopPropagation();d.close();S.run(hit[k].fn)}};
 const d=S.dlg('Find a command',h('div',{},inp,lst),{shade:true});draw();d.place()};
S.matchKey=(k,e)=>{if(!k)return false;const p=k.split('+'),key=p.pop()||'+',c=p.includes('Ctrl'),s=p.includes('Shift'),a=p.includes('Alt');if(c!==(e.ctrlKey||e.metaKey)||a!==e.altKey)return false;const ek=e.key.length===1?e.key.toLowerCase():e.key;const kk=({Del:'Delete',Esc:'Escape',Space:' '}[key]||key);const same=(kk.length===1?kk.toLowerCase():kk)===ek||(/^[A-Z]$/.test(key)&&e.code==='Key'+key)||(/^\d$/.test(key)&&e.code==='Digit'+key);return same&&(s===e.shiftKey||(!/^[A-Z0-9]$/.test(key)&&key.length===1))};

/* ---- history: snap() returns a state, put(state) applies it ---- */
S.History=class{constructor(snap,put,max=60,size){Object.assign(this,{snap,put,max,size,list:[],i:-1})}
 reset(l='Opened'){this.list=[{l,s:this.snap()}];this.i=0;this.on?.()}
 push(l){this.n=(this.n||0)+1;this.list.length=this.i+1;this.list.push({l,s:this.snap()});while(this.list.length>this.max||(this.size&&this.list.length>4&&this.size(this.list)>1.6e9))this.list.shift();this.i=this.list.length-1;this.dirty=true;this.on?.()}
 go(i){if(i<0||i>=this.list.length)return false;this.n=(this.n||0)+1;this.i=i;this.put(this.list[i].s);this.dirty=true;this.on?.();return true}
 undo(){if(!this.go(this.i-1))S.toast('Nothing to undo')}redo(){if(!this.go(this.i+1))S.toast('Nothing to redo')}};

/* ---- autosave in this browser ---- */
S.db=null;S.idb=()=>S.db||(S.db=new Promise((a,b)=>{try{const r=indexedDB.open('studio-app',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)}catch(e){b(e)}}));
S.kv_=async(m,f)=>{const d=await S.idb();return new Promise((a,b)=>{const t=d.transaction('kv',m),q=f(t.objectStore('kv'));t.oncomplete=()=>a(q?.result);t.onerror=()=>b(t.error);t.onabort=()=>b(t.error)})};
S.put=(k,v)=>S.kv_('readwrite',s=>s.put(v,k));S.get=k=>S.kv_('readonly',s=>s.get(k));S.delk=k=>S.kv_('readwrite',s=>s.delete(k));

/* ---- file writers written for this app ---- */
S.crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
S.crc=b=>{let c=~0;for(let i=0;i<b.length;i++)c=S.crcT[(c^b[i])&255]^(c>>>8);return~c>>>0};
S.zip=async files=>{const enc=new TextEncoder(),parts=[],cen=[];let off=0;for(const f of files){const d=new Uint8Array(await f.blob.arrayBuffer()),n=enc.encode(f.name),crc=S.crc(d);const mk=(sig,c)=>{const b=new Uint8Array((c?46:30)+n.length),v=new DataView(b.buffer);let p=0;const u2=x=>{v.setUint16(p,x,true);p+=2},u4=x=>{v.setUint32(p,x,true);p+=4};u4(sig);if(c)u2(20);u2(20);u2(0x800);u2(0);u2(0);u2(0x21);u4(crc);u4(d.length);u4(d.length);u2(n.length);u2(0);if(c){u2(0);u2(0);u2(0);u4(0);u4(off)}b.set(n,p);return b};cen.push(mk(0x02014b50,1));const hd=mk(0x04034b50,0);parts.push(hd,d);off+=hd.length+d.length}
 const cs=cen.reduce((a,b)=>a+b.length,0),e=new Uint8Array(22),v=new DataView(e.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,cs,true);v.setUint32(16,off,true);return new Blob([...parts,...cen,e],{type:'application/zip'})};
/* PNG with a print resolution tag */
S.pngDpi=async(blob,dpi)=>{const b=new Uint8Array(await blob.arrayBuffer()),c=new Uint8Array(21),v=new DataView(c.buffer),ppm=Math.round(dpi/.0254);v.setUint32(0,9);c.set([112,72,89,115],4);v.setUint32(8,ppm);v.setUint32(12,ppm);c[16]=1;v.setUint32(17,S.crc(c.subarray(4,17)));return new Blob([b.subarray(0,33),c,b.subarray(33)],{type:'image/png'})};
S.jpgDpi=async(blob,dpi)=>{const b=new Uint8Array(await blob.arrayBuffer());if(b[2]===0xFF&&b[3]===0xE0){b[13]=1;b[14]=dpi>>8;b[15]=dpi&255;b[16]=dpi>>8;b[17]=dpi&255}return new Blob([b],{type:'image/jpeg'})};
/* TIFF: 8-bit RGB or RGBA, compressed (deflate) */
S.tiff=(cv,dpi=300,alpha=false)=>{const W=cv.width,H=cv.height,d=cv.getContext('2d').getImageData(0,0,W,H).data,n=alpha?4:3,px=new Uint8Array(W*H*n);for(let i=0,j=0;i<d.length;i+=4){if(alpha){px[j++]=d[i];px[j++]=d[i+1];px[j++]=d[i+2];px[j++]=d[i+3]}else{const a=d[i+3]/255;for(let k=0;k<3;k++)px[j++]=d[i+k]*a+255*(1-a)}}
 const z=pako.deflate(px),pad=z.length&1,tags=[[256,4,1,W],[257,4,1,H],[258,3,n,0],[259,3,1,8],[262,3,1,2],[273,4,1,8],[277,3,1,n],[278,4,1,H],[279,4,1,z.length],[282,5,1,0],[283,5,1,0],[296,3,1,2]];if(alpha)tags.push([338,3,1,2]);
 const ifd=8+z.length+pad,ex=ifd+2+tags.length*12+4,b=new Uint8Array(ex+n*2+16),v=new DataView(b.buffer);b.set([73,73,42,0]);v.setUint32(4,ifd,true);b.set(z,8);v.setUint16(ifd,tags.length,true);tags.forEach(([t,ty,c,x],i)=>{const o=ifd+2+i*12;v.setUint16(o,t,true);v.setUint16(o+2,ty,true);v.setUint32(o+4,c,true);if(t===258)x=ex;if(t===282)x=ex+n*2;if(t===283)x=ex+n*2+8;if(ty===3&&c===1)v.setUint16(o+8,x,true);else v.setUint32(o+8,x,true)});
 for(let i=0;i<n;i++)v.setUint16(ex+i*2,8,true);for(const o of[0,8]){v.setUint32(ex+n*2+o,dpi,true);v.setUint32(ex+n*2+o+4,1,true)}return new Blob([b],{type:'image/tiff'})};
/* small PDF writer: pages=[{w,h,ops:string,res:string}], objs added through add() */
S.PDF=class{constructor(){this.o=[null,null,null];this.pg=[]}add(dict,data){this.o.push(data?{dict,data:typeof data==='string'?new TextEncoder().encode(data):data}:{dict});return this.o.length-1}
 page(w,h,ops,res){const z=pako.deflate(new TextEncoder().encode(ops)),c=this.add('/Filter /FlateDecode',z);this.pg.push(this.add(`/Type /Page /Parent 2 0 R /MediaBox [0 0 ${S.r2(w)} ${S.r2(h)}] /Contents ${c} 0 R /Resources << ${res} >>`))}
 image(cv){const x=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,n=cv.width*cv.height,rgb=new Uint8Array(n*3),al=new Uint8Array(n);let has=false;for(let i=0;i<n;i++){rgb[i*3]=x[i*4];rgb[i*3+1]=x[i*4+1];rgb[i*3+2]=x[i*4+2];al[i]=x[i*4+3];if(al[i]<255)has=true}
  const b=`/Type /XObject /Subtype /Image /Width ${cv.width} /Height ${cv.height} /BitsPerComponent 8 /Filter /FlateDecode`,m=has?this.add(b+' /ColorSpace /DeviceGray',pako.deflate(al)):0;return this.add(b+' /ColorSpace /DeviceRGB'+(m?` /SMask ${m} 0 R`:''),pako.deflate(rgb))}
 blob(){this.o[1]={dict:'/Type /Catalog /Pages 2 0 R'};this.o[2]={dict:`/Type /Pages /Count ${this.pg.length} /Kids [${this.pg.map(p=>p+' 0 R').join(' ')}]`};const e=new TextEncoder(),out=[],pos=[];let n=0;const w=s=>{const b=typeof s==='string'?e.encode(s):s;out.push(b);n+=b.length};w('%PDF-1.5\n');for(let i=1;i<this.o.length;i++){pos[i]=n;const q=this.o[i];w(`${i} 0 obj\n<< ${q.dict}${q.data?` /Length ${q.data.length}`:''} >>\n`);if(q.data){w('stream\n');w(q.data);w('\nendstream\n')}w('endobj\n')}const x=n;w(`xref\n0 ${this.o.length}\n0000000000 65535 f \n`);for(let i=1;i<this.o.length;i++)w(String(pos[i]).padStart(10,'0')+' 00000 n \n');w(`trailer\n<< /Size ${this.o.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`);return new Blob(out,{type:'application/pdf'})}};
/* open any picture file as a canvas (adds TIFF) */
S.readImage=async f=>{if(/\.tiff?$/i.test(f.name)||f.type==='image/tiff'){const b=await f.arrayBuffer(),p=UTIF.decode(b),out=[];for(const g of p.slice(0,60)){UTIF.decodeImage(b,g,p);if(!g.width)continue;const c=S.canvas(g.width,g.height),r=UTIF.toRGBA8(g);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.buffer,r.byteOffset,g.width*g.height*4),g.width,g.height),0,0);out.push(c)}if(!out.length)throw new Error('This TIFF could not be read');out[0].pages=out;return out[0]}
 const u=URL.createObjectURL(f);try{const i=await S.img(u),c=S.canvas(i.naturalWidth||800,i.naturalHeight||600);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(u)}};
S.isImg=f=>f.type.startsWith('image/')||/\.(png|jpe?g|webp|gif|bmp|tiff?|svg|avif)$/i.test(f.name);
S.dropZone=(el,fn)=>{el.addEventListener('dragover',e=>{if([...e.dataTransfer.types].includes('Files')){e.preventDefault();el.classList.add('drop')}});el.addEventListener('dragleave',e=>{if(!el.contains(e.relatedTarget))el.classList.remove('drop')});el.addEventListener('drop',e=>{if(!e.dataTransfer.files.length)return;e.preventDefault();el.classList.remove('drop');S.run(()=>fn([...e.dataTransfer.files],e))})};
/* fonts */
S.fonts=['Inter','Arial','Helvetica','Verdana','Tahoma','Trebuchet MS','Georgia','Times New Roman','Garamond','Palatino Linotype','Courier New','Consolas','Impact','Comic Sans MS','system-ui'];
S.addFont=async()=>{for(const f of await S.pick('.ttf,.otf,.woff,.woff2',true)){const n=S.base(f.name).replace(/[^\w -]/g,''),ff=new FontFace(n,await f.arrayBuffer());await ff.load();document.fonts.add(ff);if(!S.fonts.includes(n))S.fonts.unshift(n);S.toast('Added the font '+n)}S.ed[S.mode]?.panel?.()};
S.computerFonts=async()=>{if(!window.queryLocalFonts)return S.toast('This browser cannot list the fonts on your computer. Add a font file instead.');try{const l=await queryLocalFonts();S.fonts=[...new Set([...S.fonts,...l.map(f=>f.family)])];S.toast('Your computer has '+S.fonts.length+' fonts ready to use');S.ed[S.mode]?.panel?.()}catch(e){S.toast('The browser blocked the font list here. Add a font file instead.')}};
S.fontSel=(v,fn)=>S.sel([...new Set([v,...S.fonts])],v,fn);

/* ---- see the screen the way a color-blind person does. Method of Vienot, Brettel and Mollon, 1999 ---- */
S.CVD={'':'Normal colors',d:'Green-weak (most common)',p:'Red-weak',t:'Blue-weak',g:'No color at all'};S.cvd='';
{const mx={p:'.11238 .88762 0 0 0 .11238 .88762 0 0 0 .00401 -.00401 1 0 0 0 0 0 1 0',d:'.29275 .70725 0 0 0 .29275 .70725 0 0 0 -.02234 .02234 1 0 0 0 0 0 1 0',t:'1 .14461 -.14461 0 0 0 .85924 .14076 0 0 0 .85924 .14076 0 0 0 0 0 1 0',g:'.2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0'};
const b=S.h('div',{style:{position:'absolute',width:0,height:0,overflow:'hidden'}});b.innerHTML='<svg width="0" height="0">'+Object.entries(mx).map(([k,v])=>`<filter id="cvd-${k}" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${v}"/></filter>`).join('')+'</svg>';document.body.append(b);
S.setCvd=k=>{S.cvd=k;S.$('main').style.filter=k?`url(#cvd-${k})`:'';if(k)S.toast('You now see the app as: '+S.CVD[k].toLowerCase()+'. Your work itself is not changed','Back to normal',()=>S.setCvd(''))}}
S.cvdMenu=['See it as a color-blind person',...Object.keys(S.CVD).map(k=>[()=>(S.cvd===k?'\u2713 ':'')+S.CVD[k],'',()=>S.setCvd(k)])];
