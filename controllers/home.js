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
    const toNum = { $convert: { input: "$meal.carbsPerPortion", to: "double", onError: 0, onNull: 0 } }
    const carbsByDay = await MealLog.aggregate([
      { $match: { childId: { $in: children.map(c => c._id) } } },
      { $lookup: { from: "meals", localField: "meal", foreignField: "_id", as: "meal" } },
      { $unwind: "$meal" },
      {
        $group: {
          _id: { childId: "$childId", date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "America/New_York" } } },
          mealCarbs: { $sum: { $cond: [{ $eq: ["$meal.foodType", "meal"] }, toNum, 0] } },
          snackCarbs: { $sum: { $cond: [{ $in: ["$meal.foodType", ["snack", "snack."]] }, toNum, 0] } },
        }
      },
      { $sort: { "_id.date": 1 } },
    ])
    console.log(carbsByDay)
    const carbsByChild = {}
    for (const row of carbsByDay) {
      const id = row._id.childId.toString()
      carbsByChild[id] ??= { labels: [], mealCarbs: [], snackCarbs: [] }
      carbsByChild[id].labels.push(row._id.date)
      carbsByChild[id].mealCarbs.push(row.mealCarbs)
      carbsByChild[id].snackCarbs.push(row.snackCarbs)
    }
    console.log(carbsByChild)
    let moods = await MoodLog.find({ childId: { $in: children.map(child => child._id) } })
    const moodMap = new Map()
    for (const mood of moods) {
      if (!moodMap.has(mood.childId.toString())) {
        moodMap.set(mood.childId.toString(), {})
      }
      moodMap.get(mood.childId.toString())[mood.moodName] = (moodMap.get(mood.childId.toString())[mood.moodName] || 0) + 1
    }
    console.log("this is a home")
    res.render("home.ejs", {
      user: req.user,
      children: children ?? [],
      moodCounts: Object.fromEntries(moodMap),
      carbsByChild: carbsByChild
    });
  },
  child: (req, res) => {
    res.render("childHome.ejs", { user: req.user, childId: req.query.id });
  },
  moods: (req, res) => {
    res.render("childMood.ejs", { user: req.user, childId: req.query.id });
  },


  getProfile: (req, res) => {
    res.render("profile.ejs", { user: req.user });
  },

  getProviders: (req, res) => {
    res.render("providers.ejs");
  },

  getStreak: async (req, res) => {
    const childId = req.params.childId
    console.log(childId)
    const typeOfLog = req.query.type
    let moodLogs = []
    let mealLogs = []
    console.log(typeOfLog)
    if (typeOfLog === "mealLog") {
      console.log("this is a meal log")
      mealLogs = await MealLog.find({ childId: childId }, {}).sort({ createdAt: -1 }).populate('meal').populate('childId')
    }
    else if (typeOfLog === "moodLog") {
      moodLogs = await MoodLog.find({ childId: childId }, {}).sort({ createdAt: -1 }).populate('childId')
    }
    console.log(mealLogs)
    res.render("streak.ejs", { user: req.user, childId: childId, mealLogs: mealLogs, moodLogs: moodLogs })
  }
};




