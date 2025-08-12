import Book from "./book.model.js";

// Add a new book
export const addBook = async (bookData) => {
    const { title, author, publishedYear, availableCopies } = bookData;

    const newBook = new Book({
        title,
        author,
        publishedYear,
        availableCopies
    });

    await newBook.save();
    return { message: "Book added successfully", book: newBook };
};

// Get all books (with optional sorting)
export const getAllBooks = async (sortBy) => {
    let sortOptions = {};
    if (sortBy === "title") sortOptions.title = 1;
    if (sortBy === "publishedYear") sortOptions.publishedYear = 1;

    return await Book.find().sort(sortOptions);
};

// Update a book
export const updateBook = async (id, updateData) => {
    const book = await Book.findByIdAndUpdate(id, updateData, { new: true });
    if (!book) throw new Error("Book not found");
    return { message: "Book updated successfully", book };
};

// Delete a book
export const deleteBook = async (id) => {
    const book = await Book.findByIdAndDelete(id);
    if (!book) throw new Error("Book not found");
    return { message: "Book deleted successfully" };
};

// Search books with pagination
export const searchBooks = async (query, page = 1, limit = 10) => {
    const searchQuery = {};
    if (query.title) {
        searchQuery.title = { $regex: query.title, $options: "i" };
    }
    if (query.author) {
        searchQuery.author = { $regex: query.author, $options: "i" };
    }

    const skip = (page - 1) * limit;

    const books = await Book.find(searchQuery).skip(skip).limit(limit);
    const total = await Book.countDocuments(searchQuery);

    return {
        total,
        page,
        totalPages: Math.ceil(total / limit),
        books
    };
};
