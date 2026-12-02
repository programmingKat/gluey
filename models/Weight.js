const mongoose = require("mongoose")
  
const WeightSchema = new mongoose.Schema({
  weight: { type: Number, min: 1},
  weightUnit: { type: String, enum: ["kg", "lbs"], default: "kg" },
  date: {type: Date, default: Date.now }
})

module.exports = WeightSchema