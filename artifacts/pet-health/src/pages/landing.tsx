import { useState, useEffect, useRef } from "react";
import { ArrowRight, Star, Shield, Clock, CheckCircle, ChevronDown, Menu, X, Stethoscope, Package, HeartPulse, Zap, Phone } from "lucide-react";
import { motion, useInView } from "framer-motion";

interface LandingProps {
  onStart: (category?: string) => void;
}

/* ── Shared fade-in animation ────────────────────────────── */
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Nav ─────────────────────────────────────────────────── */
function Nav({ onStart }: { onStart: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["Servicios", "Cómo funciona", "Para veterinarios"];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(5,12,7,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#22c55e] flex items-center justify-center">
            <span className="text-black font-bold text-sm font-serif italic">P</span>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">PawGuide</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href="#" className="text-sm text-white/60 hover:text-white transition-colors">{l}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onStart}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-black bg-[#22c55e] hover:bg-[#16a34a] transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Iniciar consulta
          </button>
          <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 px-6 py-4 space-y-3" style={{ background: "rgba(5,12,7,0.97)" }}>
          {links.map((l) => <a key={l} href="#" className="block text-white/70 py-1.5 text-sm">{l}</a>)}
          <button onClick={onStart} className="w-full mt-2 py-3 rounded-full text-sm font-semibold text-black bg-[#22c55e]">
            Iniciar consulta
          </button>
        </div>
      )}
    </header>
  );
}

/* ── Hero ────────────────────────────────────────────────── */
const CATEGORIES = [
  {
    id: "urgente",
    label: "Consulta Urgente",
    description: "Síntomas que preocupan hoy",
    image: "/hero-dog.png",
    tag: "Respuesta en minutos",
  },
  {
    id: "piel",
    label: "Dermatología & Piel",
    description: "Picazón, alergias, ronchas",
    image: "/hero-cat.png",
    tag: "Muy frecuente",
  },
  {
    id: "bienestar",
    label: "Bienestar & Prevención",
    description: "Controles, vacunas, desparasitación",
    image: "/service-consult.png",
    tag: "Recomendado mensual",
  },
  {
    id: "nutricion",
    label: "Nutrición & Productos",
    description: "Dieta, suplementos, peso ideal",
    image: "/service-products.png",
    tag: "Con entrega a domicilio",
  },
];

function Hero({ onStart }: { onStart: (cat: string) => void }) {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-end pt-16 pb-0"
      style={{ background: "linear-gradient(180deg, #050C07 0%, #060F0A 100%)" }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-20"
          style={{ background: "radial-gradient(ellipse, #22c55e 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-0 w-full">
        {/* Eyebrow */}
        <FadeIn delay={0.1}>
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-[#22c55e] text-[#22c55e]" />)}
            </div>
            <span className="text-white/50 text-sm">Más de 8,000 dueños en Perú confían en PawGuide</span>
          </div>
        </FadeIn>

        {/* Main headline */}
        <FadeIn delay={0.2}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-['DM_Serif_Display',serif] text-white leading-[0.95] tracking-tight mb-6 max-w-4xl">
            Salud veterinaria,<br />
            <span className="text-[#22c55e]">redefinida</span><br />
            para tu mascota.
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-white/50 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
            Orientación veterinaria profesional en línea — directa, sin salas de espera, guiada por IA y revisada por veterinarios certificados.
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="flex items-center gap-4 mb-14">
            <button
              onClick={() => onStart("")}
              className="flex items-center gap-2 px-7 py-4 rounded-full text-base font-semibold text-black bg-[#22c55e] hover:bg-[#16a34a] transition-all shadow-lg shadow-green-900/40 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
            >
              Iniciar consulta gratis
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-white/30 text-sm">Sin registro · Sin tarjeta</span>
          </div>
        </FadeIn>

        {/* Category cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {CATEGORIES.map((cat, i) => (
            <FadeIn key={cat.id} delay={0.45 + i * 0.08}>
              <button
                onClick={() => onStart(cat.id)}
                className="group relative overflow-hidden rounded-2xl text-left transition-all hover:scale-[1.02] hover:shadow-2xl"
                style={{ height: "280px" }}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)" }} />
                <div className="absolute top-3 left-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full text-white/80 backdrop-blur-md border border-white/10"
                    style={{ background: "rgba(0,0,0,0.4)" }}>
                    {cat.tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-semibold text-sm leading-tight mb-0.5">{cat.label}</p>
                  <p className="text-white/50 text-xs">{cat.description}</p>
                </div>
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:scale-110">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </button>
            </FadeIn>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="flex justify-center py-8">
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ChevronDown className="w-5 h-5 text-white/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Trust ticker ────────────────────────────────────────── */
const TRUST_ITEMS = [
  "Veterinarios certificados",
  "100% en línea",
  "Precios transparentes",
  "Disponible 24/7",
  "Entrega de productos",
  "Diagnóstico con IA",
  "Perú & Latinoamérica",
  "Sin filas · Sin esperas",
];

function TrustTicker() {
  return (
    <div
      className="border-y overflow-hidden py-4"
      style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(0,0,0,0.3)" }}
    >
      <div className="flex whitespace-nowrap" style={{ animation: "ticker 22s linear infinite" }}>
        {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-8 text-sm font-medium text-white/40">
            <span className="w-1 h-1 rounded-full bg-[#22c55e] shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Service section ─────────────────────────────────────── */
interface ServiceSectionProps {
  eyebrow: string;
  headline: string;
  body: string;
  features: string[];
  cta: string;
  image: string;
  reverse?: boolean;
  onStart: () => void;
  tag?: string;
}

function ServiceSection({ eyebrow, headline, body, features, cta, image, reverse, onStart, tag }: ServiceSectionProps) {
  return (
    <section className="border-b" style={{ borderColor: "rgba(255,255,255,0.06)", background: "#060F0A" }}>
      <div className={`max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
        {/* Text */}
        <FadeIn className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#22c55e]">{eyebrow}</span>
            {tag && (
              <div>
                <span className="inline-block text-xs px-3 py-1 rounded-full border border-white/10 text-white/40">{tag}</span>
              </div>
            )}
          </div>
          <h2 className="text-3xl md:text-4xl font-['DM_Serif_Display',serif] text-white leading-tight">{headline}</h2>
          <p className="text-white/50 leading-relaxed text-base">{body}</p>
          <ul className="space-y-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-[#22c55e] mt-0.5 shrink-0" />
                <span className="text-white/70 text-sm">{f}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-black bg-[#22c55e] hover:bg-[#16a34a] transition-all"
          >
            {cta}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </FadeIn>

        {/* Image */}
        <FadeIn delay={0.15}>
          <div className="relative rounded-2xl overflow-hidden" style={{ height: "520px" }}>
            <img src={image} alt={headline} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(6,15,10,0.4) 0%, transparent 60%)" }} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── How it works ────────────────────────────────────────── */
const STEPS = [
  {
    n: "01",
    icon: HeartPulse,
    title: "Describes los síntomas",
    body: "Cuéntanos qué pasa con tu mascota en 2 minutos. No necesitas saber medicina — solo descríbelo como se lo contarías a un amigo.",
  },
  {
    n: "02",
    icon: Zap,
    title: "La IA analiza y un veterinario revisa",
    body: "Nuestro sistema analiza los síntomas con IA entrenada en miles de casos, y un veterinario certificado valida el resultado.",
  },
  {
    n: "03",
    icon: Package,
    title: "Recibes tu plan personalizado",
    body: "Obtienes pasos concretos para hoy, un plan a mediano plazo, y productos recomendados — entregados en casa si los necesitas.",
  },
];

function HowItWorks({ onStart }: { onStart: () => void }) {
  return (
    <section className="border-b py-24" style={{ borderColor: "rgba(255,255,255,0.06)", background: "#060F0A" }}>
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-16 text-center">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#22c55e] block mb-3">Proceso</span>
          <h2 className="text-3xl md:text-5xl font-['DM_Serif_Display',serif] text-white">Así de simple</h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.06)" }}>
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <FadeIn key={step.n} delay={i * 0.1} className="p-10 space-y-5" style={{ background: "#060F0A" }}>
                <div className="flex items-center justify-between">
                  <span className="text-5xl font-['DM_Serif_Display',serif] text-white/10">{step.n}</span>
                  <div className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#22c55e]" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{step.body}</p>
              </FadeIn>
            );
          })}
        </div>
        <FadeIn delay={0.3} className="mt-10 text-center">
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-black bg-[#22c55e] hover:bg-[#16a34a] transition-all"
          >
            Empezar ahora — es gratis
            <ArrowRight className="w-4 h-4" />
          </button>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Testimonials ────────────────────────────────────────── */
const REVIEWS = [
  {
    name: "Claudia M.",
    location: "Lima, Perú",
    pet: "Luna — Golden Retriever, 4 años",
    text: "Mi perra llevaba días rascándose las orejas. Llené el formulario en 2 minutos y en menos de media hora ya tenía un plan claro. El veterinario que revisó fue súper específico, me recomendó el Malaseb y funcionó a la primera.",
    rating: 5,
  },
  {
    name: "Rodrigo V.",
    location: "Arequipa, Perú",
    pet: "Michi — Gato atigrado, 2 años",
    text: "Pensé que sería otra app genérica. Me sorprendió lo detallado que fue el análisis. Detectaron que probablemente era una alergia alimentaria, nos dieron un plan de eliminación que funcionó. Ahora lo uso mensualmente como control.",
    rating: 5,
  },
  {
    name: "Paola R.",
    location: "Trujillo, Perú",
    pet: "Max — Labrador, 6 años",
    text: "Max estaba renco de la pata y yo sin saber si llevarlo al veterinario o esperar. PawGuide me dijo exactamente qué observar, qué dar para el dolor (OTC) y cuándo sí necesitaba consulta presencial. Fue como hablar con un amigo veterinario.",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section className="border-b py-24" style={{ borderColor: "rgba(255,255,255,0.06)", background: "#060F0A" }}>
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#22c55e] block mb-3">Testimonios</span>
          <h2 className="text-3xl md:text-4xl font-['DM_Serif_Display',serif] text-white max-w-lg">Lo que dicen nuestros dueños</h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.1}>
              <div
                className="p-7 rounded-2xl h-full flex flex-col gap-5"
                style={{ background: "#0A1810", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-[#22c55e] text-[#22c55e]" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1">"{r.text}"</p>
                <div className="border-t pt-4" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                  <p className="text-white font-semibold text-sm">{r.name}</p>
                  <p className="text-white/30 text-xs mt-0.5">{r.pet}</p>
                  <p className="text-white/20 text-xs">{r.location}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Stats bar ───────────────────────────────────────────── */
const STATS = [
  { value: "8,000+", label: "Consultas atendidas" },
  { value: "4.9/5", label: "Satisfacción promedio" },
  { value: "< 3 min", label: "Tiempo de análisis" },
  { value: "100%", label: "Veterinarios certificados" },
];

function StatsBar() {
  return (
    <section className="border-b py-16" style={{ borderColor: "rgba(255,255,255,0.06)", background: "#08120C" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.08} className="text-center space-y-1">
              <p className="text-3xl md:text-4xl font-['DM_Serif_Display',serif] text-white">{s.value}</p>
              <p className="text-white/40 text-sm">{s.label}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Final CTA ───────────────────────────────────────────── */
function FinalCTA({ onStart }: { onStart: () => void }) {
  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{ background: "#060F0A" }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] opacity-15"
          style={{ background: "radial-gradient(ellipse, #22c55e, transparent 70%)", filter: "blur(60px)" }} />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-['DM_Serif_Display',serif] text-white leading-tight">
            Tu mascota merece la mejor atención. Empieza hoy.
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-white/40 text-lg">Sin registro. Sin tarjeta de crédito. Resultados en minutos.</p>
        </FadeIn>
        <FadeIn delay={0.2} className="flex items-center justify-center gap-4 flex-wrap">
          <button
            onClick={onStart}
            className="flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-black bg-[#22c55e] hover:bg-[#16a34a] transition-all shadow-xl shadow-green-900/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            Iniciar consulta gratuita
            <ArrowRight className="w-4 h-4" />
          </button>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="flex items-center justify-center gap-6 pt-2">
            {[Shield, Clock, Stethoscope].map((Icon, i) => (
              <div key={i} className="flex items-center gap-1.5 text-white/25 text-xs">
                <Icon className="w-3.5 h-3.5" />
                <span>{["100% seguro", "Respuesta rápida", "Vet certificado"][i]}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Footer ──────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: "rgba(255,255,255,0.06)", background: "#040A06" }}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#22c55e] flex items-center justify-center">
            <span className="text-black font-bold text-xs font-serif italic">P</span>
          </div>
          <span className="text-white/60 text-sm font-medium">PawGuide</span>
        </div>
        <p className="text-white/20 text-xs text-center">
          © 2025 PawGuide. Orientación veterinaria online. No sustituye una consulta presencial urgente.
        </p>
        <div className="flex items-center gap-4">
          {["Términos", "Privacidad", "Contacto"].map((l) => (
            <a key={l} href="#" className="text-white/25 text-xs hover:text-white/50 transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ── Main Landing ────────────────────────────────────────── */
export function Landing({ onStart }: LandingProps) {
  return (
    <div style={{ background: "#060F0A" }}>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <Nav onStart={() => onStart()} />
      <Hero onStart={onStart} />
      <TrustTicker />

      <ServiceSection
        eyebrow="Consulta veterinaria"
        tag="El servicio más solicitado"
        headline="Orientación veterinaria personalizada, sin salir de casa"
        body="Describe los síntomas de tu mascota y recibe un análisis completo basado en IA veterinaria, revisado por profesionales certificados. Pasos concretos para hoy mismo."
        features={[
          "Diagnóstico preliminar en menos de 3 minutos",
          "Plan de acción para hoy: qué hacer y qué evitar",
          "Nivel de riesgo claro: bajo, medio o alto",
          "Acceso al plan completo con recomendaciones de productos",
        ]}
        cta="Iniciar consulta"
        image="/service-consult.png"
        onStart={() => onStart("urgente")}
      />

      <ServiceSection
        eyebrow="Nutrición & Productos"
        headline="Los productos correctos, en el momento correcto"
        body="Nuestro sistema recomienda productos OTC específicos (marcas reales como Frontline, Malaseb, FortiFlora) con explicación clara de por qué y dónde conseguirlos."
        features={[
          "Recomendaciones de marcas reales, no genéricas",
          "Antipulgas, champús, suplementos, probióticos",
          "Farmacia veterinaria, tienda de mascotas o en línea",
          "Plan de uso para las próximas 2-6 semanas",
        ]}
        cta="Ver mi plan"
        image="/service-products.png"
        reverse
        onStart={() => onStart("nutricion")}
      />

      <StatsBar />
      <HowItWorks onStart={() => onStart()} />
      <Testimonials />
      <FinalCTA onStart={() => onStart()} />
      <Footer />
    </div>
  );
}
