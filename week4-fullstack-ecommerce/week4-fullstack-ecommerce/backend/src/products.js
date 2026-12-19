const router=require("express").Router(), Product=require("./Product");
router.get("/",async(req,res)=>{try{res.json(await Product.find());}catch(e){res.status(500).json({message:"Could not load products"});}});
module.exports=router;
