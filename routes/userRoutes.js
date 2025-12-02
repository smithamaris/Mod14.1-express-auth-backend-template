const express = require("express");
const { getAllUsers, getUserById, loginUser, registerUser } = require("../controllers/userController");

const {authMiddleware, adminOnly} = require('../middlewares/auth')

// Router
const userRouter = express.Router();

/**
 * GET /api/user/
 */
userRouter.get("/", authMiddleware, adminOnly, getAllUsers);

/**
 * GET /api/user/:id
 */
userRouter.get("/:id", getUserById);


//**
  // POST /api/user/register
 userRouter.post('/register', registerUser)

//** 

userRouter.post('/login', loginUser)

module.exports = userRouter;
