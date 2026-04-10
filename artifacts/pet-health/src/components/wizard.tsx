import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";
import { ConsultationData, evaluateSymptoms, Appetite, Duration, Diagnosis, RecommendedProduct } from "../lib/consultation-logic";
import {
  Heart, Sparkles, ArrowRight, ShieldAlert, CheckCircle2, AlertCircle,
  Lock, Unlock, ShoppingBag, MapPin, XCircle, Stethoscope,
  Clock, CalendarDays, AlertTriangle, Utensils, TrendingDown, Ban,
  SkipForward, Activity, ChevronRight, Download, Star, MessageCircle,
  ExternalLink, RefreshCw, History, Mail
} from "lucide-react";
import { FaDog, FaCat, FaPaw } from "react-icons/fa";

/* ── Breed info types ───────────────────────────────────── */
interface BreedInfo {
  name: string;
  pros: string[];
  cons: string[];
  healthNote: string;
  commonConditions?: { name: string; pct: number }[];
  lifespan?: string;
  tip?: string;
}

interface FollowUpQuestion {
  question: string;
  options: string[];
}

/* ── Popular breeds ─────────────────────────────────────── */
const POPULAR_BREEDS: Record<string, string[]> = {
  Perro: ["Golden Retriever", "Labrador", "Chihuahua", "Rottweiler", "Mestizo", "Shih Tzu", "Beagle", "Poodle"],
  Gato:  ["Mestizo", "Siamés", "Persa", "Maine Coon", "Ragdoll", "Bengalí"],
};

/* ── Fun facts para pantalla de carga ──────────────────── */
const FUN_FACTS = [
  "Los perros pueden detectar cambios en la presión barométrica antes de una tormenta.",
  "Los gatos pasan el 70% de su vida durmiendo — ¡son campeones del descanso!",
  "El oído de un perro puede captar frecuencias cuatro veces más altas que el humano.",
  "Los gatos ronronean a 25–50 Hz, una frecuencia que ayuda a sanar huesos y tejidos.",
  "Los perros pueden reconocer más de 250 palabras distintas.",
  "Los gatos tienen 32 músculos en cada oreja para orientarlas con precisión.",
];

/* ── Breed summary card (Step 1) ────────────────────────── */
function BreedCard({ info }: { info: BreedInfo }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4, scale: 0.98 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mt-3 rounded-2xl border border-primary/20 bg-primary/[0.03] overflow-hidden"
    >
      <div className="px-4 py-2.5 border-b border-primary/10 bg-primary/[0.05]">
        <p className="text-xs font-semibold text-primary/80 tracking-wide uppercase">Resumen de raza · {info.name}</p>
      </div>
      <div className="p-4 grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {info.pros.map((pro, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
              <span className="text-xs text-foreground/80 leading-snug">{pro}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {info.cons.map((con, i) => (
            <div key={i} className="flex items-start gap-2">
              <XCircle className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
              <span className="text-xs text-foreground/80 leading-snug">{con}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="px-4 pb-4">
        <div className="flex items-start gap-2 bg-secondary/40 rounded-xl px-3 py-2.5">
          <Stethoscope className="w-3.5 h-3.5 text-primary/70 mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground leading-snug">{info.healthNote}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Breed health profile card (Results) ────────────────── */
function BreedHealthProfile({ info }: { info: BreedInfo }) {
  const conditions = info.commonConditions ?? [];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-lavender-200 bg-gradient-to-br from-violet-50/60 to-indigo-50/40 overflow-hidden"
      style={{ borderColor: "#c4b5fd55" }}
    >
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: "#c4b5fd33", background: "#7c3aed0a" }}>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4" style={{ color: "#7c3aed" }} />
          <p className="text-xs font-bold tracking-wide uppercase" style={{ color: "#6d28d9" }}>
            Perfil de salud · {info.name}
          </p>
        </div>
        {info.lifespan && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#7c3aed15", color: "#6d28d9" }}>
            Vida: {info.lifespan}
          </span>
        )}
      </div>
      <div className="p-4 space-y-3">
        {conditions.length > 0 && (
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.12em]">Condiciones más frecuentes en la raza</p>
            {conditions.map((c, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-foreground/80 font-medium">{c.name}</span>
                  <span className="text-muted-foreground font-semibold">{c.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/70 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${c.pct}%` }}
                    transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 + i * 0.15 }}
                    className="h-full rounded-full"
                    style={{ background: i === 0 ? "#7c3aed" : i === 1 ? "#a78bfa" : "#c4b5fd" }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
        {info.tip && (
          <div className="flex items-start gap-2 bg-white/60 rounded-xl px-3 py-2.5 mt-1">
            <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: "#7c3aed" }} />
            <p className="text-xs text-muted-foreground leading-snug">{info.tip}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ── Typing bubble ──────────────────────────────────────── */
function TypingBubble() {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 shadow-sm">
        <Heart className="w-5 h-5 text-primary" />
      </div>
      <div className="bg-card shadow-sm rounded-2xl rounded-tl-sm px-5 py-4 border border-border/60 flex items-center gap-1.5 h-14">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-2 h-2 rounded-full bg-primary/40 block"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Chat question with typing delay ────────────────────── */
function ChatQuestion({ children, questionKey }: { children: React.ReactNode; questionKey: string }) {
  const [showQuestion, setShowQuestion] = useState(false);

  useEffect(() => {
    setShowQuestion(false);
    const t = setTimeout(() => setShowQuestion(true), 1100);
    return () => clearTimeout(t);
  }, [questionKey]);

  return (
    <AnimatePresence mode="wait">
      {!showQuestion ? (
        <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <TypingBubble />
        </motion.div>
      ) : (
        <motion.div key="question" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Risk meter ─────────────────────────────────────────── */
function RiskMeter({ level }: { level: "Bajo" | "Medio" | "Alto" }) {
  const config = {
    Bajo:  { pct: 30,  color: "bg-emerald-500", label: "Bajo",  text: "text-emerald-700", bg: "bg-emerald-50/80", border: "border-emerald-200", icon: <CheckCircle2 className="w-4 h-4" /> },
    Medio: { pct: 65,  color: "bg-amber-400",   label: "Medio", text: "text-amber-700",   bg: "bg-amber-50/80",   border: "border-amber-200",   icon: <AlertCircle  className="w-4 h-4" /> },
    Alto:  { pct: 100, color: "bg-rose-500",    label: "Alto",  text: "text-rose-700",    bg: "bg-rose-50/80",    border: "border-rose-200",    icon: <ShieldAlert  className="w-4 h-4" /> },
  }[level];

  return (
    <div className={`rounded-2xl p-4 border ${config.bg} ${config.border}`}>
      <div className={`flex items-center justify-between text-sm font-medium mb-3 ${config.text}`}>
        <span className="flex items-center gap-1.5">{config.icon} Nivel de riesgo</span>
        <span className="font-bold tracking-wide uppercase text-xs">{config.label}</span>
      </div>
      <div className="h-2 bg-white/70 rounded-full overflow-hidden shadow-inner">
        <motion.div
          className={`h-full rounded-full ${config.color}`}
          initial={{ width: 0 }}
          animate={{ width: `${config.pct}%` }}
          transition={{ duration: 1.0, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 }}
        />
      </div>
    </div>
  );
}

/* ── Progress bar ───────────────────────────────────────── */
const STEP_LABELS = ["Mascota", "Preguntas", "Resultados", "Plan"];

function ProgressBar({ step }: { step: number }) {
  let logical = 1;
  if (step === 1) logical = 1;
  if (step === 2 || step === 3 || step === 4) logical = 2;
  if (step === 5 || step === 6) logical = 3;
  if (step === 7) logical = 4;

  return (
    <div className="mb-10 flex items-center justify-center gap-0">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center">
          <div className="flex flex-col items-center gap-1.5">
            <motion.div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-colors duration-500 ${
                logical > i
                  ? "bg-primary border-primary text-primary-foreground shadow-md shadow-primary/30"
                  : logical === i
                  ? "border-primary text-primary bg-primary/10"
                  : "border-muted-foreground/20 text-muted-foreground/40 bg-transparent"
              }`}
              animate={logical === i ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              {logical > i ? <CheckCircle2 className="w-4 h-4" /> : i}
            </motion.div>
            <span className={`text-[10px] font-semibold tracking-widest uppercase transition-colors duration-300 ${logical >= i ? "text-primary" : "text-muted-foreground/30"}`}>
              {STEP_LABELS[i - 1]}
            </span>
          </div>
          {i < 4 && (
            <div className="w-10 md:w-16 h-[2px] mb-5 mx-1 overflow-hidden bg-muted-foreground/12 rounded-full">
              <motion.div
                className="h-full bg-primary/50 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: logical > i ? "100%" : "0%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Pet type selector ──────────────────────────────────── */
const PET_OPTIONS = [
  { type: "Perro" as const, icon: <FaDog className="w-7 h-7" />, label: "Perro" },
  { type: "Gato"  as const, icon: <FaCat  className="w-7 h-7" />, label: "Gato"  },
  { type: "Otro"  as const, icon: <FaPaw  className="w-7 h-7" />, label: "Otro"  },
];

/* ── Analyzing screen ───────────────────────────────────── */
const ANALYSIS_STEPS = [
  { label: "Recibiendo información clínica",       delay: 0.3  },
  { label: "Comparando con patrones de síntomas",  delay: 1.2  },
  { label: "Evaluando nivel de urgencia",           delay: 2.2  },
  { label: "Revisando base de conocimientos",       delay: 3.1  },
  { label: "Preparando plan personalizado",         delay: 4.0  },
];

function AnalyzingScreen({ petName, breedName }: { petName?: string; breedName?: string }) {
  const [doneSteps, setDoneSteps] = useState<number[]>([]);
  const [factIdx] = useState(() => Math.floor(Math.random() * FUN_FACTS.length));

  useEffect(() => {
    const timers = ANALYSIS_STEPS.map((s, i) =>
      setTimeout(() => setDoneSteps((prev) => [...prev, i]), s.delay * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const activeIdx = doneSteps.length < ANALYSIS_STEPS.length ? doneSteps.length : ANALYSIS_STEPS.length - 1;

  return (
    <motion.div
      key="analyzing"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center py-12 gap-8 max-w-sm mx-auto w-full"
    >
      {/* Header */}
      <div className="text-center space-y-1.5">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-3">
          <Heart className="w-6 h-6 text-primary" strokeWidth={1.5} />
        </div>
        <h3 className="text-lg font-semibold text-foreground">
          Analizando a {petName || "tu mascota"}{breedName ? ` (${breedName})` : ""}
        </h3>
        <p className="text-sm text-muted-foreground">Nuestro protocolo clínico está procesando cada síntoma</p>
      </div>

      {/* Sequential steps */}
      <div className="w-full space-y-2.5">
        {ANALYSIS_STEPS.map((step, i) => {
          const isDone = doneSteps.includes(i);
          const isActive = i === activeIdx && !isDone;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: i <= activeIdx || isDone ? 1 : 0.25, x: 0 }}
              transition={{ duration: 0.4, delay: step.delay * 0.8 }}
              className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl border transition-all duration-500 ${
                isDone
                  ? "bg-primary/8 border-primary/20"
                  : isActive
                  ? "bg-muted/50 border-border/60 shadow-sm"
                  : "bg-muted/20 border-border/20"
              }`}
            >
              {/* Status icon */}
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-400 ${
                isDone ? "bg-primary" : isActive ? "bg-muted border-2 border-primary/40" : "bg-muted/60 border border-border/30"
              }`}>
                {isDone ? (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="w-3.5 h-3.5 text-white"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </motion.svg>
                ) : isActive ? (
                  <motion.div
                    className="w-2 h-2 rounded-full bg-primary"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-border" />
                )}
              </div>
              <span className={`text-sm font-medium transition-colors duration-300 ${
                isDone ? "text-primary" : isActive ? "text-foreground" : "text-muted-foreground/50"
              }`}>
                {step.label}
              </span>
              {isActive && (
                <span className="ml-auto text-[10px] font-semibold text-primary/60 animate-pulse">en curso</span>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Fun fact */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="w-full bg-secondary/50 border border-border/30 rounded-2xl px-4 py-3"
      >
        <p className="text-[11px] text-muted-foreground leading-relaxed text-center">
          <span className="font-semibold text-primary/80">¿Sabías que?</span> {FUN_FACTS[factIdx]}
        </p>
      </motion.div>
    </motion.div>
  );
}

/* ── Consultation history helpers ──────────────────────── */
const HISTORY_KEY = "pawguide_history";
const EMAIL_KEY   = "pawguide_emails";

interface ConsultationRecord {
  id: string;
  petName: string;
  petType: string;
  breed?: string;
  category: string;
  riskLevel: "Bajo" | "Medio" | "Alto";
  date: string;
  symptoms: string;
}

function getHistory(): ConsultationRecord[] {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]"); }
  catch { return []; }
}

function saveConsultationToHistory(data: Partial<ConsultationData>, diagnosis: Diagnosis) {
  try {
    const history = getHistory();
    const record: ConsultationRecord = {
      id: Date.now().toString(),
      petName: data.petName ?? "",
      petType: data.petType ?? "Perro",
      breed: data.breed,
      category: diagnosis.category,
      riskLevel: diagnosis.riskLevel,
      date: new Date().toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric" }),
      symptoms: (data.description ?? "").slice(0, 65) + ((data.description?.length ?? 0) > 65 ? "…" : ""),
    };
    const updated = [record, ...history.filter((h) => h.petName !== record.petName || h.category !== record.category)].slice(0, 4);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch { /* ignore */ }
}

function saveEmail(email: string) {
  try {
    const emails: string[] = JSON.parse(localStorage.getItem(EMAIL_KEY) ?? "[]");
    if (!emails.includes(email)) localStorage.setItem(EMAIL_KEY, JSON.stringify([email, ...emails].slice(0, 30)));
  } catch { /* ignore */ }
}

const RISK_COLORS: Record<string, string> = {
  Bajo:  "bg-emerald-100 text-emerald-700 border-emerald-200",
  Medio: "bg-amber-100   text-amber-700   border-amber-200",
  Alto:  "bg-rose-100    text-rose-700    border-rose-200",
};

/* ── Duration config (with icons) ───────────────────────── */
const DURATION_OPTIONS: { value: Duration; icon: React.ReactNode; color: string; bg: string }[] = [
  { value: "Empezó hoy",          icon: <Clock         className="w-5 h-5" />, color: "text-emerald-600", bg: "bg-emerald-50" },
  { value: "Hace unos días",      icon: <CalendarDays  className="w-5 h-5" />, color: "text-amber-600",   bg: "bg-amber-50"   },
  { value: "Más de una semana",   icon: <AlertTriangle className="w-5 h-5" />, color: "text-rose-600",    bg: "bg-rose-50"    },
];

/* ── Appetite config (with icons) ───────────────────────── */
const APPETITE_OPTIONS: { value: Appetite; icon: React.ReactNode; color: string; bg: string }[] = [
  { value: "Sí, con normalidad",   icon: <Utensils     className="w-5 h-5" />, color: "text-emerald-600", bg: "bg-emerald-50" },
  { value: "Menos de lo habitual", icon: <TrendingDown className="w-5 h-5" />, color: "text-amber-600",   bg: "bg-amber-50"   },
  { value: "No come nada",         icon: <Ban          className="w-5 h-5" />, color: "text-rose-600",    bg: "bg-rose-50"    },
];

/* ── Star rating component ──────────────────────────────── */
function StarRating({ onRate }: { onRate: (stars: number) => void }) {
  const [hover, setHover] = React.useState(0);
  const [selected, setSelected] = React.useState(0);
  const [submitted, setSubmitted] = React.useState(false);

  const handleRate = (stars: number) => {
    setSelected(stars);
    setTimeout(() => { setSubmitted(true); onRate(stars); }, 300);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-3 space-y-1"
      >
        <p className="text-sm font-semibold text-primary">¡Gracias por tu calificación!</p>
        <p className="text-xs text-muted-foreground">Tu opinión nos ayuda a mejorar PawGuide.</p>
      </motion.div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          onClick={() => handleRate(star)}
          className="p-1 transition-transform hover:scale-110"
        >
          <Star
            className="w-7 h-7 transition-colors"
            fill={(hover || selected) >= star ? "#f59e0b" : "none"}
            stroke={(hover || selected) >= star ? "#f59e0b" : "#d1d5db"}
          />
        </button>
      ))}
    </div>
  );
}

/* ── PDF generation ─────────────────────────────────────── */
function generatePlanPDF(
  petName: string,
  petType: string,
  breed: string | undefined,
  symptoms: string,
  diagnosis: Diagnosis,
  breedInfo: BreedInfo | null,
) {
  const date = new Date().toLocaleDateString("es-PE", { year: "numeric", month: "long", day: "numeric" });
  const riskColors: Record<string, string> = { Bajo: "#10b981", Medio: "#f59e0b", Alto: "#ef4444" };
  const riskColor = riskColors[diagnosis.riskLevel] ?? "#6b7280";

  const productsHTML = (diagnosis.recommendedProducts ?? []).map((p: RecommendedProduct) =>
    `<div class="product">
      <div class="product-header"><strong>${p.name}</strong><span class="badge">${p.category}</span></div>
      <p>${p.reason}</p>
      <p class="location">📍 ${p.where}</p>
    </div>`
  ).join("");

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Plan de salud · ${petName} · PawGuide</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Georgia', serif; color: #1a1a1a; background: #fff; padding: 40px; max-width: 680px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #4A9B5F; padding-bottom: 20px; margin-bottom: 28px; }
    .brand { font-size: 22px; font-weight: bold; color: #4A9B5F; letter-spacing: -0.5px; }
    .brand span { font-size: 11px; display: block; font-weight: normal; color: #6b7280; letter-spacing: 0; }
    .date { font-size: 11px; color: #9ca3af; text-align: right; }
    h1 { font-size: 26px; color: #111; margin-bottom: 4px; }
    .subtitle { font-size: 13px; color: #6b7280; margin-bottom: 28px; }
    .risk-badge { display: inline-block; padding: 4px 14px; border-radius: 99px; font-size: 12px; font-weight: bold; color: #fff; background: ${riskColor}; margin-bottom: 20px; }
    h2 { font-size: 13px; font-weight: bold; color: #4A9B5F; text-transform: uppercase; letter-spacing: 0.08em; margin: 22px 0 10px; border-top: 1px solid #e5e7eb; padding-top: 16px; }
    p { font-size: 13px; line-height: 1.7; color: #374151; }
    ul { padding-left: 16px; margin-top: 6px; }
    ul li { font-size: 13px; line-height: 1.7; color: #374151; margin-bottom: 4px; }
    .cause-item { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 6px; }
    .cause-num { background: #4A9B5F20; color: #4A9B5F; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; flex-shrink: 0; margin-top: 2px; }
    .product { background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px; padding: 12px; margin-bottom: 8px; }
    .product-header { display: flex; justify-content: space-between; margin-bottom: 4px; }
    .badge { font-size: 10px; background: #fef3c7; color: #92400e; padding: 2px 8px; border-radius: 99px; font-weight: bold; }
    .location { font-size: 11px; color: #d97706; margin-top: 4px; }
    .alert { background: #fff1f2; border-left: 3px solid #ef4444; padding: 12px 16px; border-radius: 6px; margin-top: 6px; }
    .alert p { color: #9f1239; }
    .disclaimer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #9ca3af; line-height: 1.6; }
    @media print {
      body { padding: 20px; }
      @page { margin: 15mm; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">🐾 PawGuide <span>Orientación veterinaria online</span></div>
    <div class="date">Generado el ${date}</div>
  </div>

  <h1>Plan de salud para ${petName}</h1>
  <p class="subtitle">${petType}${breed ? ` · ${breed}` : ""} &nbsp;|&nbsp; Síntomas: "${symptoms}"</p>

  <span class="risk-badge">Riesgo ${diagnosis.riskLevel} · Área: ${diagnosis.category}</span>

  <h2>Qué podría estar pasando</h2>
  <p>${diagnosis.explanation}</p>

  <h2>Posibles causas</h2>
  ${diagnosis.causes.map((c, i) => `<div class="cause-item"><div class="cause-num">${i + 1}</div><p>${c}</p></div>`).join("")}

  <h2>Qué hacer ahora mismo</h2>
  <ul>${diagnosis.actionableSteps.map((s) => `<li>${s}</li>`).join("")}</ul>

  ${productsHTML ? `<h2>Productos recomendados</h2>${productsHTML}` : ""}

  ${diagnosis.mediumTermPlan?.length ? `<h2>Plan a mediano plazo (2–6 semanas)</h2><ul>${diagnosis.mediumTermPlan.map((s) => `<li>${s}</li>`).join("")}</ul>` : ""}

  ${diagnosis.watchFor?.length ? `<h2>Señales de alarma</h2><ul>${diagnosis.watchFor.map((w) => `<li>${w}</li>`).join("")}</ul>` : ""}

  <h2>Cuándo buscar atención presencial</h2>
  <div class="alert"><p>${diagnosis.vetGuidance}</p></div>

  <div class="disclaimer">
    Esta orientación se basa en un protocolo de análisis de síntomas y no constituye un diagnóstico médico.
    Ante emergencias o síntomas graves, consulta a un veterinario de forma presencial. PawGuide · pawguide.pe
  </div>
</body>
</html>`;

  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  setTimeout(() => win.print(), 600);
}

/* ── WhatsApp share ─────────────────────────────────────── */
function shareViaWhatsApp(petName: string, petType: string, diagnosis: Diagnosis) {
  const steps = diagnosis.actionableSteps.slice(0, 3).map((s, i) => `${i + 1}. ${s}`).join("\n");
  const text = `🐾 *Plan de salud para ${petName}* (${petType})
📋 Área: *${diagnosis.category}* | Riesgo: *${diagnosis.riskLevel}*

${diagnosis.explanation}

✅ *Qué hacer ahora mismo:*
${steps}

⚠️ *Señal de alarma:* ${diagnosis.watchFor?.[0] ?? "Consulta si empeora."}

_Orientación generada por PawGuide · pawguide.pe_`;

  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

/* ═══════════════════════════════════════════════════════════
   MAIN WIZARD
═══════════════════════════════════════════════════════════ */
/* ── Post-payment enrichment questions ──────────────────── */
const POST_PAY_QS = [
  {
    id:      "age",
    icon:    "🎂",
    label:   "Edad",
    q:       (name: string) => `¿Cuántos años tiene ${name}?`,
    options: ["Cachorro (< 1 año)", "Joven (1–3 años)", "Adulto (3–8 años)", "Senior (8+ años)"],
  },
  {
    id:      "meds",
    icon:    "💊",
    label:   "Medicación",
    q:       () => "¿Está tomando algún medicamento actualmente?",
    options: ["No", "Antiparasitario", "Otro medicamento", "No estoy seguro"],
  },
  {
    id:      "prior",
    icon:    "📋",
    label:   "Historial",
    q:       (name: string) => `¿Ha tenido este problema antes?`,
    options: ["Primera vez", "Sí, a veces", "Sí, con frecuencia"],
  },
] as const;

function getPersonalizedNotes(
  petName: string,
  age: string,
  meds: string,
  prior: string,
): string[] {
  const name = petName || "tu mascota";
  const notes: string[] = [];

  if (age === "Cachorro (< 1 año)")
    notes.push(`Como cachorro, ${name} tiene el sistema inmune en desarrollo. Cualquier deterioro justifica consulta veterinaria antes de lo habitual.`);
  else if (age === "Senior (8+ años)")
    notes.push(`A los 8+ años los síntomas persistentes pueden tener causas crónicas (riñón, articulaciones, corazón). Un panel de sangre de rutina podría revelar más.`);

  if (meds === "Antiparasitario")
    notes.push(`${name} está bajo antiparasitario. Náuseas, letargo o pérdida de apetito son efectos secundarios comunes la primera semana — evalúa si coinciden.`);
  else if (meds === "Otro medicamento")
    notes.push(`Al estar bajo medicación, consulta con tu veterinario antes de agregar cualquier producto. Algunas combinaciones pueden ser contraproducentes.`);

  if (prior === "Sí, con frecuencia")
    notes.push(`La recurrencia frecuente sugiere una causa crónica (alergia, parasitosis, problema digestivo estructural). Vale investigar a fondo en la próxima visita presencial.`);
  else if (prior === "Primera vez")
    notes.push(`Primer episodio registrado → orienta a causa aguda reciente. Documenta cualquier cambio de entorno, alimento o contacto en los últimos 7 días.`);

  return notes;
}

function PostPaymentQuestions({
  petName,
  onComplete,
}: {
  petName: string;
  onComplete: (age: string, meds: string, prior: string) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    if (idx < POST_PAY_QS.length - 1) {
      setIdx(idx + 1);
    } else {
      setDone(true);
      onComplete(newAnswers[0] ?? "", newAnswers[1] ?? "", newAnswers[2] ?? "");
    }
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-3 py-6 text-center"
      >
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">✓</div>
        <p className="text-sm font-semibold text-foreground">¡Gracias! Personalizando tu plan…</p>
        <p className="text-xs text-muted-foreground">Incorporamos la información adicional para darte mejores recomendaciones.</p>
      </motion.div>
    );
  }

  const current = POST_PAY_QS[idx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="border border-primary/15 rounded-2xl bg-primary/5 p-5 space-y-4"
    >
      {/* Progress dots */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary/60">
          Personaliza tu plan · {idx + 1}/{POST_PAY_QS.length}
        </span>
        <div className="flex gap-1.5">
          {POST_PAY_QS.map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all ${i <= idx ? "bg-primary" : "bg-primary/20"}`}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          className="space-y-3"
        >
          <p className="text-sm font-medium text-foreground leading-relaxed">
            <span className="mr-1.5">{current.icon}</span>
            {current.q(petName)}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {current.options.map((opt) => (
              <motion.button
                key={opt}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleAnswer(opt)}
                className="text-left text-xs p-3 rounded-xl border border-border/50 bg-card hover:bg-primary/5 hover:border-primary/30 transition-all font-medium text-foreground leading-snug"
              >
                {opt}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

/* ── Terms & Conditions Modal ────────────────────────────── */
function TermsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.55)" }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/30">
          <h2 className="text-base font-bold text-foreground">Términos de Uso — PawGuide</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
            <span className="text-muted-foreground text-lg leading-none">×</span>
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5 text-sm text-muted-foreground leading-relaxed">
          <div className="bg-amber-50 border border-amber-200/60 rounded-xl px-4 py-3 text-amber-800 text-xs">
            <strong>Resumen importante:</strong> PawGuide ofrece orientación informativa, NO diagnóstico veterinario. Al usar el servicio aceptas que entiendes esta distinción.
          </div>

          <section>
            <h3 className="font-bold text-foreground mb-1.5">1. Naturaleza del servicio</h3>
            <p>PawGuide es una plataforma de orientación informativa sobre salud animal. La información proporcionada <strong>no constituye diagnóstico veterinario, prescripción médica ni consejo clínico profesional</strong>. El servicio se basa en pautas generales de cuidado animal y no evalúa el caso específico de tu mascota de forma presencial.</p>
          </section>

          <section>
            <h3 className="font-bold text-foreground mb-1.5">2. No sustitución del veterinario</h3>
            <p>Este servicio <strong>no reemplaza</strong> la consulta con un médico veterinario titulado. Ante síntomas graves, emergencias, deterioro rápido del estado de tu mascota o cualquier duda sobre su salud, debes acudir de inmediato a un veterinario presencial.</p>
          </section>

          <section>
            <h3 className="font-bold text-foreground mb-1.5">3. Limitación de responsabilidad</h3>
            <p>PawGuide y sus operadores no asumen responsabilidad alguna por las decisiones médicas, de cuidado o tratamiento que el usuario tome con base en la orientación proporcionada. El usuario asume toda responsabilidad por las acciones tomadas respecto a su mascota.</p>
          </section>

          <section>
            <h3 className="font-bold text-foreground mb-1.5">4. Medicamentos y productos</h3>
            <p>Cualquier mención de productos, marcas o cuidados tiene carácter ilustrativo y general. <strong>No administres medicamentos a tu mascota sin consultar antes con un veterinario</strong>, especialmente antibióticos, antiparasitarios o corticosteroides.</p>
          </section>

          <section>
            <h3 className="font-bold text-foreground mb-1.5">5. Pago y reembolsos</h3>
            <p>El servicio es digital e inmediato. Una vez entregada la orientación completa, no se realizan reembolsos. El pago se procesa mediante MercadoPago bajo sus propios términos y condiciones. El precio es de USD 1.99 por consulta.</p>
          </section>

          <section>
            <h3 className="font-bold text-foreground mb-1.5">6. Privacidad de datos</h3>
            <p>Los datos ingresados (especie de mascota, síntomas, nombre) se utilizan exclusivamente para generar la orientación solicitada durante esa sesión. No almacenamos datos personales sensibles ni los compartimos con terceros con fines comerciales.</p>
          </section>

          <section>
            <h3 className="font-bold text-foreground mb-1.5">7. Jurisdicción</h3>
            <p>Estos términos se rigen por las leyes aplicables en el país de operación del usuario. Cualquier controversia se someterá a los tribunales competentes de la República del Perú, sin perjuicio de normas locales de protección al consumidor en cada país.</p>
          </section>

          <p className="text-xs text-muted-foreground/60 pt-2 border-t border-border/20">Última actualización: abril 2025 · PawGuide es un servicio de orientación informativa sobre salud animal.</p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border/20">
          <button
            onClick={onClose}
            className="w-full h-10 bg-primary text-primary-foreground font-semibold rounded-xl text-sm hover:bg-primary/90 transition-colors"
          >
            Entendido — cerrar
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function Wizard() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<ConsultationData>>({ petType: "Perro" });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiDiagnosis, setAiDiagnosis] = useState<Diagnosis | null>(null);
  const [breedInfo, setBreedInfo] = useState<BreedInfo | null>(null);
  const [breedInfoLoading, setBreedInfoLoading] = useState(false);
  const [followUpQ, setFollowUpQ] = useState<FollowUpQuestion | null>(null);
  const [followUpLoading, setFollowUpLoading] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [capturedEmail, setCapturedEmail] = useState("");
  const [consultHistory, setConsultHistory] = useState<ConsultationRecord[]>(() => getHistory());
  const [mpPaymentOpen, setMpPaymentOpen] = useState(false);
  const [mpPrice, setMpPrice] = useState(1.99);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [petAge, setPetAge] = useState("");
  const [petMedication, setPetMedication] = useState("");
  const [priorHistory, setPriorHistory] = useState("");
  const [userCountry, setUserCountry] = useState("XX");
  const [selectedPlan, setSelectedPlan] = useState<"single" | "monthly" | "family">("single");
  const [emergencyDetected, setEmergencyDetected] = useState(false);

  // Detect country via browser timezone — works behind any proxy, instant
  useEffect(() => {
    import("@/lib/country-detect").then(({ detectCountryCode }) => {
      setUserCountry(detectCountryCode());
    });
  }, []);

  // Save consultation to history when full plan is reached
  useEffect(() => {
    if (step === 7 && diagnosis) {
      saveConsultationToHistory(data, diagnosis);
      if (capturedEmail) saveEmail(capturedEmail);
      setConsultHistory(getHistory());
    }
  }, [step]);

  const staticDiagnosis = data.description && data.appetite && data.duration
    ? evaluateSymptoms(data as ConsultationData)
    : null;

  const diagnosis = aiDiagnosis ?? staticDiagnosis;

  const nextStep = () => setStep((s) => s + 1);

  /* ── Breed info fetch ── */
  const fetchBreedInfo = async (petType: string, breed: string) => {
    if (!breed.trim() || breed.trim().length < 2) { setBreedInfo(null); return; }
    setBreedInfoLoading(true);
    try {
      const res = await fetch("/api/breed-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ petType, breed }),
      });
      if (res.ok) setBreedInfo(await res.json() as BreedInfo);
      else setBreedInfo(null);
    } catch { setBreedInfo(null); }
    finally { setBreedInfoLoading(false); }
  };

  /* ── Validation ── */
  const canStart =
    !!data.petName &&
    !!data.description &&
    (data.petType !== "Otro" || !!data.customPetType?.trim());

  const EMERGENCY_REGEX = /sangr[ae]|convuls|no respira|dificultad para respirar|atropell|colapso|desmay|veneno|tóxico|toxicos|inconsciente|moribund|fractura|shock|paraliz|sin pulso/i;

  const handleStart = () => {
    if (!canStart) return;
    if (EMERGENCY_REGEX.test(data.description || "")) {
      setEmergencyDetected(true);
      return;
    }
    setEmergencyDetected(false);
    if (data.breed && data.petType !== "Otro") {
      fetchBreedInfo(data.petType!, data.breed);
    }
    nextStep();
  };

  /* ── AI diagnosis ── */
  const fetchAIDiagnosis = async (consultData: Partial<ConsultationData>) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...consultData, country: userCountry }),
      });
      if (res.ok) {
        const json = await res.json() as { diagnosis: Diagnosis };
        setAiDiagnosis(json.diagnosis);
      }
    } catch {
      // fall back to static diagnosis
    } finally {
      setIsAnalyzing(false);
    }
  };

  /* ── Instant local follow-up (keyword-based, zero latency) ── */
  const getInstantFollowUp = (d: Partial<ConsultationData>): FollowUpQuestion => {
    const desc = (d.description || "").toLowerCase();
    const name = d.petName || "tu mascota";
    if (/rasca|piel|comezón|alerg|roncha|pelo|dermat|picaz/i.test(desc))
      return { question: `¿Has cambiado algo en el entorno de ${name} recientemente?`, options: ["Comida o snacks nuevos", "Contacto con otros animales", "Sin cambios recientes"] };
    if (/vómit|vomit|diarr|estóm|comió|digesti|náuse|estreñ/i.test(desc))
      return { question: `¿${name} pudo haber comido algo inusual?`, options: ["Posiblemente (basura, planta)", "Comida de humano", "Solo su comida habitual"] };
    if (/coj|pata|camina|movil|salta|corre|artri|hueso|rengue/i.test(desc))
      return { question: "¿El problema de movilidad es en una zona específica?", options: ["Pata o zona delantera", "Pata o zona trasera", "Todo el cuerpo en general"] };
    if (/tos|estornud|respir|pulmón|bronquio|nariz|moco|jadea/i.test(desc))
      return { question: `¿${name} convive con otros animales en casa?`, options: ["Sí, con perros", "Sí, con gatos u otros", "No, es el único"] };
    if (/ojo|vista|lagrim|conjuntiv|nubla|parpad/i.test(desc))
      return { question: `¿El problema ocular es en uno o en ambos ojos?`, options: ["Solo en un ojo", "En ambos ojos", "No estoy seguro"] };
    return { question: `¿${name} ha estado en contacto con otros animales recientemente?`, options: ["Sí, en el parque o calle", "Solo con los de casa", "No, está aislado"] };
  };

  /* ── Follow-up question fetch ── */
  const fetchFollowUp = async (consultData: Partial<ConsultationData>) => {
    setFollowUpLoading(true);
    try {
      const res = await fetch("/api/follow-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(consultData),
      });
      if (res.ok) {
        const json = await res.json() as FollowUpQuestion;
        setFollowUpQ(prev => prev ?? json); // don't overwrite if already set by instant fallback
      }
    } catch {
      // No follow-up available — skip
    } finally {
      setFollowUpLoading(false);
    }
  };

  /* ── Handle follow-up answer (or skip) ── */
  const handleFollowUpAnswer = (answer: string | null) => {
    const newData = answer ? { ...data, followUpAnswer: answer } : data;
    if (answer) setData(newData);
    nextStep(); // → step 5 (analyzing)
    fetchAIDiagnosis(newData);
  };

  /* ── Paywall unlock ── */
  const handleUnlock = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch("/api/mercadopago/create-preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ petName: data.petName, plan: selectedPlan }),
      });
      const json = await res.json() as {
        error?: string;
        preferenceId?: string;
        initPoint?: string;
        sandboxInitPoint?: string;
        price?: number;
        sandbox?: boolean;
      };

      if (json.error === "payment_not_configured") {
        // Demo mode — no credentials configured yet
        setTimeout(() => { setIsProcessing(false); setStep(7); }, 1800);
      } else if (json.initPoint || json.sandboxInitPoint) {
        // Real MP payment — backend already picks sandbox vs. prod URL
        if (json.price) setMpPrice(json.price);
        window.open(json.initPoint ?? json.sandboxInitPoint, "_blank");
        setIsProcessing(false);
        setMpPaymentOpen(true);
      } else {
        // API error fallback
        setTimeout(() => { setIsProcessing(false); setStep(7); }, 1800);
      }
    } catch {
      // Network error fallback
      setTimeout(() => { setIsProcessing(false); setStep(7); }, 1800);
    }
  };

  /* ── Confirm MP payment done ── */
  const handleMpPaid = () => {
    setMpPaymentOpen(false);
    setIsProcessing(true);
    setTimeout(() => { setIsProcessing(false); setStep(7); }, 1000);
  };

  /* ── Reset ── */
  const reset = () => {
    setStep(1);
    setData({ petType: "Perro" });
    setAiDiagnosis(null);
    setIsAnalyzing(false);
    setBreedInfo(null);
    setBreedInfoLoading(false);
    setFollowUpQ(null);
    setFollowUpLoading(false);
    setUserRating(0);
    setCapturedEmail("");
    setConsultHistory(getHistory());
    setMpPaymentOpen(false);
    setMpPrice(1.99);
  };

  /* ══════════════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════════════ */
  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6 pb-24">
      <ProgressBar step={step} />

      <AnimatePresence mode="wait">

        {/* ═══════════ STEP 1: Pet info ═══════════ */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* ── Consultation history ── */}
            <AnimatePresence>
              {consultHistory.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mb-6"
                >
                  <div className="flex items-center gap-2 mb-2.5 px-1">
                    <History className="w-3.5 h-3.5 text-muted-foreground/60" />
                    <p className="text-xs font-semibold text-muted-foreground/60 uppercase tracking-widest">Consultas anteriores</p>
                  </div>
                  <div className="space-y-2">
                    {consultHistory.map((rec) => (
                      <motion.div
                        key={rec.id}
                        layout
                        className="flex items-center justify-between gap-3 bg-muted/30 border border-border/30 rounded-2xl px-4 py-3"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="text-sm font-semibold text-foreground truncate">{rec.petName}</p>
                            {rec.breed && <span className="text-[10px] text-muted-foreground/60">· {rec.breed}</span>}
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${RISK_COLORS[rec.riskLevel] ?? ""}`}>
                              {rec.riskLevel}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground truncate">{rec.category} · {rec.date}</p>
                        </div>
                        <button
                          onClick={() => setData({ petType: rec.petType as "Perro" | "Gato" | "Otro", petName: rec.petName, breed: rec.breed })}
                          className="shrink-0 text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors px-2 py-1 rounded-lg hover:bg-primary/5"
                        >
                          Usar perfil
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="text-center mb-10">
              <motion.div
                className="inline-flex items-center justify-center p-4 bg-secondary/60 rounded-3xl mb-5 shadow-sm"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart className="w-9 h-9 text-primary" strokeWidth={1.5} />
              </motion.div>
              <h1 className="text-3xl md:text-4xl font-serif text-foreground mb-3">Cuéntanos sobre tu mascota</h1>
              <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">Estamos aquí para ayudarte. Vamos a descubrir juntos qué está pasando.</p>
            </div>

            <Card className="border border-border/40 shadow-xl bg-card rounded-3xl overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-7">

                {/* Pet name */}
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-foreground/80 tracking-wide">Nombre de tu mascota</label>
                  <Input
                    placeholder="Ej. Luna, Max, Bella..."
                    className="h-13 rounded-xl text-base px-4 bg-muted/40 border-border/50 focus-visible:ring-primary/40 focus-visible:bg-background transition-all"
                    value={data.petName || ""}
                    onChange={(e) => setData({ ...data, petName: e.target.value })}
                    data-testid="input-pet-name"
                  />
                </div>

                {/* Pet type */}
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-foreground/80 tracking-wide">¿Qué tipo de mascota es?</label>
                  <div className="grid grid-cols-3 gap-3">
                    {PET_OPTIONS.map(({ type, icon, label }) => (
                      <button
                        key={type}
                        data-testid={`button-pet-${type.toLowerCase()}`}
                        onClick={() => setData({ ...data, petType: type, breed: undefined, customPetType: type !== "Otro" ? undefined : data.customPetType })}
                        className={`flex flex-col items-center justify-center gap-2.5 py-5 rounded-2xl font-medium transition-all duration-200 border-2 ${
                          data.petType === type
                            ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-[1.04]"
                            : "bg-muted/30 text-muted-foreground border-transparent hover:bg-secondary/60 hover:text-foreground hover:scale-[1.02]"
                        }`}
                      >
                        {icon}
                        <span className="text-xs font-semibold tracking-wide">{label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Custom pet type */}
                  <AnimatePresence>
                    {data.petType === "Otro" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <Input
                          placeholder="¿Qué tipo de mascota? Ej. conejo, tortuga, pájaro..."
                          className="h-12 rounded-xl text-sm px-4 bg-muted/40 border-border/50 focus-visible:ring-primary/40 focus-visible:bg-background transition-all mt-2"
                          value={data.customPetType || ""}
                          onChange={(e) => setData({ ...data, customPetType: e.target.value })}
                          data-testid="input-custom-pet-type"
                          autoFocus
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Breed — only for Perro/Gato */}
                <AnimatePresence>
                  {(data.petType === "Perro" || data.petType === "Gato") && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2.5">
                        <label className="text-sm font-semibold text-foreground/80 tracking-wide">
                          Raza <span className="font-normal text-muted-foreground">(opcional)</span>
                        </label>

                        {/* Popular breed chips */}
                        <div className="flex flex-wrap gap-1.5">
                          {(POPULAR_BREEDS[data.petType] ?? []).map((breed) => (
                            <button
                              key={breed}
                              onClick={() => setData({ ...data, breed })}
                              className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-150 font-medium ${
                                data.breed === breed
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "bg-muted/40 text-muted-foreground border-border/40 hover:bg-secondary/60 hover:text-foreground hover:border-primary/30"
                              }`}
                            >
                              {breed}
                            </button>
                          ))}
                        </div>

                        {/* Breed text input */}
                        <Input
                          placeholder={data.petType === "Gato" ? "O escribe: Siamés, Persa, Doméstico..." : "O escribe: Bulldog, Dálmata, Husky..."}
                          className="h-12 rounded-xl text-sm px-4 bg-muted/40 border-border/50 focus-visible:ring-primary/40 focus-visible:bg-background transition-all"
                          value={data.breed || ""}
                          onChange={(e) => setData({ ...data, breed: e.target.value })}
                          data-testid="input-breed"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Description */}
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-foreground/80 tracking-wide">¿Qué está pasando?</label>
                  {/* Symptom quick-select chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "Vómitos",       text: "Está vomitando" },
                      { label: "No come",        text: "No quiere comer" },
                      { label: "Diarrea",        text: "Tiene diarrea" },
                      { label: "Letárgico",      text: "Está muy decaído y sin energía" },
                      { label: "Se rasca",       text: "Se rasca constantemente" },
                      { label: "Ojos rojos",     text: "Tiene los ojos rojos o con secreción" },
                      { label: "Cojea",          text: "Está cojeando" },
                      { label: "Estornuda",      text: "Estornuda con frecuencia" },
                      { label: "Mucho sed",      text: "Bebe mucha agua" },
                      { label: "Pérdida de pelo", text: "Le está cayendo mucho pelo" },
                    ].map(({ label, text }) => {
                      const active = (data.description || "").includes(text);
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => {
                            const current = data.description || "";
                            const next = active
                              ? current.replace(text, "").replace(/^[,.\s]+|[,.\s]+$/g, "").trim()
                              : current ? `${current.trimEnd()}. ${text}` : text;
                            setData({ ...data, description: next });
                          }}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-150 font-medium ${
                            active
                              ? "bg-primary text-primary-foreground border-primary shadow-sm"
                              : "bg-muted/40 text-muted-foreground border-border/40 hover:bg-secondary/60 hover:text-foreground hover:border-primary/30"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  <Textarea
                    placeholder="O describe con tus palabras: 'Se rasca las orejas constantemente' o 'No tocó el desayuno'..."
                    className="min-h-[110px] rounded-xl text-sm p-4 bg-muted/40 border-border/50 focus-visible:ring-primary/40 focus-visible:bg-background transition-all resize-none leading-relaxed"
                    value={data.description || ""}
                    onChange={(e) => setData({ ...data, description: e.target.value })}
                    data-testid="textarea-description"
                  />
                  {/* Emergency alert — shown when dangerous keywords detected */}
                  <AnimatePresence>
                    {emergencyDetected && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.3 }}
                        className="rounded-2xl border-2 border-red-400/60 bg-red-50 p-4 flex gap-3"
                      >
                        <div className="shrink-0 mt-0.5">
                          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                            <span className="text-lg">🚨</span>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-red-700 mb-1">Situación de urgencia detectada</p>
                          <p className="text-xs text-red-600/90 leading-relaxed">
                            Los síntomas que describes pueden ser una emergencia. <strong>Lleva a tu mascota al veterinario más cercano ahora</strong>, sin esperar.
                          </p>
                          <div className="flex gap-2 mt-3 flex-wrap">
                            <button
                              onClick={() => {
                                setEmergencyDetected(false);
                                if (data.breed && data.petType !== "Otro") fetchBreedInfo(data.petType!, data.breed);
                                nextStep();
                              }}
                              className="text-xs font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                            >
                              Entendido, de todas formas quiero ver orientación
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Button
                  data-testid="button-start"
                  onClick={handleStart}
                  disabled={!canStart}
                  className="w-full h-13 rounded-xl text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  Iniciar evaluación
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ═══════════ STEP 2: Duration ═══════════ */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            className="space-y-6"
          >
            <ChatQuestion questionKey="duration">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 shadow-sm border border-border/40">
                    <Heart className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="bg-card shadow-sm rounded-2xl rounded-tl-sm p-5 max-w-[85%] border border-border/50">
                    <p className="text-foreground leading-relaxed">
                      Entendido, puedo orientarte sobre <span className="font-semibold text-primary">{data.petName}</span>. Para tener un panorama más claro, ¿cuánto tiempo lleva así?
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pl-14">
                  {DURATION_OPTIONS.map(({ value, icon, color, bg }, i) => (
                    <motion.button
                      key={value}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.09 }}
                      data-testid={`button-duration-${value}`}
                      onClick={() => {
                        const newData = { ...data, duration: value };
                        setData(newData);
                        fetchFollowUp(newData); // ← prefetch now, while user reads step 3
                        setTimeout(nextStep, 380);
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all border-2 active:scale-[0.98] text-sm font-medium flex items-center gap-3 ${
                        data.duration === value
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-border/40 text-foreground hover:bg-secondary/40 hover:border-primary/30"
                      }`}
                    >
                      <span className={`${data.duration === value ? "text-primary" : color} ${bg} p-1.5 rounded-lg`}>
                        {icon}
                      </span>
                      {value}
                    </motion.button>
                  ))}
                </div>
              </div>
            </ChatQuestion>
          </motion.div>
        )}

        {/* ═══════════ STEP 3: Appetite ═══════════ */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            className="space-y-6"
          >
            <ChatQuestion questionKey="appetite">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 shadow-sm border border-border/40">
                    <Heart className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="bg-card shadow-sm rounded-2xl rounded-tl-sm p-5 max-w-[85%] border border-border/50">
                    <p className="text-foreground leading-relaxed">
                      De acuerdo. Una pregunta más: ¿<span className="font-semibold text-primary">{data.petName}</span> sigue comiendo y bebiendo con normalidad?
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pl-14">
                  {APPETITE_OPTIONS.map(({ value, icon, color, bg }, i) => (
                    <motion.button
                      key={value}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.09 }}
                      data-testid={`button-appetite-${value}`}
                      onClick={() => {
                        const newData = { ...data, appetite: value };
                        setData(newData);
                        setTimeout(() => {
                          // If API hasn't responded yet, show local instant question (zero wait)
                          if (!followUpQ) setFollowUpQ(getInstantFollowUp(newData));
                          nextStep(); // → step 4 (follow-up)
                        }, 560);
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all border-2 active:scale-[0.98] text-sm font-medium flex items-center gap-3 ${
                        data.appetite === value
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-border/40 text-foreground hover:bg-secondary/40 hover:border-primary/30"
                      }`}
                    >
                      <span className={`${data.appetite === value ? "text-primary" : color} ${bg} p-1.5 rounded-lg`}>
                        {icon}
                      </span>
                      {value}
                    </motion.button>
                  ))}
                </div>
              </div>
            </ChatQuestion>
          </motion.div>
        )}

        {/* ═══════════ STEP 4: Follow-up question ═══════════ */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            className="space-y-6"
          >
            {!followUpQ ? (
              /* Loading the follow-up question */
              <div className="space-y-5">
                <TypingBubble />
                <div className="pl-14">
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs text-muted-foreground"
                  >
                    Preparando una pregunta adicional…
                  </motion.p>
                </div>
              </div>
            ) : (
              <ChatQuestion questionKey="followup">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 shadow-sm border border-border/40">
                      <Heart className="w-5 h-5 text-primary" strokeWidth={1.5} />
                    </div>
                    <div className="bg-card shadow-sm rounded-2xl rounded-tl-sm p-5 max-w-[85%] border border-border/50">
                      <p className="text-foreground leading-relaxed">{followUpQ.question}</p>
                    </div>
                  </div>

                  <div className="space-y-2.5 pl-14">
                    {followUpQ.options.map((option, i) => (
                      <motion.button
                        key={option}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.09 }}
                        onClick={() => handleFollowUpAnswer(option)}
                        className="w-full text-left p-4 rounded-xl transition-all border-2 active:scale-[0.98] text-sm font-medium bg-card border-border/40 text-foreground hover:bg-secondary/40 hover:border-primary/30 flex items-center gap-3"
                      >
                        <ChevronRight className="w-4 h-4 text-primary/50 shrink-0" />
                        {option}
                      </motion.button>
                    ))}

                    {/* Skip option */}
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.45 }}
                      onClick={() => handleFollowUpAnswer(null)}
                      className="w-full text-left p-3.5 rounded-xl transition-all border border-dashed border-border/40 text-sm text-muted-foreground hover:text-foreground hover:border-primary/20 flex items-center gap-2"
                    >
                      <SkipForward className="w-4 h-4 shrink-0" />
                      Ninguna aplica / prefiero continuar
                    </motion.button>
                  </div>
                </div>
              </ChatQuestion>
            )}
          </motion.div>
        )}

        {/* ═══════════ STEP 5/6: Analyzing + Partial results + Paywall ═══════════ */}
        {(step === 5 || step === 6) && isAnalyzing && (
          <div className="space-y-5">
            <AnalyzingScreen petName={data.petName} breedName={data.breed} />
            {/* Post-payment enrichment questions — appear after 3s */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 0.6 }}>
              {!(petAge && petMedication && priorHistory) && (
                <PostPaymentQuestions
                  petName={data.petName || "tu mascota"}
                  onComplete={(age, meds, prior) => {
                    setPetAge(age);
                    setPetMedication(meds);
                    setPriorHistory(prior);
                  }}
                />
              )}
            </motion.div>
          </div>
        )}

        {(step === 5 || step === 6) && !isAnalyzing && diagnosis && (
          <motion.div
            key="step5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="text-center mb-6">
              <h2 className="text-3xl font-serif mb-1.5">Evaluación inicial</h2>
              <p className="text-muted-foreground text-sm">
                Evaluamos los síntomas de <span className="font-semibold text-foreground">{data.petName}</span> con nuestro protocolo especializado.
              </p>
            </div>

            {/* Breed health profile — shown if breed info available */}
            <AnimatePresence>
              {breedInfo && (
                <BreedHealthProfile info={breedInfo} />
              )}
            </AnimatePresence>

            <Card className="border border-border/40 shadow-lg bg-card rounded-3xl overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-5">

                {/* Category */}
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] mb-1">Área identificada</p>
                    <p className="text-2xl font-serif text-foreground">{diagnosis.category}</p>
                  </div>
                </div>

                {/* Risk meter */}
                <RiskMeter level={diagnosis.riskLevel} />

                {/* Causes */}
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em] mb-3">Posibles causas</p>
                  <div className="space-y-2">
                    {diagnosis.causes.map((cause, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.13, ease: "easeOut" }}
                        className="flex items-start gap-3 bg-muted/30 p-3.5 rounded-xl border border-border/30"
                      >
                        <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-[10px] font-bold text-primary">{i + 1}</span>
                        </div>
                        <p className="text-foreground text-sm leading-relaxed">{cause}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Locked teaser */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.55 }}
                  className="relative rounded-2xl overflow-hidden border border-border/30"
                >
                  <div className="p-5 blur-[8px] opacity-40 pointer-events-none select-none bg-muted/20">
                    <h3 className="font-semibold text-base mb-3">Qué hacer ahora mismo</h3>
                    <div className="space-y-2.5">
                      <div className="h-3 bg-foreground/10 rounded-full w-4/5" />
                      <div className="h-3 bg-foreground/10 rounded-full w-3/5" />
                      <div className="h-3 bg-foreground/10 rounded-full w-5/6" />
                    </div>
                    <h3 className="font-semibold text-base mt-5 mb-3">Cuándo buscar atención presencial</h3>
                    <div className="space-y-2.5">
                      <div className="h-3 bg-foreground/10 rounded-full w-full" />
                      <div className="h-3 bg-foreground/10 rounded-full w-2/3" />
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-[1px]">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground/60">
                      <Lock className="w-6 h-6" />
                      <span className="text-xs font-semibold tracking-wide">Contenido bloqueado</span>
                    </div>
                  </div>
                </motion.div>
              </CardContent>
            </Card>

            {/* Premium paywall card */}
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-400 rounded-3xl" />
                <div className="relative m-[1.5px] bg-card rounded-[calc(1.5rem-1.5px)] p-6 md:p-8">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-300/80 to-transparent" />
                  <div className="text-center space-y-4">
                    <motion.div
                      className="inline-flex items-center justify-center p-3 bg-amber-50 rounded-2xl shadow-sm"
                      animate={{ rotate: [0, -6, 6, -4, 0] }}
                      transition={{ duration: 1.2, delay: 1, ease: "easeInOut" }}
                    >
                      <Sparkles className="w-7 h-7 text-amber-500" />
                    </motion.div>
                    <div>
                      <h4 className="text-xl font-serif mb-1.5">
                        Tenemos la orientación completa para <span className="text-primary">{data.petName}</span>
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                        Desbloquea el plan completo para saber exactamente qué hacer hoy, qué productos usar y cuándo buscar atención presencial.
                      </p>
                    </div>

                    {/* What's included */}
                    <div className="grid grid-cols-2 gap-2 text-left text-xs text-muted-foreground">
                      {["Pasos concretos para hoy", "Plan a 6 semanas", "Señales de alarma", "Productos específicos"].map((item) => (
                        <div key={item} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>

                    {/* ── Plan selector ── */}
                    <div className="space-y-2 text-left">
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">Elige tu plan</p>
                      {[
                        { id: "single",  icon: "⚡", label: "Consulta única",          price: "USD 1.99",      sub: "Esta consulta · pago único",                         badge: null },
                        { id: "monthly", icon: "♾️", label: "PawGuide Pro",            price: "USD 4.99/mes",  sub: "Consultas ilimitadas · 1 mascota",                   badge: "Más popular" },
                        { id: "family",  icon: "🏠", label: "Plan Hogar",              price: "USD 5.99/mes",  sub: "Consultas ilimitadas · hasta 3 mascotas",            badge: "Mejor valor" },
                      ].map((plan) => (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setSelectedPlan(plan.id as typeof selectedPlan)}
                          className={`w-full text-left rounded-xl border p-3 transition-all flex items-center gap-3 ${selectedPlan === plan.id ? "border-primary bg-primary/5 shadow-sm" : "border-border/50 bg-muted/20 hover:border-primary/30"}`}
                        >
                          <span className="text-xl leading-none">{plan.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-semibold text-foreground">{plan.label}</span>
                              {plan.badge && <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary text-white">{plan.badge}</span>}
                            </div>
                            <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">{plan.sub}</p>
                          </div>
                          <div className="shrink-0 text-right">
                            <span className="text-sm font-bold text-foreground">{plan.price}</span>
                          </div>
                          <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-all ${selectedPlan === plan.id ? "border-primary bg-primary" : "border-border"}`}>
                            {selectedPlan === plan.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Email capture */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <Mail className="w-3 h-3" /> Recibe el plan también por correo <span className="opacity-60">(opcional)</span>
                      </label>
                      <input
                        type="email"
                        placeholder="tucorreo@gmail.com"
                        value={capturedEmail}
                        onChange={(e) => setCapturedEmail(e.target.value)}
                        className="w-full h-10 px-3 rounded-xl border border-border/40 bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-background transition-all"
                      />
                    </div>

                    {/* T&C Checkbox */}
                    <label className="flex items-start gap-2.5 text-left cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="mt-0.5 w-3.5 h-3.5 shrink-0 rounded border-border accent-primary cursor-pointer"
                      />
                      <span className="text-[11px] text-muted-foreground leading-relaxed">
                        Acepto los{" "}
                        <button
                          type="button"
                          onClick={(e) => { e.preventDefault(); setTermsModalOpen(true); }}
                          className="underline text-primary hover:text-primary/80 transition-colors font-medium"
                        >
                          Términos de Uso
                        </button>
                        {" "}y entiendo que PawGuide provee orientación informativa, no diagnóstico veterinario. En emergencias, acudiré al veterinario.
                      </span>
                    </label>

                    <AnimatePresence mode="wait">
                      {mpPaymentOpen ? (
                        /* ── MP waiting state ── */
                        <motion.div
                          key="mp-waiting"
                          initial={{ opacity: 0, scale: 0.97 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-3"
                        >
                          <div className="flex items-center gap-3 bg-[#009EE3]/8 border border-[#009EE3]/25 rounded-xl px-4 py-3">
                            <div className="w-8 h-8 shrink-0 rounded-lg bg-white flex items-center justify-center shadow-sm">
                              <span className="text-[10px] font-black tracking-tight text-[#009EE3]">MP</span>
                            </div>
                            <div className="flex-1 text-left">
                              <p className="text-xs font-bold text-foreground">MercadoPago abierto</p>
                              <p className="text-[11px] text-muted-foreground">Completa el pago de USD {mpPrice.toFixed(2)} en la nueva pestaña</p>
                            </div>
                            <motion.span
                              className="w-3.5 h-3.5 rounded-full border-2 border-[#009EE3]/40 border-t-[#009EE3] block shrink-0"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            />
                          </div>
                          <button
                            data-testid="button-mp-paid"
                            onClick={handleMpPaid}
                            className="w-full h-11 bg-[#009EE3] hover:bg-[#007DC5] text-white font-semibold rounded-xl text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-[#009EE3]/25"
                          >
                            ✓ Ya realicé el pago — ver mi plan
                          </button>
                          <button
                            onClick={() => setMpPaymentOpen(false)}
                            className="w-full text-[11px] text-muted-foreground/60 hover:text-muted-foreground transition-colors"
                          >
                            Cancelar y volver
                          </button>
                        </motion.div>
                      ) : (
                        /* ── Default unlock button ── */
                        <motion.div key="unlock-btn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                          <Button
                            data-testid="button-unlock"
                            onClick={handleUnlock}
                            disabled={isProcessing || !termsAccepted}
                            className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-semibold rounded-xl h-12 shadow-lg shadow-amber-500/25 hover:-translate-y-0.5 transition-all text-sm border-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                          >
                            {isProcessing ? (
                              <span className="flex items-center gap-2">
                                <motion.span
                                  className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white block"
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
                                />
                                Procesando...
                              </span>
                            ) : (
                              <span className="flex items-center gap-2">
                                <Unlock className="w-4 h-4" />
                                Desbloquear orientación completa
                              </span>
                            )}
                          </Button>
                          <div className="flex items-center justify-center gap-1.5">
                            <div className="w-5 h-5 rounded bg-white shadow-sm flex items-center justify-center shrink-0">
                              <span className="text-[8px] font-black text-[#009EE3]">MP</span>
                            </div>
                            <p className="text-[10px] text-muted-foreground/60">Pago seguro vía MercadoPago · USD 1.99</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ═══════════ STEP 7: Full results ═══════════ */}
        {step === 7 && diagnosis && (
          <motion.div
            key="step7"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0, rotate: -24 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.1 }}
                className="inline-flex items-center justify-center p-4 bg-emerald-100 rounded-full mb-4 shadow-sm"
              >
                <CheckCircle2 className="w-9 h-9 text-emerald-600" />
              </motion.div>
              <motion.h2 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="text-3xl font-serif mb-1">
                Tu plan de acción
              </motion.h2>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="text-muted-foreground text-sm">
                Pasos claros para ayudar a <span className="font-semibold text-foreground">{data.petName}</span> a sentirse mejor.
              </motion.p>
            </div>

            {/* Legal disclaimer */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
              <div className="flex gap-2.5 items-start bg-amber-50 border border-amber-200/50 rounded-xl px-4 py-3">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 leading-relaxed">
                  <strong>Orientación informativa:</strong> Este plan no reemplaza la consulta con un veterinario titulado. Si los síntomas empeoran o son graves, busca atención veterinaria presencial de inmediato.
                </p>
              </div>
            </motion.div>

            {/* Personalized notes from post-payment questions */}
            <AnimatePresence>
              {(petAge || petMedication || priorHistory) && (() => {
                const notes = getPersonalizedNotes(data.petName || "", petAge, petMedication, priorHistory);
                return notes.length > 0 ? (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}>
                    <div className="rounded-2xl border border-lavender/30 bg-lavender/5 p-5 space-y-3" style={{ borderColor: "#9B8DC4" + "33", background: "#F5F3FF" }}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-base">✨</span>
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: "#9B8DC4" }}>
                          Notas personalizadas para {data.petName}
                        </p>
                      </div>
                      {notes.map((note, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.28 + i * 0.1 }}
                          className="text-sm leading-relaxed text-foreground"
                        >
                          {note}
                        </motion.p>
                      ))}
                      <div className="flex gap-3 pt-1 flex-wrap">
                        {petAge && <span className="text-[10px] bg-white/70 border border-border/30 rounded-full px-2.5 py-1 font-medium text-muted-foreground">🎂 {petAge}</span>}
                        {petMedication && petMedication !== "No" && petMedication !== "No estoy seguro" && <span className="text-[10px] bg-white/70 border border-border/30 rounded-full px-2.5 py-1 font-medium text-muted-foreground">💊 {petMedication}</span>}
                        {priorHistory && <span className="text-[10px] bg-white/70 border border-border/30 rounded-full px-2.5 py-1 font-medium text-muted-foreground">📋 {priorHistory}</span>}
                      </div>
                    </div>
                  </motion.div>
                ) : null;
              })()}
            </AnimatePresence>

            {/* Breed health profile in full results */}
            <AnimatePresence>
              {breedInfo && (
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <BreedHealthProfile info={breedInfo} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* What might be happening */}
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card className="border border-primary/15 shadow-md bg-primary/5 rounded-2xl overflow-hidden">
                <CardContent className="p-5 md:p-6">
                  <p className="text-[10px] font-bold text-primary/70 uppercase tracking-[0.15em] mb-2">Qué podría estar pasando</p>
                  <p className="text-foreground leading-relaxed text-sm">{diagnosis.explanation}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Actions for today */}
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <Card className="border border-border/40 shadow-md bg-card rounded-2xl overflow-hidden">
                <CardContent className="p-5 md:p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[11px] font-bold shadow-sm">1</div>
                    <h3 className="text-sm font-bold text-foreground tracking-wide">Qué hacer ahora mismo</h3>
                  </div>
                  <ul className="space-y-3">
                    {diagnosis.actionableSteps.map((s, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.46 + i * 0.1 }}
                        className="flex gap-3 text-muted-foreground text-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{s}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recommended products */}
            {diagnosis.recommendedProducts && diagnosis.recommendedProducts.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48 }}>
                <div className="flex items-center gap-2.5 mb-3 px-1">
                  <ShoppingBag className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-bold text-foreground tracking-wide">Productos recomendados</h3>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {diagnosis.recommendedProducts.map((product: RecommendedProduct, i: number) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.52 + i * 0.08 }}
                      className="flex gap-4 items-start bg-amber-50/60 border border-amber-200/60 rounded-2xl p-4"
                    >
                      <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                        <ShoppingBag className="w-4 h-4 text-amber-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 flex-wrap">
                          <p className="font-semibold text-sm text-foreground">{product.name}</p>
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-100 rounded-full px-2 py-0.5 shrink-0">{product.category}</span>
                        </div>
                        <p className="text-muted-foreground text-xs leading-relaxed mt-1">{product.reason}</p>
                        <p className="text-[11px] text-amber-600/80 flex items-center gap-1 mt-1.5 font-medium">
                          <MapPin className="w-3 h-3" />
                          {product.where}
                        </p>
                        {/* Affiliate buy links — country-aware */}
                        {(() => {
                          const ML_DOMAINS: Record<string, string> = {
                            PE: "mercadolibre.com.pe", MX: "mercadolibre.com.mx",
                            AR: "mercadolibre.com.ar", CO: "mercadolibre.com.co",
                            CL: "mercadolibre.cl",    EC: "mercadolibre.com.ec",
                            UY: "mercadolibre.com.uy", BO: "mercadolibre.com.bo",
                            PY: "mercadolibre.com.py", VE: "mercadolibre.com.ve",
                            BR: "mercadolibre.com.br", CR: "mercadolibre.co.cr",
                            PA: "mercadolibre.com.pa", DO: "mercadolibre.com.do",
                          };
                          const domain = ML_DOMAINS[userCountry] ?? "mercadolibre.com";
                          const query = encodeURIComponent(product.name);
                          const mlUrl = `https://www.${domain}/jm/search?as_word=${query}&utm_source=pawguide`;
                          const hasAmazon = ["MX"].includes(userCountry);
                          const amazonUrl = `https://www.amazon.com.mx/s?k=${query}&tag=pawguide-20`;
                          return (
                            <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                              <a
                                href={mlUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold text-white transition-all hover:scale-[1.03] active:scale-[0.98]"
                                style={{ background: "#FFE600", color: "#333" }}
                              >
                                <span className="text-base leading-none">🛒</span>
                                Ver en MercadoLibre
                              </a>
                              {hasAmazon && (
                                <a
                                  href={amazonUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all hover:scale-[1.03]"
                                  style={{ background: "#FF9900", color: "white" }}
                                >
                                  <span className="text-base leading-none">📦</span>
                                  Ver en Amazon
                                </a>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Medium-term plan — timeline style */}
            {diagnosis.mediumTermPlan && diagnosis.mediumTermPlan.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Card className="border border-primary/20 shadow-md rounded-2xl overflow-hidden bg-primary/[0.03]">
                  <CardContent className="p-5 md:p-6">
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[11px] font-bold shadow-sm">2</div>
                      <div>
                        <h3 className="text-sm font-bold text-foreground tracking-wide">Plan a mediano plazo</h3>
                        <p className="text-[11px] text-muted-foreground">Próximas 2–6 semanas</p>
                      </div>
                    </div>
                    {/* Timeline */}
                    <div className="relative pl-4">
                      <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-primary/15 rounded-full" />
                      <ul className="space-y-4">
                        {diagnosis.mediumTermPlan.map((s, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.56 + i * 0.08 }}
                            className="flex gap-3 text-muted-foreground text-sm relative"
                          >
                            <div className="w-4 h-4 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center shrink-0 mt-0.5 -ml-4 z-10">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            </div>
                            <span className="leading-relaxed">{s}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Watch for */}
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.62 }}>
              <Card className="border border-border/40 shadow-md bg-card rounded-2xl overflow-hidden">
                <CardContent className="p-5 md:p-6">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-[11px] font-bold shadow-sm">3</div>
                    <h3 className="text-sm font-bold text-foreground tracking-wide">Qué vigilar</h3>
                  </div>
                  <ul className="space-y-3">
                    {diagnosis.watchFor.map((watch, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.58 + i * 0.1 }}
                        className="flex gap-3 text-muted-foreground text-sm"
                      >
                        <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{watch}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Vet guidance */}
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
              <Card className="border border-rose-200/70 shadow-md rounded-2xl overflow-hidden bg-rose-50/70">
                <CardContent className="p-5 md:p-6">
                  <h3 className="text-sm font-bold text-rose-700 flex items-center gap-2 mb-2">
                    <ShieldAlert className="w-4 h-4" />
                    Cuándo buscar atención presencial
                  </h3>
                  <p className="text-rose-700/80 text-sm leading-relaxed">{diagnosis.vetGuidance}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* ── Action buttons: PDF + WhatsApp ── */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.82 }}
              className="grid grid-cols-2 gap-3"
            >
              <button
                onClick={() => generatePlanPDF(
                  data.petName ?? "Mascota",
                  data.petType ?? "Perro",
                  data.breed,
                  data.description ?? "",
                  diagnosis,
                  breedInfo,
                )}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border-2 border-primary/20 bg-primary/5 text-primary font-semibold text-sm hover:bg-primary/10 hover:border-primary/40 transition-all"
              >
                <Download className="w-4 h-4" />
                Descargar PDF
              </button>
              <button
                onClick={() => shareViaWhatsApp(
                  data.petName ?? "Mascota",
                  data.petType ?? "Perro",
                  diagnosis,
                )}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border-2 border-emerald-200 bg-emerald-50 text-emerald-700 font-semibold text-sm hover:bg-emerald-100 hover:border-emerald-300 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Compartir
              </button>
            </motion.div>

            {/* ── Star rating ── */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-secondary/40 rounded-2xl p-5 text-center space-y-3"
            >
              <p className="text-sm font-semibold text-foreground">¿Te resultó útil esta orientación?</p>
              <StarRating onRate={(stars) => setUserRating(stars)} />
              {userRating === 0 && (
                <p className="text-xs text-muted-foreground">Tu calificación nos ayuda a mejorar</p>
              )}
            </motion.div>

            {/* Find nearby vets */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.98 }} className="pt-2">
              <button
                onClick={() => {
                  if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                      (pos) => {
                        const { latitude, longitude } = pos.coords;
                        window.open(`https://www.google.com/maps/search/veterinarias/@${latitude},${longitude},14z`, "_blank");
                      },
                      () => window.open("https://www.google.com/maps/search/veterinarias+cerca+de+mi", "_blank")
                    );
                  } else {
                    window.open("https://www.google.com/maps/search/veterinarias+cerca+de+mi", "_blank");
                  }
                }}
                className="w-full flex items-center justify-center gap-2 h-11 rounded-2xl border border-border/40 bg-muted/20 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-all"
              >
                <MapPin className="w-4 h-4" />
                Buscar veterinarias cerca de mí
              </button>
            </motion.div>

            {/* Follow-up button */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }} className="pt-2">
              <button
                onClick={() => {
                  const prev = { petType: data.petType, petName: data.petName, breed: data.breed };
                  setData(prev);
                  setAiDiagnosis(null);
                  setFollowUpQ(null);
                  setBreedInfo(null);
                  setUserRating(0);
                  setCapturedEmail("");
                  setIsAnalyzing(false);
                  setStep(1);
                }}
                className="w-full flex items-center justify-center gap-2 h-11 rounded-2xl border border-primary/30 bg-primary/5 text-sm font-semibold text-primary hover:bg-primary/10 transition-all hover:-translate-y-0.5"
              >
                <RefreshCw className="w-4 h-4" />
                Consulta de seguimiento para {data.petName || "mi mascota"}
              </button>
            </motion.div>

            {/* Reset button */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }} className="pt-1 text-center">
              <Button data-testid="button-reset" variant="ghost" onClick={reset} className="text-muted-foreground hover:text-foreground text-sm">
                Iniciar una nueva consulta
              </Button>
            </motion.div>

            {/* Disclaimer */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="text-center text-[11px] text-muted-foreground/60 leading-relaxed px-4 pb-2"
            >
              Esta orientación se basa en un protocolo de análisis de síntomas y no constituye un diagnóstico médico. Ante emergencias o síntomas graves, consulta a un veterinario presencialmente.
            </motion.p>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Terms Modal */}
      <AnimatePresence>
        {termsModalOpen && <TermsModal open={termsModalOpen} onClose={() => setTermsModalOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
