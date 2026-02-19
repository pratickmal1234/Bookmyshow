import jwt from "jsonwebtoken";
import dotenv from "dotenv/config";


export const verifyAdmin = (req, res, next) => {
  try {
    const token = req.cookies.adminToken;
    console.log(token);

    if (!token) {
      return res.status(401).json({ message: "Admin not authenticated" });
    }

    const decoded = jwt.verify(token, process.env.ADMIN_JWT_SECRET);

    req.adminId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid admin token" });
  }
};


// import jwt from "jsonwebtoken";
// import dotenv from "dotenv/config";
// import userSchema from "../model/userSchema.js";
// import sessionSchema from "../model/sessionSchema.js";

// export const verifyAdmin = async (req, res, next) => {
//     try {
//         const authHeader = req.headers.authorization;

//         if (!authHeader || !authHeader.startsWith("Bearer")) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Token authorization invalid "
//             })
//         }
//         else {
//             const token = authHeader.split(" ")[1];
//             jwt.verify(token, process.env.secretKey, async (err, decoded) => {
//                 if (err) {
//                     if (err.message === "ExpiredTokenError") {
//                         return res.status(401).json({
//                             success: false,
//                             message: "Token expired!"
//                         })
//                     }
//                     return res.status(401).json({
//                         success: false,
//                         message: "Token invalid!"
//                     })
//                 }
//                 else {
//                     const { id } = decoded;
//                     const user = await userSchema.findById(id);
//                     if (!user) {
//                         return res.status(401).json({
//                             success: false,
//                             message: "User not found!"
//                         });
//                     }

//                     const existing = await sessionSchema.findOne({ userId: id });
//                     if (existing) {
//                         req.userId = id;
//                         next();
//                     } else {
//                         return res.status(200).json({
//                             success: true,
//                             message: "User logged out already",
//                         });
//                     }
//                 }
//             })
//         }
//     } catch (e) {
//         return res.status(500).json({
//             success: false,
//             message: e.message,
//         })
//     }
// }
