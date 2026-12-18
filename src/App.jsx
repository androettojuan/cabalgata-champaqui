import { createContext, useContext, useEffect, useRef, useState } from "react";
import { FaWhatsapp, FaInstagram, FaStar } from "react-icons/fa";
import {
  HiArrowDown,
  HiBars3,
  HiXMark,
  HiCheck,
  HiMinus,
  HiPlus,
  HiPlay,
  HiOutlineEnvelope,
} from "react-icons/hi2";
import { site, languages, content, whatsappLink } from "./content.js";

/* ---------------------------------------------------------------- idioma */

const LangContext = createContext({ lang: "es", t: content.es, setLang: () => {} });
const useLang = () => useContext(LangContext);

// Orden: ?lang= en la URL, lo último que eligió la persona, idioma del navegador.
const initialLang = () => {
  const valid = (l) => (content[l] ? l : null);
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  let saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch {
    /* almacenamiento bloqueado: se sigue sin recordar el idioma */
  }
  return valid(fromUrl) || valid(saved) || valid(navigator.language?.slice(0, 2)) || "es";
};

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

// Isotipo provisorio: una Z (Zárate · Zamecnik) que también es sendero y cumbre.
const Mark = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
    <path
      d="M9 12h30L11 36h28"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M4 44l9-7 6 4 9-9 7 6 9-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
  </svg>
);

const Wordmark = ({ className = "" }) => (
  <span className={`flex items-center gap-2.5 ${className}`}>
    <Mark className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" />
    <span className="whitespace-nowrap font-display text-base font-semibold leading-none tracking-tight sm:text-xl">
      Champaquí <span className="italic font-normal">a caballo</span>
    </span>
  </span>
);

const Button = ({ href, children, variant = "primary", className = "", ...p }) => {
  const styles = {
    primary: "bg-brown text-ivory shadow-soft hover:bg-bark hover:-translate-y-0.5 hover:shadow-card",
    outline: "border border-ivory/70 text-ivory hover:bg-ivory hover:text-bark backdrop-blur-sm",
  };
  return (
    <a
      href={href}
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
    <h2 className={`text-4xl font-semibold sm:text-5xl ${light ? "text-ivory" : "text-bark"}`}>{title}</h2>
    {children && <p className={`mt-5 text-lg ${light ? "text-ivory/75" : "text-muted"}`}>{children}</p>}
  </div>
);

/* ---------------------------------------------------------------- navbar */

const anchors = ["#travesia", "#itinerario", "#equipo", "#incluye", "#preguntas"];

const LangSwitch = ({ solid }) => {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex rounded-full border p-0.5 text-xs font-semibold ${solid ? "border-sand" : "border-ivory/50"}`}>
      {languages.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={`rounded-full px-2.5 py-1 transition ${
            lang === l.code ? "bg-brown text-ivory" : solid ? "text-ink hover:text-brown" : "text-ivory hover:bg-ivory/15"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

const Navbar = () => {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;
  const links = t.nav.map((label, i) => ({ label, href: anchors[i] }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-ivory/90 shadow-soft backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" aria-label={site.brand} className={solid ? "text-bark" : "text-ivory"}>
          <Wordmark />
        </a>
        <div className="hidden items-center gap-6 xl:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-brown ${
                solid ? "text-ink" : "text-ivory"
              }`}
            >
              {l.label}
            </a>
          ))}
          <LangSwitch solid={solid} />
          <a
            href="#reservar"
            className="rounded-full bg-brown px-5 py-2 text-sm font-semibold text-ivory transition hover:bg-bark"
          >
            {t.book}
          </a>
        </div>
        <div className="flex items-center gap-3 xl:hidden">
          <LangSwitch solid={solid} />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
            className={`text-3xl ${solid ? "text-bark" : "text-ivory"}`}
          >
            {open ? <HiXMark /> : <HiBars3 />}
          </button>
        </div>
      </nav>
      <div
        className={`overflow-hidden transition-all duration-300 xl:hidden ${
          open ? "max-h-96 border-t border-sand/40" : "max-h-0"
        }`}
      >
        <div className="flex flex-col bg-ivory/95 px-6 py-2">
          {[...links, { label: t.book, href: "#reservar" }].map((l) => (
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
  const { t } = useLang();
  return (
    <section id="inicio" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bark">
      <img
        src="img/t/atardecer.jpg"
        alt=""
        fetchpriority="high"
        className="absolute inset-0 h-full w-full object-cover object-bottom"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bark/80 via-bark/45 to-bark/30" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-24 text-center text-ivory">
        <p className="eyebrow mb-6 text-sand">{t.hero.eyebrow}</p>
        <h1 className="text-6xl font-semibold leading-[1.02] drop-shadow-lg sm:text-7xl md:text-8xl">
          Champaquí
          <br />
          <span className="font-normal italic text-cream">a caballo</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ivory/85 sm:text-xl">{t.hero.sub}</p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button href="#reservar">{t.hero.cta}</Button>
          <Button href="#itinerario" variant="outline">
            {t.hero.cta2}
          </Button>
        </div>
      </div>

      <a
        href="#travesia"
        aria-label={t.nav[0]}
        className="absolute bottom-20 left-1/2 z-10 -translate-x-1/2 animate-bounce text-2xl text-ivory/80"
      >
        <HiArrowDown />
      </a>
    </section>
  );
};

/* ----------------------------------------------------------------- stats */

const Stats = () => {
  const { t } = useLang();
  const values = [site.days, site.nights, site.summit, site.group];
  return (
    <div className="relative z-20 mx-auto -mt-14 max-w-5xl px-5">
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl bg-ivory shadow-card md:grid-cols-4">
        {values.map((v, i) => (
          <div key={i} className="border-sand/30 px-4 py-7 text-center odd:border-r md:border-r md:last:border-0">
            <p className="font-display text-3xl font-semibold text-bark sm:text-4xl">{v}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{t.stats[i]}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Trust = () => {
  const { t } = useLang();
  const [rating, ...rest] = t.trust.map((s) =>
    s.replace("{n}", site.rating.count).replace("{y}", site.since)
  );
  return (
    <ul className="reveal mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-sm text-muted">
      <li className="flex items-center gap-1.5">
        <FaStar className="text-brown" />
        <strong className="text-bark">{site.rating.value}</strong> {rating}
      </li>
      {rest.map((s) => (
        <li key={s} className="flex items-center gap-2">
          <span className="h-1 w-1 rounded-full bg-sand" />
          {s}
        </li>
      ))}
    </ul>
  );
};

/* ---------------------------------------------------------------- intro */

const Intro = () => {
  const { t } = useLang();
  return (
    <section id="travesia" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal">
          <p className="eyebrow mb-4 text-brown">{t.intro.eyebrow}</p>
          <h2 className="text-4xl font-semibold leading-tight text-bark sm:text-5xl">{t.intro.title}</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {t.intro.p.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {t.intro.chips.map((c) => (
              <span key={c} className="rounded-full bg-cream px-4 py-2 text-sm font-medium text-bark">
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="reveal relative">
          <img
            src="img/t/mirador.jpg"
            alt=""
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
          />
          <img
            src="img/t/arroyo.jpg"
            alt=""
            className="absolute -bottom-10 -left-6 hidden aspect-square w-48 rounded-2xl border-8 border-ivory object-cover shadow-card sm:block"
          />
        </div>
      </div>

      {/* El recorrido en cuatro paradas */}
      <div className="reveal mt-24">
        <p className="eyebrow mb-8 text-center text-brown">{t.route.eyebrow}</p>
        <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
          <span className="absolute left-0 right-0 top-3 hidden h-px bg-sand md:block" aria-hidden />
          {t.route.stops.map((s, i) => (
            <li key={s.name} className="relative flex gap-4 md:block md:text-center">
              <span
                className={`relative z-10 mt-1 block h-6 w-6 shrink-0 rounded-full border-4 border-ivory md:mx-auto md:mt-0 ${
                  i === 2 ? "bg-bark ring-2 ring-bark" : "bg-brown"
                }`}
              />
              <div>
                <h3 className="text-2xl font-semibold text-bark md:mt-4">{s.name}</h3>
                <p className="mt-1 text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------ itinerary */

const Itinerary = () => {
  const { t } = useLang();
  const it = t.itinerary;
  return (
    <section id="itinerario" className="bg-cream/60 px-5 py-24 sm:px-8 sm:py-32">
      <SectionTitle eyebrow={it.eyebrow} title={it.title}>
        {it.sub}
      </SectionTitle>
      <ol className="relative mx-auto max-w-4xl">
        <span className="absolute bottom-6 left-7 top-6 w-px bg-sand sm:left-1/2" aria-hidden />
        {it.days.map((d, i) => (
          <li
            key={i}
            className={`reveal relative mb-10 flex gap-6 last:mb-0 sm:w-1/2 ${
              i % 2 ? "sm:ml-auto sm:pl-12" : "sm:flex-row-reverse sm:pr-12 sm:text-right"
            }`}
          >
            <div
              className={`relative z-10 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full font-display text-ivory shadow-soft sm:absolute sm:top-4 ${
                i % 2 ? "sm:-left-7" : "sm:-right-7"
              } ${d.highlight ? "bg-bark ring-4 ring-sand" : "bg-brown"}`}
            >
              <span className="text-[10px] uppercase leading-none tracking-widest">{it.day}</span>
              <span className="text-xl font-semibold leading-none">{i + 1}</span>
            </div>
            <div className={`flex-1 rounded-2xl p-6 shadow-soft ${d.highlight ? "bg-bark text-ivory" : "bg-ivory"}`}>
              {d.highlight && (
                <p className="eyebrow mb-2 text-sand">
                  {it.summit} · {site.summit}
                </p>
              )}
              <h3 className={`text-2xl font-semibold ${d.highlight ? "text-ivory" : "text-bark"}`}>{d.title}</h3>
              <p className={`mt-3 leading-relaxed ${d.highlight ? "text-ivory/80" : "text-muted"}`}>{d.text}</p>
              {d.sleep !== "—" && (
                <p
                  className={`mt-4 text-xs font-semibold uppercase tracking-widest ${
                    d.highlight ? "text-sand" : "text-brown"
                  }`}
                >
                  {it.night}: {d.sleep}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

/* --------------------------------------------------------------- lodges */

const Lodges = () => {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionTitle eyebrow={t.lodges.eyebrow} title={t.lodges.title}>
        {t.lodges.text}
      </SectionTitle>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {["puestera", "mesa", "puesto", "empanadas"].map((n) => (
          <img
            key={n}
            src={`img/t/${n}.jpg`}
            alt=""
            loading="lazy"
            className="reveal aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
          />
        ))}
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------- team */

const Team = () => {
  const { t } = useLang();
  return (
    <section id="equipo" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionTitle eyebrow={t.team.eyebrow} title={t.team.title}>
        {t.team.sub}
      </SectionTitle>
      <img
        src="img/t/baqueano.jpg"
        alt=""
        loading="lazy"
        className="reveal mb-10 aspect-[16/9] w-full rounded-3xl object-cover shadow-card md:aspect-[21/9]"
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {t.team.people.map((p) => (
          <article key={p.name} className="reveal rounded-3xl bg-ivory p-8 shadow-soft ring-1 ring-sand/30">
            {/* Sin retratos todavía: va la inicial. Reemplazar por <img> cuando estén las fotos. */}
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-bark font-display text-3xl text-cream">
              {p.name[0]}
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-bark">{p.name}</h3>
            <p className="eyebrow mt-2 text-brown">{p.role}</p>
            <p className="mt-4 leading-relaxed text-muted">{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------- herd */

const Herd = () => {
  const { t } = useLang();
  return (
    <section className="bg-cream/60 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <img
          src="img/t/burros.jpg"
          alt=""
          loading="lazy"
          className="reveal aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
        />
        <div className="reveal">
          <p className="eyebrow mb-4 text-brown">{t.herd.eyebrow}</p>
          <h2 className="text-4xl font-semibold leading-tight text-bark sm:text-5xl">{t.herd.title}</h2>
          <p className="mt-5 text-lg text-muted">{t.herd.text}</p>
          <dl className="mt-8 space-y-5">
            {t.herd.kinds.map((k) => (
              <div key={k.name} className="border-l-2 border-brown pl-5">
                <dt className="font-display text-xl font-semibold text-bark">{k.name}</dt>
                <dd className="text-muted">{k.text}</dd>
              </div>
            ))}
          </dl>
          <p className="eyebrow mb-3 mt-10 text-brown">{t.herd.names}</p>
          <div className="flex flex-wrap gap-2">
            {site.herdNames.map((n) => (
              <span key={n} className="rounded-full bg-ivory px-4 py-1.5 font-display text-lg italic text-bark shadow-soft">
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* --------------------------------------------------------------- videos */

const VideoCard = ({ src, title, wide = false }) => {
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
        className={`w-full cursor-pointer object-cover ${wide ? "aspect-video" : "aspect-[9/16]"}`}
      />
      {!playing && (
        <button
          onClick={toggle}
          className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-bark/85 via-transparent to-transparent p-6 text-ivory"
          aria-label={title}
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

const Videos = () => {
  const { t } = useLang();
  return (
    <section className="bg-bark px-5 py-24 sm:px-8 sm:py-32">
      <SectionTitle eyebrow={t.videos.eyebrow} title={t.videos.title} light>
        {t.videos.sub}
      </SectionTitle>
      <div className="mx-auto mb-6 grid max-w-7xl gap-6 md:grid-cols-3">
        {site.clips.map((src, i) => (
          <VideoCard key={src} src={src} title={t.videos.clipTitles[i]} wide />
        ))}
      </div>
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
        {site.videos.map((src, i) => (
          <VideoCard key={src} src={src} title={t.videos.titles[i]} />
        ))}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------- includes */

const List = ({ title, items, icon: Icon, tone }) => (
  <div className="reveal rounded-3xl bg-ivory p-8 shadow-soft ring-1 ring-sand/30">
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

const Includes = () => {
  const { t } = useLang();
  const inc = t.includes;
  return (
    <section id="incluye" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionTitle eyebrow={inc.eyebrow} title={inc.title}>
        {inc.sub}
      </SectionTitle>
      <div className="grid gap-6 lg:grid-cols-3">
        <List title={inc.yes.title} items={inc.yes.items} icon={HiCheck} tone="bg-brown text-ivory" />
        <List title={inc.no.title} items={inc.no.items} icon={HiMinus} tone="bg-sand-soft text-bark" />
        <List title={inc.req.title} items={inc.req.items} icon={HiPlus} tone="bg-cream text-brown" />
      </div>
    </section>
  );
};

/* -------------------------------------------------------------- gallery */

const Gallery = () => {
  const { t } = useLang();
  return (
    <section className="px-5 pb-24 sm:px-8 sm:pb-32">
      <SectionTitle eyebrow={t.gallery.eyebrow} title={t.gallery.title} />
      <div className="mx-auto grid max-w-7xl auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-4">
        {site.gallery.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            className={`reveal h-full w-full rounded-2xl object-cover shadow-soft transition duration-500 hover:scale-[1.02] ${
              i === 0 ? "col-span-2 row-span-2" : ""
            } ${i === 5 ? "md:col-span-2" : ""}`}
          />
        ))}
      </div>
    </section>
  );
};

/* ---------------------------------------------------------------- book */

const Book = () => {
  const { t, lang } = useLang();
  const b = t.booking;
  const [form, setForm] = useState({ name: "", people: "2", date: 0, exp: 0 });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const msg = b.msg({
    name: form.name,
    people: form.people,
    date: b.departures[form.date].date,
    exp: b.exps[form.exp],
  });

  const field =
    "w-full rounded-xl border border-sand/60 bg-ivory px-4 py-3 text-ink outline-none transition focus:border-brown focus:ring-2 focus:ring-brown/20";

  return (
    <section id="reservar" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <img src="img/portada.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-bark/85" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="reveal text-ivory">
          <p className="eyebrow mb-4 text-sand">{b.eyebrow}</p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{b.title}</h2>
          <div className="mt-8 space-y-3">
            {b.departures.map((d) => (
              <div
                key={d.date}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl border border-ivory/20 px-5 py-4"
              >
                <span className="font-display text-xl">{d.date}</span>
                <span className="text-sm text-sand">{d.status}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 font-display text-4xl font-semibold text-cream">{site.price ?? b.price}</p>
          <p className="mt-2 text-ivory/70">{b.note}</p>
        </div>

        <form
          className="reveal space-y-4 rounded-3xl bg-ivory p-7 shadow-card sm:p-9"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappLink(lang, msg), "_blank", "noopener");
          }}
        >
          <h3 className="text-2xl font-semibold text-bark">{b.formTitle}</h3>
          <p className="text-sm text-muted">{b.formSub}</p>
          <input className={field} placeholder={b.name} aria-label={b.name} value={form.name} onChange={set("name")} required />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-muted">
              {b.people}
              <select className={`${field} mt-1`} value={form.people} onChange={set("people")}>
                {[1, 2, 3, 4, 5, 6, b.more].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="text-sm text-muted">
              {b.exp}
              <select className={`${field} mt-1`} value={form.exp} onChange={set("exp")}>
                {b.exps.map((x, i) => (
                  <option key={x} value={i}>
                    {x}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block text-sm text-muted">
            {b.when}
            <select className={`${field} mt-1`} value={form.date} onChange={set("date")}>
              {b.departures.map((d, i) => (
                <option key={d.date} value={i}>
                  {d.date}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brown px-8 py-4 text-lg font-semibold text-ivory shadow-soft transition hover:-translate-y-0.5 hover:bg-bark"
          >
            <FaWhatsapp className="text-xl" /> {b.send}
          </button>
        </form>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ faq */

const Faq = () => {
  const { t } = useLang();
  return (
    <section id="preguntas" className="mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionTitle eyebrow={t.faq.eyebrow} title={t.faq.title} />
      <div className="space-y-3">
        {t.faq.items.map((f) => (
          <details key={f.q} className="reveal group rounded-2xl bg-ivory p-6 shadow-soft ring-1 ring-sand/30 open:bg-cream/60">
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
};

/* --------------------------------------------------------------- footer */

const Footer = () => {
  const { t } = useLang();
  const f = t.footer;
  const wa = [
    { label: f.es, ...site.whatsapp.es },
    { label: f.intl, ...site.whatsapp.intl },
  ];
  return (
    <footer className="bg-bark text-ivory">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-16 text-center">
        <Wordmark className="text-cream" />
        <p className="max-w-md text-ivory/75">
          {f.by}{" "}
          {site.partners.map((p, i) => (
            <span key={p.name}>
              {i > 0 && ` ${f.and} `}
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-sand underline-offset-4 hover:underline">
                {p.name}
              </a>
            </span>
          ))}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {wa.map((w) => (
            <a
              key={w.phone}
              href={`https://api.whatsapp.com/send?phone=${w.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-ivory/20 px-5 py-3 text-left transition hover:border-sand"
            >
              <FaWhatsapp className="text-2xl text-sand" />
              <span>
                <span className="block text-xs uppercase tracking-widest text-ivory/60">{w.label}</span>
                <span className="font-semibold">{w.display}</span>
              </span>
            </a>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ivory/80">
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-sand">
            <HiOutlineEnvelope className="text-lg" /> {site.email}
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sand">
            <FaInstagram className="text-lg" /> @champaquiacaballo
          </a>
        </div>
        <p className="text-sm text-ivory/50">
          © {new Date().getFullYear()} {site.brand} · {f.place}
        </p>
      </div>
    </footer>
  );
};

/* ------------------------------------------------------------------ app */

const FloatingWhatsapp = () => {
  const { t, lang } = useLang();
  return (
    <a
      href={whatsappLink(lang, t.booking.quick)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-3xl text-white shadow-card transition hover:scale-110"
    >
      <FaWhatsapp />
    </a>
  );
};

export default function App() {
  const [lang, setLangState] = useState(initialLang);
  const t = content[lang];

  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* sin almacenamiento: el idioma vale solo para esta visita */
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  useReveal();

  return (
    <LangContext.Provider value={{ lang, t, setLang }}>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Trust />
        <Intro />
        <Itinerary />
        <Lodges />
        <Team />
        <Herd />
        <Videos />
        <Includes />
        <Gallery />
        <Book />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </LangContext.Provider>
  );
}
