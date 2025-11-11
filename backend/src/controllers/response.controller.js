import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { GoogleGenAI } from "@google/genai";
import * as fs from "fs/promises";
import { Blob } from "buffer";

const geminiApiCall = async function (filePath) {
  let ai = null;
  let uploadedFile = null;
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.RECOMMENDATION_GEMINI_API_KEY,
    });

    const uploadBuffer = await fs.readFile(filePath);

    const fileBlob = new Blob([uploadBuffer], {
      type: "application/pdf",
    });

    uploadedFile = await ai.files.upload({
      file: fileBlob,
      config: {
        mimeType: "application/pdf",
        temperature: 0.0,
      },
    });

    // for passing the file object explicitly:
    const filePart = {
      fileData: {
        fileUri: uploadedFile.uri,
        mimeType: uploadedFile.mimeType,
      },
    };
    const promptText =
      "Analyze the attached PDF resume meticulously. " +
      "Extract only skills, project, work experience(if present in resume) data elements into the JSON format. " +
      "Be comprehensive with the skills list and accurate with experience calculation.";

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [filePart, { text: promptText }],
      config: {
        responseMimeType: "application/json",
        temperature: 0.0,
      },
    });

    const resumeData = JSON.parse(response.candidates[0].content.parts[0].text);

    return resumeData;
  } catch (error) {
    console.log("Error :: geminiApiCall", error);
    throw new ApiError(500, "API request failed");
  } finally {
    if (uploadedFile?.name) {
      try {
        await ai.files.delete({ name: uploadedFile.name });
      } catch (err) {
        console.log("AI file deletion failed", err);
      }
    }

    // unlinking the filePath
    try {
      await fs.unlink(filePath);
    } catch (err) {
      console.log("Local file clean up failed", err);
    }
  }
};

const fetchResumeData = asyncHandler(async (req, res) => {
  const filePath = req.file.path;

  if (!filePath) {
    throw new ApiError(401, "Resume file is required");
  }

  const userResumeData = await geminiApiCall(filePath);

  if (!userResumeData || userResumeData === undefined) {
    throw new ApiError(
      500,
      "Internal server error: api call failed please try again"
    );
  }

  return res
    .status(200)
    .json(new ApiResponse(201, "Resume data fetched", userResumeData));
});

export { fetchResumeData };
