// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-15: Fresnillo, Ciudad Valles y Cuautla.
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
    textQuery: 'dentista en Fresnillo Centro, Fresnillo, Zacatecas',
    places: [
      lugar('biodent-fresnillo', 'Biodent Fresnillo', 'Calle Carrillo Puerto 9 Int. 7, Centro, 99000 Fresnillo, Zac.', '+52 493 932 8095', ''),
      lugar('dental-arcada', 'Dental Arcada · Dentista Familiar', 'Calle Encino 7-2, Centro, Fresnillo, Zac.', '+52 493 933 5547', ''),
      lugar('dental-sanjer', 'DentalSanjer', 'Laberinto 14, Centro, Fresnillo, Zac.', '+52 493 932 2187', ''),
    ],
  },
  {
    textQuery: 'dentista en Ciudad Valles Centro, Ciudad Valles, San Luis Potosí',
    places: [
      lugar('biolaser-dra-eloyna', 'Especialidades Dentales Biolaser Dra. Eloyna', 'Galeana 46, Local 2, Centro, 79000 Ciudad Valles, S.L.P.', '+52 481 382 1158', ''),
      lugar('odontomares', 'Odontomares', 'Benito Juárez 1320, Col. Nelly, 79050 Ciudad Valles, S.L.P.', '+52 481 102 2988', ''),
      lugar('dr-juan-carlos-cabrera', 'Dr. Juan Carlos Cabrera Ávila', 'Manuel J. Othón 233, Col. Obrera, Ciudad Valles, S.L.P.', '+52 481 382 5309', 'https://www.doctoralia.com.mx/juan-carlos-cabrera-avila/dentista-odontologo/ciudad-valles'),
    ],
  },
  {
    textQuery: 'dentista en Cuautla Centro, Cuautla, Morelos',
    places: [
      lugar('cuautla-dental', 'Cuautla Dental', 'Niño Artillero 37, Centro, Cuautla, Mor.', '+52 735 326 0700', '', { h: LS([10, 18]) }),
      lugar('clinica-dental-franco', 'Consultorio Médico y Clínica Dental Franco', 'C. Ayuntamiento de 1829 131, Centro, Cuautla, Mor.', '+52 735 350 5747', '', { h: LS([10, 20]) }),
      lugar('dental-center-mv', 'Dental Center M&V', '2 de Mayo 102, Centro, Cuautla, Mor.', '+52 735 112 5210', '', { h: { ...LV([16, 19]), 6: [10.5, 16] } }),
      lugar('consultorio-dental-cuautla', 'Consultorio Dental Cuautla', 'Humana Costeña esq. Coronel Tapia 40, Centro, Cuautla, Mor.', '+52 735 352 8188', '', { h: LS([[10, 14], [16, 20]]) }),
      lugar('kor-dent', 'Clínica Dental Kor Dent', 'Av. Insurgentes, Col. Emiliano Zapata, Cuautla, Mor.', '+52 735 108 6945', '', { h: { ...LV([9.5, 19]), 6: [10, 16] } }),
    ],
  },
];
