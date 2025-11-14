// testing backend here:

const userData = {
  username: "Roger",
  fullName: "Roger Kumar",
  email: "roger@gmail.com",
  password: "roger@123455",
  skills: ["js", "java", "springboot"],
};

const loginData = {
  username: "Roger",
  password: "roger@123455",
};

async function registerUser() {
  const response = await fetch("http://localhost:3000/api/v1/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Server response:", data);
    })
    .catch((error) => {
      console.error("Error sending request:", error);
    });
}

async function loginUser() {
  const response = await fetch("http://localhost:3000/api/v1/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loginData),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Server response:", data);
    })
    .catch((error) => {
      console.error("Error sending request:", error);
    });
}

await loginUser();

// await registerUser();

// console.log(JSON.stringify(userData));


// const fetchResumeData = asyncHandler(async (req, res) => {
//   const apiKey = process.env.GEMINI_API_KEY;

//   if (!apiKey) {
//     throw new ApiError(500, "Invalid api key");
//   }

//   const ai = new GoogleGenAI({ apiKey });

//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "prompt here",
//   });
//   console.log(response.text);

//   return res.status(200).json(new ApiResponse(201, "API fetched", response));
// });

// *******************************************************************


// import { Data } from "../models/data.model.js";
// import { ApiError } from "../utils/ApiError.js";
// import { ApiResponse } from "../utils/ApiResponse.js";
// import asyncHandler from "../utils/asyncHandler.js";
// import { GoogleGenAI } from "@google/genai";
// import * as fs from "fs/promises";
// import { Blob } from "buffer";

// const fetchResumeData = asyncHandler(async (req, res) => {
//   const filePath = req.file.path;

//   if (!filePath) {
//     throw new ApiError(401, "Resume file is required");
//   }

//   const ai = new GoogleGenAI({
//     apiKey: process.env.RECOMMENDATION_GEMINI_API_KEY,
//   });

//   const uploadBuffer = await fs.readFile(filePath);

//   const fileBlob = new Blob([uploadBuffer], {
//     type: req.file.mimetype || "application/pdf",
//   });

//   const uploadedFile = await ai.files.upload({
//     file: fileBlob,
//     config: {
//       mimeType: "application/pdf",
//       temperature: 0.0,
//     },
//   });

//   // for passing the file object explicitly:
//   const filePart = {
//     fileData: {
//       fileUri: uploadedFile.uri,
//       mimeType: uploadedFile.mimeType,
//     },
//   };
//   const promptText =
//     "Analyze the attached PDF resume meticulously. " +
//     "Extract only skills, project, work experience(if present in resume) data elements into the JSON format. " +
//     "Be comprehensive with the skills list and accurate with experience calculation.";

//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: [filePart, { text: promptText }],
//     config: {
//       responseMimeType: "application/json",
//       temperature: 0.0,
//     },
//   });

//   const resumeData = JSON.parse(response.candidates[0].content.parts[0].text);

//   await ai.files.delete({ name: uploadedFile.name });
//   await fs.unlink(filePath);

//   return res
//     .status(200)
//     .json(new ApiResponse(201, "Resume data fetched", resumeData));
// });

// export { fetchResumeData };
