import { handleCreateMatch } from "./matches.controller.mjs";
import { Router } from "express";

const matchesRoutes = Router();

matchesRoutes.post("/", handleCreateMatch);

export default matchesRoutes;