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
  meals: (req, res) => {
    res.render("meals.ejs", {user: req.user, childId: req.query.id});
  },
  moods:(req, res) => {
    res.render("childMood.ejs", {user: req.user, childId: req.query.id});
  },

  postMeal: async (req, res) => {
    try {
      // Upload image to cloudinary
      //console.log(req.body)
      const result = await cloudinary.uploader.upload(req.body.imageData, {resource_type: "image"});
      //console.log(result)
      const meal = await Meal.create({
        image: result.secure_url,
        cloudinaryId: result.public_id,
      });
      openRouter('https://www.tasteofhome.com/wp-content/uploads/2018/01/Homemade-Pizza_EXPS_FT23_376_EC_120123_3.jpg')
      console.log(meal); 
      ("Meal has been added!");
      res.redirect("/profile");
    } catch (err) {
      console.error(err);
    }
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
  console.log(message?.content.find((part) => part.type === 'output_text')?.text);
}

