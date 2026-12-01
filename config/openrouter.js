//import { OpenRouter } from '@openrouter/sdk';'
const { OpenRouter } = require('@openrouter/sdk')
//console.log(process.env.OPENROUTER_API_KEY)
const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
  //httpReferer: '<YOUR_SITE_URL>', // Optional. Site URL for rankings on openrouter.ai.
  //appTitle: '<YOUR_SITE_NAME>', // Optional. Site title for rankings on openrouter.ai.
});

module.exports = client;