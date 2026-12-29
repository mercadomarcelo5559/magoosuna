// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-29: Zitácuaro, Huajuapan de León y Juchitán.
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
    textQuery: 'dentista en Zitácuaro Centro, Zitácuaro, Michoacán',
    places: [
      lugar('web-dental-michoacan-zita', 'Clínica Dental Michoacán Zitácuaro', 'C. Dr. Emilio García Sur 2 Int. 1, Centro, 61500 Zitácuaro, Mich.', '+52 715 153 0567', ''),
      lugar('web-diente-feliz', 'Diente Feliz', '5 de Mayo Sur 20-6, Centro, Zitácuaro, Mich.', '+52 715 153 7328', 'https://www.dientefeliz.mx/', { h: { ...LV([9, 19]), 6: [9, 16] } }),
      lugar('web-consultorio-ocampo-zita', 'Consultorio Dental Melchor Ocampo 25', 'Melchor Ocampo Pte. 25, Centro, Zitácuaro, Mich.', '+52 715 114 3009', ''),
      lugar('web-ortodoncia-estetica-zita', 'Clínica de Ortodoncia y Estética Dental', 'C. Cuauhtémoc 30, Centro, Zitácuaro, Mich.', '+52 715 153 3658', ''),
      lugar('web-dulcidentt', 'Dulcidentt', 'Salazar Nte. 48-A, Moctezuma, Zitácuaro, Mich.', '+52 715 123 2944', '', { h: { 2: [16, 19], 3: [16, 19], 4: [16, 19], 5: [16, 19], 6: [10, 15] } }),
      lugar('web-zitadent', 'Clínica Dental Zitadent', 'Av. Revolución Sur 256, Zitácuaro, Mich.', '+52 715 107 3217', ''),
    ],
  },
  {
    textQuery: 'dentista en Huajuapan de León Centro, Huajuapan de León, Oaxaca',
    places: [
      lugar('web-dental-del-centro-huaj', 'Dental del Centro Huajuapan', 'Venustiano Carranza 11, Centro, 69000 Huajuapan de León, Oax.', '+52 953 503 4311', ''),
      lugar('web-dental-allende-16', 'Clínica Dental Allende 16', 'Allende 16, Centro, Huajuapan de León, Oax.', '+52 953 530 5670', ''),
      lugar('web-consultorio-morelos-27', 'Consultorio Dental Morelos 27', 'C. de Morelos 27, Centro, Huajuapan de León, Oax.', '+52 953 532 0615', ''),
      lugar('web-ortodent-medica', 'Clínica Dental Ortodent Médica', 'Guerrero 5, Centro, Huajuapan de León, Oax.', '+52 953 503 4794', ''),
      lugar('web-escobar-cruz', 'Consultorio Dental Emmanuel César Escobar Cruz', 'C. Jiménez 53, Centro, Huajuapan de León, Oax.', '+52 953 688 3254', ''),
    ],
  },
  {
    textQuery: 'dentista en Juchitán Centro, Juchitán, Oaxaca',
    places: [
      lugar('web-clinico-dental-juchitan', 'Consultorio Clínico Dental Juchitán', 'Álvaro Obregón 3, Centro, Juchitán de Zaragoza, Oax.', '+52 971 126 6318', '', { h: { ...LV([9, 19]), 6: [9, 16] } }),
      lugar('web-san-jose-juchitan', 'Consultorio Dental San José Juchitán', '5 de Septiembre 17, Centro, Juchitán de Zaragoza, Oax.', '+52 971 140 8307', ''),
      lugar('web-nisaguie', 'Clínica Nisaguie', '5 de Septiembre 35, Sección Segunda, Juchitán de Zaragoza, Oax.', '+52 971 712 1118', ''),
      lugar('web-oi-juchitan', 'Odontología Integral Juchitán', '5 de Septiembre 9, Centro, Juchitán de Zaragoza, Oax.', '+52 971 712 1527', ''),
    ],
  },
];
