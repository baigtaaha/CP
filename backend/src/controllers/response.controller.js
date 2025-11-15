import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { GoogleAIFileManager } from "@google/generative-ai/server";
import * as fs from "fs/promises";

const geminiApiCall = async (filePath) => {
  const apiKey = process.env.MANAN_GEMINI_API_KEY;

  if (!apiKey) {
    throw new ApiError(500, "Gemini API key missing");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const fileManager = new GoogleAIFileManager(apiKey);

  let uploadedFile;

  try {
    // Uploading PDF to Gemini
    uploadedFile = await fileManager.uploadFile(filePath, {
      mimeType: "application/pdf",
      displayName: "resume.pdf",
    });

    console.log("Uploaded File:", uploadedFile.file.uri);

    // Build prompt for structured JSON extraction
    const prompt = `
      Extract the following from this resume:
      - skills (array)
      - projects (array or string)
      - work_experience (array or string)

      Return STRICT JSON ONLY:
      {
        "skills": [...],
        "projects": [...],
        "work_experience": [...]
      }

      If a section is missing → return null.
    `;

    // Calling Gemini model
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent([
      {
        fileData: {
          fileUri: uploadedFile.file.uri,
          mimeType: uploadedFile.file.mimeType,
        },
      },
      { text: prompt },
    ]);

    const textResponse = result.response.text();
    console.log("AI JSON Response:", textResponse);

    // Cleaning & Parsing JSON safely
    let cleaned = textResponse
      .replace(/```json/gi, "") // remove ```json
      .replace(/```/g, "") // remove ```
      .trim();

    let jsonOutput;
    try {
      jsonOutput = JSON.parse(cleaned);
    } catch (err) {
      console.log("JSON PARSE ERROR:", cleaned);
      throw new ApiError(500, "Gemini returned invalid JSON");
    }
    return jsonOutput;
  } catch (err) {
    console.error("Gemini Error:", err);
    throw new ApiError(500, "Failed to process resume with Gemini");
  } finally {
    // Cleaningup local temp file
    try {
      await fs.unlink(filePath);
    } catch (cleanupErr) {
      console.log("Local file cleanup failed:", cleanupErr);
    }
  }
};

const fetchResumeData = asyncHandler(async (req, res) => {
  const filePath = req.file?.path;
  if (!filePath) {
    throw new ApiError(400, "Resume file is required");
  }
  const aiResult = await geminiApiCall(filePath);
  return res
    .status(200)
    .json(new ApiResponse(200, "Resume parsed successfully", aiResult));
});

// Dummy Recommendation
const recommendation = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, "Recommendation endpoint active"));
});

export { fetchResumeData, recommendation };
