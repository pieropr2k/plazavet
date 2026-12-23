export const WA_NUMBER = '51954363884';
export const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
export const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Centro+Medico+PlazaVet+Caminos+del+Inca+1557';
export const MAPS_EMBED =
  'https://www.google.com/maps?q=Centro+Medico+PlazaVet+Caminos+del+Inca+1557&hl=es&output=embed';
// Apertura de PlazaVet: 18 de mayo de 2016.
export const FOUNDED = { year: 2016, month: 5, day: 18 };

// Años cumplidos desde la apertura (cambia cada 18 de mayo).
export function yearsOpen(now = new Date()) {
  const anniversary = new Date(now.getFullYear(), FOUNDED.month - 1, FOUNDED.day);
  return now.getFullYear() - FOUNDED.year - (now < anniversary ? 1 : 0);
}
export const INSTAGRAM = 'https://www.instagram.com/plazavet';

export const socials = [
  { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/PlazaVet' },
  { name: 'Instagram', icon: 'instagram', url: INSTAGRAM },
  { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@plazavet' },
];

export const menu = [
  ['servicios', 'Servicios'],
  ['planes', 'Planes'],
  ['paquetes', 'Paquetes'],
  ['nosotros', 'Nosotros'],
  ['ubicacion', 'Ubicación'],
];

export const EMERGENCY_PHONE = '954 363 884';

// El primero se muestra destacado.
export const services = [
  { icon: 'clock', title: 'Emergencias 24 h', text: 'Urgencias y emergencias, día y noche, todos los días. Caminos del Inca 1557, Surco.' },
  { icon: 'bed', title: 'Hospitalización', text: 'Internamiento y monitoreo constante de tu mascota.' },
  { icon: 'syringe', title: 'Medicina general y vacunas', text: 'Consultas, vacunas y desparasitaciones.' },
  { icon: 'microscope', title: 'Laboratorio y diagnóstico por imágenes', text: 'Laboratorio propio, rayos X y ecografía.' },
  { icon: 'surgery', title: 'Cirugía', text: 'Quirófano propio y cuidados postoperatorios.' },
  { icon: 'stethoscope', title: 'Especialidades', text: 'Neurología, oncología, cardiología y más.' },
  { icon: 'scissors', title: 'Grooming', badge: 'Delivery gratis', text: 'Baño y corte para tu mascota, con delivery gratuito. Atención con cita.' },
];

// Ítems agrupados por etapa. plus: lo que diferencia al paquete.
export const packages = [
  {
    name: 'Plata',
    medal: 'silver',
    sub: 'Con anestesia TIVA',
    groups: [
      { phase: 'Antes', items: [{ t: 'Consulta' }, { t: 'Exámenes sanguíneos' }] },
      { phase: 'Día de la cirugía', items: [{ t: 'Anestesia TIVA' }, { t: 'Cirugía' }, { t: 'Medicación del día' }] },
      { phase: 'Después', items: [{ t: 'Controles (dos días)' }, { t: 'Receta y faja' }, { t: 'Retiro de puntos' }] },
    ],
  },
  {
    name: 'Oro',
    medal: 'gold',
    featured: true,
    sub: 'Suma rayos X y anestesia inhalatoria',
    groups: [
      { phase: 'Antes', items: [{ t: 'Consulta' }, { t: 'Exámenes sanguíneos' }, { t: 'Rayos X', plus: true }] },
      { phase: 'Día de la cirugía', items: [{ t: 'Anestesia inhalatoria', plus: true }, { t: 'Cirugía' }, { t: 'Medicación del día' }] },
      { phase: 'Después', items: [{ t: 'Controles (dos días)' }, { t: 'Receta y faja' }, { t: 'Retiro de puntos' }] },
    ],
  },
];

// Beneficios comunes a todos los planes (del brief).
export const planPerks = [
  { icon: 'stethoscope', title: 'Chequeo anual gratuito', text: 'Sangre, ecografía, rayos X, glucosa y orina, según el plan.' },
  { icon: 'shield', title: 'Descuentos', text: 'En consultas, cirugías, anestesias, laboratorio, vacunas, desparasitación e internamiento.' },
  { icon: 'clock', title: 'Protección 24/7', text: 'Respaldo de nuestra atención de emergencias, día y noche.' },
];

// Lo que diferencia a cada plan.
export const plans = [
  { name: 'Clásico', icon: 'shield', tagline: 'Lo esencial para su control anual', items: ['Chequeo anual básico', 'Descuentos en servicios médicos'] },
  { name: 'Pro', icon: 'stethoscope', hi: true, badge: 'Chequeo más completo', tagline: 'Más exámenes y mejores descuentos', items: ['Chequeo anual más completo', 'Mejores descuentos'] },
  { name: 'Premium', icon: 'heart', tagline: 'Para quienes necesitan más cuidado', items: ['Pensado para mascotas senior', 'Para mascotas con problemas de salud recurrentes'] },
];

// Galería "Nuestro trabajo". big: ocupa 2x2. wide: ocupa 2 columnas (fotos horizontales). cap: etiqueta sobre la foto.
export const gallery = [
  { src: 'nosotros_1', alt: 'Equipo de PlazaVet operando en el quirófano de la clínica', w: 1000, h: 1000, cap: 'Quirófano propio', big: true },
  { src: 'nosotros_4', alt: 'Radiografía digital de un perro en el monitor de la clínica', w: 1000, h: 1000, cap: 'Rayos X digital' },
  { src: 'grooming', alt: 'Perro durante un baño', w: 820, h: 406, cap: 'Grooming', wide: true },
  { src: 'nosotros_2', alt: 'Cirujanos de PlazaVet durante una operación', w: 1000, h: 1000, cap: 'Cirugía' },
  { src: 'gato', alt: 'Gato con collar isabelino', w: 568, h: 420, cap: 'Postoperatorio' },
  { src: 'nosotros_3', alt: 'Perro intubado durante una cirugía con anestesia inhalatoria', w: 1000, h: 1000, cap: 'Anestesia inhalatoria' },
  { src: 'equipo', alt: 'Equipo de PlazaVet durante una cirugía', w: 480, h: 452, cap: 'Nuestro equipo' },
  { src: 'nosotros_5', alt: 'Perrito recuperándose con oxígeno después de una cirugía', w: 1000, h: 1000, cap: 'Recuperación' },
];

export const differentiators = [
  { icon: 'clock', title: 'Abierto 24/7', text: 'Emergencias todos los días, de día y de noche.' },
  { icon: 'microscope', title: 'Quirófano y laboratorio propios', text: 'Cirugía, análisis, rayos X y ecografía en el mismo lugar.' },
  { icon: 'shield', title: 'Planes de salud', text: 'Chequeo anual gratuito y descuentos en consultas, vacunas y más.' },
  { icon: 'scissors', title: 'Grooming con delivery gratis', text: 'Baño y corte para tu mascota, con cita.' },
];

// Publicaciones de Instagram que se muestran incrustadas.
export const tips = [
  { title: 'Dermatitis alérgica', pets: 'Perros y gatos', text: 'Cómo reconocer las alergias en la piel de tu mascota.', url: 'https://www.instagram.com/p/Da3PgZFD8zw/' },
  { title: 'Moquillo canino', pets: 'Perros', text: 'Qué saber sobre esta enfermedad y cómo prevenirla.', url: 'https://www.instagram.com/p/DaOG46Zm_-0/' },
  { title: 'Esterilización y postoperatorio', pets: 'Perros y gatos', text: 'Cuidados antes y después de la cirugía.', url: 'https://www.instagram.com/reel/CsXafvsMJpV/' },
];

// Reseñas reales de Google (texto tal cual). profile: enlace al perfil del autor.
export const GOOGLE_REVIEWS = 'https://maps.google.com/maps?cid=16681693985374038389';
export const reviews = [
  {
    name: 'Jose Juan tuarez',
    meta: 'Local Guide · hace 6 años',
    photo: 'jose',
    profile: 'https://www.google.com/maps/contrib/100361053903281773842/reviews?hl=es-419',
    text: 'Son lo máximo. Atendieron a mi cachorra pug de una forma tan profesional que ya de una me quedo com ellos de por vida para que sean los encargados de guiarme en los cuidados y la salud de mi amada mascota.',
  },
  {
    name: 'Mercy TC',
    meta: 'Local Guide',
    photo: 'mercy',
    profile: 'https://www.google.com/maps/contrib/104409400332048720974/reviews?hl=es-419',
    text: 'Buen trato, atención impecable y lo mejor de todo es que atienden las 24 horas, la primera vez que llevo a mi pequeña allí y la vi tranquila y feliz',
  },
  {
    name: 'Fran Stylers',
    meta: 'Local Guide · hace 4 años',
    photo: 'fran',
    profile: 'https://www.google.com/maps/contrib/108392437601148262765/reviews?hl=es-419',
    text: 'Excelente me trataron a mi perrita nerviosa bastante rápido y con respeto . A pesar que muerde. Me indicaron cómo sería el baño y hasta fotos me mandaron. Gracias por ayudarme',
  },
  {
    name: 'Andrea Ganaja',
    meta: 'Reseña de Google',
    photo: 'andrea',
    text: 'La mejor atención y servicio para nuestros engreídos 😊 Son lo máximo! Confio en ellos totalmente',
  },
];

// Sedes.
// pin: coordenadas o dirección sin el nombre, para que el mapa y la ruta marquen un solo punto
// (buscar "PlazaVet" hace que Google muestre todas las sedes a la vez).
export const locations = [
  {
    id: 'caminos-1557',
    name: 'Caminos del Inca 1557',
    tag: 'Atención 24 horas',
    address: 'Av. Caminos del Inca 1557, Santiago de Surco 15039',
    phones: [{ label: '954 363 884', tel: '+51954363884' }],
    pin: '-12.125029,-76.983364',
  },
  {
    id: 'javier-prado',
    name: 'Javier Prado',
    tag: 'Frente al Jockey Plaza',
    address: 'Av. Javier Prado Este 4245, Santiago de Surco 15023',
    phones: [
      { label: '998 152 582', tel: '+51998152582' },
      { label: '(01) 436 5440', tel: '+5114365440' },
    ],
    pin: 'Av. Javier Prado Este 4245, Santiago de Surco, Lima, Perú',
  },
  {
    id: 'caminos-3217',
    name: 'Caminos del Inca 3217',
    address: 'Av. Caminos del Inca 3217, Santiago de Surco 15039',
    phones: [{ label: '929 692 563', tel: '+51929692563' }],
    pin: 'Av. Caminos del Inca 3217, Santiago de Surco, Lima, Perú',
  },
];
export const mapEmbed = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&hl=es&output=embed`;
export const mapSearch = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const mapDirections = (q) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
