import fs from "fs";
import { importCSV } from "./players.service.mjs";

const importPlayersCSV = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No se recibió ningún archivo CSV" });
    }

    const { dbName, collName } = req.body;

    try {
        const totalInserted = await importCSV(req.file.path, dbName, collName);
        res.status(201).json({ message: "Import completed", totalInserted });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error al importar los equipos" });
    } finally {
        fs.unlink(req.file.path, (err) => {
            if (err) console.error("Error al eliminar el archivo temporal:", err);
        });
    }
};

export { importPlayersCSV };