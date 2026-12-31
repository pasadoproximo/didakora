(()=>{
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
document.querySelectorAll('.dd').forEach(dd=>{
 const btn=dd.querySelector('.dd-b'),list=dd.querySelector('.dd-l'),val=dd.querySelector('.dd-v'),inp=dd.querySelector('input'),ops=[...list.querySelectorAll('[role=option]')];
 let act=0;
 const off=o=>o.getAttribute('aria-disabled')==='true';
 const mark=(i,d)=>{d=d||1;let k=0;i=(i+ops.length)%ops.length;while(off(ops[i])&&k++<ops.length)i=(i+d+ops.length)%ops.length;act=i;ops.forEach((o,j)=>o.classList.toggle('act',j===act));list.setAttribute('aria-activedescendant',ops[act].id);};
 const open=()=>{list.hidden=false;btn.setAttribute('aria-expanded','true');dd.classList.add('open');mark(Math.max(0,ops.findIndex(o=>o.getAttribute('aria-selected')==='true')));list.focus();};
 const close=(focus)=>{list.hidden=true;btn.setAttribute('aria-expanded','false');dd.classList.remove('open');if(focus)btn.focus();};
 const pick=(i,silent)=>{const o=ops[i];ops.forEach(x=>x.setAttribute('aria-selected',x===o?'true':'false'));val.textContent=o.textContent;inp.value=o.dataset.v;dd.classList.toggle('on',!!o.dataset.v);if(!silent)dd.dispatchEvent(new Event('change',{bubbles:true}));};
 dd.dkSet=v=>{const i=ops.findIndex(o=>o.dataset.v===v);pick(i<0?0:i,true);};
 btn.addEventListener('click',()=>list.hidden?open():close(true));
 btn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open();}});
 list.addEventListener('click',e=>{const o=e.target.closest('[role=option]');if(!o||off(o))return;pick(ops.indexOf(o));close(true);});
 list.addEventListener('mousemove',e=>{const o=e.target.closest('[role=option]');if(o&&!off(o))mark(ops.indexOf(o));});
 list.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();mark(act+1);}else if(e.key==='ArrowUp'){e.preventDefault();mark(act-1,-1);}
  else if(e.key==='Home'){e.preventDefault();mark(0);}else if(e.key==='End'){e.preventDefault();mark(ops.length-1,-1);}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(act);close(true);}
  else if(e.key==='Escape'||e.key==='Tab'){close(e.key==='Escape');}});
 document.addEventListener('click',e=>{if(!dd.contains(e.target)&&!list.hidden)close(false);});
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-back]');if(!b||e.metaKey||e.ctrlKey||e.shiftKey)return;
 try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){e.preventDefault();history.back();}}catch(err){}
});
document.addEventListener('click',e=>{const b=e.target.closest('.brand');if(!b||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 e.preventDefault();b.classList.remove('tap');void b.offsetWidth;b.classList.add('tap');
 setTimeout(()=>{if(new URL(b.href).pathname!==location.pathname||location.search||location.hash)location.href=b.href;},480);
});
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="/pdf/"],a[href*="/word/"]');if(!a||!window.goatcounter||!window.goatcounter.count)return;
 window.goatcounter.count({path:'/descarga'+new URL(a.href).pathname,title:'Descarga: '+document.title,event:true});});
document.addEventListener('click',e=>{const b=e.target.closest('.comp [data-red]');if(!b||!window.goatcounter||!window.goatcounter.count)return;
 window.goatcounter.count({path:'/compartir/'+b.dataset.red+location.pathname,title:'Compartido por '+b.dataset.red+': '+document.title,event:true});});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copia]');if(!b)return;
 const ok=b.closest('.comp').querySelector('.comp-ok');
 try{await navigator.clipboard.writeText(b.dataset.copia);ok.textContent='Enlace copiado';}catch(err){ok.textContent=b.dataset.copia;}
 clearTimeout(ok.dkT);ok.dkT=setTimeout(()=>{ok.textContent=''},2500);
});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-share]');if(!b)return;
 const data={title:document.title,url:location.href};
 try{if(navigator.share){await navigator.share(data);return;}await navigator.clipboard.writeText(location.href);const o=b.innerHTML;b.textContent='Enlace copiado';setTimeout(()=>{b.innerHTML=o},1800);}catch(err){}
});
})();
function dkMotor(TOOLS,SECTIONS,CAJA){
 const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const stem=w=>w.length>4&&w.endsWith('ces')?w.slice(0,-3)+'z':w.length>4&&w.endsWith('es')?w.slice(0,-2):w.length>3&&w.endsWith('s')?w.slice(0,-1):w;
 const STOP=new Set('de la el los las un una unos unas y o a en con para por del al que se su sus mi me lo como pero'.split(' '));
 const FLOJAS=new Set('sin no quiero hacer puedo algo herramienta herramientas alumno alumnos alumnado clase educacion aprendizaje registre registren registrar registrarse registro login alternativa alternativas parecida parecido'.split(' '));
 const GRATIS=new Set('gratis gratuito gratuita gratuitas gratuitos free'.split(' '));
 const SYN={universal:['mundo','mundial'],evaluacion:['evaluar','rubrica','calificar','corregir'],evaluar:['evaluacion','rubrica','calificar','corregir'],rubrica:['evaluacion','evaluar'],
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
  doblaje:['doblar','idiomas','locucion'],doblar:['doblaje','idiomas'],audiolibro:['leer en voz alta','narrar','locucion','audio'],
  navidad:['escape','concurso','gamificado'],navideno:['escape','concurso','gamificado'],adviento:['escape','concurso','gamificado'],
  ruleta:['turnos al azar','al azar','turnos'],sorteo:['turnos al azar','al azar','turnos'],sortear:['turnos al azar','al azar','turnos'],aleatorio:['turnos al azar','al azar'],
  examen:['cuestionario','evaluacion','autocorregibles'],corregir:['autocorregibles','autocorreccion','calificar','evaluar'],
  portafolio:['portfolio'],porfolio:['portfolio'],desinformacion:['bulos'],abp:['proyecto','proyectos'],whiteboard:['pizarra'],
  speaking:['oral','pronunciacion'],listening:['comprension oral','oral'],storytelling:['relato','narrar','cuento','historias'],
  breakout:['escape'],pasapalabra:['rosco'],deberes:['tareas'],chromebook:['enweb'],
  acoso:['ciberacoso'],bullying:['ciberacoso'],ciberbullying:['ciberacoso'],convivencia:['ciberacoso','turnos al azar'],tutoria:['familias','orientacion','cuaderno del profesor'],
  lomloe:['situaciones de aprendizaje','curriculo'],prehistoria:['historia'],padres:['familias'],reunion:['familias','citas','tutoria'],
  asistencia:['cuaderno del profesor'],gruposalazar:['al azar','grupos'],periodico:['revista','libro digital','maquetar'],
  verde:['semverde'],verdes:['semverde'],rojo:['semrojo'],roja:['semrojo'],rojos:['semrojo'],rojas:['semrojo'],amarillo:['semamarillo'],amarilla:['semamarillo'],amarillos:['semamarillo'],amarillas:['semamarillo'],
  fichasinteractivas:['actividades interactivas','wordwall','educaplay','h5p','liveworksheets'],
  progdidactica:['situaciones de aprendizaje','sda','planificar'],
  lectoescritura:['silabas'],volcan:['volcanes'],anatomia:['cuerpohumano'],
  sinanuncios:['adfree']};
 const PHRASES=[['programaciones didacticas','progdidactica'],['programacion didactica','progdidactica'],['atencion a la diversidad','diversidad'],['inteligencia artificial','ia'],['realidad aumentada','ra'],['tres dimensiones','3d'],['no necesita cuenta','nocuenta'],['sin cuenta','nocuenta'],['sin registro','nocuenta'],['sin registrarse','nocuenta'],['no necesite registro','nocuenta'],['no necesite cuenta','nocuenta'],['no pida cuenta','nocuenta'],['educacion fisica','educacionfisica'],['ef','educacionfisica'],['mates','matematicas'],['educacion plastica','plastica'],['sin dispositivos','sindisp'],['sin ordenadores','sindisp'],['sin moviles','sindisp'],['sin tabletas','sindisp'],['sin ordenador','sindisp'],['sin pantalla','sindisp'],['sin pantallas','sindisp'],['sin tablet','sindisp'],['sin tablets','sindisp'],['sin tableta','sindisp'],['sin movil','sindisp'],['sin dispositivo','sindisp'],['ciencias sociales','sociales'],['sin internet','sinred'],['sin conexion','sinred'],['sin wifi','sinred'],['voz en off','locucion'],['texto a voz','locucion'],['fake news','bulos'],['noticias falsas','bulos'],['flipped classroom','invertida'],['flipped','invertida'],['aula invertida','invertida'],['aprendizaje basado en proyectos','abp'],['pasar lista','asistencia'],['fichas interactivas','fichasinteractivas'],['ficha interactiva','fichasinteractivas'],['hacer grupos','gruposalazar'],['hacer equipos','gruposalazar'],['formar grupos','gruposalazar'],['formar equipos','gruposalazar'],['no habla espanol','traducir'],['no hablan espanol','traducir'],['no habla castellano','traducir'],['no hablan castellano','traducir'],['recien llegado','traducir'],['recien llegados','traducir'],['escape room','escape'],['semaforo verde','semverde'],['semaforo rojo','semrojo'],['semaforo amarillo','semamarillo'],['en rojo','semrojo'],['en amarillo','semamarillo'],['en verde','semverde'],['verde en el semaforo','semverde'],['en verde','semverde'],['verde en la guia','semverde'],['verde intef','semverde']];
 const QPHRASES=[['aprender a leer','lectoescritura'],['ensenar a leer','lectoescritura'],['leer y escribir','lectoescritura'],['lecto escritura','lectoescritura'],['metodo de lectura','lectoescritura'],['analisis sintactico','gramatica'],['sintaxis','gramatica'],['oraciones','gramatica'],
  ['cuerpo humano','cuerpohumano'],['tablas de multiplicar','multiplicar'],['tabla de multiplicar','multiplicar'],['calculo mental','calculomental'],['tiempo atmosferico','clima'],['cuenta atras','temporizador'],['pantalla verde','croma'],['placas tectonicas','tectonica'],
  ['lengua de signos','lenguadesignos'],['altas capacidades','altascapacidades'],['cadena alimentaria','cadenaalimentaria'],['cadena trofica','cadenaalimentaria'],['primeros auxilios','primerosauxilios'],['derechos humanos','derechoshumanos'],['arbol genealogico','arbolgenealogico'],
  ['sin anuncios','sinanuncios'],['sin anuncio','sinanuncios'],['sin publicidad','sinanuncios'],['libre de anuncios','sinanuncios'],['no tenga anuncios','sinanuncios'],['no tengan anuncios','sinanuncios'],['no tenga publicidad','sinanuncios'],['no tiene anuncios','sinanuncios'],['no lleve anuncios','sinanuncios'],['no lleva anuncios','sinanuncios'],
  ['sin instalar nada','enweb'],['sin instalar','enweb'],['sin instalarlo','enweb'],['sin instalacion','enweb'],['sin descargar nada','enweb'],['sin descargar','enweb'],['sin descargas','enweb'],['no se instala','enweb'],['no haya que instalar nada','enweb'],['no haya que instalar','enweb'],['no hay que instalar nada','enweb'],['no hay que instalar','enweb'],['en el navegador','enweb'],['desde el navegador','enweb'],['en navegador','enweb'],
  ['sin coste','gratis'],['sin pagar','gratis']];
 const CONANUNCIOS=new Set('duolingo educaplay delmundo timetoast vocaroo geogebra bolsa learningpaths symbaloo coolors cerebriti anatomy3d seterra truesize geogames appangea historicalmapchart classtools runningreality openclipart musicca photopea chatgpt wheelofnames'.split(' '));
 const NOANUNCIOS=new Set('wayground blooket edpuzzle bookcreator tuxpaint chatterpix padlet kialo desmos tinkercad freecad codeorg cospaces incredibox musictheory classroom classroomscreen jeopardylabs mindmup'.split(' '));
 const SEINSTALAN=new Set('obs openboard calibre lumi ardora jclic readwrite doctoform brisk stopmotion chatterpix scratchjr anatomy3d anki idoceo sigil vlc'.split(' '));
 const NOCTA=/ (?:sin (?:que )?(?:(?:el|la|los|las|mis|tus|sus) )?(?:(?:alumnado|alumnos|alumnas|alumno|alumna|ninos|ninas|nino|nina|estudiantes|chicos|chicas|chavales|familias) )?(?:(?:se|me|te|nos|les|le) )?(?:(?:tengan|tenga|tener|haya|necesiten|necesite|necesitar|necesidad|hacer|haga|hagan|pedir|pida|pidan|crear|creen|cree|poner|usar|dar) (?:que |de )?)?(?:(?:una|un|ningun|ninguna) )?|(?:no|ni) (?:se )?(?:necesita|necesite|necesitan|necesiten|pide|pida|piden|pidan|requiere|requiera|exige|exija|hace falta|haga falta|hay que)(?: (?:una|un|ningun|ninguna))? )(?:registr[a-z]*|dar(?:se)? de alta|den de alta|de de alta|alta|log ?in|logu?e[a-z]*|iniciar sesion|inicien sesion|inicie sesion|inicio de sesion|cuentas?(?: de (?:correo|email|google|usuario))?|correos?(?: electronicos?)?|e ?mails?|contrasenas?|usuarios?)(?= )/g;
 const MATERIAS=new Set('ingles frances aleman idiomas matematicas fisica quimica biologia ciencias economia musica plastica arte tecnologia astronomia geografia historia literatura robotica'.split(' ').map(stem));
 const SYNS=Object.fromEntries(Object.entries(SYN).map(([k,v])=>[stem(k),v]));
 const words=s=>norm(s).split(/[^a-z0-9ñ]+/).filter(Boolean);
 const CATKW={'aula:ia':'apoyo al aprendizaje','aula:cienc':'','aula:arte':''};
 const PROG='tecnologia informatica programar programacion';
 const SUBJ={geogebra:'matematicas geometria',desmos:'matematicas',phet:'ciencias fisica quimica biologia matematicas atomo molecula quimica energia fuerza movimiento gravedad electricidad circuitos electricos onda luz ph densidad gases celula genetica seleccion natural evolucion neurona efecto invernadero fracciones multiplicar multiplicacion ecuaciones funciones vectores probabilidad',gizmos:'ciencias fisica quimica biologia matematicas',
  bodymaps:'ciencias biologia anatomia',anatomy3d:'ciencias biologia anatomia cuerpohumano corazon cerebro hueso esqueleto musculo organo',vertebrados:'ciencias biologia',biomodel:'ciencias biologia quimica bioquimica celula mitosis adn genetica proteinas',
  worldview:'volcan volcanes incendios huracanes fenomenos naturales clima',ancientearth:'geologia placas tectonicas continentes',
  caligrafia:'lectoescritura escribir letras silabas',chatgpt:'chatbot asistente de ia',claude:'chatbot asistente de ia',gemini:'chatbot asistente de ia',copilot:'chatbot asistente de ia',schoolai:'chatbot',shotcut:'croma pantallaverde',bolsa:'economia',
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
 geacron:'historia mapas historicos imperios roma grecia egipto edad media edad moderna europa cronologia',kgeography:'geografia europa paises capitales banderas mapas',geosapiens:'geografia europa paises capitales mapas',
 edpuzzle:'youtube',padlet:'codigo qr',jotform:'codigo qr',canva:'periodico revista cartel',bookcreator:'periodico revista libro digital',sway:'periodico revista',
 dwdeutsch:'idiomas aleman lengua extranjera video comprension oral',duolingo:'idiomas lengua extranjera vocabulario',
  tv5monde:'idiomas frances lengua extranjera video comprension oral',gtranslate:'idiomas ingles frances aleman traductor traducir traduccion google translate imagen',apertium:'idiomas traductor traducir traduccion libre catalan gallego euskera software libre',deepl:'idiomas ingles frances aleman traductor traducir traduccion',dicta:'idiomas lengua ingles frances aleman dictado dictados ortografia escuchar',lekids:'ingles idiomas english primaria infantil canciones cuentos',leteens:'ingles idiomas english listening reading gramatica cambridge',writeimprove:'ingles idiomas english writing redaccion escribir corregir',forvo:'idiomas ingles frances aleman pronunciacion pronunciar acento',musescore:'musica',incredibox:'musica',musiclab:'musica componer melodia cancion',scratchjr:PROG+' infantil tableta tablet',gcompris:'infantil letras numeros colores logica juegos educativos lectoescritura leer lectura vocabulario gramatica frases ortografia braille calculo mental calculomental sumar restar multiplicar multiplicacion fracciones dinero reloj sistema solar ciclo del agua energia ajedrez sudoku tangram piano ritmo',tuxpaint:'infantil dibujo dibujar pintar plastica',musictheory:'musica',librecad:'dibujo tecnico tecnologia cad planos'};
 const IDX={};
 const flat=s=>' '+s.replace(/[^a-z0-9ñ]+/g,' ')+' ';
 const joinPh=s=>{let r=' '+s.replace(/[^a-z0-9ñ]+/g,' ')+' ';PHRASES.forEach(([a,b])=>{r=r.split(' '+a+' ').join(' '+b+' ')});return r.trim();};
 const ETN={I:'infantil',P:'primaria',S:'secundaria bachillerato eso'};
 TOOLS.forEach(t=>{const k=t.s+':'+t.cat,c=CAJA.t[t.id];
  const core=norm([t.d,t.a,t.p,SECTIONS[t.s].n,k in CATKW?CATKW[k]:SECTIONS[t.s].cats[t.cat],CAJA.cats[c[0]][0],c[3],SUBJ[t.id],c[1].map(e=>ETN[e]).join(' '),t.c,t.nota,t.coste,t.cta,t.s==='aula'&&/^no necesita/i.test(t.cta)?'nocuenta':'',/^ningun/i.test(t.disp||'')?'sindisp':'',/se instala/i.test(t.disp||'')?'sinred':'',c[6]?'semverde':'',c[7]||''].filter(Boolean).join(' '));
  const ads=CONANUNCIOS.has(t.id)||/anunci|publicidad/.test(norm((t.coste||'')+' '+(t.datos||'')).replace(/sin (anuncios|publicidad)/g,'')),
   web=!SEINSTALAN.has(t.id)&&!(/se instala/i.test(t.disp||'')&&!/navegador/i.test(t.disp)),
   tok=[ads?'':'sinanuncios',!ads&&(NOANUNCIOS.has(t.id)||/sin (anuncios|publicidad)/.test(norm((t.coste||'')+' '+(t.datos||''))))?'adfree':'',web?'enweb':''].filter(Boolean).join(' ');
  const ideas=joinPh(norm((t.i||[]).join(' ')+' '+(c[4]||''))),coreJ=joinPh(core)+(tok?' '+tok:''),name=joinPh(norm(t.n));
  IDX[t.id]={cq:' '+words(coreJ).filter(w=>!STOP.has(w)).join(' ')+' ',nc:norm(t.n.replace(/\s*\(.*\)/,'')).replace(/[^a-z0-9ñ]/g,''),nt:flat(name),ct:flat(coreJ),it:flat(ideas),nw:words(name),cwl:words(coreJ),sw:new Set(words(joinPh(norm(SUBJ[t.id]||''))).map(stem)),cw:new Set(words(coreJ).map(stem)),iw:new Set(words(ideas).map(stem))};});
 const forms=w=>[w,...(SYNS[stem(w)]||[])];
 const NOVERB=new Set('solar lunar polar nuclear familiar escolar popular lugar militar hogar collar mujer taller primer ayer placer alfiler cancer caracter lider super similar particular regular titular auxiliar peculiar singular vulgar dolar azucar'.split(' '));
 const verbo=w=>w.length<5||NOVERB.has(w)||/(ular|ilar|olar)$/.test(w)?null:/[ae]r$/.test(w)?w.slice(0,-1):/ir$/.test(w)?w.slice(0,-2)+'e':null;
 const near=(a,b)=>{if(a.length===b.length&&a!==b){const d=[];for(let k=0;k<a.length&&d.length<3;k++)if(a[k]!==b[k])d.push(k);if(d.length===2&&d[1]===d[0]+1&&a[d[0]]===b[d[1]]&&a[d[1]]===b[d[0]])return true;}
  if(Math.abs(a.length-b.length)>1||a===b)return a===b;let i=0,j=0,e=0;
  while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++e>1)return false;
   if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}}
  return e+(a.length-i)+(b.length-j)<=1;};
 const wordScore=(X,w)=>{let best=0;const sw=stem(w);
  if(X.nw.some(x=>x===w||stem(x)===sw))best=10;
  else if(w.length>=4&&(X.nw.some(x=>x.startsWith(w))||X.nc.startsWith(w)))best=8;
  else if(w.length<=2&&X.nw.some(x=>x.startsWith(w)))best=4.8;
  if(best<10&&w.length>=4&&w===X.nc)best=10;
  if(best<5){const fs=forms(w);for(let k=0;k<fs.length;k++){const f=fs[k],ok=f.includes(' ')?(X.nt.includes(' '+f+' ')||X.ct.includes(' '+f+' ')):X.cw.has(stem(f));
   if(ok){best=Math.max(best,k===0?5:Math.max(3,4-k*.15));break;}}}
  const vb=verbo(w);if(best<4&&vb&&X.cw.has(vb))best=4;
  if(best<4.5&&w.length>=4&&(X.nw.some(x=>x.length>=4&&x[0]===w[0]&&near(x,w))||(X.nc[0]===w[0]&&near(X.nc,w))))best=4.5;
  if(best<3&&w.length>=4&&X.cwl.some(x=>x.startsWith(w)))best=3;
  if(best<2&&forms(w).some(f=>f.includes(' ')?X.it.includes(' '+f+' '):(stem(f).length>3&&X.iw.has(stem(f)))))best=2;
  if(best<2&&vb&&X.iw.has(vb))best=2;
  if(best<1&&w.length>=5&&X.cwl.some(x=>x.length>=5&&near(x,w)))best=1;
  if(best>0){const extra=forms(w).slice(1).filter(f=>f.includes(' ')?(X.ct.includes(' '+f+' ')||X.it.includes(' '+f+' ')):(X.cw.has(stem(f))||X.iw.has(stem(f)))).length;best+=Math.min(.9,extra*.3);}
  if(best>=5&&best<8&&MATERIAS.has(sw)&&X.sw.has(sw))best+=1;
  return best;};
 const query=raw=>{let r=(' '+norm(raw).replace(/[^a-z0-9ñ]+/g,' ')+' ').replace(NOCTA,' nocuenta ').replace(/ sin (?:(?:el|la|los|las|un|una|unos|unas|ningun|ninguna|ni) )+/g,' sin ');
  PHRASES.concat(QPHRASES).forEach(([a,b])=>{r=r.split(' '+a+' ').join(' '+b+' ')});
  const ws=words(r),q=ws.filter((w,i)=>!STOP.has(w)&&ws[i-1]!=='sin'),f=q.filter(w=>!FLOJAS.has(w));return f.some(w=>w.length>2)?f:q.filter(w=>w!=='sin');};
 const NOMBRES={};TOOLS.forEach(t=>{NOMBRES[IDX[t.id].nc]=t;const m=t.n.match(/\((?:antes|ahora)?\s*([^)]+)\)/i);if(m){const a=norm(m[1]).replace(/[^a-z0-9ñ]/g,'');if(a.length>3&&!NOMBRES[a])NOMBRES[a]=t;}});
 const ALTRE=/^(?:(.*?) )?(?:alternativas?|parecid[ao]s?|similar(?:es)?|como|tipo|en vez de|en lugar de|igual que|sustitut[oa]s?(?: de)?|sustituir|reemplazar)(?: (?:a|al|de|del|que|para))? (.+)$/;
 const altDe=raw=>{const m=norm(raw).replace(/[^a-z0-9ñ]+/g,' ').trim().match(ALTRE);if(!m)return null;const ws0=m[2].split(' ');
  for(let s=0;s<ws0.length;s++){if(s&&!/^(a|al|de|del|que|para)$/.test(ws0[s-1]))continue;const ws=ws0.slice(s),antes=ws0.slice(0,Math.max(0,s-1)).join(' ');
  for(let k=ws.length;k>0;k--){const j=ws.slice(0,k).join('');let t=NOMBRES[j];
   if(!t&&j.length>=4){const pr=TOOLS.filter(o=>IDX[o.id].nc.startsWith(j));if(pr.length===1)t=pr[0];}
   if(!t&&j.length>=5)t=TOOLS.find(o=>IDX[o.id].nc.length>=5&&near(IDX[o.id].nc,j));
   if(t)return {t,resto:((m[1]||'')+' '+antes+' '+ws.slice(k).join(' ')).trim()};}}
  return null;};
 const ring=(g,t)=>{const i=g.indexOf(t);return g.slice(i+1).concat(g.slice(0,i));};
 const altLista=t=>{const c=CAJA.t[t.id],cat=TOOLS.filter(o=>CAJA.t[o.id][0]===c[0]),same=ring(cat.filter(o=>CAJA.t[o.id][3]===c[3]),t);
  return same.concat(ring(cat,t).filter(o=>!same.includes(o)));};
 const buscar=(raw,pool)=>{pool=pool||TOOLS;const al=altDe(raw);
  if(al){const ps=new Set(pool),cand=altLista(al.t).filter(o=>ps.has(o));
   if(query(al.resto).every(w=>FLOJAS.has(w)||GRATIS.has(w)))return {qs:[],exactas:cand,parecidas:[],alt:al.t};
   const r=buscar(al.resto,cand);r.alt=al.t;return r;}
  const qs=query(raw);if(!qs.length)return {qs,exactas:pool,parecidas:[]};
  const sg=qs.filter(w=>!GRATIS.has(w)),pr=sg.length===1&&sg[0].length>=4?TOOLS.filter(o=>IDX[o.id].nc.startsWith(sg[0])):[],tg=sg.length===1&&qs.length>1&&(NOMBRES[sg[0]]||(pr.length===1&&pr[0]));if(tg&&pool.includes(tg))return {qs:sg,exactas:[tg],parecidas:[]};
  const sc=pool.map(t=>{const X=IDX[t.id],v=qs.map(w=>wordScore(X,w));const fr=qs.length>1&&X.cq.includes(' '+qs.join(' ')+' ')?3:0;return {t,v,fr,hits:v.filter(Boolean).length,sum:v.reduce((a,b)=>a+b,0)+fr};});
  const by=(a,b)=>b.sum-a.sum;
  const pes=qs.map(w=>1/Math.log2(2+pool.filter(t=>wordScore(IDX[t.id],w)).length));
  const exactas=sc.filter(x=>x.hits===qs.length).sort(by).map(x=>x.t);
  const val=x=>x.v.reduce((a,n,i)=>a+n*pes[i],0)+x.fr*Math.min(...pes);
  let parecidas=exactas.length?[]:sc.filter(x=>x.hits>0).sort((a,b)=>val(b)-val(a));
  if(parecidas.length){const top=val(parecidas[0]);parecidas=parecidas.filter(x=>val(x)>=top*.6&&val(x)>=2*Math.min(...pes)).slice(0,12);}
  parecidas=parecidas.map(x=>x.t);
  const jun=norm(raw).replace(/[^a-z0-9ñ]/g,''),t0=jun.length>4&&pool.find(t=>IDX[t.id].nc===jun);
  if(t0)return {qs,exactas:[t0,...exactas.filter(t=>t!==t0)],parecidas:[]};
  return {qs,exactas,parecidas};};
 return {buscar,query};
}
function cajaListado(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const M=dkMotor(TOOLS,SECTIONS,CAJA);
 const B=window.DK_BASE||'';
 const EXT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
 const lead=t=>t.s==='aula'?t.a:t.s==='docente'?t.p:t.d;
 const SFN={r:'en rojo',a:'en amarillo',v:'en verde',g:'sin analizar'};
 const sfp=id=>{const c=CAJA.t[id],s=c[7]||'',k=/semrojo/.test(s)?'r':/semamarillo/.test(s)?'a':c[6]?'v':'g',l='Guía del INTEF: '+SFN[k];return `<span class="sfp sf-${k}" role="img" aria-label="${l}" title="${l}"></span>`};
 const card=t=>{const m=t.n.match(/^(.+?)\s*\((.+)\)$/),nm=m?m[1]:t.n,[cs,,hasLogo]=CAJA.t[t.id],[cn,ci]=CAJA.cats[cs];
  const lg=hasLogo?`<img src="${B}/logos/${t.id}.png?v=6" alt="" width="26" height="26" loading="lazy">`:`<b aria-hidden="true">${esc(t.n[0])}</b>`;
  const go=`<a class="td-x" href="${esc(t.url)}" rel="noopener" target="_blank">${EXT}<span class="sr">Abrir ${esc(nm)} (se abre en otra pestaña)</span></a>`;
  const head=`<div class="tc-h"><span class="lg">${lg}</span><h3><a class="tc-a" href="${B}/${t.id}/">${(i=>i<0?'':esc(nm.slice(0,i+1)))(nm.lastIndexOf(' '))}<span class="nw">${esc(nm.slice(nm.lastIndexOf(' ')+1))}${sfp(t.id)}</span></a>${m?`<small>${esc(m[2])}</small>`:''}</h3>${st.cat?go:''}</div><p>${esc(lead(t))}</p>`;
  // con una categoría elegida no se repite la etiqueta: la flecha sube junto al nombre
  return st.cat?`<article class="tc td nc">${head}</article>`:
   `<article class="tc td">${head}<div class="tc-f"><a class="tag" href="${B}/categorias/${cs}/"><svg viewBox="0 0 24 24" aria-hidden="true">${ci}</svg>${esc(cn)}</a>${go}</div></article>`;};
 const P=new URLSearchParams(location.search);
 const st={q:P.get('q')||'',nivel:P.get('nivel')||'',cat:P.get('cat')||'',libre:P.get('libre')==='1',verde:P.get('verde')==='1'};
 if(!['I','P','S'].includes(st.nivel))st.nivel='';if(!Object.prototype.hasOwnProperty.call(CAJA.cats,st.cat))st.cat='';st.q=st.q.slice(0,120);
 const qEl=$('lq'),nEl=$('lnv');qEl.maxLength=120;qEl.value=st.q;
 const setNv=v=>nEl.dkSet(v);setNv(st.nivel);
 const NV={I:'Infantil',P:'Primaria',S:'Secundaria y Bachillerato'};
 let sinT=0;const sinYa=new Set();
 const sinRes=q=>{clearTimeout(sinT);sinT=setTimeout(()=>{const t=q.toLowerCase().replace(/\s+/g,' ').trim().split(' ').slice(0,4).join(' ').slice(0,40);
  if(t.length<3||/@|\d{5,}/.test(t)||sinYa.has(t)||!window.goatcounter||!window.goatcounter.count)return;sinYa.add(t);
  window.goatcounter.count({path:'/busqueda-sin-resultados/'+encodeURIComponent(t),title:'Sin resultados: '+t,event:true});},2000);};
 function render(){
  const pool=TOOLS.filter(t=>(!st.nivel||CAJA.t[t.id][1].includes(st.nivel))&&(!st.cat||CAJA.t[t.id][0]===st.cat)&&(!st.libre||CAJA.t[t.id][5])&&(!st.verde||CAJA.t[t.id][6]));
  const r=M.buscar(st.q,pool),list=r.exactas.length?r.exactas:r.parecidas,aprox=!r.exactas.length&&r.parecidas.length>0;
  const an=r.alt&&r.alt.n.replace(/\s*\(.*\)$/,'');
  const note=r.alt&&list.length?`<p class="aprox">Alternativas a ${esc(an)}, primero las de su mismo apartado. <a href="${B}/${r.alt.id}/#h-alt">Cuándo elegir cada una, en su ficha →</a></p>`:aprox?`<p class="aprox">Ninguna herramienta tiene todas las palabras de «${esc(st.q)}». Estas tienen alguna:</p>`:'';
  if(!list.length&&st.q&&!st.nivel&&!st.cat&&!st.libre&&!st.verde)sinRes(st.q);else clearTimeout(sinT);
  $('lgrid').innerHTML=list.length?note+list.map(card).join(''):`<div class="empty"><p>No hay resultados${st.q?` para «${esc(st.q)}»`:''}.</p><p>Prueba con otra palabra o con lo que quieres hacer, por ejemplo «evaluar» o «vídeo»${st.nivel||st.cat||st.libre||st.verde?', o quita los filtros':''}.</p><p>¿Falta una herramienta? <a href="#contacto">Propónmela</a> y la reviso.</p><button type="button" class="btn solid" data-reset>Ver todas</button></div>`;
  document.querySelectorAll('#lcats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===st.cat));const lcd=$('lcd');if(lcd&&lcd.dkSet)lcd.dkSet(st.cat);
  const extra=[st.nivel?NV[st.nivel]:'',st.libre?'Software libre':'',st.verde?'Semáforo verde':''].filter(Boolean).join(' · ');$('lsl').setAttribute('aria-pressed',st.libre);$('lsv').setAttribute('aria-pressed',st.verde);
  $('lcount').textContent=`${list.length} ${list.length===1?'herramienta':'herramientas'}${aprox?(list.length===1?' parecida':' parecidas'):''}${extra?' · '+extra:''}`;
  const u=new URLSearchParams();if(st.q)u.set('q',st.q);if(st.nivel)u.set('nivel',st.nivel);if(st.cat)u.set('cat',st.cat);if(st.libre)u.set('libre','1');if(st.verde)u.set('verde','1');
  history.replaceState(null,'',location.pathname+(u.toString()?'?'+u:''));
 }
 qEl.addEventListener('input',()=>{st.q=qEl.value;render();});
 nEl.addEventListener('change',()=>{st.nivel=nEl.querySelector('input').value;render();});
 $('lcats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.cat=b.dataset.cat;render();});
 if($('lcd'))$('lcd').addEventListener('change',()=>{st.cat=$('lcd').querySelector('input').value;render();});
 $('lsl').addEventListener('click',()=>{st.libre=!st.libre;render();});
 $('lsv').addEventListener('click',()=>{st.verde=!st.verde;render();});
 document.addEventListener('click',e=>{if(e.target.closest('[data-reset]')){Object.assign(st,{q:'',nivel:'',cat:'',libre:false,verde:false});qEl.value='';setNv('');render();qEl.focus();}});
 render();
 const ch=$('lcats').querySelector('[aria-pressed=true]');if(ch&&st.cat)$('lcats').scrollLeft+=ch.getBoundingClientRect().left-$('lcats').getBoundingClientRect().left-16;
}
(()=>{const mq=matchMedia('(max-width:560px)'),els=[...document.querySelectorAll('#hq,#lq,#eq')];
 const f=()=>els.forEach(e=>{e.dataset.ph=e.dataset.ph||e.placeholder;e.placeholder=mq.matches?'Busca una herramienta…':e.dataset.ph;});
 f();mq.addEventListener('change',f);})();
addEventListener('beforeprint',()=>document.querySelectorAll('.faq details').forEach(d=>{d.open=true}));
(()=>{const B=window.DK_BASE||'',K='dk-caja',$=i=>document.getElementById(i);
 const lee=()=>{try{const d=JSON.parse(localStorage.getItem(K))||{},l=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'):[];return {h:l(d.h),s:l(d.s)}}catch(e){return {h:[],s:[]}}};
 const guarda=d=>{try{localStorage.setItem(K,JSON.stringify(d));pill();return true}catch(e){return false}};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const cj=n=>'<svg class="cj" viewBox="2 11 44 34" aria-hidden="true"><path d="M3 13h17l4 8H7z" fill="#9FB3FF"/><path d="M45 13H28l-4 8h17z" fill="#FF8A6B"/><path d="M8 21h32v17a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z" fill="#061033"/>'+(n?'<text x="24" y="37.6" text-anchor="middle"'+(n>99?' style="font-size:13px"':'')+'>'+(n>99?'99+':n)+'</text>':'<rect x="19" y="27" width="10" height="4" rx="2" fill="#9FB3FF"/>')+'</svg>';
 const pill=()=>{const d=lee(),n=d.h.length+d.s.length,p=document.querySelector('.mm-c'),mb=document.querySelector('.mm-b');
  if(p){p.classList.toggle('hay',!!n);p.querySelector('.cj-h').innerHTML=cj(n);p.querySelector('.cj-n').textContent=n?(n>99?'99+':n):'';p.setAttribute('aria-label',n?'Mi caja, '+n+(n===1?' guardada':' guardadas'):'Mi caja')}
  if(mb)mb.classList.toggle('hay',!!n);
  const cb=document.querySelector('.cj-b');if(cb){cb.querySelector('b').textContent=n?(n>99?'99+':n):'';cb.setAttribute('aria-label',n?'Mi caja, '+n+(n===1?' guardada':' guardadas'):'Mi caja')}};
 const pintas=[],otra=()=>{pill();pintas.forEach(f=>f())};addEventListener('pageshow',e=>{if(e.persisted)otra()});addEventListener('storage',e=>{if(e.key===K||e.key===null)otra()});
 document.querySelectorAll('[data-gc]').forEach(b=>{const [k,i]=b.dataset.gc.split(':');
  const r=b.classList.contains('gc-r'),t=r&&b.querySelector('.gc-t');
  const pinta=()=>{const si=lee()[k].includes(i);b.setAttribute('aria-pressed',si);if(r){b.setAttribute('aria-label',si?'En mi caja (pulsa para quitarla)':'Guardar en mi caja');if(!b.classList.contains('dice'))t.textContent=si?'En mi caja':'Guardar en mi caja'}else b.textContent=si?'En mi caja':'Guardar en mi caja'};
  b.hidden=false;pinta();pintas.push(pinta);b.addEventListener('click',()=>{const d=lee(),si=!d[k].includes(i);d[k]=si?[...d[k],i]:d[k].filter(x=>x!==i);
   if(!guarda(d)){if(r){t.textContent='Tu navegador no deja guardar';b.classList.add('dice')}else b.textContent='Tu navegador no deja guardar';return}
   if(r){b.classList.remove('tap');void b.offsetWidth;b.classList.add('tap');setTimeout(()=>b.classList.remove('tap'),600);t.textContent=si?'Guardada en tu caja':'Quitada de tu caja';b.classList.add('dice');clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('dice');pinta()},1600)}
   otra()})});
 pill();
 const el=$('mc'),D=window.DK_CAJA;if(!el||!D)return;
 const U=new URLSearchParams(location.search),val=(k,a)=>[...new Set(a)].filter(i=>Object.prototype.hasOwnProperty.call(D[k],i));
 const q=k=>val(k,(U.get(k)||'').split(',')),comp={h:q('h'),s:q('s')};let ver=comp.h.length+comp.s.length>0;
 const SV=p=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+p+'"/></svg>',X=SV('M6 6l12 12M18 6 6 18'),FL=SV('M5 12h14M13 6l6 6-6 6'),
  IL=SV('M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'),IP=SV('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13'),IG=SV('M12 5v14M5 12h14');
 const img=(i,s,a)=>'<img src="'+B+'/logos/'+i+'.png?v=6" alt="'+esc(a||'')+'" width="'+s+'" height="'+s+'">';
 const pl=(n,a,b)=>n+' '+(n===1?a:b),azar=t=>{let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))|0;return()=>{h=(h*1103515245+12345)|0;return((h>>>8)&65535)/65535}};
 const av=t=>{const a=$('mc-av');if(!a)return;a.textContent='';setTimeout(()=>{a.textContent=t},60)};
 const VACIAR='Vaciar la caja',SEGURO='¿Seguro? Pulsa otra vez para vaciar la caja';
 let tab='h',tcp=0;
 function dentro(d,sube){const inn=document.querySelector('#mc-cj .mc-in');if(!inn)return;const L=d[tab].slice(-6),n=L.length,r=azar(L.join()),an=Math.min(180,n*46+10);
  inn.classList.toggle('sube',!!sube);
  inn.innerHTML=L.map((i,k)=>{const x=D[tab][i],s=42+Math.round(r()*8),l=(180-an)/2+(n>1?k*(an-s)/(n-1):(an-s)/2)+(r()-.5)*6,
   y=(n<=4?(k%2?r()*3:-6+r()*3):(k%2?2+r()*6:-(6+r()*3)))-(tab==='s'?5:0),g=Math.round((r()-.5)*(n<=4?24:36)),
   c=tab==='s'?['se','<b>'+x[1]+'</b><small>min</small>']:x[1]?['',img(i,Math.round(s*.62))]:['le',esc(x[0].charAt(0))];
   return '<span'+(c[0]?' class="'+c[0]+'"':'')+' data-id="'+i+'" style="width:'+s+'px;height:'+s+'px;left:'+l.toFixed(1)+'px;z-index:'+(n<=4?1+k:(k%2?10+k:1+k))+';animation-delay:'+(.2+k*.05)+'s;transform:translateY('+(y+s*.2).toFixed(1)+'px) rotate('+g+'deg)">'+c[1]+'</span>'}).join('')}
 function sube(id){document.querySelectorAll('#mc-cj .mc-in>span').forEach(s=>{const on=s.dataset.id===id;s.dataset.t=s.dataset.t||s.style.transform;s.classList.toggle('up',on);s.style.transform=on?'translateY(-30px) rotate(0deg) scale(1.1)':s.dataset.t})}
 function pinta(anim){const m=lee(),d=ver?comp:{h:val('h',m.h),s:val('s',m.s)},n=d.h.length+d.s.length;
  $('mc-t').textContent=ver?'Una caja compartida':'Mi caja';
  if(!d[tab].length)tab=d.h.length?'h':'s';
  $('mc-n').textContent=n?[d.h.length?pl(d.h.length,'herramienta','herramientas'):'',d.s.length?pl(d.s.length,'sesión','sesiones'):''].filter(Boolean).join(' y '):'Tu caja está vacía';
  $('mc-p').textContent=!n?'Pulsa la caja de guardar en una herramienta o en una sesión y aparecerá aquí.':ver?'Ábrelas desde aquí o guárdalas en tu caja para tenerlas siempre a mano.':'Guardadas en este navegador, sin registro. Con el enlace las abres en otro equipo o las compartes.';
  $('mc-e').hidden=!!n;dentro(d,anim);
  if(!n){el.innerHTML='';return}
  const tabs='<div class="mc-tb" role="tablist" aria-label="Lo que hay en la caja">'+['h','s'].map(k=>'<button type="button" role="tab" id="mc-'+k+'" aria-controls="mc-pn" aria-selected="'+(tab===k)+'" tabindex="'+(tab===k?0:-1)+'" data-t="'+k+'"'+(d[k].length?'':' disabled')+'>'+(k==='h'?'Herramientas':'Sesiones')+' <span>'+d[k].length+'</span></button>').join('')+'</div>';
  const acc='<div class="mc-ac">'+(ver?'<button type="button" class="mc-b on" data-a="todo">'+IG+'<span>Guardarlo en mi caja</span></button><a class="mc-b" href="'+B+'/mi-caja/">Ver la mía</a>':
   '<button type="button" class="mc-b mc-m" data-movil>'+SV('M8.6 2.5h6.8a2.1 2.1 0 0 1 2.1 2.1v14.8a2.1 2.1 0 0 1-2.1 2.1H8.6a2.1 2.1 0 0 1-2.1-2.1V4.6a2.1 2.1 0 0 1 2.1-2.1zM10.5 18h3')+'<span>Añadir al móvil</span></button><button type="button" class="mc-b on" data-a="copia" aria-label="Copiar el enlace de tu caja">'+IL+'<span>Copiar el enlace</span></button><button type="button" class="mc-b mc-v" data-a="vacia" aria-label="'+VACIAR+'" title="'+VACIAR+'">'+IP+'<span aria-hidden="true">¿Vaciar?</span></button>')+'</div>';
  const quita=(k,i,t)=>ver?'':'<button type="button" class="mc-x" data-q="'+k+':'+i+'" aria-label="Quitar '+esc(t)+'">'+X+'</button>';
  const lista=tab==='h'?d.h.map(i=>{const x=D.h[i];return '<li class="mc-i" data-id="'+i+'"><a href="'+B+'/'+i+'/"><span class="lg">'+(x[1]?img(i,44):esc(x[0].charAt(0)))+'</span><b>'+esc(x[0])+'</b></a>'+quita('h',i,x[0])+'</li>'}).join(''):
   d.s.map(i=>{const x=D.s[i];return '<li class="mc-s" data-id="'+i+'"><a href="'+B+'/sesion/'+i+'/"><b>'+esc(x[0])+'</b><span class="mc-si">'+x[1]+' min · '+esc(x[2])+'</span><span class="mc-sb" aria-hidden="true">'+x[3].map(p=>'<i'+(p[1]?' class="on"':'')+' style="flex:'+p[0]+' 1 0"></i>').join('')+'</span><span class="mc-sf"><span class="mc-st">'+x[4].map(h=>img(h,24,D.h[h]?D.h[h][0]:'')).join('')+'</span><span class="mc-sv">'+FL+'</span></span></a>'+quita('s',i,x[0])+'</li>'}).join('');
  el.innerHTML='<div class="mc-bar">'+tabs+acc+'</div><div id="mc-pn" role="tabpanel" aria-labelledby="mc-'+tab+'"><ul class="mc-g'+(tab==='s'?' ses':'')+'">'+lista+'</ul></div>'}
 const tabA=k=>{tab=k;pinta(true);const b=$('mc-'+k);if(b)b.focus()};
 el.addEventListener('keydown',e=>{const b=e.target.closest('[role=tab]');if(!b||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const o=[...el.querySelectorAll('[role=tab]:not(:disabled)')],j=o.indexOf(b),t=e.key==='Home'?o[0]:e.key==='End'?o[o.length-1]:o[(j+(e.key==='ArrowRight'?1:o.length-1))%o.length];if(t)tabA(t.dataset.t)});
 el.addEventListener('mouseover',e=>{const li=e.target.closest('.mc-g li');sube(li?li.dataset.id:'')});
 el.addEventListener('mouseleave',()=>sube(''));
 el.addEventListener('focusin',e=>{const li=e.target.closest('.mc-g li');sube(li?li.dataset.id:'')});
 el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget))sube('')});
 el.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.t){if(b.dataset.t!==tab)tabA(b.dataset.t);return}
  if(b.dataset.q){const [k,i]=b.dataset.q.split(':'),n=[...el.querySelectorAll('[data-q]')].indexOf(b),li=b.closest('li'),nom=D[k][i][0],antes=tab;li.classList.add('fuera');
   setTimeout(()=>{const d=lee();d[k]=d[k].filter(x=>x!==i);guarda(d);pinta();const r=[...el.querySelectorAll('[data-q]')];
    if(!r.length){const a=document.querySelector('#mc-e a');if(a)a.focus();av('Quitada '+nom+'. Tu caja está vacía.')}
    else if(tab!==antes){$('mc-'+tab).focus();av('Quitada '+nom+'. No quedan '+(antes==='h'?'herramientas':'sesiones')+'.')}
    else{r[Math.min(n,r.length-1)].focus();av('Quitada '+nom+'.')}},200)}
  else if(b.dataset.a==='copia'){const d=lee(),p=[],t=b.querySelector('span');['h','s'].forEach(k=>{if(d[k].length)p.push(k+'='+d[k].join(','))});const u=location.origin+B+'/mi-caja/?'+p.join('&');clearTimeout(tcp);
   try{await navigator.clipboard.writeText(u);t.textContent='Enlace copiado';b.classList.add('ok');av('Enlace copiado')}catch(x){history.replaceState(null,'','?'+p.join('&'));t.textContent='Cópialo de la barra';av('No se pudo copiar. El enlace está en la barra de direcciones.')}
   tcp=setTimeout(()=>{t.textContent='Copiar el enlace';b.classList.remove('ok')},4000)}
  else if(b.dataset.a==='vacia'){if(b.dataset.ok){guarda({h:[],s:[]});pinta();const a=document.querySelector('#mc-e a');if(a)a.focus();av('Caja vaciada')}
   else{b.dataset.ok=1;b.setAttribute('aria-label',SEGURO);av(SEGURO);setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.setAttribute('aria-label',VACIAR)}},4000)}}
  else if(b.dataset.a==='todo'){const d=lee();if(guarda({h:[...new Set([...d.h,...comp.h])],s:[...new Set([...d.s,...comp.s])]})){ver=false;history.replaceState(null,'',location.pathname);pinta();const c=el.querySelector('[data-a=copia]');if(c)c.focus();av('Guardado en tu caja')}else{b.querySelector('span').textContent='Tu navegador no deja guardar'}}});
 pintas.push(()=>{const a=document.activeElement,id=a&&a.id,q=a&&a.dataset&&a.dataset.q;pinta();const v=id?$(id):q?el.querySelector('[data-q="'+q+'"]'):null;if(v)v.focus()});
 if(!ver){const d=lee(),v={h:val('h',d.h),s:val('s',d.s)};if(v.h.length!==d.h.length||v.s.length!==d.s.length)guarda(v)}
 pinta(true);
})();
if(["127.0.0.1","localhost"].includes(location.hostname))import((window.DK_BASE||"")+"/agentation-local.js").catch(()=>{});
document.querySelectorAll('.vd[data-yt], .vd[data-mp4]').forEach(b => b.addEventListener('click', () => {
  const w = document.createElement('div');
  w.className = b.className + ' on';
  const nombre = b.getAttribute('aria-label') || 'Tutorial';
  let r;
  if (b.dataset.mp4) {
    r = document.createElement('video');
    r.src = b.dataset.mp4; r.controls = true; r.autoplay = true; r.playsInline = true;
    r.setAttribute('aria-label', nombre);
    const t = document.createElement('track');
    t.kind = 'subtitles'; t.srclang = 'es'; t.label = 'Español';
    t.src = b.dataset.mp4.replace(/\.mp4$/, '.vtt');
    r.append(t);
  } else {
    r = document.createElement('iframe');
    r.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.yt) + '?autoplay=1&rel=0&hl=es' + (b.dataset.ytx || '');
    r.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    r.allowFullscreen = true; r.title = nombre;
  }
  w.append(r); b.replaceWith(w); r.focus();
}));
document.querySelectorAll('.ci-b').forEach(b => b.addEventListener('click', () => {
  const p = b.closest('.ci').classList.toggle('parada');
  b.setAttribute('aria-pressed', p); b.setAttribute('aria-label', p ? 'Reanudar las citas' : 'Pausar las citas');
}));
(()=>{const fh=document.querySelector('.fh')||document.querySelector('main.se .pg-h'),bm=document.querySelector('.bm');if(!fh||!bm)return;
 const v=()=>bm.classList.toggle('vis',fh.getBoundingClientRect().bottom<0);addEventListener('scroll',v,{passive:true});v()})();
(()=>{
 const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 if(app){document.documentElement.classList.add('dk-app');return}
 let ins=null;const tactil=matchMedia('(pointer:coarse)').matches;
 const ya=()=>document.querySelectorAll('.dkm-ya').forEach(b=>b.hidden=!ins);
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();if(tactil){ins=e;ya()}});
 addEventListener('appinstalled',()=>{ins=null;document.documentElement.classList.add('dk-app')});
 const pasos=()=>{const m=document.getElementById('movil');if(!m)return;m.hidden=false;ya();
  const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(()=>{m.scrollIntoView({behavior:quieto?'auto':'smooth',block:'start'});m.focus({preventScroll:true})})};
 const instala=async()=>{if(!ins)return false;const e=ins;ins=null;ya();e.prompt();try{await e.userChoice}catch(_){}return true};
 document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-movil]');if(b){e.preventDefault();if(await instala())return;if(document.getElementById('movil'))pasos();else if(b.href)location.href=b.href;return}
  if(e.target.closest('.dkm-ya')){e.preventDefault();instala()}});
 if(location.hash==='#movil')addEventListener('load',()=>setTimeout(pasos,60));
})();
(function(){var n=document.querySelector('.mF');if(!n)return;var S=[].slice.call(document.querySelectorAll('section.sub[data-m]')),sl=n.querySelector('.dd');
function ver(m){[].forEach.call(n.querySelectorAll('a[data-m]'),function(x){x.classList.toggle('on',x.dataset.m===m)});S.forEach(function(s){s.hidden=m!=='*'&&s.dataset.m!==m});document.body.classList.toggle('mF-uno',m!=='*');if(sl&&sl.dkSet)sl.dkSet(m);
history.replaceState(null,'',m==='*'?location.pathname:'#'+m)}
n.addEventListener('click',function(e){var a=e.target.closest('a[data-m]');if(!a)return;e.preventDefault();ver(a.dataset.m)});
if(sl)sl.addEventListener('change',function(){ver(sl.querySelector('input').value)});
var h=decodeURIComponent(location.hash.slice(1));if(h&&n.querySelector('a[data-m="'+h+'"]'))ver(h)})();
