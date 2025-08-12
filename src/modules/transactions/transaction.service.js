import Transaction from "./transaction.model.js";
import Book from "../books/book.model.js";

// Borrow a book
export const borrowBook = async (userId, bookId) => {
    const book = await Book.findById(bookId);
    if (!book) throw new Error("Book not found");
    if (book.availableCopies < 1) throw new Error("No copies available");

    // Create transaction
    const transaction = new Transaction({
        userId,
        bookId,
        status: "borrowed"
    });

    await transaction.save();

    // Decrement available copies
    book.availableCopies -= 1;
    await book.save();

    return { message: "Book borrowed successfully", transaction };
};

// Return a book
export const returnBook = async (transactionId, userId, userRole) => {
    const transaction = await Transaction.findById(transactionId);
    if (!transaction) throw new Error("Transaction not found");

    // Restrict access: only borrower or admin
    if (transaction.userId.toString() !== userId && userRole !== "admin") {
        throw new Error("Access denied: You can only return books you borrowed");
    }

    if (transaction.status === "returned") {
        throw new Error("Book already returned");
    }

    transaction.status = "returned";
    transaction.returnDate = new Date();
    await transaction.save();

    const book = await Book.findById(transaction.bookId);
    if (book) {
        book.availableCopies += 1;
        await book.save();
    }

    return { message: "Book returned successfully", transaction };
};

// Get transactions for a user
export const getUserTransactions = async (userId) => {
    return await Transaction.find({ userId }).populate("bookId", "title author");
};

// Get all transactions (admin only)
export const getAllTransactions = async (filters) => {
    const query = {};
    if (filters.status) query.status = filters.status;

    return await Transaction.find(query)
        .populate("bookId", "title author")
        .populate("userId", "name email")
        .sort({ borrowDate: 1 });
};
