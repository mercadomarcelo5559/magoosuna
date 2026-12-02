// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-02: Tepic, Colima e Irapuato.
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
    textQuery: 'dentista en Tepic Centro, Tepic, Nayarit',
    places: [
      lugar('dental-catedral-tepic', 'Clínica Dental Catedral', 'Morelos Ote. 72, Centro, Tepic, Nay.', '+52 311 212 5490', 'https://www.clinicadentalcatedral.com/', { h: { ...LV([8, 19.5]), 6: [8, 19.5] } }),
      lugar('fabela-grupo-medico', 'Fabela Grupo Médico · Dentistas', 'Calle Lerdo 162, Centro, Tepic, Nay.', '+52 311 212 2493', 'https://www.fabelagrupomedico.com/dentistas', { h: { ...LV([7, 19]), 6: [7, 19], 0: [8, 14] } }),
      lugar('dental-niich', 'Dental-Niich', 'Av. Benito Juárez 164, Centro, Tepic, Nay.', '+52 311 210 1906', ''),
      lugar('boquitas-sanas-tepic', 'Consultorio Dental "Boquitas Sanas"', 'Calle San Luis Norte 20, Centro, Tepic, Nay.', '+52 311 131 6762', ''),
      lugar('oraldent-tepic', 'Oraldent Tepic', 'Av. Universidad 134, int. 3, Ciudad del Valle, Tepic, Nay.', '+52 311 160 7388', 'https://oraldent.com.mx/contacto-1'),
      lugar('hs-dental-center', 'Health & Smile Dental Center', 'Plaza Manglar, Los Fresnos Oriente, Tepic, Nay.', '+52 311 269 7923', 'https://hsdentalcenter.com/', { h: LV([[9, 14], [16, 20]]) }),
      lugar('odontologia-integral-tepic', 'Odontología Integral Tepic', 'P.º de Hamburgo 42a, Ciudad del Valle, Tepic, Nay.', '+52 311 126 0093', '', { h: { ...LV([9, 20]), 6: [8, 15] } }),
    ],
  },
  {
    textQuery: 'dentista en Colima Centro, Colima, Colima',
    places: [
      lugar('herrera-odontologia', 'Herrera Odontología', 'Vicente Guerrero 165, cons. 2, Centro, Colima, Col.', '+52 312 313 5999', ''),
      lugar('dr-gabriel-tintos', 'Dr. Gabriel Tintos González', 'Vicente Guerrero 187 int. A, Centro, Colima, Col.', '+52 312 312 7636', '', { h: { ...LV([16, 20]), 6: [10, 14] } }),
      lugar('umc-consultorio-dental', 'UMC Consultorio Dental', 'Ignacio Zaragoza 347-C, Centro, Colima, Col.', '+52 312 137 6371', ''),
      lugar('natural-dental-colima', 'Natural Dental', 'Av. Veinte de Noviembre 81-1, cons. 2, Centro, Colima, Col.', '+52 312 160 1765', ''),
      lugar('dental-corona-colima', 'Consultorio Dental Corona', 'Av. San Fernando 548, Centro, Colima, Col.', '+52 312 120 9367', ''),
      lugar('jolly-dent', 'Jolly Dent', 'Alfonso Reyes 52, San Carlos, Colima, Col.', '+52 312 360 2950', ''),
      lugar('colima-dental-center', 'Colima Dental Center', 'Villa de Álvarez, Col.', '+52 312 311 3767', 'https://www.colimadentalcenter.com/', { h: LV([10, 20]) }),
    ],
  },
  {
    textQuery: 'dentista en Irapuato Centro, Irapuato, Guanajuato',
    places: [
      lugar('dental-central-irapuato', 'Clínica Dental Central', 'Av. Primero de Mayo 191, Centro, Irapuato, Gto.', '+52 462 627 1436', 'https://www.clinicadentalcentral.com/', { h: { ...LV([9, 19]), 6: [9, 16], 0: [10, 13] } }),
      lugar('dental-care-irapuato', 'Clínica Dental Care', 'Av. Estrella 390, Las Plazas, 36620 Irapuato, Gto.', '+52 462 624 3203', '', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('blinken-irapuato', 'Blinken Irapuato Consultorio Dental', 'Blvd. Díaz Ordaz 1370, Jardines de Irapuato, Irapuato, Gto.', '+52 462 170 5620', '', { h: { ...LV([10, 18]), 6: [10, 14] } }),
      lugar('dental-solutions-irapuato', 'Dental Solutions Irapuato', 'Pino 174, Jardines de Irapuato, 36660 Irapuato, Gto.', '+52 462 125 2654', 'https://dentalsolutionsirapuato.com/'),
      lugar('dra-anett-perez', 'Dra. Anett Viridiana Pérez Rivera · Odontología', 'Acacias 1813, cons. 201, Gámez, 36650 Irapuato, Gto.', '+52 462 103 0161', 'https://www.draanettodontologia.com/', { h: { ...LV([[10, 13.5], [17, 19.5]]), 6: [10, 13] } }),
      lugar('dentala-irapuato', 'Clínica Dentalá Irapuato', 'Dr. Javier Castellanos Coutiño 516, San Pedro, 36520 Irapuato, Gto.', '+52 462 509 0638', ''),
      lugar('alma-mater-irapuato', 'Clínica Dental Alma Mater', 'Blvd. La Esperanza 243, 36570 Irapuato, Gto.', '+52 462 626 0683', '', { h: { ...LV([[10, 14], [16.5, 20]]), 6: [10, 14] } }),
    ],
  },
];
