import express from "express"
import cors from "cors";
import cookieParser from "cookie-parser";

import dotenv from "dotenv/config"
import { dbConnect } from "./src/config/dbConnect.js"
import router from "./src/routes/adminRoutes.js"
import userRout from "./src/routes/userRoutes.js";
import path from "path";
import { fileURLToPath } from "url";


const app=express()
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port=process.env.port || 6000
dbConnect()
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use(express.json())
app.use("/upload", express.static(path.join(__dirname, "upload")));


app.use("/admin",router)
app.use("/user",userRout)

app.listen(port,()=>{
    console.log(`the server is running on ${port}`);
    
})