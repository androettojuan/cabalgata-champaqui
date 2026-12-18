// ---------------------------------------------------------------------------
// Todo el contenido editable de la página vive acá, en tres idiomas.
// - `site`: datos que no dependen del idioma (contacto, fechas, fotos).
// - `content.es / .en / .fr`: los textos. Si cambiás uno, cambiá los tres.
// Las traducciones al inglés y al francés las revisa Natasha.
// ---------------------------------------------------------------------------

export const site = {
  brand: "Champaquí a caballo",
  days: 6,
  nights: 5,
  summit: "2.790 m",
  group: "5–12",
  minAge: 12,
  price: null, // null = "Consultar". Ej: "USD 1.200"
  email: "champaquicabalgatas@gmail.com",
  // WhatsApp: español lo atiende Carla; inglés y francés, Natasha.
  whatsapp: {
    es: { phone: "5493547575100", display: "+54 9 3547 57-5100" },
    intl: { phone: "5493547510804", display: "+54 9 3547 51-0804" },
  },
  instagram: "https://www.instagram.com/champaquiacaballo/",
  partners: [
    { name: "Cabalgatas y Días de Campo", url: "https://www.instagram.com/cabalgatas_diasdecampo/" },
    { name: "Estancia Vicus", url: "https://www.instagram.com/estanciavicus/" },
  ],
  // Reseñas de Cabalgatas y Días de Campo en Google (actualizar cada tanto).
  rating: { value: "4,9", count: 672 },
  since: 2015,
  // Los nombres de los animales no se traducen.
  herdNames: ["Sofía", "Marengo", "Cristina", "Marcela", "Morena", "Muñeca", "Petaco", "Cuatrera"],
  // Fotos: Carla Zárate y Natasha Zamecnik.
  // Retratos, en el orden de team.people. El de Natasha es la estancia hasta tener su foto.
  teamPhotos: ["img/equipo/walter.jpg", "img/equipo/carla.jpg", "img/equipo/vicus.jpg"],
  // Clips horizontales del viaje al Champaquí (2021).
  clips: ["video/rio.mp4", "video/fila.mp4", "video/carga.mp4"],
  videos: ["video/video-1.mp4", "video/video-2.mp4", "video/video-3.mp4"],
  gallery: [
    "img/t/pampa-tropa.jpg",
    "img/t/horizonte.jpg",
    "img/t/sol.jpg",
    "img/t/paredones.jpg",
    "img/t/flores.jpg",
    "img/t/pastos-dorados.jpg",
    "img/t/vado.jpg",
    "img/t/grupo-capilla.jpg",
    "img/t/mirador.jpg",
    "img/t/nubes.jpg",
    "img/t/tranquera.jpg",
    "img/t/capilla.jpg",
  ],
};

export const languages = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
];

export const whatsappLink = (lang, text) => {
  const { phone } = lang === "es" ? site.whatsapp.es : site.whatsapp.intl;
  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
};

export const content = {
  /* =============================================================== ES */
  es: {
    meta: {
      title: "Champaquí a caballo · Travesía de 6 días al techo de Córdoba",
      description:
        "Travesía a caballo de 6 días desde Alta Gracia hasta el Cerro Champaquí, el techo de Córdoba. Todo incluido, con guías baqueanos y noches en puestos de montaña.",
    },
    nav: ["La travesía", "Itinerario", "Quiénes somos", "Qué incluye", "Preguntas"],
    book: "Reservar",
    hero: {
      eyebrow: "Travesía a caballo · 6 días · Todo incluido",
      sub: "De Alta Gracia al techo de Córdoba. Seis días cruzando valles, pampas de altura y puestos serranos, guiados por un gaucho que conoce cada senda.",
      cta: "Quiero ir",
      cta2: "Ver itinerario",
    },
    stats: ["días", "noches en puestos", "la cumbre", "jinetes por salida"],
    trust: [
      "en Google · {n} reseñas",
      "Cabalgando desde {y}",
      "Prestadora de turismo habilitada",
      "Atendemos en español, inglés y francés",
    ],
    intro: {
      eyebrow: "La travesía",
      title: "Dos valles, una pampa de altura y la cumbre más alta de Córdoba",
      p: [
        "Salimos a caballo desde Estancia Vicus, en el valle de Paravachasca, y subimos hasta la Pampa de Achala, una planicie a más de dos mil metros que es reserva hídrica y hogar del Parque Nacional Quebrada del Condorito. Desde ahí seguimos hasta la base del Cerro Champaquí, hacemos cumbre caminando y bajamos al valle de Calamuchita.",
        "Cada noche dormimos en un puesto de montaña, con merienda, cena caliente y desayuno. Los burros llevan el equipaje, los caballos y las mulas conocen la piedra, y el ritmo lo marca la sierra.",
      ],
      chips: ["Jinetes con experiencia", "Grupos de 5 a 12", "Desde los 12 años"],
    },
    route: {
      eyebrow: "El recorrido",
      stops: [
        { name: "Paravachasca", text: "El valle donde empieza todo: Alta Gracia y Estancia Vicus." },
        { name: "Pampa de Achala", text: "La pampa de altura, territorio del Parque Nacional Quebrada del Condorito." },
        { name: "Champaquí", text: "El techo de Córdoba, a 2.790 metros. La cumbre se hace a pie." },
        { name: "Calamuchita", text: "La bajada final hasta Villa Alpina." },
      ],
    },
    itinerary: {
      eyebrow: "Día por día",
      title: "El itinerario",
      sub: "Los tramos y horarios pueden ajustarse según el clima y el grupo.",
      day: "Día",
      night: "Noche",
      summit: "Cumbre",
      days: [
        {
          title: "Estancia Vicus → San Clemente",
          text: "Nos encontramos en Alta Gracia, cada jinete conoce a su animal y salimos por el valle de Paravachasca rumbo a San Clemente. Primera jornada para agarrar el ritmo.",
          sleep: "Puesto serrano",
        },
        {
          title: "San Clemente → Pampa de Achala",
          text: "El día de la subida. Dejamos el monte atrás y entramos a la pampa de altura, en territorio del Parque Nacional Quebrada del Condorito.",
          sleep: "Puesto de altura",
        },
        {
          title: "Travesía por la Pampa de Achala",
          text: "Una jornada entera allá arriba, de un puesto a otro: pastizales, piedra, arroyos y el horizonte abierto.",
          sleep: "Puesto de altura",
        },
        {
          title: "Pampa de Achala → base del Champaquí",
          text: "Seguimos por las Sierras Grandes hasta el pie del cerro. A la tarde, mate y descanso con la cumbre a la vista.",
          sleep: "Base del cerro",
        },
        {
          title: "Cumbre del Champaquí",
          text: "Los animales descansan y nosotros subimos caminando hasta el techo de Córdoba. Después de la cumbre recorremos los alrededores a pie.",
          sleep: "Base del cerro",
          highlight: true,
        },
        {
          title: "Bajada a Villa Alpina",
          text: "Última jornada a caballo, bajando al valle de Calamuchita. En Villa Alpina nos espera el traslado de regreso a Alta Gracia.",
          sleep: "—",
        },
      ],
    },
    lodges: {
      eyebrow: "Los puestos",
      title: "Cada noche, una casa en la montaña",
      text: "Dormimos en puestos de familias serranas: camas sencillas, paredes de piedra y una mesa servida con comida casera al final de cada jornada.",
    },
    team: {
      eyebrow: "Quiénes somos",
      title: "Dos familias vecinas, una misma sierra",
      sub: "La estancia que hoy es Vicus fue de la familia materna de Walter. En los años 80 la compraron los padres de Natasha. Hoy los dos campos, vecinos de siempre, salen juntos a la montaña.",
      people: [
        {
          name: "Walter Zárate",
          role: "Guía baqueano",
          text: "Toda una vida arriba de los animales. Durante 14 años recorrió la Argentina a lomo de mula por su devoción al Cura Brochero. Conoce cada senda de Paravachasca, Achala y Calamuchita, y a cada familia de puesteros del camino.",
        },
        {
          name: "Carla Zárate",
          role: "Fundadora · Bienestar animal",
          text: "Nació entre caballos y creó Cabalgatas y Días de Campo junto a su padre en 2015. Prestadora de turismo habilitada, fotógrafa y estudiante avanzada de Veterinaria: para ella, el bienestar de los animales va primero.",
        },
        {
          name: "Natasha Zamecnik",
          role: "Estancia Vicus · Anfitriona",
          text: "Hija de madre argentina y padre estadounidense, pasó sus veranos en la estancia y hace 11 años vive en el campo, entre la ganadería y su granja orgánica. Habla español, inglés y francés.",
        },
      ],
    },
    herd: {
      eyebrow: "La tropa",
      title: "Animales elegidos para la montaña",
      text: "Para esta travesía seleccionamos animales que conocen el terreno: saben pisar en la piedra y están acostumbrados a la altura.",
      kinds: [
        { name: "Caballos criollos y mestizos", text: "Mansos, firmes y resistentes." },
        { name: "Mulas", text: "Las compañeras ideales del jinete en la montaña." },
        { name: "Burros de carga", text: "Llevan el equipaje liviano: ropa, botiquín y provisiones." },
      ],
      names: "Algunos de la tropa",
    },
    videos: {
      eyebrow: "Con sonido",
      title: "Mirá cómo se vive",
      sub: "Tocá un video para escuchar los cascos, el viento y la sierra.",
      clipTitles: ["El cruce del río", "La tropa en marcha", "Los cargueros"],
      titles: ["Por los senderos", "Entre las sierras", "La tropa"],
    },
    includes: {
      eyebrow: "Todo incluido",
      title: "Qué incluye",
      sub: "Vos traé las ganas. Del resto nos ocupamos nosotros.",
      yes: {
        title: "Incluye",
        items: [
          "Caballo o mula con montura, alforjas individuales y capa de lluvia",
          "Guías baqueanos durante toda la travesía",
          "5 noches en puestos de montaña",
          "Merienda, cena y desayuno en los puestos; almuerzo en el camino",
          "Burros de carga para el equipaje",
          "Ingreso al Parque Nacional con guía habilitado",
          "Seguro",
          "Traslado de regreso de Villa Alpina a Alta Gracia",
        ],
      },
      no: {
        title: "No incluye",
        items: ["Traslado hasta Alta Gracia", "Bebidas alcohólicas", "Gastos personales"],
      },
      req: {
        title: "Requisitos",
        items: [
          "Experiencia previa a caballo (indispensable)",
          "Buen estado físico",
          "Edad mínima: 12 años",
          "La lista de qué llevar te la enviamos al reservar",
        ],
      },
    },
    gallery: { eyebrow: "Postales", title: "La sierra a caballo" },
    booking: {
      eyebrow: "Salidas 2027",
      title: "Reservá tu lugar en la travesía",
      departures: [
        { date: "Febrero / marzo 2027", status: "Primera salida" },
        { date: "Agosto / septiembre 2027", status: "Fecha a confirmar" },
        { date: "Fines de noviembre 2027", status: "Fecha a confirmar" },
        { date: "Año Nuevo 2028", status: "Recibimos el año en la montaña" },
      ],
      price: "Consultar precio",
      note: "Cupos limitados · Salidas exclusivas para grupos ya armados",
      formTitle: "Consultá por WhatsApp",
      formSub: "Completá y te abrimos el chat con el mensaje listo.",
      name: "Tu nombre",
      people: "Personas",
      more: "Más de 6",
      when: "Salida que te interesa",
      exp: "Experiencia a caballo",
      exps: ["Cabalgo seguido", "Cabalgué varias veces", "Cabalgué pocas veces"],
      send: "Enviar consulta",
      msg: (f) =>
        [
          `¡Hola! Soy ${f.name || "..."} y quiero info sobre Champaquí a caballo (6 días).`,
          `Personas: ${f.people}`,
          `Salida: ${f.date}`,
          `Experiencia a caballo: ${f.exp}`,
        ].join("\n"),
      quick: "¡Hola! Quiero info sobre la travesía Champaquí a caballo.",
    },
    faq: {
      eyebrow: "Antes de salir",
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Necesito experiencia previa?",
          a: "Sí. Son varias jornadas seguidas a caballo por terreno de montaña, así que es indispensable haber montado antes y tener buen estado físico. Si tenés dudas, escribinos y lo vemos juntos.",
        },
        {
          q: "¿Se llega a la cumbre a caballo?",
          a: "Llegamos a caballo hasta la base del cerro. El último tramo hasta la cumbre se hace caminando, mientras los animales descansan.",
        },
        {
          q: "¿Dónde se duerme?",
          a: "En puestos y albergues de montaña de familias serranas, donde nos esperan con merienda, cena y desayuno.",
        },
        {
          q: "¿Qué pasa si llueve?",
          a: "Salimos igual: cada jinete lleva su capa de lluvia. Si algún río viene crecido tenemos un recorrido alternativo. La seguridad del grupo y de los animales va primero.",
        },
        {
          q: "¿Hay edad mínima?",
          a: "Sí, 12 años, siempre con experiencia previa a caballo.",
        },
        {
          q: "¿Cómo cuidan a los animales?",
          a: "Es nuestra prioridad. Los animales se eligen especialmente para esta travesía, los burros llevan la carga para aliviar a los silleros, y el día de cumbre descansan. La sanidad de toda la tropa está al día.",
        },
        {
          q: "¿Cómo reservo?",
          a: "Escribinos por WhatsApp con la salida que te interesa y cuántos son. Los grupos son de 5 a 12 jinetes; si ya tienen un grupo armado, hacemos una salida exclusiva.",
        },
      ],
    },
    footer: {
      by: "Una travesía de",
      and: "y",
      place: "Alta Gracia, Córdoba, Argentina",
      es: "Español",
      intl: "English · Français",
    },
  },

  /* =============================================================== EN */
  en: {
    meta: {
      title: "Champaquí a caballo · 6-day horseback crossing to the roof of Córdoba",
      description:
        "A 6-day all-inclusive horseback crossing from Alta Gracia to Cerro Champaquí, the highest peak in Córdoba, Argentina. Gaucho guides and nights in mountain outposts.",
    },
    nav: ["The ride", "Itinerary", "Who we are", "What's included", "FAQ"],
    book: "Book",
    hero: {
      eyebrow: "Horseback crossing · 6 days · All inclusive",
      sub: "From Alta Gracia to the roof of Córdoba. Six days across valleys, high plains and mountain outposts, led by a gaucho who knows every trail.",
      cta: "I want to go",
      cta2: "See the itinerary",
    },
    stats: ["days", "nights in outposts", "the summit", "riders per departure"],
    trust: [
      "on Google · {n} reviews",
      "Riding since {y}",
      "Licensed tourism operator",
      "We speak Spanish, English and French",
    ],
    intro: {
      eyebrow: "The ride",
      title: "Two valleys, a high plain and the highest peak in Córdoba",
      p: [
        "We ride out from Estancia Vicus, in the Paravachasca valley, and climb to the Pampa de Achala, a plateau above 2,000 metres that is a protected water reserve and home to Quebrada del Condorito National Park. From there we continue to the foot of Cerro Champaquí, reach the summit on foot and ride down into the Calamuchita valley.",
        "Every night we sleep in a mountain outpost, with afternoon tea, a hot dinner and breakfast. Donkeys carry the luggage, the horses and mules know the rock, and the mountains set the pace.",
      ],
      chips: ["Experienced riders", "Groups of 5 to 12", "Ages 12 and up"],
    },
    route: {
      eyebrow: "The route",
      stops: [
        { name: "Paravachasca", text: "The valley where it all begins: Alta Gracia and Estancia Vicus." },
        { name: "Pampa de Achala", text: "The high plain, within Quebrada del Condorito National Park territory." },
        { name: "Champaquí", text: "The roof of Córdoba, at 2,790 metres. The summit is reached on foot." },
        { name: "Calamuchita", text: "The final descent to Villa Alpina." },
      ],
    },
    itinerary: {
      eyebrow: "Day by day",
      title: "The itinerary",
      sub: "Stages and timings may be adjusted to the weather and the group.",
      day: "Day",
      night: "Night",
      summit: "Summit",
      days: [
        {
          title: "Estancia Vicus → San Clemente",
          text: "We meet in Alta Gracia, each rider is matched with their animal, and we set off through the Paravachasca valley towards San Clemente. A first day to find the rhythm.",
          sleep: "Mountain outpost",
        },
        {
          title: "San Clemente → Pampa de Achala",
          text: "The day of the climb. We leave the woodland behind and enter the high plain, in Quebrada del Condorito National Park territory.",
          sleep: "High-altitude outpost",
        },
        {
          title: "Across the Pampa de Achala",
          text: "A full day up high, riding from one outpost to the next: grasslands, rock, streams and an open horizon.",
          sleep: "High-altitude outpost",
        },
        {
          title: "Pampa de Achala → foot of Champaquí",
          text: "We ride on through the Sierras Grandes to the foot of the mountain. In the afternoon, mate and rest with the summit in sight.",
          sleep: "Foot of the mountain",
        },
        {
          title: "Champaquí summit",
          text: "The animals rest while we hike up to the roof of Córdoba. After the summit we explore the surroundings on foot.",
          sleep: "Foot of the mountain",
          highlight: true,
        },
        {
          title: "Descent to Villa Alpina",
          text: "Our last day in the saddle, riding down into the Calamuchita valley. In Villa Alpina a transfer takes us back to Alta Gracia.",
          sleep: "—",
        },
      ],
    },
    lodges: {
      eyebrow: "The outposts",
      title: "Every night, a home in the mountains",
      text: "We sleep in outposts run by mountain families: simple beds, stone walls and a table laid with home cooking at the end of each day.",
    },
    team: {
      eyebrow: "Who we are",
      title: "Two neighbouring families, one mountain range",
      sub: "The estancia now called Vicus once belonged to Walter's mother's family. In the 1980s Natasha's parents bought it. Today the two farms, neighbours ever since, ride into the mountains together.",
      people: [
        {
          name: "Walter Zárate",
          role: "Gaucho guide",
          text: "A lifetime in the saddle. For 14 years he travelled across Argentina by mule out of devotion to the gaucho priest Cura Brochero. He knows every trail in Paravachasca, Achala and Calamuchita, and every family along the way.",
        },
        {
          name: "Carla Zárate",
          role: "Founder · Animal welfare",
          text: "Born among horses, she founded Cabalgatas y Días de Campo with her father in 2015. A licensed tourism operator, photographer and final-years veterinary student, she puts the animals' welfare first.",
        },
        {
          name: "Natasha Zamecnik",
          role: "Estancia Vicus · Host",
          text: "Daughter of an Argentine mother and an American father, she spent her summers at the estancia and has lived on the land for 11 years, raising cattle and running her organic farm. She speaks Spanish, English and French.",
        },
      ],
    },
    herd: {
      eyebrow: "The herd",
      title: "Animals chosen for the mountains",
      text: "For this crossing we select animals that know the terrain: sure-footed on rock and used to the altitude.",
      kinds: [
        { name: "Criollo and crossbred horses", text: "Calm, steady and tough." },
        { name: "Mules", text: "A rider's ideal partner in the mountains." },
        { name: "Pack donkeys", text: "They carry the light luggage: clothes, first-aid kit and supplies." },
      ],
      names: "Meet some of the herd",
    },
    videos: {
      eyebrow: "Sound on",
      title: "See what it feels like",
      sub: "Tap a video to hear the hooves, the wind and the mountains.",
      clipTitles: ["Crossing the river", "The herd on the move", "The pack animals"],
      titles: ["On the trail", "Into the sierras", "The herd"],
    },
    includes: {
      eyebrow: "All inclusive",
      title: "What's included",
      sub: "Just bring your spirit of adventure. We take care of the rest.",
      yes: {
        title: "Included",
        items: [
          "Horse or mule with saddle, individual saddlebags and rain cape",
          "Gaucho guides throughout the crossing",
          "5 nights in mountain outposts",
          "Afternoon tea, dinner and breakfast at the outposts; lunch on the trail",
          "Pack donkeys for the luggage",
          "National Park access with a licensed guide",
          "Insurance",
          "Return transfer from Villa Alpina to Alta Gracia",
        ],
      },
      no: {
        title: "Not included",
        items: ["Transport to Alta Gracia", "Alcoholic drinks", "Personal expenses"],
      },
      req: {
        title: "Requirements",
        items: [
          "Previous riding experience (essential)",
          "Good physical fitness",
          "Minimum age: 12",
          "We send you the packing list when you book",
        ],
      },
    },
    gallery: { eyebrow: "Postcards", title: "The sierras on horseback" },
    booking: {
      eyebrow: "2027 departures",
      title: "Save your place on the crossing",
      departures: [
        { date: "February / March 2027", status: "First departure" },
        { date: "August / September 2027", status: "Date to be confirmed" },
        { date: "Late November 2027", status: "Date to be confirmed" },
        { date: "New Year 2028", status: "Welcome the year in the mountains" },
      ],
      price: "Price on request",
      note: "Limited places · Private departures for your own group",
      formTitle: "Ask us on WhatsApp",
      formSub: "Fill this in and we'll open the chat with your message ready.",
      name: "Your name",
      people: "Riders",
      more: "More than 6",
      when: "Departure you're interested in",
      exp: "Riding experience",
      exps: ["I ride regularly", "I have ridden many times", "I have ridden a few times"],
      send: "Send enquiry",
      msg: (f) =>
        [
          `Hello! I'm ${f.name || "..."} and I'd like information about Champaquí a caballo (6 days).`,
          `Riders: ${f.people}`,
          `Departure: ${f.date}`,
          `Riding experience: ${f.exp}`,
        ].join("\n"),
      quick: "Hello! I'd like information about the Champaquí a caballo crossing.",
    },
    faq: {
      eyebrow: "Before you go",
      title: "Frequently asked questions",
      items: [
        {
          q: "Do I need riding experience?",
          a: "Yes. These are several consecutive days in the saddle over mountain terrain, so previous riding experience and good fitness are essential. If you're unsure, write to us and we'll work it out together.",
        },
        {
          q: "Do we ride to the summit?",
          a: "We ride to the foot of the mountain. The final stretch to the summit is done on foot while the animals rest.",
        },
        {
          q: "Where do we sleep?",
          a: "In mountain outposts and refuges run by local families, who welcome us with afternoon tea, dinner and breakfast.",
        },
        {
          q: "What if it rains?",
          a: "We ride anyway: every rider has a rain cape. If a river is running high we take an alternative route. The safety of the group and the animals comes first.",
        },
        {
          q: "Is there a minimum age?",
          a: "Yes, 12 years old, always with previous riding experience.",
        },
        {
          q: "How do you care for the animals?",
          a: "It is our priority. The animals are specially chosen for this crossing, donkeys carry the load to spare the riding animals, and on summit day they rest. The whole herd's health checks are up to date.",
        },
        {
          q: "How do I book?",
          a: "Message us on WhatsApp with the departure you're interested in and how many you are. Groups are 5 to 12 riders; if you already have a group, we run a private departure.",
        },
      ],
    },
    footer: {
      by: "A crossing by",
      and: "and",
      place: "Alta Gracia, Córdoba, Argentina",
      es: "Español",
      intl: "English · Français",
    },
  },

  /* =============================================================== FR */
  fr: {
    meta: {
      title: "Champaquí a caballo · Traversée à cheval de 6 jours jusqu'au toit de Córdoba",
      description:
        "Une traversée à cheval de 6 jours tout compris, d'Alta Gracia au Cerro Champaquí, point culminant de la province de Córdoba, en Argentine. Guides gauchos et nuits en refuges de montagne.",
    },
    nav: ["La traversée", "Itinéraire", "Qui sommes-nous", "Ce qui est inclus", "Questions"],
    book: "Réserver",
    hero: {
      eyebrow: "Traversée à cheval · 6 jours · Tout compris",
      sub: "D'Alta Gracia au toit de Córdoba. Six jours à travers vallées, hauts plateaux et refuges de montagne, guidés par un gaucho qui connaît chaque sentier.",
      cta: "Je veux partir",
      cta2: "Voir l'itinéraire",
    },
    stats: ["jours", "nuits en refuge", "le sommet", "cavaliers par départ"],
    trust: [
      "sur Google · {n} avis",
      "À cheval depuis {y}",
      "Prestataire de tourisme agréée",
      "Nous parlons espagnol, anglais et français",
    ],
    intro: {
      eyebrow: "La traversée",
      title: "Deux vallées, un haut plateau et le plus haut sommet de Córdoba",
      p: [
        "Nous partons à cheval de l'Estancia Vicus, dans la vallée de Paravachasca, et montons jusqu'à la Pampa de Achala, un plateau à plus de 2 000 mètres, réserve hydrique et territoire du Parc national Quebrada del Condorito. De là, nous rejoignons le pied du Cerro Champaquí, atteignons le sommet à pied, puis redescendons dans la vallée de Calamuchita.",
        "Chaque nuit se passe dans un refuge de montagne, avec goûter, dîner chaud et petit-déjeuner. Les ânes portent les bagages, les chevaux et les mules connaissent la pierre, et c'est la montagne qui donne le rythme.",
      ],
      chips: ["Cavaliers expérimentés", "Groupes de 5 à 12", "À partir de 12 ans"],
    },
    route: {
      eyebrow: "Le parcours",
      stops: [
        { name: "Paravachasca", text: "La vallée où tout commence : Alta Gracia et l'Estancia Vicus." },
        { name: "Pampa de Achala", text: "Le haut plateau, territoire du Parc national Quebrada del Condorito." },
        { name: "Champaquí", text: "Le toit de Córdoba, à 2 790 mètres. Le sommet se fait à pied." },
        { name: "Calamuchita", text: "La descente finale jusqu'à Villa Alpina." },
      ],
    },
    itinerary: {
      eyebrow: "Jour après jour",
      title: "L'itinéraire",
      sub: "Les étapes et les horaires peuvent être adaptés à la météo et au groupe.",
      day: "Jour",
      night: "Nuit",
      summit: "Sommet",
      days: [
        {
          title: "Estancia Vicus → San Clemente",
          text: "Rendez-vous à Alta Gracia : chaque cavalier fait connaissance avec sa monture et nous partons par la vallée de Paravachasca vers San Clemente. Une première journée pour trouver le rythme.",
          sleep: "Refuge de montagne",
        },
        {
          title: "San Clemente → Pampa de Achala",
          text: "Le jour de la montée. Nous quittons la forêt pour entrer sur le haut plateau, en territoire du Parc national Quebrada del Condorito.",
          sleep: "Refuge d'altitude",
        },
        {
          title: "À travers la Pampa de Achala",
          text: "Une journée entière là-haut, d'un refuge à l'autre : prairies d'altitude, roche, ruisseaux et horizon dégagé.",
          sleep: "Refuge d'altitude",
        },
        {
          title: "Pampa de Achala → pied du Champaquí",
          text: "Nous poursuivons par les Sierras Grandes jusqu'au pied de la montagne. L'après-midi, maté et repos avec le sommet en vue.",
          sleep: "Pied de la montagne",
        },
        {
          title: "Sommet du Champaquí",
          text: "Les animaux se reposent pendant que nous montons à pied jusqu'au toit de Córdoba. Après le sommet, nous explorons les alentours à pied.",
          sleep: "Pied de la montagne",
          highlight: true,
        },
        {
          title: "Descente vers Villa Alpina",
          text: "Dernière journée en selle, en descendant dans la vallée de Calamuchita. À Villa Alpina, un transfert nous ramène à Alta Gracia.",
          sleep: "—",
        },
      ],
    },
    lodges: {
      eyebrow: "Les refuges",
      title: "Chaque nuit, une maison dans la montagne",
      text: "Nous dormons dans des refuges tenus par des familles de la sierra : des lits simples, des murs de pierre et une table garnie de cuisine maison à la fin de chaque journée.",
    },
    team: {
      eyebrow: "Qui sommes-nous",
      title: "Deux familles voisines, une même montagne",
      sub: "L'estancia qui s'appelle aujourd'hui Vicus appartenait à la famille maternelle de Walter. Dans les années 80, les parents de Natasha l'ont achetée. Aujourd'hui, les deux domaines, voisins depuis toujours, partent ensemble en montagne.",
      people: [
        {
          name: "Walter Zárate",
          role: "Guide gaucho",
          text: "Toute une vie en selle. Pendant 14 ans, il a parcouru l'Argentine à dos de mule par dévotion au Cura Brochero, le prêtre gaucho. Il connaît chaque sentier de Paravachasca, d'Achala et de Calamuchita, et chaque famille du chemin.",
        },
        {
          name: "Carla Zárate",
          role: "Fondatrice · Bien-être animal",
          text: "Née parmi les chevaux, elle a créé Cabalgatas y Días de Campo avec son père en 2015. Prestataire de tourisme agréée, photographe et étudiante vétérinaire en fin de cursus, elle place le bien-être des animaux avant tout.",
        },
        {
          name: "Natasha Zamecnik",
          role: "Estancia Vicus · Hôtesse",
          text: "Fille d'une mère argentine et d'un père américain, elle a passé ses étés à l'estancia et vit à la campagne depuis 11 ans, entre l'élevage et sa ferme biologique. Elle parle espagnol, anglais et français.",
        },
      ],
    },
    herd: {
      eyebrow: "La troupe",
      title: "Des animaux choisis pour la montagne",
      text: "Pour cette traversée, nous sélectionnons des animaux qui connaissent le terrain : le pied sûr sur la pierre et habitués à l'altitude.",
      kinds: [
        { name: "Chevaux criollos et croisés", text: "Calmes, sûrs et endurants." },
        { name: "Mules", text: "Les compagnes idéales du cavalier en montagne." },
        { name: "Ânes de bât", text: "Ils portent les bagages légers : vêtements, trousse de secours et provisions." },
      ],
      names: "Quelques-uns de la troupe",
    },
    videos: {
      eyebrow: "Avec le son",
      title: "Regardez comment ça se vit",
      sub: "Touchez une vidéo pour entendre les sabots, le vent et la montagne.",
      clipTitles: ["La traversée de la rivière", "La troupe en marche", "Les animaux de bât"],
      titles: ["Sur les sentiers", "Au cœur des sierras", "La troupe"],
    },
    includes: {
      eyebrow: "Tout compris",
      title: "Ce qui est inclus",
      sub: "Apportez votre envie d'aventure. Nous nous occupons du reste.",
      yes: {
        title: "Inclus",
        items: [
          "Cheval ou mule avec selle, sacoches individuelles et cape de pluie",
          "Guides gauchos pendant toute la traversée",
          "5 nuits en refuges de montagne",
          "Goûter, dîner et petit-déjeuner aux refuges ; déjeuner en chemin",
          "Ânes de bât pour les bagages",
          "Accès au Parc national avec un guide agréé",
          "Assurance",
          "Transfert retour de Villa Alpina à Alta Gracia",
        ],
      },
      no: {
        title: "Non inclus",
        items: ["Transport jusqu'à Alta Gracia", "Boissons alcoolisées", "Dépenses personnelles"],
      },
      req: {
        title: "Conditions",
        items: [
          "Expérience préalable à cheval (indispensable)",
          "Bonne condition physique",
          "Âge minimum : 12 ans",
          "La liste d'équipement vous est envoyée à la réservation",
        ],
      },
    },
    gallery: { eyebrow: "Cartes postales", title: "La sierra à cheval" },
    booking: {
      eyebrow: "Départs 2027",
      title: "Réservez votre place pour la traversée",
      departures: [
        { date: "Février / mars 2027", status: "Premier départ" },
        { date: "Août / septembre 2027", status: "Date à confirmer" },
        { date: "Fin novembre 2027", status: "Date à confirmer" },
        { date: "Nouvel An 2028", status: "Fêtez la nouvelle année en montagne" },
      ],
      price: "Prix sur demande",
      note: "Places limitées · Départs privés pour les groupes déjà constitués",
      formTitle: "Écrivez-nous sur WhatsApp",
      formSub: "Remplissez le formulaire et nous ouvrons la conversation avec votre message prêt.",
      name: "Votre nom",
      people: "Cavaliers",
      more: "Plus de 6",
      when: "Départ qui vous intéresse",
      exp: "Expérience à cheval",
      exps: ["Je monte régulièrement", "J'ai monté de nombreuses fois", "J'ai monté quelques fois"],
      send: "Envoyer la demande",
      msg: (f) =>
        [
          `Bonjour ! Je m'appelle ${f.name || "..."} et je souhaite des informations sur Champaquí a caballo (6 jours).`,
          `Cavaliers : ${f.people}`,
          `Départ : ${f.date}`,
          `Expérience à cheval : ${f.exp}`,
        ].join("\n"),
      quick: "Bonjour ! Je souhaite des informations sur la traversée Champaquí a caballo.",
    },
    faq: {
      eyebrow: "Avant de partir",
      title: "Questions fréquentes",
      items: [
        {
          q: "Faut-il avoir de l'expérience à cheval ?",
          a: "Oui. Ce sont plusieurs journées consécutives en selle en terrain de montagne : une expérience préalable et une bonne condition physique sont indispensables. En cas de doute, écrivez-nous et nous en parlerons ensemble.",
        },
        {
          q: "Monte-t-on au sommet à cheval ?",
          a: "Nous allons à cheval jusqu'au pied de la montagne. Le dernier tronçon jusqu'au sommet se fait à pied, pendant que les animaux se reposent.",
        },
        {
          q: "Où dort-on ?",
          a: "Dans des refuges de montagne tenus par des familles locales, qui nous accueillent avec goûter, dîner et petit-déjeuner.",
        },
        {
          q: "Et s'il pleut ?",
          a: "Nous partons quand même : chaque cavalier a sa cape de pluie. Si une rivière est en crue, nous prenons un itinéraire alternatif. La sécurité du groupe et des animaux passe avant tout.",
        },
        {
          q: "Y a-t-il un âge minimum ?",
          a: "Oui, 12 ans, toujours avec une expérience préalable à cheval.",
        },
        {
          q: "Comment prenez-vous soin des animaux ?",
          a: "C'est notre priorité. Les animaux sont choisis spécialement pour cette traversée, les ânes portent la charge pour soulager les montures, et le jour du sommet ils se reposent. Le suivi sanitaire de toute la troupe est à jour.",
        },
        {
          q: "Comment réserver ?",
          a: "Écrivez-nous sur WhatsApp en indiquant le départ qui vous intéresse et le nombre de personnes. Les groupes sont de 5 à 12 cavaliers ; si vous avez déjà un groupe, nous organisons un départ privé.",
        },
      ],
    },
    footer: {
      by: "Une traversée de",
      and: "et",
      place: "Alta Gracia, Córdoba, Argentine",
      es: "Español",
      intl: "English · Français",
    },
  },
};
