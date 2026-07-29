import { createTeam } from "./teams.service.mjs";

const handleCreateTeam = (req, res, next) => {
   createTeam(req.body)
   .then((data) => {
        res.status(data.status).json(data);
   })
   .catch(next);
}

export {handleCreateTeam};