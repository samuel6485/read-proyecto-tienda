import React, { useState, useEffect } from 'react';
import { fetchSheetData } from '../utils/googleSheetsService';
import { useCart } from '../../../context/CartContext';

const GoogleSheetIntegration = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, getItemQuantity } = useCart();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchSheetData();
      setProducts(data);
    } catch (err) {
      setError('Error al cargar productos');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    if (product.stock > 0) {
      addToCart(product, 1);
    }
  };

  if (loading) {
    return (
      <div className="products-section">
        <h2>🛒 Nuestros Productos</h2>
        <div className="loading"><p>Cargando productos orgánicos...</p></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-section">
        <h2>🛒 Nuestros Productos</h2>
        <div className="error">
          <p>{error}</p>
          <button onClick={loadProducts} className="retry-btn">Reintentar</button>
        </div>
      </div>
    );
  }

  return (
    <div className="products-section">
      <h2>🛒 Nuestros Productos</h2>
      <div className="products-grid">
        {products.map((product) => {
          const quantityInCart = getItemQuantity(product.id);
          const isOutOfStock = product.stock <= 0;
          const isLowStock = product.stock <= 5 && product.stock > 0;

          return (
            <div key={product.id} className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Producto+Orgánico'; }}
                />
                {isOutOfStock && <div className="stock-overlay">Agotado</div>}
                {isLowStock && <div className="low-stock-badge">¡Últimas unidades!</div>}
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-details">
                  <span className="product-price">${product.price.toLocaleString()}</span>
                  <span className={`product-stock ${isLowStock ? 'low' : ''}`}>Stock: {product.stock}</span>
                </div>
                <div className="product-actions">
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={isOutOfStock}
                    className={`add-to-cart-btn ${isOutOfStock ? 'disabled' : ''}`}
                  >
                    {isOutOfStock ? 'Agotado' : 'Agregar al Carrito'}
                  </button>
                  {quantityInCart > 0 && (
                    <span className="cart-quantity">En carrito: {quantityInCart}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {products.length === 0 && (
        <div className="no-products"><p>No hay productos disponibles en este momento.</p></div>
      )}
    </div>
  );
};

export default GoogleSheetIntegration;