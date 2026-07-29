import Match from "../database/models/match.model.mjs";

const createMatch = async (data) => {
    let match = await Match.findOne({ team1: data?.team1} || {team1: data?.team2} || {team2: data?.team1} || {team2: data?.team2} && {date: data?.date});
    if(match) return {status: 409, message: 'Match already existy'};
    data = {...data}
    match = await Match.create(data);
    return {success: true, status: 201, message: 'Match created', match}
}

export {createMatch};