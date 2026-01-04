import express from 'express'
import connectDb from './db.js';
import expenseRoute from "./routes/expenseRoutes.js";
import cors from 'cors'
// import expenseSchema from './models/expenseSchema.js';
const app=express();
app.use(express.json());
app.use(cors())
connectDb();

app.use("/api/expense",expenseRoute);
// To insert an expense details
// app.post("/api/insert",async(req,res)=>{
//     try{
//         const {title,amount,category}=req.body;
//         const newExpense=await expenseSchema.create({
//             title:title,
//             amount:amount,
//             category:category,
//         })
//         res.json({success:true,message:"New Entry Added"})

//     }catch(error){
//         console.log(error);
//         res.json({success: false,message:"Some Internal error"})
//     }
// });
const PORT = 7000;
app.listen(PORT,()=>{
    // console.log("Server is running on port" +PORT)
    console.log(`Server is running on port ${PORT}`)
})