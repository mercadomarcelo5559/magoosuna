// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-30: Martínez de la Torre, Papantla y San Andrés Tuxtla.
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
    textQuery: 'dentista en Martínez de la Torre Centro, Martínez de la Torre, Veracruz',
    places: [
      lugar('web-medica-dental-mdlt', 'Médica Dental Martínez de la Torre', 'Pedro Belli 100, Centro, 93600 Martínez de la Torre, Ver.', '+52 232 324 0975', ''),
      lugar('web-dental-eric', 'Consultorio Médico Dental Eric', 'Av. Soledad 106, Col. Independencia, 93610 Martínez de la Torre, Ver.', '+52 232 379 8232', ''),
    ],
  },
  {
    textQuery: 'dentista en Papantla Centro, Papantla, Veracruz',
    places: [
      lugar('web-dental-jireh', 'Dental Jireh', 'Azueta esq. Aquiles Serdán 302, Centro, Papantla, Ver.', '+52 784 147 2395', ''),
      lugar('web-dental-express-papantla', 'Clínica Dental Express', '16 de Septiembre 302, Centro, 93400 Papantla, Ver.', '+52 784 842 2926', ''),
      lugar('web-marquez-blanco', 'Consultorio Dental Francisco G. Márquez Blanco', 'Obispo de las Casas 102 A, Centro, Papantla, Ver.', '+52 784 842 5785', ''),
      lugar('web-dental-plus-papantla', 'Dental Plus Papantla', 'Reforma s/n, Centro, Papantla, Ver.', '+52 784 847 6522', ''),
      lugar('web-diagnostic-dental', 'Diagnostic Dental Enterprise', 'Plaza Magael, Benito Juárez s/n, Papantla, Ver.', '+52 784 842 4424', ''),
    ],
  },
  {
    textQuery: 'dentista en San Andrés Tuxtla Centro, San Andrés Tuxtla, Veracruz',
    places: [
      lugar('web-pucheta-aculteco', 'Consultorio Dental Dra. Zurisadai Pucheta Aculteco', 'Juan de la Luz Enríquez 355, Chichipilco, 95746 San Andrés Tuxtla, Ver.', '+52 294 126 5210', ''),
      lugar('web-dental-amos', 'Dental Amos', 'Independencia esq. Adolfo López Mateos 56, Centro, San Andrés Tuxtla, Ver.', '+52 294 942 8524', '', { h: { 1: [16.5, 19], 2: [16.5, 19], 3: [16.5, 19], 4: [16.5, 19], 5: [10.5, 15] } }),
      lugar('web-dental-abba', 'Consultorio Dental Abba', 'C. Niños Héroes, Centro, 95700 San Andrés Tuxtla, Ver.', '+52 294 944 8412', ''),
      lugar('web-dental-sat', 'Clínica Dental SAT', 'Av. Venustiano Carranza 322, San Andrés Tuxtla, Ver.', '+52 294 132 3270', 'https://www.facebook.com/DentalSAT/'),
    ],
  },
];
