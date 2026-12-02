const { ObjectId } = require("mongodb");
const mongoose = require("mongoose");
const Meal = require("./MealLog").schema;
const Height = require("./Height");
const Weight = require("./Weight");

const ChildSchema = new mongoose.Schema({
  nickname: { type: String, maxlength:20, required: true},
  birthDate: { type: Date, unique: false, required: true },
  height: {type: [Height], default: []},
  weight: {type: [Weight], default: []},
  diagnosisDate: { type: Date, unique: false, required:true },
  insulinTherapy:{ type: String, unique: false }, 
  // pills: { type: String, unique: false }, 
  glucoseUnits: { type: String, unique: false }, 
  parent:{ type: ObjectId, ref: "User", required : true},
});

module.exports = mongoose.model("Child", ChildSchema);