import { Router } from "express";

const router = Router();

const PLAN_PRICES: Record<string, { usd: number; label: string }> = {
  single:  { usd: 1.99, label: "Consulta única" },
  monthly: { usd: 4.99, label: "Plan Pro mensual" },
  family:  { usd: 5.99, label: "Plan Hogar mensual" },
};

router.post("/mercadopago/create-preference", async (req, res) => {
  const accessToken = process.env.MP_ACCESS_TOKEN;

  if (!accessToken) {
    return res.status(503).json({ error: "payment_not_configured" });
  }

  const { petName, plan } = req.body as { petName?: string; plan?: string };
  const selectedPlan = PLAN_PRICES[plan ?? "single"] ?? PLAN_PRICES.single;
  const isSandbox = accessToken.startsWith("TEST-") || accessToken.startsWith("APP_USR-TEST");

  const preference = {
    items: [
      {
        id: `pawguide-${plan ?? "single"}`,
        title: `${selectedPlan.label} — PawGuide · ${petName || "tu mascota"}`,
        description: "Orientación veterinaria personalizada con plan clínico completo",
        quantity: 1,
        currency_id: "USD",
        unit_price: selectedPlan.usd,
      },
    ],
    payment_methods: {
      excluded_payment_types: [],
      installments: 1,
    },
    statement_descriptor: "PAWGUIDE",
    back_urls: {
      success: `${process.env.APP_URL ?? "https://pawguide.replit.app"}/pago/exitoso`,
      failure: `${process.env.APP_URL ?? "https://pawguide.replit.app"}/pago/fallido`,
      pending: `${process.env.APP_URL ?? "https://pawguide.replit.app"}/pago/pendiente`,
    },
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
      initPoint: isSandbox ? mpData.sandbox_init_point : mpData.init_point,
      sandboxInitPoint: mpData.sandbox_init_point,
      price: selectedPlan.usd,
      sandbox: isSandbox,
    });
  } catch (err) {
    console.error("MercadoPago fetch error:", err);
    return res.status(500).json({ error: "server_error" });
  }
});

export default router;
