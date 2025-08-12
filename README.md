# 📚 Library Management System (LMS) API

A RESTful backend for managing library operations, built with **Node.js**, **Express**, and **MongoDB**. This system supports user authentication, book management, and transaction tracking (borrowing/returning books).

---

## Features

- **User Authentication & Authorization**
  - Register as member or admin
  - JWT-based login
  - Role-based access control

- **Book Management**
  - Add, update, delete, and list books (admin only)
  - Search and paginate books
  - View available copies

- **Transaction Management**
  - Borrow and return books
  - Track user borrowing history
  - Admin view for all transactions

- **Security**
  - Password hashing (bcrypt)
  - Rate limiting for login
  - Input validation (Joi)

---

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT
- **Validation:** Joi
- **Logging:** Morgan

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sh-ashraf/Library-Management-System.git
cd library-management-system
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 4. Run the server

- For development (with auto-reload):

  ```bash
  npm run dev
  ```

- For production:

  ```bash
  npm start
  ```

---

## API Endpoints

### User Routes

| Method | Endpoint           | Description                | Auth      |
|--------|--------------------|----------------------------|-----------|
| POST   | `/api/users/register` | Register new user         | Public    |
| POST   | `/api/users/login`    | Login and get JWT         | Public    |
| GET    | `/api/users/profile`  | Get user profile          | Protected |

### Book Routes

| Method | Endpoint           | Description                | Auth      |
|--------|--------------------|----------------------------|-----------|
| POST   | `/api/books/`         | Add new book (admin)      | Admin     |
| GET    | `/api/books/`         | List all books            | Protected |
| GET    | `/api/books/search`   | Search books              | Protected |
| PUT    | `/api/books/:id`      | Update book (admin)       | Admin     |
| DELETE | `/api/books/:id`      | Delete book (admin)       | Admin     |

### Transaction Routes

| Method | Endpoint                  | Description                | Auth      |
|--------|---------------------------|----------------------------|-----------|
| POST   | `/api/transactions/borrow`   | Borrow a book             | Protected |
| PUT    | `/api/transactions/return/:id` | Return a book            | Protected |
| GET    | `/api/transactions/user`      | User's transactions      | Protected |
| GET    | `/api/transactions/all`       | All transactions (admin) | Admin     |

---

## Folder Structure

```
src/
  config/         # Database config
  middleware/     # Auth, role, rate limit
  modules/
    users/        # User model, routes, controller, service
    books/        # Book model, routes, controller, service
    transactions/ # Transaction model, routes, controller, service
  utils/          # Validation schemas
  app.js
  server.js
```

---

## License

This project is licensed under the [ISC License](LICENSE).

---

## Author

- [Shehab El-Dein Ashraf](https://github.com/sh-ashraf)

---


> **Note:** For any issues or contributions, please open an issue or submit a pull
