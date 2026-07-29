import express from "express";
import "./loadEnvironment.mjs";
import connectDB from "./database/db.mjs";
import teamRoutes from "./teams/route.mjs"
import playerRoutes from "./players/route.mjs"
import matchesRoutes from "./matches/route.mjs";

const PORT = process.env.PORT || 5050;
const app = express();

await connectDB();

app.use(express.json());

app.use((err, _req, res, next) => {
    res.status(500).send("Internal error server")
})

app.use("/teams", teamRoutes);
app.use("/players", playerRoutes);
app.use("/matches", matchesRoutes);

app.listen(PORT, ()=> {
    console.log(`Servidor escuchando en: http://localhost:${PORT}`);
});