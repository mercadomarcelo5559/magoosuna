// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-11-30: Mexicali Centro, Ensenada Centro y La Paz Centro (BCS).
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
    textQuery: 'dentista en Mexicali Centro, Mexicali, Baja California',
    places: [
      lugar('dental-mxli', 'Dental MXLI', 'Río Presidio 1301, Col. Independencia, Mexicali, B.C.', '+52 686 564 0269', 'https://dentalmxli.com/'),
      lugar('odent-mexicali', "O'DENT Clínica Dental", 'Madero 1224, Centro, 21100 Mexicali, B.C.', '+52 686 252 7921', 'https://www.odentmexicali.com/'),
      lugar('skydent', 'Skydent Clínica Dental', 'Calle B #199, entre Reforma y Madero, 21100 Mexicali, B.C.', '+52 686 605 6691', 'https://mexicalidoctors.com/skydent/'),
      lugar('orthovela', 'Clínica Dental Vela (OrthoVela)', 'Larroque 1399, Col. Nueva, Mexicali, B.C.', '+52 686 553 2523', 'https://www.orthovela.com/'),
    ],
  },
  {
    textQuery: 'dentista en Ensenada Centro, Ensenada, Baja California',
    places: [
      lugar('guzzis-dental', "Guzzi's Dental Wellness", 'Ruiz 315, local 3, Zona Centro, Ensenada, B.C.', '+52 646 188 2278', 'https://guzzis.setmore.com/'),
      lugar('odontologia-especializada-ensenada', 'Odontología Especializada · Dra. Lizette Pérez Ozuna', 'Av. Ryerson 422, Centro, Ensenada, B.C.', '+52 646 175 7643', 'https://www.endodonciaespecializadaensenada.com/', { h: { ...LV([9, 18]), 6: [9, 13] } }),
      lugar('asd-clinic', 'ASD Clinic', 'Av. Miramar 1290 esq. calle 13, Ensenada, B.C.', '+52 646 290 3419', 'https://www.asdclinicens.com/en', { h: { ...LV([10, 18]), 6: [10, 14] } }),
      lugar('dental-familiar-ensenada', 'Clínica Dental Familiar', 'Av. Moctezuma 764, Zona Centro, Ensenada, B.C.', '+52 646 176 9137', ''),
      lugar('acevedo-dental', 'Acevedo Dental', 'Av. Ruiz 767, Zona Centro, Ensenada, B.C.', '+52 646 174 0084', ''),
      lugar('gisela-ley-montano', 'Clínica Dental Gisela Ley Montaño', 'Av. Moctezuma 1000, Centro, Ensenada, B.C.', '+52 646 178 8777', ''),
      lugar('endodoncia-ensenada', 'Clínica Especializada en Endodoncia', 'Blancarte 723-1, Centro, Ensenada, B.C.', '+52 646 178 8043', ''),
    ],
  },
  {
    textQuery: 'dentista en La Paz Centro, La Paz, Baja California Sur',
    places: [
      lugar('dental-popular-centro-lapaz', 'Clínica Dental Popular Centro', 'Morelos esq. Altamirano, Esterito, La Paz, B.C.S.', '+52 612 221 4672', '', { h: { ...LV([9, 19]), 6: [9, 16] } }),
      lugar('axel-lugo', 'Clínica Dental Axel Lugo', 'Manuel Márquez de León 1220, Zona Centro, La Paz, B.C.S.', '+52 612 204 4423', 'https://www.axellugo.com/', { h: { ...LV([9, 19]), 6: [9, 13] } }),
      lugar('delta-dental-lapaz', 'Delta Dental La Paz', 'Virginia Peralta 1650, Adolfo Ruiz Cortines, La Paz, B.C.S.', '+52 612 204 4008', 'https://deltadentalmx.com/es', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('clinica-dental-de-la-paz', 'Clínica Dental de La Paz', 'Constitución, Zona Central, La Paz, B.C.S.', '+52 612 142 4548', ''),
      lugar('dental-coronado', 'Clínica Dental Coronado', 'Independencia 815, Zona Central, La Paz, B.C.S.', '+52 612 128 8081', ''),
      lugar('neodentis', 'Clínica Dental Neodentis', 'Manuel Encinas 975, La Paz, B.C.S.', '+52 612 125 5849', ''),
    ],
  },
];
