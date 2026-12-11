// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-11: Tulancingo, Zamora y Acapulco (Costera).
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
    textQuery: 'dentista en Tulancingo Centro, Tulancingo, Hidalgo',
    places: [
      lugar('anteea-dental', 'Anteea Clínica Dental', 'Calle Luis M. Ponce 501, Centro, 43600 Tulancingo, Hgo.', '+52 775 235 5470', '', { h: { ...LV([10, 19.5]), 6: [10.5, 15.5] } }),
      lugar('dental-orthodontics-tulancingo', 'Clínica Dental Orthodontics', 'José María Morelos Ote. 100, Centro, 43600 Tulancingo, Hgo.', '+52 775 758 3469', '', { h: LS([9, 20]) }),
      lugar('vit-dent-tulancingo', 'Vit Dent Tulancingo', 'Calz. 5 de Mayo Sur 116-A, Centro, 43600 Tulancingo, Hgo.', '+52 775 130 6368', ''),
      lugar('dental-del-angel-tulancingo', 'Consultorio Dental Del Ángel', 'Calle Luis M. Ponce 411, Fracc. del Villar, Tulancingo, Hgo.', '+52 775 107 7724', '', { h: LS([9, 20]) }),
      lugar('clinica-medico-dental-tulancingo', 'Clínica Médico Dental', 'Doria Oriente 300, Centro, Tulancingo, Hgo.', '+52 775 753 9171', ''),
      lugar('dental-coral', 'Consultorio Dental Coral', 'Calle Libertad 403, Centro, Tulancingo, Hgo.', '+52 775 755 1445', ''),
      lugar('odontoclinik', 'Odontoclinik', 'Del 57 #132, San Luis, Tulancingo, Hgo.', '+52 775 120 3123', ''),
    ],
  },
  {
    textQuery: 'dentista en Zamora Centro, Zamora, Michoacán',
    places: [
      lugar('dra-ivonne-malagon', 'Clínica Dental Dra. Ivonne A. Malagón', 'Francisco I. Madero Norte 198, Centro, 59600 Zamora, Mich.', '+52 351 548 1550', '', { h: { ...LV([9.5, 20.5]), 6: [14, 20] } }),
      lugar('dental-plus-zamora', 'Dental Plus Clínica de Especialidades Odontológicas', 'Prol. Bruselas 136, La Luneta Oriente, Zamora, Mich.', '+52 351 515 1544', '', { h: { ...LV([10, 20]), 6: [10, 14] } }),
      lugar('clinica-dental-mexico-zamora', 'Clínica Dental México', 'Aquiles Serdán Sur 154, Centro, 59600 Zamora, Mich.', '+52 351 515 1577', ''),
      lugar('prodent-zamora', 'Clínica Dental ProDent Zamora', 'Colón 335, int. 5, Jardines de Catedral, Zamora, Mich.', '+52 351 515 5341', '', { h: LV([9, 20]) }),
      lugar('ceo-clinic-zamora', 'CEO Clinic', 'P.º de las Galeanas 200, Valle Esmeralda, Zamora, Mich.', '+52 351 515 5553', '', { h: { ...LV([16, 20]), 6: [9, 14] } }),
      lugar('vgdent', 'Vgdent Clínica de Especialidades Odontológicas', 'Aquiles Serdán Sur 106b, Zamora, Mich.', '+52 351 515 7222', ''),
      lugar('dental-medic-zamora', 'Consultorio Dental Medic', 'Vicente Guerrero Pte. 140, Zamora, Mich.', '+52 351 132 5371', ''),
    ],
  },
  {
    textQuery: 'dentista en Acapulco Costera, Acapulco, Guerrero',
    places: [
      lugar('dental-diproy', 'Dental Diproy', 'Av. Costera Miguel Alemán 218, 1er piso, Magallanes, 39670 Acapulco, Gro.', '+52 744 188 4320', 'https://www.dentaldiproy.com/es/contacto', { h: LS([9, 19]) }),
      lugar('dentista-acapulco-213', 'Dentista Acapulco', 'Av. Costera Miguel Alemán 218, 2o piso, cons. 213, Magallanes, 39670 Acapulco, Gro.', '+52 744 319 2305', ''),
      lugar('ortodoncia-dentista-acapulco', 'Ortodoncia Dentista', 'Costera Miguel Alemán s/n, Centro, 39390 Acapulco, Gro.', '+52 744 440 0657', ''),
      lugar('jenifer-diego-dental', 'Clínica Dental y Facial Jenifer Diego', 'La Torre de Acapulco, Av. Costera Miguel Alemán s/n, piso 1, La Condesa, 39690 Acapulco, Gro.', '+52 744 295 2692', ''),
    ],
  },
];
