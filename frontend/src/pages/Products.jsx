import { useEffect, useState } from "react";
import API from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPrice, setEditPrice] = useState("");

  // Load all products
  const load = async () => {
    const res = await API.get("/api/products");
    setProducts(res.data.products);
  };

  // Load products filtered by search
  const loadFiltered = async () => {
    const res = await API.get(`/api/products?title=${search}`);
    setProducts(res.data.products);
  };

  // Create product
  const create = async () => {
    if (!title || !price) return alert("Title and price are required");
    await API.post("/api/products", {
      title,
      price: Number(price),
      quantity: 1
    });
    setTitle("");
    setPrice("");
    load();
  };

  // Delete product
  const del = async (id) => {
    await API.delete(`/api/products/${id}`);
    load();
  };

  // Start editing a product
  const startEdit = (p) => {
    setEditingId(p.id);
    setEditTitle(p.title);
    setEditPrice(p.price);
  };

  // Save updated product
  const saveEdit = async (id) => {
    await API.put(`/api/products/${id}`, {
      title: editTitle,
      price: Number(editPrice)
    });
    setEditingId(null);
    load();
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingId(null);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      {/* Search */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={loadFiltered} style={{ marginLeft: "10px" }}>Search</button>
        <button onClick={load} style={{ marginLeft: "5px" }}>Reset</button>
      </div>

      {/* Create Product */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button onClick={create} style={{ marginLeft: "10px" }}>Add Product</button>
      </div>

      <hr />

      {/* Product List */}
      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: "10px" }}>
          {editingId === p.id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <input
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
              />
              <button onClick={() => saveEdit(p.id)}>Save</button>
              <button onClick={cancelEdit} style={{ marginLeft: "5px" }}>Cancel</button>
            </>
          ) : (
            <>
              {p.title} - ${p.price}
              <button onClick={() => startEdit(p)} style={{ marginLeft: "10px" }}>Edit</button>
              <button onClick={() => del(p.id)} style={{ marginLeft: "5px" }}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
