// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-16: Delicias, Guasave y San Luis Río Colorado.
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
    textQuery: 'dentista en Delicias Centro, Delicias, Chihuahua',
    places: [
      lugar('el-dentista-delicias', 'El Dentista Delicias', 'Av. 4a Norte 607, Centro, 33000 Delicias, Chih.', '+52 639 112 0314', 'https://eldentistadelicias.com.mx/'),
      lugar('dental-studio-especialistas', 'Dental Studio Especialistas', 'Av. 3a Ote. 402 Int. C, Centro, 33000 Delicias, Chih.', '+52 639 132 1331', ''),
      lugar('nexus-dental-group', 'NEXUS Dental Group', 'Calle Río Florido Oriente 300, Centro, Delicias, Chih.', '+52 639 474 6920', 'https://www.nexusdentalgroup.com.mx/'),
      lugar('salud-bucal-delicias', 'Clínica de Salud Bucal', 'Av. 1 Sur 106, Centro, Delicias, Chih.', '+52 639 474 2934', ''),
    ],
  },
  {
    textQuery: 'dentista en Guasave Centro, Guasave, Sinaloa',
    places: [
      lugar('consultorio-guerrero-696', 'Consultorio Dental (Vicente Guerrero 696)', 'Vicente Guerrero 696, Centro, 81000 Guasave, Sin.', '+52 687 872 4046', ''),
      lugar('dra-ana-flores-guasave', 'Dra. Ana Flores', 'Gral. Leyva Solano entre 16 de Sep. y Av. Antonio Norzagaray, Centro, 81000 Guasave, Sin.', '+52 687 174 0905', ''),
      lugar('dental-health-guasave', 'Dental Health', 'Teófilo Noris 201, Centro, 81000 Guasave, Sin.', '+52 687 142 2640', ''),
      lugar('centro-salud-dental-guasave', 'Centro de Salud Dental Sucursal Guasave', 'Blvd. Romualdo Ruiz Payán, Col. San Fernando, 81045 Guasave, Sin.', '+52 687 688 0262', ''),
    ],
  },
  {
    textQuery: 'dentista en San Luis Río Colorado Centro, San Luis Río Colorado, Sonora',
    places: [
      lugar('almada-grupo-dental', 'Almada Grupo Dental', 'Calle Cuarta 263, Col. Comercial, San Luis Río Colorado, Son.', '+52 653 534 1049', 'https://almadagrupodental.miadn.mx/', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('ozaine-dental-care', 'Ozaine Dental Care', 'Av. Álvaro Obregón 216, Col. Comercial, San Luis Río Colorado, Son.', '+52 653 515 1902', 'https://ozainedentalcare.com/', { h: LV([9, 19]) }),
      lugar('clindent', 'Clindent', 'Av. Revolución y Calle 17, San Luis Río Colorado, Son.', '+52 653 536 1567', 'https://clindent.mx/en/'),
      lugar('rio-colorado-dental', 'Rio Colorado Dental', 'Av. 16 de Septiembre y Calle 7 #99, San Luis Río Colorado, Son.', '+52 653 690 6163', 'https://riodental.com.mx/', { rating: 4.8, total: 30 }),
      lugar('dente-ortodoncia', 'DENTE Ortodoncia y Estética Dental', 'Hidalgo y Calle 26 #2600, Col. Burócrata, San Luis Río Colorado, Son.', '+52 653 596 1773', '', { h: LS([9, 19]) }),
    ],
  },
];
