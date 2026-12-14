// CONFIG — Techos Innovar (Vigolo Web Studio)
// Todo lo que cambia de un comercio a otro vive acá. El panel /admin.html puede pisar estos valores (se guarda en el navegador en la demo).

const CONFIG = {
  negocio: {
    nombre: "Techos Innovar",
    rubro: "Techista",
    localidad: "Monte Grande",
    zona: "Monte Grande y zona sur",
    eslogan: "Techos, pérgolas y galpones. Presupuesto sin cargo.",
    logo: "img/logo.webp",
  },

  contacto: {
    whatsapp: "5491159152637",
    mensajeWhatsapp: "¡Hola! Vi su web y quería pedir un presupuesto.",
    telefono: "+54 9 11 5915-2637",
    instagram: "https://instagram.com/techista.techosinnovar",
    instagramUser: "techista.techosinnovar",
    direccion: "Monte Grande, Esteban Echeverría, Buenos Aires", // PENDIENTE CLIENTE: dirección o zona exacta
    mapsEmbed: "https://www.google.com/maps?q=Monte+Grande,+Esteban+Echeverr%C3%ADa,+Buenos+Aires&output=embed",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Monte+Grande,+Esteban+Echeverr%C3%ADa,+Buenos+Aires",
  },

  admin: { pin: "innovar" }, // demo: para uso real el panel va con Supabase

  cinta: ["Techos de chapa", "Techos de teja", "Pérgolas", "Galpones", "Tinglados", "Membrana", "Zinguería", "Decks", "Reparaciones"],

  servicios: [
    { id: "chapa",     titulo: "Techos de chapa y teja", img: "img/techo-chapa.webp",       clase: "big",  msg: "techos de chapa o teja" },
    { id: "pergolas",  titulo: "Pérgolas y decks",       img: "img/pergola-metal-1.webp",   clase: "tall", msg: "una pérgola o deck" },
    { id: "galpones",  titulo: "Galpones y tinglados",   icono: "galpon",                   clase: "",     msg: "un galpón o tinglado" },
    { id: "estructura",titulo: "Estructura metálica",    img: "img/pergola-metal-2.webp",   clase: "",     msg: "una estructura metálica" },
    { id: "membrana",  titulo: "Colocación de membrana", img: "img/membrana.webp",          clase: "wide", msg: "colocación de membrana" },
    { id: "madera",    titulo: "Galerías y quinchos",    img: "img/techo-madera.webp",      clase: "",     msg: "una galería o techo de madera" },
    { id: "entrepisos",titulo: "Entrepisos y escaleras", icono: "escalera",                 clase: "",     msg: "un entrepiso o escalera" },
    { id: "zingueria", titulo: "Zinguería y aleros",     icono: "zingueria",                clase: "wide", msg: "zinguería o aleros" },
  ],

  galeria: [
    { src: "img/pergola-chapa-1.webp", titulo: "Pérgola con techo de chapa" },
    { src: "img/pergola-metal-1.webp", titulo: "Pérgola metálica con tirantes de madera" },
    { src: "img/techo-chapa.webp",     titulo: "Galería con techo de chapa" },
    { src: "img/pergola-metal-2.webp", titulo: "Estructura metálica en Monte Grande" },
    { src: "img/techo-madera.webp",    titulo: "Techo de madera a la vista" },
    { src: "img/pergola-chapa-2.webp", titulo: "Pérgola de chapa" },
    { src: "img/pergola-metal-3.webp", titulo: "Pérgola con tirantes de madera" },
    { src: "img/galeria-carport.webp", titulo: "Galería con techo a cuatro aguas" },
  ],

  pasos: [
    { icono: "chat",  texto: "Escribinos" },
    { icono: "regla", texto: "Medimos sin cargo" },
    { icono: "check", texto: "Te pasamos el precio" },
  ],
};
