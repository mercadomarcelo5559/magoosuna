// Negocios reales encontrados en búsquedas web (directorios y sitios de cada clínica), en el mismo formato
// que devuelve Google Places API (places:searchText). Se usa porque esta ejecución no tuvo API key de Google.
// Lote del 2026-12-06: Nuevo Laredo, Matamoros y Los Mochis.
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
const LJ = (r) => ({ 1: r, 2: r, 3: r, 4: r });
module.exports = [
  {
    textQuery: 'dentista en Nuevo Laredo Centro, Nuevo Laredo, Tamaulipas',
    places: [
      lugar('amatista-dental-nld', 'Amatista Dental Group', 'Paseo Colón 3607, Plaza 2000, Jardín, Nuevo Laredo, Tamps.', '+52 999 569 9147', '', { h: LS([8, 18]) }),
      lugar('dentalike-nld', 'Dentalike', 'José Sánchez 20, Infonavit Fundadores, Nuevo Laredo, Tamps.', '+52 867 715 4830', '', { h: { ...LV([8, 20]), 6: [8, 17] } }),
      lugar('nova-dental-nld', 'Nova Dental', 'Santos Degollado 4254, Campestre, Nuevo Laredo, Tamps.', '+52 867 715 4647', '', { h: { ...LV([9, 20]), 6: [10, 18] } }),
      lugar('border-dental-center', 'Border Dental Center', 'Santos Degollado 2229, Guerrero, Nuevo Laredo, Tamps.', '+1 956 242 4144', '', { h: LJ([9, 19]) }),
      lugar('dr-humberto-puente', 'Dr. Humberto Puente García', 'Guerrero 413, frente al mercado Maclovio Herrera, Nuevo Laredo, Tamps.', '+52 867 712 2791', 'https://dentistas-nuevolaredo.com.mx/'),
      lugar('pro-dental-health', 'Pro Dental & Health', 'Santos Degollado 1020, Centro, Nuevo Laredo, Tamps.', '+52 867 714 7673', '', { h: LJ([9, 19]) }),
    ],
  },
  {
    textQuery: 'dentista en Matamoros Centro, Matamoros, Tamaulipas',
    places: [
      lugar('dental-matamoros-sa', 'Clínica Dental Matamoros S.A.', 'Calle 7 entre Independencia y Guerrero, Zona Centro, Matamoros, Tamps.', '+52 868 812 4559', '', { h: { ...LV([9, 18.5]), 6: [9, 15.5] } }),
      lugar('dental-del-centro-mat', 'Clínica Dental del Centro', 'González 45, Centro, 87300 Matamoros, Tamps.', '+52 868 813 0875', '', { h: { ...LV([9, 18]), 6: [9, 17] } }),
      lugar('medica-cristal', 'Médica Cristal · Clínica Dental', 'Calle Ocho #93, entre Morelos y Vicente Guerrero, Matamoros, Tamps.', '+52 868 813 3963', ''),
      lugar('cefadent', 'Cefadent Centro Familiar Dental', 'González 102, entre 1 y 2, Zona Centro, Matamoros, Tamps.', '+52 868 347 2599', '', { h: { ...LV([14, 18]), 6: [9, 17] } }),
      lugar('dent-smile-mat', 'Consultorio Dental Dent-Smile', 'Sendero Nacional, Ignacio Zaragoza, Matamoros, Tamps.', '+52 868 350 1628', '', { h: { ...LV([9, 19.5]), 6: [9, 15.5] } }),
      lugar('dental-life-matamoros', 'Dental Life Matamoros', 'Universidad 40, planta alta, Alianza, Matamoros, Tamps.', '+52 868 812 6154', '', { h: { ...LV([9, 19]), 6: [9, 15] } }),
      lugar('diente-de-leon', 'Diente de León Consultorio Dental', 'Plan de Ayutla 204, Buena Vista, 87370 Matamoros, Tamps.', '+52 868 115 4727', '', { h: { ...LV([15, 19]), 6: [9, 15] } }),
    ],
  },
  {
    textQuery: 'dentista en Los Mochis Centro, Ahome, Sinaloa',
    places: [
      lugar('smile-center-mochis', 'Clínica Dental Smile Center Ortodoncia y Estética', 'Blvd. Justicia Social 926 esq. Blvd. Macapule, Viñedos, Los Mochis, Sin.', '+52 668 224 8309', '', { h: { ...LV([[9, 13], [15, 19]]), 6: [9, 14] } }),
      lugar('dental-sun-mochis', 'Clínica Dental Sun', 'Gral. Ángel Flores 81 A, Centro, Los Mochis, Sin.', '+52 668 102 6593', ''),
      lugar('implantpro', 'ImplantPro Clínica Dental · Dr. Ricardo Villalobos', 'Cardenal 1391 esq. Río Presidio, Campestre Residencial, Los Mochis, Sin.', '+52 668 148 9700', 'https://implantproclinicadental.com/', { h: LS([[10, 13.5], [16, 19]]) }),
      lugar('cadem-dental', 'Clínica Dental Cadem', 'Álvaro Obregón 1327, Jardines del Sol, Los Mochis, Sin.', '+52 668 815 1008', 'https://cademdental.com/contacto/', { h: { ...LV([10, 20]), 6: [10, 14] } }),
      lugar('dr-martin-artola', 'Dr. Martín Artola', 'Gral. Rafael Buelna 800, Fátima, Los Mochis, Sin.', '+52 668 815 7330', 'https://dentistalosmochis.com/'),
      lugar('ecoden-allende', 'EcoDen Allende · Clínica Dental', 'Ignacio Allende 336, Centro, Los Mochis, Sin.', '+52 668 818 5334', ''),
      lugar('novadent-mochis', 'Clínica Dental Novadent', 'Los Mochis, Sin.', '+52 668 177 1717', ''),
    ],
  },
];
