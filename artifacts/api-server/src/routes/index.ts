import { Router, type IRouter } from "express";
import healthRouter from "./health";
import diagnoseRouter from "./diagnose";
import followUpRouter from "./follow-up";

const router: IRouter = Router();

router.use(healthRouter);
router.use(diagnoseRouter);
router.use(followUpRouter);

export default router;
