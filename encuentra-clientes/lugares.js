// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-08: Gómez Palacio, Monclova y Ciudad Victoria.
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
    textQuery: 'dentista en Gómez Palacio Centro, Gómez Palacio, Durango',
    places: [
      lugar('dental-aranza', 'Clínica Dental Aranza', 'C. Mariano Urrea 356, Zona Centro, 35000 Gómez Palacio, Dgo.', '+52 871 714 7190', '', { h: { ...LV([9.5, 19.5]), 6: [10, 18.5] } }),
      lugar('clinica-el-sol-gp', 'Clínica El Sol · Especialidades Odontológicas', 'Av. Hidalgo 413 Sur, Gómez Palacio, Dgo.', '+52 871 723 5535', '', { h: { ...LV([15, 19]), 6: [10, 14] } }),
      lugar('mundo-dental-gp', 'Mundo Dental', 'Av. Hidalgo 118, Zona Centro, 35000 Gómez Palacio, Dgo.', '+52 871 714 0691', '', { h: LV([10, 19]) }),
      lugar('consultorio-dental-mr', 'Consultorio Dental MR', 'Av. Filadelfia esq. C. Veinte 147, Gómez Palacio, Dgo.', '+52 871 223 5481', '', { h: { ...LV([11, 19]), 6: [11, 15] } }),
      lugar('imagen-dental-gp', 'Imagen Dental Gómez Palacio', 'Blvd. Miguel Alemán 625, Plaza Alsuper, El Campestre, Gómez Palacio, Dgo.', '+52 871 688 4085', ''),
      lugar('clinica-dental-valle-campestre', 'Clínica Dental (Blvd. Miguel Alemán 871)', 'Blvd. Miguel Alemán 871, Valle del Campestre, Gómez Palacio, Dgo.', '+52 871 174 9682', '', { h: { ...LV([[10, 13.5], [16, 19]]), 6: [10, 14] } }),
      lugar('odontologia-especializada-gp', 'Clínica Dental Odontología Especializada', 'Av. Victoria 1845, Gómez Palacio, Dgo.', '+52 871 714 2134', ''),
    ],
  },
  {
    textQuery: 'dentista en Monclova Centro, Monclova, Coahuila',
    places: [
      lugar('dental-santos-monclova', 'Clínica Dental Santos', 'Juan Gil 326, 25790 Monclova, Coah.', '+52 866 651 6784', '', { h: { ...LV([9.5, 20]), 6: [9.5, 16] } }),
      lugar('clinica-dental-pape', 'Clínica Dental (Blvd. Harold R. Pape)', 'Blvd. Harold R. Pape 1230 A, Estancias de San Juan Bautista, 25710 Monclova, Coah.', '+52 866 639 0595', '', { h: { ...LV([9, 20]), 6: [10, 14] } }),
      lugar('dra-alejandra-chavez', 'Dra. Alejandra Chávez · Periodoncia e Implantes', 'Corregidora 1001, local 32, Tecnológico, 25710 Monclova, Coah.', '+52 866 120 6824', 'https://drachavezperio.com/', { h: { ...LV([10, 19]), 6: [10, 14] } }),
      lugar('gabinete-dental-prisma', 'Gabinete Dental Prisma', 'Calle Miguel Blanco Ote. 123, Centro, 25700 Monclova, Coah.', '+52 866 632 2302', 'https://www.gabinetedentalprisma.com/', { h: { ...LV([9, 18]), 6: [9, 16] } }),
      lugar('dr-jorge-favela', 'Dr. Jorge Eduardo Favela Vázquez', 'C. de la Fuente 207, Zona Centro, Monclova, Coah.', '+52 866 633 0133', '', { h: { ...LV([9, 20]), 6: [9, 13.5] } }),
      lugar('dra-cristina-villegas', 'Dra. Cristina Villegas · Odontopediatra', 'C. Manuel Acuña 408, Pípila, 25748 Monclova, Coah.', '+52 866 101 8230', '', { h: LS([10, 19]) }),
      lugar('dental-monclova', 'Dental Monclova', 'Benito Juárez, Centro, Monclova, Coah.', '+52 866 156 5029', ''),
    ],
  },
  {
    textQuery: 'dentista en Ciudad Victoria Centro, Ciudad Victoria, Tamaulipas',
    places: [
      lugar('mcdental-victoria', 'McDental Victoria', 'C. Miguel Hidalgo 418, Zona Centro, 87000 Cd. Victoria, Tamps.', '+52 834 315 5948', 'https://cita.mcdental.com.mx/sucursal/victoria', { h: LS([9, 20]) }),
      lugar('dental-victoria', 'Dental Victoria', 'Mariano Matamoros 425, Zona Centro, 87000 Cd. Victoria, Tamps.', '+52 834 305 0449', '', { h: { ...LV([9, 19]), 6: [8, 16] } }),
      lugar('dra-norma-grauzas', 'Dra. Norma Grauzas Rubio', 'Zacatecas 616, Valle de Aguayo, 87020 Cd. Victoria, Tamps.', '+52 834 118 2360', ''),
      lugar('zurit-dental', 'Zurit Dental Studio', 'Calle 16, Norberto Treviño Zapata, 87020 Cd. Victoria, Tamps.', '+52 834 428 5820', '', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('dental-pro-victoria', 'Dental Pro Clínica Dental', 'Calle 16 Norberto Treviño Zapata 120, Cd. Victoria, Tamps.', '+52 834 118 7943', ''),
      lugar('fri-dental', 'Fri-Dental', 'Miguel Alemán Valdés, Col. Rosa, 87030 Cd. Victoria, Tamps.', '+52 834 196 9471', '', { h: { ...LV([17, 21]), 6: [12, 17], 0: [12, 17] } }),
    ],
  },
];
