// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-04: Chetumal, Tlaxcala y San Andrés Cholula.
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
    textQuery: 'dentista en Chetumal Centro, Chetumal, Quintana Roo',
    places: [
      lugar('dentizion-chetumal', 'Clínica Dental Dentizion', 'San Salvador 398, entre Génova y Milán, Col. Italia, Chetumal, Q.R.', '+52 983 334 9280', '', { h: { 1: [12, 20], 2: [12, 20], 3: [12, 20], 4: [9, 20], 5: [9, 15], 0: [9, 20] } }),
      lugar('dental-life-chetumal', 'Dental Life Chetumal', 'Calle Curazao, Caribe, Chetumal, Q.R.', '+52 983 134 9478', '', { h: { ...LV([10, 20.5]), 6: [9, 15] } }),
      lugar('clinica-dental-sicilia-chetumal', 'Clínica Dental (Av. Sicilia)', 'Av. Sicilia 246, Col. Italia, Chetumal, Q.R.', '+52 983 832 9927', ''),
      lugar('medico-dental-zaragoza', 'Clínica Médico-Dental Zaragoza', 'Av. Ignacio Zaragoza 211, Chetumal, Q.R.', '+52 983 832 0939', ''),
      lugar('odontologia-especializada-chetumal', 'Odontología Especializada Chetumal', 'Av. Javier Rojo Gómez 428, Chetumal, Q.R.', '+52 55 2966 9719', '', { h: { ...LV([16, 19]), 6: [10, 15] } }),
    ],
  },
  {
    textQuery: 'dentista en Tlaxcala Centro, Tlaxcala, Tlaxcala',
    places: [
      lugar('dental-integral-cosmetica-tlax', 'Clínica Dental Integral Cosmética', 'Carretera Ocotlán 34, Centro, 90102 Tlaxcala, Tlax.', '+52 246 466 1391', ''),
      lugar('dental-tlaxcala-centro', 'DentAl Tlaxcala Centro', 'Vicente Guerrero 13, local 2, Centro, Tlaxcala, Tlax.', '+52 246 217 4022', 'https://agendapro.com/mp/mx/pl/dental-tlaxcala-centro/110822', { h: LS([16, 20]) }),
      lugar('caeo-tlaxcala', 'Centro de Atención Especializada en Odontología', 'Av. Miguel de Lardizábal y Uribe 25, Centro, Tlaxcala, Tlax.', '+52 246 466 4307', ''),
      lugar('endodoncia-tlaxcala', 'Clínica de Endodoncia · Especialidades Odontológicas', 'Primera de Guridi y Alcocer 42, Centro, Tlaxcala, Tlax.', '+52 246 466 6289', ''),
      lugar('clinica-dental-en-tlaxcala', 'Clínica Dental en Tlaxcala', 'Justo Sierra 8a, San Gabriel Cuauhtla, 90117 Tlaxcala, Tlax.', '+52 246 101 0529', '', { h: LS([[9, 14], [16, 20]]) }),
    ],
  },
  {
    textQuery: 'dentista en Cholula, San Andrés Cholula, Puebla',
    places: [
      lugar('dental-group-puebla', 'Dental Group Puebla', 'Antiguo Camino Real a Cholula 8713, 72160 San Bernardino Tlaxcalancingo, Pue.', '+52 222 169 6690', '', { h: LV([10, 19.5]) }),
      lugar('clinica-dental-77', 'Clínica Dental 77', 'Anillo Periférico Ecológico 3507, Tlaxcalancingo, San Andrés Cholula, Pue.', '+52 221 187 5666', 'https://www.facebook.com/clinica.dental77.puebla/'),
      lugar('serenitydent', 'SerenityDent', 'Federal Puebla-Atlixco 5001, Plaza Anáhuac, San Andrés Cholula, Pue.', '+52 221 367 6937', 'https://www.serenitydent.com.mx/', { rating: 4.9, total: 181 }),
      lugar('wedenth', 'WeDenth Expertos Dentales', 'Paseo Ópera 11, Adagio Townplaza, piso 2, local 117, Lomas de Angelópolis II, 72830 San Andrés Cholula, Pue.', '+52 222 241 9172', 'https://wedenth.com/'),
    ],
  },
];
