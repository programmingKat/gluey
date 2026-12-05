const client = require("../config/openrouter")
const cloudinary = require("../middleware/cloudinary");
//const Meal = require("../models/Meal");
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
            const result = await cloudinary.uploader.upload(req.body.imageData, { resource_type: "image" });
            console.log(req.query)
            const mealLog = new MealLog({
                image: result.secure_url,
                cloudinaryId: result.public_id,
                childId: req.query.childId
            });
            let openRouterResponse = await openRouter('https://www.tasteofhome.com/wp-content/uploads/2018/01/Homemade-Pizza_EXPS_FT23_376_EC_120123_3.jpg')
            mealLog.foodAnalysis = openRouterResponse
            console.log(mealLog);
            await mealLog.save();
            console.log("Meal has been added!");
            res.redirect("/streak");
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
            text: "Describe what food is in this image. Respond with a JSON object detailing MealName, PortionSize, CarbsPerPortion, TotalCarbs",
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
  const output = message?.content.find((part) => part.type === 'output_text')?.text;
  console.log(output);
  return output;
}

