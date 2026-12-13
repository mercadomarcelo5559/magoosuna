// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-13: Ciudad del Carmen, Cozumel y Salamanca.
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
    textQuery: 'dentista en Ciudad del Carmen Centro, Carmen, Campeche',
    places: [
      lugar('dra-concepcion-gonzalez', 'Dra. Concepción González Mandujano · Odontopediatría', 'Calle 35 #30, Centro, 24100 Ciudad del Carmen, Camp.', '+52 938 382 5037', ''),
      lugar('dental-jose-perez-suarez', 'Consultorio Dental José Pérez Suárez', 'Calle 22 #121, Centro, 24100 Ciudad del Carmen, Camp.', '+52 938 382 8170', ''),
      lugar('cirujanos-dentistas-carmen', 'Cirujanos Dentistas (Calle 25)', 'Calle 25 #38, Centro, 24100 Ciudad del Carmen, Camp.', '+52 938 382 3095', ''),
      lugar('centro-odontologico-carmen', 'Centro Odontológico (Av. Aviación)', 'Av. Aviación 98, Cuauhtémoc, Ciudad del Carmen, Camp.', '+52 938 382 2239', ''),
    ],
  },
  {
    textQuery: 'dentista en Cozumel Centro, Cozumel, Quintana Roo',
    places: [
      lugar('cozumel-dental-services', 'Cozumel Servicios Dentales', 'Av. 20 entre Calle 7 Sur e Hidalgo, Centro, 77600 Cozumel, Q.R.', '+52 987 872 5753', 'https://cozumeldentalandmedicalservices.com/esp/index.php', { h: { ...LV([[9, 14], [16, 19]]), 6: [9, 13] } }),
      lugar('ortodent-cozumel', 'Ortodent Cozumel', 'Av. 20 y Av. Rafael E. Melgar, Centro, 77600 Cozumel, Q.R.', '+52 987 103 4456', 'https://ortodentcozumel.com/home/', { h: { ...LV([8, 19]), 6: [8, 13] } }),
      lugar('thedentalspa', 'The Dental Spa Cozumel', 'Calle 17 Sur 996 A, entre Av. 50 y 50 bis, Independencia, Cozumel, Q.R.', '+52 987 872 4186', '', { h: LV([9, 20]) }),
      lugar('dental-care-cozumel', 'Dental Care Cozumel', 'Av. 10 y Calle 5 Sur, Centro, 77600 Cozumel, Q.R.', '+52 987 869 7857', '', { h: LS([9, 14]) }),
      lugar('ortodoncia-estetica-cozumel', 'Centro de Ortodoncia y Estética Dental', 'Calle 3 Sur entre Av. 25 y 30, Centro, 77600 Cozumel, Q.R.', '+52 987 869 3225', '', { h: LV([9, 21]) }),
      lugar('dental-integral-cozumel', 'Clínica Dental Integral de Cozumel', 'Cozumel, Q.R.', '+52 987 100 3414', ''),
      lugar('advanced-dental-care-cozumel', 'Advanced Dental Care Cozumel', 'Cozumel, Q.R.', '+52 987 989 0191', ''),
      lugar('centro-clinico-dental-cozumel', 'Centro Clínico Dental Cozumel', 'Cozumel, Q.R.', '+52 987 871 5662', ''),
    ],
  },
  {
    textQuery: 'dentista en Salamanca Centro, Salamanca, Guanajuato',
    places: [
      lugar('san-agustin-salamanca', 'Centro Odontológico San Agustín', 'Albino García 303, Centro, 36700 Salamanca, Gto.', '+52 464 126 3754', ''),
      lugar('odontologia-especialistas-salamanca', 'Odontología Especialistas', 'Juárez 132, Centro, 36700 Salamanca, Gto.', '+52 464 647 1911', ''),
      lugar('consultorio-del-trabajo-706', 'Consultorio Dental (Del Trabajo 706)', 'Del Trabajo 706, Centro, 36740 Salamanca, Gto.', '+52 464 130 0368', ''),
      lugar('dra-amairani-becerril', 'Dra. Amairani Becerril', 'Tenixtepec 424, Bellavista, Salamanca, Gto.', '+52 442 194 8589', '', { h: LV([9, 20]) }),
      lugar('odontologia-especializada-salamanca', 'Clínica Dental de Odontología Especializada', 'Blvd. Manuel J. Clouthier 1016, Aztlán, 36720 Salamanca, Gto.', '+52 464 650 3277', ''),
      lugar('dental-cuadras', 'Dental Cuadras', 'Calle Morelos 114, Centro, 36700 Salamanca, Gto.', '+52 464 648 4455', ''),
    ],
  },
];
