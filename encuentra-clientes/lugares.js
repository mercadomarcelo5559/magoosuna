// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2027-01-01: Progreso, Sabinas y Nuevo Casas Grandes.
// Una respuesta por zona, igual que "Arma las búsquedas" -> "Busca en Google Maps".
// Calificaciones: de agregadores (no de Google). Reseñas: no se obtuvieron textos, se dejan vacías (no se inventan).
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
// h: { 1: [9, 19], ..., 6: [10, 14] }  (0 = domingo)
const hm = (x) => ({ hour: Math.floor(x), minute: Math.round((x % 1) * 60) });
const txt = (x) => `${Math.floor(x)}:${String(Math.round((x % 1) * 60)).padStart(2, '0')}`;
const rangos = (v) => (Array.isArray(v[0]) ? v : [v]);
const horario = (h) => {
  if (!h) return undefined;
  const periods = Object.entries(h).flatMap(([d, v]) => rangos(v).map(([a, c]) => ({ open: { day: +d, ...hm(a) }, close: { day: +d, ...hm(c) } })));
  const orden = [1, 2, 3, 4, 5, 6, 0];
  const weekdayDescriptions = orden.map((d) => `${DIAS[d]}: ${h[d] ? rangos(h[d]).map(([a, c]) => `${txt(a)}–${txt(c)}`).join(', ') : 'Cerrado'}`);
  return { periods, weekdayDescriptions };
};
const semana = (a, c, sab, dom) => {
  const h = { 1: [a, c], 2: [a, c], 3: [a, c], 4: [a, c], 5: [a, c] };
  if (sab) h[6] = sab;
  if (dom) h[0] = dom;
  return h;
};
const maps = (n, d) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${n}, ${d}`)}`;
const lugar = (id, nombre, direccion, tel, web, extra = {}) => ({
  id: `web-${id}`,
  displayName: { text: nombre },
  formattedAddress: direccion,
  internationalPhoneNumber: tel || undefined,
  websiteUri: web || undefined,
  googleMapsUri: maps(nombre, direccion),
  rating: extra.rating,
  userRatingCount: extra.total,
  regularOpeningHours: horario(extra.h),
  reviews: [],
  businessStatus: 'OPERATIONAL',
});

const LV = (r) => ({ 1: r, 2: r, 3: r, 4: r, 5: r });
const LS = (r) => ({ ...LV(r), 6: r });
module.exports = [
  {
    textQuery: 'dentista en Progreso Centro, Progreso, Yucatán',
    places: [
      lugar('web-dental-clinic-progreso', 'Dental Clinic Progreso', 'Clínica Promédica, C. 29 consultorio 204 entre 76 y 78, Centro, 97320 Progreso, Yuc.', '+52 999 136 6406', 'https://dentalclinicprogreso.setmore.com/'),
      lugar('web-dcc-progreso', 'Dental Care Center (DCC)', 'C. 29 entre 78 y 80, Centro, Progreso, Yuc.', '+52 999 491 8772', 'https://www.facebook.com/p/Dental-Care-Center-DCC-100028253546735/'),
      lugar('web-zapata-ceballos', 'Consultorio Dental Gibran Zapata Ceballos', 'C. 29 #197A entre 86 y 88, Progreso, Yuc.', '+52 969 103 0220', ''),
    ],
  },
  {
    textQuery: 'dentista en Sabinas Centro, Sabinas, Coahuila',
    places: [
      lugar('web-ortodoncia-5-mayo-sabinas', 'Consultorio Dentista Ortodoncia Sabinas', '5 de Mayo 183, Zona Centro, 26700 Sabinas, Coah.', '+52 861 612 2389', ''),
      lugar('web-mussi-clident', 'Dr. David Mussi Ortodoncia Clident', '5 de Mayo 163, Centro, Sabinas, Coah.', '+52 861 612 5389', '', { h: { ...LV([9, 19]), 6: [9, 14] } }),
      lugar('web-coi-sabinas', 'Centro Odontológico Integral Sabinas', 'Juan Aldama 158, Zona Centro, 26700 Sabinas, Coah.', '+52 861 612 4044', ''),
      lugar('web-aurora-cardenas', 'Consultorio Dental Dra. Aurora Cárdenas', 'Dr. Epifanio Ramos 111, Sabinas, Coah.', '+52 861 612 5299', ''),
      lugar('web-sergio-garza', 'Odontopediatra Dr. Sergio De La Garza', 'Francisco I. Madero 616, Centro, Sabinas, Coah.', '+52 861 104 8479', ''),
      lugar('web-avance-dental', 'Avance Dental', 'Lerdo de Tejada 567, Agujita, Sabinas, Coah.', '+52 861 613 3801', '', { h: { ...LV([15, 19.5]), 6: [9, 14] } }),
      lugar('web-implantdent-sabinas', 'Clínica Dental Implantdent', 'Andrés Flores 915, Reinera, Sabinas, Coah.', '+52 861 798 2406', '', { h: { ...LV([10, 20]), 6: [10, 14] } }),
      lugar('web-karina-villarreal', 'Ortodoncia Dra. Karina Villarreal', 'Gustavo Espinoza 133, Col. del Valle, Sabinas, Coah.', '+52 861 612 3674', ''),
    ],
  },
  {
    textQuery: 'dentista en Nuevo Casas Grandes Centro, Nuevo Casas Grandes, Chihuahua',
    places: [
      lugar('web-dr-acosta-ncg', 'Clínica Dental Dr. Acosta', 'Minerva 507, Centro, 31700 Nuevo Casas Grandes, Chih.', '+52 636 694 0170', ''),
      lugar('web-diana-duron', 'Clínica Dental Dra. Diana Durón', 'Miguel Hidalgo 419, Centro, Nuevo Casas Grandes, Chih.', '+52 636 661 2113', ''),
      lugar('web-hp-dental', 'HP Dental', 'Av. Benito Juárez 1411, Centro, 31700 Nuevo Casas Grandes, Chih.', '+52 636 690 6377', ''),
      lugar('web-orthodent-ncg', 'Orthodent Nuevo Casas Grandes', 'Blvd. Benito Juárez 4208, Dublán, 31710 Nuevo Casas Grandes, Chih.', '+52 636 694 1515', ''),
      lugar('web-dental-care-ncg', 'Dental Care Nuevo Casas Grandes', 'Revolución 408, Centro, Nuevo Casas Grandes, Chih.', '+52 636 536 1215', ''),
      lugar('web-nexus-dental', 'NEXUS Dental Group', 'Galeana 210-1, Centro, Nuevo Casas Grandes, Chih.', '+52 636 661 3699', ''),
      lugar('web-dental-plus-ncg', 'Clínica Dental Plus Nuevo Casas Grandes', 'Constitución 514, Centro, Nuevo Casas Grandes, Chih.', '+52 636 694 1423', ''),
    ],
  },
];
