import { Data } from "../models/userDetails.model.js";
import { Recommendation } from "../models/recommendation.model.js";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const aiClient = new GoogleGenAI({ apiKey: process.env.MANAN_GEMINI_API_KEY });

export const saveUserDetails = async (req, res) => {
  try {
    const uid = req.user._id;
    const userDetails = req.body;

    // saving user details
    await Data.create({
      uid,
      ...userDetails,
    });

    // asynchronously using gemini api for recommendation
    generateRecommendation(uid, userDetails);

    return res.json({
      status: "success",
      message: "Details saved.",
    });
  } catch (error) {
    console.error("Error saving the data: ", error);
    return res.status(500).json({ message: "Server Error" });
  }

  async function generateRecommendation(uid, details) {
    try {
      const prompt = `You are an expert career advisor and technical curriculum designer. A user has provided their personal context and resume details. Your task is to generate a comprehensive, step-by-step action plan for them. Here's the user details:
            ${JSON.stringify(details)}
      Based on this data, you MUST generate a response in the following strict JSON format. Do not include any text outside of the JSON block:

        {
        "roadmap": [
            {
            "title": "Step 1 Title (e.g., Master JavaScript Fundamentals)",
            "description": "A concise 1-sentence description of this step."
            },
            {
            "title": "Step 2 Title",
            "description": "A concise 1-sentence description of this step."
            }
        ],
        "projects": [
            {
            "title": "Project Title (e.g., Portfolio Website)",
            "tech": "Key technologies (e.g., React | Tailwind | Vite)"
            },
            {
            "title": "Project Title (e.g., Task Manager App)",
            "tech": "Key technologies (e.g., Node.js | Express | MongoDB)"
            }
        ],
        "courses": [
            {
            "title": "Course Title [FREE]",
            "source": "Coursera" 
            "link": "https://... (if found otherwise leave it empty)"
            },
            {
            "title": "Course Title [PAID]",
            "source": "Coursera" 
            "link": "https://... (if found otherwise leave it empty)"
            }
        ]
        }

        RULES:
        1.  *Roadmap:* The 'roadmap' should be a logical and in step-by-step sequence according to user's target goal.
        2.  *Projects:* The 'projects' should be relevant to the user's goal. If the user's resume shows they already built a project (e.g., a "Portfolio Website"), suggest a more advanced version or a different project.
        3.  *Courses:* You MUST include a mix of [FREE] and [PAID] courses and if possible then provide with course link otherwise just give source name (e.g. Coursera, Udemy, etc).
        
        NOTE: No extra text, no explanation
        `;

      const response = await aiClient.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
      });

      const cleanedTextResponse = response.candidates[0].content.parts[0].text
        .replace(/json/gi, "") // remove the word "json"
        .replace(/```/g, "") // remove triple backticks
        .trim();

      const parsed = JSON.parse(cleanedTextResponse);
      console.log(parsed);

      // save to db of recommendation
      await Recommendation.create({
        uid,
        roadmap: parsed.roadmap || [],
        projects: parsed.projects || [],
        courses: parsed.courses || [],
      });

      console.log("AI recommendation for user: ", uid);
    } catch (error) {
      console.error("AI Generation Error:", error);
    }
  }
  
};
