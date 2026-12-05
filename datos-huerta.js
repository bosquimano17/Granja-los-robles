// ============================================================
// DATOS DE LA HUERTA - Granja Los Robles
// Archivo editable: el panel "Granja Los Robles.html" lo consume.
//
// kc = coeficiente de cultivo (FAO-56, valor medio de temporada).
//      Se usa para estimar el consumo de agua: necesidad = ET0 * kc.
//      Rangos típicos: 0,4 (plantín) a ~1,15 (pleno desarrollo).
// color = color de la tarjeta del camellón en el plano.
// ico = ícono/emoticono representativo.
// ============================================================

const DATOS_HUERTA = {

  cultivos: [
    { id: "vacio",        nombre: "(vacío / sin cultivo)", ico: "🌱", kc: 0.00, color: "#eceff1" },
    { id: "tomate",       nombre: "Tomate",                 ico: "🍅", kc: 1.05, color: "#d7ecd2", nota: "Alto consumo en producción" },
    { id: "tomate_cherry",nombre: "Tomate cherry",          ico: "🍒", kc: 1.05, color: "#c8e8c9", nota: "Alto consumo en producción" },
    { id: "morrón",       nombre: "Morrón / Pimiento",     ico: "🫑", kc: 0.95, color: "#f6dcc8", nota: "Medio-alto" },
    { id: "repollo",      nombre: "Repollo",                ico: "🥦", kc: 0.95, color: "#d3e2f2", nota: "Medio-alto" },
    { id: "lechuga",      nombre: "Lechuga",                ico: "🥬", kc: 0.90, color: "#f9e6b8", nota: "Raíz superficial: regar seguido, poco volumen" },
    { id: "sandia",       nombre: "Sandía",                 ico: "🍉", kc: 0.95, color: "#f6d3d3", nota: "Raíz profunda; riego generoso en llenado de fruto" },
    { id: "puerro",       nombre: "Puerro",                 ico: "🧅", kc: 1.00, color: "#e8e0c8", nota: "Medio-alto" },
    { id: "albahaca",     nombre: "Albahaca",               ico: "🌿", kc: 0.80, color: "#dcebc9", nota: "Medio" },
    { id: "berenjena",    nombre: "Berenjena",              ico: "🍆", kc: 0.95, color: "#e3d9f0", nota: "Medio-alto" },
    { id: "apio",         nombre: "Apio",                   ico: "🥬", kc: 0.95, color: "#cfe6dd", nota: "Medio-alto, suelo siempre húmedo" },
    { id: "hinojo",       nombre: "Hinojo",                 ico: "🌾", kc: 1.00, color: "#efe3c0", nota: "Medio-alto" },
    { id: "zucchini",     nombre: "Zucchini",               ico: "🥒", kc: 0.95, color: "#d9ecc0", nota: "Medio-alto" },
    { id: "maiz",         nombre: "Maíz dulce",             ico: "🌽", kc: 1.15, color: "#f3e3ac", nota: "Alto en llenado de grano" },
    { id: "melon",        nombre: "Melón",                  ico: "🍈", kc: 0.95, color: "#e6ecc9", nota: "Medio-alto" },
    { id: "acelga",       nombre: "Acelga",                 ico: "🥬", kc: 0.85, color: "#cfe3b8", nota: "Medio" },
    { id: "espinaca",     nombre: "Espinaca",               ico: "🥬", kc: 0.80, color: "#d5e8c0", nota: "Medio; no dejar secar" },
    { id: "rucula",       nombre: "Rúcula",                 ico: "🌱", kc: 0.80, color: "#d8eecf", nota: "Medio" },
    { id: "rabanito",     nombre: "Rabanito",               ico: "🌰", kc: 0.85, color: "#f0e4c8", nota: "Ciclo corto, bajo consumo total" },
    { id: "perejil",      nombre: "Perejil",                ico: "🌿", kc: 0.85, color: "#cfe0b8", nota: "Raíz pivotante" },
    { id: "zanahoria",    nombre: "Zanahoria",              ico: "🥕", kc: 0.95, color: "#f5d9b8", nota: "Raíz pivotante, riego parejo" },
    { id: "remolacha",    nombre: "Remolacha",              ico: "🟣", kc: 0.95, color: "#e0d3e8", nota: "Medio-alto" },
    { id: "arveja",       nombre: "Arveja",                 ico: "🫛", kc: 1.00, color: "#d4e8b0", nota: "Fijadora de N; riego parejo" },
    { id: "kale",         nombre: "Kale / Col rizada",      ico: "🥬", kc: 0.90, color: "#bcd9b4", nota: "Resistente al frío" },
    { id: "cebolla",      nombre: "Cebolla",                ico: "🧅", kc: 1.00, color: "#ece4d0", nota: "Medio-alto; suelo aireado" },
    { id: "brocoli",      nombre: "Brócoli",                ico: "🥦", kc: 0.95, color: "#b9d4a8", nota: "Medio-alto" },
    { id: "coliflor",     nombre: "Coliflor",               ico: "🥦", kc: 0.95, color: "#d0dcc0", nota: "Medio-alto; estrés hídrico = botón" },
  ],

  // Densidad de plantación orientativa por cultivo (m entre plantas × entre hileras)
  distancias: {
    tomate: "50 × 70 cm (tutor)", tomate_cherry: "50 × 70 cm", morron: "35 × 25 cm tresbolillo",
    repollo: "50 × 60 cm", lechuga: "20 cm tresbolillo", sandia: "1,5 m montículos",
    puerro: "15 × 25 cm", berenjena: "60 × 80 cm", zapallo: "80 × 100 cm",
  },

  // Configuración de la parcela (editable)
  parcela: {
    area_m2_por_linea: 40,      // ~5 camellones por línea
    caudal_l_h_por_linea: 350,  // 5 cintas × 70 goteros × ~1 L/h
    kc_default: 0.7,            // si la línea no tiene cultivos asignados
    lluvia_efectiva: 0.7,       // % de la lluvia que infiltra
    etapa_factor: 1.0,          // multiplicador global de etapa de crecimiento
  }
};
