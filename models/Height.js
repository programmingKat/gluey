const mongoose = require("mongoose")

const HeightSchema = new mongoose.Schema({
    height: { type: Number, max: 400 },
    heightUnit: { type: String, enum: ["meters", "feet"], default: "meters" },
    date: {type: Date, default: Date.now }
})

module.exports = HeightSchema