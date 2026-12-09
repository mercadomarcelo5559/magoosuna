// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-09: Ciudad Madero, Poza Rica y Coatzacoalcos.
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
    textQuery: 'dentista en Ciudad Madero Centro, Ciudad Madero, Tamaulipas',
    places: [
      lugar('luvory-dental', 'Luvory Dental Clinic', 'Av. Jalisco 209, Monte Verde, 89420 Cd. Madero, Tamps.', '+52 833 149 5952', ''),
      lugar('one-dent-carranza', 'One Dent (Calle Carranza)', 'Genovevo Rivas Guillén 300, 89510 Cd. Madero, Tamps.', '+52 833 215 0204', ''),
      lugar('one-dent-especialistas', 'One Dent Especialistas Odontológicos', 'B. Juárez 104, 89450 Cd. Madero, Tamps.', '+52 833 210 0246', '', { h: { ...LV([9.5, 20]), 6: [10, 17] } }),
      lugar('style-dental-madero', 'Style Dental', 'Jaumave 506, Vicente Guerrero, 89570 Cd. Madero, Tamps.', '+52 833 323 4431', 'https://style-dental.ueniweb.com/'),
      lugar('clinica-dental-ac-madero', 'Clínica Dental AC', 'América del Norte 201, Cd. Madero, Tamps.', '+52 833 210 1685', ''),
      lugar('dra-jalil-madero', 'Consultorio Dental Doctora Jalil', 'Francia 1209, Cd. Madero, Tamps.', '+52 833 221 2745', ''),
    ],
  },
  {
    textQuery: 'dentista en Poza Rica Centro, Poza Rica, Veracruz',
    places: [
      lugar('molar-dent', 'Molar-Dent', 'Leona Vicario 6, Santa Emilia, 93210 Poza Rica, Ver.', '+52 782 145 1204', '', { h: { 6: [10, 16] } }),
      lugar('dental-vanguardia-pr', 'Clínica Dental de Vanguardia', 'Calle 6 426, Cazones, Poza Rica, Ver.', '+52 782 822 3996', '', { h: { ...LV([9, 19.5]), 6: [10, 14] } }),
      lugar('clinica-dental-52', 'Clínica Dental 52', 'Av. Independencia 302, Manuel Ávila Camacho, 93220 Poza Rica, Ver.', '+52 782 147 2525', ''),
      lugar('dental-bauza', 'Clínica de Especialidades Dentales Bauza', 'Heriberto Kehoe Vicent 3, Altos, Obrera, 93260 Poza Rica, Ver.', '+52 782 824 6426', ''),
      lugar('dental-health-mexico', 'Dental Health México Clinic', 'Blvd. Adolfo Ruiz Cortines 1502, Cazones, 93230 Poza Rica, Ver.', '+52 782 161 4375', ''),
      lugar('centro-cuidado-dental-pr', 'Centro de Cuidado Dental', 'Constitución 711, Tajín, Poza Rica, Ver.', '+52 782 117 6337', ''),
    ],
  },
  {
    textQuery: 'dentista en Coatzacoalcos Centro, Coatzacoalcos, Veracruz',
    places: [
      lugar('dentika-coatza', 'Dentika Clínica Dental', 'Av. Gutiérrez Zamora 402B, Centro, Coatzacoalcos, Ver.', '+52 921 212 1084', '', { h: { ...LV([10, 20]), 6: [10, 15] } }),
      lugar('dentalcare-coatza', 'Clínica Dentalcare', 'Francisco I. Madero 2900, Puerto México, Coatzacoalcos, Ver.', '+52 921 104 3908', '', { h: { ...LV([[8, 14], [16, 20]]), 6: [8, 14] } }),
      lugar('dental-del-golfo-coatza', 'Clínica Dental del Golfo', 'Av. Benito Juárez 302, Centro, 96400 Coatzacoalcos, Ver.', '+52 921 109 9266', ''),
      lugar('consultorio-dental-coatza', 'Consultorio Dental Coatzacoalcos', '18 de Marzo 224A, Centro, Coatzacoalcos, Ver.', '+52 922 109 6940', ''),
      lugar('dental-oscis', 'Dental Oscis', 'Av. Hilario Rodríguez Malpica 209, Centro, 96400 Coatzacoalcos, Ver.', '+52 921 142 0062', ''),
    ],
  },
];
