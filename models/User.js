const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const Child=require('./Child').schema

const UserSchema = new mongoose.Schema({
  //children : [Child],
  firstName: { type: String, unique: false },
  lastName: { type: String, unique: false },
  email: { type: String, unique: true },
  role: {type: String, unique: false},
  password: String,
  pin: { type: String, required: true },
  
});

// Password hash middleware.

// Password + PIN hash middleware.

UserSchema.pre("save", async function () {      
  if (this.isModified("password")) {            
    this.password = await bcrypt.hash(this.password, 10);  
  }

  if (this.isModified("pin")) {                 
    this.pin = await bcrypt.hash(this.pin, 10); 
  }
});

// Helper method for validating user's password.

UserSchema.methods.comparePassword = function comparePassword(
  candidatePassword,
  cb
) {
  bcrypt.compare(candidatePassword, this.password, (err, isMatch) => {
    cb(err, isMatch);
  });
};

module.exports = mongoose.model("User", UserSchema);
