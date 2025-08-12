import { Router } from "express";
import {
    createBook,
    listBooks,
    editBook,
    removeBook,
    searchBooksController
} from "./book.controller.js";
import { authMiddleware } from "../../middleware/auth.js";
import { roleMiddleware } from "../../middleware/role.js";

const router = Router();

// Add a new book
router.post("/", authMiddleware, roleMiddleware("admin"), createBook);

// Get all books
router.get("/", authMiddleware, listBooks);

// Search books
router.get("/search", authMiddleware, searchBooksController);

// Update a book
router.put("/:id", authMiddleware, roleMiddleware("admin"), editBook);

// Delete a book
router.delete("/:id", authMiddleware, roleMiddleware("admin"), removeBook);

export default router;
