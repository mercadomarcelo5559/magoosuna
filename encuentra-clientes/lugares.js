// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-19: Agua Prieta, Tecate y Rosarito.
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
    textQuery: 'dentista en Agua Prieta Centro, Agua Prieta, Sonora',
    places: [
      lugar('dental-center-agua-prieta', 'Dental Center Agua Prieta', 'Calle 28 y 29, Av. 10, Agua Prieta, Son.', '+52 633 334 5973', ''),
      lugar('alma-clinica-dental', 'ALMA Clínica Dental', 'Calle 29 y 30, Av. 6, Agua Prieta, Son.', '+52 633 101 4639', 'https://www.clinicadentalalma.com.mx/', { h: { ...LV([[8, 13], [18, 21]]), 6: [10, 17] } }),
      lugar('advanced-dental-care-ap', 'Advanced Dental Care Agua Prieta', 'Calle 7, Av. 5 y 6 #545, 84200 Agua Prieta, Son.', '+52 633 134 3060', '', { h: { ...LV([15, 19]), 6: [9, 14] } }),
      lugar('grupo-dental-ap', 'Grupo Dental AP', 'Calle 34 y 35, Av. 18, 84269 Agua Prieta, Son.', '+52 633 130 0127', ''),
      lugar('dental-corona', 'Dental Corona', 'C. 13 No. 2215, Militar, 84260 Agua Prieta, Son.', '+52 633 102 6398', ''),
      lugar('dental-sonora', 'Dental Sonora', 'Av. 6, INFONAVIT 1, 84200 Agua Prieta, Son.', '+52 633 338 4460', ''),
      lugar('salud-dental-ap', 'Salud Dental Agua Prieta', 'Av. 20 #1400, Centro, 84200 Agua Prieta, Son.', '+52 633 338 0403', ''),
      lugar('dr-torres-ap', 'Dr. Torres Dentista', 'C. 3 #550, Sector Industrial, 84210 Agua Prieta, Son.', '+52 633 338 0155', ''),
    ],
  },
  {
    textQuery: 'dentista en Tecate Centro, Tecate, Baja California',
    places: [
      lugar('clinica-dental-adame', 'Clínica Dental Adame', 'Pdte. Pascual Ortiz Rubio 251, Centro, 21400 Tecate, B.C.', '+52 665 654 1449', 'https://clinicadentaladame.com/', { h: { ...LV([9, 18.5]), 6: [11, 15] } }),
      lugar('ar-dental-care', 'A&R Dental Care', 'Callejón Madero 171, Zona Centro, Tecate, B.C.', '+52 665 851 8814', 'https://aandrdentalcare.com/', { h: { ...LV([8.5, 18]), 6: [9, 14] } }),
    ],
  },
  {
    textQuery: 'dentista en Rosarito Centro, Rosarito, Baja California',
    places: [
      lugar('dental-sparks', 'Dental Sparks Rosarito', 'Cliofas Ruiz 25-2, Magnolia, Playas de Rosarito Centro, B.C.', '+52 664 280 2921', ''),
      lugar('dental-zamora-rosarito', 'Dental Zamora Rosarito', 'Benito Juárez 62-C, Rosarito, B.C.', '+52 661 612 3030', 'https://dentalzamora.com/', { h: LV([[9, 13], [15, 18]]) }),
      lugar('sedemex', 'Clínica Dental Sedemex', 'Carretera Libre Tijuana-Ensenada 300, Local B-17, 22704 Rosarito, B.C.', '+52 661 613 5404', ''),
      lugar('dent-art-center', 'Dent-Art Center Rosarito', 'Blvd. Benito Juárez, Zona Centro, Rosarito, B.C.', '+52 661 612 4141', ''),
      lugar('dental-medical-rosarito', 'Dental & Medical Rosarito', 'Blvd. Benito Juárez 907, Zona Centro, Rosarito, B.C.', '+52 661 612 5915', ''),
      lugar('dental-moreno-rosarito', 'Dental Moreno Rosarito', 'Blvd. Benito Juárez 568, Centro Playas, Rosarito, B.C.', '+52 661 612 5486', ''),
      lugar('francis-dental', 'Francis Dental Rosarito', 'Blvd. Benito Juárez 890-1A, Zona Centro, Rosarito, B.C.', '+52 661 110 9416', ''),
    ],
  },
];
