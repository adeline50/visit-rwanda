const User=require('../models/user.model');
const{body,validationResult}=require('express-validator');

function validate(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  next();
}
const loginValidation=[
  body("email")
  .isEmail()
  .withMessage("Email is required")
  .normalizeEmail(),

  body("password")

  .notEmpty()
  .withMessage("Password is required")
];


const registerValidation=[
  body('name')
  .notEmpty()
  .withMessage("Name is required"),

  body('email')
  .isEmail()
  .withMessage("Email is required")
  .normalizeEmail(),
body('password')
  .isLength({min:8})
  .notEmpty()
  .withMessage('Password is required'),
  body('role')
  .notEmpty()
  .withMessage('Role is required'),
  

  body('preferences')
  .notEmpty()
  .withMessage("Preferences is Rquired")
];