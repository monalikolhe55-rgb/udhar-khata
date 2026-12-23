const Joi = require("joi");

const createSchema = Joi.object({
  customer: Joi.string().hex().length(24).required(),
  type: Joi.string().valid("credit", "payment").required(),
  amount: Joi.number().positive().required(),
  note: Joi.string().trim().max(200).allow("").optional(),
  date: Joi.date().max("now").optional(),
});

const updateSchema = Joi.object({
  type: Joi.string().valid("credit", "payment").required(),
  amount: Joi.number().positive().required(),
  note: Joi.string().trim().max(200).allow("").optional(),
  date: Joi.date().max("now").optional(),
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
  createTransactionValidation: validate(createSchema),
  updateTransactionValidation: validate(updateSchema),
};