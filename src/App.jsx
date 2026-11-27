import { useEffect, useRef, useState } from "react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import {
  HiArrowDown,
  HiBars3,
  HiXMark,
  HiCheck,
  HiMinus,
  HiPlus,
  HiSpeakerWave,
  HiSpeakerXMark,
  HiPlay,
} from "react-icons/hi2";
import {
  contact,
  whatsappLink,
  trip,
  departures,
  itinerary,
  includes,
  notIncludes,
  packing,
  videos,
  gallery,
  faqs,
} from "./data.js";

const BOOK_MSG = `¡Hola! Quiero info sobre la ${trip.name} de ${trip.days} días.`;

/* ------------------------------------------------------------------ util */

// Agrega la clase .visible cuando el elemento entra en pantalla.
const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

const Button = ({ href, children, variant = "primary", className = "", ...p }) => {
  const styles = {
    primary: "bg-brown text-ivory shadow-soft hover:bg-bark hover:-translate-y-0.5 hover:shadow-card",
    outline: "border border-ivory/70 text-ivory hover:bg-ivory hover:text-bark backdrop-blur-sm",
    light: "bg-ivory text-bark hover:bg-cream hover:-translate-y-0.5",
  };
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold tracking-wide transition-all duration-300 ${styles[variant]} ${className}`}
      {...p}
    >
      {children}
    </a>
  );
};

const SectionTitle = ({ eyebrow, title, children, light = false }) => (
  <div className="reveal mx-auto mb-14 max-w-2xl text-center">
    <p className={`eyebrow mb-4 ${light ? "text-sand" : "text-brown"}`}>{eyebrow}</p>
    <h2 className={`text-4xl font-semibold sm:text-5xl ${light ? "text-ivory" : "text-bark"}`}>
      {title}
    </h2>
    {children && (
      <p className={`mt-5 text-lg ${light ? "text-ivory/75" : "text-muted"}`}>{children}</p>
    )}
  </div>
);

/* ---------------------------------------------------------------- navbar */

const links = [
  { label: "La travesía", href: "#travesia" },
  { label: "Itinerario", href: "#itinerario" },
  { label: "Videos", href: "#videos" },
  { label: "Qué incluye", href: "#incluye" },
  { label: "Preguntas", href: "#preguntas" },
];

const Navbar = () => {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = solid || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isSolid ? "bg-ivory/90 shadow-soft backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" aria-label="Inicio">
          <img
            src={isSolid ? "img/logo.png" : "img/logo-blanco.png"}
            alt="Cabalgatas y Días de Campo"
            className="h-12 w-auto object-contain"
          />
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-brown ${
                isSolid ? "text-ink" : "text-ivory"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reservar"
            className="rounded-full bg-brown px-5 py-2 text-sm font-semibold text-ivory transition hover:bg-bark"
          >
            Reservar
          </a>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Menú"
          className={`text-3xl lg:hidden ${isSolid ? "text-bark" : "text-ivory"}`}
        >
          {open ? <HiXMark /> : <HiBars3 />}
        </button>
      </nav>
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "max-h-96 border-t border-sand/40" : "max-h-0"
        }`}
      >
        <div className="flex flex-col bg-ivory/95 px-6 py-2">
          {[...links, { label: "Reservar", href: "#reservar" }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-sand/30 py-4 font-medium text-ink last:border-0"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

/* ------------------------------------------------------------------ hero */

const Hero = () => {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play();
  };

  return (
    <section id="inicio" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <video
        ref={ref}
        src="video/video-1.mp4"
        poster="img/champaqui-1.jpg"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bark/75 via-bark/35 to-bark/85" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 text-center text-ivory">
        <p className="eyebrow mb-6 text-sand">
          Travesía a caballo · {trip.days} días
        </p>
        <h1 className="text-5xl font-semibold leading-[1.05] drop-shadow-lg sm:text-7xl md:text-8xl">
          Cabalgata al
          <br />
          <span className="italic text-cream">Champaquí</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ivory/85 sm:text-xl">
          De Alta Gracia al techo de Córdoba. Seis días de sierras, fogones y
          cielos enormes, a ritmo de caballo.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button href="#reservar">Quiero ir</Button>
          <Button href="#itinerario" variant="outline">
            Ver itinerario
          </Button>
        </div>
      </div>

      <button
        onClick={toggleSound}
        aria-label={muted ? "Activar sonido" : "Silenciar"}
        className="absolute bottom-8 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/40 bg-bark/30 text-xl text-ivory backdrop-blur transition hover:bg-ivory hover:text-bark"
      >
        {muted ? <HiSpeakerXMark /> : <HiSpeakerWave />}
      </button>
      <a
        href="#travesia"
        aria-label="Ver más"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-2xl text-ivory/80"
      >
        <HiArrowDown />
      </a>
    </section>
  );
};

/* ----------------------------------------------------------------- stats */

const Stats = () => {
  const items = [
    { value: trip.days, label: "días" },
    { value: trip.nights, label: "noches" },
    { value: trip.summit, label: "de altura" },
    { value: "Alta Gracia", label: "punto de partida" },
  ];
  return (
    <div className="relative z-20 mx-auto -mt-14 max-w-5xl px-5">
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl bg-ivory shadow-card md:grid-cols-4">
        {items.map((s) => (
          <div key={s.label} className="border-sand/30 px-4 py-7 text-center odd:border-r md:border-r md:last:border-0">
            <p className="font-display text-3xl font-semibold text-bark sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- intro */

const Intro = () => (
  <section id="travesia" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div className="grid items-center gap-14 lg:grid-cols-2">
      <div className="reveal">
        <p className="eyebrow mb-4 text-brown">La travesía</p>
        <h2 className="text-4xl font-semibold leading-tight text-bark sm:text-5xl">
          Una aventura para hacer una vez en la vida
        </h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
          <p>
            El Cerro Champaquí es la montaña más alta de Córdoba. Llegar a su
            cumbre a caballo, después de varios días cruzando valles, arroyos y
            pampas de altura, es una experiencia que no se olvida.
          </p>
          <p>
            Salimos desde nuestro campo en Alta Gracia con caballos criollos
            mansos y guías baqueanos que conocen cada sendero. Dormimos en
            puestos serranos y bajo las estrellas, comemos rico alrededor del
            fogón y dejamos que la sierra marque el ritmo.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {[`Nivel: ${trip.level}`, trip.groupSize, "Grupos reducidos"].map((t) => (
            <span key={t} className="rounded-full bg-cream px-4 py-2 text-sm font-medium text-bark">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="reveal relative">
        <img
          src="img/champaqui-1.jpg"
          alt="Jinete por un sendero serrano entre vacas"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
        />
        <img
          src="img/foto3.jpg"
          alt="Cabalgata en las sierras"
          className="absolute -bottom-10 -left-6 hidden aspect-square w-48 rounded-2xl border-8 border-ivory object-cover shadow-card sm:block"
        />
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------ itinerary */

const Itinerary = () => (
  <section id="itinerario" className="bg-cream/60 px-5 py-24 sm:px-8 sm:py-32">
    <SectionTitle eyebrow="Día por día" title="El itinerario">
      Un recorrido tentativo de los seis días. Los tramos pueden variar según el
      clima y el grupo.
    </SectionTitle>
    <ol className="relative mx-auto max-w-4xl">
      <span className="absolute bottom-6 left-7 top-6 w-px bg-sand sm:left-1/2" aria-hidden />
      {itinerary.map((d, i) => (
        <li
          key={d.day}
          className={`reveal relative mb-10 flex gap-6 pl-0 last:mb-0 sm:w-1/2 ${
            i % 2 ? "sm:ml-auto sm:pl-12" : "sm:flex-row-reverse sm:pr-12 sm:text-right"
          }`}
        >
          <div
            className={`relative z-10 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full font-display text-ivory shadow-soft sm:absolute sm:top-4 ${
              i % 2 ? "sm:-left-7" : "sm:-right-7"
            } ${d.highlight ? "bg-bark ring-4 ring-sand" : "bg-brown"}`}
          >
            <span className="text-[10px] uppercase leading-none tracking-widest">Día</span>
            <span className="text-xl font-semibold leading-none">{d.day}</span>
          </div>
          <div
            className={`flex-1 rounded-2xl p-6 shadow-soft ${
              d.highlight ? "bg-bark text-ivory" : "bg-ivory"
            }`}
          >
            {d.highlight && <p className="eyebrow mb-2 text-sand">Cumbre · {trip.summit}</p>}
            <h3 className={`text-2xl font-semibold ${d.highlight ? "text-ivory" : "text-bark"}`}>
              {d.title}
            </h3>
            <p className={`mt-3 leading-relaxed ${d.highlight ? "text-ivory/80" : "text-muted"}`}>
              {d.text}
            </p>
            <p className={`mt-4 text-xs font-semibold uppercase tracking-widest ${d.highlight ? "text-sand" : "text-brown"}`}>
              {d.km} · Noche: {d.sleep}
            </p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

/* --------------------------------------------------------------- videos */

const VideoCard = ({ src, title }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (v.paused) {
      document.querySelectorAll("video[data-clip]").forEach((o) => o !== v && o.pause());
      v.play();
    } else v.pause();
  };

  return (
    <div className="reveal group relative overflow-hidden rounded-3xl bg-bark shadow-card">
      <video
        ref={ref}
        data-clip
        src={`${src}#t=0.5`}
        preload="metadata"
        playsInline
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={toggle}
        className="aspect-[9/16] w-full cursor-pointer object-cover"
      />
      {!playing && (
        <button
          onClick={toggle}
          className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-bark/85 via-transparent to-transparent p-6 text-ivory"
          aria-label={`Reproducir ${title}`}
        >
          <span className="mb-auto mt-auto flex h-16 w-16 items-center justify-center rounded-full bg-ivory/90 text-3xl text-bark transition group-hover:scale-110">
            <HiPlay className="ml-1" />
          </span>
          <span className="font-display text-xl">{title}</span>
        </button>
      )}
    </div>
  );
};

const Videos = () => (
  <section id="videos" className="bg-bark px-5 py-24 sm:px-8 sm:py-32">
    <SectionTitle eyebrow="Con sonido" title="Mirá cómo se vive" light>
      Tocá un video para escuchar los cascos, el viento y la sierra.
    </SectionTitle>
    <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
      {videos.map((v) => (
        <VideoCard key={v.src} {...v} />
      ))}
    </div>
  </section>
);

/* ------------------------------------------------------------- includes */

const List = ({ title, items, icon: Icon, tone }) => (
  <div className="reveal rounded-3xl bg-ivory p-8 shadow-soft">
    <h3 className="mb-6 text-2xl font-semibold text-bark">{title}</h3>
    <ul className="space-y-4">
      {items.map((it) => (
        <li key={it} className="flex gap-3 text-ink/85">
          <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm ${tone}`}>
            <Icon />
          </span>
          {it}
        </li>
      ))}
    </ul>
  </div>
);

const Includes = () => (
  <section id="incluye" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <SectionTitle eyebrow="Todo pensado" title="Qué incluye">
      Vos solo traé ganas. Del resto nos ocupamos nosotros.
    </SectionTitle>
    <div className="grid gap-6 lg:grid-cols-3">
      <List title="Incluye" items={includes} icon={HiCheck} tone="bg-brown text-ivory" />
      <List title="No incluye" items={notIncludes} icon={HiMinus} tone="bg-sand-soft text-bark" />
      <List title="Qué llevar" items={packing} icon={HiPlus} tone="bg-cream text-brown" />
    </div>
  </section>
);

/* -------------------------------------------------------------- gallery */

const Gallery = () => (
  <section className="px-5 pb-24 sm:px-8 sm:pb-32">
    <SectionTitle eyebrow="Postales" title="La sierra a caballo" />
    <div className="mx-auto grid max-w-7xl auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-4">
      {gallery.map((g, i) => (
        <img
          key={g.src}
          src={g.src}
          alt={g.alt}
          loading="lazy"
          className={`reveal h-full w-full rounded-2xl object-cover shadow-soft transition duration-500 hover:scale-[1.02] ${
            i === 0 ? "col-span-2 row-span-2" : ""
          } ${i === 5 ? "md:col-span-2" : ""}`}
        />
      ))}
    </div>
  </section>
);

/* ---------------------------------------------------------------- book */

const Book = () => {
  const [form, setForm] = useState({ name: "", people: "2", date: "", exp: "Cabalgué algunas veces" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const msg = [
    `¡Hola! Soy ${form.name || "..."} y quiero reservar la ${trip.name} (${trip.days} días).`,
    `Personas: ${form.people}`,
    form.date && `Fecha que me interesa: ${form.date}`,
    `Experiencia a caballo: ${form.exp}`,
  ]
    .filter(Boolean)
    .join("\n");

  const field =
    "w-full rounded-xl border border-sand/60 bg-ivory px-4 py-3 text-ink outline-none transition focus:border-brown focus:ring-2 focus:ring-brown/20";

  return (
    <section
      id="reservar"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <img src="img/portada.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-bark/85" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="reveal text-ivory">
          <p className="eyebrow mb-4 text-sand">Próximas salidas</p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Reservá tu lugar en la travesía
          </h2>
          <div className="mt-8 space-y-3">
            {departures.length ? (
              departures.map((d) => (
                <div key={d.date} className="flex items-center justify-between rounded-2xl border border-ivory/20 px-5 py-4">
                  <span className="font-display text-xl">{d.date}</span>
                  <span className="text-sm text-sand">{d.status}</span>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-ivory/20 px-5 py-4">
                <p className="font-display text-xl">Fechas a confirmar</p>
                <p className="mt-1 text-sm text-ivory/70">
                  Escribinos y te avisamos apenas abramos la próxima salida.
                </p>
              </div>
            )}
          </div>
          <div className="mt-8 flex items-end gap-3">
            <p className="font-display text-4xl font-semibold text-cream">
              {trip.price ?? "Consultar precio"}
            </p>
          </div>
          <p className="mt-2 text-ivory/70">{trip.deposit} · Cupos limitados</p>
        </div>

        <form
          className="reveal space-y-4 rounded-3xl bg-ivory p-7 shadow-card sm:p-9"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappLink(msg), "_blank", "noopener");
          }}
        >
          <h3 className="text-2xl font-semibold text-bark">Consultá por WhatsApp</h3>
          <p className="text-sm text-muted">Completá y te abrimos el chat con el mensaje listo.</p>
          <input className={field} placeholder="Tu nombre" value={form.name} onChange={set("name")} required />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-muted">
              Personas
              <select className={`${field} mt-1`} value={form.people} onChange={set("people")}>
                {[1, 2, 3, 4, 5, 6, "Más de 6"].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="text-sm text-muted">
              Mes que te interesa
              <input className={`${field} mt-1`} placeholder="Ej: marzo" value={form.date} onChange={set("date")} />
            </label>
          </div>
          <label className="block text-sm text-muted">
            Experiencia a caballo
            <select className={`${field} mt-1`} value={form.exp} onChange={set("exp")}>
              <option>Nunca cabalgué</option>
              <option>Cabalgué algunas veces</option>
              <option>Cabalgo seguido</option>
            </select>
          </label>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brown px-8 py-4 text-lg font-semibold text-ivory shadow-soft transition hover:-translate-y-0.5 hover:bg-bark"
          >
            <FaWhatsapp className="text-xl" /> Enviar consulta
          </button>
        </form>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ faq */

const Faq = () => (
  <section id="preguntas" className="mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
    <SectionTitle eyebrow="Antes de salir" title="Preguntas frecuentes" />
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="reveal group rounded-2xl bg-ivory p-6 shadow-soft open:bg-cream/60">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-bark">
            {f.q}
            <HiPlus className="shrink-0 text-brown transition group-open:rotate-45" />
          </summary>
          <p className="mt-4 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  </section>
);

/* --------------------------------------------------------------- footer */

const Footer = () => (
  <footer className="bg-bark text-ivory">
    <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-16 text-center">
      <p className="eyebrow text-sand">Viví la aventura</p>
      <img src="img/logo-blanco.png" alt="Cabalgatas y Días de Campo" className="h-28 w-auto object-contain" />
      <div className="flex gap-4">
        {[
          { Icon: FaWhatsapp, url: whatsappLink(BOOK_MSG), label: "WhatsApp" },
          { Icon: FaInstagram, url: contact.instagram, label: "Instagram" },
          { Icon: FaFacebookF, url: contact.facebook, label: "Facebook" },
        ].map(({ Icon, url, label }) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 text-lg transition hover:-translate-y-1 hover:border-sand hover:bg-sand hover:text-bark"
          >
            <Icon />
          </a>
        ))}
      </div>
      <a href={contact.webPrincipal} className="text-sm text-sand underline-offset-4 hover:underline">
        Ver todas nuestras cabalgatas →
      </a>
      <p className="text-sm text-ivory/60">
        © {new Date().getFullYear()} Cabalgatas y Días de Campo · Alta Gracia, Córdoba, Argentina
      </p>
    </div>
  </footer>
);

/* ------------------------------------------------------------------ app */

const FloatingWhatsapp = () => (
  <a
    href={whatsappLink(BOOK_MSG)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escribinos por WhatsApp"
    className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-3xl text-white shadow-card transition hover:scale-110"
  >
    <FaWhatsapp />
  </a>
);

export default function App() {
  useReveal();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Intro />
        <Itinerary />
        <Videos />
        <Includes />
        <Gallery />
        <Book />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
