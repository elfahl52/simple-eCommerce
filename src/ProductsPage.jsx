import React, { useState, useEffect } from 'react';
import { fetchProducts, fetchCategories } from './services/api';
import ProductCard from './ProductCard';
import Spinner from './Spinner';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['all']);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories()
        ]);
        setProducts(productsData);
        setCategories(['all', ...categoriesData]);
      } catch (err) {
        setError('حدث خطأ أثناء تحميل البيانات. يرجى المحاولة لاحقاً.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // تصفية المنتجات
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  if (loading) return <Spinner />;
  if (error) return <div className="alert alert-danger text-center m-5">{error}</div>;

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold">أحدث المنتجات</h2>
      
      {/* فلترة الفئات */}
      <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
        {categories.map(cat => (
          <button
            key={cat}
            className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat === 'all' ? 'الكل' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* شبكة المنتجات */}
      <div className="row g-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;