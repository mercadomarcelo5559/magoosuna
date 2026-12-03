// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-03: Celaya, Uruapan y Campeche.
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
    textQuery: 'dentista en Celaya Centro, Celaya, Guanajuato',
    places: [
      lugar('dental-montalvan', 'Clínica Dental Montalván', 'Guillermo Prieto 603, Alameda, Celaya, Gto.', '+52 461 612 6883', ''),
      lugar('dentfam-celaya', 'Dentfam', 'Guillermo Prieto 738, Los Veinte, Celaya, Gto.', '+52 474 110 7168', '', { h: { ...LV([9, 20]), 6: [9, 16] } }),
      lugar('dental-santa-maria-celaya', 'Clínica Dental Celaya Santa María', 'Hermenegildo Galeana 557, Centro, Celaya, Gto.', '+52 461 129 4437', ''),
      lugar('bite-dental-celaya', 'Bite Dental Celaya', 'Ferrocarril Central 706, Los Laureles, Celaya, Gto.', '+52 461 273 1010', '', { h: { ...LV([16, 20]), 6: [9, 14] } }),
      lugar('dental-cio-celaya', 'Clínica Dental CIO', 'Av. México 904, La Misión, Celaya, Gto.', '+52 461 614 0768', '', { h: { ...LV([[10, 14], [16, 19.5]]), 6: [10, 15] } }),
      lugar('odontomedi-k', 'Odontomedi-k', 'Av. México 1103, La Misión, Celaya, Gto.', '+52 461 301 1638', '', { h: { ...LV([9, 20]), 6: [10, 14] } }),
      lugar('integradent-celaya', 'Clínica Dental Integradent', 'Av. de los Fresnos 420, Jardines de Celaya 2a Secc., Celaya, Gto.', '+52 461 159 4220', ''),
      lugar('dental-cio-girasoles', 'Clínica Dental CIO Girasoles', 'Rubén M. Campos 126, Celaya, Gto.', '+52 461 173 8961', ''),
      lugar('dra-gabriela-jimenez-noyola', 'Consultorio Dental Dra. Gabriela Jiménez Noyola', 'Segundo Anillo Poniente 4, Celaya, Gto.', '+52 461 191 7370', ''),
    ],
  },
  {
    textQuery: 'dentista en Uruapan Centro, Uruapan, Michoacán',
    places: [
      lugar('tus-dentistas-cristo-rey', 'Clínica Dental Tus Dentistas Cristo Rey', 'C. Acapulco 8, Morelos, Uruapan, Mich.', '+52 452 523 8746', ''),
      lugar('ortodoncia-uruapan', 'Consultorio Dental de Ortodoncia · Dr. Isaac López Arceo', 'Calle Hilanderos 94, La Magdalena, Uruapan, Mich.', '+52 452 524 2605', 'https://www.ortodonciauruapan.com/', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('dental-clinic-integral-uruapan', 'Dental Clínic Odontología Integral', 'Niños Héroes 64, esq. Guadalupe Victoria, Centro, Uruapan, Mich.', '+52 452 135 0340', 'https://dental-clinic-odontologia-integral.ueniweb.com/', { h: { ...LS([10, 20]), 0: [12, 17] } }),
      lugar('dentalia-uruapan', 'Dentalia Especialidades Odontológicas', 'Esq. con Morelos, local 2, Centro, Uruapan, Mich.', '+52 452 688 4239', 'https://dentaliauruapanespecialidadesodontologicas-com.ueniweb.com/', { h: { ...LS([9, 19]), 0: [9, 16] } }),
      lugar('centro-dental-constitucion', 'Centro Dental Constitución', '28 de Abril 3, San Francisco, Uruapan, Mich.', '+52 452 524 7954', '', { h: LS([9, 19]) }),
      lugar('dental-barragan', 'Clínica Dental Barragán', 'Gildardo Magaña 1201, Revolución, Uruapan, Mich.', '+52 452 500 5299', ''),
    ],
  },
  {
    textQuery: 'dentista en Campeche Centro, Campeche, Campeche',
    places: [
      lugar('coe-campeche', 'Centro Odontológico Especializado de Campeche', 'Calle 57 #32, entre 12 y 14, Centro Histórico, Campeche, Camp.', '+52 981 816 6752', ''),
      lugar('dr-jose-dolores-arguelles', 'Dr. José Dolores Argüelles', 'Calle 61, Zona Centro, Campeche, Camp.', '+52 981 811 3767', ''),
      lugar('clinica-dental-campeche', 'Clínica Dental Campeche', 'Av. Justo Sierra Méndez 401, Campeche, Camp.', '+52 981 185 1118', ''),
      lugar('dental-mas-campeche', 'Dental Mas · Clínica Dental', 'Av. Gobernadores 545, Barrio de Santa Ana, Campeche, Camp.', '+52 981 175 2161', ''),
    ],
  },
];
