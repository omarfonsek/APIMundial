import express from "express";
import "./loadEnvironment.mjs";

const PORT = process.env.PORT || 5050;
const app = express();

app.use(express.json());

app.use((err, _req, res, next) => {
    res.status(500).send("Internal error server")
})

app.listen(PORT, ()=> {
    console.log(`Servidor escuchando en: http://localhost:${PORT}`);
});