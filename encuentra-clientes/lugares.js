// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-31: Cárdenas, Comalcalco y Tizimín.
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
    textQuery: 'dentista en Cárdenas Centro, Cárdenas, Tabasco',
    places: [
      lugar('web-bucodem', 'Bucodem Clínica Dental', 'Ignacio Allende 122, Centro, 86500 Cárdenas, Tab.', '+52 937 169 4208', '', { h: LS([9, 20]) }),
      lugar('web-dental-clean', 'Dental Clean', 'Ramón Sosa Torres 142-137, Centro, 86500 Cárdenas, Tab.', '+52 937 108 5662', '', { h: { ...LV([9, 18]), 6: [9, 14] } }),
      lugar('web-dra-karina', 'Especialista Dental Dra. Karina', 'Hermenegildo Galeana 306, Centro, Cárdenas, Tab.', '+52 937 283 3502', '', { h: { ...LV([8, 20]), 6: [8, 15] } }),
      lugar('web-arjident', 'Arjident', 'Ignacio Allende 122, Centro, Cárdenas, Tab.', '+52 937 374 0929', 'https://arjident.netlify.app/', { h: { ...LS([9, 20]), 0: [9, 14] } }),
      lugar('web-tabasco-dmd', 'Tabasco DMD', 'José María Morelos y Pavón 106, Centro, Cárdenas, Tab.', '+52 937 132 4805', ''),
      lugar('web-ramon-de-dios', 'Consultorio Dental Dr. Carlos Alberto Ramón De Dios', 'C. Miguel Orrico de los Llanos 220-A, Centro, Cárdenas, Tab.', '+52 937 131 3202', ''),
      lugar('web-dr-valencia', 'Consultorio Dental Dr. Valencia', 'Ramón López Velarde, Centro, Cárdenas, Tab.', '+52 937 322 7128', ''),
      lugar('web-technoden-7', 'Clínica Dental By Technoden 7', 'Plaza Comercial Lulu, C. Reyes Hernández Int. 19, Centro, Cárdenas, Tab.', '+52 937 103 0201', ''),
      lugar('web-moreno-enriquez', 'Odontopediatra Xavier Moreno Enríquez', 'Centro, Cárdenas, Tab.', '+52 937 283 7686', '', { h: LV([9, 18]) }),
      lugar('web-piccolinos', 'Piccolinos', 'Abasolo 117 altos, Centro, Cárdenas, Tab.', '+52 937 133 8853', '', { h: LV([9, 13]) }),
    ],
  },
  {
    textQuery: 'dentista en Comalcalco Centro, Comalcalco, Tabasco',
    places: [
      lugar('web-consultorio-juarez-305a', 'Consultorio Dental Benito Juárez 305A', 'Benito Juárez 305A, Centro, 86300 Comalcalco, Tab.', '+52 933 334 1787', '', { h: { ...LV([[8, 13], [16, 20]]), 6: [8, 13] } }),
      lugar('web-graciela-pozo', 'Orto Dental Graciela Pozo Mtz.', 'Benito Juárez García 514, Comalcalco, Tab.', '+52 933 102 5152', '', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('web-amalia-camero', 'Consultorio Dental Dra. Amalia J. Camero S.', 'C. David Bosada 323, Centro, Comalcalco, Tab.', '+52 933 334 9620', ''),
      lugar('web-orestes-priego', 'Consultorio Dental Dr. Orestes Priego Feria', 'Sánchez Mármol esq. Malinche, Comalcalco, Tab.', '+52 933 337 0848', ''),
      lugar('web-mundodent', 'Mundodent', 'Benito Juárez García 923, Vicente Guerrero, Comalcalco, Tab.', '+52 933 207 1143', 'https://mundodent.com.mx/', { h: { ...LV([[9, 13], [16, 19]]), 6: [9, 14] } }),
    ],
  },
  {
    textQuery: 'dentista en Tizimín Centro, Tizimín, Yucatán',
    places: [
      lugar('web-ceo-tizimin', 'Centro de Especialidades Odontológicas de Tizimín', 'C. 50 394, Centro, 97700 Tizimín, Yuc.', '+52 986 863 4259', ''),
      lugar('web-gonzalez-arguelles', 'Centro Dental González Argüelles', 'C. 52 415C, Centro, 97700 Tizimín, Yuc.', '+52 986 863 3963', ''),
      lugar('web-dental-twins', 'Dental Twins', 'C. 60 392, Benito Juárez, Tizimín, Yuc.', '+52 986 112 5865', '', { h: LS([8, 14]) }),
      lugar('web-ruz-sanguino', 'Consultorio Dental Dra. Judith Ruz Sanguino', 'C. 49 402 B, Centro, 97700 Tizimín, Yuc.', '+52 986 863 6854', ''),
    ],
  },
];
