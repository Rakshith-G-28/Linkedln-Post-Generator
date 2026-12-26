
const express = require("express");
const app = express();
const ai = require("./llm.js");
const cors = require("cors");
const PORT = process.env.PORT || 3000;


// middleware
app.use(express.json()); // JSON payloads
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// get request
app.post("/",(req,res)=>{
     
    console.log("Request recieved");
    let body = req.body;

    // get request from llm
   async function llmCall () {
     
    try {

    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: `Generate a Linkedln Post on ${body.prompt}`,
      });

      res.json(response.text);
    }

    catch(error) {
          res.json("Something went wrong");
    }

  }

  llmCall();
    
    
});

app.listen(PORT,()=>{
     console.log("Server started");
});


