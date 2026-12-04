const client = require("../config/openrouter")
const cloudinary = require("../middleware/cloudinary");
const Meal = require("../models/MealLog");
const Child = require("../models/Child");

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

  getStreak:(req, res)=>{
    res.render("streak.ejs");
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




