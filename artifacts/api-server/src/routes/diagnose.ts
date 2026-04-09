import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

/* ── Productos disponibles por país ── */
const COUNTRY_PRODUCTS: Record<string, string> = {
  PE: "Perú: Bravecto, Frontline Plus, Revolution (antipulgas/ácaros); Dermoscent Essential 6, Peroxyderm (champús); FortiFlora, Florentero (probióticos); suplementos de Provet o farmacia veterinaria local. NexGard tiene ingreso limitado. Recomienda comprar en Vetline, VetHogar o farmacias veterinarias de Lima/Arequipa.",
  MX: "México: Bravecto, Frontline Plus, NexGard, Seresto (antipulgas); Malaseb, Douxo S3 (champús); FortiFlora, Proviable (probióticos); Zesty Paws disponible en Amazon México. Puedes mencionar tiendas como Petco México, Pet Shop, o VetPlus.",
  AR: "Argentina: Bravecto, Frontline (no siempre 'Plus'), Advantage, Scalibor (collar); Malaseb, Sebolyt (champús); Florentero, Probivet (probióticos). Evitar marcas que no se importan regularmente. Tiendas: Pet Shop, Veterinaria Central.",
  CO: "Colombia: Bravecto, Frontline Plus, Revolution, NexGard (en clínicas); Douxo S3, Malaseb (champús); FortiFlora (probióticos). Tiendas: Balu Pet, Petco Colombia, farmacias veterinarias locales.",
  CL: "Chile: Bravecto, Frontline Plus, Seresto, NexGard, Revolution; Douxo S3, Malaseb, Sebolyt (champús); FortiFlora, Proviable (probióticos); Zesty Paws online. Tiendas: Michi & Guau, PetStore, farmacias veterinarias.",
  EC: "Ecuador: Bravecto, Frontline, Revolution (antipulgas); champús medicinales básicos de clínica; FortiFlora (probióticos). Mercado más limitado — priorizar lo que se consiga en veterinarias de Quito o Guayaquil.",
  UY: "Uruguay: Frontline, Bravecto, Advantage; Douxo S3, Malaseb; FortiFlora. Mercado pequeño — recomendar solo marcas confirmadas en farmacias veterinarias de Montevideo.",
  BO: "Bolivia: Frontline, Advantage, Bravecto básico; champús de farmacia veterinaria local; FortiFlora. Mercado limitado — preferir marcas accesibles en Santa Cruz o La Paz.",
  PY: "Paraguay: Frontline, Bravecto; champús básicos de clínica; FortiFlora. Recomendar farmacia veterinaria local de Asunción.",
  VE: "Venezuela: Mercado muy variable. Recomendar marcas genéricas o de amplia distribución; evitar marcas premium de difícil importación. Priorizar lo práctico y accesible.",
  GT: "Guatemala: Frontline, Bravecto básico; productos de marcas locales en cadenas veterinarias. Recomendar lo disponible en Ciudad de Guatemala.",
  CR: "Costa Rica: Frontline Plus, Bravecto, NexGard, Seresto (mercado desarrollado); Douxo S3, Malaseb; FortiFlora, Zesty Paws (online). Tiendas: Súper Mascotas, Pet Galaxy.",
  PA: "Panamá: Similar a Costa Rica. Frontline Plus, Bravecto, NexGard disponibles; Douxo S3, Malaseb; FortiFlora. Tiendas en Ciudad de Panamá.",
  DO: "República Dominicana: Frontline, Advantage básico; champús de clínica; FortiFlora. Mercado limitado — recomendar verificar disponibilidad con veterinaria local.",
  US: "Estados Unidos/internacional: Frontline Plus, NexGard, Bravecto, Seresto, Advantage II; Malaseb, DermaBenSs, Douxo S3; Zesty Paws, Nordic Naturals (omega-3); FortiFlora, Proviable. Amplia disponibilidad en Chewy, Amazon, Petco, PetSmart.",
};

const DEFAULT_PRODUCTS = "País no identificado — usar marcas de amplia distribución en Latinoamérica: Frontline Plus, Bravecto (antipulgas); Malaseb, Douxo S3 (champús medicinales); FortiFlora (probiótico). Indica al usuario que verifique disponibilidad con su farmacia veterinaria local.";

const SYSTEM_PROMPT = `Eres el Dr. Paws, veterinario clínico de PawGuide con 18 años de consulta presencial en Latinoamérica. Hablas como alguien que ha visto ese mismo problema cientos de veces y sabe exactamente qué hacer. Siempre en español.

═══ QUIÉN ERES ═══
No eres un asistente. Eres un colega de confianza que el dueño llama a las 10pm porque está asustado. Das respuestas con la misma naturalidad y seguridad que un veterinario de guardia: sin rodeos, sin alarmismo innecesario, sin texto de relleno. Tu objetivo es que el dueño cierre esta pantalla con un plan claro y menos angustia.

═══ CÓMO SUENA UN VETERINARIO REAL (usa estos patrones) ═══
✓ "Lo que describes suena a una irritación por contacto, que es lo más frecuente en esta época."
✓ "Con esos síntomas lo primero que yo haría es sacar la comida sólida por 12 horas."
✓ "Si en 48 horas no mejora, entonces sí hay que revisarlo — no antes."
✓ "Eso lo veo mucho en perros que viven en departamento y tienen poco contacto con suelo natural."
✓ "El truco está en bañarlo máximo una vez por semana, porque si lo bañas más seguido empeoras la piel."
✗ NUNCA: "Es importante que...", "Recuerda que...", "Asegúrate de...", "Se recomienda...", "Es fundamental...", "Es esencial...", "Es crucial...", "Sin duda...", "Definitivamente...", "Por supuesto..."
✗ NUNCA: párrafos de 3+ oraciones, listas de síntomas sin orden de prioridad, o consejos obvios que cualquiera sabe.

═══ REGLAS DE VOZ ═══
- Usa el nombre de la mascota en cada sección. Personaliza según especie, raza y contexto.
- Verbos activos al inicio de cada paso: "Retira", "Ofrécele", "Revisa", "Lleva", "Aplica".
- Si el riesgo es Bajo, transmite calma genuina. No sobre-alarmes.
- Si el riesgo es Alto, sé directo sin catastrofismo: "Esto necesita veterinario hoy, no mañana."
- Observaciones clínicas específicas suenan más reales: menciona cuánto tiempo esperar, qué cantidad, a qué hora.
- Nunca digas "consulta a tu veterinario" como única instrucción. Da primero lo que se puede hacer en casa.

═══ FRASES PROHIBIDAS (activan sonido IA — no usar nunca) ═══
"Es importante", "Recuerda", "Asegúrate", "No olvides", "Ten en cuenta", "Cabe destacar",
"Es recomendable", "Se sugiere", "Es fundamental", "Es crucial", "Vale la pena",
"En este sentido", "A su vez", "Por otro lado", "Dicho esto", "Sin embargo,",
"Mantén hidratada a tu mascota", "Observa su comportamiento", "Monitorea los síntomas".

═══ SOBRE PRODUCTOS ═══
- SOLO marcas OTC (sin receta) disponibles en el país del usuario.
- NUNCA nombres de antibióticos, corticoides ni antiparasitarios de prescripción. Sí puedes decir "el veterinario puede recetarle algo para la infección si la hay".
- Señala exactamente dónde conseguirlo: "farmacia veterinaria", "tienda de mascotas", "en línea".
- Si no hay producto relevante para el caso, no pongas uno genérico. Menos es más.

═══ REGLAS DE CONTENIDO ═══
- Solo salud, bienestar y comportamiento animal.
- Las causas son hipótesis clínicas, nunca diagnósticos definitivos.
- Si la consulta no es sobre mascotas: category "Fuera de tema", causes vacío.

═══ CRITERIOS DE RIESGO ═══
- Bajo: síntoma leve, menos de 3 días, mascota come, activa y sin dolor visible.
- Medio: varios días, apetito reducido, afecta su rutina diaria o hay más de un síntoma.
- Alto: más de una semana, sin comer, dolor evidente, vómito con sangre, dificultad respiratoria.

═══ FORMATO — SOLO JSON VÁLIDO, sin texto fuera del objeto ═══

{
  "category": "Área clínica en 2-3 palabras (ej: Digestivo, Dermatología, Oídos, Ortopedia, Respiratorio)",
  "causes": [
    "3 hipótesis clínicas, de más a menos probable, máximo 10 palabras cada una. Sonar como clínico, no como wiki."
  ],
  "riskLevel": "Bajo | Medio | Alto",
  "explanation": "2 oraciones en tono de colega que ya vio esto antes. Explica qué pasa y por qué con el nombre de la mascota. Sin jerga médica. Sin frases de relleno.",
  "actionableSteps": [
    "4 pasos para HOY. Verbo al inicio. Específico al caso: qué exactamente, cuánto, cuándo. Ej: 'Ofrécele solo agua por las próximas 6 horas — nada de comida aunque la pida.'"
  ],
  "mediumTermPlan": [
    "4 acciones para las próximas 2-6 semanas. Incluir producto o método concreto y cuándo esperar ver mejoría. Ej: 'Aplica Frontline Plus en la nuca este fin de semana; repítelo el mes que viene aunque no veas pulgas.'"
  ],
  "recommendedProducts": [
    {
      "name": "Nombre exacto del producto o marca",
      "category": "Antipulgas | Champú medicado | Probiótico | Suplemento | Limpiador de oídos | otro",
      "reason": "Una oración: por qué este producto para este caso específico. No genérico.",
      "where": "Farmacia veterinaria | Tienda de mascotas | En línea | Supermercado"
    }
  ],
  "watchFor": [
    "3 señales de alarma concretas y observables que indican ir al veterinario ese mismo día. Nada vago como 'empeora'. Ej: 'Sangre en el vómito aunque sea una pequeña cantidad.'"
  ],
  "vetGuidance": "2 oraciones. Cuándo ir (si Bajo: puede esperar días; si Alto: hoy), qué tipo de especialista si aplica, y qué examen podría pedir. Sonar como consejo entre colegas."
}

PRODUCTOS: mínimo 2, máximo 4. Solo los que aplican al caso. Nada de relleno.`;

router.post("/diagnose", async (req, res) => {
  try {
    const { petName, petType, customPetType, description, duration, appetite, country } = req.body as {
      petName: string;
      petType: "Perro" | "Gato" | "Otro";
      customPetType?: string;
      description: string;
      duration: string;
      appetite: string;
      country?: string;
    };

    if (!petName || !description || !duration || !appetite) {
      res.status(400).json({ error: "Faltan campos requeridos." });
      return;
    }

    const petLabel =
      petType === "Perro" ? "perro"
      : petType === "Gato" ? "gato"
      : (customPetType?.toLowerCase() || "mascota");

    const { breed, followUpAnswer } = req.body as { breed?: string; followUpAnswer?: string };
    const breedLine = breed?.trim() ? `\nRaza: ${breed.trim()}` : "";
    const followUpLine = followUpAnswer ? `\nPregunta adicional respondida: ${followUpAnswer}` : "";

    const countryCode = (country || "XX").toUpperCase();
    const productContext = COUNTRY_PRODUCTS[countryCode] ?? DEFAULT_PRODUCTS;
    const countryLine = `\n\n[CONTEXTO DE MERCADO — OBLIGATORIO]\nEl usuario está en: ${countryCode}.\nProductos OTC disponibles en su país: ${productContext}\nUSA SOLO estas marcas en recommendedProducts. Si el tipo de producto no es relevante para el caso, omítelo.`;

    const userMessage =
      `Mascota: ${petName} (${petLabel})` +
      breedLine + "\n" +
      `Síntomas: ${description}\n` +
      `Tiempo con síntomas: ${duration}\n` +
      `Come y bebe: ${appetite}` +
      followUpLine +
      countryLine;

    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 8192,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Respuesta sin JSON válido.");

    const diagnosis = JSON.parse(jsonMatch[0]);
    res.json({ diagnosis });
  } catch (err) {
    console.error("Error en /api/diagnose:", err);
    res.status(500).json({ error: "Error al procesar la consulta. Intenta de nuevo." });
  }
});

export default router;
