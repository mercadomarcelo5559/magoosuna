// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-28: Acámbaro, Sahuayo y Pátzcuaro.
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
    textQuery: 'dentista en Acámbaro Centro, Acámbaro, Guanajuato',
    places: [
      lugar('web-oia-acambaro', 'Odontología Integral Avanzada', 'Pasaje Acámbaro Loc. 6, Centro, 38600 Acámbaro, Gto.', '+52 417 172 5525', 'https://www.odontologiaintegralavanzada.com/index.html', { h: { ...LV([9, 20]), 6: [9, 14] } }),
      lugar('web-arriaga-moreno', 'Consultorio Dental Dr. Gustavo Arriaga Moreno', 'José María Morelos 902/A, Centro, Acámbaro, Gto.', '+52 417 172 9669', 'https://www.drgustavoarriagamoreno.com.mx/index.html'),
      lugar('web-odontologia-madero', 'Clínica de Odontología Madero', 'Fco. I. Madero 1207, Zona Centro, Acámbaro, Gto.', '+52 417 155 2200', ''),
      lugar('web-cuellar-orta', 'Consultorio Dental Alejandro Cuellar Orta', 'Mariano Abasolo 684, Zona Centro, Acámbaro, Gto.', '+52 417 172 4124', ''),
      lugar('web-alsadent', 'Alsadent', 'Guerrero 23B entre Morelos y Primero de Mayo, Acámbaro, Gto.', '+52 417 117 5550', 'https://www.facebook.com/people/Alsadent/100090027742908/'),
      lugar('web-avila-calderon', 'Consultorio Dental Dra. Gabriela Ávila Calderón', 'José María Morelos 880, Centro, Acámbaro, Gto.', '+52 417 172 8382', ''),
      lugar('web-consultorio-guanajuato-acambaro', 'Consultorio Dental Guanajuato', 'Primero de Mayo 1068, Zona Centro, Acámbaro, Gto.', '+52 417 172 1429', ''),
      lugar('web-dra-almaraz', 'Consultorio Dental Dra. Almáraz', 'José María Morelos 1758, Zona Centro, Acámbaro, Gto.', '+52 417 172 5984', ''),
      lugar('web-ballesteros', 'Consultorio Dental Ballesteros', '5 de Febrero 5, Zona Centro, Acámbaro, Gto.', '+52 417 102 9596', ''),
    ],
  },
  {
    textQuery: 'dentista en Sahuayo Centro, Sahuayo, Michoacán',
    places: [
      lugar('web-implantdent-sahuayo', 'ImplantDent Sahuayo', 'Guadalupe Victoria 128-B, Centro, Sahuayo, Mich.', '+52 353 532 2522', 'https://www.implantdent.com.mx/'),
      lugar('web-caredent-sahuayo', 'Caredent Clínica Dental', 'Constitución 226, Centro Uno, Sahuayo, Mich.', '+52 353 532 3912', ''),
      lugar('web-espinoza-galvez', 'Consultorio Dental Dr. Carlos Espinoza Gálvez', 'Miguel Amezcua Leñero 113, Centro, Sahuayo, Mich.', '+52 353 532 0696', ''),
      lugar('web-higareda-sanchez', 'Consultorio Dental José de Jesús Higareda Sánchez', 'Mariano Matamoros 226, Centro, Sahuayo, Mich.', '+52 353 532 4439', ''),
    ],
  },
  {
    textQuery: 'dentista en Pátzcuaro Centro, Pátzcuaro, Michoacán',
    places: [
      lugar('web-codallos', 'Clínica Dental Codallos', 'C. Segunda de Ibarra 33, Centro, 61600 Pátzcuaro, Mich.', '+52 434 342 5245', ''),
      lugar('web-federico-tena', 'Centro Dental Federico Tena', 'Federico Tena 33, Centro, 61600 Pátzcuaro, Mich.', '+52 434 345 7207', ''),
      lugar('web-torres-h', 'Torres H Grupo Dental', 'Romero 26-A, Centro, Pátzcuaro, Mich.', '+52 434 342 6166', '', { h: { ...LV([16, 20]), 6: [9, 14] } }),
      lugar('web-palacios-patzcuaro', 'Odontología Restauradora Palacios', 'Lloreda 5, Plaza Lupita, Centro, Pátzcuaro, Mich.', '+52 443 380 6384', '', { h: { 1: [16, 20], 2: [16, 20], 3: [16, 20], 4: [16, 19], 5: [16, 19], 6: [9, 16] } }),
      lugar('web-dental-quest', 'Dental Quest', 'Espejo 23, Centro, Pátzcuaro, Mich.', '+52 434 151 5442', '', { h: { ...LV([16, 19]), 6: [10, 14] } }),
      lugar('web-ortodontiz-patzcuaro', 'Ortodontiz Dental Center Pátzcuaro', 'La Paz 12-B, Centro, Pátzcuaro, Mich.', '+52 434 120 1587', ''),
      lugar('web-san-jose-patzcuaro', 'Clínica Dental San José Pátzcuaro', 'Plazuela San Francisco 9, Centro, Pátzcuaro, Mich.', '+52 434 114 7430', ''),
    ],
  },
];
