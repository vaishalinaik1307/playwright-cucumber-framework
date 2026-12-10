require("dotenv").config();

const OpenAI = require("openai");
const fs = require("fs");

const client = new OpenAI({
 apiKey: process.env.OPENAI_API_KEY
});

async function generateTestAssets() {

 const requirement = `
 As a GIC Admin,
 I want to add a new company
 so that company details can be maintained.
 `;

 const response =
 await client.chat.completions.create({
  model: "gpt-4o",
  messages: [{
   role: "user",
   content: `
Generate:

1. Cucumber Feature
2. JSON Test Data
3. Playwright Skeleton

for:

${requirement}
`
  }]
 });

 console.log(response.choices[0].message.content);
}

generateTestAssets();