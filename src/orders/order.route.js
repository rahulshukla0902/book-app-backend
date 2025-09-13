const express = require("express");
const { createAnOrder, getOrderByEmail } = require("./order.controller");
const router = express.Router();

// Create Order Endpoints
router.post("/", createAnOrder);

// Get Orders by User email
router.get("/email/:email", getOrderByEmail);

module.exports = router;
