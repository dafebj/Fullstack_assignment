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

  const [page, setPage] = useState(1);
  const [perPage] = useState(5);
  const [totalProducts, setTotalProducts] = useState(0);

  // Load products with pagination
  const load = async () => {
    try {
      const res = await API.get(`/api/products?page=${page}&per_page=${perPage}`);
      setProducts(res.data.products);
      setTotalProducts(res.data.total || res.data.products.length);
    } catch (err) {
      console.error(err);
      alert("Failed to load products");
    }
  };

  // Load filtered products with pagination
  const loadFiltered = async () => {
    try {
      const res = await API.get(`/api/products?title=${search}&page=${page}&per_page=${perPage}`);
      setProducts(res.data.products);
      setTotalProducts(res.data.total || res.data.products.length);
    } catch (err) {
      console.error(err);
      alert("Failed to load products");
    }
  };

  // Create new product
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

  // Save edited product
  const saveEdit = async (id) => {
    await API.put(`/api/products/${id}`, {
      title: editTitle,
      price: Number(editPrice)
    });
    setEditingId(null);
    load();
  };

  const cancelEdit = () => setEditingId(null);

  // Load products when component mounts or page changes
  useEffect(() => {
    load();
  }, [page]);

  const totalPages = Math.ceil(totalProducts / perPage);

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
        <button onClick={() => { setPage(1); loadFiltered(); }} style={{ marginLeft: "10px" }}>Search</button>
        <button onClick={() => { setPage(1); load(); }} style={{ marginLeft: "5px" }}>Reset</button>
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

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          style={{ marginRight: "10px" }}
        >
          Prev
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          onClick={() => setPage(page + 1)}
          disabled={page >= totalPages}
          style={{ marginLeft: "10px" }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
