// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-21: Puerto Escondido, Iguala y Zihuatanejo.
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
    textQuery: 'dentista en Puerto Escondido Centro, Puerto Escondido, Oaxaca',
    places: [
      lugar('costa-dental-pe', 'Costa Dental Puerto Escondido', 'Calle Tercera Pte. 604, Centro, 71984 Puerto Escondido, Oax.', '+52 954 582 0591', 'https://www.costadental.mx/', { h: { ...LS([8, 18]), 0: [8, 18] } }),
      lugar('cortez-asociados', 'Clínica Dental Cortez y Asociados', 'Av. Oaxaca 105, Centro, 71983 Puerto Escondido, Oax.', '+52 954 582 1666', ''),
      lugar('dentiahorro', 'Dentiahorro Puerto Escondido', 'Av. Oaxaca 1060, Reforma, Puerto Escondido, Oax.', '+52 951 113 1641', ''),
      lugar('odontologia-integral-pe', 'Odontología Integral Puerto Escondido', 'Venustiano Carranza 2704, Aeropuerto, Puerto Escondido, Oax.', '+52 954 108 0156', ''),
    ],
  },
  {
    textQuery: 'dentista en Iguala Centro, Iguala, Guerrero',
    places: [
      lugar('dental-las-palmas', 'Dental Las Palmas', 'C. Mariano Arista 5, Iguala, Gro.', '+52 733 106 9098', '', { h: { ...LV([9, 18]), 6: [11, 14] } }),
      lugar('dental-san-carlos', 'Clínica Dental San Carlos', 'Calle Miguel Hidalgo 12, Centro, 40000 Iguala, Gro.', '+52 733 332 3215', '', { h: LS([10, 20]) }),
      lugar('cr-dentall', 'Cr Dentall', 'C. Josefa Ortiz de Domínguez 9, Iguala, Gro.', '+52 733 129 8011', '', { h: { ...LV([16, 20]), 6: [11, 17] } }),
      lugar('dental-d-isa', 'Clínica Dental D-isa', 'Hinojosa 5, Iguala, Gro.', '+52 733 333 1706', '', { h: { ...LV([16 + 10 / 60, 20]), 6: [9 + 10 / 60, 15] } }),
      lugar('dental-morelia-iguala', 'Clínica Dental Morelia', 'Calle J. Aldama 60, Iguala, Gro.', '+52 733 110 6645', ''),
      lugar('dental-fatima-iguala', 'Dental Fátima', 'Calle Ignacio Manuel Altamirano 14, Iguala, Gro.', '+52 733 110 6123', ''),
      lugar('dental-juarez-iguala', 'Clínica Dental Juárez', 'Francisco Javier Mina 20, Iguala, Gro.', '+52 733 332 1619', ''),
    ],
  },
  {
    textQuery: 'dentista en Zihuatanejo Centro, Zihuatanejo, Guerrero',
    places: [
      lugar('dental-clinic-villavicencio', 'Dental Clinic Villavicencio', 'P.º del Palmar 7, depto 5, 40880 Ixtapa Zihuatanejo, Gro.', '+52 755 102 8702', '', { h: { 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20.5], 6: [9, 15], 0: [9, 15] } }),
      lugar('dental-nueva-sonrisa', 'Dental Nueva Sonrisa', 'Galo 1, Centro, 40890 Zihuatanejo, Gro.', '+52 755 112 1107', '', { h: { 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [9, 17] } }),
      lugar('dentimundo', 'Dentimundo Consultorio Dental', 'C. Mar Rojo 5, Las Huertas, 40890 Zihuatanejo, Gro.', '+52 755 111 0628', '', { h: { ...LV([10, 20]), 6: [10, 14] } }),
      lugar('dra-cecilia-villavicencio', 'Dra. Cecilia Villavicencio', 'Blvd. Paseo Ixtapa 7, 40880 Ixtapa Zihuatanejo, Gro.', '+52 755 557 9802', '', { h: { ...LV([9, 20]), 6: [9, 15] } }),
      lugar('carlos-covarrubias', 'Dr. Carlos Covarrubias · Cirujano Dentista', 'Ignacio Manuel Altamirano 1, Centro, 40889 Zihuatanejo, Gro.', '+52 758 100 4430', ''),
      lugar('dental-acapulco-zihua', 'Clínica Dental Acapulco (El Hujal)', 'Carretera Nacional Zihuatanejo-Lázaro Cárdenas s/n, El Hujal, 40880 Zihuatanejo, Gro.', '+52 755 544 6583', ''),
      lugar('clinica-dental-guerrero-zihua', 'Clínica Dental Guerrero Zihuatanejo', 'Vicente Guerrero, Centro, Zihuatanejo, Gro.', '+52 755 554 7540', ''),
      lugar('dental-zihuatanejo', 'Dental Zihuatanejo', 'Zihuatanejo, Gro.', '+52 755 125 6234', ''),
    ],
  },
];
