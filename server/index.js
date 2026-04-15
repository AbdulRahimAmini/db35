import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const upload = multer({ dest: "uploads/" });

const Student = mongoose.model("Student", new mongoose.Schema({
 name:String,
 father:String,
 phone:String,
 age:Number,
 gender:String,
 school:String,
 course:String,
 shift:String,
 photo:String
}));

app.get("/api/students", async (req,res)=>{
 const q={};
 if(req.query.gender) q.gender=req.query.gender;
 res.json(await Student.find(q));
});

app.post("/api/students", upload.single("photo"), async (req,res)=>{
 const s=new Student({
  ...req.body,
  photo:req.file?.filename
 });
 await s.save();
 res.json(s);
});

app.use(express.static(path.join(__dirname,"../client")));

app.get("*",(req,res)=>{
 res.sendFile(path.join(__dirname,"../client/index.html"));
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>app.listen(process.env.PORT||10000));
