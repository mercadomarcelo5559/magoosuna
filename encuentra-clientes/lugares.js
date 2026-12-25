// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-25: Tulum, Matehuala y Río Bravo.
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
    textQuery: 'dentista en Tulum Centro, Tulum, Quintana Roo',
    places: [
      lugar('web-dental-center-tulum', 'Dental Center Tulum (D.C.T.)', 'Sagitario con Géminis, Supermanzana Centro, Tulum, Q. Roo', '+52 984 152 9145', '', { h: LV([[10, 13], [16, 20]]) }),
      lugar('web-dentoria', 'Dentoria Clínica Dental', 'C. Escorpión Sur esq. Av. Tulum, Plaza Real local 6, Tulum, Q. Roo', '+52 984 136 4494', ''),
      lugar('web-dental-plus-tulum', 'Dental Plus Tulum', 'Andrómeda Ote., Col. Huracanes, Tulum Centro, Q. Roo', '+52 984 218 5688', '', { h: { ...LV([9, 19]), 6: [9, 16] } }),
      lugar('web-dental-zambrano', 'Dental Zambrano', 'Polar Ote., Tulum, Q. Roo', '+52 984 202 4681', 'https://dentalzambrano.com/', { h: { ...LV([10, 19.5]), 6: [10, 14] } }),
      lugar('web-dental-tulum', 'Dental Tulúm', 'C. Acuario Nte. s/n, Centro, Tulum, Q. Roo', '+52 984 871 2504', ''),
      lugar('web-goesur-tulum', 'Clínica Dental Goesur Tulum', 'C. 2 Bis A entre 5 Sur y 7 Sur, Tulum, Q. Roo', '+52 984 212 1450', 'https://www.facebook.com/goesurtulum/'),
      lugar('web-eurodental-tulum', 'Eurodental Odontología Integral Tulum', 'Plaza Faeli local 5, Av. Principal, Centro, Tulum, Q. Roo', '+52 222 791 5868', 'https://x.com/eurodentaltulum', { h: LS([8, 21]) }),
    ],
  },
  {
    textQuery: 'dentista en Matehuala Centro, Matehuala, San Luis Potosí',
    places: [
      lugar('web-clinica-san-martin-mat', 'Clínica San Martín', 'Celso N. Ramos 111, Centro, 78700 Matehuala, S.L.P.', '+52 488 109 4447', ''),
      lugar('web-consultorio-zaragoza-mat', 'Consultorio Dental Zaragoza 210', 'Ignacio Zaragoza 210, Centro, Matehuala, S.L.P.', '+52 488 102 0213', ''),
      lugar('web-medellin-martinez', 'Consultorio Dental Medellín Martínez', 'Morelos 405, Centro, Matehuala, S.L.P.', '+52 488 882 0410', ''),
      lugar('web-pena-villanueva', 'Consultorio Dental Peña Villanueva', 'Escobedo 1201, Centro, Matehuala, S.L.P.', '+52 488 882 7300', ''),
      lugar('web-salazar-baldenebro', 'Consultorio Dental Salazar Baldenebro', 'Blvd. Carlos Lasso 126, Matehuala, S.L.P.', '+52 488 881 7523', ''),
    ],
  },
  {
    textQuery: 'dentista en Río Bravo Centro, Río Bravo, Tamaulipas',
    places: [
      lugar('web-dental-rios-centro', 'Dental Ríos Centro', 'Benito Juárez 110, Centro, 88810 Cd. Río Bravo, Tamps.', '+52 899 937 0311', ''),
      lugar('web-olivares-martinez', 'Consultorio Dental Olivares Martínez', 'Benito Juárez 117, Centro, Cd. Río Bravo, Tamps.', '+52 899 937 1345', ''),
      lugar('web-alejandro-benitez', 'Consultorio Dental Dr. Alejandro Benítez', 'Benito Juárez 227, Zona Centro, Cd. Río Bravo, Tamps.', '+52 899 937 0211', ''),
      lugar('web-rio-dental-office', 'Río Dental Office', 'C. Coahuila Sur 12, Centro, Cd. Río Bravo, Tamps.', '+52 899 937 1229', ''),
      lugar('web-rios-dental-rb', 'Rios Dental', 'C. Tercera 402 con Puebla, Col. Hijos de Ejidatarios, Cd. Río Bravo, Tamps.', '+52 899 206 1548', 'https://www.rios-dental.com/contact-10', { h: LV([9, 19]) }),
      lugar('web-mora-studio', 'Dr. Mora Studio Dental', 'C. M. Abasolo 103, Cuauhtémoc, Cd. Río Bravo, Tamps.', '+52 899 542 4880', '', { h: { ...LV([9, 20]), 6: [9, 17] } }),
      lugar('web-ortodoncia-laser-rb', 'Centro de Ortodoncia y Odontología Láser', 'C. Tlaxcala 633, Centro, Cd. Río Bravo, Tamps.', '+52 899 934 4149', ''),
    ],
  },
];
