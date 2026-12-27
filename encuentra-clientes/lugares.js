// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-27: Silao, Dolores Hidalgo y Pénjamo.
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
    textQuery: 'dentista en Silao Centro, Silao, Guanajuato',
    places: [
      lugar('web-odent-silao', 'Odent Silao', 'C. Palma 52B, Centro, 36100 Silao de la Victoria, Gto.', '+52 472 723 3587', '', { h: { ...LV([10, 20]), 6: [10, 14] } }),
      lugar('web-dental-del-bajio', 'Clínica Dental del Bajío', 'Av. 5 de Mayo 85, Centro, Silao, Gto.', '+52 472 723 3573', '', { h: { ...LV([8, 20]), 6: [8, 16] } }),
      lugar('web-cao-silao', 'CAO Clínica de Alta Odontología', 'Álvaro Obregón Sur 18, Silao, Gto.', '+52 472 722 3719', '', { h: { ...LV([9, 20.5]), 6: [10, 14] } }),
      lugar('web-euro-dent-silao', 'Clínica Dental Euro Dent', 'Álvaro Obregón Nte. 78, Centro, Silao, Gto.', '+52 472 722 4520', ''),
      lugar('web-kare-kids', 'Dental Kare Kids Odontopediatría', 'Ayutla 1, Centro, Silao, Gto.', '+52 472 722 4817', ''),
      lugar('web-dental-spa-silao', 'Clínica Dental Spa', 'Miguel Hidalgo 40, Centro, Silao, Gto.', '+52 472 565 0575', ''),
      lugar('web-moscoso-maldonado', 'Consultorio Dental José Antonio Moscoso Maldonado', 'Domenzain 12, Centro, Silao, Gto.', '+52 472 722 5191', ''),
    ],
  },
  {
    textQuery: 'dentista en Dolores Hidalgo Centro, Dolores Hidalgo, Guanajuato',
    places: [
      lugar('web-olga-briones', 'Consultorio Dental Olga Briones Barrientos', 'Zacatecas 33, Centro, Dolores Hidalgo, Gto.', '+52 418 182 2993', 'https://www.doctoranytime.mx/d/dentista/olga-briones-barrientos'),
      lugar('web-dental-care-dolores', 'Dental Care Clínica Dental Dolores', 'Tamaulipas 83, Centro, Dolores Hidalgo, Gto.', '+52 418 182 8194', ''),
      lugar('web-sonrie-dolores', 'Clínica Dental Sonríe', 'Zacatecas 39a, Centro, Dolores Hidalgo, Gto.', '+52 418 182 6772', ''),
      lugar('web-oie-dolores', 'Odontología Integral Especializada', 'Corregidora 51, Centro, Dolores Hidalgo, Gto.', '+52 418 187 9055', ''),
      lugar('web-dental-rubio', 'Clínica Dental Rubio', 'Distrito Federal 4B, Centro, Dolores Hidalgo, Gto.', '+52 418 129 8402', ''),
      lugar('web-duque-duque', 'Consultorio Dental Duque Duque', 'Distrito Federal 6, Centro, Dolores Hidalgo, Gto.', '+52 418 182 7880', ''),
      lugar('web-dentista-diana', 'Dentista Diana', 'Morelos 32, Centro, Dolores Hidalgo, Gto.', '+52 418 182 1643', ''),
    ],
  },
  {
    textQuery: 'dentista en Pénjamo Centro, Pénjamo, Guanajuato',
    places: [
      lugar('web-orthoimagen', 'Orthoimagen', 'Arteaga 28, Zona Centro, 36900 Pénjamo, Gto.', '+52 469 621 9894', '', { h: { 1: [17, 20], 2: [17, 20], 3: [17, 20], 4: [12, 15], 5: [17, 20], 6: [17, 20] } }),
      lugar('web-clinica-dental-gallaga', 'Clínica Dental Gallaga 8', 'Ana María Gallaga 8, Centro, 36900 Pénjamo, Gto.', '+52 469 692 1251', ''),
      lugar('web-dent-al-penjamo', 'DENT-AL Odontología Familiar y Estética', 'Ignacio Zaragoza, Zona Centro, 36900 Pénjamo, Gto.', '+52 443 218 3832', ''),
      lugar('web-grupo-especial-dental', 'Grupo Especial Dental de Pénjamo', 'Benito Juárez 9, Centro, 36900 Pénjamo, Gto.', '+52 469 692 5532', ''),
      lugar('web-alfredo-vargas', 'Consultorio Dental Dr. Alfredo Vargas González', 'Ignacio Allende 14, Zona Centro, Pénjamo, Gto.', '+52 469 692 4737', ''),
    ],
  },
];
