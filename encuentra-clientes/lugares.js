// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-23: Ciudad Guzmán, Tepatitlán y San Juan del Río.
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
    textQuery: 'dentista en Ciudad Guzmán Centro, Ciudad Guzmán, Jalisco',
    places: [
      lugar('web-zapopana-cdguzman', 'Clínica Dental La Zapopana Cd. Guzmán', '1 de Mayo 119, Centro, 49000 Ciudad Guzmán, Jal.', '+52 341 145 3814', 'https://www.facebook.com/SucursalCdGuzman/'),
      lugar('web-la-merced-dental', 'Clínica Dental La Merced', 'Pascual Galindo 93, Centro, Ciudad Guzmán, Jal.', '+52 341 412 1133', 'https://www.facebook.com/Lamerceddental/'),
      lugar('web-la-angelina', 'La Angelina Clínica Dental', 'José Rolón 46, Centro, Ciudad Guzmán, Jal.', '+52 341 162 2351', 'https://www.facebook.com/p/La-Angelina-cl%C3%ADnica-dental-100075763671764/'),
      lugar('web-health-dental-care', 'Health & Dental Care', 'Av. Colón 260, Ciudad Guzmán, Jal.', '+52 341 218 9460', 'https://chdccdguzman.com/', { h: LV([[9.5, 14], [16, 20]]) }),
    ],
  },
  {
    textQuery: 'dentista en Tepatitlán Centro, Tepatitlán, Jalisco',
    places: [
      lugar('web-dental-tepeyac', 'Clínica Dental Tepeyac', 'Tepeyac 44 Int. 1, Centro, 47600 Tepatitlán de Morelos, Jal.', '+52 378 715 3943', '', { h: { ...LV([16, 20]), 6: [9, 14] } }),
      lugar('web-dental-angel-tepa', 'Clínica Dental Ángel', '5 de Mayo 195, Centro, 47600 Tepatitlán de Morelos, Jal.', '+52 378 781 0082', ''),
      lugar('web-innova-dental-tepa', 'Innova Dental Tepa', 'Francisco I. Madero 160, Centro, 47600 Tepatitlán de Morelos, Jal.', '+52 378 782 6582', ''),
      lugar('web-odontologia-integral-tepa', 'Odontología Integral Tepatitlán', 'Bartolo Hernández 346, Centro, 47600 Tepatitlán de Morelos, Jal.', '+52 378 115 5238', '', { h: { ...LV([16, 20]), 6: [10, 14] } }),
      lugar('web-sagrada-familia-tepa', 'Dispensario Dental Sagrada Familia', 'González Gallo 9, Centro, Tepatitlán de Morelos, Jal.', '+52 378 906 1489', ''),
    ],
  },
  {
    textQuery: 'dentista en San Juan del Río Centro, San Juan del Río, Querétaro',
    places: [
      lugar('web-trompitas', 'Trompitas Dental', 'Francisco Javier Mina 18, Consultorio 5, Centro, San Juan del Río, Qro.', '+52 427 335 1918', 'https://www.trompitasodonto.com/', { h: { ...LV([[9, 13], [17, 20]]), 6: [10, 14] } }),
      lugar('web-wow-dental', 'Clínica Wow Dental', 'Blvd. Pablo Cabrera 60-A, Centro, San Juan del Río, Qro.', '+52 427 272 8762', 'https://clinicawowdental.com/'),
      lugar('web-dental-loredo', 'Consultorio Dental del Doctor Loredo', 'Nicolás Alcántara 13, Centro, San Juan del Río, Qro.', '+52 427 272 0638', ''),
      lugar('web-centro-medico-dental-sjr', 'Centro Médico Dental', 'Gral. Vicente Guerrero 1, Centro, San Juan del Río, Qro.', '+52 427 272 1249', ''),
      lugar('web-clinica-essencial', 'Clínica Essencial', 'José María Pino Suárez 67, Centro, San Juan del Río, Qro.', '+52 427 272 8819', ''),
      lugar('web-innova-dental-sjr', 'Innova Dental San Juan del Río', 'Miguel Hidalgo y Costilla 47, Centro, San Juan del Río, Qro.', '+52 427 272 2171', ''),
      lugar('web-oftalmologico-dental', 'Centro Oftalmológico y Dental', 'Juárez 51, Centro, San Juan del Río, Qro.', '+52 427 271 3050', ''),
    ],
  },
];
