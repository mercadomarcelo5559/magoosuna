// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-26: Ciudad Mante, Atlixco y Texcoco.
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
    textQuery: 'dentista en Ciudad Mante Centro, Ciudad Mante, Tamaulipas',
    places: [
      lugar('web-dental-health-mante', 'Dental Health Mante', 'V. Guerrero 422, Zona Centro, 89800 Ciudad Mante, Tamps.', '+52 831 232 0761', ''),
      lugar('web-sersa-clinica', 'Sersa Clínica', 'C. Magiscatzin 306, Zona Centro, 89800 Ciudad Mante, Tamps.', '+52 831 232 5977', '', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('web-consultorio-morelos-mante', 'Consultorio Dental Morelos 403', 'José María Morelos y Pavón 403, Centro, Ciudad Mante, Tamps.', '+52 831 234 4926', ''),
    ],
  },
  {
    textQuery: 'dentista en Atlixco Centro, Atlixco, Puebla',
    places: [
      lugar('web-yasmin-ramirez', 'Clínica Dental Dra. Yasmín Ramírez Renero', 'C. 10 Oriente 24, Centro, 74200 Atlixco, Pue.', '+52 244 445 9677', ''),
      lugar('web-prodental-atlixco', 'Clínica Prodental Atlixco', 'Av. Independencia 105, Centro, 74200 Atlixco, Pue.', '+52 222 509 7526', ''),
      lugar('web-compydent-atlixco', 'CompyDent Atlixco', 'Av. Independencia 1903, Col. Francisco I. Madero, Atlixco, Pue.', '+52 244 148 7536', 'https://www.facebook.com/compydentatlixco/', { h: LV([9, 19]) }),
      lugar('web-anvadent', 'ANVAdent', 'Av. Miguel Negrete 2335, Atlixco, Pue.', '+52 222 715 6048', ''),
    ],
  },
  {
    textQuery: 'dentista en Texcoco Centro, Texcoco, Estado de México',
    places: [
      lugar('web-dr-garcia-texcoco', 'Dentista Dr. García Texcoco', 'Plaza de la Constitución, Nicolás Bravo, Local 108 C, Centro, Texcoco, Méx.', '+52 595 955 2260', '', { h: { ...LV([7.5, 18]), 6: [7.5, 16] } }),
      lugar('web-dental-roldan', 'Dental Roldán', 'C. 16 de Septiembre 102, Centro, Texcoco, Méx.', '+52 55 3849 9593', '', { h: { ...LV([15, 18]), 6: [10, 14] } }),
      lugar('web-dentax', 'Consultorio Dentax', 'Fray de Gante 51 D, Centro, Texcoco, Méx.', '+52 55 7733 0607', ''),
      lugar('web-dental-duran', 'Dental Durán', 'Av. Juárez Sur 213-4, Centro, Texcoco, Méx.', '+52 595 954 0590', 'https://dentalduran.com/', { h: { ...LV([[10, 14], [16, 20]]), 6: [10, 14] } }),
      lugar('web-grandes-sonrisas', 'Dental Grandes Sonrisas', 'Av. Juárez Sur 315, Centro, Texcoco, Méx.', '+52 595 955 4619', 'https://www.dentalgrandessonrisas.com/', { h: { ...LV([9, 19]), 6: [8, 14] } }),
      lugar('web-my-dentist-tex', 'My Dentist-Tex', 'C. Miguel Negrete Lote 15B Int. 37, Col. El Xolache, Texcoco, Méx.', '+52 55 6694 5726', 'https://www.mydentist-tex.com/', { h: LS([10, 16]) }),
    ],
  },
];
