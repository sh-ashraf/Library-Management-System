import {
    addBook,
    getAllBooks,
    updateBook,
    deleteBook,
    searchBooks
} from "./book.service.js";
import Joi from "joi";

// Joi Validation Schema
const bookValidation = Joi.object({
    title: Joi.string().required(),
    author: Joi.string().required(),
    publishedYear: Joi.number().required(),
    availableCopies: Joi.number().min(0).default(1)
});

// Add a new book
export const createBook = async (req, res) => {
    try {
        const { error } = bookValidation.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const result = await addBook(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get all books
export const listBooks = async (req, res) => {
    try {
        const sortBy = req.query.sortBy;
        const books = await getAllBooks(sortBy);
        res.status(200).json(books);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update a book
export const editBook = async (req, res) => {
    try {
        const { error } = bookValidation.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const result = await updateBook(req.params.id, req.body);
        res.status(200).json(result);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
};

// Delete a book
export const removeBook = async (req, res) => {
    try {
        const result = await deleteBook(req.params.id);
        res.status(200).json(result);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
};

// Search books
export const searchBooksController = async (req, res) => {
    try {
        const { title, author, page, limit } = req.query;
        const result = await searchBooks(
            { title, author },
            parseInt(page) || 1,
            parseInt(limit) || 10
        );
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
