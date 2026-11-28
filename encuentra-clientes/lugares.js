// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-11-28: Xalapa Centro, Toluca Centro y Tlalnepantla Centro.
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
    textQuery: 'dentista en Xalapa Centro, Xalapa, Veracruz',
    places: [
      lugar('isdental-xalapa', 'Isdental Xalapa', '5 de Febrero 26, Zona Centro, Xalapa, Ver.', '+52 228 123 4017', '', { h: { 1: [16, 20], 2: [16, 20], 3: [16, 20], 4: [16, 20], 0: [9, 16] } }),
      lugar('dental-care-xalapa', 'Dental Care Xalapa', 'Xalapeños Ilustres 25, int. 7, Centro, Xalapa, Ver.', '+52 228 812 1333', ''),
      lugar('consultorio-odontologico-xalapa', 'Consultorio Odontológico de Xalapa', 'Benito Juárez 10, Zona Centro, Xalapa, Ver.', '+52 228 818 0717', ''),
      lugar('marco-vinicio-xalapa', 'Dr. Marco Vinicio · Urgencias Dentales', 'Río Tecolutla 22 esq. Av. Rafael Murillo Vidal, Xalapa, Ver.', '+52 228 144 1745', ''),
      lugar('sh-dental-xalapa', 'SH Dental', 'C. Olivo 201, Predio de la Virgen, Xalapa, Ver.', '+52 228 211 3678', ''),
      lugar('dental-xalapa-500', 'Dental Xalapa 500', 'Av. Atenas Veracruzana 500, Col. Revolución, Xalapa, Ver.', '+52 228 276 7499', '', { h: { ...LV([8, 19]), 6: [8, 19], 0: [8, 17] } }),
    ],
  },
  {
    textQuery: 'dentista en Toluca Centro, Toluca, Estado de México',
    places: [
      lugar('centro-clinico-sante', 'Centro Clínico Santé', 'Av. J. M. Morelos y Pavón 401, Centro, Toluca, Méx.', '+52 722 919 6278', '', { h: { ...LV([9, 20]), 6: [9, 20], 0: [9, 18] } }),
      lugar('clini-dent-toluca', 'Clini Dent Toluca', 'Alfredo del Mazo 703, Plaza Puerto Madero, Toluca, Méx.', '+52 722 272 8261', 'https://clinidenttoluca.wixsite.com/servicios', { h: { ...LV([[10, 14], [16, 20]]), 6: [[10, 14], [16, 18]], 0: [12, 16] } }),
      lugar('consultorio-lopez-mateos-toluca', 'Consultorio Dental López Mateos', 'Adolfo López Mateos 248, Toluca, Méx.', '+52 722 377 1845', 'https://consultorio-dental-1.ueniweb.com/', { h: { ...LV([8, 19]), 6: [7, 14] } }),
      lugar('family-dental-toluca', 'Family Dental Toluca', 'Juan Álvarez 303, 5 de Mayo, Toluca, Méx.', '+52 722 407 2046', '', { h: { ...LV([10, 20]), 6: [10, 15] } }),
      lugar('medica-dental-toluca', 'Médica Dental Toluca', 'Av. J. M. Morelos y Pavón 4 Ote. 207, 5 de Mayo, Toluca, Méx.', '+52 722 555 1441', '', { h: { 2: [11, 19], 3: [11, 19], 4: [11, 19], 5: [11, 19], 6: [11, 16] } }),
    ],
  },
  {
    textQuery: 'dentista en Tlalnepantla Centro, Tlalnepantla, Estado de México',
    places: [
      lugar('dental-colin', 'Clínica Dental Colín', 'Av. Mario Colín, lote 11, mz. 2, Tlalnepantla Centro, 54000 Tlalnepantla, Méx.', '+52 55 5384 2005', '', { h: { ...LV([10, 19]), 6: [10, 14] } }),
      lugar('professional-dental-care-tlal', 'Professional Dental Care', 'Convento de la Concepción 20, 54050 Tlalnepantla, Méx.', '+52 55 3666 6037', 'https://professional-dental-care.ueniweb.com/', { h: { ...LV([9, 19]), 6: [9, 15] } }),
      lugar('clident-tlalnepantla', 'Clident Tlalnepantla', 'Aculco 210, La Romana, 54030 Tlalnepantla, Méx.', '+52 55 2920 8868', '', { h: { ...LV([9, 20]), 6: [9, 13] } }),
      lugar('dentisa-tlalnepantla', 'Dentis+a Tlalnepantla', 'Av. Mario Colín 46, local 8, San Javier, 54030 Tlalnepantla, Méx.', '+52 55 6937 1448', '', { h: { ...LV([9, 19]), 6: [10, 18] } }),
      lugar('tikito-tlalnepantla', 'Clínica Dental Tikito', 'Av. Cultura Tolteca 52-A, Rosario I, 54090 Tlalnepantla, Méx.', '+52 55 2264 6677', '', { h: { ...LV([11, 19]), 6: [8, 15] } }),
      lugar('edwin-hernandez', 'Dr. Edwin Hernández Marín', 'Aire 27, Vista Hermosa, 54080 Tlalnepantla, Méx.', '+52 55 5435 7369', 'https://dentistaentlalnepantla.com/'),
      lugar('del-carmen-dentistry', 'Del Carmen Dentistry', 'Vía Gustavo Baz 4001, local 4, Centro Industrial Tlalnepantla, Méx.', '+52 55 2889 9181', 'https://delcarmendentistry.com/', { h: { ...LV([8, 20]), 6: [8, 17] } }),
    ],
  },
];
