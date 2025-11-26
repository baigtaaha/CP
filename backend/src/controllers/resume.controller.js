import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { GoogleGenAI } from "@google/genai";
import * as fs from "fs/promises";

const geminiApiCall = async (filePath) => {
  const apiKey = process.env.MANAN_GEMINI_API_KEY;

  if (!apiKey) {
    throw new ApiError(500, "Gemini API key missing");
  }

  const ai = new GoogleGenAI({ apiKey });
  let uploadedFile;

  try {
    // Uploading PDF to Gemini
    uploadedFile = await ai.files.upload({
      file: filePath,
      config: { mimeType: "application/pdf", displayName: "resume.pdf" },
    });

    console.log("Uploaded File:", uploadedFile.uri);

    // prompt for json extraction from pdf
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

      If a section is missing, return null.
    `;

    // Calling Gemini model
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              fileData: {
                fileUri: uploadedFile.uri,
                mimeType: uploadedFile.mimeType,
              },
            },
          ],
        },
      ],
      config: { responseMimeType: "application/json" },
    });

    console.log("AI JSON Response:", response.text);

    // Cleaning & Parsing JSON safely
    let cleaned = response.text
      .replace(/```json/gi, "") // remove ```json
      .replace(/```/g, "") // remove ```
      .trim();

    let jsonOutput;
    try {
      jsonOutput = JSON.parse(cleaned);
    } catch (err) {
      console.log("json parsing error", cleaned);
      throw new ApiError(500, "API returned invalid JSON");
    }
    return jsonOutput;
  } catch (err) {
    console.error("Gemini Error:", err);
    throw new ApiError(500, "Failed to process resume with API");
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

export { fetchResumeData };
