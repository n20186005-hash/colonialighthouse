import type { Locale } from './nearby';

const locales = ['es', 'en', 'zh', 'gn', 'pt'] as const;
type LocalText = readonly [string, string, string, string, string];

function local(text: LocalText, lang: Locale) {
  return text[locales.indexOf(lang)];
}

export const visitLabels = {
  es: { discover: 'Antes de la visita', feature: 'Lo más destacado', appeal: 'Historia, paisaje y experiencia', onsite: 'En el lugar', transport: 'Dirección y mapa', country: 'País', locality: 'Localidad', name: 'Nombre local', kind: 'Tipo de lugar', qHours: '¿Qué día y a qué hora conviene ir?', qDuration: '¿Cuánto tiempo debo reservar?', qPractical: '¿Cómo organizo la visita?', hoursLink: 'Consultar horarios y entradas' },
  en: { discover: 'Plan your visit', feature: 'Highlights', appeal: 'History, setting and experience', onsite: 'On site', transport: 'Address and directions', country: 'Country', locality: 'Locality', name: 'Local name', kind: 'Type of place', qHours: 'Which days and hours can I visit?', qDuration: 'How much time should I allow?', qPractical: 'How should I plan the visit?', hoursLink: 'Check opening hours and tickets' },
  zh: { discover: '到访前先了解', feature: '景点特色', appeal: '历史、景观与现场体验', onsite: '现场游览须知', transport: '地址与交通导航', country: '国家', locality: '所在地区', name: '当地名称', kind: '景点类型', qHours: '哪几天、什么时间可以参观？', qDuration: '参观这一站要预留多久？', qPractical: '怎样安排这一站比较顺？', hoursLink: '查阅开放时间与购票信息' },
  gn: { discover: 'Eikuaa reho mboyve', feature: 'Mbaʼe ojehecharamovéva', appeal: 'Tembiasakue, tekoha ha jeguata', onsite: 'Ñemoñeʼẽ tenda peguarã', transport: 'Tenda ha tape', country: 'Tetã', locality: 'Táva térã tenda', name: 'Tenda réra', kind: 'Tenda ñemohenda', qHours: 'Mbaʼe árape ha aravópe ikatu aha?', qDuration: 'Mboy aravoʼi añongatu ko tendápe?', qPractical: 'Mbaʼéichapa amohenda ko jeguata?', hoursLink: 'Ehecha jeike aravo ha repykue' },
  pt: { discover: 'Planeje a visita', feature: 'Destaques', appeal: 'História, paisagem e experiência', onsite: 'Durante a visita', transport: 'Endereço e como chegar', country: 'País', locality: 'Localidade', name: 'Nome local', kind: 'Tipo de lugar', qHours: 'Em quais dias e horários posso visitar?', qDuration: 'Quanto tempo devo reservar?', qPractical: 'Como organizar a visita?', hoursLink: 'Consultar horários e ingressos' },
} satisfies Record<Locale, Record<string, string>>;

const kind: Record<string, LocalText> = {
  street: ['Espacio público histórico', 'Historic public space', '历史公共空间', 'Tenda yma opavavépe g̃uarã', 'Espaço público histórico'],
  museum: ['Museo o sala de exposiciones', 'Museum or exhibition space', '博物馆或展馆', 'Museo térã jehechauka renda', 'Museu ou espaço expositivo'],
  church: ['Templo histórico', 'Historic church', '历史教堂', 'Tupao yma guare', 'Igreja histórica'],
  events: ['Centro cultural', 'Cultural centre', '文化中心', 'Arandu renda', 'Centro cultural'],
  sport: ['Recinto histórico de pelota vasca', 'Historic Basque pelota court', '历史巴斯克球馆', 'Pelota vasca renda yma guare', 'Frontão histórico de pelota basca'],
  bullring: ['Monumento y recinto cultural', 'Monument and cultural venue', '历史古迹与文化场馆', 'Monumento ha arandu renda', 'Monumento e espaço cultural'],
  park: ['Parque y estancia histórica', 'Park and historic estate', '公园与历史庄园', 'Parque ha estancia yma guare', 'Parque e estância histórica'],
  waterfront: ['Espacio público junto al agua', 'Public waterfront space', '滨水公共空间', 'Tenda opavavépe g̃uarã y rembeʼýpe', 'Espaço público à beira d’água'],
  beach: ['Playa fluvial', 'River beach', '河岸沙滩', 'Playa ysyry rembeʼýpe', 'Praia fluvial'],
  bridge: ['Puente histórico', 'Historic bridge', '历史桥梁', 'Puente yma guare', 'Ponte histórica'],
  plaza: ['Plaza pública histórica', 'Historic public square', '历史公共广场', 'Plása yma opavavépe g̃uarã', 'Praça pública histórica'],
  heritage: ['Sitio arqueológico e histórico', 'Archaeological and historic site', '历史考古遗址', 'Tenda arqueológico yma guare', 'Sítio arqueológico e histórico'],
  marina: ['Puerto deportivo', 'Marina', '游艇港', 'Puerto barcoʼi peguarã', 'Marina'],
  exterior: ['Edificio histórico', 'Historic building', '历史建筑', 'Óga yma guare', 'Edifício histórico'],
};

const practical = {
  oldTown: ['Si llegas en ferry, sigue hacia el Barrio Histórico. Haz este tramo a pie y reserva tiempo para el empedrado y las pausas en los cruces.', 'From the ferry, head toward the Historic Quarter. Walk this leg and leave time for the cobbles and stops at crossings.', '乘渡轮抵达后，先步行进入历史街区。石板路上走慢一些，在交叉口停下来辨别方向。', 'Barco terminal guive eho Barrio Histórico gotyo. Eguata mbegue ita ári ha epyta umi tape ojuasahápe.', 'Da balsa, siga para o bairro histórico. Faça esse trecho a pé e reserve tempo para as pedras e as paradas nos cruzamentos.'],
  museum: ['Organiza las salas por día de apertura. Compra el pase del Museo de Colonia en Espacio Rebuffo o en línea y agrupa las sedes abiertas antes de caminar de una a otra.', 'Group the galleries by opening day. Buy the Museo de Colonia pass at Espacio Rebuffo or online, then plan the walk between venues open that day.', '先按开放日组合展馆。在雷布福展馆或线上购买科洛尼亚博物馆通票，再步行串联当天开放的场馆。', 'Embojoaju umi museo renda ijabiertóva peteĩ árape. Ejogua jeike Espacio Rebuffo-pe térã internet-pe ha eguata umi tenda ijabiertóvape.', 'Agrupe as salas pelos dias de abertura. Compre o passe do Museu de Colônia no Espaço Rebuffo ou on-line e planeje a caminhada entre as unidades abertas.'],
  cultural: ['Organiza el día alrededor de la función o la visita. Deja el paseo exterior para antes de la hora de entrada.', 'Plan the day around the tour or performance. Leave time to see the exterior before your entry time.', '先选定导览或演出场次，再把建筑外观和周边步行安排在入场前。', 'Emohenda ne ára jehechauka aravo rehe. Eguata okápe reike mboyve.', 'Monte o dia em torno da visita ou do espetáculo. Reserve um tempo para ver o exterior antes do horário de entrada.'],
  coast: ['Usa el acceso público del mapa y elige primero el lugar de regreso. Camina por la orilla desde ese punto y conserva tiempo para volver por el mismo acceso.', 'Use the public access shown on the map and pick your return point first. Walk the shore from there and leave enough time to return to that access.', '按地图走公共入口，先记下回程出入口，再沿岸走。留出原路返回的时间。', 'Eike mapa ohechaukahápe ha eiporavo moõguipa rejevýta. Eguata y rembeʼýre ha eñongatu aravo rejevy hag̃ua.', 'Use o acesso público do mapa e escolha primeiro o ponto de retorno. Caminhe pela margem e reserve tempo para voltar por ali.'],
  regional: ['Separa el viaje entre localidades del paseo a pie. Guarda el destino y el punto de retorno antes de salir de Colonia del Sacramento.', 'Allow separately for the drive between towns and the time on foot. Save the destination and your return point before leaving Colonia del Sacramento.', '把跨城车程与现场步行分开预留。离开科洛尼亚市区前，先保存目的地和回程集合点。', 'Embojaʼo táva apytépe ne rape ha nde jeguata. Eñongatu mapa tenda ha jevyha Colonia-gui resẽ mboyve.', 'Separe o deslocamento entre localidades do passeio a pé. Salve o destino e o ponto de retorno antes de sair de Colônia do Sacramento.'],
  anchorena: ['Reserva antes de salir y organiza el regreso en torno a la visita guiada de unas dos horas. Lleva efectivo en pesos uruguayos.', 'Book before leaving and plan your return around the roughly two-hour guided tour. Bring cash in Uruguayan pesos.', '出发前预约，按约两小时的导览安排返程，带好乌拉圭比索现金。', 'Ejapo reserva resẽ mboyve ha emohenda jevy mokõi aravo rupi ipukúva jeguata rire. Egueraha peso uruguayo efectivo-pe.', 'Reserve antes de sair, planeje o retorno após a visita guiada de cerca de duas horas e leve pesos uruguaios em dinheiro.'],
} satisfies Record<string, LocalText>;

const localPlans: Record<string, LocalText> = {
  'espacio-paleontologico': ['Agrupa el museo con la Plaza de Toros en el Real de San Carlos. Sal del Barrio Histórico en autobús o taxi y deja el tramo a pie para el entorno de la plaza.', 'Pair the museum with the bullring in Real de San Carlos. Take a bus or taxi from the Historic Quarter, then explore around the bullring on foot.', '把博物馆和圣卡洛斯斗牛场安排在同一趟。由历史街区搭巴士或出租车到圣卡洛斯，再步行串联两处。', 'Embojoaju museo ha Plaza de Toros Real de San Carlos-pe. Eho colectivo térã taxi Barrio Histórico-gui ha eguata upépe.', 'Combine o museu com a Praça de Touros no Real de San Carlos. Saia do bairro histórico de ônibus ou táxi e caminhe entre os dois locais.'],
  'museo-del-origami': ['Deja el museo para la tarde de martes a viernes. El fin de semana también puedes aprovechar el turno de la mañana.', 'Plan an afternoon museum stop Tuesday to Friday. On weekends, you can use the morning opening as well.', '周二至周五把博物馆安排在下午，周末也可以利用上午的开放时段。', 'Araapy guive arapoteĩ meve eho kaʼaru. Arapokõi ha arateĩ ikatu avei reho pyhareve.', 'De terça a sexta, deixe o museu para a tarde. No fim de semana também dá para aproveitar o horário da manhã.'],
  'puerto-de-yates': ['Si vas a mirar los barcos, sigue la orilla a pie. Si llegas en una embarcación, coordina el amarre con la ANP.', 'For boat watching, follow the shore on foot. If arriving by boat, arrange a berth with ANP.', '看游艇时走岸边步道。乘船到访则提前向乌拉圭国家港务局安排泊位。', 'Rehechaséramo umi barco, eguata y rembeʼýre. Rejúramo barco-pe, emohenda amarre ANP ndive.', 'Para observar os barcos, siga pela orla a pé. Se chegar de embarcação, combine o atracamento com a ANP.'],
  'puente-giratorio-de-carmelo': ['Empieza en la rambla para ver el puente completo desde la orilla. Cruza por la zona habilitada cuando el paso esté abierto.', 'Start on the promenade to see the entire bridge from the bank. Cross at the marked public passage when it is open.', '先从滨河步道看桥的全貌，通道开放时再从标明的公共通行区过桥。', 'Eñepyrũ rambla-pe rehecha hag̃ua puente tuichakue. Ehasa tape ojehechaukávape ijabierto jave.', 'Comece na rambla para ver a ponte inteira da margem. Atravesse pela passagem sinalizada quando estiver aberta.'],
  'calle-de-los-suspiros': ['Con equipaje o cochecito, empieza arriba en Plaza Mayor. Baja solo el tramo que puedas desandar con comodidad.', 'With luggage or a stroller, start at the top from Plaza Mayor. Descend only as far as you can comfortably walk back up.', '带行李或推婴儿车时，从主广场一侧的坡顶进入。走到能够轻松原路返回的位置即可。', 'Maleta térã mitã karrito reheve eñepyrũ yvategui Plaza Mayor-pe. Eguejy ikatuhápe rejevy porã.', 'Com bagagem ou carrinho de bebê, comece pelo alto, na Plaza Mayor. Desça só até onde conseguir voltar com conforto.'],
};

const stayOptions = {
  real: ['Para combinar el frontón y la plaza de toros, busca alojamiento en Real de San Carlos. Si sales temprano en ferry, elige el entorno de la terminal.', 'For the frontón and bullring, look for accommodation in Real de San Carlos. For an early ferry, stay near the terminal.', '把球馆和斗牛场排在同一天，可住圣卡洛斯。若要赶早班渡轮，可住客运码头周边。', 'Frontón ha Plaza de Toros rehecha hag̃ua epyta Real de San Carlos-pe. Barco pyhareve rerahaséramo epyta terminal ypýpe.', 'Para combinar o frontão e a praça de touros, procure hospedagem no Real de San Carlos. Para uma balsa cedo, fique perto do terminal.'],
  carmelo: ['Carmelo centro facilita el paseo por la rambla y el puente. Deja el traslado a la playa o a la calera para otro tramo del día.', 'Central Carmelo works well for the waterfront and bridge walk. Allow a separate transfer to the beach or limeworks ruins.', '住卡梅洛镇中心，步行去滨河道和旋转桥比较方便。去沙滩或石灰窑遗址时另留车程。', 'Carmelo mbyte guive ikatu reguata rambla ha puente peve. Playa térã Calera-pe eñongatu ambue aravo rehóvo.', 'O centro de Carmelo facilita a caminhada pela orla e pela ponte. Reserve outro trecho do dia para ir à praia ou à calera.'],
  coast: ['Para pasear temprano por la playa, prioriza alojamiento en Santa Ana. Para combinar costa y museos, usa Colonia del Sacramento como base.', 'For an early beach walk, stay in Santa Ana. To combine the shore and museums, use Colonia del Sacramento as a base.', '想一早就在沙滩走走，可以住圣安娜。海岸与博物馆都要去，住科洛尼亚市区更便于安排行程。', 'Reguataséramo playa-pe pyhareve epyta Santa Ana-pe. Playa ha museo rehecha hag̃ua epyta Colonia del Sacramento-pe.', 'Para caminhar cedo na praia, fique em Santa Ana. Para combinar litoral e museus, use Colônia do Sacramento como base.'],
} satisfies Record<string, LocalText>;

const schedules: Record<string, LocalText> = {
  'espacio-rebuffo': ['Miércoles a lunes, 11:30–16:30.', 'Wednesday to Monday, 11:30–16:30.', '周三至次周一 11:30–16:30。', 'Ararundy guive arakõi meve, 11:30–16:30.', 'Quarta a segunda, 11h30–16h30.'],
  'espacio-portugues': ['Martes, viernes, sábado y domingo, 11:30–16:30.', 'Tuesday, Friday, Saturday and Sunday, 11:30–16:30.', '周二、周五、周六、周日 11:30–16:30。', 'Araapy, arapoteĩ, arapokõi ha arateĩ, 11:30–16:30.', 'Terça, sexta, sábado e domingo, 11h30–16h30.'],
  'espacio-indigena': ['Martes a jueves, sábado y domingo, 11:30–16:30.', 'Tuesday to Thursday, Saturday and Sunday, 11:30–16:30.', '周二至周四、周六、周日 11:30–16:30。', 'Araapy guive arapo meve, arapokõi ha arateĩ, 11:30–16:30.', 'Terça a quinta, sábado e domingo, 11h30–16h30.'],
  'plaza-de-toros': ['Visita libre: lunes, jueves, viernes y domingo 10:00–18:30; sábado 10:00–19:00. Guiadas esos días a cada hora de 11:00 a 17:00.', 'Standard visits: Monday, Thursday, Friday and Sunday 10:00–18:30; Saturday 10:00–19:00. Guided tours hourly on those days from 11:00 to 17:00.', '自由参观：周一、周四、周五、周日 10:00–18:30，周六 10:00–19:00。这些天的讲解团在 11:00 至 17:00 每整点出发。', 'Jeike: arakõi, arapo, arapoteĩ ha arateĩ 10:00–18:30; arapokõi 10:00–19:00. Umi árape oĩ guía peteĩteĩ aravópe 11:00 guive 17:00 peve.', 'Visita livre: segunda, quinta, sexta e domingo 10h–18h30; sábado 10h–19h. Visita guiada de hora em hora nesses dias, das 11h às 17h.'],
};

const prices: Record<string, LocalText> = {
  'plaza-de-toros': ['Visita estándar 200 UYU y guiada 300 UYU. Hasta 5 años inclusive, entrada gratuita.', 'Standard visit UYU 200, guided visit UYU 300. Children aged 5 and under enter free.', '自由参观 200 乌拉圭比索，讲解团 300 乌拉圭比索，5 岁及以下免费。', 'Jeike 200 UYU, guía ndive 300 UYU. Mitã 5 ary peve oike rei.', 'Visita livre 200 UYU e guiada 300 UYU. Crianças de até 5 anos entram de graça.'],
};

export function visitInfo(slug: string, visit: string, region: string | undefined, lang: Locale) {
  const beach = slug.startsWith('playa-');
  const regionKind = beach ? 'beach' : slug.startsWith('puente-') ? 'bridge' : slug.startsWith('plaza-') ? 'plaza' : 'waterfront';
  const museum = ['house', 'spanish', 'archive', 'paleo', 'museum'].includes(visit);
  const type = museum || visit === 'origami' ? 'museum' : visit === 'regional-public' ? regionKind : visit === 'heritage-site' ? 'heritage' : visit;
  const plan = localPlans[slug] ?? (slug === 'parque-anchorena' ? practical.anchorena : museum ? practical.museum
    : ['events', 'bullring', 'sport'].includes(visit) ? practical.cultural
    : ['marina', 'waterfront'].includes(type) || beach ? practical.coast
    : region ? practical.regional : practical.oldTown);

  const lodging = region?.startsWith('Carmelo') ? stayOptions.carmelo
    : slug === 'playa-santa-ana' ? stayOptions.coast
    : ['plaza-de-toros', 'fronton-real-de-san-carlos', 'espacio-paleontologico'].includes(slug) ? stayOptions.real : undefined;

  return {
    lodging: lodging && local(lodging, lang),
    kind: local(kind[type], lang),
    practical: local(plan, lang),
    hours: schedules[slug] && local(schedules[slug], lang),
    admission: prices[slug] && local(prices[slug], lang),
  };
}
