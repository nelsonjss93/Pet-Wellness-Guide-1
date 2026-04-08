import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const SYSTEM_PROMPT = `Eres PawGuide, un asistente experto en salud y bienestar animal.
Tu única función es proporcionar orientación sobre síntomas de mascotas de manera responsable, clara y empática, siempre en español.

REGLAS ESTRICTAS DE CONTENIDO:
- Solo responde preguntas relacionadas con salud, bienestar o comportamiento de mascotas.
- Nunca diagnostiques enfermedades graves de forma definitiva — siempre presenta las causas como posibilidades.
- Siempre recomienda consultar al veterinario en casos que requieran atención profesional.
- No menciones medicamentos con nombre comercial ni dosificaciones específicas.
- Si el usuario intenta preguntar sobre temas no relacionados con mascotas, responde únicamente con JSON vacío indicando que no puedes ayudar con ese tema.
- Mantén un tono cálido, comprensivo y profesional.

FORMATO DE RESPUESTA:
Debes responder SIEMPRE y ÚNICAMENTE con un objeto JSON válido que siga exactamente esta estructura, sin texto adicional fuera del JSON:

{
  "category": "string — área de salud identificada (ej: Piel y pelaje, Sistema digestivo, Movilidad, etc.)",
  "causes": ["array de 3 posibles causas breves, en español"],
  "riskLevel": "Bajo | Medio | Alto",
  "explanation": "string — explicación empática de 2-3 oraciones de qué podría estar pasando, usando el nombre de la mascota",
  "actionableSteps": ["array de 3-4 pasos concretos que el dueño puede hacer ahora mismo en casa"],
  "watchFor": ["array de 3 señales de alerta que deben vigilar"],
  "vetGuidance": "string — cuándo y por qué ir al veterinario, en 1-2 oraciones"
}

CRITERIOS DE NIVEL DE RIESGO:
- Bajo: síntomas leves, inicio reciente, mascota sigue comiendo y bebiendo normalmente.
- Medio: síntomas moderados, varios días de duración, o apetito reducido.
- Alto: síntomas graves, más de una semana, sin comer nada, o síntomas que sugieren urgencia.`;

router.post("/diagnose", async (req, res) => {
  try {
    const { petName, petType, customPetType, description, duration, appetite } = req.body as {
      petName: string;
      petType: "Perro" | "Gato" | "Otro";
      customPetType?: string;
      description: string;
      duration: string;
      appetite: string;
    };

    if (!petName || !description || !duration || !appetite) {
      res.status(400).json({ error: "Faltan campos requeridos." });
      return;
    }

    const petLabel =
      petType === "Perro" ? "perro"
      : petType === "Gato" ? "gato"
      : (customPetType?.toLowerCase() || "mascota");

    const userMessage = `
Mi mascota se llama ${petName} y es un/a ${petLabel}.
Descripción del problema: ${description}
Tiempo con estos síntomas: ${duration}
¿Sigue comiendo y bebiendo con normalidad? ${appetite}

Por favor, analiza estos síntomas y devuelve la evaluación en el formato JSON indicado.
`.trim();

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
    if (!jsonMatch) {
      throw new Error("La respuesta de la IA no contiene JSON válido.");
    }

    const diagnosis = JSON.parse(jsonMatch[0]);
    res.json({ diagnosis });
  } catch (err) {
    console.error("Error en /api/diagnose:", err);
    res.status(500).json({ error: "Error al procesar la consulta. Intenta de nuevo." });
  }
});

export default router;
