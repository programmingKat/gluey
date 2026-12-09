const client = require("../config/openrouter")
const cloudinary = require("../middleware/cloudinary");
const Child = require("../models/Child");
const MealLog = require("../models/MealLog");
const MoodLog = require("../models/MoodLog");


module.exports = {
  getIndex: async (req, res) => {
    res.render("index.ejs");
  },
  home: async (req, res) => {
    console.log(req.user._id)
    let children = await Child.find({ parent: { $in: req.user._id } })
    let moods = await MoodLog.find({childId: {$in: children.map(child => child._id) }})
    const moodMap = new Map()
    for(const mood of moods){
      if(!moodMap.has(mood.childId.toString())){
        moodMap.set(mood.childId.toString(), { })
      }
      moodMap.get(mood.childId.toString())[mood.moodName] = (moodMap.get(mood.childId.toString())[mood.moodName]|| 0)+1
    }
    for(const key of moodMap.keys()){
      console.log(key)
    }
    //object of each child // object of each mood
    console.log(moodMap)
    console.log("children", children)
    console.log("moods", moods )
    console.log("this is a home")
    res.render("home.ejs", {
      user: req.user, 
      children: children??[],
      moodCounts: Object.fromEntries(moodMap)
    });
  },
  child: (req, res) => {
    res.render("childHome.ejs", {user: req.user, childId: req.query.id});
  },
  moods:(req, res) => {
    res.render("childMood.ejs", {user: req.user, childId: req.query.id});
  },


  getProfile: (req, res) => {
    res.render("profile.ejs", { user: req.user });
  },

  getProviders:(req, res)=>{
    res.render("providers.ejs");
  },

  getStreak: async (req, res)=>{
    const childId = req.params.childId
    const typeOfLog = req.query.type
    let moodLogs = []
    let mealLogs = []
    console.log(typeOfLog)
    if(typeOfLog === "mealLog"){
      console.log("this is a meal log")
          mealLogs = await MealLog.find({ childId : childId }, {}).sort({createdAt: -1}).populate('meal').populate('childId')
    }
    else if(typeOfLog === "moodLog"){
      moodLogs = await MoodLog.find({ childId : childId }, {}).sort({createdAt: -1}).populate('childId')
    }
    res.render("streak.ejs",{user: req.user, childId: childId, mealLogs: mealLogs, moodLogs: moodLogs } )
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




