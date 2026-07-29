import Team from "../database/models/team.model.mjs" 

const createTeam = async(data) => {
    let team = await Team.findOne({abbreviation: data?.abbreviation});
    if(team) return { status: 409, message: 'Team Already existy' }
    data = {...data}
    team = await Team.create(data);
    return {success: true, status: 201, message: 'Team added Database', team}
}

export {createTeam};