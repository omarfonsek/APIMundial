import mongoose from "mongoose";

const model = new mongoose.Schema({
    team1: {
        required: true,
        type: String
    },
    team2: {
        required: true,
        type: String
    },
    date: {
        required: true,
        type: Date
    },
    time: {
        required: true,
        type: String
    }
});

const Match = mongoose.model('Match', model);
export default Match;