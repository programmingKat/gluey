const client = require("../config/openrouter")
//const cloudinary = require("../middleware/cloudinary");
const Meal = require("../models/MealLog");
const Child = require("../models/Child");


module.exports = {
  getChildRegistration: (req, res) => {
    res.render("childRegistration.ejs")
  },
  createChild: () => {
  },
  getChildren: async (req, res) => {
    let children = await Child.find({ parent: { $in: req.user._id }})
    console.log("children", children)
    res.render("children.ejs", { user: req.user, children })
  },
  updateChild: () => {
  },
  getChildLogs: () => {
  },
  postRegisterChild: (req, res, next) => {
    console.log(req.user)
    console.log(req.body)
    const child = new Child({
      nickname: req.body.nickname,
      birthDate: req.body.birthDate,
      height: [{height: Number(req.body.height), heightUnit:req.body.heightUnit}],
      weight: [{weight: Number(req.body.weight), weightUnit:req.body.weightUnit}],
      diagnosisDate: req.body.diagnosisDate,
      insulinTherapy: req.body.insulinTherapy,
      // pills: req.body.pills,
      glucoseUnits: req.body.glucoseUnits,
      parent: req.user._id,
    });

    child.save((err) => {
      if (err) {
        return next(err);
      }
    })
    req.user.save((err) => {
      if (err) {
        return next(err);
      }
    })
    res.redirect("/home");
  }


}

