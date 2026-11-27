// ---------------------------------------------------------------------------
// Todo el contenido editable de la página vive acá.
// Lo marcado con "A CONFIRMAR" es texto de ejemplo hasta tener los detalles.
// ---------------------------------------------------------------------------

export const contact = {
  phone: "5493547575100",
  phoneDisplay: "+54 9 3547 57-5100",
  email: "zarate.turismo.ecuestre@gmail.com",
  instagram: "https://www.instagram.com/cabalgatas_diasdecampo/?hl=es",
  facebook: "https://www.facebook.com/CabalgatasEnCordoba",
  webPrincipal: "https://androettojuan.github.io/web-cabalgatas-dias-de-campo/",
};

// Arma un link de WhatsApp con un mensaje ya escrito.
export const whatsappLink = (text) =>
  `https://api.whatsapp.com/send?phone=${contact.phone}&text=${encodeURIComponent(text)}`;

export const trip = {
  name: "Cabalgata al Champaquí",
  days: 6,
  nights: 5,
  start: "Alta Gracia, Córdoba",
  summit: "2.790 m",
  level: "Intermedio", // A CONFIRMAR
  groupSize: "Hasta 12 jinetes", // A CONFIRMAR
  price: null, // null = "Consultar". Ej: "$ 850.000 por persona"
  deposit: "Reservás con una seña", // A CONFIRMAR
};

// Próximas salidas. Dejar vacío para mostrar "Fechas a confirmar".
export const departures = [
  // { date: "Marzo 2027", status: "Cupos disponibles" },
];

// Itinerario tentativo — A CONFIRMAR con el recorrido real.
export const itinerary = [
  {
    day: 1,
    title: "Salida desde Alta Gracia",
    text: "Nos encontramos en el campo, presentamos a cada jinete con su caballo y arrancamos hacia el sur por el valle de Paravachasca. Primera noche bajo las estrellas, fogón y asado.",
    km: "≈ 20 km",
    sleep: "Campamento",
  },
  {
    day: 2,
    title: "Hacia el valle de Calamuchita",
    text: "Cruzamos arroyos y lomas serranas rumbo al valle. Pastizales, bosque nativo y los primeros horizontes de las Sierras Grandes.",
    km: "≈ 25 km",
    sleep: "Puesto serrano",
  },
  {
    day: 3,
    title: "Subida a las Sierras Grandes",
    text: "El paisaje cambia: piedra, pastizal de altura y cóndores. Jornada de ascenso tranquilo, a ritmo de caballo, hasta el último puesto antes de la cumbre.",
    km: "≈ 22 km",
    sleep: "Puesto de altura",
  },
  {
    day: 4,
    title: "Cumbre del Champaquí",
    text: "El gran día. Subimos al techo de Córdoba a 2.790 m: desde arriba se ven los valles de Calamuchita y Traslasierra. Foto obligada en la cumbre y regreso al puesto.",
    km: "≈ 18 km",
    sleep: "Puesto de altura",
    highlight: true,
  },
  {
    day: 5,
    title: "Descenso por las quebradas",
    text: "Bajamos por otra senda, entre quebradas, cascadas y pampas de altura. Tarde libre para descansar, mate y última noche de fogón.",
    km: "≈ 24 km",
    sleep: "Campamento",
  },
  {
    day: 6,
    title: "Regreso y despedida",
    text: "Última cabalgata de la travesía, traslado de regreso a Alta Gracia y almuerzo criollo de despedida para celebrar la aventura.",
    km: "≈ 15 km",
    sleep: "—",
  },
];

export const includes = [
  "Caballo criollo manso y entrenado para la montaña",
  "Guías baqueanos durante toda la travesía",
  "Todas las comidas: desayuno, almuerzo, merienda y cena",
  "Alojamiento en puestos serranos y campamento",
  "Vehículo de apoyo para equipaje (donde el camino lo permite)",
  "Seguro de accidentes personales",
];

export const notIncludes = [
  "Traslado hasta Alta Gracia",
  "Bolsa de dormir (se puede alquilar)",
  "Bebidas alcohólicas",
  "Gastos personales",
];

export const packing = [
  "Pantalón largo cómodo y calzado con taco",
  "Campera de abrigo y rompevientos (en la cumbre refresca)",
  "Gorro, protector solar y anteojos de sol",
  "Bolsa de dormir y linterna",
  "Botella de agua y medicamentos personales",
];

export const videos = [
  { src: "video/video-1.mp4", title: "Por los senderos" },
  { src: "video/video-2.mp4", title: "Entre las sierras" },
  { src: "video/video-3.mp4", title: "La tropilla" },
];

export const gallery = [
  { src: "img/champaqui-1.jpg", alt: "Jinete entre vacas en un sendero serrano" },
  { src: "img/foto1.jpg", alt: "Cabalgata por las sierras" },
  { src: "img/foto2.jpg", alt: "Cabalgata por las sierras" },
  { src: "img/foto3.jpg", alt: "Cabalgata por las sierras" },
  { src: "img/foto4.jpg", alt: "Cabalgata por las sierras" },
  { src: "img/foto5.jpg", alt: "Cabalgata por las sierras" },
  { src: "img/foto6.jpg", alt: "Cabalgata por las sierras" },
  { src: "img/foto7.jpg", alt: "Cabalgata por las sierras" },
];

export const faqs = [
  {
    q: "¿Necesito experiencia previa?",
    a: "Es recomendable haber cabalgado alguna vez, porque son varias horas por día a caballo. Si nunca montaste, escribinos y vemos juntos si la travesía es para vos.",
  },
  {
    q: "¿Cuántas horas se cabalga por día?",
    a: "Entre 5 y 7 horas, con paradas para almorzar, descansar y disfrutar el paisaje.",
  },
  {
    q: "¿Hay edad mínima?",
    a: "A confirmar. Por lo general, a partir de los 14 años acompañados por un adulto.",
  },
  {
    q: "¿Qué pasa si llueve?",
    a: "Los guías conocen la montaña y adaptan el recorrido o los horarios según el clima. La seguridad del grupo y de los caballos es lo primero.",
  },
  {
    q: "¿Cómo reservo mi lugar?",
    a: "Escribinos por WhatsApp con la fecha que te interesa y la cantidad de personas. El lugar queda confirmado con una seña.",
  },
];
