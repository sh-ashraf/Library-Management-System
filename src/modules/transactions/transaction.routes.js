import { Router } from "express";
import {
    borrowBookController,
    returnBookController,
    getUserTransactionsController,
    getAllTransactionsController
} from "./transaction.controller.js";
import { authMiddleware } from "../../middleware/auth.js";
import { roleMiddleware } from "../../middleware/role.js";

const router = Router();

// Borrow a book
router.post("/borrow", authMiddleware, borrowBookController);

// Return a book (borrower or admin)
router.put("/return/:id", authMiddleware, returnBookController);

// Get user transactions
router.get("/user", authMiddleware, getUserTransactionsController);

// Get all transactions (admin only)
router.get("/all", authMiddleware, roleMiddleware("admin"), getAllTransactionsController);

export default router;
