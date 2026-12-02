const client = require("../config/openrouter")
//const cloudinary = require("../middleware/cloudinary");
const Meal = require("../models/Meal");

module.exports ={
  getChildRegistration:(req, res)=>{
    res.render("childRegistration.ejs")
  },
  createChild:()=>{
  }, 
  getChildren:(req, res)=>{
    res.render("children.ejs")
  },
  updateChild:()=>{
  },
  getChildLogs:()=>{
  },
}