const Joi = require("joi");

const customerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).required().messages({
    "string.pattern.base": "Phone must be exactly 10 digits",
  }),
  address: Joi.string().trim().max(200).allow("").optional(),
});

const customerValidation = (req, res, next) => {
  const { error, value } = customerSchema.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ message: error.details[0].message, success: false });
  }
  req.body = value;
  next();
};

module.exports = { customerValidation };