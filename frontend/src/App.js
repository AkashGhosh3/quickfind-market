import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function App() {
  const [itemsData, setItemsData] = useState([]);
  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    category: "",
    sort: "",
    search: ""
  });

  const loadFilteredItems = useCallback(async () => {
    const res = await axios.get("https://quickfind-backend.onrender.com/products", {
      params: filters
    });
    setItemsData(res.data);
  }, []);

  useEffect(() => {
    loadFilteredItems();
  }, [loadFilteredItems]);

  const cheapest =
    itemsData.length > 0
      ? itemsData.reduce((min, item) =>
          item.price < min.price ? item : min
        )
      : null;

  return (
    <div style={{ padding: "20px", background: "#f4f6f8" }}>
      <h2>QuickFind Market</h2>

      <input placeholder="Search"
        onChange={(e) =>
          setFilters({ ...filters, search: e.target.value })
        }
      />

      <input placeholder="Min Price"
        onChange={(e) =>
          setFilters({ ...filters, minPrice: e.target.value })
        }
      />

      <input placeholder="Max Price"
        onChange={(e) =>
          setFilters({ ...filters, maxPrice: e.target.value })
        }
      />

      <select onChange={(e) =>
        setFilters({ ...filters, category: e.target.value })
      }>
        <option value="">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
      </select>

      <select onChange={(e) =>
        setFilters({ ...filters, sort: e.target.value })
      }>
        <option value="">Sort</option>
        <option value="asc">Low → High</option>
        <option value="desc">High → Low</option>
      </select>

      <button onClick={loadFilteredItems}>Apply</button>

      <p>Total Products: {itemsData.length}</p>

      {itemsData.map(item => (
        <div key={item.id}
          style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
            background: item.id === cheapest?.id ? "#d4edda" : "white"
          }}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <p>{item.category}</p>
          {item.id === cheapest?.id && <b>Best Price</b>}
        </div>
      ))}
    </div>
  );
}

export default App;