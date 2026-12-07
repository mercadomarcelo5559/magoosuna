// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-07: Ciudad Obregón, Nogales y Navojoa.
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
    textQuery: 'dentista en Ciudad Obregón Centro, Cajeme, Sonora',
    places: [
      lugar('linea-dental-obregon', 'Línea Dental', 'Calle Chihuahua 220, entre Guerrero y No Reelección, Centro, Cd. Obregón, Son.', '+52 644 172 3821', 'https://lineadental.mx/', { h: { ...LV([9, 19]), 6: [9, 16] } }),
      lugar('neodent-obregon', 'Neodent Clínica Dental', 'Coahuila 869, Centro, Cd. Obregón, Son.', '+52 644 180 8082', 'https://www.neodentclinicadental.com.mx/contacto', { h: { ...LV([9, 19]), 6: [10, 15] } }),
      lugar('dentalex-obregon', 'Dentalex', 'Guillermo Prieto 420, Centro, Cd. Obregón, Son.', '+52 644 412 3459', 'https://dentalex.ueniweb.com/', { h: { ...LV([9, 20]), 6: [9, 13] } }),
      lugar('cd-miguel-canizares', 'Consultorio Dental C.D. Miguel Cañizares Rivera', 'Coahuila 1694, Cd. Obregón, Son.', '+52 644 132 4502', '', { h: { ...LV([9, 19 + 25 / 60]), 6: [9, 17], 0: [9, 17] } }),
      lugar('dentalie-obregon', 'Dentalie', 'Calle California 1915, Hermanos Talamantes, Cd. Obregón, Son.', '+52 644 162 2320', 'https://dentalie.ueniweb.com/', { h: { 2: [16, 20], 3: [16, 20], 4: [16, 20], 5: [16, 20] } }),
      lugar('dental-burgos-obregon', 'Clínica Dental Burgos', 'Cd. Obregón, Son.', '+52 644 116 2601', ''),
      lugar('dental-california-obregon', 'Clínica Dental California', 'Cd. Obregón, Son.', '+52 644 416 7628', ''),
    ],
  },
  {
    textQuery: 'dentista en Nogales Centro, Nogales, Sonora',
    places: [
      lugar('dental-arts-nogales', 'Dental Arts', 'Av. John F. Kennedy 91, Nogales Mall Kennedy, Nogales, Son.', '+52 631 314 9157', 'https://www.dentalarts.mx/', { h: { ...LV([[9, 13], [15, 19]]), 6: [9, 14] } }),
      lugar('golden-dental-nogales', 'Golden Dental Nogales', 'Av. Álvaro Obregón 98, Nogales, Son.', '+52 631 148 1480', '', { h: { ...LV([9, 17]), 6: [9, 13] } }),
      lugar('white-avenue-dental', 'White Avenue Dental Clinic', 'Nogales, Son.', '+52 631 249 8243', 'https://whiteavenuedentalclinic.com/', { h: LS([9, 19]) }),
      lugar('dental-point-nogales', 'Dental Point Nogales', 'Ignacio Ramírez, Bolívar, Nogales, Son.', '+52 631 132 3964', '', { h: { ...LV([9, 18]), 6: [9, 17] } }),
      lugar('sonora-dental-nogales', 'Sonora Dental', 'Av. Álvaro Obregón 29, Centro, Nogales, Son.', '+1 520 841 3951', '', { h: { ...LV([15, 18]), 6: [9, 15] } }),
      lugar('dr-manuel-garcia-dominguez', 'Dr. Manuel Martín García Domínguez', 'C. Elías 1780, local 2, Moderna, Nogales, Son.', '+52 631 313 5511', ''),
      lugar('dental-ordonez', 'Dental Ordóñez', 'Av. Álvaro Obregón 735, Nogales, Son.', '+52 631 312 5526', ''),
    ],
  },
  {
    textQuery: 'dentista en Navojoa Centro, Navojoa, Sonora',
    places: [
      lugar('dental-kameta', 'Clínica Dental Kameta', 'Av. Nicolás Bravo 205, Centro, 85800 Navojoa, Son.', '+52 642 107 7507', '', { h: { ...LV([15, 19]), 6: [9, 13.5] } }),
      lugar('dra-rosalva-pineda', 'Clínica Dental Dra. Rosalva Pineda', 'Jesús Salido y Tamaulipas 2111, Juárez, 85870 Navojoa, Son.', '+52 642 422 1161', 'https://drarosalvapineda.com/', { h: { ...LV([[9, 13], [15, 18]]), 6: [9, 13] } }),
      lugar('artistics-dental', 'Artistics Clínica Dental', 'Blvd. Sonora 612, 85890 Navojoa, Son.', '+52 642 117 1768', '', { h: { ...LV([16, 20]), 6: [9, 14] } }),
      lugar('dental-2m', 'Clínica Dental 2M', '#220, Reforma, 85830 Navojoa, Son.', '+52 642 114 5895', '', { h: { 1: [15, 19], 2: [9, 13], 3: [15, 19], 4: [15, 19], 5: [15, 19], 6: [9, 13] } }),
      lugar('dental-sonorense', 'Clínica Dental Sonorense', 'Gral. Otero Norte 407, int. B, 85800 Navojoa, Son.', '+52 642 422 2141', '', { h: { ...LV([9, 18]), 6: [9, 14] } }),
      lugar('omar-schraidt', 'Cirujano Dental Omar Schraidt', 'Blvd. No Reelección 616, Centro, 85800 Navojoa, Son.', '+52 642 421 5600', ''),
      lugar('dr-everardo-guajardo', 'Consultorio Dental Dr. Everardo Guajardo L.', 'Calle Club de Leones, Tierra Blanca, 85820 Navojoa, Son.', '+52 642 421 0875', '', { h: LV([15.5, 19]) }),
    ],
  },
];
