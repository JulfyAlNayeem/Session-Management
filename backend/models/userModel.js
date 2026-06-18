import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
  email: { type: String, required: true, trim: true, unique: true },
  hashed_password: { type: String, required: true, trim: true },
});


const User = mongoose.model("Session_User", userSchema);
export default User;