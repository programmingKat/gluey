const mongoose = require("mongoose");
const Meal = require("./Meal").schema;

const ChildSchema = new mongoose.Schema({
  nickname: { type: String, unique: false },
  birthDate: { type: String, unique: false },
  height: { type: String, unique: false },
  weight: { type: String, unique: false },
  diagnosisTimeline: { type: String, unique: false },
  insulinTherapy:{ type: String, unique: false }, 
  pills: { type: String, unique: false }, 
  glucoseUnits: { type: String, unique: false }, 
  meals: {type: [Meal], }
});

module.exports = mongoose.model("Child", ChildSchema);