const mongoose = require("mongoose");

const FamilyRoleSchema = new mongoose.Schema({
    familyId: { type: String, unique: false },
    userId: { type: String, unique: false },
    role: { type: Date, unique: false },
});

module.exports = mongoose.model("Family", FamilyRoleSchema);