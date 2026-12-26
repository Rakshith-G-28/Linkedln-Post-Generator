
require("dotenv").config({
    path: require("path").join(__dirname, "../.env")
});



const { GoogleGenAI } = require("@google/genai");

// Initialize Gemini
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});
 
console.log("Ai object is created");

module.exports = ai;

