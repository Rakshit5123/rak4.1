const express = require("express");
const mongoose = require("mongoose");
const itemRoutes = require("./routes/itemRoutes");  
const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/ecommerceDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ Connection failed:", err));

// Routes
app.use("/items", itemRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
