import { Router } from "express";
import { handleCreateTeam } from "./teams.controller.mjs";

const router = Router();

router.post("/", handleCreateTeam);

export default router;