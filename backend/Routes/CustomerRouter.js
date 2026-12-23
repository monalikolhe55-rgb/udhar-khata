const router = require("express").Router();
const { protect } = require("../Middlewares/AuthMiddleware");
const { customerValidation } = require("../Middlewares/CustomerValidation");
const {
  addCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} = require("../Controllers/CustomerController");

router.use(protect); // every route below needs a valid token

router.route("/").get(getCustomers).post(customerValidation, addCustomer);

router
  .route("/:id")
  .get(getCustomerById)
  .put(customerValidation, updateCustomer)
  .delete(deleteCustomer);

module.exports = router;