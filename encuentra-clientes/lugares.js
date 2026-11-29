// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-11-29: Tuxtla Gutiérrez Centro, Tampico Centro y Reynosa Centro.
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
module.exports = [
  {
    textQuery: 'dentista en Tuxtla Gutiérrez Centro, Tuxtla Gutiérrez, Chiapas',
    places: [
      lugar('sonrie-tuxtla', 'Clínica Dental Sonríe', 'Calle 9a Pte. Nte. 276, Centro, 29000 Tuxtla Gutiérrez, Chis.', '+52 961 223 3055', '', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('dental-jwarner', 'Dental J. Warner', '11A Pte. Nte. 208, Centro, Tuxtla Gutiérrez, Chis.', '+52 961 223 5706', '', { h: { ...LV([16, 20]), 6: [9, 14] } }),
      lugar('dental-alfaro', 'Clínica Dental Alfaro Odontología Integral', '4a Calle Pte. Nte. 162, int. B, Centro, Tuxtla Gutiérrez, Chis.', '+52 961 175 8673', 'https://www.dentalalfaro.org/'),
      lugar('jorge-luis-caballero', 'Odontología Integral Dr. Jorge Luis Caballero', 'Turipache 99, Santa Cecilia, Tuxtla Gutiérrez, Chis.', '+52 961 199 6639', '', { h: { 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 14.5] } }),
      lugar('hdent-tuxtla', 'HDENT Odontología y Ortodoncia', 'San Jacinto, Tuxtla Gutiérrez, Chis.', '+52 961 708 3051', ''),
      lugar('dento-plus-tuxtla', 'Dento Plus', 'Tuxtla Gutiérrez, Chis.', '', 'https://dento-plus.ueniweb.com/'),
    ],
  },
  {
    textQuery: 'dentista en Tampico Centro, Tampico, Tamaulipas',
    places: [
      lugar('dental-altamira-tampico', 'Clínica Dental Altamira', 'Isauro Alfaro 221, Zona Centro, 89000 Tampico, Tamps.', '+52 833 212 4983', '', { h: { ...LV([16, 19]), 6: [10, 17] } }),
      lugar('centro-dental-familiar-tampico', 'Centro Dental Familiar Tampico', '2 de Enero 800, 89060 Tampico, Tamps.', '+52 833 267 5874', '', { h: { ...LV([10, 20]), 6: [10, 16], 0: [10, 14] } }),
      lugar('cemain-tampico', 'Clínica Dental Cemain', 'Av. Miguel Hidalgo 1601, Martock, Tampico, Tamps.', '+52 833 241 2804', ''),
      lugar('mcdental-tampico-centro', 'McDental Centro Tampico', 'C. Altamira 128, Zona Centro, 89000 Tampico, Tamps.', '+52 833 375 0421', 'https://cita.mcdental.com.mx/sucursal/tampico-centro', { h: { ...LV([9, 20]), 6: [9, 20] } }),
    ],
  },
  {
    textQuery: 'dentista en Reynosa Centro, Reynosa, Tamaulipas',
    places: [
      lugar('dental-del-valle-reynosa', 'Clínica Dental Del Valle', 'C. Hidalgo 1030, entre Zaragoza y Allende, Zona Centro, 88500 Reynosa, Tamps.', '+52 899 192 1253', '', { h: { ...LV([9, 18]), 6: [9, 17] } }),
      lugar('ana-elsa-olvera', 'Dra. Ana Elsa Olvera Flores', 'C. Zaragoza 505, Centro, Reynosa, Tamps.', '+52 899 922 5185', 'https://www.cirujanodentistaanaelsaolveraflores.com/', { h: { ...LV([9, 19]), 6: [9, 13] } }),
      lugar('clinica-dental-morelos-reynosa', 'Clínica Dental Morelos', 'Morelos Ote. 559, Centro, Reynosa, Tamps.', '+52 899 922 1730', ''),
      lugar('dental-plaza-reynosa', 'Dental Plaza', 'Zaragoza 1010, Centro, Reynosa, Tamps.', '+52 899 922 6897', ''),
      lugar('estetica-dental-reynosa', 'Estética Dental', 'Zaragoza 465, Centro, Reynosa, Tamps.', '+52 899 222 6642', ''),
      lugar('jaime-salinas-alanis', 'Dr. Jaime Salinas Alanis', 'Aldama 725, Centro, Reynosa, Tamps.', '+52 899 930 0154', ''),
      lugar('amka-dental', 'AMKA Clínica Dental', 'Av. Independencia 100, Las Fuentes Coloniales, Reynosa, Tamps.', '+52 899 171 8594', 'https://amkaclinicadental.com/', { h: { ...LV([9, 20]), 6: [9, 15] } }),
    ],
  },
];
