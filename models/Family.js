const mongoose = require("mongoose");

const FamilySchema = new mongoose.Schema({
    familyName: { type: String, unique: false }, 
    createdBy: { type: String, unique: false },
    createdAt: { type: Date, unique: false },
 }
)

module.exports = mongoose.model("Family", FamilySchema);