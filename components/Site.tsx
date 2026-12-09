"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent as RPE, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contact, nav, retreats, rooms, experiences, galleryA, galleryB } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const headerH = () => (document.querySelector(".hdr") as HTMLElement | null)?.offsetHeight ?? 0;

function go(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // A pinned section sits inside GSAP's pin-spacer: measure the spacer so the jump lands on the pin start.
  const box = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
  const top = id === "start" ? 0 : box.getBoundingClientRect().top + window.scrollY - headerH();
  window.scrollTo({ top: Math.round(top), behavior: "smooth" });
  history.replaceState(null, "", id === "start" ? "#" : `#${id}`);
}

function Tilt({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: RPE<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
    ref.current.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
    ref.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    ref.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}

function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const click = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    go(id);
  };
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <a href="#" className="logo" onClick={click("start")} aria-label="Prana Veda Bali – Start">
          <Image src="/img/logo-green.png" alt="Prana Veda Bali" width={720} height={501} priority quality={92} />
        </a>
        <nav className={`menu ${open ? "is-open" : ""}`} aria-label="Hauptmenü">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={click(n.id)} className={active === n.id ? "is-active" : ""}>
              {n.label}
            </a>
          ))}
          <a href="#kontakt" className="btn btn-solid menu-cta" onClick={click("kontakt")}>
            Jetzt buchen
          </a>
        </nav>
        <button className={`burger ${open ? "x" : ""}`} aria-label="Menü" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

const scenes = [
  { label: "Meerblick", src: "/img/hero-orig.webp", alt: "Pool und Meer im Prana Veda Sanctuary", pos: "35% 50%" },
  { label: "Yoga-Shala", src: "/img/shala-orig.webp", alt: "Yoga-Shala mit Blick ins Grüne", pos: "50% 50%" },
  { label: "Innenpool", src: "/img/inner-pool-orig.webp", alt: "Innenpool bei Kerzenlicht", pos: "50% 60%" },
];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [hold, setHold] = useState(false);
  const down = useRef<number | null>(null);
  const pick = (k: number) => {
    const n = (k + scenes.length) % scenes.length;
    if (n === cur) return;
    setPrev(cur);
    setCur(n);
  };
  useEffect(() => {
    if (hold) return;
    const t = window.setTimeout(() => {
      setPrev(cur);
      setCur((cur + 1) % scenes.length);
    }, 6000);
    return () => window.clearTimeout(t);
  }, [cur, hold]);
  const move = (e: RPE<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    ref.current.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const words = ["Breathe", "Relax", "Just be"];
  return (
    <section id="start" ref={ref} className="hero frame" onPointerMove={move}>
      <div className="wrap hero-split">
        <div className="hero-copy">
          <h1 className="hero-title" aria-label="Breathe, Relax, Just be">
            {words.map((w) => (
              <span className="line" key={w}>
                <span className="word">{w}</span>
              </span>
            ))}
          </h1>
          <p className="hero-sub" data-hero>
            Yoga- & Ayurveda-Retreat am Lavastrand im Norden Balis, mit Korallenriff und Delfinen vor der Tür.
          </p>
          <div className="hero-facts" data-hero>
            <span>
              <b>Samstag</b>Retreat-Start
            </span>
            <span>
              <b>ab 930 €</b>7 Nächte
            </span>
            <span>
              <b>★ 4,8</b>108 auf Google
            </span>
          </div>
          <div className="btns" data-hero>
            <a href="#retreats" className="btn btn-solid" onClick={(e) => (e.preventDefault(), go("retreats"))}>
              Retreats entdecken
            </a>
            <a href="#kontakt" className="btn btn-line" onClick={(e) => (e.preventDefault(), go("kontakt"))}>
              Anfrage senden
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div
            className={`hv-frame ${hold ? "is-hold" : ""}`}
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
            onPointerDown={(e) => (down.current = e.clientX)}
            onPointerUp={(e) => {
              if (down.current === null) return;
              const dx = e.clientX - down.current;
              if (Math.abs(dx) > 40) pick(cur + (dx < 0 ? 1 : -1));
              down.current = null;
            }}
          >
            <div className="hv-scenes">
              {scenes.map((sc, k) => (
                <div key={sc.src} className={`hv-scene ${k === cur ? "is-cur" : k === prev ? "is-prev" : ""}`}>
                  <Image src={sc.src} alt={sc.alt} fill priority={k === 0} unoptimized style={{ objectPosition: sc.pos }} draggable={false} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sanctuary() {
  const imgs = [
    { src: "/img/place-tl.webp", alt: "Garten mit Meerblick" },
    { src: "/img/place-tr.webp", alt: "Pool am Meer" },
    { src: "/img/place-bl.webp", alt: "Tropischer Garten" },
    { src: "/img/place-br.webp", alt: "Lavastrand" },
  ];
  return (
    <section id="sanctuary" className="frame sanct">
      <div className="wrap sanct-grid">
        <div className="sanct-copy" data-r>
          <h2>Ein Ort, der berührt</h2>
          <p>
            Seit 2010 ein kleines Refugium in Bondalem: tropischer Garten, Salzwasser-Pool, schwarzer Lavastrand. Deutschsprachige
            Retreatleitung, ein herzliches balinesisches Team.
          </p>
          <ul className="chips">
            <li>Permakultur-Garten seit 2014</li>
            <li>Solar-beheizter Pool</li>
            <li>Patenschaften seit 2006</li>
            <li>Tanzschule für Kinder</li>
          </ul>
          <div className="rating glass-light">
            <span className="r-num">4,8</span>
            <span className="r-stars" aria-hidden>
              ★★★★★
            </span>
            <span className="r-txt">108 Bewertungen auf Google</span>
          </div>
        </div>
        <div className="fan" data-fan>
          {imgs.map((im, i) => (
            <div key={im.src} className={`fan-slot fc-${i}`}>
              <Tilt className="fan-card" max={6}>
                <Image src={im.src} alt={im.alt} fill quality={92} sizes="(max-width: 900px) 90vw, 40vw" />
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Retreats() {
  return (
    <section id="retreats" className="frame retreats">
      <div className="wrap bento">
        <div className="bento-head" data-r>
          <h2>Retreats</h2>
          <p>Sieben Nächte, Start jeden Samstag – mit Yoga, Ayurveda und Zeit am Meer.</p>
          <div className="addons">
            <span>Detox-Programm für +150 € pro Woche</span>
            <span>Gruppenvermietung auf Anfrage</span>
          </div>
          <a href="#kontakt" className="btn btn-solid" onClick={(e) => (e.preventDefault(), go("kontakt"))}>
            Platz anfragen
          </a>
        </div>
        {retreats.map((r) => (
          <Tilt key={r.name} className={`tile ${r.wide ? "tile-wide" : ""}`} max={5}>
            <a
              href="#kontakt"
              className="tile-link"
              onClick={(e) => (e.preventDefault(), go("kontakt"))}
              aria-label={`${r.name} anfragen`}
            >
              <Image src={r.img} alt="" fill quality={92} sizes="(max-width: 900px) 150vw, 50vw" />
              <span className="tile-glare" />
              <span className="tile-cap glass">
                <strong>{r.name}</strong>
                <em>{r.meta}</em>
              </span>
            </a>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

function Rooms() {
  const [i, setI] = useState(0);
  const n = rooms.length;
  const start = useRef<number | null>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const idx = useRef(0);
  idx.current = i;

  // Desktop: the section holds while the carousel plays through every room, then releases to the next section.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      st.current = ScrollTrigger.create({
        trigger: "#zimmer",
        start: () => `top top+=${headerH()}`,
        end: () => `+=${(n - 1) * Math.round(window.innerHeight * 0.5)}`,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => setI(Math.min(n - 1, Math.round(self.progress * (n - 1)))),
        snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.5 }, delay: 0.08, ease: "power1.inOut" },
      });
      return () => {
        st.current = null;
      };
    });
    return () => mm.revert();
  }, [n]);

  const show = useCallback(
    (k: number) => {
      const t = st.current;
      if (!t) return setI(((k % n) + n) % n);
      const c = Math.max(0, Math.min(n - 1, k));
      window.scrollTo({ top: Math.round(t.start + ((t.end - t.start) * c) / (n - 1)), behavior: "smooth" });
    },
    [n]
  );
  const step = useCallback((d: number) => show(idx.current + d), [show]);
  const r = rooms[i];
  return (
    <section id="zimmer" className="frame rooms dark">
      <div className="wrap rooms-grid">
        <div className="rooms-copy" data-r>
          <h2>Zimmer & Verpflegung</h2>
          <p>Acht Zimmer in zwei Häusern, fast alle mit Blick aufs Meer. Vegetarische, vegane und ayurvedische Küche.</p>
          <div className="room-card glass-dark" aria-live="polite">
            <span className="rc-house">{r.house}</span>
            <strong className="rc-name" key={r.name}>
              {r.name}
            </strong>
            <div className="rc-facts">
              <span>{r.guests} {r.guests === 1 ? "Person" : "Personen"}</span>
              <span>{r.size}</span>
              <span>{r.extra}</span>
            </div>
          </div>
          <div className="rc-nav">
            <button onClick={() => step(-1)} aria-label="Vorheriges Zimmer">
              ←
            </button>
            <div className="rc-dots">
              {rooms.map((x, k) => (
                <button key={x.name} className={k === i ? "on" : ""} onClick={() => show(k)} aria-label={x.name} />
              ))}
            </div>
            <button onClick={() => step(1)} aria-label="Nächstes Zimmer">
              →
            </button>
          </div>
        </div>
        <div
          className="cover"
          onPointerDown={(e) => (start.current = e.clientX)}
          onPointerUp={(e) => {
            if (start.current === null) return;
            const dx = e.clientX - start.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            start.current = null;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          tabIndex={0}
          aria-label="Zimmer-Karussell"
        >
          {rooms.map((x, k) => {
            const d = k - i;
            const a = Math.abs(d);
            return (
              <button
                key={x.name}
                className="cv-card"
                onClick={() => show(k)}
                aria-label={x.name}
                style={{
                  transform: `translate(-50%, -50%) translateX(${d * 46}%) translateZ(${-a * 180}px) rotateY(${-d * 32}deg)`,
                  opacity: a > 2 ? 0 : 1 - a * 0.18,
                  zIndex: 10 - a,
                  pointerEvents: a > 2 ? "none" : "auto",
                }}
              >
                <Image src={x.img} alt={`Zimmer ${x.name}`} fill quality={92} sizes="(max-width: 900px) 120vw, 70vw" draggable={false} />
                <span className="cv-name">{x.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Erleben() {
  const [a, setA] = useState(0);
  return (
    <section id="erleben" className="frame erleben">
      <div className="wrap erl-grid">
        <div className="erl-copy" data-r>
          <h2>Yoga, Ayurveda & Aqua Healing</h2>
          <p>Ein ruhiger Rhythmus aus Praxis, Behandlungen und Natur – geführt von erfahrenen deutschsprachigen Lehrerinnen.</p>
          <a href="#retreats" className="btn btn-line" onClick={(e) => (e.preventDefault(), go("retreats"))}>
            Zu den Retreats
          </a>
        </div>
        <div className="acc">
          {experiences.map((x, k) => (
            <button
              key={x.title}
              className={`acc-p ${k === a ? "on" : ""}`}
              onMouseEnter={() => setA(k)}
              onFocus={() => setA(k)}
              onClick={() => setA(k)}
              aria-expanded={k === a}
            >
              <Image src={x.img} alt="" fill quality={92} sizes="(max-width: 900px) 200vw, 60vw" />
              <span className="acc-shade" />
              <span className="acc-v">{x.title}</span>
              <span className="acc-cap">
                <strong>{x.title}</strong>
                <em>{x.text}</em>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Kulinarik() {
  return (
    <section id="kulinarik" className="frame kul">
      <div className="wrap kul-grid">
        <div className="kul-big" data-par>
          <div className="par-in">
            <Image src="/img/food-2.webp" alt="Frisch gekochtes Essen" fill quality={92} sizes="(max-width: 900px) 200vw, 95vw" />
          </div>
        </div>
        <div className="kul-copy" data-r>
          <h2>Aus Garten & Küche</h2>
          <p>
            Vegetarisch, vegan oder ayurvedisch – mit Gemüse und Kräutern aus dem eigenen Permakultur-Garten. Wasser, Tee und Kaffee
            sind inklusive.
          </p>
          <div className="book glass-light">
            <strong>Prana Veda Kochbuch</strong>
            <span>Unsere Lieblingsrezepte – erhältlich auf Anfrage.</span>
          </div>
        </div>
        <Tilt className="kul-s kul-a" max={6}>
          <Image src="/img/food.webp" alt="Ayurvedisches Frühstück" fill quality={92} sizes="(max-width: 900px) 120vw, 40vw" />
        </Tilt>
        <Tilt className="kul-s kul-b" max={6}>
          <Image src="/img/garden.webp" alt="Permakultur-Garten" fill quality={92} sizes="(max-width: 900px) 70vw, 36vw" />
        </Tilt>
        <Tilt className="kul-s kul-c" max={6}>
          <Image src="/img/food-4.webp" alt="Pancakes mit Früchten" fill quality={92} sizes="(max-width: 900px) 70vw, 36vw" />
        </Tilt>
      </div>
    </section>
  );
}

function Galerie({ onOpen }: { onOpen: (s: string) => void }) {
  const row = (list: string[], cls: string) => (
    <div className={`g-row ${cls}`}>
      {[...list, ...list.slice(0, 3)].map((s, k) => (
        <button key={s + k} className="g-item" onClick={() => onOpen(s)} aria-label="Bild vergrößern">
          <Image src={s} alt="" fill quality={92} sizes="(max-width: 900px) 90vw, 40vw" />
        </button>
      ))}
    </div>
  );
  return (
    <section id="galerie" className="frame gal">
      <div className="wrap gal-head" data-r>
        <h2>Galerie</h2>
        <p>Garten, Pool, Riff und das Leben im Dorf Bondalem.</p>
      </div>
      <div className="g-rows">
        {row(galleryA, "g-a")}
        {row(galleryB, "g-b")}
      </div>
    </section>
  );
}

function Kontakt() {
  return (
    <section id="kontakt" className="kontakt">
      <div className="wrap k-grid">
        <div className="k-media">
          <Image src="/img/entrance.webp" alt="Eingang des Prana Veda Sanctuary" fill quality={92} sizes="(max-width: 900px) 150vw, 60vw" />
          <div className="k-arrive glass">
            <strong>Anreise</strong>
            <span>Samstag 14–16 Uhr, Check-in 17 Uhr</span>
            <span>Transfer Flughafen 60 € pro Fahrt</span>
          </div>
        </div>
        <div className="k-copy" data-r>
          <h2>Kontakt & Anreise</h2>
          <address>
            {contact.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <div className="k-lines">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div className="btns">
            <a className="btn btn-solid" href={contact.whatsappHref} target="_blank" rel="noopener">
              WhatsApp schreiben
            </a>
            <a className="btn btn-line" href={contact.maps} target="_blank" rel="noopener">
              Route planen
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <footer ref={ref} className="ftr">
      <div className="wrap ftr-in">
        <a href="#" className="ftr-logo" onClick={(e) => (e.preventDefault(), go("start"))} aria-label="Nach oben">
          <Image src="/img/logo-white.png" alt="Prana Veda Bali" width={720} height={501} quality={92} />
        </a>
        <nav className="ftr-nav" aria-label="Footer">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => (e.preventDefault(), go(n.id))}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ftr-side">
          <div className="ftr-social">
            {contact.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener">
                {s.label}
              </a>
            ))}
          </div>
          <span className="ftr-copy">© 2026 Prana Veda Bali</span>
        </div>
      </div>
    </footer>
  );
}

export default function Site() {
  const [active, setActive] = useState("");
  const [lb, setLb] = useState<string | null>(null);

  useEffect(() => {
    const ids = ["start", ...nav.map((n) => n.id)];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id === "start" ? "" : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!lb) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setLb(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [lb]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-title .word", { yPercent: 115, rotateX: -70, transformOrigin: "50% 100%", transformPerspective: 800, duration: 1.2, ease: "power4.out", stagger: 0.14, delay: 0.1 });
      gsap.from("[data-hero]", { y: 40, opacity: 0, rotateX: 20, transformPerspective: 1000, duration: 1, ease: "power3.out", delay: 0.55, clearProps: "transform,opacity" });
      gsap.from(".hv-frame", { clipPath: "inset(0% 0% 0% 100% round 28px)", duration: 1.4, ease: "expo.inOut", delay: 0.05 });
      gsap.from(".hv-scenes", { scale: 1.2, duration: 1.8, ease: "expo.out", delay: 0.05, clearProps: "transform" });

      gsap.utils.toArray<HTMLElement>("[data-r]").forEach((el) => {
        gsap.from(el.children, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      const fanFrom = [
        { x: "42%", y: "38%", rotate: -9 },
        { x: "-40%", y: "36%", rotate: 7 },
        { x: "44%", y: "-34%", rotate: 5 },
        { x: "-42%", y: "-36%", rotate: -6 },
      ];
      gsap.utils.toArray<HTMLElement>(".fan-slot").forEach((el, k) => {
        gsap.from(el, {
          ...fanFrom[k],
          scale: 0.86,
          rotateY: k % 2 ? -25 : 25,
          transformPerspective: 1200,
          duration: 1.3,
          delay: k * 0.06,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: { trigger: "#sanctuary", start: "top 70%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".tile").forEach((el, k) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          rotateX: 14,
          transformPerspective: 900,
          duration: 0.7,
          ease: "power3.out",
          delay: (k % 4) * 0.07,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      gsap.from(".cv-card", {
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        scrollTrigger: { trigger: "#zimmer", start: "top 75%", once: true },
      });

      gsap.from(".acc-p", {
        y: 50,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "#erleben", start: "top 75%", once: true },
      });

      gsap.fromTo(
        ".par-in",
        { yPercent: -7 },
        { yPercent: 7, ease: "none", scrollTrigger: { trigger: "#kulinarik", start: "top bottom", end: "bottom top", scrub: true } }
      );
      gsap.from(".kul-s", {
        scale: 0.8,
        opacity: 0,
        rotate: (k: number) => [-6, 5, -4][k],
        duration: 0.8,
        ease: "back.out(1.4)",
        stagger: 0.1,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#kulinarik", start: "top 70%", once: true },
      });

      gsap.fromTo(".g-a", { xPercent: 0 }, { xPercent: -22, ease: "none", scrollTrigger: { trigger: "#galerie", start: "top bottom", end: "bottom top", scrub: 0.5 } });
      gsap.fromTo(".g-b", { xPercent: -22 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: "#galerie", start: "top bottom", end: "bottom top", scrub: 0.5 } });

      gsap.from(".k-media", {
        clipPath: "inset(12% 12% 12% 12% round 18px)",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: "#kontakt", start: "top 80%", once: true },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    if (location.hash.length > 1) setTimeout(() => go(location.hash.slice(1)), 120);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return (
    <>
      <Header active={active} />
      <main>
        <Hero />
        <Sanctuary />
        <Retreats />
        <Rooms />
        <Erleben />
        <Kulinarik />
        <Galerie onOpen={setLb} />
        <Kontakt />
      </main>
      <Footer />
      {lb && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setLb(null)}>
          <div className="lb-img">
            <Image src={lb} alt="" fill quality={92} sizes="90vw" />
          </div>
          <button className="lb-x" aria-label="Schließen">
            ×
          </button>
        </div>
      )}
    </>
  );
}
