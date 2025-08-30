import express from "express"
import { signup,login,getUsers, logout,updateUser} from "../controllers/user.js";
import { authenticate } from "../middlewares/auth.js";
const router=express.Router();

router.get("/users",authenticate,getUsers);
router.post("/update-user",authenticate,updateUser);

router.post("/signup",signup)
router.post("/login,",login);
router.post("/logout",logout);


export default router;