import { User } from "../models/users.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const options = {
  httpOnly: true,
  secure: true,
};

const generateAcessAndRefreshToken = async function (userId) {
  try {
    const loggedInUser = await User.findById(userId).select("-password");

    const accessToken = loggedInUser.generateAccessToken();
    const refreshToken = loggedInUser.generateRefreshToken();

    loggedInUser.refreshToken = refreshToken;
    await loggedInUser.save({ validateBeforeSave: false });

    return { loggedInUser, accessToken, refreshToken };
  } catch (error) {
    console.log("error :: generateAccessTokenAndRefreshToken", error);
    throw new ApiError(500, "something went wrong please try again");
  }
};

const registerUser = asyncHandler(async (req, res) => {
  console.log("Register User Req Body:", req.body);
  const { email, password, fullName, username, skills } = req.body;

  // if ([fullName, email, username, password].some((field) => !field?.trim())) {
  //   throw new ApiError(400, "All fields are required");
  // }

  const existedUser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existedUser) {
    throw new ApiError(400, "User existing");
  }

  const user = await User.create({
    username,
    fullName,
    email,
    password,
    skills: skills || [],
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  if (!createdUser) {
    throw new ApiError(500, "Internal server error! try again");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, "User created successfully", createdUser));
});

const loginUser = asyncHandler(async (req, res) => {
  /** get login deatils from req.body
   * check if any empty fields
   * find the user in db
   * check if user exist if not throw user does'nt exist
   * validate user password
   * if correct password - generate access and refresh token
   * send res
   */

  const { username, password } = req.body;

  if (username === undefined || password === undefined) {
    throw new ApiError(400, "all fields are required");
  }

  const user = await User.findOne({ username });

  console.log(user);

  if (user === undefined) {
    throw new ApiError(400, "Invalid user! please register");
  }

  const isPasswordValid = await user.isPasswordCorrect(password);

  if (!isPasswordValid) {
    throw new ApiError(400, "", "Invalid password");
  }

  const { loggedInUser, accessToken, refreshToken } =
    await generateAcessAndRefreshToken(user._id);

  res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(200, "user logged in", {
        userData: loggedInUser,
        accessToken,
        refreshToken,
      })
    );
});

const logoutUser = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  await User.findByIdAndUpdate(
    userId,
    {
      $unset: {
        refreshToken: 1,
      },
    },
    {
      new: true,
    }
  );

  return res
    .status(201)
    .clearCookie("accessToken")
    .clearCookie("refreshToken")
    .json(new ApiResponse(201, "user logged out", {}));
});

export { registerUser, loginUser, logoutUser };
