import express from "express";
import Item from "../models/Item.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch items" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, quantity , category, price } = req.body;

    if (!name || quantity === "" || quantity === undefined || quantity === null || !category || price === "" || price === undefined || price === null) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newItem = await Item.create({
      name,
      quantity: Number(quantity),
      category,
      price: Number(price)
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: "Failed to create item" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete item" });
  }
});

export default router;