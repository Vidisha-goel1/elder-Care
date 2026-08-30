import React, { useState, useEffect } from 'react';
import { Package, ShoppingCart, Info, Search } from 'lucide-react';
import { fetchProducts } from '../api';

const DeliveryProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      setIsLoading(false);
    });
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <div className="p-8 text-center text-secondary">Loading medicinal products...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8 flex-col-mobile gap-4">
        <div>
          <h1 className="flex items-center gap-2" style={{ marginBottom: 0 }}>
            <Package size={32} className="text-primary" /> Pharmacy & Delivery
          </h1>
          <p className="text-secondary mt-2">Order essential medicinal products for the facility.</p>
        </div>
        <div className="flex gap-4">
          <div className="input-field flex items-center gap-2">
            <Search size={18} className="text-secondary" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ border: 'none', outline: 'none', background: 'transparent', width: '200px' }}
            />
          </div>
          <button className="btn btn-secondary">
            <ShoppingCart size={18} /> Cart (0)
          </button>
        </div>
      </div>

      <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {filteredProducts.map(product => (
          <div key={product.id} className="card product-card" style={{ padding: '0', overflow: 'hidden' }}>
            <div className="product-image-container" style={{ height: '200px', backgroundColor: '#f3f4f6', position: 'relative' }}>
              <img 
                src={product.image} 
                alt={product.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22 width%3D%22100%22 height%3D%22100%22 viewBox%3D%220 0 100 100%22%3E%3Crect fill%3D%22%23eee%22 width%3D%22100%22 height%3D%22100%22%2F%3E%3Ctext fill%3D%22%23999%22 x%3D%2250%22 y%3D%2250%22 font-family%3D%22sans-serif%22 font-size%3D%2212%22 text-anchor%3D%22middle%22 dominant-baseline%3D%22middle%22%3ENo Image%3C%2Ftext%3E%3C%2Fsvg%3E';
                }}
              />
              <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.9)', color: 'var(--color-primary)' }}>
                  {product.category}
                </span>
              </div>
            </div>
            
            <div style={{ padding: '1.25rem' }}>
              <h3 className="mb-2" style={{ fontSize: '1.1rem' }}>{product.name}</h3>
              <p className="text-sm text-secondary mb-4 line-clamp-2">{product.description}</p>
              
              <div className="flex justify-between items-end mt-auto">
                <div>
                  <div className="text-xs text-secondary mb-1">
                    {product.stock > 0 ? <span className="text-success">In Stock ({product.stock})</span> : <span className="text-danger">Out of Stock</span>}
                  </div>
                  <div className="font-bold text-lg">${product.price}</div>
                </div>
                <button 
                  className={`btn ${product.stock > 0 ? 'btn-primary' : 'btn-outline'}`}
                  disabled={product.stock === 0}
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                >
                  <ShoppingCart size={14} /> Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="card text-center p-8 text-secondary">
          <Info size={48} className="mx-auto mb-4 text-secondary-color" style={{ opacity: 0.5 }} />
          <h3>No products found</h3>
          <p>Try adjusting your search term.</p>
        </div>
      )}

      <style>{`
        .product-card { display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s; }
        .product-card:hover { transform: translateY(-4px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
        .text-success { color: #10B981; font-weight: 600; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .mx-auto { margin-left: auto; margin-right: auto; }
      `}</style>
    </div>
  );
};

export default DeliveryProducts;
