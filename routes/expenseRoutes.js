import express from "express";
import { addExpense, deleteExpense, getExpense, getSingleExpense, updateExpense } from "../controlers/expenseControlers.js";
const router= express.Router();

router.post("/insert",addExpense)
router.get("/View-all",getExpense)
router.get("/View/:id",getSingleExpense)
router.put("/edit/:id",updateExpense)
router.delete("/delete/:id",deleteExpense)

export default router;