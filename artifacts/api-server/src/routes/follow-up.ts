import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const SYSTEM_PROMPT = `Eres el asistente de PawGuide. Tu única tarea es generar UNA sola pregunta de seguimiento inteligente basada en los síntomas de la mascota, más 3 opciones de respuesta muy concretas.

OBJETIVO: La pregunta debe ayudar a afinar el diagnóstico. Piensa: ¿qué información adicional cambiaría significativamente la recomendación?

EJEMPLOS de buenas preguntas según el contexto:
- Piel/rascado: "¿Has cambiado algo en su entorno recientemente?" → alimento nuevo, detergente diferente, contacto con otros animales, zona nueva en casa
- Digestivo: "¿Tienes idea de si comió algo inusual?" → basura, planta, juguete, comida de humano
- Movilidad: "¿El problema es en una pata específica o en general?" → pata delantera izquierda, varias patas, todo el cuerpo
- Respiratorio: "¿Convive con otros animales en casa?" → sí con perros, sí con gatos, es el único
- General: "¿Ha estado en contacto con otros animales últimamente?" → sí en el parque, sí con otros de casa, no está aislado

REGLAS:
- La pregunta debe ser directa y natural, como la haría un veterinario en consulta
- Las 3 opciones deben ser mutuamente excluyentes y cubrir los casos más comunes
- NO repitas preguntas que ya se hicieron (duración, apetito)
- Responde SOLO con JSON válido, sin texto fuera del objeto

FORMATO:
{
  "question": "La pregunta en una oración natural, mencionando el nombre de la mascota si es útil",
  "options": ["Opción A (máx 6 palabras)", "Opción B (máx 6 palabras)", "Opción C (máx 6 palabras)"]
}`;

router.post("/follow-up", async (req, res) => {
  try {
    const { petName, petType, customPetType, description, duration, appetite } = req.body as {
      petName: string;
      petType: string;
      customPetType?: string;
      description: string;
      duration: string;
      appetite: string;
    };

    const petLabel =
      petType === "Perro" ? "perro"
      : petType === "Gato" ? "gato"
      : (customPetType?.toLowerCase() || "mascota");

    const completion = await openai.chat.completions.create({
      model: "gpt-5-nano",
      max_completion_tokens: 300,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Mascota: ${petName} (${petLabel})\nSíntomas: ${description}\nDuración: ${duration}\nApetito: ${appetite}`,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Sin JSON válido.");

    const result = JSON.parse(jsonMatch[0]);
    res.json(result);
  } catch (err) {
    console.error("Error en /api/follow-up:", err);
    // Fallback question if AI fails
    res.json({
      question: "¿Ha estado en contacto con otros animales recientemente?",
      options: ["Sí, con otros del vecindario", "Solo con animales de casa", "No, está aislado"],
    });
  }
});

export default router;
