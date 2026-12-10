const escape = (value = '') => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const diagonal = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 17 17 7M7 7h10v10\"/></svg>";
const up = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 19V5m-6 6 6-6 6 6\"/></svg>";
const plus = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>";
const photoSizes = {
  "banos-adventure": [
    1200,
    1600
  ],
  "quito-historic-center": [
    1098,
    1192
  ],
  "quito-equator": [
    900,
    1600
  ],
  "quito-baroque-interior": [
    900,
    1600
  ],
  "quito-night": [
    900,
    1600
  ],
  "volcano-sunset": [
    1600,
    1067
  ],
  "llamas": [
    1600,
    1200
  ],
  "local-portrait": [
    954,
    1600
  ],
  "cloud-mountains": [
    1600,
    1067
  ],
  "cloud-forest-hike": [
    1179,
    1549
  ],
  "cuenca-el-cajas": [
    1200,
    1600
  ],
  "cuenca-cathedral": [
    1377,
    1600
  ],
  "ingapirca": [
    1600,
    1068
  ],
  "cuenca-architecture": [
    1438,
    1600
  ],
  "cuenca-rooftops": [
    960,
    1180
  ],
  "cuenca-sunset": [
    1179,
    882
  ],
  "crater-lake": [
    1600,
    1067
  ],
  "banos-waterfall": [
    1179,
    782
  ],
  "banos-courtyard": [
    900,
    600
  ],
  "banos-basilica": [
    1600,
    1064
  ],
  "banos-volcano": [
    1600,
    1171
  ],
  "market-crafts": [
    1179,
    844
  ],
  "market-local-flavors": [
    900,
    1600
  ],
  "highland-volcano": [
    852,
    1600
  ],
  "market-produce": [
    1161,
    610
  ],
  "market-music": [
    720,
    891
  ],
  "market-wool": [
    720,
    393
  ],
  "hacienda-bedroom": [
    1195,
    900
  ],
  "hacienda-dining-room": [
    1600,
    900
  ],
  "hacienda-interior": [
    1009,
    1600
  ],
  "hacienda-courtyard-blue": [
    1600,
    1066
  ],
  "hacienda-horses": [
    1067,
    1600
  ],
  "villa": [
    990,
    652
  ],
  "garden": [
    1800,
    1200
  ],
  "bird": [
    1280,
    1024
  ]
};
// Captions describe the image without attributing an unidentified property or person.
const photos = {
  quito: [['quito-historic-center','Quito’s historic center','Centro histórico de Quito'],['quito-baroque-interior','Gilded Baroque church interior','Interior barroco dorado de una iglesia'],['quito-equator','At the equatorial line','En la línea ecuatorial'],['quito-night','Quito after dark','Quito al anochecer']],
  markets: [['market-crafts','Andean textiles and crafts','Tejidos y artesanías andinas'],['market-produce','Fresh produce at the market','Productos frescos del mercado'],['market-local-flavors','Local flavors and traditions','Sabores y tradiciones locales'],['market-wool','Wool and natural fibers','Lana y fibras naturales'],['market-music','Music and craftsmanship','Música y artesanía']],
  banos: [['banos-waterfall','Along the waterfall route','Por la ruta de las cascadas'],['banos-adventure','Paths beside the falls','Senderos junto a las cascadas'],['banos-basilica','The Basilica of Baños','La basílica de Baños'],['banos-volcano','Volcanic scenery around Baños','Paisajes volcánicos alrededor de Baños'],['banos-courtyard','A quiet courtyard in Baños','Un tranquilo patio en Baños']],
  sun: [['volcano-sunset','An Andean peak at sunset','Una cumbre andina al atardecer'],['cloud-mountains','Clouds over the highlands','Nubes sobre las tierras altas'],['cloud-forest-hike','Exploring the cloud forest','Explorando el bosque nublado'],['llamas','Llamas in the highlands','Llamas en las tierras altas'],['local-portrait','Andean clothing and traditions','Vestimenta y tradiciones andinas']],
  cuenca: [['cuenca-sunset','Cuenca’s domes at sunset','Cúpulas de Cuenca al atardecer'],['cuenca-rooftops','Cuenca from above','Cuenca desde las alturas'],['cuenca-cathedral','The New Cathedral of Cuenca','La Catedral Nueva de Cuenca'],['cuenca-architecture','Historic architecture in Cuenca','Arquitectura histórica de Cuenca']],
  inca: [['ingapirca','The archaeological complex of Ingapirca','El complejo arqueológico de Ingapirca']],
  cajas: [['cuenca-el-cajas','Lakes and páramo in El Cajas','Lagunas y páramo en El Cajas']],
  haciendas: [['hacienda-courtyard-blue','A colorful highland hacienda','Una colorida hacienda andina'],['hacienda-bedroom','A traditional hacienda guest room','Una habitación de hacienda tradicional'],['hacienda-dining-room','The hacienda dining room','El comedor de la hacienda'],['hacienda-interior','Inside a historic hacienda','Interior de una hacienda histórica'],['hacienda-horses','Horses and hacienda gardens','Caballos y jardines de hacienda'],['crater-lake','A highland crater lake','Una laguna de cráter andina'],['highland-volcano','Volcanoes along the Andean route','Volcanes de la ruta andina']]
};
// Per-photograph focal points, reviewed in both desktop and mobile frames.
const composition = {
  "quito-historic-center": [
    "50% 65%",
    "50% 68%"
  ],
  "quito-baroque-interior": [
    "50% 50%",
    "50% 50%",
    "contain"
  ],
  "quito-equator": [
    "50% 68%",
    "50% 70%"
  ],
  "quito-night": [
    "50% 78%",
    "50% 80%"
  ],
  "market-crafts": [
    "50% 52%",
    "48% 52%"
  ],
  "market-produce": [
    "50% 58%",
    "52% 58%",
    "contain"
  ],
  "market-local-flavors": [
    "50% 60%",
    "50% 62%"
  ],
  "market-wool": [
    "65% 45%",
    "67% 45%"
  ],
  "market-music": [
    "50% 65%",
    "50% 65%"
  ],
  "banos-waterfall": [
    "36% 50%",
    "36% 52%"
  ],
  "banos-adventure": [
    "50% 50%",
    "50% 50%",
    "contain"
  ],
  "banos-basilica": [
    "75% 48%",
    "76% 48%"
  ],
  "banos-volcano": [
    "50% 42%",
    "50% 42%"
  ],
  "banos-courtyard": [
    "50% 52%",
    "50% 54%"
  ],
  "volcano-sunset": [
    "48% 45%",
    "48% 45%"
  ],
  "cloud-mountains": [
    "50% 57%",
    "50% 57%"
  ],
  "cloud-forest-hike": [
    "50% 58%",
    "50% 58%"
  ],
  "llamas": [
    "50% 35%",
    "50% 35%"
  ],
  "local-portrait": [
    "50% 0%",
    "50% 0%"
  ],
  "cuenca-sunset": [
    "47% 54%",
    "47% 54%"
  ],
  "cuenca-rooftops": [
    "50% 25%",
    "50% 22%"
  ],
  "cuenca-cathedral": [
    "50% 72%",
    "50% 72%"
  ],
  "cuenca-architecture": [
    "50% 15%",
    "50% 13%"
  ],
  "ingapirca": [
    "60% 55%",
    "60% 55%",
    "contain"
  ],
  "cuenca-el-cajas": [
    "50% 72%",
    "50% 72%"
  ],
  "hacienda-courtyard-blue": [
    "50% 54%",
    "50% 54%",
    "contain"
  ],
  "hacienda-bedroom": [
    "60% 55%",
    "60% 55%"
  ],
  "hacienda-dining-room": [
    "50% 50%",
    "50% 50%",
    "contain"
  ],
  "hacienda-interior": [
    "50% 42%",
    "50% 42%"
  ],
  "hacienda-horses": [
    "50% 58%",
    "50% 58%"
  ],
  "crater-lake": [
    "50% 55%",
    "50% 55%"
  ],
  "highland-volcano": [
    "50% 40%",
    "50% 39%"
  ],
  "villa": [
    "55% 58%",
    "55% 58%"
  ],
  "garden": [
    "50% 55%",
    "50% 55%"
  ],
  "bird": [
    "53% 50%",
    "53% 50%",
    "contain"
  ]
};

function normalize(source) {
  return source.replace(/&#xA0;|&nbsp;/gi,' ').replace(/&#x20;/gi,' ').replace(/&#x9;/gi,' ')
    .replaceAll('**','').replace(/(^|\s)\*|\*(?=\s|$)/g,'$1').replaceAll('\\','')
    .split('\n').map(line=>line.replace(/^\s*#{1,6}\s*/,'').replace(/^\s*\d+\.\s*/,'').trim()).join('\n');
}
function section(source,start,end) {
  const index=source.indexOf(start);
  if(index<0) throw new Error('Missing Andes heading: '+start);
  const bodyStart=source.indexOf('\n',index);
  const bodyEnd=end?source.indexOf(end,bodyStart):source.length;
  if(end&&bodyEnd<0) throw new Error('Missing Andes boundary: '+end);
  return source.slice(bodyStart,bodyEnd).trim();
}
function prose(source) {
  return source.split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).map(p=>'<p>'+escape(p.replace(/\s+/g,' '))+'</p>').join('');
}
function carousel(items,id,locale) {
  const es=locale==='es',count=items.length;
  return '<div class="andes-carousel" data-andes-carousel role="region" aria-roledescription="'+(es?'carrusel':'carousel')+'" aria-label="'+escape(items[0][es?2:1])+'">'
    +'<div class="andes-carousel__track" id="'+id+'-photos" data-andes-track tabindex="0" aria-label="'+(es?'Fotografías. Desliza o usa las flechas del teclado.':'Photographs. Swipe or use the arrow keys.')+'">'
    +items.map(([name,en,sp,existing],index)=>{
      const caption=es?sp:en,src='/assets/images/'+(existing||'andes-'+name+'.webp');
      const [imageWidth,imageHeight] = photoSizes[name] || [1600,1200];
      const [desktop, mobile, fit = 'cover'] = composition[name] || ['50% 50%', '50% 50%'];
      const framing = '--photo-focus:'+desktop+';--photo-focus-mobile:'+mobile+';--photo-fit:'+fit+';--photo-ratio:'+(imageWidth/imageHeight);
      const smallWidth=Math.round(imageWidth*Math.min(800/imageWidth,800/imageHeight,1));
      const small=existing?'':' srcset="/assets/images/andes-'+name+'-800.webp '+smallWidth+'w, '+src+' '+imageWidth+'w" sizes="(max-width: 760px) 88vw, 43vw"';
      return '<figure class="andes-carousel__slide" role="group" aria-roledescription="'+(es?'diapositiva':'slide')+'" aria-label="'+(index+1)+' / '+count+'"><button type="button" data-gallery-item data-src="'+src+'" data-alt="'+escape(caption)+'" aria-label="'+(es?'Ampliar imagen':'Enlarge image')+': '+escape(caption)+'"><img style="'+framing+'" src="'+src+'"'+small+' alt="'+escape(caption)+'" width="'+imageWidth+'" height="'+imageHeight+'" loading="lazy" decoding="async"><span class="andes-carousel__enlarge" aria-hidden="true">'+diagonal+'</span></button><figcaption>'+escape(caption)+'</figcaption></figure>';
    }).join('')+'</div>'
    +(count>1?'<div class="andes-carousel__controls"><span class="andes-carousel__count" data-andes-count aria-live="polite" aria-atomic="true">01 / '+String(count).padStart(2,'0')+'</span><div><button type="button" data-andes-prev aria-controls="'+id+'-photos" aria-label="'+(es?'Foto anterior':'Previous photo')+'" disabled>'+arrow+'</button><button type="button" data-andes-next aria-controls="'+id+'-photos" aria-label="'+(es?'Foto siguiente':'Next photo')+'">'+arrow+'</button></div></div>':'')+'</div>';
}
function itinerary(raw,count,locale,id,noteMarker) {
  const es=locale==='es',pattern=/^(?:Day|Día)\s+(\d+)\s*[·–—:-]\s*([^\n]+)/gm,matches=[...raw.matchAll(pattern)];
  if(matches.length!==count)throw new Error(id+': expected '+count+' itinerary days, got '+matches.length);
  const first=matches[0].index,intro=raw.slice(0,first).replace(/^(?:Itinerary|Itinerario)[^\n]*\n*/i,'').trim();
  const notes=noteMarker?raw.indexOf(noteMarker,first):-1,lastEnd=notes>=0?notes:raw.length;
  const days=matches.map((match,index)=>{
    if(Number(match[1])!==index+1)throw new Error(id+': unordered day '+match[1]);
    const body=raw.slice(match.index+match[0].length,matches[index+1]?.index??lastEnd).trim();
    return '<li><div class="andes-itinerary__day"><span>'+(es?'Día':'Day')+' '+match[1]+'</span><h5>'+escape(match[2])+'</h5></div>'+prose(body)+'</li>';
  }).join('');
  return {intro:prose(intro),details:'<details class="andes-itinerary" id="'+id+'-itinerary"><summary><span>'+(es?'Ver itinerario de '+count+' días':'View '+count+'-day itinerary')+'</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><ol>'+days+'</ol></details>',note:notes>=0?'<div class="andes-story__note">'+prose(raw.slice(notes))+'</div>':''};
}
export function renderAndesIntro(locale,rawSource) {
  const source=normalize(rawSource);
  return prose(section(source,locale==='es'?'Sobre la región andina':'About the Andean region',locale==='es'?'Excursiones de un día desde Quito':'Day Tours from Quito'));
}
export function renderAndesPrograms(locale,rawSource) {
  const es=locale==='es',source=normalize(rawSource);
  const title={
    quito:es?'Quito: Patrimonio de la Humanidad y la Mitad del Mundo':'Quito: World Heritage Site &The Equator',
    markets:es?'Descubre los coloridos mercados del Ecuador':"Experience Ecuador's Colorful Markets",
    banos:es?'Aventura en el corazón del Ecuador: Baños':'Adventure in the Heart of Ecuador: Baños',
    haciendas:es?'Tour de haciendas':'Haciendas Tour',
    cuenca:es?'Cuenca fascinante y sus alrededores':'Fascinating Cuenca and its Surroundings',
    exploreCuenca:es?'Recorrido por Cuenca':'Exploring Cuenca',
    inca:es?'Camino del Inca e Ingapirca':'Inca Trail and Ingapirca',
    crafts:es?'Pueblos artesanales':'Craft-Making Villages',
    cajas:es?'Parque Nacional El Cajas':'El Cajas National Park',
    sun:es?'Ecuador: Tierra del Sol':'Ecuador : Land of Sun'
  };
  const href=path=>(es?'':'/en')+path;
  const duration=(d,n)=>es?d+' días / '+n+' noches':d+' days / '+n+' nights';
  const inquiry=name=>'<a class="text-link" href="'+href('/plan-your-trip/')+'?destination=andes&amp;experience='+encodeURIComponent(name)+'">'+(es?'Consultar este programa':'Ask about this program')+' '+arrow+'</a>';
  const row=({id,heading,meta,copy,images,reverse=false,extra=''})=>'<article class="andes-story'+(reverse?' andes-story--reverse':'')+'" id="'+id+'"><div class="andes-story__visual">'+carousel(images,id,locale)+'</div><div class="andes-story__copy">'+(meta?'<span class="andes-story__meta">'+escape(meta)+'</span>':'')+'<h4>'+escape(heading)+'</h4>'+copy+extra+'</div></article>';
  const group=(id,n,heading,content)=>'<section class="andes-chapter" id="'+id+'" aria-labelledby="'+id+'-heading"><header class="andes-chapter__heading"><span>'+n+'</span><h3 id="'+id+'-heading">'+heading+'</h3><a href="#andes-programs" aria-label="'+(es?'Volver a las cinco experiencias':'Back to the five experiences')+'">'+up+'</a></header>'+content+'</section>';
  const nonoPhotos=[['villa','Villa Doris in Nono','Villa Doris en Nono','villa-doris-aerial.webp'],['garden','The gardens of Villa Doris','Los jardines de Villa Doris','villa-doris-lawn.webp'],['bird','Hummingbirds of the cloud forest','Colibríes del bosque nublado','villa-doris-hummingbird.webp']];
  const nono=row({id:'nono-villa-doris',heading:'Villa Doris',meta:es?'Nono · Bosque nublado':'Nono · Cloud forest',images:nonoPhotos,copy:'<p>'+(es?'Conoce Villa Doris, una propiedad de Inca Holidays en Nono, y explora la Ecoruta del Colibrí.':'Discover Villa Doris, an Inca Holidays property in Nono, and explore the Eco-route of the Hummingbird.')+'</p><a class="text-link" href="'+href('/villa-doris/')+'">'+(es?'Conocer Villa Doris y sus programas':'Explore Villa Doris and its programs')+' '+arrow+'</a>'});
  const quito=row({id:'quito-equator',heading:title.quito.replace('&The','& The'),meta:es?'Excursión de un día':'Day tour',images:photos.quito,reverse:true,copy:prose(section(source,title.quito,title.markets)),extra:inquiry(title.quito.replace('&The','& The'))});
  const marketSource=section(source,title.markets,title.banos),marketNames=['Otavalo','Guamote','Saquisilí','Pujilí'];
  const marketDetails=marketNames.map((name,i)=>{
    const raw=section(marketSource,name,marketNames[i+1]),lines=raw.replace(/^:\s*/,'').split('\n');
    const schedule=lines.filter(l=>/^(Daily departures|Main market day|Departures|Salidas|Día principal)/.test(l));
    const body=lines.filter(l=>!schedule.includes(l)).join('\n');
    return '<details class="andes-market"><summary><span>'+name+'<small>'+schedule.map(escape).join('<br>')+'</small></span><span class="andes-market__plus" aria-hidden="true">'+plus+'</span></summary><div>'+prose(body)+'</div></details>';
  }).join('');
  const markets=row({id:'andean-markets',heading:title.markets,meta:es?'Cultura · Artesanía · Gastronomía':'Culture · Crafts · Local food',images:photos.markets,copy:prose(marketSource.slice(0,marketSource.indexOf('Otavalo'))),extra:'<div class="andes-markets">'+marketDetails+'</div>'+inquiry(title.markets)});
  const banosProgram=itinerary(section(source,title.banos,title.haciendas),3,locale,'banos',es?'Alojamiento recomendado:':'Recommended accommodation:');
  const banos=row({id:'banos-adventure',heading:title.banos,meta:duration(3,2),images:photos.banos,reverse:true,copy:banosProgram.intro,extra:banosProgram.details+banosProgram.note+inquiry(title.banos)});
  const sunProgram=itinerary(section(source,title.sun),11,locale,'land-of-sun');
  const sun=row({id:'ecuador-land-of-sun',heading:title.sun.replace('Ecuador :','Ecuador:'),meta:duration(11,10),images:photos.sun,copy:sunProgram.intro,extra:sunProgram.details+inquiry(title.sun.replace('Ecuador :','Ecuador:'))});
  const cuencaIntro=section(source,title.cuenca,title.exploreCuenca).replace(/^(Full-Day Tours|Excursiones de un día completo)\s*/,'');
  const cuenca='<div class="andes-chapter__intro">'+prose(cuencaIntro)+'</div>'
    +row({id:'exploring-cuenca',heading:title.exploreCuenca,meta:es?'Excursión de un día completo':'Full-day tour',images:photos.cuenca,reverse:true,copy:prose(section(source,title.exploreCuenca,title.inca)),extra:inquiry(title.exploreCuenca)})
    +row({id:'inca-trail-ingapirca',heading:title.inca,meta:es?'Excursión de un día completo':'Full-day tour',images:photos.inca,copy:prose(section(source,title.inca,title.crafts)),extra:inquiry(title.inca)})
    +row({id:'craft-making-villages',heading:title.crafts,meta:es?'Excursión de un día completo':'Full-day tour',images:[photos.markets[4],photos.markets[3]],reverse:true,copy:prose(section(source,title.crafts,title.cajas)),extra:inquiry(title.crafts)})
    +row({id:'el-cajas',heading:title.cajas,meta:es?'Excursión de un día completo':'Full-day tour',images:photos.cajas,copy:prose(section(source,title.cajas,title.sun)),extra:inquiry(title.cajas)});
  const haciendaProgram=itinerary(section(source,title.haciendas,title.cuenca),8,locale,'haciendas',es?'El programa incluye':'Program includes');
  const haciendas=row({id:'haciendas-tour',heading:title.haciendas,meta:duration(8,7),images:photos.haciendas,reverse:true,copy:haciendaProgram.intro,extra:haciendaProgram.details+haciendaProgram.note+inquiry(title.haciendas)});
  const categories=[
    ['nono',es?'Nono y el bosque nublado':'Nono & the Cloud Forest',nono],
    ['day-tours',es?'Excursiones de un día desde Quito':'Day Tours from Quito',quito+markets],
    ['multi-day',es?'Experiencias de varios días':'Multi-Day Experiences',banos+sun+'<p class="andes-chapter__crosslink">'+(es?'Otra ruta de varios días:':'Another multi-day journey:')+' <a href="#historic-haciendas">'+(es?'Tour de haciendas · 8 días / 7 noches':'Haciendas Tour · 8 days / 7 nights')+' '+arrow+'</a></p>'],
    ['cuenca',title.cuenca,cuenca],
    ['historic-haciendas',es?'Haciendas históricas':'Historic Haciendas',haciendas]
  ];
  return '<section class="andes-programs andes-editorial" id="andes-programs"><div class="andes-programs__intro section section--muted"><div class="shell"><div class="section-heading"><span class="eyebrow">'+(es?'Encuentra tu experiencia':'Find your experience')+'</span><h2>'+(es?'Cinco formas de descubrir los Andes.':'Five ways to discover the Andes.')+'</h2><p>'+(es?'Explora una salida de un día, una estancia en Nono o una ruta de varios días.':'Choose a day tour, a stay in Nono or a multi-day journey.')+'</p></div><nav class="andes-editorial-nav" aria-label="'+(es?'Experiencias andinas':'Andean experiences')+'">'+categories.map(([id,heading],i)=>'<a href="#'+id+'"><span>0'+(i+1)+'</span><strong>'+heading+'</strong>'+arrow+'</a>').join('')+'</nav></div></div><div class="shell andes-programs__chapters">'+categories.map(([id,heading,content],i)=>group(id,'0'+(i+1),heading,content)).join('')+'</div></section>';
}
