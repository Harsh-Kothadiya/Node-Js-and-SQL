const express = require("express");
const router = express.Router();
const controller = require("../controllers/employeeController");

// GET all employees
router.get("/", controller.getEmployees);

// GET employee by id
router.get("/:id", controller.getEmployees);

// INSERT
router.post("/", controller.insertEmployee);

// UPDATE
router.put("/", controller.updateEmployee);

// DELETE
router.delete("/:id", controller.deleteEmployee);

module.exports = router;
