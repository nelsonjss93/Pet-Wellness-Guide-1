import { useState, useEffect, useRef, useCallback } from "react";
import { detectCountryCode } from "@/lib/country-detect";
import {
  ArrowRight, Star, Shield, Clock, CheckCircle, ChevronDown,
  Menu, X, Stethoscope, Package, HeartPulse, Zap, Sparkles, Leaf,
  Phone, MapPin, Building2
} from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface LandingProps {
  onStart: (category?: string) => void;
}

/* ── Tokens de color ─────────────────────────────────────── */
const C = {
  bg:          "#FAFAF7",        // crema cálido
  bgMint:      "#F2FAF4",        // menta muy pálido
  bgPeach:     "#FEF6F0",        // durazno muy pálido
  bgLavender:  "#F5F2FB",        // lavanda muy pálido
  bgSky:       "#F0F7FE",        // azul cielo pálido
  bgAmber:     "#FEF9EC",        // ámbar muy pálido
  primary:     "#4A9B5F",        // verde salvia
  primaryHov:  "#3A7D4B",        // verde salvia oscuro
  primaryPale: "#E8F5EC",        // verde salvia pálido
  coral:       "#F07B52",        // coral cálido
  coralPale:   "#FDEEE8",        // coral pálido
  lavender:    "#9B8DC4",        // lavanda suave
  lavPale:     "#EEEAF8",        // lavanda pálida
  sky:         "#5BAED6",        // azul cielo
  skyPale:     "#E8F4FC",        // azul cielo pálido
  amber:       "#D4942A",        // ámbar
  amberPale:   "#FEF3D7",        // ámbar pálido
  text:        "#1A2B1D",        // texto principal (bosque oscuro)
  textMed:     "#4A6350",        // texto medio
  textLight:   "#8BA08D",        // texto claro
  border:      "rgba(74,155,95,0.12)",
  shadow:      "0 4px 24px rgba(26,43,29,0.07)",
  shadowLg:    "0 12px 48px rgba(26,43,29,0.12)",
};

/* ── Fade-in animation ───────────────────────────────────── */
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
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
        background: scrolled ? "rgba(250,250,247,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? `1px solid ${C.border}` : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(26,43,29,0.06)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: C.primary }}>
            <span className="text-white font-bold text-sm font-serif italic">P</span>
          </div>
          <span className="font-bold text-lg tracking-tight" style={{ color: C.text }}>PawGuide</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href="#" className="text-sm font-medium transition-colors hover:opacity-80" style={{ color: C.textMed }}>{l}</a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={onStart}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: C.primary, boxShadow: "0 4px 16px rgba(74,155,95,0.35)" }}
          >
            Iniciar consulta
          </button>
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} style={{ color: C.text }}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t px-6 py-4 space-y-3" style={{ borderColor: C.border, background: "rgba(250,250,247,0.98)" }}>
          {links.map((l) => <a key={l} href="#" className="block py-1.5 text-sm" style={{ color: C.textMed }}>{l}</a>)}
          <button onClick={onStart} className="w-full mt-2 py-3 rounded-full text-sm font-semibold text-white" style={{ background: C.primary }}>
            Iniciar consulta
          </button>
        </div>
      )}
    </header>
  );
}

/* ── Hero ────────────────────────────────────────────────── */
const ROTATING_SYMPTOMS = [
  { text: "vomitó esta mañana",         pet: "Tu perro",   color: C.coral },
  { text: "no quiere comer desde ayer", pet: "Tu gata",    color: C.amber },
  { text: "se rasca sin parar",         pet: "Tu perro",   color: C.sky   },
  { text: "tiene el ojo rojo",          pet: "Tu gato",    color: C.lavender },
  { text: "está decaída y quieta",      pet: "Tu mascota", color: C.primary },
  { text: "cojea y no sabes por qué",   pet: "Tu perro",   color: C.coral },
  { text: "estornuda con frecuencia",   pet: "Tu gata",    color: C.amber },
  { text: "tiene la piel irritada",     pet: "Tu perro",   color: C.sky   },
];

const CATEGORIES = [
  { id: "urgente", label: "Consulta Urgente", description: "Síntomas que preocupan hoy", image: "/hero-dog.png", tag: "Rápido", accent: C.coral, accentPale: C.coralPale },
  { id: "piel", label: "Dermatología & Piel", description: "Picazón, alergias, ronchas", image: "/hero-cat.png", tag: "Muy frecuente", accent: C.lavender, accentPale: C.lavPale },
  { id: "bienestar", label: "Bienestar & Prevención", description: "Controles, vacunas, desparasitación", image: "/service-consult.png", tag: "Recomendado", accent: C.primary, accentPale: C.primaryPale },
  { id: "nutricion", label: "Nutrición & Productos", description: "Dieta, suplementos, peso ideal", image: "/service-products.png", tag: "Por tu país", accent: C.amber, accentPale: C.amberPale },
];

function Hero({ onStart }: { onStart: (cat: string) => void }) {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % ROTATING_SYMPTOMS.length);
        setVisible(true);
      }, 350);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const current = ROTATING_SYMPTOMS[idx];

  return (
    <section
      className="relative flex flex-col md:flex-row"
      style={{
        minHeight: "100dvh",
        paddingTop: "64px", // nav height
        background: `linear-gradient(150deg, ${C.bgMint} 0%, ${C.bg} 60%, ${C.bgPeach} 100%)`,
      }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-30"
          style={{ background: `radial-gradient(ellipse, ${C.coralPale}, transparent 70%)`, filter: "blur(80px)" }} />
        <div className="absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full opacity-40"
          style={{ background: `radial-gradient(ellipse, ${C.primaryPale}, transparent 70%)`, filter: "blur(60px)" }} />
      </div>

      {/* ─── Left column: text ─────────────────────────────── */}
      <div className="relative z-10 flex flex-col justify-center px-6 md:px-14 pt-8 pb-6 md:py-0 w-full md:w-[45%] shrink-0">
        {/* Stars badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2 mb-5"
        >
          <div className="flex">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5" style={{ fill: C.amber, color: C.amber }} />)}
          </div>
          <span className="text-sm font-medium" style={{ color: C.textMed }}>+25,000 dueños en Latinoamérica</span>
        </motion.div>

        {/* Headline — rotating symptom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5"
        >
          <h1
            className="font-['DM_Serif_Display',serif] leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 4.2vw, 4rem)", color: C.text }}
          >
            {/* Rotating pet + symptom line */}
            <span
              className="block transition-all duration-300"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(-10px)",
                color: current.color,
              }}
            >
              {current.pet}
            </span>
            <span
              className="block transition-all duration-300 italic"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(-8px)",
                color: current.color,
                transitionDelay: visible ? "40ms" : "0ms",
              }}
            >
              {current.text}.
            </span>
            {/* Fixed bottom line */}
            <span className="block mt-1" style={{ color: C.text, fontStyle: "normal" }}>
              ¿Es urgente?
            </span>
          </h1>

          {/* Symptom dots indicator */}
          <div className="flex items-center gap-1.5 mt-3">
            {ROTATING_SYMPTOMS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setVisible(false); setTimeout(() => { setIdx(i); setVisible(true); }, 200); }}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === idx ? "20px" : "6px",
                  height: "6px",
                  background: i === idx ? current.color : C.border,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="text-base leading-relaxed mb-7 max-w-sm"
          style={{ color: C.textMed }}
        >
          Describe los síntomas y en minutos tienes un plan clínico completo: qué está pasando, qué hacer hoy y si necesitas ir al veterinario.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="flex items-center gap-3 flex-wrap"
        >
          <button
            onClick={() => onStart("")}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-[1.03] active:scale-[0.97]"
            style={{ background: C.primary, boxShadow: "0 8px 28px rgba(74,155,95,0.38)" }}
          >
            Iniciar consulta gratis
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-xs" style={{ color: C.textLight }}>Sin registro · Sin tarjeta</span>
        </motion.div>

        {/* Scroll hint (desktop) */}
        <motion.div
          className="hidden md:flex items-center gap-2 mt-10"
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-4 h-4" style={{ color: C.textLight }} />
          <span className="text-xs" style={{ color: C.textLight }}>Conoce todos los servicios</span>
        </motion.div>
      </div>

      {/* ─── Right column: 2x2 photo grid ──────────────────── */}
      <div className="hidden md:grid grid-cols-2 gap-2.5 flex-1 p-2.5 pl-0">
        {CATEGORIES.map((cat, i) => (
          <motion.button
            key={cat.id}
            onClick={() => onStart(cat.id)}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.28 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden text-left"
            style={{
              borderRadius: i === 0 ? "20px 8px 8px 8px" : i === 1 ? "8px 20px 8px 8px" : i === 2 ? "8px 8px 8px 20px" : "8px 8px 20px 8px",
              boxShadow: C.shadow,
            }}
          >
            {/* Photo */}
            <img
              src={cat.image}
              alt={cat.label}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{ background: "linear-gradient(to top, rgba(10,25,15,0.80) 0%, rgba(10,25,15,0.1) 50%, transparent 100%)" }}
            />
            {/* Hover tint */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `${cat.accent}18` }}
            />

            {/* Tag pill */}
            <div className="absolute top-3.5 left-3.5">
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm"
                style={{ background: cat.accentPale, color: cat.accent }}
              >
                {cat.tag}
              </span>
            </div>

            {/* Arrow on hover */}
            <motion.div
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.9)" }}
              initial={{ opacity: 0, scale: 0.7 }}
              whileHover={{ opacity: 1, scale: 1 }}
            >
              <ArrowRight className="w-3.5 h-3.5" style={{ color: cat.accent }} />
            </motion.div>

            {/* Bottom text */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white font-semibold text-sm leading-tight mb-0.5">{cat.label}</p>
              <p className="text-white/60 text-xs">{cat.description}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* ─── Mobile: 2x2 grid flowing below text ──────────── */}
      <div className="md:hidden grid grid-cols-2 gap-2.5 px-4 pb-8 w-full">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onStart(cat.id)}
            className="group relative overflow-hidden rounded-2xl text-left"
            style={{ height: "160px", boxShadow: C.shadow }}
          >
            <img
              src={cat.image}
              alt={cat.label}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,25,15,0.82) 0%, rgba(10,25,15,0.05) 55%, transparent 100%)" }} />
            {/* Tag */}
            <div className="absolute top-2.5 left-2.5">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: cat.accentPale, color: cat.accent }}>
                {cat.tag}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <p className="text-white font-semibold text-xs leading-tight mb-0.5">{cat.label}</p>
              <p className="text-white/55 text-[10px]">{cat.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ── Trust ticker ────────────────────────────────────────── */
const TRUST_ITEMS = [
  "Protocolo clínico especializado",
  "100% en línea",
  "Precios transparentes",
  "Disponible 24/7",
  "Productos localizados para tu país",
  "Análisis avanzado de síntomas",
  "Toda Latinoamérica",
  "Sin filas · Sin esperas",
];

function TrustTicker() {
  return (
    <div
      className="border-y overflow-hidden py-4"
      style={{ borderColor: C.border, background: C.primaryPale }}
    >
      <div className="flex whitespace-nowrap" style={{ animation: "ticker 22s linear infinite" }}>
        {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-8 text-sm font-semibold" style={{ color: C.primary }}>
            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: C.coral }} />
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
  eyebrowColor?: string;
  headline: string;
  body: string;
  features: string[];
  featureColor?: string;
  cta: string;
  ctaColor?: string;
  image: string;
  reverse?: boolean;
  bg?: string;
  onStart: () => void;
  pillText?: string;
  pillColor?: string;
  pillBg?: string;
}

function ServiceSection({
  eyebrow, eyebrowColor = C.primary, headline, body, features, featureColor = C.primary,
  cta, ctaColor = C.primary, image, reverse, bg = C.bg, onStart,
  pillText, pillColor = C.textLight, pillBg = C.primaryPale,
}: ServiceSectionProps) {
  return (
    <section className="border-b" style={{ borderColor: C.border, background: bg }}>
      <div className={`max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
        <FadeIn className="space-y-7">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: eyebrowColor }}>{eyebrow}</span>
            {pillText && (
              <div>
                <span className="inline-block text-xs font-medium px-3 py-1 rounded-full" style={{ background: pillBg, color: pillColor }}>{pillText}</span>
              </div>
            )}
          </div>
          <h2 className="text-3xl md:text-[2.6rem] font-['DM_Serif_Display',serif] leading-tight" style={{ color: C.text }}>{headline}</h2>
          <p className="leading-relaxed" style={{ color: C.textMed }}>{body}</p>
          <ul className="space-y-3.5">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: featureColor + "20" }}>
                  <CheckCircle className="w-3 h-3" style={{ color: featureColor }} />
                </div>
                <span className="text-sm leading-snug" style={{ color: C.textMed }}>{f}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: ctaColor, boxShadow: `0 6px 24px ${ctaColor}44` }}
          >
            {cta}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="relative rounded-3xl overflow-hidden" style={{ height: "540px", boxShadow: C.shadowLg }}>
            <img src={image} alt={headline} className="w-full h-full object-cover" />
            {/* Subtle overlay */}
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${bg}33 0%, transparent 50%)` }} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Stats bar ───────────────────────────────────────────── */
const STATS = [
  { value: "25,000+", label: "Consultas en Latinoamérica", color: C.primary },
  { value: "4.9 / 5", label: "Satisfacción promedio", color: C.coral },
  { value: "< 3 min", label: "Tiempo de análisis", color: C.lavender },
  { value: "100%", label: "Casos con plan de acción", color: C.amber },
];

function StatsBar() {
  return (
    <section className="border-b py-16" style={{ borderColor: C.border, background: "white" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x" style={{ borderColor: C.border }}>
          {STATS.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.08} className="text-center px-8 py-4 space-y-1.5">
              <p className="text-4xl font-['DM_Serif_Display',serif]" style={{ color: s.color }}>{s.value}</p>
              <p className="text-sm" style={{ color: C.textLight }}>{s.label}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Vitamins & Supplements ─────────────────────────────── */
const SUPPLEMENTS = [
  {
    icon: "🐟",
    name: "Omega-3 / Aceite de salmón",
    forPets: "Perros y gatos",
    benefit: "Mejora el pelo, reduce la inflamación de piel, apoya articulaciones y sistema inmune.",
    brands: "Zesty Paws Omega Bites, Nordic Naturals, genérico de aceite de salmón",
    color: C.sky,
    bg: C.bgSky,
    safe: "Seguro como suplemento diario",
  },
  {
    icon: "🦠",
    name: "Probiótico digestivo",
    forPets: "Perros y gatos",
    benefit: "Restaura la flora intestinal, alivia diarrea leve, reduce gases y mejora la digestión general.",
    brands: "FortiFlora (Purina), Florentero, Proviable, Pro-Kolin",
    color: C.primary,
    bg: C.bgMint,
    safe: "Especialmente útil post-antibióticos",
  },
  {
    icon: "✨",
    name: "Biotina + Zinc (pelo y piel)",
    forPets: "Perros principalmente",
    benefit: "Fortalece el manto, reduce pelada excesiva y mejora la condición de la piel en cuadros de alergia.",
    brands: "Nutrivet Biotin, Virbac Nutriderma, Bio-Groom Biotin",
    color: C.lavender,
    bg: C.bgLavender,
    safe: "Suplemento OTC sin contraindicaciones comunes",
  },
  {
    icon: "🦴",
    name: "Glucosamina + Condroitina",
    forPets: "Perros adultos y senior",
    benefit: "Protege el cartílago articular, reduce rigidez y dolor en displasia de cadera o artritis.",
    brands: "Cosequin DS, Movoflex, VetRI Flex, Artroflex Vet",
    color: C.coral,
    bg: C.bgPeach,
    safe: "Especialmente recomendado en razas grandes",
  },
  {
    icon: "💊",
    name: "Multivitamínico completo",
    forPets: "Perros y gatos",
    benefit: "Complemento nutricional general para mascotas con dieta casera, anemia leve o recuperación.",
    brands: "Vitapet, NutriVet Multi, Vigoral, Beaphar Multivit",
    color: C.amber,
    bg: C.bgAmber,
    safe: "Consulta dosis según el peso",
  },
];

function VitaminsSection({ onStart }: { onStart: () => void }) {
  // Use browser timezone — works behind proxies, no API call needed
  const country = detectCountryCode();

  const ML_DOMAINS: Record<string, string> = {
    PE: "mercadolibre.com.pe", MX: "mercadolibre.com.mx", AR: "mercadolibre.com.ar",
    CO: "mercadolibre.com.co", CL: "mercadolibre.cl",    EC: "mercadolibre.com.ec",
    UY: "mercadolibre.com.uy", BO: "mercadolibre.com.bo",
  };
  const mlDomain = ML_DOMAINS[country] ?? "mercadolibre.com";

  return (
    <section className="border-b py-24" style={{ borderColor: C.border, background: "white" }}>
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-14 text-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase block mb-3" style={{ color: C.sky }}>Bienestar preventivo</span>
          <h2 className="text-3xl md:text-5xl font-['DM_Serif_Display',serif] mb-4" style={{ color: C.text }}>
            Suplementos seguros para tu mascota
          </h2>
          <p className="text-base max-w-lg mx-auto leading-relaxed" style={{ color: C.textMed }}>
            Vitaminas y suplementos OTC respaldados por veterinarios, sin contraindicaciones con el manejo habitual. Puedes usarlos preventivamente o como apoyo al tratamiento.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUPPLEMENTS.map((s, i) => {
            const mlUrl = `https://www.${mlDomain}/jm/search?as_word=${encodeURIComponent(s.name)}&utm_source=pawguide`;
            return (
              <FadeIn key={s.name} delay={i * 0.08}>
                <div
                  className="p-6 rounded-2xl space-y-4 h-full flex flex-col"
                  style={{ background: s.bg, border: `1px solid ${s.color}22` }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-3xl leading-none">{s.icon}</span>
                    <span
                      className="text-[9px] font-bold px-2.5 py-1 rounded-full tracking-wide"
                      style={{ background: s.color + "20", color: s.color }}
                    >
                      {s.forPets}
                    </span>
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h3 className="font-bold text-sm" style={{ color: C.text }}>{s.name}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: C.textMed }}>{s.benefit}</p>
                    <p className="text-[11px] font-medium mt-2" style={{ color: s.color }}>
                      ✓ {s.safe}
                    </p>
                    <p className="text-[10px] leading-relaxed" style={{ color: C.textLight }}>
                      <strong>Marcas:</strong> {s.brands}
                    </p>
                  </div>
                  <a
                    href={mlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-bold transition-all hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: "#FFE600", color: "#333" }}
                  >
                    🛒 Ver en MercadoLibre
                  </a>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.45} className="mt-12 text-center space-y-3">
          <p className="text-xs max-w-lg mx-auto" style={{ color: C.textLight }}>
            Estos suplementos son de venta libre. Para casos específicos o síntomas activos, obtén una orientación personalizada primero.
          </p>
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all hover:scale-[1.02]"
            style={{ background: C.primaryPale, color: C.primary }}
          >
            Ver qué suplemento necesita mi mascota
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── How it works ────────────────────────────────────────── */
const STEPS = [
  { n: "01", icon: HeartPulse, title: "Describes los síntomas", body: "Cuéntanos qué pasa con tu mascota en 2 minutos. Sin tecnicismos — solo descríbelo como se lo contarías a un amigo.", color: C.coral, bg: C.coralPale },
  { n: "02", icon: Zap, title: "Nuestro sistema analiza y evalúa", body: "Nuestro protocolo clínico especializado procesa los síntomas, los compara con miles de casos documentados y determina el nivel de riesgo.", color: C.lavender, bg: C.lavPale },
  { n: "03", icon: Package, title: "Recibes tu plan personalizado", body: "Pasos concretos para hoy, un plan a mediano plazo, y productos recomendados con marca real y dónde conseguirlos en tu ciudad.", color: C.primary, bg: C.primaryPale },
];

function HowItWorks({ onStart }: { onStart: () => void }) {
  return (
    <section className="border-b py-24" style={{ borderColor: C.border, background: C.bgMint }}>
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-14 text-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase block mb-3" style={{ color: C.primary }}>Proceso</span>
          <h2 className="text-3xl md:text-5xl font-['DM_Serif_Display',serif]" style={{ color: C.text }}>Así de simple</h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <FadeIn key={step.n} delay={i * 0.1}>
                <div
                  className="rounded-2xl p-8 h-full space-y-5"
                  style={{ background: "white", boxShadow: C.shadow, border: `1px solid ${C.border}` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-5xl font-['DM_Serif_Display',serif]" style={{ color: step.color + "30" }}>{step.n}</span>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: step.bg }}>
                      <Icon className="w-5 h-5" style={{ color: step.color }} />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold" style={{ color: C.text }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.textMed }}>{step.body}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.35} className="mt-12 text-center">
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white transition-all hover:scale-[1.02]"
            style={{ background: C.primary, boxShadow: "0 8px 32px rgba(74,155,95,0.3)" }}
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
    name: "Camila T.",
    location: "Ciudad de México, México",
    pet: "Luna — Golden Retriever, 4 años",
    text: "Mi perra llevaba días rascándose las orejas. Llené el formulario en 2 minutos y ya tenía un plan claro. Recomendaron Malaseb y funcionó a la primera. Increíble para no salir corriendo al vet.",
    accent: C.coral,
    accentPale: C.coralPale,
    icon: "🐕",
  },
  {
    name: "Andrés R.",
    location: "Bogotá, Colombia",
    pet: "Michi — Gato atigrado, 2 años",
    text: "Me sorprendió lo detallado que fue el análisis. Detectaron alergia alimentaria y me dieron un plan de eliminación que funcionó perfecto. La consulta presencial en Bogotá vale el triple y tarda semanas.",
    accent: C.lavender,
    accentPale: C.lavPale,
    icon: "🐈",
  },
  {
    name: "Valentina M.",
    location: "Santiago, Chile",
    pet: "Max — Labrador, 6 años",
    text: "Max estaba renco y yo sin saber si esperar o llevarlo de urgencia. PawGuide me dijo exactamente qué observar, qué dar para el dolor y cuándo sí necesitaba consulta presencial. Me ahorró tiempo y plata.",
    accent: C.primary,
    accentPale: C.primaryPale,
    icon: "🐕‍🦺",
  },
];

function Testimonials() {
  return (
    <section className="border-b py-24" style={{ borderColor: C.border, background: C.bg }}>
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-14">
          <span className="text-xs font-bold tracking-[0.2em] uppercase block mb-3" style={{ color: C.coral }}>Testimonios</span>
          <h2 className="text-3xl md:text-4xl font-['DM_Serif_Display',serif] max-w-lg" style={{ color: C.text }}>
            Lo que dicen nuestros dueños
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.1}>
              <div
                className="p-8 rounded-2xl h-full flex flex-col gap-5"
                style={{ background: "white", boxShadow: C.shadow, border: `1px solid ${C.border}` }}
              >
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(j => <Star key={j} className="w-4 h-4" style={{ fill: C.amber, color: C.amber }} />)}
                </div>

                {/* Quote */}
                <p className="text-sm leading-relaxed flex-1" style={{ color: C.textMed }}>"{r.text}"</p>

                {/* Person */}
                <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: C.border }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: r.accentPale }}>
                    {r.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: C.text }}>{r.name}</p>
                    <p className="text-xs" style={{ color: C.textLight }}>{r.pet} · {r.location}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Price comparison ───────────────────────────────────── */
const COUNTRY_PRICES: Record<string, { flag: string; name: string; pawguide: string; pawguideSub: string; vet: string; vetSub: string }> = {
  PE: { flag: "🇵🇪", name: "Perú",       pawguide: "S/ 7",         pawguideSub: "≈ USD 1.99 · por consulta",   vet: "S/ 80–150",           vetSub: "Consulta clínica Lima" },
  MX: { flag: "🇲🇽", name: "México",     pawguide: "MXN 34",       pawguideSub: "≈ USD 1.99 · por consulta",   vet: "MXN 400–800",         vetSub: "Consulta veterinaria CDMX" },
  CO: { flag: "🇨🇴", name: "Colombia",   pawguide: "COP 8.000",    pawguideSub: "≈ USD 1.99 · por consulta",   vet: "COP 90.000–150.000",  vetSub: "Consulta en Bogotá" },
  CL: { flag: "🇨🇱", name: "Chile",      pawguide: "CLP 1.900",    pawguideSub: "≈ USD 1.99 · por consulta",   vet: "CLP 25.000–60.000",   vetSub: "Consulta en Santiago" },
  AR: { flag: "🇦🇷", name: "Argentina",  pawguide: "ARS 1.800",    pawguideSub: "≈ USD 1.99 · por consulta",   vet: "ARS 8.000–20.000",    vetSub: "Consulta en Buenos Aires" },
  EC: { flag: "🇪🇨", name: "Ecuador",    pawguide: "USD 1.99",     pawguideSub: "Pago en dólares",             vet: "USD 20–50",            vetSub: "Consulta veterinaria" },
  BO: { flag: "🇧🇴", name: "Bolivia",    pawguide: "BOB 14",       pawguideSub: "≈ USD 1.99 · por consulta",   vet: "BOB 150–300",          vetSub: "Consulta veterinaria" },
  UY: { flag: "🇺🇾", name: "Uruguay",    pawguide: "UYU 80",       pawguideSub: "≈ USD 1.99 · por consulta",   vet: "UYU 1.000–2.500",     vetSub: "Consulta en Montevideo" },
  PY: { flag: "🇵🇾", name: "Paraguay",   pawguide: "PYG 15.000",   pawguideSub: "≈ USD 1.99 · por consulta",   vet: "PYG 100.000–200.000", vetSub: "Consulta veterinaria" },
  VE: { flag: "🇻🇪", name: "Venezuela",  pawguide: "USD 1.99",     pawguideSub: "Pago en dólares",             vet: "USD 15–40",            vetSub: "Consulta veterinaria" },
  BR: { flag: "🇧🇷", name: "Brasil",     pawguide: "BRL 10",       pawguideSub: "≈ USD 1.99 · por consulta",   vet: "BRL 120–250",          vetSub: "Consulta veterinária" },
  PA: { flag: "🇵🇦", name: "Panamá",     pawguide: "USD 1.99",     pawguideSub: "Pago en dólares",             vet: "USD 25–60",            vetSub: "Consulta veterinaria" },
  CR: { flag: "🇨🇷", name: "Costa Rica", pawguide: "CRC 1.050",    pawguideSub: "≈ USD 1.99 · por consulta",   vet: "CRC 15.000–35.000",   vetSub: "Consulta veterinaria" },
  GT: { flag: "🇬🇹", name: "Guatemala",  pawguide: "GTQ 16",       pawguideSub: "≈ USD 1.99 · por consulta",   vet: "GTQ 200–500",          vetSub: "Consulta veterinaria" },
};
const DEFAULT_COUNTRY = { flag: "🌎", name: "Latinoamérica", pawguide: "USD 1.99", pawguideSub: "≈ S/7 · MXN 34 · COP 8,000", vet: "USD 20–50", vetSub: "≈ S/80 · MXN 400 · COP 90,000" };


const COMPARISON_ROWS = [
  {
    label:   "Precio",
    pawguide:  { text: "USD 1.99", sub: "≈ S/7 · MXN 34 · COP 8,000", good: true },
    vet:       { text: "USD 20–50", sub: "≈ S/80 · MXN 400 · COP 90,000", good: false },
  },
  {
    label:   "Disponibilidad",
    pawguide:  { text: "24/7, al instante", sub: "Sin cita, sin esperar", good: true },
    vet:       { text: "Horario de clínica", sub: "Solo en horas de atención", good: false },
  },
  {
    label:   "Tiempo de espera",
    pawguide:  { text: "3 minutos", sub: "Resultado inmediato", good: true },
    vet:       { text: "Días o semanas", sub: "Turnos con semanas de anticipación", good: false },
  },
  {
    label:   "Plan de acción",
    pawguide:  { text: "Escrito y detallado", sub: "Legible en pantalla, fácil de guardar", good: true },
    vet:       { text: "Verbal en consulta", sub: "Te lo llevas de memoria", good: false },
  },
  {
    label:   "Productos específicos",
    pawguide:  { text: "Incluidos en el plan", sub: "Con marca, dosis y dónde comprar", good: true },
    vet:       { text: "Receta aparte",  sub: "Costo adicional de la receta", good: false },
  },
  {
    label:   "Si es urgente",
    pawguide:  { text: "Te avisamos exactamente", sub: "Señales de alarma claras", good: true },
    vet:       { text: "Decides sin guía",  sub: "Urgencia = gasto inesperado", good: false },
  },
];

function PriceComparison({ onStart }: { onStart: () => void }) {
  // Detect instantly via browser timezone — works behind any proxy
  const code = detectCountryCode();
  const country = COUNTRY_PRICES[code] ?? DEFAULT_COUNTRY;
  const detected = true;

  const rows = COMPARISON_ROWS.map((row, i) =>
    i === 0
      ? { ...row, pawguide: { ...row.pawguide, text: country.pawguide, sub: country.pawguideSub }, vet: { ...row.vet, text: country.vet, sub: country.vetSub } }
      : row
  );

  return (
    <section className="border-b py-24" style={{ borderColor: C.border, background: C.bgAmber }}>
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn className="mb-14 text-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase block mb-3" style={{ color: C.amber }}>Precio transparente</span>
          <h2 className="text-3xl md:text-5xl font-['DM_Serif_Display',serif] mb-4 leading-tight" style={{ color: C.text }}>
            La orientación que necesitas,<br />al precio que tiene sentido
          </h2>
          <p className="text-base max-w-md mx-auto" style={{ color: C.textMed }}>
            No reemplazamos al veterinario — te decimos <strong>si necesitas ir</strong> y qué hacer mientras tanto.
          </p>
          {/* Country chip + price callout */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all"
              style={{ background: detected ? C.amberPale : "#F5F5F3", borderColor: detected ? C.amber + "60" : C.border, color: detected ? C.amber : C.textLight }}
            >
              <span className="text-sm">{country.flag}</span>
              {detected
                ? country.name === "Latinoamérica"
                  ? "Precios orientativos en USD · LatAm"
                  : `Precios para ${country.name}`
                : "Detectando tu ubicación…"}
            </span>

            {/* Prominent local price badge — only when detected */}
            {detected && (
              <div
                className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl border shadow-sm"
                style={{ background: "white", borderColor: C.amber + "40" }}
              >
                <div className="text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: C.textLight }}>PawGuide</p>
                  <p className="text-2xl font-black leading-none" style={{ color: C.primary }}>{country.pawguide}</p>
                  <p className="text-[10px] mt-1" style={{ color: C.textLight }}>{country.pawguideSub}</p>
                </div>
                <div className="w-px h-10 rounded" style={{ background: C.border }} />
                <div className="text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: C.textLight }}>Consulta presencial</p>
                  <p className="text-2xl font-black leading-none" style={{ color: C.coral }}>{country.vet}</p>
                  <p className="text-[10px] mt-1" style={{ color: C.textLight }}>{country.vetSub}</p>
                </div>
              </div>
            )}
          </div>
        </FadeIn>

        {/* Table */}
        <FadeIn delay={0.1}>
          <div className="rounded-3xl overflow-hidden shadow-xl border" style={{ borderColor: C.border }}>
            {/* Header */}
            <div className="grid grid-cols-3 text-sm font-bold">
              <div className="px-5 py-4" style={{ background: "white", color: C.textLight }}></div>
              <div
                className="px-5 py-4 text-center text-white"
                style={{ background: C.primary }}
              >
                <span className="block text-base font-black tracking-tight">PawGuide</span>
                <span className="text-xs font-medium opacity-80">Orientación veterinaria</span>
              </div>
              <div className="px-5 py-4 text-center" style={{ background: "#F4F4F2", color: C.textMed }}>
                <span className="block text-base font-semibold" style={{ color: C.text }}>Consulta presencial</span>
                <span className="text-xs opacity-70">Veterinaria tradicional</span>
              </div>
            </div>

            {/* Rows */}
            {rows.map((row, i) => (
              <div
                key={row.label}
                className="grid grid-cols-3 text-sm border-t"
                style={{ borderColor: C.border, background: i % 2 === 0 ? "white" : "#FAFAF7" }}
              >
                {/* Label */}
                <div className="px-5 py-4 font-semibold text-xs flex items-center" style={{ color: C.textMed }}>
                  {row.label}
                </div>

                {/* PawGuide */}
                <div className="px-5 py-4 text-center" style={{ background: i % 2 === 0 ? C.primaryPale + "55" : C.primaryPale + "33" }}>
                  <span className="flex items-center justify-center gap-1.5 mb-0.5">
                    <CheckCircle className="w-3.5 h-3.5 shrink-0" style={{ color: C.primary }} />
                    <span className="font-bold text-xs" style={{ color: C.text }}>{row.pawguide.text}</span>
                  </span>
                  <span className="text-[10px]" style={{ color: C.textLight }}>{row.pawguide.sub}</span>
                </div>

                {/* Vet */}
                <div className="px-5 py-4 text-center" style={{ background: i % 2 === 0 ? "white" : "#F7F7F5" }}>
                  <span className="flex items-center justify-center gap-1.5 mb-0.5">
                    <span className="w-3.5 h-3.5 shrink-0 bg-rose-100 rounded-full flex items-center justify-center">
                      <X className="w-2 h-2 text-rose-500" />
                    </span>
                    <span className="font-semibold text-xs" style={{ color: C.textMed }}>{row.vet.text}</span>
                  </span>
                  <span className="text-[10px]" style={{ color: C.textLight }}>{row.vet.sub}</span>
                </div>
              </div>
            ))}

            {/* Footer CTA row */}
            <div className="grid grid-cols-3 border-t" style={{ borderColor: C.border }}>
              <div className="px-5 py-5" style={{ background: "white" }}></div>
              <div className="px-5 py-5 flex flex-col items-center gap-2" style={{ background: C.primaryPale }}>
                <button
                  onClick={onStart}
                  className="w-full py-3 rounded-2xl text-sm font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: C.primary, boxShadow: "0 6px 20px rgba(74,155,95,0.35)" }}
                >
                  Empezar — gratis
                </button>
                <span className="text-[10px] font-semibold" style={{ color: C.textLight }}>Sin registro · Sin tarjeta</span>
              </div>
              <div className="px-5 py-5 flex items-center justify-center" style={{ background: "#F4F4F2" }}>
                <span className="text-xs text-center" style={{ color: C.textLight }}>Agenda con semanas<br />de anticipación</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Disclaimer */}
        <FadeIn delay={0.2} className="mt-8 text-center">
          <p className="text-xs max-w-lg mx-auto leading-relaxed" style={{ color: C.textLight }}>
            PawGuide complementa — no reemplaza — la atención veterinaria presencial. Te indicamos cuándo sí necesitas ir y te ayudamos a llegar mejor informado.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Servicios extra mini ─────────────────────────────────── */
const EXTRAS = [
  { icon: Sparkles, title: "Protocolo clínico especializado", body: "Nuestro sistema analiza síntomas comparándolos con miles de casos clínicos documentados en perros y gatos.", color: C.lavender, bg: C.lavPale },
  { icon: Stethoscope, title: "Basado en casos reales", body: "El protocolo se desarrolló con documentación clínica veterinaria real y cubre los cuadros más frecuentes en LatAm.", color: C.primary, bg: C.primaryPale },
  { icon: Package, title: "Productos para tu país", body: "Detectamos tu ubicación y recomendamos marcas reales disponibles específicamente en tu país: Bravecto, Malaseb, FortiFlora y más.", color: C.coral, bg: C.coralPale },
  { icon: Leaf, title: "Seguimiento incluido", body: "Tu plan incluye qué hacer hoy, esta semana y en los próximos dos meses.", color: C.amber, bg: C.amberPale },
];

function ServiceExtras() {
  return (
    <section className="border-b py-20" style={{ borderColor: C.border, background: "white" }}>
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-12 text-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase block mb-3" style={{ color: C.lavender }}>Características</span>
          <h2 className="text-3xl md:text-4xl font-['DM_Serif_Display',serif]" style={{ color: C.text }}>Todo en un solo lugar</h2>
        </FadeIn>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {EXTRAS.map((e, i) => {
            const Icon = e.icon;
            return (
              <FadeIn key={e.title} delay={i * 0.08}>
                <div className="p-7 rounded-2xl space-y-4 h-full" style={{ background: e.bg, border: `1px solid ${e.color}22` }}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "white" }}>
                    <Icon className="w-5 h-5" style={{ color: e.color }} />
                  </div>
                  <h3 className="font-bold text-sm" style={{ color: C.text }}>{e.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: C.textMed }}>{e.body}</p>
                </div>
              </FadeIn>
            );
          })}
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
      style={{ background: `linear-gradient(135deg, ${C.primaryPale} 0%, ${C.bgPeach} 100%)` }}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-30 translate-x-1/3 -translate-y-1/2"
        style={{ background: C.coralPale, filter: "blur(40px)" }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-30 -translate-x-1/3 translate-y-1/2"
        style={{ background: C.primaryPale, filter: "blur(40px)" }} />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 text-xs font-semibold"
            style={{ background: C.coralPale, color: C.coral }}>
            🐾 Disponible en toda Latinoamérica
          </div>
          <h2 className="text-4xl md:text-6xl font-['DM_Serif_Display',serif] leading-tight" style={{ color: C.text }}>
            Tu mascota merece la mejor atención. Empieza hoy.
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-base md:text-lg" style={{ color: C.textMed }}>Sin registro. Sin tarjeta de crédito. Resultados en minutos.</p>
        </FadeIn>
        <FadeIn delay={0.2} className="flex items-center justify-center gap-4 flex-wrap">
          <button
            onClick={onStart}
            className="flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: C.primary, boxShadow: "0 10px 40px rgba(74,155,95,0.35)" }}
          >
            Iniciar consulta gratuita
            <ArrowRight className="w-4 h-4" />
          </button>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="flex items-center justify-center gap-6 pt-2 flex-wrap">
            {[
              { icon: Shield, text: "100% seguro" },
              { icon: Clock, text: "Respuesta en minutos" },
              { icon: Stethoscope, text: "Orientación especializada" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5 text-xs" style={{ color: C.textMed }}>
                <Icon className="w-3.5 h-3.5" style={{ color: C.primary }} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Footer Terms Modal ──────────────────────────────────── */
function FooterTermsModal({ open, type, onClose }: { open: boolean; type: "terms" | "privacy"; onClose: () => void }) {
  if (!open) return null;
  const isTerms = type === "terms";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.55)" }} onClick={onClose}>
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: C.border }}>
          <h2 className="text-base font-bold" style={{ color: C.text }}>
            {isTerms ? "Términos de Uso — PawGuide" : "Política de Privacidad — PawGuide"}
          </h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-xl transition-colors hover:opacity-60" style={{ color: C.textLight }}>×</button>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5 text-sm leading-relaxed" style={{ color: C.textMed }}>
          {isTerms ? (
            <>
              <div className="rounded-xl px-4 py-3 text-xs" style={{ background: C.amberPale, color: "#92600A" }}>
                <strong>Resumen:</strong> PawGuide ofrece orientación informativa, NO diagnóstico veterinario. Al usar el servicio aceptas que entiendes esta distinción.
              </div>
              {[
                ["1. Naturaleza del servicio", "PawGuide es una plataforma de orientación informativa sobre salud animal. La información proporcionada no constituye diagnóstico veterinario, prescripción médica ni consejo clínico profesional."],
                ["2. No sustitución del veterinario", "Este servicio no reemplaza la consulta con un médico veterinario titulado. Ante síntomas graves o emergencias, debes acudir de inmediato a un veterinario presencial."],
                ["3. Limitación de responsabilidad", "PawGuide y sus operadores no asumen responsabilidad por las decisiones de cuidado o tratamiento que el usuario tome. El usuario asume toda responsabilidad por las acciones respecto a su mascota."],
                ["4. Medicamentos y productos", "Cualquier mención de productos tiene carácter ilustrativo. No administres medicamentos a tu mascota sin consultar antes con un veterinario."],
                ["5. Pago y reembolsos", "El servicio es digital e inmediato. Una vez entregada la orientación completa, no se realizan reembolsos. El pago se procesa mediante MercadoPago. Precio: USD 1.99 por consulta."],
                ["6. Jurisdicción", "Estos términos se rigen por las leyes aplicables en el país del usuario. Las controversias se someterán a los tribunales competentes de la República del Perú."],
              ].map(([title, body]) => (
                <section key={title}>
                  <h3 className="font-bold mb-1.5" style={{ color: C.text }}>{title}</h3>
                  <p>{body}</p>
                </section>
              ))}
            </>
          ) : (
            <>
              {[
                ["Datos que recopilamos", "Solo recopilamos los datos que ingresas voluntariamente: especie y nombre de tu mascota, síntomas descritos, y correo electrónico opcional. No recopilamos datos de identificación personal obligatorios."],
                ["Uso de los datos", "Los datos de la consulta se usan exclusivamente para generar la orientación veterinaria solicitada. El correo electrónico, si lo proporcionas, se usa solo para enviarte el plan de salud."],
                ["Almacenamiento local", "El historial de consultas se almacena localmente en tu dispositivo (localStorage). PawGuide no tiene acceso a este historial desde sus servidores."],
                ["Terceros", "Utilizamos MercadoPago para el procesamiento de pagos (con sus propios términos) y servicios de IA para generar orientación (sin compartir datos personales identificables)."],
                ["No venta de datos", "No vendemos, alquilamos ni comercializamos tus datos personales a terceros bajo ninguna circunstancia."],
                ["Contacto", "Para consultas sobre privacidad, puedes escribirnos. Tus datos son tratados con estricta confidencialidad."],
              ].map(([title, body]) => (
                <section key={title}>
                  <h3 className="font-bold mb-1.5" style={{ color: C.text }}>{title}</h3>
                  <p>{body}</p>
                </section>
              ))}
            </>
          )}
          <p className="text-xs pt-2 border-t" style={{ color: C.textLight, borderColor: C.border }}>Última actualización: abril 2025 · PawGuide</p>
        </div>
        <div className="px-6 py-4 border-t" style={{ borderColor: C.border }}>
          <button
            onClick={onClose}
            className="w-full h-10 rounded-xl text-sm font-semibold text-white transition-colors hover:opacity-90"
            style={{ background: C.primary }}
          >
            Entendido — cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Footer ──────────────────────────────────────────────── */
function Footer() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"terms" | "privacy">("terms");

  const openModal = (type: "terms" | "privacy") => { setModalType(type); setModalOpen(true); };

  return (
    <>
      <footer className="border-t py-10" style={{ borderColor: C.border, background: "white" }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: C.primary }}>
              <span className="text-white font-bold text-xs font-serif italic">P</span>
            </div>
            <span className="font-semibold text-sm" style={{ color: C.text }}>PawGuide</span>
          </div>
          <p className="text-xs text-center" style={{ color: C.textLight }}>
            © 2025 PawGuide. Orientación veterinaria online. No sustituye una consulta presencial urgente.
          </p>
          <div className="flex items-center gap-5">
            <button onClick={() => openModal("terms")} className="text-xs transition-opacity hover:opacity-60" style={{ color: C.textLight }}>Términos</button>
            <button onClick={() => openModal("privacy")} className="text-xs transition-opacity hover:opacity-60" style={{ color: C.textLight }}>Privacidad</button>
            <a href="mailto:hola@pawguide.app" className="text-xs transition-opacity hover:opacity-60" style={{ color: C.textLight }}>Contacto</a>
          </div>
        </div>
      </footer>
      <FooterTermsModal open={modalOpen} type={modalType} onClose={() => setModalOpen(false)} />
    </>
  );
}

/* ── Find a vet (LatAm) ──────────────────────────────────── */
const LATAM_COUNTRIES = [
  { flag: "🇲🇽", name: "México",    maps: "https://www.google.com/maps/search/veterinarias+cerca" },
  { flag: "🇨🇴", name: "Colombia",  maps: "https://www.google.com/maps/search/veterinarias+cerca" },
  { flag: "🇵🇪", name: "Perú",      maps: "https://www.google.com/maps/search/veterinarias+cerca" },
  { flag: "🇨🇱", name: "Chile",     maps: "https://www.google.com/maps/search/veterinarias+cerca" },
  { flag: "🇦🇷", name: "Argentina", maps: "https://www.google.com/maps/search/veterinarias+cerca" },
  { flag: "🇪🇨", name: "Ecuador",   maps: "https://www.google.com/maps/search/veterinarias+cerca" },
];

function ClinicDirectory({ onStart }: { onStart: () => void }) {
  const handleFindVets = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          window.open(`https://www.google.com/maps/search/veterinarias/@${latitude},${longitude},14z`, "_blank");
        },
        () => {
          window.open("https://www.google.com/maps/search/veterinarias+cerca+de+mi", "_blank");
        }
      );
    } else {
      window.open("https://www.google.com/maps/search/veterinarias+cerca+de+mi", "_blank");
    }
  };

  return (
    <section className="border-b py-24" style={{ borderColor: C.border, background: C.bgLavender }}>
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-14 text-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase block mb-3" style={{ color: C.lavender }}>Directorio</span>
          <h2 className="text-3xl md:text-5xl font-['DM_Serif_Display',serif] mb-4" style={{ color: C.text }}>
            Tu veterinario de confianza,<br />donde estés
          </h2>
          <p className="text-base max-w-lg mx-auto leading-relaxed" style={{ color: C.textMed }}>
            PawGuide opera en toda Latinoamérica. Cuando necesites atención presencial, te ayudamos a encontrar la clínica más cercana en tu ciudad.
          </p>
        </FadeIn>

        {/* Country flags grid */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {LATAM_COUNTRIES.map((c) => (
              <div
                key={c.name}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold"
                style={{ background: "white", boxShadow: C.shadow, border: `1px solid ${C.border}`, color: C.text }}
              >
                <span className="text-xl">{c.flag}</span>
                {c.name}
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Two-column value prop */}
        <div className="grid md:grid-cols-2 gap-6 mb-14 max-w-4xl mx-auto">
          <FadeIn delay={0.15}>
            <div className="rounded-2xl p-7 space-y-3" style={{ background: "white", boxShadow: C.shadow, border: `1px solid ${C.border}` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: C.lavPale }}>
                <Building2 className="w-5 h-5" style={{ color: C.lavender }} />
              </div>
              <h3 className="font-bold text-base" style={{ color: C.text }}>¿Cuándo ir presencialmente?</h3>
              <p className="text-sm leading-relaxed" style={{ color: C.textMed }}>
                Tu plan de PawGuide incluye una sección de <strong>"señales de alarma"</strong> — criterios exactos que te dicen cuándo una visita presencial es necesaria y cuándo no.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="rounded-2xl p-7 space-y-3" style={{ background: "white", boxShadow: C.shadow, border: `1px solid ${C.border}` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: C.primaryPale }}>
                <MapPin className="w-5 h-5" style={{ color: C.primary }} />
              </div>
              <h3 className="font-bold text-base" style={{ color: C.text }}>Encuentra el vet más cercano</h3>
              <p className="text-sm leading-relaxed" style={{ color: C.textMed }}>
                Con un clic te abrimos el mapa con veterinarias cerca de tu ubicación actual en Google Maps, en cualquier ciudad de Latinoamérica.
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.3} className="text-center space-y-4">
          <button
            onClick={handleFindVets}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: C.lavender, boxShadow: "0 8px 32px rgba(155,141,196,0.35)" }}
          >
            <MapPin className="w-4 h-4" />
            Buscar veterinarias cerca de mí
          </button>
          <p className="text-xs" style={{ color: C.textLight }}>
            Usa tu ubicación · Funciona en toda LatAm · Sin registro
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="h-px flex-1 max-w-[100px]" style={{ background: C.border }} />
            <span className="text-xs font-semibold" style={{ color: C.textLight }}>o consulta primero en línea</span>
            <div className="h-px flex-1 max-w-[100px]" style={{ background: C.border }} />
          </div>
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all hover:scale-[1.02]"
            style={{ background: C.primaryPale, color: C.primary }}
          >
            Iniciar consulta gratis
            <ArrowRight className="w-4 h-4" />
          </button>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Main Landing export ─────────────────────────────────── */
export function Landing({ onStart }: LandingProps) {
  return (
    <div style={{ background: C.bg, color: C.text }}>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <Nav onStart={() => onStart()} />
      <Hero onStart={onStart} />
      <TrustTicker />
      <HowItWorks onStart={() => onStart()} />
      <StatsBar />
      <PriceComparison onStart={() => onStart()} />
      <Testimonials />
      <FinalCTA onStart={() => onStart()} />
      <Footer />
    </div>
  );
}
