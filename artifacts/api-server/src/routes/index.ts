import { Router, type IRouter } from "express";
import waitlistRouter from "./waitlist";
import priceInterestRouter from "./price-interest";
import healthRouter from "./health";
import patternpilotRouter from "./patternpilot";

const router: IRouter = Router();

router.use(healthRouter);
router.use(waitlistRouter);
router.use(priceInterestRouter);
router.use(patternpilotRouter);

export default router;
