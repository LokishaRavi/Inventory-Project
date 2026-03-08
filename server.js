const express = require("express");

const app = express();
app.use(express.json());

const productRoutes = require("./routes/productRoutes");

app.use("/api", productRoutes);

app.get("/", (req, res) => {
  res.send("Inventory Management Server Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});