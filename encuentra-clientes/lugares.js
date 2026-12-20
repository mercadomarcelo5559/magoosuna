// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-20: Comitán, Tuxtepec y Salina Cruz.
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
    textQuery: 'dentista en Comitán Centro, Comitán, Chiapas',
    places: [
      lugar('cemeco-abarca', 'Cemeco · Dr. José Luis Abarca Arias', 'Primera Sur Poniente 23, Centro, Comitán, Chis.', '+52 963 632 0067', ''),
      lugar('dr-enrique-cancino', 'Dr. Enrique Cancino', 'Primera Poniente 7, Centro, Comitán, Chis.', '+52 963 632 0250', ''),
      lugar('inzunza-montiel', 'Dra. María Esther Inzunza Montiel', 'Pasaje Morales 13, Centro, Comitán, Chis.', '+52 963 632 2302', ''),
      lugar('balun-canan', 'Clínica Dental Balún Canán', '2a Sur Oriente 14, Centro, Comitán, Chis.', '+52 963 632 7308', ''),
      lugar('dental-mas-comitan', 'Dental Más Comitán', 'Blvd. Sur Dr. Belisario Domínguez 122, Nicalocok, 30068 Comitán, Chis.', '+52 963 159 9289', ''),
      lugar('vitadental-comitan', 'Vitadental Comitán', '5a Av. Pte. Nte., La Pileta, Comitán, Chis.', '+52 963 111 0175', ''),
      lugar('odontomex-comitan', 'Odontomex Comitán', 'Independencia 41, Belisario Domínguez, Comitán, Chis.', '+52 963 173 4638', ''),
    ],
  },
  {
    textQuery: 'dentista en Tuxtepec Centro, Tuxtepec, Oaxaca',
    places: [
      lugar('mas-dental-tuxtepec', 'Mas Dental Clinic Tuxtepec', 'Av. Libertad 335 A, entre Allende y Miguel Hidalgo, Centro, Tuxtepec, Oax.', '+52 287 183 7786', '', { h: LS([8, 19]) }),
      lugar('rehabilitacion-oral-tuxtepec', 'Consultorio Dental Rehabilitación Oral', 'Ignacio Aldama 44, Centro, Tuxtepec, Oax.', '+52 287 880 3647', '', { h: { ...LV([9, 19]), 6: [9, 13], 0: [10, 13] } }),
      lugar('dra-vidal-tuxtepec', 'Dentista Dra. Vidal', 'José María Morelos 139, Centro, Tuxtepec, Oax.', '+52 287 102 6312', '', { h: { ...LS([9, 19]), 0: [9, 19] } }),
      lugar('sonrisas-que-cautivan', 'Sonrisas que Cautivan', 'Jesús Carranza 809, Centro, Tuxtepec, Oax.', '+52 287 875 6549', '', { h: { ...LV([10, 19]), 6: [10, 15], 0: [10, 14] } }),
      lugar('descubriendo-sonrisas', 'Descubriendo Sonrisas · Dr. Miguel A. Grajales', 'Libertad 732, Centro, Tuxtepec, Oax.', '+52 287 875 2016', '', { h: LS([9, 21]) }),
      lugar('lilident', 'Consultorio Dental Lilident', '5 de Mayo 955, Centro, Tuxtepec, Oax.', '+52 287 875 8408', ''),
      lugar('dental-del-centro-tuxtepec', 'Dental del Centro Tuxtepec', 'Av. 20 de Noviembre 915, Centro, Tuxtepec, Oax.', '+52 287 875 1335', ''),
    ],
  },
  {
    textQuery: 'dentista en Salina Cruz Centro, Salina Cruz, Oaxaca',
    places: [
      lugar('dental-especializado-salina-cruz', 'Consultorio Dental Especializado (Av. Tampico 107)', 'Av. Tampico 107, Centro, 70600 Salina Cruz, Oax.', '+52 971 714 3282', ''),
      lugar('ortotal-salina-cruz', 'Ortotal Salina Cruz', 'Av. Tampico 51, 70600 Salina Cruz, Oax.', '+52 971 103 6603', ''),
      lugar('dental-ultraden', 'Dental Ultraden', 'Av. Tampico 125, Santa Rosa, Salina Cruz, Oax.', '+52 971 714 4548', ''),
    ],
  },
];
