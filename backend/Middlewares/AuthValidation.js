const Joi = require("joi");

const signupSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100).required(),
  shopName: Joi.string().trim().min(3).max(100).required(),
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().min(6).max(100).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required(),
});

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ message: error.details[0].message, success: false });
  }
  req.body = value;
  next();
};

module.exports = {
  signupValidation: validate(signupSchema),
  loginValidation: validate(loginSchema),
};