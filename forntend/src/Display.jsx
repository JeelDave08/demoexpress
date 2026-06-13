    import React from "react";
import axios from "axios";
import "./App.css";

function Display() {
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    axios
      .get("http://127.0.0.1:3000/getData")
      .then((response) => {
        console.log('GET /getData response:', response);
        const payload = response.data;
        let items = [];
        if (Array.isArray(payload)) items = payload;
        else if (payload && Array.isArray(payload.data)) items = payload.data;
        else if (payload && Array.isArray(payload.items)) items = payload.items;
        else items = [];

        setData(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        console.error("Error message:", err.message);
        console.error("Full error:", JSON.stringify(err, null, 2));
        setError(err.message || "Failed to fetch products");
        setLoading(false);
      });
  }, []);

  return (
    <div id="app">
      <div className="app-shell">
        <header className="app-header">
          <div>
            <h1 className="app-title">Product Catalog</h1>
            <p className="app-subtitle">
              A simple frontend layout styled with CSS for product cards,
              responsive grid, and a polished dark theme.
            </p>
          </div>
        </header>

        {loading ? (
          <div className="loading">Loading products…</div>
        ) : error ? (
          <div className="empty-state">
            <strong>Unable to load products.</strong>
            <p>{error}</p>
          </div>
        ) : data.length === 0 ? (
          <div className="empty-state">No products found.</div>
        ) : (
          <div className="product-grid">
            {data.map((item) => (
              <article
                className="product-card"
                key={item._id ?? item.id ?? item.name ?? item.pname}
              >
                <h2 className="product-name">
                  {item.name ?? item.pname ?? 'Untitled'}
                </h2>
                <p className="price">
                  {typeof item.price === 'number'
                    ? `$${item.price.toFixed(2)}`
                    : item.price ?? ''}
                </p>
                <p className="product-details">
                  {item.description ?? item.pdetails ?? ''}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Display;
