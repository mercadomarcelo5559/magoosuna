// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-22: Lázaro Cárdenas, Apatzingán y La Piedad.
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
    textQuery: 'dentista en Lázaro Cárdenas Centro, Lázaro Cárdenas, Michoacán',
    places: [
      lugar('web-imagen-dental-lzc', 'Imagen Dental Lázaro Cárdenas', 'Av. Lázaro Cárdenas 1671, Centro, Lázaro Cárdenas, Mich.', '+52 753 537 2720', 'https://www.facebook.com/imagendentallazaro/'),
      lugar('web-dental-michoacana', 'Clínica Dental Michoacana', 'Emiliano Zapata, Centro, Lázaro Cárdenas, Mich.', '+52 753 532 2590', ''),
      lugar('web-araceli-orozco', 'Consultorio Dental Araceli Orozco', '16 de Septiembre 353, Centro, Lázaro Cárdenas, Mich.', '+52 753 139 7814', ''),
      lugar('web-dental-clinica-lzc', 'Dental Clínica', '16 de Septiembre 742, Centro, Lázaro Cárdenas, Mich.', '+52 753 537 7472', ''),
      lugar('web-excelencia-dental-lzc', 'Excelencia Dental', 'Camichin 7, 60953 Lázaro Cárdenas, Mich.', '+52 753 537 7482', 'https://www.facebook.com/excelenciadentalLZC/'),
      lugar('web-zona-dental-lzc', 'Zona Dental LZC', 'Tulipanes 278, 3er Sector Fidelac, Lázaro Cárdenas, Mich.', '+52 753 124 5270', 'https://www.facebook.com/DentistaLazaroCardenas/'),
    ],
  },
  {
    textQuery: 'dentista en Apatzingán Centro, Apatzingán, Michoacán',
    places: [
      lugar('web-santident', 'Santident Clínica Dental', 'Gral. Joaquín Amaro 1395, 60630 Apatzingán de la Constitución, Mich.', '+52 453 133 1633', 'https://clinicasantident.mx/'),
      lugar('web-dental-arana', 'Clínica Dental Popular Arana', 'Esteban Vaca Calderón 26, Centro, 60600 Apatzingán, Mich.', '+52 453 534 1592', ''),
      lugar('web-dental-alcaraz', 'Dental Alcaraz', 'José María Morelos y Pavón Ote. 12, Centro, Apatzingán, Mich.', '+52 453 133 7390', ''),
      lugar('web-periodental', 'Periodental Centro Odontológico', 'Francisco I. Madero 540, 60610 Apatzingán, Mich.', '+52 453 152 6070', ''),
      lugar('web-ari-dental', 'Ari Dental Clinic', 'Emiliano Zapata Pte. 49, 60630 Apatzingán de la Constitución, Mich.', '+52 453 534 2149', ''),
    ],
  },
  {
    textQuery: 'dentista en La Piedad Centro, La Piedad, Michoacán',
    places: [
      lugar('web-especialident', 'Especialident (Clínica Dental Familiar)', 'Lázaro Cárdenas 120, Centro, La Piedad, Mich.', '+52 352 217 4344', ''),
      lugar('web-coinsal', 'Clínica Dental Coinsal', 'Benito Juárez 67 Int. 3, Centro, La Piedad, Mich.', '+52 352 522 2904', '', { h: { ...LV([8, 19]), 6: [8, 14] } }),
      lugar('web-ortodent-lp', 'Ortodent La Piedad', '5 de Febrero 117-F, Centro, La Piedad, Mich.', '+52 443 302 5796', ''),
      lugar('web-dental-mata', 'Consultorio Dental Mata', 'Nicolás Romero 188A, Centro, La Piedad, Mich.', '+52 352 207 6955', ''),
      lugar('web-eugenia-sanchez', 'Centro de Odontología Integral y Ortodoncia Eugenia Sánchez', 'Hércules 9, Cd. del Sol, La Piedad, Mich.', '+52 352 107 2841', ''),
    ],
  },
];
