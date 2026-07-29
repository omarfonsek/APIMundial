import express from "express";
import db from "../database/conn.mjs";

const router = express.Router();

router.post("/", async (req, res) => {
    let collection = await db.collection("players");
    let newDocument = req.body; 
    newDocument.date = new Date();
})