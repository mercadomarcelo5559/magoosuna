// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-01: San José del Cabo, Durango y Zacatecas/Guadalupe.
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
    textQuery: 'dentista en San José del Cabo, Los Cabos, Baja California Sur',
    places: [
      lugar('denti-plus-cabo', 'Denti Plus', 'Paseo del Pescador 812, Chula Vista, San José del Cabo, B.C.S.', '+52 624 146 9626', 'https://www.dentiplus.com.mx/', { h: { ...LV([9, 19]), 6: [9, 14] } }),
      lugar('consultorio-dental-san-jose', 'Consultorio Dental San José', 'Francisco Fisher Maurino 1602, Vista Hermosa, San José del Cabo, B.C.S.', '+52 624 688 7475', '', { h: { ...LV([17, 19]), 6: [10, 14] } }),
      lugar('cabo-dental-clinic-garcia', 'Cabo Dental Clinic · Dr. José Antonio García', 'Calle Benito Juárez 1717, local 1, Centro, San José del Cabo, B.C.S.', '+52 624 146 9625', '', { h: { ...LV([9, 17]), 6: [9, 13] } }),
      lugar('dental-clinic-cio-cabo', 'Dental Clinic CIO', 'Paseo de los Marinos 1023, Mauricio Castro, San José del Cabo, B.C.S.', '+52 624 105 2991', '', { h: { ...LV([10, 20]), 6: [10, 20] } }),
      lugar('madrid-dental', 'Madrid Dental', 'Malvarrosa 420, Magisterial, San José del Cabo, B.C.S.', '+52 624 129 0092', ''),
      lugar('angels-touch-dental', 'Angels Touch Dental Clinic', 'San José del Cabo, B.C.S.', '+52 624 142 2459', ''),
      lugar('dental-misiones', 'Clínica Dental Misiones', 'San José del Cabo, B.C.S.', '+52 624 142 5200', ''),
      lugar('dental-kids-los-cabos', 'Dental Kids Los Cabos', 'San José del Cabo, B.C.S.', '+52 624 142 0002', ''),
    ],
  },
  {
    textQuery: 'dentista en Durango Centro, Durango, Durango',
    places: [
      lugar('ce-clinica-dental', 'Ce Clínica Dental', 'Paloma 109, Zona Centro, 34000 Durango, Dgo.', '+52 618 169 4244', ''),
      lugar('dental-center-durango', 'Dental Center Durango', 'Av. Durango 805, El Milagro, 34138 Durango, Dgo.', '+52 618 108 5945', '', { h: { ...LV([11, 20]), 6: [9, 16.5] } }),
      lugar('centro-dental-durango', 'Centro Dental Durango', 'Durango, Dgo.', '+52 618 284 2669', 'https://www.facebook.com/people/Centro-Dental-Durango/100064280131605/'),
      lugar('orthocenter-durango', 'Orthocenter', 'Victoria de Durango, Dgo.', '+52 618 818 1316', 'https://agendapro.com/mp/mx/pl/orthocenter/126537', { h: { ...LV([16, 20]), 6: [9.5, 14] } }),
      lugar('mi-dentista-durango', 'Mi Dentista', 'Francisco Villa 200, int. 8, Glorieta, Durango, Dgo.', '+52 618 688 4631', 'https://agendapro.com/mp/mx/pl/mi-dentista/126540', { h: { ...LV([10, 20]), 6: [10, 20] } }),
      lugar('dra-esperanza-ruano', 'Dra. Esperanza Ruano Corral · Endodoncia', 'Durango, Dgo.', '+52 618 811 3317', 'https://www.endodoncistadraruano.com/'),
    ],
  },
  {
    textQuery: 'dentista en Zacatecas Centro, Zacatecas, Zacatecas',
    places: [
      lugar('dental-del-oro', 'Dental del Oro', 'Tránsito Norte 202B, Centro, 98500 Zacatecas, Zac.', '', 'https://www.dentaldeloro.com/copia-de-educacion-dental-1', { h: { ...LV([9, 19]), 6: [9, 19] } }),
      lugar('dentikc', 'DentiKC', 'Rocallosas 101, Lomas del Campestre, Zacatecas, Zac.', '+52 492 584 5895', '', { h: { ...LV([9, 20]), 6: [9, 15] } }),
      lugar('hue-dental-group', 'Hue Dental Group', 'Av. H. Colegio Militar Ote. 102-A, Centro, 98600 Guadalupe, Zac.', '+52 492 166 1787', '', { h: { ...LV([10, 20]), 6: [10, 14] } }),
      lugar('dentale-gpe-zac', 'Dentale', 'Av. José María Rodríguez 110, Centro, 98600 Guadalupe, Zac.', '+52 492 174 1502', '', { h: { ...LV([10, 19]), 6: [10, 14] } }),
      lugar('dental-g-zac', 'Dental G', 'Av. 5 de Mayo #39, int. 7, Lomas del Consuelo, Guadalupe, Zac.', '+52 492 172 9312', '', { h: { ...LV([[9.5, 14], [16, 20]]), 6: [10, 15] } }),
      lugar('acosta-dental', 'Acosta Clínica Dental', 'Real de Minas 118, Progreso, Guadalupe, Zac.', '+52 492 922 4955', '', { h: { ...LV([9, 18]), 6: [9, 14] } }),
    ],
  },
];
