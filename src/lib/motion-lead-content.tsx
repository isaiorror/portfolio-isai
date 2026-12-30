import type { ReactNode } from 'react';
import { en as capcutEn, es as capcutEs, type CapcutContent } from '@/lib/capcut-content';

// Textos del portafolio principal (/es en español, /en en inglés).
// Ambas versiones comparten el diseño de src/components/motion-lead-portfolio.tsx.
// Al cambiar un dato, cámbialo en los dos idiomas.

type Pair = [string, string];

export type MotionLeadContent = {
  lang: 'es' | 'en';
  t: CapcutContent; // textos compartidos con /capcut (HUBWELL, AALATAM, Costa Maya, Tlajtoli, video)
  cv: string;
  heroBase: string; // prefijo de los videos del hero en public/hero-motion
  alt: { label: string; href: string; aria: string; footer: string };
  skip: string;
  navAria: string;
  nav: { campaigns: string; lead: string; field: string; motion: string; tools: string; contact: string };
  downloadCv: string;
  heroLabels: { pause: string; play: string; soundOn: string; soundOff: string };
  orbit: { open: string; youtube: string; facebook: string; soundOn: string; soundOff: string; prev: string; next: string; play: string };
  hero: { srTitle: string; years: { value: number; suffix: string; label: string }; intro: string; tools: string[]; toolsAria: string; availability: string };
  proof: Pair[];
  campaigns: { eyebrow: string; titleA: string; titleB: string; orbitAria: string; aroLabel: string; aroSub: string; hubwellBody: string; festaLabel: string; festaSub: string; summary: string; hubwellLabel: string; hubwellSub: string; aalatamSub: string; shortId: string; shortLabel: string; shortSub: string; fbReel: string; fbLabel: string; fbSub: string };
  lead: {
    stats: { value: number; suffix: string; label: string; tags: string[] }[]; statsAria: string;
    eyebrow: string; titleA: string; titleB: string; summary: string; videoLabel: string; dates: string;
    bullets: ReactNode[]; workflowTitle: string; workflow: Pair[];
  };
  field: { eyebrow: string; titleA: string; titleB: string; costaRole: string; tlajtoliEyebrow: string; shootTitle: string; shoot: Pair[] };
  motion: { eyebrow: string; titleA: string; titleB: string; summary: string; labels: Pair; clipSub: string; tricasterLabel: string; tricasterSub: string; costaLabel: string; costaSub: string; orbitAria: string; skills: Pair[] };
  corporate: {
    eyebrow: string; titleA: string; titleB: string; summary: string; orbitAria: string;
    items: { id: string; client: string; kind: string; role: string }[];
  };
  tools: { eyebrow: string; titleA: string; titleB: string; skills: Pair[]; chips: Pair[]; chipsAria: string; chipsHint: string; ai: { eyebrow: string; title: string; body: string; label: string } };
  contact: { titleA: string; titleB: string; location: string; availability: string };
  // Diseño editorial (láminas): textos cortos de la portada, métricas y encabezados
  ed: { folio: string; role: string; yearsLabel: string; reel: string; metricsTitle: string; metrics: Pair[]; processTitle: string; contactKicker: string };
};

const corporateIds = ['tvQ7fljLNfw', 'cNuj1_v5Vt0', 'ZjX3qNHVltw', 'ZLNtisQpGIQ'];
const clients = ['IDIM Olben', 'Pro Mujer Hidalgo', 'Bombardier Transportation', 'Igualdad Animal'];
const tools = ['CapCut Pro', 'Final Cut Pro', 'OBS', 'Tricaster', 'After Effects', 'Premiere Pro', 'Illustrator', 'Photoshop'];

export const mlEs: MotionLeadContent = {
  lang: 'es',
  t: capcutEs,
  cv: '/isai-rodriguez-cv-es.pdf',
  heroBase: '/hero-motion/hero',
  alt: { label: 'EN', href: '/en', aria: 'English version', footer: 'English version' },
  skip: 'Ir a motion graphics',
  navAria: 'Navegación del portafolio',
  nav: { campaigns: 'Campañas', lead: 'Coordinación', field: 'Campo', motion: 'Motion', tools: 'Herramientas', contact: 'Contacto' },
  downloadCv: 'Descargar CV',
  heroLabels: { pause: 'Pausar animación', play: 'Reproducir animación', soundOn: 'Activar sonido', soundOff: 'Silenciar' },
  orbit: { open: 'Abrir video ↗', youtube: 'Ver en YouTube ↗', facebook: 'Ver en Facebook ↗', soundOn: 'Activar sonido', soundOff: 'Silenciar', prev: 'Video anterior', next: 'Video siguiente', play: 'Reproducir' },
  hero: {
    srTitle: 'Isaí Rodríguez Ortega. Motion graphics y video: edición no lineal, producción en campo, IA + workflow, broadcast en vivo y motion graphics.',
    years: { value: 15, suffix: '+ años', label: 'de experiencia en producción audiovisual, edición y motion graphics' },
    intro: capcutEs.hero.intro,
    tools: [...tools, 'IA aplicada'],
    toolsAria: 'Herramientas',
    availability: capcutEs.hero.availability,
  },
  proof: capcutEs.proof,
  campaigns: { eyebrow: '01 / Campañas y redes', titleA: 'Marcas en formato', titleB: 'vertical.', orbitAria: 'Videos verticales para campañas y redes', aroLabel: 'Aro aéreo / Reel para cliente de artes aéreas', aroSub: 'Grabado con cámara Sony FX30; edición y postproducción en Adobe Premiere y After Effects · Diciembre 2026', hubwellBody: 'Reels verticales 9:16 para Instagram y Facebook, editados en CapCut Pro desde septiembre de 2026. La cuenta pide de 15 a 20 videos al mes, repartidos entre dos editores; a la fecha he entregado 8. Abajo, una edición seleccionada.', festaLabel: 'La Festa / Piñatas navideñas', festaSub: 'Reel publicitario 9:16 para posadas · Hecho con IA y editado en CapCut Pro', summary: 'Reels verticales 9:16 para marcas y clientes en Instagram, Facebook y Meta: de la grabación a la edición final.', hubwellLabel: 'HUBWELL Logistics / Reel para Instagram', hubwellSub: 'Productor y editor · Edición en CapCut Pro · 2026', aalatamSub: 'Preproducción (guion y planeación) y pieza creada 100% con IA para el cliente', shortId: 'bf8Du75o5vM', shortLabel: 'Artista independiente / Video para YouTube Shorts', shortSub: 'Creado 100% con IA en Veo 3.1 y Kling 3.0; edición en Adobe Premiere', fbReel: 'https://www.facebook.com/reel/1155936323907420', fbLabel: 'Dental Clinic / Reel 3D para Facebook', fbSub: 'Animación 3D en Blender; edición en Adobe Premiere' },
  lead: {
    statsAria: 'Cifras de coordinación y liderazgo',
    stats: [
      { value: 20, suffix: '+', label: 'Editores capacitados en TV Azteca', tags: ['Capacitación', 'Videotutoriales', 'Control de calidad'] },
      { value: 6, suffix: '', label: 'Noticieros estatales al aire apoyados de producción remota', tags: ['REMI', 'Tricaster', 'Producción de noticieros en vivo'] },
      { value: 5, suffix: ' años', label: 'En TV Azteca (feb 2021 – ago 2026), de editor a productor de noticieros locales', tags: ['Edición', 'Producción de noticias', 'Broadcast'] },
    ],
    eyebrow: '02 / Coordinación y liderazgo',
    titleA: 'Equipos que entregan',
    titleB: 'a tiempo, todos los días.',
    summary: 'En la televisión en vivo no hay segunda oportunidad. Ahí aprendí a organizar prioridades, revisar calidad bajo presión y formar a otros editores.',
    videoLabel: 'TV Azteca / Producción remota con Tricaster',
    dates: 'Febrero 2021 – agosto 2026 · Editor → Productor de noticieros locales',
    bullets: [
      <>Formé parte del equipo que operaba desde Guadalajara la producción de forma remota (REMI) de <b>seis noticieros estatales de 30 minutos</b>, con salida al aire de lunes a viernes de 14:30 a 15:00 horas.</>,
      <>Fui capacitado para configurar el Tricaster para REMI y cuidé que cada emisión saliera en orden, a tiempo y con las pautas comerciales correctas.</>,
      <>Revisé la calidad visual y técnica de <b>más de 20 notas por turno</b>; participé en procesos asociados con una reducción aproximada del <b>70 % en errores de edición</b>, medida en bitácoras internas.</>,
      <>Capacité a <b>más de 20 editores</b> en cinco años con documentación operativa, referencias visuales y videotutoriales.</>,
    ],
    workflowTitle: 'Cómo organizo un proyecto',
    workflow: [
      ['Brief y preproducción', 'Aterrizo el concepto, el guion y la planeación del rodaje (equipo y tiempos); defino entregables, responsables y fechas.'],
      ['Rodaje y postproducción', 'Grabo con cámara, iluminación y audio directo; edito, hago corrección de color básica y mezclo audio, con revisiones intermedias.'],
      ['Revisión de calidad', 'Reviso composición, color, animación, tipografía, audio y formatos antes de que salga cualquier pieza.'],
      ['Entrega y mejora', 'Entrego a tiempo, documento lo aprendido y propongo ajustes de proceso o herramientas.'],
    ],
  },
  field: {
    eyebrow: '03 / Producción en campo y eventos',
    titleA: 'Cuando el proyecto',
    titleB: 'sale del estudio.',
    costaRole: 'Editor y realizador',
    tlajtoliEyebrow: 'Tlajtoli 2026 / Evento institucional',
    shootTitle: 'En rodaje',
    shoot: [
      ['Preproducción', 'Guion y planeación del rodaje en estudio o exteriores: equipo, tiempos y necesidades técnicas.'],
      ['Cámara, luz y audio', 'Cámara Sony FX30 y DJI Osmo, iluminación básica y audio directo con micrófonos inalámbricos DJI.'],
      ['Postproducción', 'Edición y montaje narrativo, corrección de color básica (balance de blancos y exposición), mezcla de audio y exportación por formato y plataforma.'],
    ],
  },
  motion: {
    eyebrow: '03 / Motion graphics',
    titleA: 'Movimiento con',
    titleB: 'intención.',
    labels: ['Motion / Cortinilla 01', 'Motion / Cortinilla 02'],
    clipSub: 'Cortinilla animada que separa bloques y sostiene la retención: un respiro visual que reengancha a la audiencia antes de la siguiente nota, sin romper la identidad del programa. En postproducción: montaje, corrección de color básica, mezcla de audio y exportación para aire.',
    tricasterLabel: 'TV Azteca / Tricaster y REMI',
    tricasterSub: 'Configuré el Tricaster y operé la producción remota (REMI) de noticieros estatales en vivo desde Guadalajara: fuentes, gráficos, pautas comerciales y salida al aire a tiempo.',
    costaLabel: 'Costa Maya / Cuando el proyecto sale del estudio',
    costaSub: 'Seis semanas de rodaje por 11 municipios de Quintana Roo para TV Azteca (2023). Grabé, edité piezas informativas y promocionales y seleccioné cerca de dos horas de B-roll, resolviendo en campo lo que en estudio se da por hecho.',
    orbitAria: 'Cortinillas animadas y producción con Tricaster',
    summary: 'Cortinillas y transiciones animadas. Cada pieza tiene que leerse rápido, sostener la identidad y dar ritmo a la edición.',
    skills: [
      ['Animación y texto', 'Texto animado, keyframes, máscaras, tracking, overlays y transiciones.'],
      ['Diseño para pantalla', 'Gráficos preparados en Illustrator y Photoshop, adaptados a 16:9 y 9:16.'],
      ['Storytelling', 'Ritmo, composición y jerarquía visual al servicio del mensaje de la marca.'],
    ],
  },
  corporate: {
    eyebrow: '03 / Video corporativo, eventos y rodaje',
    titleA: 'Del guion',
    titleB: 'a la pantalla.',
    summary: 'Proyectos para marcas e instituciones, de la idea a la entrega final.',
    orbitAria: 'Videos corporativos e institucionales',
    items: [
      ['Video corporativo', 'Guion, grabación y edición'],
      ['Video institucional', 'Guion, grabación y edición'],
      ['Comunicación interna', 'Producción de video corporativo'],
      ['Investigación', 'Cámara de investigación'],
    ].map(([kind, role], i) => ({ id: corporateIds[i], client: clients[i], kind, role })),
  },
  tools: {
    eyebrow: '04 / Herramientas e IA',
    titleA: 'Las herramientas',
    titleB: 'correctas para cada pieza.',
    skills: [
      ['Adobe', 'After Effects (motion graphics), Premiere Pro, Illustrator, Photoshop y Audition.'],
      ['Edición y producción', 'CapCut Pro, Final Cut Pro, Tricaster (REMI), OBS y NDI. Equipo propio: cámara Sony FX30, DJI Osmo y micrófonos inalámbricos DJI.'],
      ['Inteligencia artificial', 'ChatGPT, Claude, Google Flow y Higgsfield para ideación, guiones, organización y producción de contenidos.'],
    ],
    chipsAria: 'Software y herramientas: pasa el cursor o toca para ver la descripción',
    chipsHint: 'Pasa el cursor o toca un botón',
    chips: [
      ['After Effects', 'Motion graphics, tipografía cinética, máscaras, tracking y plantillas .mogrt.'],
      ['Premiere Pro', 'Edición no lineal de piezas largas y cortas, audio, subtítulos y color básico con Lumetri.'],
      ['Illustrator', 'Logos, íconos y gráficos vectoriales listos para animar.'],
      ['Photoshop', 'Retoque, miniaturas y capas preparadas para animación en 16:9 y 9:16.'],
      ['Audition', 'Limpieza de voz, mezcla y niveles de audio para entrega.'],
      ['Tricaster', 'Configuración y operación en producción remota (REMI) de noticieros en vivo.'],
      ['OBS', 'Transmisiones en vivo y grabación de pantalla para tutoriales y eventos.'],
      ['CapCut Pro', 'Reels 9:16 rápidos para redes: subtítulos, ritmo y tendencias.'],
      ['Final Cut Pro', 'Edición rápida en Mac para entregas ágiles.'],
      ['NDI', 'Señales de video por red entre equipos para producción en vivo.'],
      ['Higgsfield', 'Video e imagen con IA generativa para campañas y piezas de acción.'],
      ['Google Flow', 'Escenas y tomas generadas con IA, integradas en la edición final.'],
      ['ChatGPT', 'Ideación, guiones y organización de proyectos y entregas.'],
      ['Claude', 'Guiones, estructura de contenidos y automatización de flujos de trabajo.'],
      ['Sony FX30', 'Mi cámara de cine: grabo en campo y en estudio para entregar listo para edición.'],
      ['Micrófonos DJI', 'Audio inalámbrico limpio para entrevistas, rodajes y video a cámara.'],
    ],
    ai: {
      eyebrow: 'Video con IA / 2026',
      title: 'Acción de videojuego, generada con IA.',
      body: 'Pieza vertical 9:16 creada con herramientas de IA generativa: persecución, helicóptero y salto en paracaídas con interfaz de videojuego, armada y editada como una sola secuencia.',
      label: 'IA / Secuencia de acción 9:16',
    },
  },
  ed: {
    folio: 'Portafolio 2026',
    role: 'Productor y realizador audiovisual · Motion graphics',
    yearsLabel: 'años en producción audiovisual',
    reel: 'Reel',
    metricsTitle: 'Métricas',
    metrics: [
      ['15+', 'Años en producción audiovisual'],
      ['5', 'Años en televisión (TV Azteca)'],
      ['6', 'Noticieros estatales al aire con producción remota (REMI)'],
      ['20+', 'Editores capacitados'],
      ['20+', 'Notas revisadas por turno'],
      ['−70 %', 'Errores de edición (aprox., bitácoras internas)'],
    ],
    processTitle: 'Proceso',
    contactKicker: 'Contacto',
  },
  contact: { titleA: 'TRABAJEMOS', titleB: 'JUNTOS.', location: 'Guadalajara, Jal.', availability: 'Disponible de inmediato · Presencial o híbrido en Guadalajara' },
};

export const mlEn: MotionLeadContent = {
  lang: 'en',
  t: capcutEn,
  cv: '/isai-rodriguez-cv-en.pdf',
  heroBase: '/hero-motion/hero-en',
  alt: { label: 'ES', href: '/es', aria: 'Versión en español', footer: 'Versión en español' },
  skip: 'Skip to motion graphics',
  navAria: 'Portfolio navigation',
  nav: { campaigns: 'Campaigns', lead: 'Leadership', field: 'Field', motion: 'Motion', tools: 'Tools', contact: 'Contact' },
  downloadCv: 'Download CV',
  heroLabels: { pause: 'Pause animation', play: 'Play animation', soundOn: 'Turn sound on', soundOff: 'Mute' },
  orbit: { open: 'Open video ↗', youtube: 'Watch on YouTube ↗', facebook: 'Watch on Facebook ↗', soundOn: 'Turn sound on', soundOff: 'Mute', prev: 'Previous video', next: 'Next video', play: 'Play' },
  hero: {
    srTitle: 'Isaí Rodríguez Ortega. Motion graphics and video: non-linear editing, field production, AI + workflow, live broadcast and motion graphics.',
    years: { value: 15, suffix: '+ years', label: 'of experience in audiovisual production, editing and motion graphics' },
    intro: 'Audiovisual producer and director. I create digital content and motion graphics for campaigns and social media, with experience leading teams and reviewing the visual and technical quality of every production.',
    tools: [...tools, 'Applied AI'],
    toolsAria: 'Tools',
    availability: 'Guadalajara, Mexico · Available immediately · On-site or hybrid in Guadalajara',
  },
  proof: [
    ['20+', 'Editors trained at TV Azteca'],
    ['6', 'State newscasts on air, supported through remote production'],
    ['15+ years', 'In audiovisual production, editing and motion graphics'],
  ],
  campaigns: { eyebrow: '01 / Campaigns & social', titleA: 'Brands in', titleB: 'vertical format.', orbitAria: 'Vertical videos for campaigns and social media', aroLabel: 'Aerial hoop / Reel for an aerial arts client', aroSub: 'Shot on a Sony FX30; editing & post-production in Adobe Premiere and After Effects · December 2026', hubwellBody: 'Vertical 9:16 Reels for Instagram and Facebook, edited in CapCut Pro since September 2026. The account calls for 15–20 videos a month, shared between two editors; 8 delivered by me so far. One selected edit is shown below.', festaLabel: 'La Festa / Christmas piñatas', festaSub: '9:16 promo reel for the posada season · Made with AI and edited in CapCut Pro', summary: 'Vertical 9:16 reels for brands and clients on Instagram, Facebook and Meta: from filming to the final edit.', hubwellLabel: 'HUBWELL Logistics / Instagram reel', hubwellSub: 'Producer & editor · Edited in CapCut Pro · 2026', aalatamSub: 'Pre-production (script and planning) and a piece made 100% with AI for the client', shortId: 'bf8Du75o5vM', shortLabel: 'Independent artist / YouTube Shorts video', shortSub: 'Made 100% with AI in Veo 3.1 and Kling 3.0; edited in Adobe Premiere', fbReel: 'https://www.facebook.com/reel/1155936323907420', fbLabel: 'Dental Clinic / 3D reel for Facebook', fbSub: '3D animation in Blender; edited in Adobe Premiere' },
  lead: {
    statsAria: 'Coordination and leadership figures',
    stats: [
      { value: 20, suffix: '+', label: 'Editors trained at TV Azteca', tags: ['Training', 'Video tutorials', 'Quality control'] },
      { value: 6, suffix: '', label: 'State newscasts on air, supported through remote production', tags: ['REMI', 'Tricaster', 'Live newscast production'] },
      { value: 5, suffix: ' years', label: 'At TV Azteca (Feb 2021 – Aug 2026), from editor to local newscast producer', tags: ['Editing', 'News production', 'Broadcast'] },
    ],
    eyebrow: '02 / Coordination & leadership',
    titleA: 'Teams that deliver',
    titleB: 'on time, every day.',
    summary: 'Live television gives you no second take. That is where I learned to set priorities, review quality under pressure and train other editors.',
    videoLabel: 'TV Azteca / Remote production with Tricaster',
    dates: 'February 2021 – August 2026 · Editor → Local Newscast Producer',
    bullets: [
      <>Part of the Guadalajara team running remote (REMI) production for <b>six 30-minute state newscasts</b>, on air Monday to Friday from 2:30 to 3:00 p.m.</>,
      <>Trained to configure Tricaster for REMI and made sure every show aired in order, on time and with the correct commercial breaks.</>,
      <>Reviewed the visual and technical quality of <b>20+ stories per shift</b>; contributed to processes associated with an approximate <b>70% reduction in editing errors</b>, tracked in internal logs.</>,
      <>Trained <b>20+ editors</b> over five years with operating documentation, visual references and video tutorials.</>,
    ],
    workflowTitle: 'How I run a project',
    workflow: [
      ['Brief & pre-production', 'I shape the concept, the script and the shoot plan (crew and schedule), and define deliverables, owners and deadlines.'],
      ['Filming & post-production', 'I shoot with camera, lighting and location sound; then edit, apply basic color correction and mix audio, with review rounds along the way.'],
      ['Quality review', 'I check composition, color, animation, typography, audio and formats before any piece goes out.'],
      ['Delivery & improvement', 'I deliver on time, document what we learned and suggest process or tool improvements.'],
    ],
  },
  field: {
    eyebrow: '03 / Field & event production',
    titleA: 'When the project',
    titleB: 'leaves the studio.',
    costaRole: 'Editor & director',
    tlajtoliEyebrow: 'Tlajtoli 2026 / Institutional event',
    shootTitle: 'On set',
    shoot: [
      ['Pre-production', 'Scripting and shoot planning in the studio or on location: crew, schedule and technical needs.'],
      ['Camera, light & sound', 'Sony FX30 and DJI Osmo cameras, basic lighting and location sound with DJI wireless mics.'],
      ['Post-production', 'Narrative editing, basic color correction (white balance and exposure), audio mixing and exports for each format and platform.'],
    ],
  },
  motion: {
    eyebrow: '03 / Motion graphics',
    titleA: 'Motion with',
    titleB: 'intent.',
    labels: ['Motion / Bumper 01', 'Motion / Bumper 02'],
    clipSub: 'Animated bumper that separates segments and holds retention: a visual breather that re-hooks the audience before the next story, without breaking the show identity. In post: editing, basic color correction, audio mixing and on-air exports.',
    tricasterLabel: 'TV Azteca / Tricaster & REMI',
    tricasterSub: 'I set up the Tricaster and ran remote production (REMI) for live state newscasts from Guadalajara: sources, graphics, ad breaks and on-time air.',
    costaLabel: 'Costa Maya / When the project leaves the studio',
    costaSub: 'Six weeks of shooting across 11 municipalities of Quintana Roo for TV Azteca (2023). I filmed, edited news and promo pieces and selected about two hours of B-roll, solving in the field what a studio takes for granted.',
    orbitAria: 'Animated bumpers and Tricaster production',
    summary: 'Animated bumpers and transitions. Every piece has to read fast, hold the brand identity and give the edit its rhythm.',
    skills: [
      ['Animation & type', 'Animated text, keyframes, masks, tracking, overlays and transitions.'],
      ['Design for screen', 'Graphics built in Illustrator and Photoshop, adapted to 16:9 and 9:16.'],
      ['Storytelling', 'Pacing, composition and visual hierarchy in service of the brand message.'],
    ],
  },
  corporate: {
    eyebrow: '03 / Corporate video, events & shoots',
    titleA: 'From script',
    titleB: 'to screen.',
    summary: 'Projects for brands and institutions, from the first idea to final delivery.',
    orbitAria: 'Corporate and institutional videos',
    items: [
      ['Corporate video', 'Script, filming & editing'],
      ['Institutional video', 'Script, filming & editing'],
      ['Internal communications', 'Corporate video production'],
      ['Investigation', 'Investigative camera operator'],
    ].map(([kind, role], i) => ({ id: corporateIds[i], client: clients[i], kind, role })),
  },
  tools: {
    eyebrow: '04 / Tools & AI',
    titleA: 'The right tools',
    titleB: 'for every piece.',
    skills: [
      ['Adobe', 'After Effects (motion graphics), Premiere Pro, Illustrator, Photoshop and Audition.'],
      ['Editing & production', 'CapCut Pro, Final Cut Pro, Tricaster (REMI), OBS and NDI. My own kit: Sony FX30 camera, DJI Osmo and DJI wireless mics.'],
      ['Artificial intelligence', 'ChatGPT, Claude, Google Flow and Higgsfield for ideation, scripting, organization and content production.'],
    ],
    chipsAria: 'Software and tools: hover or tap to see the description',
    chipsHint: 'Hover or tap a button',
    chips: [
      ['After Effects', 'Motion graphics, kinetic type, masks, tracking and .mogrt templates.'],
      ['Premiere Pro', 'Non-linear editing for long and short pieces, audio, captions and basic Lumetri color.'],
      ['Illustrator', 'Logos, icons and vector graphics ready to animate.'],
      ['Photoshop', 'Retouching, thumbnails and layered files prepared for 16:9 and 9:16 animation.'],
      ['Audition', 'Voice cleanup, mixing and delivery-ready audio levels.'],
      ['Tricaster', 'Setup and operation for remote production (REMI) of live newscasts.'],
      ['OBS', 'Live streams and screen recording for tutorials and events.'],
      ['CapCut Pro', 'Fast 9:16 social reels: captions, pacing and trends.'],
      ['Final Cut Pro', 'Fast Mac editing for quick turnarounds.'],
      ['NDI', 'Video signals over the network between machines for live production.'],
      ['Higgsfield', 'Generative AI video and images for campaigns and action pieces.'],
      ['Google Flow', 'AI-generated scenes and shots, integrated into the final edit.'],
      ['ChatGPT', 'Ideation, scripting and organizing projects and deliveries.'],
      ['Claude', 'Scripts, content structure and workflow automation.'],
      ['Sony FX30', 'My cinema camera: I shoot in the field and in the studio, ready for the edit.'],
      ['DJI mics', 'Clean wireless audio for interviews, shoots and to-camera video.'],
    ],
    ai: {
      eyebrow: 'AI video / 2026',
      title: 'Video game action, made with AI.',
      body: 'A vertical 9:16 piece created with generative AI tools: a chase, a helicopter and a parachute jump with a video game HUD, assembled and edited as a single sequence.',
      label: 'AI / 9:16 action sequence',
    },
  },
  ed: {
    folio: 'Portfolio 2026',
    role: 'Audiovisual producer & director · Motion graphics',
    yearsLabel: 'years in audiovisual production',
    reel: 'Reel',
    metricsTitle: 'Metrics',
    metrics: [
      ['15+', 'Years in audiovisual production'],
      ['5', 'Years in television (TV Azteca)'],
      ['6', 'State newscasts on air through remote production (REMI)'],
      ['20+', 'Editors trained'],
      ['20+', 'Stories reviewed per shift'],
      ['−70%', 'Editing errors (approx., internal logs)'],
    ],
    processTitle: 'Process',
    contactKicker: 'Contact',
  },
  contact: { titleA: "LET'S WORK", titleB: 'TOGETHER.', location: 'Guadalajara, Mexico', availability: 'Available immediately · On-site or hybrid in Guadalajara' },
};
