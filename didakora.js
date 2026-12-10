// Didákora: comportamiento común de todas sus páginas y listado con buscador (/todas/)
(()=>{
// menú del móvil: se abre con el botón y se cierra al elegir, al tocar fuera, con la X, con Esc o al salir con el tabulador
const mb=document.querySelector('.mm-b');
if(mb){
 const nav=document.getElementById('menu'),pon=(v,f)=>{mb.setAttribute('aria-expanded',v);mb.setAttribute('aria-label',v?'Cerrar el menú':'Menú');if(f)mb.focus();},ab=()=>mb.getAttribute('aria-expanded')==='true';
 mb.addEventListener('click',()=>pon(!ab()));
 document.querySelector('.mm-v').addEventListener('click',()=>pon(false));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))pon(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ab())pon(false,true);});
 mb.parentNode.addEventListener('focusout',e=>{if(ab()&&e.relatedTarget&&e.relatedTarget!==mb&&!nav.contains(e.relatedTarget))pon(false);});
 addEventListener('pageshow',()=>pon(false));
 matchMedia('(max-width:840px)').addEventListener('change',()=>pon(false));
}
// desplegable de etapa a medida: ratón, teclado (flechas, Inicio, Fin, Intro, Esc) y lector de pantalla (listbox)
document.querySelectorAll('.dd').forEach(dd=>{
 const btn=dd.querySelector('.dd-b'),list=dd.querySelector('.dd-l'),val=dd.querySelector('.dd-v'),inp=dd.querySelector('input'),ops=[...list.querySelectorAll('[role=option]')];
 let act=0;
 const mark=i=>{act=(i+ops.length)%ops.length;ops.forEach((o,j)=>o.classList.toggle('act',j===act));list.setAttribute('aria-activedescendant',ops[act].id);};
 const open=()=>{list.hidden=false;btn.setAttribute('aria-expanded','true');dd.classList.add('open');mark(Math.max(0,ops.findIndex(o=>o.getAttribute('aria-selected')==='true')));list.focus();};
 const close=(focus)=>{list.hidden=true;btn.setAttribute('aria-expanded','false');dd.classList.remove('open');if(focus)btn.focus();};
 const pick=(i,silent)=>{const o=ops[i];ops.forEach(x=>x.setAttribute('aria-selected',x===o?'true':'false'));val.textContent=o.textContent;inp.value=o.dataset.v;dd.classList.toggle('on',!!o.dataset.v);if(!silent)dd.dispatchEvent(new Event('change',{bubbles:true}));};
 dd.dkSet=v=>{const i=ops.findIndex(o=>o.dataset.v===v);pick(i<0?0:i,true);};
 btn.addEventListener('click',()=>list.hidden?open():close(true));
 btn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open();}});
 list.addEventListener('click',e=>{const o=e.target.closest('[role=option]');if(!o)return;pick(ops.indexOf(o));close(true);});
 list.addEventListener('mousemove',e=>{const o=e.target.closest('[role=option]');if(o)mark(ops.indexOf(o));});
 list.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();mark(act+1);}else if(e.key==='ArrowUp'){e.preventDefault();mark(act-1);}
  else if(e.key==='Home'){e.preventDefault();mark(0);}else if(e.key==='End'){e.preventDefault();mark(ops.length-1);}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(act);close(true);}
  else if(e.key==='Escape'||e.key==='Tab'){close(e.key==='Escape');}});
 document.addEventListener('click',e=>{if(!dd.contains(e.target)&&!list.hidden)close(false);});
});
// botón de volver: vuelve a la página anterior si se llegó desde esta web; si no, sube a la página de la que cuelga
document.addEventListener('click',e=>{const b=e.target.closest('[data-back]');if(!b||e.metaKey||e.ctrlKey||e.shiftKey)return;
 try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){e.preventDefault();history.back();}}catch(err){}
});
// logo del menú: al pulsarlo, la caja hace su animación y después va al inicio
document.addEventListener('click',e=>{const b=e.target.closest('.brand');if(!b||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 e.preventDefault();b.classList.remove('tap');void b.offsetWidth;b.classList.add('tap');
 setTimeout(()=>{if(new URL(b.href).pathname!==location.pathname||location.search||location.hash)location.href=b.href;},480);
});
// fila «Compartir»: el botón del enlace lo copia y lo dice al lado
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copia]');if(!b)return;
 const ok=b.closest('.comp').querySelector('.comp-ok');
 try{await navigator.clipboard.writeText(b.dataset.copia);ok.textContent='Enlace copiado';}catch(err){ok.textContent=b.dataset.copia;}
 clearTimeout(ok.dkT);ok.dkT=setTimeout(()=>{ok.textContent=''},2500);
});
// compartir la ficha: menú del sistema si existe; si no, se copia el enlace
document.addEventListener('click',async e=>{const b=e.target.closest('[data-share]');if(!b)return;
 const data={title:document.title,url:location.href};
 try{if(navigator.share){await navigator.share(data);return;}await navigator.clipboard.writeText(location.href);const o=b.innerHTML;b.textContent='Enlace copiado';setTimeout(()=>{b.innerHTML=o},1800);}catch(err){}
});
})();

// ---------- motor de búsqueda (lo usa el listado; se puede probar fuera del navegador)
// Puntúa cada herramienta según dónde aparece cada palabra: en el nombre (lo que más cuenta), en la descripción,
// la categoría, el apartado o la materia, y en las ideas de uso y los textos de su ficha. Entiende plurales, términos relacionados, el
// principio de una palabra («pres» → presentaciones) y una errata por palabra («kahot» → Kahoot!).
function dkMotor(TOOLS,SECTIONS,CAJA){
 const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const stem=w=>w.length>4&&w.endsWith('ces')?w.slice(0,-3)+'z':w.length>4&&w.endsWith('es')?w.slice(0,-2):w.length>3&&w.endsWith('s')?w.slice(0,-1):w;
 const STOP=new Set('de la el los las un una unos unas y o a en con para por del al que se su sus mi me lo como'.split(' '));
 const FLOJAS=new Set('sin no quiero hacer puedo algo herramienta herramientas alumno alumnos alumnado clase educacion aprendizaje'.split(' '));  // no mandan si hay otra palabra
 const SYN={evaluacion:['evaluar','rubrica','calificar','corregir'],evaluar:['evaluacion','rubrica','calificar','corregir'],rubrica:['evaluacion','evaluar'],
  cuestionario:['quiz','test','preguntas','encuesta'],quiz:['cuestionario','test','preguntas'],test:['cuestionario','quiz','preguntas'],
  video:['audiovisual','grabar'],mapa:['cartografia'],imagen:['foto','fotografia','ilustracion'],foto:['imagen','fotografia'],podcast:['audio','radio'],
  presentacion:['diapositivas','exposicion'],diapositivas:['presentacion'],cronologia:['linea del tiempo','eje cronologico'],
  equipo:['colaborar','colaborativo','cooperativo'],colaborar:['equipo','colaborativo','cooperativo'],programar:['informatica'],
  gratis:['gratuito','gratuita','sin coste','libre'],gratuito:['gratis','gratuita','sin coste','libre'],
  gamificacion:['juego','jugar','concurso','gamificado'],flashcards:['tarjetas'],flashcard:['tarjetas'],ohm:['circuito','electrico'],juego:['jugar','concurso','gamificado'],
  dislexia:['lectura en voz alta','dificultades de lectura','dificultades de escritura','accesibilidad'],accesibilidad:['lectura en voz alta','dictado','dificultades'],familia:['familias'],mural:['muro','tablon'],muro:['mural','tablon'],
  gamificar:['juego','concurso','puntos','jugar','gamificado','gamificacion'],interactivo:['preguntas','interactiva','responde'],
  cooperativo:['cooperativa','cooperativas','equipo','colaborar'],cooperativa:['cooperativo','equipo','colaborar'],trabajo:['trabajar'],
  diversidad:['dislexia','lectura en voz alta','dictado','accesibilidad','dificultades','inclusion'],inclusion:['diversidad','accesibilidad','dislexia','dificultades'],
  planificar:['programacion','planificacion','preparar'],traducir:['traduccion','idiomas'],
  voz:['locucion','narrar','narracion','leer en voz alta'],locucion:['voz','narrar','narracion'],narrar:['narracion','locucion','voz','relato'],narracion:['narrar','locucion','voz','relato'],
  sociales:['historia','geografia'],votar:['vota','votacion','encuesta'],votacion:['vota','votar','encuesta'],electricidad:['circuito','electronica'],nee:['diversidad','accesibilidad','pictogramas','dificultades'],tdah:['diversidad','accesibilidad','pictogramas','dificultades'],cronometro:['temporizador'],
  doblaje:['doblar','idiomas','locucion'],doblar:['doblaje','idiomas'],audiolibro:['leer en voz alta','narrar','locucion','audio']};
 const PHRASES=[['atencion a la diversidad','diversidad'],['inteligencia artificial','ia'],['realidad aumentada','ra'],['tres dimensiones','3d'],['no necesita cuenta','nocuenta'],['sin cuenta','nocuenta'],['sin registro','nocuenta'],['sin registrarse','nocuenta'],['no necesite registro','nocuenta'],['no necesite cuenta','nocuenta'],['no pida cuenta','nocuenta'],['educacion fisica','educacionfisica'],['ef','educacionfisica'],['mates','matematicas'],['educacion plastica','plastica'],['sin dispositivos','sindisp'],['sin ordenadores','sindisp'],['sin moviles','sindisp'],['sin tabletas','sindisp'],['ciencias sociales','sociales'],['sin internet','sinred'],['sin conexion','sinred'],['sin wifi','sinred'],['voz en off','locucion'],['texto a voz','locucion']];
 const MATERIAS=new Set('ingles frances aleman idiomas matematicas fisica quimica biologia ciencias economia musica plastica arte tecnologia astronomia geografia historia literatura robotica'.split(' ').map(stem));
 const SYNS=Object.fromEntries(Object.entries(SYN).map(([k,v])=>[stem(k),v]));
 const words=s=>norm(s).split(/[^a-z0-9ñ]+/).filter(Boolean);
 const CATKW={'aula:ia':'apoyo al aprendizaje','aula:cienc':'','aula:arte':''};
 const PROG='tecnologia informatica programar programacion';
 const SUBJ={geogebra:'matematicas geometria',desmos:'matematicas',phet:'ciencias fisica quimica biologia matematicas',gizmos:'ciencias fisica quimica biologia matematicas',
  bodymaps:'ciencias biologia anatomia',anatomy3d:'ciencias biologia anatomia',vertebrados:'ciencias biologia',bolsa:'economia',
  tinkercad:PROG+' robotica arduino',scratch:PROG,snap:PROG,blockly:PROG,codeorg:PROG,appinventor:PROG,cospaces:PROG,coppelia:PROG+' robotica',thunkable:'tecnologia informatica',
  stellarium:"astronomia planetario cielo estrellas constelaciones planetas sistema solar luna eclipse universo ciencias naturales fisica software libre",
 learningmusic:"musica componer composicion ritmo melodia acordes escalas bajo produccion musical ableton",
 krita:"plastica arte dibujo dibujar pintar pintura digital ilustracion comic animacion 2d bachillerato de artes software libre",
 polypad:"matematicas manipulativos fracciones geometria poligonos tangram algebra probabilidad estadistica numeros recta numerica abaco regletas primaria mathigon",
 phyphox:"fisica y quimica fisica tecnologia laboratorio experimentos sensores movil tableta acelerometro sonido luz presion medir datos",
 kinovea:"educacion fisica deporte deportes movimiento biomecanica tecnica video camara lenta angulos trayectoria fisica cinematica",
 arasaac:"pictogramas arasaac aractivities comunicacion aumentativa alternativa caa saac autismo tea atencion a la diversidad necesidades educativas especiales infantil horario visual calendario bingo domino dado recortable tablero imprimible",
 atlasign:"atlas didactico ign geografia espana mapas interactivos relieve clima vegetacion agua rios poblacion migracion ciudades urbano agricultura industria servicios paisaje pau ebau selectividad glosario cartografia educa ign instituto geografico nacional",
 makecode:"makecode microbit micro:bit placa programar programacion bloques javascript python simulador robotica sensores tecnologia digitalizacion pensamiento computacional microsoft electronica",
 learningml:"learningml machine learning aprendizaje automatico inteligencia artificial ia entrenar modelo clasificar textos imagenes sonidos scratch datos sesgos tecnologia digitalizacion pensamiento computacional programacion",
 cervantes:"biblioteca virtual miguel de cervantes literatura lengua castellana libros obras clasicos poesia teatro novela autores biografias lectura siglo de oro hemeroteca historia infantil juvenil catalan gallego",
 bnescolar:"bnescolar bne biblioteca nacional de espana fuentes primarias historicas documentos hemeroteca secuencias didacticas talleres desafios videos historia lengua literatura patrimonio situaciones de aprendizaje",
 dwdeutsch:'idiomas aleman lengua extranjera video comprension oral',duolingo:'idiomas lengua extranjera vocabulario',
  tv5monde:'idiomas frances lengua extranjera video comprension oral',gtranslate:'idiomas ingles frances aleman traductor traducir traduccion google translate imagen',apertium:'idiomas traductor traducir traduccion libre catalan gallego euskera software libre',deepl:'idiomas ingles frances aleman traductor traducir traduccion',dicta:'idiomas lengua ingles frances aleman dictado dictados ortografia escuchar',lekids:'ingles idiomas english primaria infantil canciones cuentos',leteens:'ingles idiomas english listening reading gramatica examen',writeimprove:'ingles idiomas english writing redaccion escribir corregir',forvo:'idiomas ingles frances aleman pronunciacion pronunciar acento',musescore:'musica',incredibox:'musica',musiclab:'musica componer melodia cancion',scratchjr:PROG+' infantil tableta tablet',gcompris:'infantil letras numeros colores logica juegos educativos',tuxpaint:'infantil dibujo dibujar pintar plastica',musictheory:'musica',librecad:'dibujo tecnico tecnologia cad planos'};
 const IDX={};
 const flat=s=>' '+s.replace(/[^a-z0-9ñ]+/g,' ')+' ';
 const joinPh=s=>{let r=' '+s.replace(/[^a-z0-9ñ]+/g,' ')+' ';PHRASES.forEach(([a,b])=>{r=r.split(' '+a+' ').join(' '+b+' ')});return r.trim();};
 const ETN={I:'infantil',P:'primaria',S:'secundaria bachillerato eso'};
 TOOLS.forEach(t=>{const k=t.s+':'+t.cat,c=CAJA.t[t.id];
  const core=norm([t.d,t.a,t.p,SECTIONS[t.s].n,k in CATKW?CATKW[k]:SECTIONS[t.s].cats[t.cat],CAJA.cats[c[0]][0],c[3],SUBJ[t.id],c[1].map(e=>ETN[e]).join(' '),t.c,t.nota,t.coste,t.cta,t.s==='aula'&&/^no necesita/i.test(t.cta)?'nocuenta':'',/^ningun/i.test(t.disp||'')?'sindisp':'',/se instala/i.test(t.disp||'')?'sinred':''].filter(Boolean).join(' '));
  const ideas=joinPh(norm((t.i||[]).join(' ')+' '+(c[4]||''))),coreJ=joinPh(core),name=joinPh(norm(t.n));
  IDX[t.id]={nc:norm(t.n.replace(/\s*\(.*\)/,'')).replace(/[^a-z0-9ñ]/g,''),nt:flat(name),ct:flat(coreJ),it:flat(ideas),nw:words(name),cwl:words(coreJ),sw:new Set(words(joinPh(norm(SUBJ[t.id]||''))).map(stem)),cw:new Set(words(coreJ).map(stem)),iw:new Set(words(ideas).map(stem))};});
 const forms=w=>[w,...(SYNS[stem(w)]||[])];
 // infinitivo → la forma en que suelen estar escritas las fichas («crear» → «crea», «componer» → «compone», «escribir» → «escribe»).
 // Fuera los nombres y adjetivos en -ar, -er o -ir («solar» no es «sola» ni «familiar», «familia»): lista NOVERB y los acabados en -ular, -ilar, -olar.
 const NOVERB=new Set('solar lunar polar nuclear familiar escolar popular lugar militar hogar collar mujer taller primer ayer placer alfiler cancer caracter lider super similar particular regular titular auxiliar peculiar singular vulgar dolar azucar'.split(' '));
 const verbo=w=>w.length<5||NOVERB.has(w)||/(ular|ilar|olar)$/.test(w)?null:/[ae]r$/.test(w)?w.slice(0,-1):/ir$/.test(w)?w.slice(0,-2)+'e':null;
 // ¿se parecen con una sola letra de diferencia (sobra, falta o cambia)?
 const near=(a,b)=>{if(a.length===b.length&&a!==b){const d=[];for(let k=0;k<a.length&&d.length<3;k++)if(a[k]!==b[k])d.push(k);if(d.length===2&&d[1]===d[0]+1&&a[d[0]]===b[d[1]]&&a[d[1]]===b[d[0]])return true;}
  if(Math.abs(a.length-b.length)>1||a===b)return a===b;let i=0,j=0,e=0;
  while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++e>1)return false;
   if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}}
  return e+(a.length-i)+(b.length-j)<=1;};
 const wordScore=(X,w)=>{let best=0;const sw=stem(w);
  if(X.nw.some(x=>x===w||stem(x)===sw))best=10;
  else if(X.nw.some(x=>x.startsWith(w))||(w.length>=3&&X.nc.startsWith(w)))best=w.length>3?8:4.8;  // «tea» no es «Teams»
  if(best<10&&w.length>=4&&w===X.nc)best=10;
  if(best<5){const fs=forms(w);for(let k=0;k<fs.length;k++){const f=fs[k],ok=f.includes(' ')?(X.nt.includes(' '+f+' ')||X.ct.includes(' '+f+' ')):X.cw.has(stem(f));
   if(ok){best=Math.max(best,k===0?5:Math.max(3,4-k*.15));break;}}}
  const vb=verbo(w);if(best<4&&vb&&X.cw.has(vb))best=4;  // el verbo conjugado en la ficha cuenta casi como la palabra exacta
  if(best<4.5&&w.length>=4&&(X.nw.some(x=>x.length>=4&&near(x,w))||near(X.nc,w)))best=4.5;
  if(best<3&&w.length>=4&&X.cwl.some(x=>x.startsWith(w)))best=3;
  if(best<2&&forms(w).some(f=>f.includes(' ')?X.it.includes(' '+f+' '):(stem(f).length>3&&X.iw.has(stem(f)))))best=2;
  if(best<2&&vb&&X.iw.has(vb))best=2;
  if(best<1&&w.length>=5&&X.cwl.some(x=>x.length>=5&&near(x,w)))best=1;
  // desempate: si además aparecen términos relacionados («voz» → locución, narrar…), la herramienta va más centrada en el tema
  if(best>0){const extra=forms(w).slice(1).filter(f=>f.includes(' ')?(X.ct.includes(' '+f+' ')||X.it.includes(' '+f+' ')):(X.cw.has(stem(f))||X.iw.has(stem(f)))).length;best+=Math.min(.9,extra*.3);}
  if(best>=5&&best<8&&MATERIAS.has(sw)&&X.sw.has(sw))best+=1;  // la materia de la herramienta manda sobre una mención suelta
  return best;};
 const query=raw=>{let r=' '+norm(raw).replace(/[^a-z0-9ñ]+/g,' ')+' ';PHRASES.forEach(([a,b])=>{r=r.split(' '+a+' ').join(' '+b+' ')});const q=words(r).filter(w=>!STOP.has(w)),f=q.filter(w=>!FLOJAS.has(w));return f.some(w=>w.length>2)?f:q;};
 // devuelve {exactas, parecidas}: exactas = tienen todas las palabras; parecidas = alguna (solo si no hay exactas)
 const buscar=(raw,pool)=>{const qs=query(raw);pool=pool||TOOLS;if(!qs.length)return {qs,exactas:pool,parecidas:[]};
  const sc=pool.map(t=>{const X=IDX[t.id],v=qs.map(w=>wordScore(X,w));return {t,v,hits:v.filter(Boolean).length,sum:v.reduce((a,b)=>a+b,0)};});
  const by=(a,b)=>b.sum-a.sum;
  // en las parecidas pesa más la palabra rara («matemáticas») que la que tienen casi todas («infantil»)
  const pes=qs.map(w=>1/Math.log2(2+pool.filter(t=>wordScore(IDX[t.id],w)).length));
  const exactas=sc.filter(x=>x.hits===qs.length).sort(by).map(x=>x.t);
  const val=x=>x.v.reduce((a,n,i)=>a+n*pes[i],0);
  let parecidas=exactas.length?[]:sc.filter(x=>x.hits>0).sort((a,b)=>val(b)-val(a)).map(x=>x.t);
  // nombre escrito separado: «chat gpt», «notebook lm»
  const jun=norm(raw).replace(/[^a-z0-9ñ]/g,''),t0=jun.length>4&&pool.find(t=>IDX[t.id].nc===jun);
  if(t0)return {qs,exactas:[t0,...exactas.filter(t=>t!==t0)],parecidas:[]};
  return {qs,exactas,parecidas};};
 return {buscar,query};
}

// ---------- listado completo
function cajaListado(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const M=dkMotor(TOOLS,SECTIONS,CAJA);

 // tarjeta: la misma que generan las páginas estáticas
 const B=window.DK_BASE||'';
 const EXT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
 const lead=t=>t.s==='aula'?t.a:t.s==='docente'?t.p:t.d;
 const card=t=>{const m=t.n.match(/^(.+?)\s*\((.+)\)$/),nm=m?m[1]:t.n,[cs,,hasLogo]=CAJA.t[t.id],[cn,ci]=CAJA.cats[cs];
  const lg=hasLogo?`<img src="${B}/logos/${t.id}.png?v=6" alt="" width="26" height="26" loading="lazy">`:`<b aria-hidden="true">${esc(t.n[0])}</b>`;
  const go=`<a class="td-x" href="${esc(t.url)}" rel="noopener" target="_blank">${EXT}<span class="sr">Abrir ${esc(nm)} (se abre en otra pestaña)</span></a>`;
  const head=`<div class="tc-h"><span class="lg">${lg}</span><h3><a class="tc-a" href="${B}/${t.id}/">${esc(nm)}</a>${m?`<small>${esc(m[2])}</small>`:''}</h3>${st.cat?go:''}</div><p>${esc(lead(t))}</p>`;
  // con una categoría elegida no se repite la etiqueta: la flecha sube junto al nombre
  return st.cat?`<article class="tc td nc">${head}</article>`:
   `<article class="tc td">${head}<div class="tc-f"><a class="tag" href="${B}/categorias/${cs}/"><svg viewBox="0 0 24 24" aria-hidden="true">${ci}</svg>${esc(cn)}</a>${go}</div></article>`;};

 const P=new URLSearchParams(location.search);
 const st={q:P.get('q')||'',nivel:P.get('nivel')||'',cat:P.get('cat')||'',libre:P.get('libre')==='1'};
 if(!['I','P','S'].includes(st.nivel))st.nivel='';if(!Object.prototype.hasOwnProperty.call(CAJA.cats,st.cat))st.cat='';st.q=st.q.slice(0,120);
 const qEl=$('lq'),nEl=$('lnv');qEl.maxLength=120;qEl.value=st.q;
 const setNv=v=>nEl.dkSet(v);setNv(st.nivel);
 const NV={I:'Infantil',P:'Primaria',S:'Secundaria y Bachillerato'};
 function render(){
  const pool=TOOLS.filter(t=>(!st.nivel||CAJA.t[t.id][1].includes(st.nivel))&&(!st.cat||CAJA.t[t.id][0]===st.cat)&&(!st.libre||CAJA.t[t.id][5]));
  const r=M.buscar(st.q,pool),list=r.exactas.length?r.exactas:r.parecidas,aprox=!r.exactas.length&&r.parecidas.length>0;
  const note=aprox?`<p class="aprox">Ninguna herramienta tiene todas las palabras de «${esc(st.q)}». Estas tienen alguna:</p>`:'';
  $('lgrid').innerHTML=list.length?note+list.map(card).join(''):`<div class="empty"><p>No hay resultados${st.q?` para «${esc(st.q)}»`:''}.</p><p>Prueba con otra palabra o con lo que quieres hacer, por ejemplo «evaluar» o «vídeo»${st.nivel||st.cat||st.libre?', o quita los filtros':''}.</p><button type="button" class="btn solid" data-reset>Ver todas</button></div>`;
  document.querySelectorAll('#lcats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===st.cat));
  const extra=[st.nivel?NV[st.nivel]:'',st.libre?'Software libre':''].filter(Boolean).join(' · ');$('lsl').setAttribute('aria-pressed',st.libre);
  $('lcount').textContent=`${list.length} ${list.length===1?'herramienta':'herramientas'}${aprox?(list.length===1?' parecida':' parecidas'):''}${extra?' · '+extra:''}`;
  const u=new URLSearchParams();if(st.q)u.set('q',st.q);if(st.nivel)u.set('nivel',st.nivel);if(st.cat)u.set('cat',st.cat);if(st.libre)u.set('libre','1');
  history.replaceState(null,'',location.pathname+(u.toString()?'?'+u:''));
 }
 qEl.addEventListener('input',()=>{st.q=qEl.value;render();});
 nEl.addEventListener('change',()=>{st.nivel=nEl.querySelector('input').value;render();});
 $('lcats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.cat=b.dataset.cat;render();});
 $('lsl').addEventListener('click',()=>{st.libre=!st.libre;render();});
 document.addEventListener('click',e=>{if(e.target.closest('[data-reset]')){Object.assign(st,{q:'',nivel:'',cat:'',libre:false});qEl.value='';setNv('');render();qEl.focus();}});
 render();
 const ch=$('lcats').querySelector('[aria-pressed=true]');if(ch&&st.cat)$('lcats').scrollLeft+=ch.getBoundingClientRect().left-$('lcats').getBoundingClientRect().left-16;
}

// en pantallas estrechas, el texto de ayuda del buscador corto para que no se corte
(()=>{const mq=matchMedia('(max-width:560px)'),els=[...document.querySelectorAll('#hq,#lq,#eq')];
 const f=()=>els.forEach(e=>{e.dataset.ph=e.dataset.ph||e.placeholder;e.placeholder=mq.matches?'Busca una herramienta…':e.dataset.ph;});
 f();mq.addEventListener('change',f);})();

// al imprimir una ficha, las preguntas van abiertas
addEventListener('beforeprint',()=>document.querySelectorAll('.faq details').forEach(d=>{d.open=true}));

// Mi caja: herramientas (h) y sesiones (s) guardadas en este navegador; /mi-caja/ las enseña y las comparte con ?h=…&s=…
(()=>{const B=window.DK_BASE||'',K='dk-caja',$=i=>document.getElementById(i);
 const lee=()=>{try{const d=JSON.parse(localStorage.getItem(K))||{},l=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'):[];return {h:l(d.h),s:l(d.s)}}catch(e){return {h:[],s:[]}}};
 const guarda=d=>{try{localStorage.setItem(K,JSON.stringify(d));pill();return true}catch(e){return false}};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 // la caja del logo con el número dentro: en la barra en ordenador y como casilla del menú en el móvil (Jorge, 24-11-2026)
 const cj=n=>'<svg class="cj" viewBox="2 11 44 34" aria-hidden="true"><path d="M3 13h17l4 8H7z" fill="#9FB3FF"/><path d="M45 13H28l-4 8h17z" fill="#FF8A6B"/><path d="M8 21h32v17a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z" fill="#061033"/>'+(n?'<text x="24" y="37.6" text-anchor="middle"'+(n>99?' style="font-size:13px"':'')+'>'+(n>99?'99+':n)+'</text>':'<rect x="19" y="27" width="10" height="4" rx="2" fill="#9FB3FF"/>')+'</svg>';
 const pill=()=>{const d=lee(),n=d.h.length+d.s.length,p=document.querySelector('.mm-c'),mb=document.querySelector('.mm-b');
  if(p){p.classList.toggle('hay',!!n);p.querySelector('.cj-h').innerHTML=cj(n);p.querySelector('.cj-n').textContent=n?(n>99?'99+':n):'';p.setAttribute('aria-label',n?'Mi caja, '+n+(n===1?' guardada':' guardadas'):'Mi caja')}
  if(mb)mb.classList.toggle('hay',!!n)};
 const pintas=[],otra=()=>{pill();pintas.forEach(f=>f())};addEventListener('pageshow',e=>{if(e.persisted)otra()});addEventListener('storage',e=>{if(e.key===K||e.key===null)otra()});
 document.querySelectorAll('[data-gc]').forEach(b=>{const [k,i]=b.dataset.gc.split(':');
  const pinta=()=>{const si=lee()[k].includes(i);b.setAttribute('aria-pressed',si);b.textContent=si?'En mi caja':'Guardar en mi caja'};
  b.hidden=false;pinta();pintas.push(pinta);b.addEventListener('click',()=>{const d=lee();d[k]=d[k].includes(i)?d[k].filter(x=>x!==i):[...d[k],i];if(guarda(d)){pinta();pill()}else b.textContent='Tu navegador no deja guardar'})});
 pill();
 const el=$('mc'),D=window.DK_CAJA;if(!el||!D)return;
 const U=new URLSearchParams(location.search),val=(k,a)=>[...new Set(a)].filter(i=>Object.prototype.hasOwnProperty.call(D[k],i));
 const q=k=>val(k,(U.get(k)||'').split(',')),comp={h:q('h'),s:q('s')};let ver=comp.h.length+comp.s.length>0;
 function pinta(aviso){const m=lee(),d=ver?comp:{h:val('h',m.h),s:val('s',m.s)},n=d.h.length+d.s.length;
  $('mc-t').textContent=ver?'Una caja compartida':'Mi caja';
  if(!n){el.innerHTML='<p style="font-size:18px">Todavía no has guardado nada. Pulsa «Guardar en mi caja» en una herramienta o en una sesión.</p><p class="mc-a" style="margin-top:18px"><a class="btn solid" href="'+B+'/todas/">Ver herramientas</a><a class="btn line" href="'+B+'/sesion/">Elegir una sesión</a></p>';return}
  const fila=(k,i)=>{const x=D[k][i];return '<li><span class="lg">'+(k==='s'?x[2]+'′':x[2]?'<img src="'+B+'/logos/'+i+'.png?v=6" alt="">':esc(x[0][0]))+'</span><div><a href="'+B+(k==='s'?'/sesion/':'/')+i+'/">'+esc(x[0])+'</a><p>'+esc(x[1])+'</p></div>'+(ver?'':'<button type="button" data-q="'+k+':'+i+'" aria-label="Quitar '+esc(x[0])+'">Quitar</button>')+'</li>'};
  const blo=(k,t)=>d[k].length?'<h2 class="mc-h">'+t+'</h2><ul class="mc-l">'+d[k].map(i=>fila(k,i)).join('')+'</ul>':'';
  el.innerHTML='<p class="mc-a">'+(ver?'<button type="button" class="btn solid" data-a="todo">Guardarlo en mi caja</button><a class="btn line" href="'+B+'/mi-caja/">Ver la mía</a>':'<button type="button" class="btn solid" data-a="copia">'+(aviso||'Copiar el enlace')+'</button><button type="button" class="btn line" data-a="vacia">Vaciar</button>')+'</p>'+blo('h','Herramientas')+blo('s','Sesiones')}
 el.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.q){const [k,i]=b.dataset.q.split(':'),d=lee(),n=[...el.querySelectorAll('[data-q]')].indexOf(b);d[k]=d[k].filter(x=>x!==i);guarda(d);pinta();const r=[...el.querySelectorAll('[data-q]')];(r[Math.min(n,r.length-1)]||el.querySelector('a')).focus()}
  else if(b.dataset.a==='copia'){const d=lee(),p=[];['h','s'].forEach(k=>{if(d[k].length)p.push(k+'='+d[k].join(','))});const u=location.origin+B+'/mi-caja/?'+p.join('&');try{await navigator.clipboard.writeText(u);b.textContent='Enlace copiado'}catch(x){history.replaceState(null,'','?'+p.join('&'));b.textContent='El enlace está en la barra de direcciones'}}
  else if(b.dataset.a==='vacia'){if(b.dataset.ok){guarda({h:[],s:[]});pinta();el.querySelector('a').focus()}else{b.dataset.ok=1;b.textContent='¿Seguro? Pulsa otra vez';setTimeout(()=>{delete b.dataset.ok;b.textContent='Vaciar'},4000)}}
  else if(b.dataset.a==='todo'){const d=lee();if(guarda({h:[...new Set([...d.h,...comp.h])],s:[...new Set([...d.s,...comp.s])]})){ver=false;history.replaceState(null,'',location.pathname);pinta()}else b.textContent='Tu navegador no deja guardar'}});
 pintas.push(()=>pinta());if(!ver){const d=lee(),v={h:val('h',d.h),s:val('s',d.s)};if(v.h.length!==d.h.length||v.s.length!==d.s.length)guarda(v)}  // fuera lo que ya no está en el catálogo
 pinta();
})();

// Agentation (anotar la página para Claude Code): solo en local
if(["127.0.0.1","localhost"].includes(location.hostname))import((window.DK_BASE||"")+"/agentation-local.js").catch(()=>{});

// vídeo tutorial de la ficha: hasta que se pulsa, no hay ninguna conexión con YouTube
document.querySelectorAll('.vd[data-yt], .vd[data-mp4]').forEach(b => b.addEventListener('click', () => {
  if (b.classList.contains('on')) return;
  b.classList.add('on');
  if (b.dataset.mp4) {   // vídeo propio, alojado en Didákora
    const v = document.createElement('video');
    v.src = b.dataset.mp4; v.controls = true; v.autoplay = true; v.playsInline = true;
    b.replaceChildren(v); return;
  }
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.yt) + '?autoplay=1&rel=0&hl=es' + (b.dataset.ytx || '');
  f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  f.allowFullscreen = true; f.title = b.getAttribute('aria-label') || 'Tutorial';
  b.replaceChildren(f);
}));

// franja de citas de la portada: botón de pausa de la cinta (solo existe con 5 citas o más)
document.querySelectorAll('.ci-b').forEach(b => b.addEventListener('click', () => {
  const p = b.closest('.ci').classList.toggle('parada');
  b.setAttribute('aria-pressed', p); b.setAttribute('aria-label', p ? 'Reanudar las citas' : 'Pausar las citas');
}));
