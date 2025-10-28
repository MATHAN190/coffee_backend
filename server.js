import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Coffee from "./coffes.js"; // 

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// DB connect
mongoose
  .connect("mongodb+srv://madhanpsn190_db_user:Madhan190@cluster0.scpbbdt.mongodb.net/coffeeDB?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected "))
  .catch((err) => console.log(err));

// routes
app.get("/api/coffee", async (req, res) => {
  try {
    const coffees = await Coffee.find();
    res.json(coffees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/coffee/add", async (req, res) => {
  try {
    const newCoffee = new Coffee(req.body);
    await newCoffee.save();
    res.json({ message: "Coffee added successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
