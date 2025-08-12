import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./user.model.js";

export const registerUser = async (userData) => {
    const { email, password, name, role } = userData;

    // Validate role
    if (!["admin", "member"].includes(role)) {
        throw new Error("Invalid role. Must be 'admin' or 'member'");
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error("User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
        email,
        password: hashedPassword,
        name,
        role
    });

    await newUser.save();
    return { message: "User registered successfully" };
};

export const loginUser = async ({ email, password }) => {
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
        throw new Error("Invalid email or password");
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    // Generate JWT
    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    return { token };
};

export const getUserProfile = async (userId) => {
    const user = await User.findById(userId).select("-password");
    if (!user) {
        throw new Error("User not found");
    }
    return user;
};
