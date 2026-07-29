import mongoose from "mongoose";

const model = new mongoose.Schema({
    abbreviation: {
        required: true,
        type: String,
        unique: true
    },
    country: {
        required: true,
        type: String,
        unique: true
    },
    confederation: {
        required: true,
        type: String,
        enum: ['CONMEBOL', 'AFC', 'UEFA', 'CONCACAF', 'CAF', 'OFC'],
    }
},
{
    timestamps: true
});

const Team = mongoose.model('Team', model); 

export default Team;