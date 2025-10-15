import mongoose from "mongoose";
import { Schema } from "mongoose";
import bcrypt from "bcrypt";

// version 2: resume
const userSchema = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  skills: {
    type: [String],
    default: [],
  },
  refreshToken: {
    type: String,
  },
});

// before saving to user schema in db:
userSchema.pre("save", async function (next) {
  // check if password is changed while updaing something in user schema
  if (!this.isModified(this.password)) return next();

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};

export const User = mongoose.model("User", userSchema);
