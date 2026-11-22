
// pdf  ---->  pdf Storage  ---> text ---> llm ---> agent ---> promt ---> data ---> save mongoDb ---> redis -->pdf delete ---> resume data ( score , missing skills , recommen.)

import redis from "../../../shared/redis/redis.js";
import { resumeAgent } from "../agents/resume.agent.js";
import extractText from "../config/pdf.js";
import Resume from "../models/resume.model.js";
import fs from "fs"

// claude code
const cleanup = (file) => {
    try {
      if (file?.path && fs.existsSync(file.path)) fs.unlinkSync(file.path);
    } catch (err) {
      console.error("temp file cleanup failed:", err.message);
    }
  };
  
  const FIELDS = [
    "name", "email", "phone", "summary", "skills", "projects", "education",
    "experience", "strengths", "weaknesses", "missingSkills",
    "suggestedRole", "score", "recommendations",
  ];
  
  const pickFields = (data) =>
    Object.fromEntries(FIELDS.filter((k) => data?.[k] !== undefined).map((k) => [k, data[k]]));

//   claude ovver

export const uploadResume = async (req, res) => {
    const file = req.file; // declared outside try so catch can see it
    try {
      if (!file) {
        return res.status(400).json({ success: false, message: "Resume PDF is required" });
      }
  
      const userId = req.headers["x-user-id"];
      if (!userId) {
        cleanup(file);
        return res.status(400).json({ success: false, message: "UserId is required" });
      }
  
      const resumeText = await extractText(file.path);
      const aiResponse = await resumeAgent(resumeText);
      const resumeData = pickFields(JSON.parse(aiResponse));
  
      let resume = await Resume.findOne({ userId });
      if (resume) {
        Object.assign(resume, resumeData, { extractedText: resumeText });
        await resume.save();
      } else {
        resume = await Resume.create({ ...resumeData, userId, extractedText: resumeText });
      }
  
      try {
        await redis.set(`resume:${userId}`, JSON.stringify(resume));
      } catch (err) {
        console.error("Redis write failed:", err.message);
      }
  
      cleanup(file);
  
      return res.status(200).json({
        success: true,
        message: "Resume analyzed successfully",
        data: resume,
      });
    } catch (error) {
      console.log(error);
      cleanup(file);
      return res.status(500).json({ success: false, message: error.message });
    }
  };

export const getResume = async (req,res) => {
    try {
        const userId = req.headers["x-user-id"];
        if (!userId) {
            return res.status(400).json({ success: false, message: "UserId is required" });
          }

    const cache = await redis.get(`resume:${userId}`)

    if(cache){
        return res.status(200).json({
            success:true,
            source:"redis",
            data:JSON.parse(cache)
        })
    }
    const resume = await Resume.findOne({userId})

    if(!resume){
        return res.status(404).json({
            success:false,
            message:"resume not found"
        })
    }

    await redis.set(`resume:${userId}`,JSON.stringify(resume));
   

     return res.status(200).json({
            success:true,
            source:"mongoDb",
            data:resume
        })
        
    } catch (error) {
        console.log(error)
         return res.status(500).json({
            success:false,
            message:error.message,
        })
    }
    


}