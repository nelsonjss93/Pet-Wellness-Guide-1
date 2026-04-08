import { useState } from "react";
import { Heart, Send, CheckCheck, Mic } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

export function Chat() {
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "¡Hola! 👋 Soy PawVet, tu asistente veterinario. Estoy aquí para ayudarte con la salud de tu mascota." },
    { from: "bot", text: "Para comenzar, ¿cuál es el nombre de tu mascota?" },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    const next: Msg[] = [...messages, { from: "user", text: input }];
    setInput("");
    setStep(s => s + 1);

    const responses = [
      `¡Qué nombre tan lindo! 🐾 ¿Tu mascota es un perro, gato u otra especie?`,
      `Perfecto. ¿Qué síntomas o cambios has notado últimamente?`,
      `Entendido. Estoy analizando lo que me dices para prepararte una evaluación personalizada... ✨`,
    ];

    const reply = responses[step] ?? "Gracias, estoy preparando tu evaluación...";
    setTimeout(() => {
      setMessages([...next, { from: "bot", text: reply }]);
    }, 600);
    setMessages(next);
  };

  return (
    <div
      className="min-h-screen flex flex-col font-['Inter',sans-serif]"
      style={{ background: "linear-gradient(160deg, #EEF2FF 0%, #F5F3FF 50%, #FDF2F8 100%)" }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-6 py-4 border-b"
        style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", borderColor: "rgba(99,102,241,0.12)" }}
      >
        <div className="relative">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            <span className="text-white text-lg">🐾</span>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">PawVet · Asistente Veterinario</p>
          <p className="text-xs text-green-500 font-medium">En línea ahora</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 rounded-full px-3 py-1"
            style={{ background: "rgba(99,102,241,0.1)" }}
          >
            <Heart className="w-3 h-3 text-indigo-500" />
            <span className="text-xs text-indigo-600 font-medium">PawGuide</span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="flex gap-1.5 px-6 py-3" style={{ background: "rgba(255,255,255,0.5)" }}>
        {["Datos", "Síntomas", "Análisis", "Plan"].map((label, i) => (
          <div key={label} className="flex-1 flex flex-col gap-1">
            <div
              className="h-1 rounded-full transition-all duration-500"
              style={{ background: i <= step ? "linear-gradient(90deg, #6366f1, #8b5cf6)" : "rgba(99,102,241,0.15)" }}
            />
            <span className={`text-[10px] font-medium ${i <= step ? "text-indigo-500" : "text-gray-400"}`}>{label}</span>
          </div>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex items-end gap-3 ${msg.from === "user" ? "flex-row-reverse" : ""}`}>
            {msg.from === "bot" && (
              <div
                className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
              >
                <span className="text-sm">🐾</span>
              </div>
            )}
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.from === "bot"
                  ? "rounded-tl-sm text-gray-800"
                  : "rounded-tr-sm text-white"
              }`}
              style={
                msg.from === "bot"
                  ? { background: "white", border: "1px solid rgba(99,102,241,0.1)" }
                  : { background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }
              }
            >
              {msg.text}
              {msg.from === "user" && (
                <div className="flex justify-end mt-1">
                  <CheckCheck className="w-3 h-3 text-indigo-200" />
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Quick replies — only show at start */}
        {step === 0 && (
          <div className="flex gap-2 pl-11 flex-wrap">
            {["Luna", "Max", "Bella", "Rocky"].map(name => (
              <button
                key={name}
                onClick={() => { setInput(name); }}
                className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all hover:bg-indigo-50"
                style={{
                  background: "white",
                  border: "1px solid rgba(99,102,241,0.25)",
                  color: "#6366f1"
                }}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Pet type selector — shown at step 1 */}
      {step === 1 && (
        <div className="px-6 pb-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Perro", emoji: "🐕" },
              { label: "Gato", emoji: "🐈" },
              { label: "Otro", emoji: "🐾" },
            ].map(({ label, emoji }) => (
              <button
                key={label}
                onClick={() => {
                  const msgs = [...messages, { from: "user" as const, text: `${emoji} ${label}` }];
                  const reply = "Entendido. ¿Y cuál es la raza de tu mascota? (puedes omitir esta parte si no la sabes)";
                  setTimeout(() => setMessages([...msgs, { from: "bot" as const, text: reply }]), 500);
                  setMessages(msgs);
                  setStep(s => s + 1);
                }}
                className="flex flex-col items-center gap-1 py-3 rounded-xl text-sm font-medium border transition-all hover:bg-indigo-50/50"
                style={{ background: "white", border: "1px solid rgba(99,102,241,0.15)", color: "#4b5563" }}
              >
                <span className="text-2xl">{emoji}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div
        className="px-5 py-4 border-t"
        style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "blur(12px)", borderColor: "rgba(99,102,241,0.12)" }}
      >
        <div
          className="flex items-center gap-3 rounded-2xl px-4 py-2.5"
          style={{ background: "white", border: "1px solid rgba(99,102,241,0.2)" }}
        >
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder={step === 0 ? "Escribe el nombre de tu mascota..." : "Tu respuesta..."}
            className="flex-1 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
          />
          <button className="text-gray-300 hover:text-gray-400 transition-colors">
            <Mic className="w-4 h-4" />
          </button>
          <button
            onClick={handleSend}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:opacity-90 shrink-0"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            <Send className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-400 mt-2">PawGuide · Orientación veterinaria con IA · Gratuito</p>
      </div>
    </div>
  );
}
