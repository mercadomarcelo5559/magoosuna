// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-10: Córdoba, Orizaba y Tehuacán.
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
    textQuery: 'dentista en Córdoba Centro, Córdoba, Veracruz',
    places: [
      lugar('dr-herbert-fuentes', 'Dr. Herbert Fuentes Peraza · Cirugía Maxilofacial', 'Calle 10 #722 entre Av. 7 y 9, San José, Córdoba, Ver.', '+52 271 714 2054', 'https://www.cirugiamaxilofacialdecordoba.com/index.html', { h: { ...LV([16, 20]), 6: [11, 14] } }),
      lugar('consultorio-dental-av4-cordoba', 'Consultorio Dental (Av. 4 #503)', 'Av. 4 #503, Centro, 94500 Córdoba, Ver.', '+52 271 714 6226', ''),
      lugar('dentis-cordoba', 'Dentis Clínica Dental', 'Av. 22 #1203, Los Filtros, 94510 Córdoba, Ver.', '+52 271 712 5341', ''),
      lugar('dental-velmar', 'Consultorio Dental Velmar', 'Calle 7 #520, Centro, 94500 Córdoba, Ver.', '+52 271 128 3627', ''),
      lugar('dr-miguel-lopez-solis', 'Dr. Miguel Ángel López Solís', 'Av. 4 #924-A, Centro, 94500 Córdoba, Ver.', '+52 271 712 5891', '', { h: LS([9, 20]) }),
      lugar('dr-victor-fernandez-corona', 'Dentista Víctor Fernández Corona', 'Av. 4 #1106, Centro, 94500 Córdoba, Ver.', '+52 271 114 6400', ''),
      lugar('cd-elsa-mendez', 'C.D. Elsa Patricia Méndez Vergara', 'Calle 17 #606, Miguel Hidalgo, 94500 Córdoba, Ver.', '+52 271 709 0926', '', { h: LV([9.5, 20]) }),
    ],
  },
  {
    textQuery: 'dentista en Orizaba Centro, Orizaba, Veracruz',
    places: [
      lugar('dental-del-angel', 'Clínica Dental "del Ángel"', 'Norte 3 esq. Poniente 14 #711, 94300 Orizaba, Ver.', '+52 272 146 0790', '', { h: { ...LV([10, 20]), 6: [10, 17] } }),
      lugar('go-dentist', 'Go Dentist Consultorio Dental', 'Norte 2 y Oriente 35, San Juan Bautista, 94310 Orizaba, Ver.', '+52 272 280 9658', '', { h: { ...LV([10, 19.5]), 6: [10, 15] } }),
      lugar('dr-gustavo-gaytan', 'Dentista Gustavo Gaytán Salim', 'Sur 4 #94, entre Poniente 7 y 9, Centro, 94300 Orizaba, Ver.', '+52 272 123 9068', ''),
      lugar('viodent', 'Consultorio Dental Viodent', 'Norte 20-A #114, entre Oriente 15 y 17, Emiliano Zapata Norte, 94320 Orizaba, Ver.', '+52 272 722 1544', '', { h: { ...LV([14.5, 21]), 6: [9, 19] } }),
      lugar('dr-gonzalo-perea', 'Consultorio Dental Dr. Gonzalo Perea', 'Oriente 7 #607, Centro, 94300 Orizaba, Ver.', '+52 272 141 8802', '', { h: { ...LV([10, 20]), 6: [9, 14] } }),
      lugar('clinica-dental-mar', 'Clínica Dental Mar', '16 de Septiembre entre Madero y de la Fuente, El Espinal, 94330 Orizaba, Ver.', '+52 272 703 9767', '', { h: LV([10, 19]) }),
    ],
  },
  {
    textQuery: 'dentista en Tehuacán Centro, Tehuacán, Puebla',
    places: [
      lugar('dental-guadalupe-tehuacan', 'Clínica Dental Guadalupe', 'Independencia Oriente 502, Centro, Tehuacán, Pue.', '+52 238 383 0522', '', { h: LS([9.5, 20.5]) }),
      lugar('dental-zeron', 'Clínica Dental Zerón', 'Calle 9 Sur 318-320, La Purísima, Tehuacán, Pue.', '+52 238 401 6960', '', { h: LS([9.5, 20.5]) }),
      lugar('consultorio-clinico-dental-tehuacan', 'Consultorio Clínico Dental (Dentista Tehuacán)', 'Calle 2 Oriente 123, Centro, Tehuacán, Pue.', '+52 238 383 3668', '', { h: { ...LV([[9, 14], [16, 19]]), 6: [10, 14] } }),
      lugar('clinica-dental-tehuacan', 'Clínica Dental Tehuacán', 'Calle 1 Norte 133, Centro, 75700 Tehuacán, Pue.', '+52 238 382 4498', ''),
      lugar('dentalist-tehuacan', 'Dentalist Tehuacán', 'De la 30 Norte 116, Zona Alta, Tehuacán, Pue.', '+52 238 120 2270', 'https://dentalist.mx/'),
      lugar('dr-francisco-valencia', 'Dr. Francisco José Valencia Cruz', '1 Poniente 106, int. 8, Tehuacán, Pue.', '+52 238 382 4089', '', { h: { ...LV([10, 19.5]), 6: [10, 15] } }),
    ],
  },
];
