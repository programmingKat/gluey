const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth");
const homeController = require("../controllers/home");
const mealLogController = require("../controllers/mealLog");
const moodLogController = require("../controllers/moodLog")
const mealsController = require("../controllers/meals");
const childrenController = require("../controllers/children")

//const postsController = require("../controllers/posts");
const { ensureAuth, ensureGuest } = require("../middleware/auth");


//Main Routes - simplified for now
router.get("/", homeController.getIndex);

router.get("/child", ensureAuth, homeController.child);
router.get("/children", ensureAuth, childrenController.getChildren);

router.get("/home", ensureAuth, homeController.home);

router.get("/mealLog",ensureAuth, mealLogController.getMealLog)
router.post("/mealLog", ensureAuth, mealLogController.postMealLog)

router.get("/meals", ensureAuth, mealsController.getMeals);
router.post("/meals", ensureAuth, mealsController.createMeal);
router.put("/meals", ensureAuth, mealsController.updateMeal);
router.delete("/meals", ensureAuth, mealsController.deleteMeal);

router.put("/mealsApproval", ensureAuth, mealsController.approveMeal);

router.get("/moodLog", ensureAuth, moodLogController.getMoodLog );
router.post("/moodLog", ensureAuth, moodLogController.createMoodLog );

router.get("/newMeal", ensureAuth, mealsController.newMeal );
router.get("/plan", ensureAuth, mealsController.getPlan)

router.get("/pin", ensureAuth, authController.getPin);
router.post("/pin", ensureAuth, authController.postPin);

router.get("/profile", ensureAuth, homeController.getProfile);

router.get("/providers",ensureAuth, homeController.getProviders )
router.get("/childRegistration", ensureAuth, childrenController.getChildRegistration);
router.post("/registerChild", childrenController.postRegisterChild);
router.put("/childEdit/:childId", childrenController.updateChild)

router.get("/login", authController.getLogin);
router.post("/login", authController.postLogin);
router.get("/logout", authController.logout);

router.get("/signup", authController.getSignup);
router.post("/signup", authController.postSignup);

router.get("/streak/:childId", homeController.getStreak)

module.exports = router;
