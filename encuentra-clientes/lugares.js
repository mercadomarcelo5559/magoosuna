// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-05: Mérida Centro, Querétaro Centro Histórico y San Miguel de Allende.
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
    textQuery: 'dentista en Mérida Centro, Mérida, Yucatán',
    places: [
      lugar('dentirez', 'Dentiréz Consultorio Dental', 'C. 71 450 x 48, Centro, 97000 Mérida, Yuc.', '+52 999 246 0854', '', { h: { ...LV([9, 19.5]), 6: [8, 17] } }),
      lugar('dental-similares-58', 'Consultorio Dental Similares', 'C. 58 511, Centro, 97000 Mérida, Yuc.', '+52 999 546 7343', '', { h: { ...LV([9.5, 19]), 0: [10, 14] } }),
      lugar('consultorio-dental-calle-76', 'Consultorio Dental (Calle 76)', 'Calle 76 455, Centro, 97000 Mérida, Yuc.', '+52 999 928 9368', ''),
      lugar('smile-center-merida', 'Smile Center Mérida', 'Calle 7 #215a int. 206 x 32 y 34, García Ginerés, 97070 Mérida, Yuc.', '+52 999 943 9183', 'https://smilecentermerida.com/', { h: { ...LV([[9, 13.5], [16.5, 20]]), 6: [9, 14] } }),
      lugar('dentaly-merida', 'Dentaly Clínica Dental', 'Calle 50 #657H x 95 y 97, Dolores Otero, 97270 Mérida, Yuc.', '+52 999 960 6652', 'https://dentaly.website/dentistaenmerida/'),
      lugar('dtdental-merida', 'DTDental', 'Calle 19 #201 x 34 y 34-A, Chenkú, Mérida, Yuc.', '+52 999 112 8075', 'https://dtdental.com.mx/citas-merida/', { h: LV([10, 20]) }),
    ],
  },
  {
    textQuery: 'dentista en Querétaro Centro Histórico, Querétaro, Querétaro',
    places: [
      lugar('dental-hub-qro', 'Dental Hub', 'Privada Ignacio Zaragoza 16, Hospital H+, Torre 3, piso 8, cons. 813, Centro, Querétaro, Qro.', '+52 442 788 9882', 'https://dentalhub.mx/', { h: { ...LV([9, 20]), 6: [10, 16] } }),
      lugar('dentartica', 'Dentártica', 'Ignacio Pérez 73, Centro Histórico, Querétaro, Qro.', '+52 442 363 7926', ''),
    ],
  },
  {
    textQuery: 'dentista en San Miguel de Allende Centro, San Miguel de Allende, Guanajuato',
    places: [
      lugar('clinica-dental-sma', 'Clínica Dental SMA', 'Salida a Celaya 22, Allende, 37760 San Miguel de Allende, Gto.', '+52 415 152 2065', ''),
      lugar('rp-dental-office', 'R&P Dental Office', 'José Manuel Zavala 44, San Miguel de Allende, Gto.', '+52 415 126 4846', ''),
      lugar('aurodent', 'Aurodent', 'Calle Codo 9, int. A, 2o piso, Zona Centro, San Miguel de Allende, Gto.', '+52 415 108 5007', 'https://www.aurodent.mx/', { h: { 3: [10, 17], 4: [10, 17], 5: [10, 17], 6: [11, 14] } }),
      lugar('micro-dental-sma', 'Micro Dental de San Miguel', 'San Francisco 35, Zona Centro, San Miguel de Allende, Gto.', '+52 415 152 4966', 'http://micro-dental.com.mx/'),
    ],
  },
];
