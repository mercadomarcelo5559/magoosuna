// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-14: Guanajuato, Lagos de Moreno y Manzanillo.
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
    textQuery: 'dentista en Guanajuato Centro, Guanajuato, Guanajuato',
    places: [
      lugar('seb-clinica-dental', 'SEB Clínica Dental', 'Local 21, Plaza San Javier, 36020 Guanajuato, Gto.', '+52 473 137 9346', 'https://sebclinicadental.com/'),
      lugar('dd-odontologics', 'DD Odontologics · Dr. David D\'Alcantara', 'Villas Manchegas Local 15, Marfil, Guanajuato, Gto.', '+52 473 652 2912', 'https://ddodontologics.com/', { h: { ...LV([12, 20]), 6: [12, 15] } }),
      lugar('centro-dental-guanajuato', 'Centro Dental Guanajuato', 'Doctor Juárez 97, Centro, Guanajuato, Gto.', '+52 473 732 3714', ''),
    ],
  },
  {
    textQuery: 'dentista en Lagos de Moreno Centro, Lagos de Moreno, Jalisco',
    places: [
      lugar('clinica-dental-bambu', 'Clínica Dental Bambú', 'Nicolás Bravo 681, Centro, 47400 Lagos de Moreno, Jal.', '+52 474 103 4477', 'https://clinicadentalbambu.com/'),
      lugar('dental-vargas-lagos', 'Dental Vargas', 'C. Luis Moreno 86, Centro, 47400 Lagos de Moreno, Jal.', '+52 474 794 7141', '', { h: { ...LV([9, 20]), 6: [9, 16] } }),
      lugar('dental-lagos', 'Dental Lagos', 'Calle Miguel Leandro Guerra 351, Centro, 47400 Lagos de Moreno, Jal.', '+52 474 742 1036', ''),
    ],
  },
  {
    textQuery: 'dentista en Manzanillo Centro, Manzanillo, Colima',
    places: [
      lugar('centro-dental-hidalgo', 'Centro Dental Hidalgo', 'Miguel Hidalgo 662, Libertad, Manzanillo, Col.', '+52 314 332 2171', '', { h: { ...LV([9, 19]), 6: [9, 13] } }),
      lugar('dental-lop-cal', 'Clínica Dental Lop Cal', 'Emiliano Zapata 43, San José, Manzanillo, Col.', '+52 314 109 4547', ''),
      lugar('manzanillo-dental-specialties', 'Manzanillo Dental Specialties', 'Independencia 30, Santiago, Manzanillo, Col.', '+52 314 333 1212', ''),
    ],
  },
];
