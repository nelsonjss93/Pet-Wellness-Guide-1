import { useState } from "react";
import { Heart, ArrowRight, Zap, Shield, Star, CheckCircle, Stethoscope } from "lucide-react";

export function Trust() {
  const [petType, setPetType] = useState<"Perro" | "Gato" | "Otro">("Perro");

  return (
    <div
      className="min-h-screen flex flex-col font-['Inter',sans-serif]"
      style={{ background: "linear-gradient(160deg, #071a0e 0%, #0a2416 40%, #0d2e1b 100%)" }}
    >
      {/* Top nav */}
      <nav className="flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
          >
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="text-white font-semibold tracking-wide">PawGuide</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-xs font-medium">Sistema en línea</span>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-5xl">

          {/* Header */}
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5"
              style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)" }}
            >
              <Zap className="w-3 h-3 text-green-400" />
              <span className="text-green-400 text-xs font-semibold tracking-widest uppercase">IA Veterinaria Avanzada</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-['Playfair_Display',serif] text-white leading-tight mb-3">
              La orientación veterinaria<br />más precisa de Latinoamérica
            </h1>
            <p className="text-gray-400 text-base max-w-lg mx-auto leading-relaxed">
              Obtén un diagnóstico preliminar en 2 minutos, personalizado para tu mascota. Sin colas. Sin esperas.
            </p>
          </div>

          {/* Card */}
          <div
            className="rounded-3xl p-8 mx-auto max-w-2xl"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Progress */}
            <div className="flex items-center gap-1.5 mb-7">
              {[1,2,3,4].map((n, i) => (
                <div key={n} className="flex items-center gap-1.5">
                  <div
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${i === 0 ? "bg-green-500 text-white" : "text-gray-600"}`}
                    style={i !== 0 ? { background: "rgba(255,255,255,0.08)" } : {}}
                  >
                    {n}
                  </div>
                  {i < 3 && <div className="flex-1 h-px" style={{ background: i === 0 ? "rgba(34,197,94,0.4)" : "rgba(255,255,255,0.08)" }} />}
                </div>
              ))}
              <span className="ml-2 text-xs text-gray-500">Paso 1 de 4</span>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2 tracking-wider uppercase">Nombre de tu mascota</label>
                <input
                  placeholder="Ej. Luna, Max..."
                  className="w-full h-11 px-4 rounded-xl text-sm text-white placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-green-500/50 transition-all"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>

              {/* Breed */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2 tracking-wider uppercase">Raza <span className="normal-case text-gray-600">(opcional)</span></label>
                <input
                  placeholder="Ej. Golden Retriever..."
                  className="w-full h-11 px-4 rounded-xl text-sm text-white placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-green-500/50 transition-all"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>

              {/* Pet type */}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-400 mb-2 tracking-wider uppercase">Tipo de mascota</label>
                <div className="grid grid-cols-3 gap-3">
                  {(["Perro", "Gato", "Otro"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setPetType(type)}
                      className="py-3.5 rounded-xl text-sm font-semibold transition-all flex flex-col items-center gap-1"
                      style={
                        petType === type
                          ? { background: "rgba(34,197,94,0.2)", border: "1px solid rgba(34,197,94,0.5)", color: "#86efac" }
                          : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#6b7280" }
                      }
                    >
                      <span className="text-xl">{type === "Perro" ? "🐕" : type === "Gato" ? "🐈" : "🐾"}</span>
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-400 mb-2 tracking-wider uppercase">¿Qué síntomas presenta?</label>
                <textarea
                  placeholder="Describe lo que observaste: comportamiento, síntomas físicos, cambios recientes..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-green-500/50 transition-all resize-none leading-relaxed"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>
            </div>

            <button
              className="mt-5 w-full h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #16a34a, #15803d)" }}
            >
              <Stethoscope className="w-4 h-4" />
              Iniciar diagnóstico
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-8 mt-8 flex-wrap">
            {[
              { icon: Shield, label: "100% privado" },
              { icon: Zap, label: "Respuesta en 30s" },
              { icon: Star, label: "4.9 / 5 en Google" },
              { icon: CheckCircle, label: "Gratis para empezar" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-green-500" />
                <span className="text-gray-500 text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
