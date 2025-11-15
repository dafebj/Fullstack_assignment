import { useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);

  const loadExternal = async () => {
    const res = await API.post("/load-external");
    alert(`${res.data.inserted} products inserted.`);
  };

  const loadAnalytics = async () => {
    const res = await API.get("/api/analytics");
    setAnalytics(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={loadExternal} style={{ marginRight: "10px" }}>Load External API Data</button>
        <button onClick={loadAnalytics}>Get Analytics</button>
      </div>

      {analytics && (
        <div style={{ display: "grid", gap: "15px", maxWidth: "600px" }}>
          <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <strong>Total Before Discount:</strong> ₹{analytics.total_before_discount.toFixed(2)}
          </div>
          <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <strong>Total After Discount:</strong> ₹{analytics.total_after_discount.toFixed(2)}
          </div>
          <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <strong>Average Discount %:</strong> {analytics.average_discount_percentage.toFixed(2)}%
          </div>
          <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <strong>Most Expensive Product:</strong> {analytics.most_expensive_product?.title} - ₹{analytics.most_expensive_product?.price}
          </div>
          <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <strong>Cheapest Product:</strong> {analytics.cheapest_product?.title} - ₹{analytics.cheapest_product?.price}
          </div>
          <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <strong>Product with Highest Discount:</strong> {analytics.product_with_highest_discount?.title} - {analytics.product_with_highest_discount?.discountPercentage}%
          </div>
          <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <strong>Total Quantity:</strong> {analytics.total_quantity}
          </div>
          <div style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <strong>Unique Product Count:</strong> {analytics.unique_product_count}
          </div>
        </div>
      )}
    </div>
  );
}
