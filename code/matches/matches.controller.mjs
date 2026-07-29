import { createMatch } from "./matches.services.mjs";

const handleCreateMatch = (req, res, next) => {
    createMatch(req.body)
    .then((data) => {
        res.status(data.status).json()
    }).catch(next);
}

export {handleCreateMatch};