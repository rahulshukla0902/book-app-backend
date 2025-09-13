const Order = require("./order.model");

const createAnOrder = async (req, res) => {
  try {
    const newOrder = await Order(req.body);
    const savedOrder = await newOrder.save();
    res.status(200).json(savedOrder);
  } catch (error) {
    console.error("Error creating an order", error);
    res.status(500).send({ message: "Failed to create an order" });
  }
};

const getOrderByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const orders = await Order.find({ email });
    if (!orders) {
      return res.status(404).send({ message: "Orders not found" });
    }
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders by email", error);
    res.status(500).send({ message: "Failed to fetch Orders by Email" });
  }
};

module.exports = {
  createAnOrder,
  getOrderByEmail,
};
