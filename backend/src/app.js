// import express from "express";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import dotenv from "dotenv";

// dotenv.config();
// const app = express();

// app.use(
//   cors({
//     origin: process.env.CORS_ORIGIN,
//     credentials: true,
//   })
// );

// app.use(express.json());
// // encode the url that has symbols and special charecters like %_ @#
// app.use(express.urlencoded({ extended: true, limit: "50kb" }));
// app.use(express.static("public"));
// app.use(cookieParser());

// app.get("/", (_, res) => {
//   res.status(200).json({
//     statusCode: 200,
//     status: "success",
//     message: "Welcome to PathFinder",
//   });
// });

// import userRouter from "./routes/users.route.js";
// app.use("/api/v1/users", userRouter);

// export { app };


import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json());
// encode the url that has symbols and special charecters like %_ @#
app.use(express.urlencoded({ extended: true, limit: "50kb" }));
app.use(express.static("public"));
app.use(cookieParser());

app.get("/", (_, res) => {
  res.status(200).json({
    statusCode: 200,
    status: "success",
    message: "Welcome to PathFinder",
  });
});

import userRouter from "./routes/users.route.js";
import responseRouter from "./routes/response.routes.js";
// user route
app.use("/api/v1/users", userRouter);
app.use("/api/v1/data", responseRouter);

export { app };