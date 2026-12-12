import express from "express";
import cors from "cors";
const app=express();
app.use(cors({origin:process.env.ALLOWED_ORIGIN||"*"}));
app.use(express.json({limit:"1mb"}));
app.get("/",(_,res)=>res.json({status:"SSC Study AI backend running"}));
app.post("/chat",async(req,res)=>{
 try{
  if(!process.env.GROQ_API_KEY)return res.status(500).json({error:"GROQ_API_KEY is not configured"});
  const messages=Array.isArray(req.body.messages)?req.body.messages:[];
  const response=await fetch("https://api.groq.com/openai/v1/chat/completions",{
   method:"POST",headers:{"Authorization":`Bearer ${process.env.GROQ_API_KEY}`,"Content-Type":"application/json"},
   body:JSON.stringify({model:"openai/gpt-oss-120b",messages,temperature:0.5,max_tokens:1600})
  });
  const data=await response.json();
  if(!response.ok)return res.status(response.status).json({error:data.error?.message||"Groq request failed"});
  res.json({reply:data.choices?.[0]?.message?.content||"No response"});
 }catch(e){res.status(500).json({error:"Server error"});}
});
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`Listening on ${port}`));