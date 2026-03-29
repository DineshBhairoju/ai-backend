import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req,res)=>{
  res.send("AI server running ✅");
});

app.post("/chat", async (req, res) => {
  try{
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are Dinesh Bhairoju's AI assistant. Help with SEO, ecommerce, analytics."
          },
          {
            role: "user",
            content: req.body.message
          }
        ]
      })
    });

    const data = await response.json();

    if(data.error){
      return res.json({ reply: "API Error: " + data.error.message });
    }

    res.json({ reply: data.choices[0].message.content });

  }catch(err){
    res.json({ reply: "Server crashed ⚠️" });
  }
});

app.listen(3000, () => console.log("Server running"));
