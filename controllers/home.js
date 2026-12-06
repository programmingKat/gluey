const client = require("../config/openrouter")
const cloudinary = require("../middleware/cloudinary");
const Child = require("../models/Child");
const MealLog = require("../models/MealLog");

module.exports = {
  getIndex: async (req, res) => {
    res.render("index.ejs");
  },
  home: async (req, res) => {
    console.log(req.user._id)
    let children = await Child.find({ parent: { $in: req.user._id } })
    console.log("children", children)
    console.log("this is a home")
    res.render("home.ejs", {user: req.user, children: children??[]});
  },
  child: (req, res) => {
    res.render("childHome.ejs", {user: req.user, childId: req.query.id});
  },
  moods:(req, res) => {
    res.render("childMood.ejs", {user: req.user, childId: req.query.id});
  },


  getProviders:(req, res)=>{
    res.render("providers.ejs");
  },

  getStreak: async (req, res)=>{
    const childId = req.params.childId
    let mealLogs = await MealLog.find({ childId : childId }, {}).sort({createdAt: -1}).populate('meal').populate('childId')
    console.log(mealLogs[0]);
    console.log(mealLogs[0].meal.foodName);
    console.log(mealLogs[0].childId.nickname)
    //array from all the meals with that child id
    res.render("streak.ejs", {mealLogs: mealLogs});
  }
};
//open router fetch
// fetch('https://openrouter.ai/api/v1/chat/completions', {
//   method: 'POST',
//   headers: {
//     Authorization: 'Bearer <OPENROUTER_API_KEY>',
//     'HTTP-Referer': '<YOUR_SITE_URL>',
//     'X-Title': '<YOUR_SITE_NAME>',
//     'Content-Type': 'application/json',
//   },
//   body: JSON.stringify({
//     model: 'openai/gpt-4o',
//     messages: [
//       {
//         role: 'user',
//         content: 'What is the meaning of life?',
//       },
//     ],
//   }),
// });




