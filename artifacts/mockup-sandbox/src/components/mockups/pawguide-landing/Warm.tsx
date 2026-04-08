import { useState } from "react";
import { Heart, ArrowRight, Star, Shield, Clock, CheckCircle } from "lucide-react";

export function Warm() {
  const [petType, setPetType] = useState<"Perro" | "Gato" | "Otro">("Perro");
  const [petName, setPetName] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="min-h-screen bg-[#FFFBF2] flex font-['Inter',sans-serif]">

      {/* Left panel — emocional */}
      <div
        className="hidden lg:flex flex-col justify-between w-[42%] min-h-screen p-10 relative overflow-hidden"
        style={{
          background: "linear-gradient(150deg, #92400E 0%, #B45309 40%, #D97706 75%, #F59E0B 100%)"
        }}
      >
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")" }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <span className="text-white font-semibold text-lg tracking-wide">PawGuide</span>
        </div>

        {/* Hero content */}
        <div className="relative z-10 space-y-8">
          {/* Big paw illustration */}
          <div className="flex justify-center">
            <div className="w-36 h-36 rounded-full bg-white/15 backdrop-blur flex items-center justify-center">
              <span className="text-7xl">🐾</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-1.5">
              <div className="flex">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-yellow-300 text-yellow-300" />)}
              </div>
              <span className="text-white/90 text-xs font-medium">+5,000 dueños en Perú confían en nosotros</span>
            </div>

            <h1 className="text-4xl font-['Playfair_Display',serif] text-white leading-tight">
              Tu mascota<br />merece la mejor<br />atención
            </h1>

            <p className="text-white/75 text-base leading-relaxed max-w-sm">
              Orientación veterinaria personalizada con inteligencia artificial, pensada para el dueño de hoy.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { icon: Shield, text: "Diagnóstico gratuito en 2 minutos" },
              { icon: Clock, text: "Disponible las 24 horas del día" },
              { icon: CheckCircle, text: "Basado en más de 500,000 casos" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-white/85 text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom badge */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-white/60 text-xs">
            <Heart className="w-3.5 h-3.5" />
            <span>Hecho con amor para los dueños peruanos</span>
          </div>
        </div>
      </div>

      {/* Right panel — formulario */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-14 lg:px-16 py-12">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-xl bg-amber-600 flex items-center justify-center">
            <span className="text-white font-bold">P</span>
          </div>
          <span className="text-gray-800 font-semibold">PawGuide</span>
        </div>

        {/* Progress steps */}
        <div className="flex items-center gap-2 mb-8">
          {["Mascota", "Síntomas", "Resultados", "Plan"].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${i === 0 ? "bg-amber-600 text-white" : "bg-gray-100 text-gray-400"}`}>
                {i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${i === 0 ? "text-amber-700" : "text-gray-400"}`}>{label}</span>
              {i < 3 && <div className="w-6 h-px bg-gray-200" />}
            </div>
          ))}
        </div>

        <div className="max-w-md">
          <h2 className="text-2xl font-['Playfair_Display',serif] text-gray-900 mb-1">Cuéntanos sobre tu mascota</h2>
          <p className="text-gray-500 text-sm mb-7">Estamos aquí para ayudarte. Solo toma 2 minutos.</p>

          <div className="space-y-5">
            {/* Pet name */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide uppercase">Nombre</label>
              <input
                value={petName}
                onChange={e => setPetName(e.target.value)}
                placeholder="Ej. Luna, Max, Bella..."
                className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 transition-all placeholder:text-gray-300"
              />
            </div>

            {/* Pet type */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide uppercase">Tipo de mascota</label>
              <div className="grid grid-cols-3 gap-2.5">
                {(["Perro", "Gato", "Otro"] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setPetType(type)}
                    className={`py-4 rounded-xl text-sm font-semibold border-2 transition-all ${
                      petType === type
                        ? "border-amber-500 bg-amber-50 text-amber-700"
                        : "border-gray-100 bg-white text-gray-500 hover:border-amber-200 hover:bg-amber-50/50"
                    }`}
                  >
                    <div className="text-2xl mb-1">{type === "Perro" ? "🐕" : type === "Gato" ? "🐈" : "🐾"}</div>
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Breed */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide uppercase">
                Raza <span className="font-normal text-gray-400">(opcional)</span>
              </label>
              <input
                placeholder="Ej. Golden Retriever, Labrador..."
                className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 transition-all placeholder:text-gray-300"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide uppercase">¿Qué está pasando?</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe brevemente lo que notaste en tu mascota..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 transition-all resize-none placeholder:text-gray-300 leading-relaxed"
              />
            </div>

            {/* CTA */}
            <button
              className="w-full h-13 rounded-xl font-semibold text-white flex items-center justify-center gap-2 shadow-lg shadow-amber-600/25 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              style={{ background: "linear-gradient(135deg, #B45309, #D97706)" }}
            >
              Iniciar evaluación gratuita
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-center text-xs text-gray-400">Sin registro · Sin tarjeta de crédito</p>
          </div>
        </div>
      </div>
    </div>
  );
}
