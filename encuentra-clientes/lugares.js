// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-24: Tuxpan, Minatitlán y Valladolid.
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
    textQuery: 'dentista en Tuxpan Centro, Tuxpan, Veracruz',
    places: [
      lugar('web-mcdental-tuxpan', 'McDental Tuxpan', 'C. Corregidora 6, Zona Centro, 92800 Tuxpan, Ver.', '+52 783 107 0938', 'https://cita.mcdental.com.mx/sucursal/tuxpan', { h: LS([9, 20]) }),
      lugar('web-dental-del-mar', 'Dental Del Mar', 'Blvd. Jesús Reyes Heroles 3, Centro, Tuxpan, Ver.', '+52 783 690 8390', '', { h: LV([9, 19]) }),
      lugar('web-dental-center-vanguardia', 'Dental Center de Vanguardia', 'Av. Benito Juárez 41, Centro, 92800 Tuxpan, Ver.', '+52 783 145 1997', ''),
      lugar('web-dental-mas-tuxpan', 'Dental Más Clínica Dental Tuxpan', 'Morelos 20, Centro, 92800 Tuxpan, Ver.', '+52 783 155 2531', ''),
      lugar('web-doctor-galaz', 'Consultorio del Doctor Galáz', 'C. Allende 18-6, Centro, Tuxpan, Ver.', '+52 783 834 3617', ''),
    ],
  },
  {
    textQuery: 'dentista en Minatitlán Centro, Minatitlán, Veracruz',
    places: [
      lugar('web-denti-dino', 'Denti Dino', 'Sebastián Lerdo de Tejada 73, Centro, Minatitlán, Ver.', '+52 922 226 8369', ''),
      lugar('web-dental-care-mina', 'Dental Care Minatitlán', 'Benito Juárez 95, Centro, 96740 Minatitlán, Ver.', '+52 922 211 0408', ''),
      lugar('web-dental-del-centro-mina', 'Dental del Centro', 'Av. Miguel Hidalgo 53, Centro, Minatitlán, Ver.', '+52 922 223 1509', ''),
      lugar('web-perfect-smile-mina', 'Clínica Dental Perfect Smile', 'Sebastián Lerdo de Tejada 75, Centro, 96700 Minatitlán, Ver.', '+52 922 112 9969', ''),
      lugar('web-aesthetic-dental-group', 'Clínica Dental Aesthetic Dental Group', 'Av. 18 de Octubre 6A, Santa Clara, Minatitlán, Ver.', '+52 921 111 7031', ''),
      lugar('web-nieto-diaz', 'Consultorio Dental Dra. Indira Zulema Nieto Díaz', '5 de Febrero 9, Centro, 96757 Minatitlán, Ver.', '+52 922 688 2876', ''),
      lugar('web-todo-dental-mina', 'Todo Dental Minatitlán', 'C. Hidalgo 21, La Bomba, Minatitlán, Ver.', '+52 922 128 1930', ''),
    ],
  },
  {
    textQuery: 'dentista en Valladolid Centro, Valladolid, Yucatán',
    places: [
      lugar('web-kiimak', "Ki'imak Dental Care", 'C. 38 entre 31 y 33, Santa Lucía, 97782 Valladolid, Yuc.', '+52 985 101 5650', '', { h: { ...LV([[9, 13], [15.5, 19]]), 6: [9, 13.5] } }),
      lugar('web-ayda-conde', 'Dra. Ayda Conde Clínica Dental', 'C. 54 No. 204A, Bacalar, Valladolid, Yuc.', '+52 985 856 0900', '', { h: LS([[8.5, 13], [15.5, 20]]) }),
      lugar('web-clident-valladolid', 'Clident Odontología', 'C. 41 #216 entre 44 y 46, Centro, Valladolid, Yuc.', '+52 985 109 4141', 'https://clidentvalladolid.com/'),
      lugar('web-dental-baz', 'Dental Baz Consultorio Dental Integral', 'C. 45 No. 38, Centro, Valladolid, Yuc.', '+52 999 996 4463', '', { h: LS([8, 21]) }),
      lugar('web-prodent-valladolid', 'Prodent Valladolid', 'C. 16 No. 118C entre 29 y 31, Flor Campestre, Valladolid, Yuc.', '+52 985 111 6849', ''),
      lugar('web-gdent', 'Gdent Consultorio Dental', 'C. 50 No. 189, San Carlos, Valladolid, Yuc.', '+52 985 113 0735', '', { h: LS([8, 18]) }),
    ],
  },
];
