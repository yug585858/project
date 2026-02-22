import { Router } from "express";
import { adminLogin, loginUser, registerUser, getUserProfile, getAllUsers } from "../controllers/user.controller.js";
import { adminAuth } from "../middlewares/admin.middleware.js";

const userRouter = Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/admin', adminLogin);

// Get current user profile
userRouter.get('/profile', getUserProfile);

// Get all users for admin
userRouter.get('/all', adminAuth, getAllUsers);

export default userRouter;
