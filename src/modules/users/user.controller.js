import { registerUser, loginUser, getUserProfile } from "./user.service.js";
import { registerValidation, loginValidation } from "../../utils/validate.js";

export const register = async (req, res) => {
    try {
        const { error } = registerValidation.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const result = await registerUser(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const login = async (req, res) => {
    try {
        const { error } = loginValidation.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const result = await loginUser(req.body);
        res.status(200).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const profile = async (req, res) => {
    try {
        const user = await getUserProfile(req.user.id);
        res.status(200).json(user);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
};
