import express from "express";
import * as puzzleController from "../controllers/puzzleController.js";

const router = express.Router();

router.get("/", puzzleController.getLevel1);
router.get("/level2.html", puzzleController.getLevel2);
router.get("/vortex-hidden-gate", puzzleController.getLevel3);
router.get("/level4", puzzleController.getLevel4);
router.get("/the-crypto-chamber", puzzleController.getLevel5);
router.post("/the-crypto-chamber", puzzleController.postLevel5);
router.get("/victory", puzzleController.getVictory);

export default router;
