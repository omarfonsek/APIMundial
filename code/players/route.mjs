import { Router } from "express";
import multer from "multer";
import { importPlayersCSV } from "./players.controller.mjs";

const router = Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), importPlayersCSV);

export default router;
