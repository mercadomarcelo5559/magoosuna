// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-18: Cuauhtémoc, Guaymas y Caborca.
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
    textQuery: 'dentista en Cuauhtémoc Centro, Cuauhtémoc, Chihuahua',
    places: [
      lugar('centro-dental-cuauhtemoc', 'Centro Dental Cuauhtémoc', 'Reforma 371, Centro, Cuauhtémoc, Chih.', '+52 625 581 1440', ''),
      lugar('dentelo', 'Dentelo Clínica Dental', 'C. 11a 836, Centro, Cuauhtémoc, Chih.', '+52 625 101 9176', '', { h: { ...LV([15, 19]), 6: [10, 13] } }),
      lugar('insignia-dental', 'Insignia Clínica Dental', 'Manuel Ojinaga 313, Centro, Cuauhtémoc, Chih.', '+52 625 594 5788', '', { h: { 2: [15.5, 18.5], 6: [9, 14] } }),
      lugar('bio-medico-dental', 'Bio Médico Dental', 'Av. Agustín Melgar 804 Int. A, Cuauhtémoc, Chih.', '+52 625 581 0483', '', { h: { ...LV([9.5, 13]), 6: [9, 16] } }),
      lugar('novadent-cuauhtemoc', 'Novadent', 'C. Decimoctava 565, Zona Centro, 31500 Cuauhtémoc, Chih.', '+52 625 581 1637', '', { h: { ...LV([9, 19]), 6: [9, 14] } }),
      lugar('dental-ortodoncia-ctm', 'Consultorio Dental General y de Ortodoncia', 'Rep. de Guatemala 261, Col. CTM, Cuauhtémoc, Chih.', '+52 625 126 6725', '', { h: LV([10, 17]) }),
      lugar('vitadent-cuauhtemoc', 'Dentistas Vitadent Cuauhtémoc', 'Privada Ignacio Allende 1246, Cuauhtémoc, Chih.', '+52 625 138 0770', ''),
      lugar('code-cuauhtemoc', 'CODE Centro Odontológico Especializado', 'Cuauhtémoc 5170, Col. Benito Juárez, Cuauhtémoc, Chih.', '+52 625 145 4224', ''),
    ],
  },
  {
    textQuery: 'dentista en Guaymas Centro, Guaymas, Sonora',
    places: [
      lugar('clinica-dental-guaymas', 'Clínica Dental Guaymas · Dr. Ricardo Aguilar', 'Av. XV 226, entre calles 16 y 17, Centro, Guaymas, Son.', '+52 622 855 4885', ''),
      lugar('perfiles-dental', 'Perfiles Clínica Dental · Dr. Jorge Vega Imperial', 'Calle 10 #929-B, Guaymas, Son.', '+52 622 111 9323', 'https://perfilesdental.com/'),
      lugar('clinica-dental-rios', 'Clínica Dental Ríos', 'García López Y #243, Centro, Guaymas, Son.', '+52 622 222 5375', ''),
      lugar('clinica-dental-ham', 'Clínica Dental Ham', 'Abasolo s/n, Centro, 85400 Guaymas, Son.', '+52 622 223 4483', ''),
      lugar('dental-ladent', 'Dental Ladent', 'Américo Vespucio 2, Las Juntas, Guaymas, Son.', '+52 622 223 0177', ''),
    ],
  },
  {
    textQuery: 'dentista en Caborca Centro, Caborca, Sonora',
    places: [
      lugar('dental-family-care-caborca', 'Dental Family Care', 'Av. Quiroz y Mora 46, Centro, 83600 Caborca, Son.', '+52 637 372 6161', ''),
      lugar('guard-dent', 'Consultorio Dental Guard Dent', 'Aeropuerto 46A, Col. Aviación, Caborca, Son.', '+52 637 935 1582', '', { h: LV([16, 20]) }),
      lugar('dr-francisco-juarez', 'Dr. Francisco Juárez Hernández', 'Quiroz y Mora 7, Centro, 83600 Caborca, Son.', '+52 637 372 0099', ''),
      lugar('dr-jose-moreno-taube', 'Dr. José Moreno Taube', 'Luis Barreda 36, Centro, 83600 Caborca, Son.', '+52 637 372 0819', 'https://www.doctoranytime.mx/d/dentista/jose-moreno-taube'),
      lugar('julian-arocha', 'Dr. Julián Arocha López', 'Benito Juárez 230, Centro, Caborca, Son.', '+52 637 372 3168', ''),
      lugar('jesus-avendano', 'Dr. Jesús Feliciano Avendaño Espinoza', 'Av. Quiroz y Mora 58, Centro, Caborca, Son.', '+52 637 372 4700', ''),
      lugar('jorge-mendia', 'Dr. Jorge Mendia Gómez', 'Adalberto Sotelo 3 Sur, Centro, Caborca, Son.', '+52 637 372 0607', ''),
    ],
  },
];
