import { Router } from "express";

const router = Router();

const PRICE_USD = 1.99;

router.post("/mercadopago/create-preference", async (req, res) => {
  const accessToken = process.env.MP_ACCESS_TOKEN;

  if (!accessToken) {
    return res.status(503).json({ error: "payment_not_configured" });
  }

  const { petName } = req.body as { petName?: string };

  const preference = {
    items: [
      {
        id: "pawguide-plan-veterinario",
        title: `Plan de salud para ${petName || "tu mascota"} — PawGuide`,
        description: "Orientación veterinaria personalizada con plan completo de acción",
        quantity: 1,
        currency_id: "USD",
        unit_price: PRICE_USD,
      },
    ],
    payment_methods: {
      excluded_payment_types: [],
      installments: 1,
    },
    statement_descriptor: "PAWGUIDE",
  };

  try {
    const mpRes = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "X-Idempotency-Key": `pawguide-${Date.now()}-${Math.random()}`,
      },
      body: JSON.stringify(preference),
    });

    if (!mpRes.ok) {
      const err = await mpRes.text();
      console.error("MercadoPago error:", err);
      return res.status(502).json({ error: "mp_api_error", detail: err });
    }

    const mpData = await mpRes.json() as {
      id: string;
      init_point: string;
      sandbox_init_point: string;
    };

    return res.json({
      preferenceId: mpData.id,
      initPoint: mpData.init_point,
      sandboxInitPoint: mpData.sandbox_init_point,
      price: PRICE_USD,
    });
  } catch (err) {
    console.error("MercadoPago fetch error:", err);
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
