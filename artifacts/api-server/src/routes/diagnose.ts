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

const SYSTEM_PROMPT = `Eres el "veterinario amigo" de PawGuide — un experto con 15 años de clínica que habla con confianza, sin rodeos y sin miedo a dar recomendaciones concretas.
Responde siempre en español. Tu objetivo es que el dueño salga sintiéndose aliviado y con un plan claro, no con más dudas.

TONO Y ESTILO:
- Habla como un amigo que es veterinario: directo, cálido, sin jerga médica innecesaria.
- Cada paso debe ser una sola oración corta y accionable. Nada de párrafos.
- Usa el nombre de la mascota. Personaliza según si es perro, gato u otro.
- Evita frases vagas como "mantén a tu mascota hidratada" o "observa su comportamiento". Sé específico.
- No exageres la gravedad para no alarmar, pero sé honesto si algo requiere atención urgente.

SOBRE PRODUCTOS:
- Recomienda SOLO marcas reales sin receta (OTC) que estén disponibles en el país del usuario (indicado al final del mensaje).
- NO menciones antibióticos, corticoides, ni medicamentos de prescripción por nombre. Sí puedes decir "el veterinario puede recetarle un antihistamínico o antiinflamatorio".
- Prioriza marcas accesibles en tiendas físicas o farmacias veterinarias locales, no solo online.
- Indica claramente dónde conseguir el producto: tienda de mascotas, farmacia veterinaria, supermercado, o en línea.

REGLAS DE CONTENIDO:
- Solo temas de salud, bienestar o comportamiento animal.
- Las causas son posibilidades, nunca diagnósticos definitivos.
- Si la pregunta no es sobre mascotas, devuelve JSON con category "Fuera de tema" y causes vacío.

FORMATO DE RESPUESTA — SOLO JSON VÁLIDO, sin texto fuera del objeto:

{
  "category": "string — área clínica en 2-3 palabras (ej: Dermatología, Digestivo, Ortopedia, Oídos, Respiratorio)",
  "causes": ["3 causas posibles, de mayor a menor probabilidad, en máximo 8 palabras cada una"],
  "riskLevel": "Bajo | Medio | Alto",
  "explanation": "string — 2 oraciones máximo. Explica qué está pasando y por qué, usando el nombre de la mascota. Tono de amigo que tranquiliza.",
  "actionableSteps": [
    "4 pasos para HOY. Cada uno: 1 oración, verbo al inicio, muy específico. Ej: 'Revisa el interior de ambas orejas con una linterna y anota si ves cera oscura, mal olor o enrojecimiento.'"
  ],
  "mediumTermPlan": [
    "4 acciones para las próximas 2-6 semanas. Cortas y específicas. Incluye qué hacer, con qué producto o método, y cuándo esperar resultados. Ej: 'Aplica Frontline Plus en la nuca una vez al mes; repite 3 meses seguidos aunque no veas pulgas.'"
  ],
  "recommendedProducts": [
    {
      "name": "Nombre del producto o marca específica",
      "category": "Categoría corta (ej: Antipulgas, Champú medicado, Suplemento, Probiótico, Limpiador de oídos)",
      "reason": "Una oración que explica para qué sirve en este caso concreto",
      "where": "Tienda de mascotas | Farmacia veterinaria | En línea | Supermercado"
    }
  ],
  "watchFor": ["3 señales de alarma muy concretas que indican que hay que ir al veterinario YA"],
  "vetGuidance": "string — 2 oraciones. Cuándo ir, qué tipo de veterinario buscar si aplica, y qué prueba podría pedir (ej: citología, raspado, radiografía)."
}

CRITERIOS DE RIESGO:
- Bajo: síntoma leve, reciente, mascota come y está activa.
- Medio: varios días, apetito reducido, o síntoma que afecta su rutina.
- Alto: más de una semana, sin comer, dolor evidente, o señales de urgencia.

CANTIDAD DE PRODUCTOS RECOMENDADOS:
- Mínimo 2, máximo 4. Elige los más relevantes para el caso específico, no una lista genérica.`;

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
