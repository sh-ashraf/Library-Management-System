import express from "express";
import cors from "cors";
import morgan from "morgan";

import userRoutes from "./modules/users/user.routes.js";
import bookRoutes from "./modules/books/book.routes.js";
import transactionRoutes from "./modules/transactions/transaction.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/transactions", transactionRoutes);

// Default route
app.get("/", (req, res) => {
  res.json({ message: "📚 Library Management System API is running" });
});

export default app;
