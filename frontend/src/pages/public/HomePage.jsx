import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useConfigStore } from '../../store/configStore';
import productService from '../../services/product.service';

const HomePage = () => {
  const { config, fetchConfig } = useConfigStore();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConfig();
    productService
      .getProducts({ limit: 8 })
      .then((res) => setFeaturedProducts(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [fetchConfig]);

  const categories = config?.PRODUCT_CATEGORIES || [];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 text-white">Welcome to KISANGO</h1>
          <p className="text-xl mb-8 text-white">India's First Agri & Labor Platform</p>
          <Link
            to="/products"
            className="bg-accent-500 text-gray-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-accent-600 transition"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-lg text-gray-800">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Featured Products</h2>
          {loading ? (
            <div className="text-center text-gray-600">Loading...</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link
                  key={product._id}
                  to={`/products/${product._id}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold mb-2 text-gray-800">{product.title}</h3>
                    <p className="text-primary-600 font-bold">₹{product.price}/{product.unit}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;

