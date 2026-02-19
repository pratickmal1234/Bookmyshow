
import jwt from "jsonwebtoken";
import dotenv from "dotenv/config"
import userSchema from "../model/user/userSchema.js";

export const verifyToken = async (req, res) => {
  try {
    const { token } = req.params;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token not found!",
      });
    }

    jwt.verify(token, process.env.USER_JWT_SECRET, async (err, decoded) => {
      if (err) {
        return res.status(401).json({
          success: false,
          message: "Token invalid or expired!",
        });
      }

      const user = await userSchema.findById(decoded._id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found!",
        });
      }

      user.isVarify = true;
      user.token = null;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "Email verified successfully!",
      });
    });
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};