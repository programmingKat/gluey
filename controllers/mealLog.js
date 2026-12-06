const client = require("../config/openrouter")
const cloudinary = require("../middleware/cloudinary");
const Meal = require("../models/Meal");
const MealLog = require("../models/MealLog")
const Child = require("../models/Child")


module.exports = {
    getMealLog: async (req, res) => {
        let children = await Child.find({ parent: { $in: req.user._id } })
        console.log("children", children)
        res.render("mealLog.ejs", { user: req.user, childId: children[0]._id })
    },

    identifyMeal: (req, res) => {
    },
    createMealLog: (req, res) => {

    },

    postMealLog: async (req, res) => {
        try {
            // Upload image to cloudinary
            //console.log(req.body)
            // req.query.childId
            //future promise.All
            const result = await cloudinary.uploader.upload(req.body.imageData, { resource_type: "image" });
            //result.secure_url
            let openRouterResponse = await openRouter("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKU74FiU4bOXWTwEiPCU7IeVL0FbiOinLMW9X1YupC_A&s=10")
            console.log(req.query)
            const meal = await Meal.create({...openRouterResponse, parent: req.user._id})
            const mealLog = new MealLog({
                meal: meal._id,
                image: result.secure_url,
                cloudinaryId: result.public_id,
                childId: req.query.childId
            });
            await mealLog.save();
            console.log("Meal has been added!");
            res.redirect(`/streak/${req.query.childId}`);
        } catch (err) {
            console.error(err);
        }
    },
    updateMealLog: (req, res) => {
    },
    deleteMealLog: () => {
    }
}

async function openRouter(imageUrl) {
  // const response = await client.responses.send({
  //   responsesRequest: {
  //     model: 'openrouter/free',
  //     input: 'What is the meaning of life?',
  //   },
  // });

const response = await client.responses.send({
  responsesRequest: {
    model: 'openrouter/free',
    input: [
      {
        role: 'user',
        content: [
          {
            type: 'input_text',
            text: "Describe what food is in this image. Respond with JSON object detailing foodType, foodName, portionSize, carbsPerPortion, totalCarbs. Ensure that foodType is either the string value of 'meal', 'snack.' or null ",
          },
          {
            type: 'input_image',
            //find cloudinary url
            imageUrl: imageUrl,
            detail: 'auto',
          },
        ],
      },
    ],
    stream: false,
  },
});

  if (!('output' in response)) {
    throw new Error('Expected a non-streaming response');
  }
  if (response.status !== 'completed') {
    throw new Error(response.error?.message ?? `Response ended as ${response.status}`);
  }

  const message = response.output.find((item) => item.type === 'message');
  const output = JSON.parse (message?.content.find((part) => part.type === 'output_text')?.text.replace(/```json|```/g, "").trim());
  console.log(output);
  return output;
}

