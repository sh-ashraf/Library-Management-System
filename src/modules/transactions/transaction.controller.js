import {
    borrowBook,
    returnBook,
    getUserTransactions,
    getAllTransactions
} from "./transaction.service.js";
import Joi from "joi";

// Validation schema
const borrowValidation = Joi.object({
    bookId: Joi.string().required()
});

// Borrow book
export const borrowBookController = async (req, res) => {
    try {
        const { error } = borrowValidation.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const result = await borrowBook(req.user.id, req.body.bookId);
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Return book
export const returnBookController = async (req, res) => {
    try {
        const result = await returnBook(req.params.id, req.user.id, req.user.role);
        res.status(200).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get user transactions
export const getUserTransactionsController = async (req, res) => {
    try {
        const transactions = await getUserTransactions(req.user.id);
        res.status(200).json(transactions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all transactions (admin)
export const getAllTransactionsController = async (req, res) => {
    try {
        const transactions = await getAllTransactions(req.query);
        res.status(200).json(transactions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
