import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";
import { ConsultationData, evaluateSymptoms, Appetite, Duration } from "../lib/consultation-logic";
import { Heart, Sparkles, ArrowRight, ShieldAlert, CheckCircle2, AlertCircle, Lock, Unlock } from "lucide-react";
import { FaDog, FaCat } from "react-icons/fa";

/* ── Typing bubble ──────────────────────────────────────── */
function TypingBubble() {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
        <Heart className="w-5 h-5 text-primary" />
      </div>
      <div className="bg-card shadow-sm rounded-2xl rounded-tl-none px-5 py-4 border border-border/50 flex items-center gap-1.5 h-14">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-2 h-2 rounded-full bg-primary/50 block"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Chat question wrapper with typing delay ────────────── */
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
    Bajo:  { pct: 30,  color: "bg-emerald-400", label: "Bajo",  text: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", icon: <CheckCircle2 className="w-4 h-4" /> },
    Medio: { pct: 65,  color: "bg-amber-400",   label: "Medio", text: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-200",   icon: <AlertCircle  className="w-4 h-4" /> },
    Alto:  { pct: 100, color: "bg-rose-500",    label: "Alto",  text: "text-rose-700",    bg: "bg-rose-50",    border: "border-rose-200",    icon: <ShieldAlert  className="w-4 h-4" /> },
  }[level];

  return (
    <div className={`rounded-2xl p-4 border ${config.bg} ${config.border}`}>
      <div className={`flex items-center gap-2 text-sm font-medium mb-2 ${config.text}`}>
        {config.icon}
        Nivel de riesgo: <span className="font-semibold">{config.label}</span>
      </div>
      <div className="h-2.5 bg-white/60 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${config.color}`}
          initial={{ width: 0 }}
          animate={{ width: `${config.pct}%` }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
        />
      </div>
    </div>
  );
}

/* ── Progress bar ───────────────────────────────────────── */
const STEP_LABELS = ["Mascota", "Preguntas", "Resultados", "Plan"];

function ProgressBar({ step }: { step: number }) {
  let logical = step;
  if (step === 2 || step === 3) logical = 2;
  if (step === 4 || step === 5) logical = 3;
  if (step === 6) logical = 4;

  return (
    <div className="mb-10 flex items-center justify-center gap-0">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center">
          <div className="flex flex-col items-center gap-1.5">
            <motion.div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-colors duration-500 ${
                logical > i
                  ? "bg-primary border-primary text-primary-foreground"
                  : logical === i
                  ? "border-primary text-primary bg-primary/10"
                  : "border-muted-foreground/20 text-muted-foreground/40 bg-transparent"
              }`}
              animate={logical === i ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              {logical > i ? <CheckCircle2 className="w-4 h-4" /> : i}
            </motion.div>
            <span className={`text-[10px] font-medium tracking-wide transition-colors duration-300 ${logical >= i ? "text-primary" : "text-muted-foreground/40"}`}>
              {STEP_LABELS[i - 1]}
            </span>
          </div>
          {i < 4 && (
            <div className="w-10 md:w-14 h-[2px] mb-5 mx-1 overflow-hidden bg-muted-foreground/15 rounded-full">
              <motion.div
                className="h-full bg-primary/60 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: logical > i ? "100%" : "0%" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Main Wizard ────────────────────────────────────────── */
export function Wizard() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<ConsultationData>>({ petType: "Perro" });
  const [isProcessing, setIsProcessing] = useState(false);

  const diagnosis = data.description && data.appetite && data.duration
    ? evaluateSymptoms(data as ConsultationData)
    : null;

  const nextStep = () => setStep((s) => s + 1);

  const handleStart = () => {
    if (data.petName && data.description) nextStep();
  };

  const handleUnlock = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(6);
    }, 2000);
  };

  const reset = () => {
    setStep(1);
    setData({ petType: "Perro" });
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6 pb-24">
      <ProgressBar step={step} />

      <AnimatePresence mode="wait">

        {/* ── STEP 1: Pet info ── */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="text-center mb-10">
              <motion.div
                className="inline-flex items-center justify-center p-4 bg-secondary/40 rounded-3xl mb-5"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart className="w-9 h-9 text-primary" />
              </motion.div>
              <h1 className="text-3xl md:text-4xl font-serif text-foreground mb-3 tracking-tight">Cuéntanos sobre tu mascota</h1>
              <p className="text-muted-foreground text-lg max-w-md mx-auto">Estamos aquí para ayudarte. Vamos a descubrir juntos qué está pasando.</p>
            </div>

            <Card className="border-none shadow-xl bg-card/80 backdrop-blur-sm rounded-[2rem] overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-foreground ml-1">Nombre de tu mascota</label>
                  <Input
                    placeholder="Ej. Luna, Max, Bella..."
                    className="h-14 rounded-xl text-lg px-4 bg-background border-transparent focus-visible:ring-primary/50 transition-all"
                    value={data.petName || ""}
                    onChange={(e) => setData({ ...data, petName: e.target.value })}
                    data-testid="input-pet-name"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-foreground ml-1">¿Es un perro o un gato?</label>
                  <div className="flex gap-3">
                    {([
                      { type: "Perro" as const, icon: <FaDog className="w-6 h-6" />, label: "Perro" },
                      { type: "Gato"  as const, icon: <FaCat  className="w-6 h-6" />, label: "Gato"  },
                    ]).map(({ type, icon, label }) => (
                      <button
                        key={type}
                        data-testid={`button-pet-${type.toLowerCase()}`}
                        onClick={() => setData({ ...data, petType: type })}
                        className={`flex-1 flex flex-col items-center justify-center gap-2 py-5 rounded-2xl font-medium transition-all duration-200 ${
                          data.petType === type
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-[1.03]"
                            : "bg-background text-muted-foreground hover:bg-secondary/50 hover:scale-[1.01]"
                        }`}
                      >
                        {icon}
                        <span className="text-sm">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <label className="text-sm font-medium text-foreground ml-1">¿Qué está pasando?</label>
                  <Textarea
                    placeholder="Describe brevemente lo que notaste. Por ejemplo: 'Se rasca las orejas constantemente' o 'No tocó el desayuno'..."
                    className="min-h-[120px] rounded-xl text-base p-4 bg-background border-transparent focus-visible:ring-primary/50 transition-all resize-none"
                    value={data.description || ""}
                    onChange={(e) => setData({ ...data, description: e.target.value })}
                    data-testid="textarea-description"
                  />
                </div>

                <Button
                  data-testid="button-start"
                  onClick={handleStart}
                  disabled={!data.petName || !data.description}
                  className="w-full h-14 rounded-xl text-lg font-medium shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all mt-4"
                >
                  Iniciar evaluación
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ── STEP 2: Duration question ── */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            className="space-y-6"
          >
            <ChatQuestion questionKey="duration">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div className="bg-card shadow-sm rounded-2xl rounded-tl-none p-5 max-w-[85%] border border-border/50">
                    <p className="text-lg text-foreground">Entendido, podemos ayudarte con <span className="font-semibold text-primary">{data.petName}</span>. Para tener un panorama más claro, ¿cuánto tiempo lleva así?</p>
                  </div>
                </div>

                <div className="space-y-3 pl-14">
                  {(["Empezó hoy", "Hace unos días", "Más de una semana"] as Duration[]).map((option, i) => (
                    <motion.button
                      key={option}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                      data-testid={`button-duration-${option}`}
                      onClick={() => {
                        setData({ ...data, duration: option });
                        setTimeout(nextStep, 400);
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all border-2 active:scale-[0.98] ${
                        data.duration === option
                          ? "bg-primary/10 border-primary text-primary font-medium"
                          : "bg-card border-transparent text-foreground hover:bg-secondary/30 hover:border-primary/20"
                      }`}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>
            </ChatQuestion>
          </motion.div>
        )}

        {/* ── STEP 3: Appetite question ── */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            className="space-y-6"
          >
            <ChatQuestion questionKey="appetite">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div className="bg-card shadow-sm rounded-2xl rounded-tl-none p-5 max-w-[85%] border border-border/50">
                    <p className="text-lg text-foreground">De acuerdo. Una última pregunta: ¿<span className="font-semibold text-primary">{data.petName}</span> sigue comiendo y bebiendo con normalidad?</p>
                  </div>
                </div>

                <div className="space-y-3 pl-14">
                  {(["Sí, con normalidad", "Menos de lo habitual", "No come nada"] as Appetite[]).map((option, i) => (
                    <motion.button
                      key={option}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                      data-testid={`button-appetite-${option}`}
                      onClick={() => {
                        setData({ ...data, appetite: option });
                        setTimeout(nextStep, 600);
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all border-2 active:scale-[0.98] ${
                        data.appetite === option
                          ? "bg-primary/10 border-primary text-primary font-medium"
                          : "bg-card border-transparent text-foreground hover:bg-secondary/30 hover:border-primary/20"
                      }`}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>
            </ChatQuestion>
          </motion.div>
        )}

        {/* ── STEP 4/5: Partial results + paywall ── */}
        {(step === 4 || step === 5) && diagnosis && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h2 className="text-3xl font-serif mb-2">Evaluación inicial</h2>
              <p className="text-muted-foreground">Analizamos los síntomas de <span className="font-semibold text-foreground">{data.petName}</span>.</p>
            </div>

            <Card className="border-none shadow-lg bg-card/80 backdrop-blur-sm rounded-[2rem] overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-5">

                {/* Category */}
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">Área de interés</p>
                  <p className="text-2xl font-serif text-foreground">{diagnosis.category}</p>
                </div>

                {/* Risk meter */}
                <RiskMeter level={diagnosis.riskLevel} />

                {/* Causes — staggered */}
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Posibles causas</p>
                  <div className="space-y-2">
                    {diagnosis.causes.map((cause, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.12 }}
                        className="flex items-start gap-3 bg-background/60 p-3.5 rounded-xl"
                      >
                        <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-[10px] font-bold text-primary">{i + 1}</span>
                        </div>
                        <p className="text-foreground text-sm leading-relaxed">{cause}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Locked/Blurred teaser */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="relative rounded-2xl overflow-hidden"
                >
                  {/* Blurred content */}
                  <div className="p-5 blur-[7px] opacity-50 pointer-events-none select-none bg-background/40 rounded-2xl">
                    <h3 className="font-medium text-lg mb-3">Qué hacer ahora mismo</h3>
                    <div className="space-y-2">
                      <div className="h-3.5 bg-muted-foreground/20 rounded-full w-4/5" />
                      <div className="h-3.5 bg-muted-foreground/20 rounded-full w-3/5" />
                      <div className="h-3.5 bg-muted-foreground/20 rounded-full w-5/6" />
                    </div>
                    <h3 className="font-medium text-lg mt-5 mb-3">Cuándo ir al veterinario</h3>
                    <div className="space-y-2">
                      <div className="h-3.5 bg-muted-foreground/20 rounded-full w-full" />
                      <div className="h-3.5 bg-muted-foreground/20 rounded-full w-2/3" />
                    </div>
                  </div>

                  {/* Lock overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-background/70 backdrop-blur-[2px] absolute inset-0 rounded-2xl" />
                    <div className="relative flex flex-col items-center gap-2 text-muted-foreground">
                      <Lock className="w-7 h-7" />
                      <span className="text-sm font-medium">Contenido bloqueado</span>
                    </div>
                  </div>
                </motion.div>
              </CardContent>
            </Card>

            {/* Paywall card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Card className="border-none overflow-hidden rounded-[2rem] shadow-xl">
                <div className="bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 p-0.5 rounded-[2rem]">
                  <div className="bg-card rounded-[calc(2rem-2px)] p-6 md:p-8 text-center space-y-4">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-50 rounded-2xl">
                      <Sparkles className="w-7 h-7 text-amber-500" />
                    </div>
                    <div>
                      <h4 className="text-xl font-serif mb-2">Ya sabemos qué le pasa a {data.petName}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">
                        Desbloquea la recomendación completa para saber exactamente qué hacer, qué vigilar y cuándo acudir al veterinario.
                      </p>
                    </div>
                    <Button
                      data-testid="button-unlock"
                      onClick={handleUnlock}
                      disabled={isProcessing}
                      className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-semibold rounded-xl h-13 shadow-lg shadow-amber-500/30 hover:-translate-y-0.5 transition-all text-base"
                    >
                      {isProcessing ? (
                        <span className="flex items-center gap-2">
                          <motion.span
                            className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white block"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          />
                          Procesando...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Unlock className="w-4 h-4" />
                          Desbloquear recomendación completa
                        </span>
                      )}
                    </Button>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Pago simulado — sin cargo real</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}

        {/* ── STEP 6: Full response ── */}
        {step === 6 && diagnosis && (
          <motion.div
            key="step6"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                className="inline-flex items-center justify-center p-4 bg-emerald-100 rounded-full mb-4"
              >
                <CheckCircle2 className="w-9 h-9 text-emerald-600" />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="text-3xl font-serif mb-1"
              >
                Tu plan de acción
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="text-muted-foreground"
              >
                Pasos claros para ayudar a <span className="font-semibold text-foreground">{data.petName}</span> a sentirse mejor.
              </motion.p>
            </div>

            {/* What might be happening */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card className="border-none shadow-lg bg-primary/5 rounded-2xl overflow-hidden border border-primary/10">
                <CardContent className="p-6">
                  <h3 className="text-base font-semibold text-primary mb-2">Qué podría estar pasando</h3>
                  <p className="text-foreground leading-relaxed text-sm">{diagnosis.explanation}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Actions */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}>
              <Card className="border-none shadow-lg bg-card/80 rounded-2xl overflow-hidden">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">1</div>
                    <h3 className="text-base font-semibold text-foreground">Qué hacer ahora mismo</h3>
                  </div>
                  <ul className="space-y-3">
                    {diagnosis.actionableSteps.map((s, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.48 + i * 0.1 }}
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

            {/* Watch for */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.56 }}>
              <Card className="border-none shadow-lg bg-card/80 rounded-2xl overflow-hidden">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-bold">2</div>
                    <h3 className="text-base font-semibold text-foreground">Qué vigilar</h3>
                  </div>
                  <ul className="space-y-3">
                    {diagnosis.watchFor.map((watch, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.62 + i * 0.1 }}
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
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
              <Card className="border-none shadow-lg rounded-2xl overflow-hidden bg-rose-50 border border-rose-100">
                <CardContent className="p-6">
                  <h3 className="text-base font-semibold text-rose-800 flex items-center gap-2 mb-2">
                    <ShieldAlert className="w-4 h-4" />
                    Cuándo ir al veterinario
                  </h3>
                  <p className="text-rose-700 text-sm leading-relaxed">{diagnosis.vetGuidance}</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="pt-2 text-center"
            >
              <Button data-testid="button-reset" variant="ghost" onClick={reset} className="text-muted-foreground hover:text-foreground">
                Iniciar una nueva consulta
              </Button>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
