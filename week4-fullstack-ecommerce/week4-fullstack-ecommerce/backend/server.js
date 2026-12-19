require("dotenv").config();
const express=require("express"), cors=require("cors"), mongoose=require("mongoose");
const auth=require("./src/auth"), products=require("./src/products");
const app=express(); app.use(cors({origin:process.env.CLIENT_ORIGIN||true})); app.use(express.json());
app.get("/api/health",(_,res)=>res.json({status:"ok"}));
app.use("/api/auth",auth); app.use("/api/products",products);
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:"Server error"});});
mongoose.connect(process.env.MONGODB_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log("API ready"))).catch(e=>{console.error(e.message);process.exit(1);});
