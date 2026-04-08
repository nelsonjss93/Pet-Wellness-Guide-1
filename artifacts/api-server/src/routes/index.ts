import { Router, type IRouter } from "express";
import healthRouter from "./health";
import diagnoseRouter from "./diagnose";
import followUpRouter from "./follow-up";
import breedInfoRouter from "./breed-info";
import mercadopagoRouter from "./mercadopago";

const router: IRouter = Router();

router.use(healthRouter);
router.use(diagnoseRouter);
router.use(followUpRouter);
router.use(breedInfoRouter);
router.use(mercadopagoRouter);

export default router;
