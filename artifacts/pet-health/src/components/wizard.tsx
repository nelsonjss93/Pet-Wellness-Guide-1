import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";
import { ConsultationData, evaluateSymptoms, Appetite, Duration } from "../lib/consultation-logic";
import { Heart, Sparkles, ArrowRight, ShieldAlert, CheckCircle2, AlertCircle } from "lucide-react";

export function Wizard() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<ConsultationData>>({ petType: "Perro" });
  const [isProcessing, setIsProcessing] = useState(false);

  const diagnosis = data.description && data.appetite && data.duration 
    ? evaluateSymptoms(data as ConsultationData) 
    : null;

  const nextStep = () => setStep((s) => s + 1);

  const handleStart = () => {
    if (data.petName && data.description) {
      nextStep();
    }
  };

  const handleUnlock = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(6);
    }, 1500);
  };

  const reset = () => {
    setStep(1);
    setData({ petType: "Perro" });
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6 pb-24">
      {/* Progress Indicator */}
      <div className="mb-8 flex items-center justify-center space-x-2">
        {[1, 2, 3, 4].map((i) => {
          let logicalStep = step;
          if (step === 2 || step === 3) logicalStep = 2;
          if (step === 4 || step === 5) logicalStep = 3;
          if (step === 6) logicalStep = 4;
          
          return (
            <div key={i} className="flex items-center">
              <div 
                className={`w-2.5 h-2.5 rounded-full transition-colors duration-500 ${logicalStep >= i ? 'bg-primary' : 'bg-muted-foreground/30'}`}
              />
              {i < 4 && (
                <div 
                  className={`w-8 h-[2px] transition-colors duration-500 mx-1 ${logicalStep > i ? 'bg-primary/50' : 'bg-muted-foreground/20'}`}
                />
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center p-3 bg-secondary/30 rounded-2xl mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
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
                    <button
                      data-testid="button-pet-dog"
                      onClick={() => setData({ ...data, petType: "Perro" })}
                      className={`flex-1 py-4 rounded-xl font-medium transition-all ${data.petType === "Perro" ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.02]' : 'bg-background text-muted-foreground hover:bg-secondary/50'}`}
                    >
                      Perro
                    </button>
                    <button
                      data-testid="button-pet-cat"
                      onClick={() => setData({ ...data, petType: "Gato" })}
                      className={`flex-1 py-4 rounded-xl font-medium transition-all ${data.petType === "Gato" ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.02]' : 'bg-background text-muted-foreground hover:bg-secondary/50'}`}
                    >
                      Gato
                    </button>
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

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4 mb-8">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div className="bg-card shadow-sm rounded-2xl rounded-tl-none p-5 max-w-[85%] border border-border/50">
                <p className="text-lg text-foreground">Entendido, podemos ayudarte con {data.petName}. Para tener un panorama más claro, ¿cuánto tiempo lleva así?</p>
              </div>
            </div>

            <div className="space-y-3 pl-14">
              {(["Empezó hoy", "Hace unos días", "Más de una semana"] as Duration[]).map((option) => (
                <button
                  key={option}
                  data-testid={`button-duration-${option}`}
                  onClick={() => {
                    setData({ ...data, duration: option });
                    setTimeout(nextStep, 400);
                  }}
                  className={`w-full text-left p-4 rounded-xl transition-all border ${data.duration === option ? 'bg-primary/10 border-primary text-primary font-medium' : 'bg-card border-transparent text-foreground hover:bg-secondary/30'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4 mb-8">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div className="bg-card shadow-sm rounded-2xl rounded-tl-none p-5 max-w-[85%] border border-border/50">
                <p className="text-lg text-foreground">De acuerdo. Una última pregunta: ¿{data.petName} sigue comiendo y bebiendo con normalidad?</p>
              </div>
            </div>

            <div className="space-y-3 pl-14">
              {(["Sí, con normalidad", "Menos de lo habitual", "No come nada"] as Appetite[]).map((option) => (
                <button
                  key={option}
                  data-testid={`button-appetite-${option}`}
                  onClick={() => {
                    setData({ ...data, appetite: option });
                    setTimeout(nextStep, 600);
                  }}
                  className={`w-full text-left p-4 rounded-xl transition-all border ${data.appetite === option ? 'bg-primary/10 border-primary text-primary font-medium' : 'bg-card border-transparent text-foreground hover:bg-secondary/30'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {(step === 4 || step === 5) && diagnosis && (
          <motion.div 
            key="step4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif mb-2">Evaluación inicial</h2>
              <p className="text-muted-foreground text-lg">Analizamos los síntomas de {data.petName}.</p>
            </div>

            <Card className="border-none shadow-lg bg-card/80 backdrop-blur-sm rounded-[2rem] overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Posibles causas</h3>
                    <p className="text-xl font-medium text-foreground">{diagnosis.category}</p>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 ${
                    diagnosis.riskLevel === 'Bajo' ? 'bg-emerald-100 text-emerald-800' :
                    diagnosis.riskLevel === 'Medio' ? 'bg-amber-100 text-amber-800' :
                    'bg-rose-100 text-rose-800'
                  }`}>
                    {diagnosis.riskLevel === 'Bajo' && <CheckCircle2 className="w-4 h-4" />}
                    {diagnosis.riskLevel === 'Medio' && <AlertCircle className="w-4 h-4" />}
                    {diagnosis.riskLevel === 'Alto' && <ShieldAlert className="w-4 h-4" />}
                    Riesgo {diagnosis.riskLevel}
                  </div>
                </div>

                <div className="space-y-3">
                  {diagnosis.causes.map((cause, i) => (
                    <div key={i} className="flex items-start gap-3 bg-background/50 p-3 rounded-xl">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <p className="text-foreground">{cause}</p>
                    </div>
                  ))}
                </div>

                {/* Blurred teaser section */}
                <div className="relative mt-8 rounded-2xl overflow-hidden bg-background">
                  <div className="p-6 blur-[6px] opacity-60 pointer-events-none select-none">
                    <h3 className="font-medium text-lg mb-2">Qué hacer ahora mismo</h3>
                    <p className="mb-4 text-muted-foreground">La recomendación completa incluye pasos concretos, señales de alerta y orientación veterinaria personalizada para tu mascota.</p>
                    <ul className="space-y-2">
                      <li className="h-4 bg-muted-foreground/20 rounded w-3/4"></li>
                      <li className="h-4 bg-muted-foreground/20 rounded w-5/6"></li>
                    </ul>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/60 to-transparent flex flex-col items-center justify-end p-6 pb-8">
                    <div className="bg-card p-6 rounded-2xl shadow-xl w-full text-center border border-border/50 max-w-sm mx-auto">
                      <Sparkles className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                      <h4 className="text-lg font-medium mb-2">Desbloquea la guía completa</h4>
                      <p className="text-sm text-muted-foreground mb-5">
                        Ya tenemos una idea clara de lo que puede estarle pasando a {data.petName}. Desbloquea la recomendación completa para saber exactamente qué hacer.
                      </p>
                      <Button 
                        data-testid="button-unlock"
                        onClick={handleUnlock}
                        disabled={isProcessing}
                        className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white font-medium rounded-xl h-12 shadow-lg shadow-amber-500/20"
                      >
                        {isProcessing ? "Desbloqueando..." : "Desbloquear recomendación completa"}
                      </Button>
                      <p className="text-[10px] text-muted-foreground mt-3 uppercase tracking-wider">(Pago simulado)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === 6 && diagnosis && (
          <motion.div 
            key="step6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center p-3 bg-emerald-100 rounded-full mb-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-3xl font-serif mb-2">Tu plan de acción</h2>
              <p className="text-muted-foreground text-lg">Pasos claros para ayudar a {data.petName} a sentirse mejor.</p>
            </div>

            <Card className="border-none shadow-xl bg-card/80 backdrop-blur-sm rounded-[2rem] overflow-hidden">
              <CardContent className="p-0">
                <div className="p-6 md:p-8 bg-primary/5 border-b border-primary/10">
                  <h3 className="text-lg font-medium text-primary mb-3">Qué podría estar pasando</h3>
                  <p className="text-foreground leading-relaxed">{diagnosis.explanation}</p>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  <div>
                    <h3 className="text-lg font-medium text-foreground flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm">1</div>
                      Qué hacer ahora mismo
                    </h3>
                    <ul className="space-y-3 pl-2">
                      {diagnosis.actionableSteps.map((s, i) => (
                        <li key={i} className="flex gap-3 text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <span className="leading-relaxed">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-foreground flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm">2</div>
                      Qué vigilar
                    </h3>
                    <ul className="space-y-3 pl-2">
                      {diagnosis.watchFor.map((watch, i) => (
                        <li key={i} className="flex gap-3 text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary-foreground/40 mt-2 shrink-0" />
                          <span className="leading-relaxed">{watch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-rose-50 rounded-2xl p-6 border border-rose-100">
                    <h3 className="text-lg font-medium text-rose-800 flex items-center gap-2 mb-2">
                      <ShieldAlert className="w-5 h-5" />
                      Cuándo ir al veterinario
                    </h3>
                    <p className="text-rose-700 leading-relaxed">{diagnosis.vetGuidance}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="pt-4 text-center">
              <Button data-testid="button-reset" variant="ghost" onClick={reset} className="text-muted-foreground hover:text-foreground">
                Iniciar una nueva consulta
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
