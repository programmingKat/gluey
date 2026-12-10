
require("dotenv").config({ path: "./config/.env" });
const mongoose = require("mongoose");
const validator = require("validator");
const User = require("../models/User");
const Child = require("../models/Child");
const Meal = require("../models/Meal");
const MealLog = require("../models/MealLog");
const MoodLog = require("../models/MoodLog");


const DAYS = 14; 
const PLACEHOLDER_IMG = "https://placehold.co/400x300?text=Demo+meal";

const KIDS = [
  {
    nickname: "Nick", 
    birthDate: "2018-04-12",
    diagnosisDate: "2023-09-01", 
    insulinTherapy: "pumps",
    glucoseUnits: "mgdL",
    height: { start: 1.27, perMonth: 0.005 }, 
    weight: { start: 25.5, perMonth: 0.25 }, 
  },
  {
    nickname: "Juniper", 
    birthDate: "2020-08-30",
    diagnosisDate: "2025-02-01", 
    insulinTherapy: "pens",
    glucoseUnits: "mgdL",
    height: { start: 1.14, perMonth: 0.005 }, 
    weight: { start: 19.8, perMonth: 0.22 }, 
  },
];
const GROWTH_MONTHS = 6;

const MEALS = {
  breakfast: [
    { foodName: "Cheerios with milk", carbsPerPortion: "26", portionSize: "1 cup cereal + 1/2 cup milk" },
    { foodName: "Scrambled eggs + toast", carbsPerPortion: "14", portionSize: "2 eggs + 1 slice" },
    { foodName: "Frozen waffles", carbsPerPortion: "30", portionSize: "2 waffles" },
  ],
  lunch: [
    { foodName: "Turkey sandwich", carbsPerPortion: "26", portionSize: "1 sandwich" },
    { foodName: "PB&J sandwich", carbsPerPortion: "40", portionSize: "1 sandwich" },
    { foodName: "Mac and cheese", carbsPerPortion: "47", portionSize: "1 cup" },
  ],
  dinner: [
    { foodName: "Chicken nuggets + corn", carbsPerPortion: "30", portionSize: "6 nuggets + 1/2 cup corn" },
    { foodName: "Spaghetti with sauce", carbsPerPortion: "48", portionSize: "1 cup" },
    { foodName: "Cheese pizza", carbsPerPortion: "35", portionSize: "1 slice" },
  ],
  snack: [
    { foodName: "Apple", carbsPerPortion: "20", portionSize: "1 small apple" },
    { foodName: "Goldfish crackers", carbsPerPortion: "20", portionSize: "55 pieces" },
    { foodName: "Yogurt tube", carbsPerPortion: "10", portionSize: "1 tube" },
    { foodName: "Grapes", carbsPerPortion: "14", portionSize: "1/2 cup" },
  ],
};
const PENDING = { foodType: "snack", foodName: "Granola bar", carbsPerPortion: "17", portionSize: "1 bar", approved: false };

const MOODS = ["Happy", "Happy", "Happy", "Happy", "Tired", "Tired", "hungry", "Annoyed", "Sad", "Angry", "Sick"];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const atTime = (daysAgo, hour, min = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, min, 0, 0);
  return d;
};

const check = (doc, label) => {
  const err = doc.validateSync();
  if (err) throw new Error(`${label} failed validation: ${err.message}`);
  return doc;
};

function buildDocs(parentId) {
  const now = new Date();

  const kids = KIDS.map((k) => {
    const height = [];
    const weight = [];
    for (let i = 0; i < GROWTH_MONTHS; i++) {
      const date = atTime((GROWTH_MONTHS - 1 - i) * 30, 9); // one entry per month, newest = today
      height.push({ height: +(k.height.start + i * k.height.perMonth).toFixed(3), heightUnit: "meters", date });
      weight.push({ weight: +(k.weight.start + i * k.weight.perMonth).toFixed(1), weightUnit: "kg", date });
    }
    return check(
      new Child({
        nickname: k.nickname,
        birthDate: new Date(k.birthDate),
        diagnosisDate: new Date(k.diagnosisDate),
        insulinTherapy: k.insulinTherapy,
        glucoseUnits: k.glucoseUnits,
        height,
        weight,
        parent: parentId,
      }),
      `Child ${k.nickname}`
    );
  });

  const meals = {};
  for (const [slot, list] of Object.entries(MEALS)) {
    const foodType = slot === "snack" ? "snack" : "meal";
    meals[slot] = list.map((m) => check(new Meal({ ...m, foodType, approved: true, parent: parentId }), m.foodName));
  }
  const pending = check(new Meal({ ...PENDING, parent: parentId }), PENDING.foodName);

  const mealLogs = [];
  const moodLogs = [];
  for (const kid of kids) {
    for (let day = DAYS - 1; day >= 0; day--) {
      const slots = [
        [7, 15, "breakfast"],
        [10, 0, "snack"],
        [12, 0, "lunch"],
        [15, 30, "snack"],
        [18, 0, "dinner"],
      ];
      for (const [h, m, slot] of slots) {
        if (slot === "snack" && Math.random() < 0.3) continue; // skips a snack sometimes
        if (Math.random() < 0.08) continue; // kids forget to log sometimes
        const createdAt = atTime(day, h, m + Math.floor(Math.random() * 20));
        if (createdAt > now) continue; // never log in the future
        mealLogs.push(
          check(
            new MealLog({ meal: pick(meals[slot])._id, image: PLACEHOLDER_IMG, cloudinaryId: "seed-demo", createdAt, childId: kid._id }),
            "MealLog"
          )
        );
      }
      const moodTimes = [[7, 45], [15, 45], [19, 30]].slice(0, 1 + Math.floor(Math.random() * 3));
      for (const [h, m] of moodTimes) {
        const createdAt = atTime(day, h, m);
        if (createdAt > now) continue;
        moodLogs.push(check(new MoodLog({ moodName: pick(MOODS), childId: kid._id, createdAt }), "MoodLog"));
      }
    }
  }

  return { kids, meals: [...Object.values(meals).flat(), pending], mealLogs, moodLogs };
}

async function seed() {
  const args = process.argv.slice(2);
  const email = args.find((a) => !a.startsWith("--"));
  const reset = args.includes("--reset");
  const dryRun = args.includes("--dry-run");
  if (!email) throw new Error("Pass the parent email: npm run seed -- you@email.com");
  if (!process.env.DB_STRING) throw new Error("DB_STRING missing. Run from the project root so config/.env loads.");

  const conn = await mongoose.connect(process.env.DB_STRING, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log("Connected to:", conn.connection.host, "/", conn.connection.name);

  const parent = await User.findOne({ email: validator.normalizeEmail(email, { gmail_remove_dots: false }) });
  if (!parent) throw new Error(`No user with email ${email}`);
  console.log("Parent found:", parent.firstName, parent.lastName);

  const existing = await Child.countDocuments({ parent: parent._id });
  if (existing && !reset) {
    console.log(`Note: this parent already has ${existing} child(ren). Seeding again adds duplicates. Use --reset to start clean.`);
  }

  const docs = buildDocs(parent._id);
  const summary = `${docs.kids.length} children, ${docs.meals.length} meals, ${docs.mealLogs.length} meal logs, ${docs.moodLogs.length} mood logs`;

  if (dryRun) {
    console.log(`Dry run OK. Would add: ${summary}. Nothing was written.`);
    return;
  }

  if (reset) {
    const ids = (await Child.find({ parent: parent._id }).select("_id")).map((k) => k._id);
    await MealLog.deleteMany({ childId: { $in: ids } });
    await MoodLog.deleteMany({ childId: { $in: ids } });
    await Child.deleteMany({ parent: parent._id });
    await Meal.deleteMany({ parent: parent._id });
    console.log("Reset: cleared old children, meals, and logs for this parent");
  }

  await Child.insertMany(docs.kids);
  await Meal.insertMany(docs.meals);
  await MealLog.insertMany(docs.mealLogs);
  await MoodLog.insertMany(docs.moodLogs);
  console.log(`Seeded: ${summary}`);
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  })
//   .finally(() => mongoose.disconnect());