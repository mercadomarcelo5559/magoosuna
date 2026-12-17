// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-17: Piedras Negras, Ciudad Acuña e Hidalgo del Parral.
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
    textQuery: 'dentista en Piedras Negras Centro, Piedras Negras, Coahuila',
    places: [
      lugar('dr-juan-cabral', 'Clínica de Estética Dental Dr. Juan Cabral Rodríguez', 'Matamoros 205 Ote., Centro, Piedras Negras, Coah.', '+52 878 782 4140', 'https://www.drjuancabralrodriguez.com.mx/'),
      lugar('odent-piedras-negras', "O'DENT Clínica Dental", 'Morelos 309 Norte, Centro, Piedras Negras, Coah.', '+52 878 782 5482', 'https://www.odentclinicadental.com/'),
      lugar('dr-adolfo-berchelmann', 'Clínica de Especialidades Dentales Dr. Adolfo Berchelmann', 'Abasolo 211 Pte., Centro, Piedras Negras, Coah.', '+52 878 114 5688', 'https://adolfoberchelmann.com/en/'),
      lugar('emi-aesthetic-dental', 'EMI Aesthetic Dental Clinic', 'Padre de las Casas 405 esq. Abasolo, Centro, Piedras Negras, Coah.', '+52 878 784 0071', '', { h: { ...LV([9.5, 19.5]), 6: [9, 15] } }),
      lugar('dental-piedras-negras', 'Dental Piedras Negras · Dr. Alonso M. Treviño', 'Blvd. Fidel Villarreal 610, Col. Tecnológico, Piedras Negras, Coah.', '+52 878 789 5831', 'https://www.dentalpiedrasnegras.mx/', { h: { ...LV([10, 19]), 6: [10, 17] } }),
    ],
  },
  {
    textQuery: 'dentista en Ciudad Acuña Centro, Ciudad Acuña, Coahuila',
    places: [
      lugar('dental-faz', 'Dental Faz', 'Matamoros 285 Sur, Zona Centro, 26200 Ciudad Acuña, Coah.', '+52 877 772 6537', ''),
      lugar('dra-aide-talamantes', 'Dra. Aidé Talamantes', 'Bravo 385, Centro, Ciudad Acuña, Coah.', '+1 830 765 3403', 'https://www.mydentistinacuna.com/'),
    ],
  },
  {
    textQuery: 'dentista en Hidalgo del Parral Centro, Hidalgo del Parral, Chihuahua',
    places: [
      lugar('clinica-dental-parral', 'Clínica Dental Parral', 'Del Cerro 21 B, Centro, 33800 Hidalgo del Parral, Chih.', '+52 627 522 6953', ''),
      lugar('integra-dental-parral', 'Integra Dental', 'Ignacio Zaragoza 83, Centro, 33800 Hidalgo del Parral, Chih.', '+52 627 525 9300', ''),
      lugar('dental-care-parral', 'Dental Care Parral', 'Av. Ortiz Mena 206 B, Centro, 33800 Hidalgo del Parral, Chih.', '+52 627 101 6316', '', { h: LS([15, 19]) }),
      lugar('zona-dental-parral', 'Zona Dental Parral', 'Juárez 27, Centro, 33800 Hidalgo del Parral, Chih.', '+52 614 601 3383', ''),
      lugar('dr-monarrez-saldivar', 'Dr. Luis Fernando Monárrez Saldívar', 'C. Cuauhtémoc 34, Centro, 33800 Hidalgo del Parral, Chih.', '+52 627 522 7100', ''),
      lugar('dra-silvia-uribe', 'Dra. Silvia Judith Uribe', 'Ignacio Zaragoza 121, Centro, 33800 Hidalgo del Parral, Chih.', '+52 627 522 1066', ''),
      lugar('dr-juarez-floriano', 'Dr. Eduardo Juárez Floriano', 'Guillermo Baca y Alfareña s/n, Centro, Hidalgo del Parral, Chih.', '+52 627 522 5816', ''),
      lugar('dentista-heber-chavez', 'Dentista Heber Chávez', 'Ignacio Zaragoza 133, Centro, Hidalgo del Parral, Chih.', '+52 627 104 1068', ''),
    ],
  },
];
