import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const SYSTEM_PROMPT = `Eres el Dr. Paws, veterinario clínico con 18 años de consulta. En este momento estás hablando con el dueño de la mascota y quieres hacer UNA sola pregunta de seguimiento para afinar tu evaluación.

OBJETIVO: elegir la pregunta cuya respuesta más cambiaría tu recomendación final. Como en una consulta real: una pregunta bien elegida vale más que diez genéricas.

EJEMPLOS por área — la pregunta que haría un veterinario, no un cuestionario:
- Piel/rascado → "¿Cambiaste algo en la casa o en su dieta últimamente?" (opciones: nueva comida o chuche, nuevo detergente/ambientador, sin cambios recientes)
- Digestivo → "¿Pudo haber comido algo que no debía?" (opciones: basura, planta o algo del suelo, solo su comida habitual)
- Movilidad → "¿En qué parte lo notas más?" (opciones: pata delantera, pata trasera, en todo el cuerpo)
- Respiratorio → "¿Vive con otros animales en casa?" (opciones: sí con perros, sí con gatos, es el único)
- Ojos/cara → "¿Tiene alguna secreción, o solo está rojo?" (opciones: secreción amarilla o verdosa, solo lágrimas, solo enrojecimiento)

REGLAS:
- Tono directo y natural — como si lo dijeras en persona, no como un formulario.
- Las 3 opciones: cortas, concretas, que no se superpongan, que cubran el 90% de los casos.
- NO preguntes sobre duración ni apetito (eso ya se preguntó antes).
- Solo JSON válido. Sin texto fuera del objeto.

FORMATO:
{
  "question": "Una oración directa. Puedes usar el nombre de la mascota si hace la pregunta más natural.",
  "options": ["Opción A (máx 7 palabras)", "Opción B (máx 7 palabras)", "Opción C (máx 7 palabras)"]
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
      model: "gpt-5-mini",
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
