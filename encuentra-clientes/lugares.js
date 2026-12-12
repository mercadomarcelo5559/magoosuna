// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-12: Chilpancingo, Tapachula y San Cristóbal de las Casas.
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
    textQuery: 'dentista en Chilpancingo Centro, Chilpancingo, Guerrero',
    places: [
      lugar('dental-5-de-mayo-chilpancingo', 'Consultorio Dental 5 de Mayo', 'Calle 5 de Mayo 25-A, Centro, 39000 Chilpancingo de los Bravo, Gro.', '+52 747 472 1073', ''),
      lugar('odontologia-estetica-chilpancingo', 'Consultorio Dental Odontología Estética', 'Emiliano Zapata 19-A, Centro, 39000 Chilpancingo de los Bravo, Gro.', '+52 747 491 4616', ''),
    ],
  },
  {
    textQuery: 'dentista en Tapachula Centro, Tapachula, Chiapas',
    places: [
      lugar('dental-mas-tapachula', 'Dental Más Clínica Dental', 'Central Norte y Primera Calle Pte. esquina, Centro, 30830 Tapachula, Chis.', '+52 962 118 2549', '', { h: { ...LV([16, 19]), 6: [10, 15] } }),
      lugar('mg-salud-bucal', 'M.G. Salud Bucal', '4a Norte 88C planta alta, entre 13 y 15 Pte., Los Naranjos, Centro, 30700 Tapachula, Chis.', '+52 961 180 8803', '', { h: { 1: [10, 19], 2: [10, 19], 3: [10, 19], 4: [10, 19], 5: [8.5, 17.5], 6: [8.5, 17.5] } }),
      lugar('dental-serrano', 'Dental Serrano Tapachula', '2a Av. Norte 68, esq. 11 Poniente, Centro, Tapachula, Chis.', '+52 962 202 6656', 'https://dentalserrano.com/contacto/'),
      lugar('odontologica-norte', 'Clínica Odontológica Norte', '31 Poniente entre 6a y 8a Norte, Col. 5 de Febrero, Tapachula, Chis.', '+52 962 127 8373', 'https://clinicaodontologicanorte.com/', { h: LS([8, 20]) }),
      lugar('central-del-sureste', 'Clínica Central del Sureste', 'Central Norte 98, Centro, Tapachula, Chis.', '+52 962 626 1337', ''),
      lugar('dental-najera', 'Clínica Dental Nájera', 'Octava Calle Poniente 17, Centro, Tapachula, Chis.', '+52 962 626 2508', ''),
      lugar('dental-suarez-tapachula', 'Clínica Dental Suárez', 'Tapachula, Chis.', '+52 962 152 0794', '', { h: LV([16, 18]) }),
      lugar('dr-alfonso-montes', 'Consultorio Dental Dr. Alfonso Montes', 'Calle Quinta Oriente 47B, Tapachula, Chis.', '+52 962 620 0051', ''),
      lugar('angeles-odontologia', 'Clínica Ángeles Odontología Integral', 'Prolongación Las Palmas 13, Los Laureles, Tapachula, Chis.', '+52 962 625 1531', 'https://www.clinicaangelesodontologiaintegral.com/', { h: { ...LV([9, 20]), 6: [9, 14] } }),
    ],
  },
  {
    textQuery: 'dentista en San Cristóbal de las Casas Centro, San Cristóbal de las Casas, Chiapas',
    places: [
      lugar('clinica-sonrisas-sancris', 'Clínica Sonrisas', 'Wenceslao Domínguez 10, Santa Cecilia, San Cristóbal de las Casas, Chis.', '+52 967 141 4433', '', { h: { ...LV([8, 20]), 6: [8, 14] } }),
      lugar('dental-del-norte-sancris', 'Clínica Dental Del Norte', 'Perif. Nte. 33, El Paraíso, San Cristóbal de las Casas, Chis.', '+52 967 135 2024', '', { h: { ...LV([9, 19]), 6: [9, 14] } }),
      lugar('bucalis-sancris', 'Bucalis San Cristóbal', 'Av. Bernal Díaz del Castillo 6A, Barrio de Guadalupe, San Cristóbal de las Casas, Chis.', '+52 967 121 2705', '', { h: { ...LV([9.5, 20]), 6: [9.5, 15] } }),
      lugar('protesic-dent', 'Protesic Dent', '5 de Mayo 66, Barrio de Mexicanos, San Cristóbal de las Casas, Chis.', '+52 967 165 2300', ''),
      lugar('dental-san-cristobal', 'Dental San Cristóbal', 'Miguel Hidalgo 12B, Zona Centro, San Cristóbal de las Casas, Chis.', '+52 967 678 0712', ''),
    ],
  },
];
