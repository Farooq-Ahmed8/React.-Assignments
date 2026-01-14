import { useEffect, useState } from "react";

function FakeStoreViewer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-xl font-semibold">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-600 font-bold">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Fake Store Products</h1>

      <div className="flex flex-wrap justify-center gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg overflow-hidden w-64"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-contain p-4 bg-gray-50"
            />
            <div className="p-4">
              <h2 className="text-lg font-bold mb-2">{product.title}</h2>
              <p className="text-gray-700 mb-2">${product.price.toFixed(2)}</p>
              <button className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-bold">
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FakeStoreViewer;
