import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const SYSTEM_PROMPT = `Eres un veterinario experto en razas de mascotas. Para la raza indicada, devuelve un resumen clínico útil para el dueño — directo, sin floreos, como lo diría un veterinario amigo.

RESPONDE SIEMPRE con este JSON exacto (sin texto fuera del objeto):
{
  "name": "Nombre oficial/completo de la raza en español",
  "pros": ["Ventaja 1 (máx 7 palabras)", "Ventaja 2 (máx 7 palabras)"],
  "cons": ["Desventaja 1 (máx 7 palabras)", "Desventaja 2 (máx 7 palabras)"],
  "healthNote": "Una sola oración sobre su salud o cuidado más importante",
  "commonConditions": [
    { "name": "Condición clínica frecuente 1", "pct": 72 },
    { "name": "Condición clínica frecuente 2", "pct": 54 },
    { "name": "Condición clínica frecuente 3", "pct": 38 }
  ],
  "lifespan": "X–Y años",
  "tip": "Un tip preventivo concreto y accionable para el dueño (máx 15 palabras)"
}

REGLAS:
- Si la raza no existe o es ambigua, usa la más parecida e indica el nombre corregido en "name"
- pros: aspectos positivos reales (temperamento, facilidad, adaptabilidad)
- cons: desafíos reales (ejercicio, salud, aseo, temperamento)
- healthNote: el dato de salud más útil para un dueño nuevo
- commonConditions: las 3 condiciones clínicas más frecuentes en esa raza específica, con porcentaje aproximado de prevalencia (0–100). Sé honesto con los números.
- lifespan: rango de esperanza de vida típico para esa raza
- tip: tip preventivo específico para la raza (vacunación, ejercicio, aseo, alimentación, revisiones)
- Todo en español, tono cálido pero directo`;

router.post("/breed-info", async (req, res) => {
  try {
    const { petType, breed } = req.body as { petType: string; breed: string };

    if (!breed || breed.trim().length < 2) {
      return res.status(400).json({ error: "Raza no válida" });
    }

    const speciesLabel = petType === "Gato" ? "gato" : "perro";

    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 2048,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Raza: ${breed.trim()} (${speciesLabel})` },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    if (!raw) throw new Error("Respuesta vacía del modelo");

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Sin JSON en la respuesta");

    const result = JSON.parse(jsonMatch[0]);
    res.json(result);
  } catch (err) {
    console.error("Error en /api/breed-info:", err);
    res.status(500).json({ error: "No se pudo obtener información de la raza" });
  }
});

export default router;
