import jwt from "jsonwebtoken";
import User from "../model/User.js";
import { body, validationResult } from "express-validator";


export const protect = async (req, res, next) => {
  try {
    let token;

    // Bearer Token Check
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    // Verify Token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // User Find
    req.user = await User.findById(decoded.id).select("-password");
    
    next();

  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

export const admin = (req, res, next) => {
  console.log(req.user);
  if (req.user && req.user.role === "owner") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Admin access only",
    });
  }
};

export const manager = (req, res, next) => {
  if (req.user && req.user.role === "manager" || req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Admin and Manager access only",
    });
  }
};

export  const inviteVerify =[
   body("email")
    .trim()
    .isLowercase()
    .withMessage("Email must be lowercase")
    .isEmail()
    .withMessage("Invalid email address"), (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        field: errors.array()[0].path,
      });
    }

    next();
  },
];

export const verify = [
  body("email")
    .trim()
    .isLowercase()
    .withMessage("Email must be lowercase")
    .isEmail()
    .withMessage("Invalid email address"),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .matches(/[A-Z]/)
    .withMessage("Password must contain one uppercase letter")
    .matches(/[a-z]/)
    .withMessage("Password must contain one lowercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must contain one digit")
    .matches(/[!@#$%^&*]/)
    .withMessage("Password must contain one special character"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        field: errors.array()[0].path,
      });
    }

    next();
  },
];