import React, { useState } from 'react';

function Products() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const products = [
    { id: 1, name: "Royal Canin Max", price: 3400, category: "food", image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400" },
    { id: 2, name: "Whiskas Ocean Fish", price: 1200, category: "food", image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400" },
    { id: 3, name: "Kong Classic Dog Toy", price: 950, category: "toys", image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400" },
    { id: 4, name: "Interactive Cat Feather", price: 450, category: "toys", image: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=400" },
    { id: 5, name: "Premium Cat Tree", price: 8900, category: "accessories", image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400" },
    { id: 6, name: "Flea & Tick Shampoo", price: 650, category: "grooming", image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0c7?w=400" },
    { id: 7, name: "Winter Pet Sweater", price: 850, category: "clothes", image: "https://images.unsplash.com/photo-1537151641189-e685b67326c5?w=400" }
  ];

  const filteredProducts = products.filter(p => {
    const matchCategory = activeCategory === 'all' ? true : p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container" style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', margin: '2rem auto', position: 'relative' }}>
      
      {/* Sidebar */}
      <aside style={{ width: '260px', background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', position: 'sticky', top: '90px' }}>
        <h2 style={{ color: 'var(--primary)', marginBottom: '1.2rem', paddingBottom: '0.8rem', borderBottom: '2px solid #f1f5f9', fontSize: '1.4rem' }}>Categories</h2>
        <ul style={{ listStyle: 'none' }}>
          {['all', 'food', 'accessories', 'toys', 'grooming', 'clothes'].map(cat => (
            <li key={cat} style={{ marginBottom: '0.5rem' }}>
              <button 
                onClick={() => setActiveCategory(cat)}
                style={{ 
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', textAlign: 'left', 
                  background: activeCategory === cat ? 'var(--secondary)' : 'transparent',
                  color: activeCategory === cat ? 'white' : '#475569', 
                  border: 'none', padding: '0.8rem 1.2rem', borderRadius: '8px',
                  cursor: 'pointer', fontSize: '1rem', fontWeight: 500, textTransform: 'capitalize',
                  transition: 'all 0.2s'
                }}>
                {cat} {activeCategory === cat && <i className="fas fa-chevron-right" style={{ fontSize: '0.8rem' }}></i>}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '70%' }}>
            <i className="fas fa-search" style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
            <input 
              type="text" placeholder="Search premium products..." 
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem' }} 
            />
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '1rem 1.5rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <i className="fas fa-shopping-cart"></i> Cart ({cart.length})
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {filteredProducts.map(p => (
            <div key={p.id} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '220px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', borderBottom: '1px solid #f1f5f9' }}>
                <img src={p.image} alt={p.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '8px' }} />
              </div>
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>{p.category}</span>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{p.name}</h3>
                <div style={{ fontWeight: '700', color: 'var(--secondary)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>₹{p.price}</div>
                <button 
                  onClick={() => addToCart(p)}
                  className="btn" 
                  style={{ marginTop: 'auto', width: '100%', borderRadius: '8px', padding: '0.8rem', transition: 'background 0.2s' }}>
                  <i className="fas fa-plus" style={{ marginRight: '8px' }}></i> Add to Cart
                </button>
              </div>
            </div>
          ))}
          {filteredProducts.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '12px' }}>
              <h3 style={{ color: '#475569' }}>No products found matching your criteria.</h3>
            </div>
          )}
        </div>
      </main>

      {/* Cart Modal */}
      {isCartOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.7)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ background: 'white', width: '90%', maxWidth: '650px', maxHeight: '90vh', borderRadius: '16px', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 40px rgba(0,0,0,0.2)', position: 'relative' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--primary)', color: 'white', borderTopLeftRadius: '16px', borderTopRightRadius: '16px' }}>
              <h2 style={{ fontSize: '1.5rem', margin: 0 }}><i className="fas fa-shopping-cart"></i> Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}><i className="fas fa-times"></i></button>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
                  <i className="fas fa-box-open fa-3x" style={{ marginBottom: '1rem', color: '#cbd5e1' }}></i>
                  <h3>Your cart is empty</h3>
                </div>
              ) : (
                <>
                  <h3 style={{ borderBottom: '2px solid #f1f5f9', paddingBottom: '0.8rem', marginBottom: '1rem', color: 'var(--primary)' }}>Items</h3>
                  {cart.map((item, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                        <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                        <div>
                          <h4 style={{ color: 'var(--primary)', fontSize: '1.1rem', margin: '0 0 4px 0' }}>{item.name}</h4>
                          <div style={{ color: '#64748b', fontSize: '0.9rem', textTransform: 'uppercase' }}>{item.category}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.1rem' }}>₹{item.price}</div>
                        <button onClick={() => removeFromCart(index)} style={{ background: '#fee2e2', border: 'none', color: '#ef4444', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', transition: 'background 0.2s' }}><i className="fas fa-trash-alt"></i></button>
                      </div>
                    </div>
                  ))}

                  {/* Detailed Order Bill */}
                  <div style={{ background: '#f8fafc', padding: '1.8rem', borderRadius: '12px', marginTop: '2.5rem', border: '1px solid #e2e8f0' }}>
                     <h3 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '0.6rem', marginBottom: '1.2rem', color: 'var(--primary)' }}>
                       <i className="fas fa-file-invoice-dollar" style={{ marginRight: '8px' }}></i> Order Bill
                     </h3>
                     
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', color: '#475569', fontSize: '1.05rem' }}>
                        <span>Subtotal ({cart.length} items)</span>
                        <span style={{ fontWeight: 500 }}>₹{cartTotal}</span>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', color: '#475569', fontSize: '1.05rem' }}>
                        <span>Estimated Tax (5%)</span>
                        <span style={{ fontWeight: 500 }}>₹{(cartTotal * 0.05).toFixed(2)}</span>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', color: '#475569', fontSize: '1.05rem', borderBottom: '1px solid #cbd5e1', paddingBottom: '1.2rem' }}>
                        <span>Standard Delivery</span>
                        <span style={{ fontWeight: 500 }}>₹150.00</span>
                     </div>
                     
                     <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary)', alignItems: 'center' }}>
                        <span>Total Payable</span>
                        <span style={{ color: 'var(--success)', fontSize: '1.6rem' }}>₹{(cartTotal + (cartTotal * 0.05) + 150).toFixed(2)}</span>
                     </div>
                  </div>
                </>
              )}
            </div>

            <div style={{ padding: '1.5rem', borderTop: '1px solid #e2e8f0', background: 'white', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px' }}>
              <button 
                onClick={() => {
                  if(cart.length > 0) {
                    alert('Order Placed Confirmed! Your items are on the way to Pawbbles.');
                    setCart([]);
                    setIsCartOpen(false);
                  }
                }}
                disabled={cart.length === 0}
                style={{ width: '100%', background: cart.length === 0 ? '#cbd5e1' : 'var(--secondary)', color: 'white', padding: '1.2rem', borderRadius: '8px', border: 'none', fontSize: '1.1rem', fontWeight: 600, cursor: cart.length === 0 ? 'not-allowed' : 'pointer', letterSpacing: '0.5px' }}>
                Secure Checkout <i className="fas fa-lock" style={{ marginLeft: '8px' }}></i>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Products;
