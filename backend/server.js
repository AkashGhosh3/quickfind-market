const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/products", (req, res) => {
  let { minPrice, maxPrice, category, sort, search } = req.query;

  let query = "SELECT * FROM products WHERE 1=1";
  let params = [];

  if (search && search.trim() !== "") {
    query += " AND name LIKE ?";
    params.push(`%${search}%`);
  }

  if (minPrice && minPrice !== "") {
    query += " AND price >= ?";
    params.push(Number(minPrice));
  }

  if (maxPrice && maxPrice !== "") {
    query += " AND price <= ?";
    params.push(Number(maxPrice));
  }

  if (category && category !== "") {
    query += " AND category = ?";
    params.push(category);
  }

  if (sort === "asc") query += " ORDER BY price ASC";
  if (sort === "desc") query += " ORDER BY price DESC";

  db.query(query, params, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));