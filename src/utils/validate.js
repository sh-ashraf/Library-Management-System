import Joi from "joi";

// Validation for Register
export const registerValidation = Joi.object({
    email: Joi.string().email().required().messages({
        "string.email": "❌ Email must be a valid email",
        "any.required": "❌ Email is required"
    }),
    password: Joi.string().min(6).required().messages({
        "string.min": "❌ Password must be at least 6 characters",
        "any.required": "❌ Password is required"
    }),
    name: Joi.string().min(2).max(50).required().messages({
        "string.min": "❌ Name must be at least 2 characters",
        "string.max": "❌ Name must be less than 50 characters",
        "any.required": "❌ Name is required"
    }),
    role: Joi.string().valid("admin", "member").required()
});

// Validation for Login
export const loginValidation = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});
