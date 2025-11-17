import { useState } from "react";
import {
  FaShoppingCart,
  FaPlus,
  FaMinus,
  FaTrash,
  FaTimes,
} from "react-icons/fa";

export default function EcommerceUI() {
  const products = [
    { id: 1, name: "Wireless Headphones", price: 49.99, image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=60", desc: "Comfortable wireless headphones with long battery life." },
    { id: 2, name: "Smart Watch", price: 79.99, image: "https://images.unsplash.com/photo-1511732351157-1865efcb7b7b?auto=format&fit=crop&w=800&q=60", desc: "Track fitness, notifications and more with this sleek smartwatch." },
    { id: 3, name: "Gaming Mouse", price: 29.99, image: "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=800&q=60", desc: "High-precision gaming mouse with RGB and programmable buttons." },
    { id: 4, name: "Mechanical Keyboard", price: 59.99, image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=800&q=60", desc: "Tactile mechanical keyboard with hot-swappable switches." },
    { id: 5, name: "Laptop Stand", price: 39.99, image: "https://www.startech.com.bd/image/cache/catalog/laptop-stand/laptop-stand-6-angles/adjustable-laptop-stand-silver-005-500x500.webp", desc: "Ergonomic laptop stand for better posture and cooling." },
    { id: 6, name: "Bluetooth Speaker", price: 59.99, image: "https://www.startech.com.bd/image/cache/catalog/speaker/f-and-d/f-and-d-f380-x/f-and-d-f380-x-1-500x500.jpg", desc: "Portable Bluetooth speaker with high-quality sound." },
  ];

  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState({ name: '', email: '', phone: '', address: '', payment: 'Cash' });

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const ex = prev.find((p) => p.id === product.id);
      if (ex) return prev.map((p) => p.id === product.id ? { ...p, qty: p.qty + qty } : p);
      return [...prev, { ...product, qty }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((p) => p.id !== id));
  const changeQty = (id, delta) => setCart((prev) => prev.map((p) => p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p));

  const cartTotal = cart.reduce((s, p) => s + p.price * p.qty, 0).toFixed(2);
  const cartCount = cart.reduce((s, p) => s + p.qty, 0);

  const handleCheckoutChange = (e) => setCheckoutData({ ...checkoutData, [e.target.name]: e.target.value });
  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    alert(`Order Placed!\n\nName: ${checkoutData.name}\nEmail: ${checkoutData.email}\nPhone: ${checkoutData.phone}\nAddress: ${checkoutData.address}\nPayment: ${checkoutData.payment}\nTotal: $${cartTotal}`);
    setCart([]);
    setCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-400">MyShop</div>
          <nav className="flex items-center gap-4">
            <button onClick={() => setCartOpen(true)} className="relative flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded-md">
              <FaShoppingCart /> Cart
              {cartCount > 0 && (<span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">{cartCount}</span>)}
            </button>
          </nav>
        </div>
      </header>

      <main className="p-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-300 flex items-center justify-center gap-3">
          <FaShoppingCart /> E-Commerce UI
        </h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 hover:shadow-blue-500/30 transition">
              <button onClick={() => setSelectedProduct(product)} className="block text-left w-full">
                <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-1">{product.name}</h3>
                  <p className="text-gray-400 mb-3">{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold">${product.price}</div>
                    <button onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }} className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded-md">
                      <FaPlus /> Add
                    </button>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </main>

      {cartOpen && (
        <div className="fixed top-0 right-0 h-full w-full md:w-96 bg-gray-900/80 backdrop-blur-sm p-6">
          <div className="bg-gray-800 h-full rounded-md p-4 relative border border-gray-700">
            <button onClick={() => setCartOpen(false)} className="absolute -top-3 -right-3 bg-gray-700 p-2 rounded-full"><FaTimes /></button>
            <h2 className="text-2xl font-bold mb-4 text-blue-300 flex items-center gap-3"><FaShoppingCart /> Your Cart</h2>
            {cart.length === 0 ? (<p className="text-gray-400">Your cart is empty.</p>) : (
              <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 bg-gray-900 p-3 rounded-md border border-gray-700">
                    <img src={item.image} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-gray-400 text-sm">${item.price}</div>
                      <div className="mt-2 flex items-center gap-2">
                        <button onClick={() => changeQty(item.id, -1)} className="p-1 bg-gray-800 rounded"><FaMinus /></button>
                        <div className="px-3">{item.qty}</div>
                        <button onClick={() => changeQty(item.id, 1)} className="p-1 bg-gray-800 rounded"><FaPlus /></button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="font-bold">${(item.price * item.qty).toFixed(2)}</div>
                      <button onClick={() => removeFromCart(item.id)} className="p-2 bg-red-600 rounded-md"><FaTrash /></button>
                    </div>
                  </div>
                ))}
                <div className="mt-4 border-t border-gray-700 pt-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="text-gray-400">Subtotal</div>
                    <div className="font-bold">${cartTotal}</div>
                  </div>
                  <button onClick={() => { setCheckoutOpen(true); setCartOpen(false); }} className="mt-2 w-full py-3 bg-green-600 rounded-md font-semibold">Checkout</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-lg max-w-md w-full overflow-hidden border border-gray-700 p-6">
            <h3 className="text-2xl font-bold mb-4 text-blue-300">Checkout</h3>
            <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-3">
              <input type="text" name="name" placeholder="Name" required value={checkoutData.name} onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })} className="p-2 rounded bg-gray-700 text-white" />
              <input type="email" name="email" placeholder="Email" required value={checkoutData.email} onChange={(e) => setCheckoutData({ ...checkoutData, email: e.target.value })} className="p-2 rounded bg-gray-700 text-white" />
              <input type="tel" name="phone" placeholder="Phone" required value={checkoutData.phone} onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })} className="p-2 rounded bg-gray-700 text-white" />
              <textarea name="address" placeholder="Address" required value={checkoutData.address} onChange={(e) => setCheckoutData({ ...checkoutData, address: e.target.value })} className="p-2 rounded bg-gray-700 text-white" />
              <select name="payment" value={checkoutData.payment} onChange={(e) => setCheckoutData({ ...checkoutData, payment: e.target.value })} className="p-2 rounded bg-gray-700 text-white">
                <option value="Cash">Cash on Delivery</option>
                <option value="Card">Card Payment</option>
              </select>
              <div className="flex gap-3 mt-2">
                <button type="submit" className="flex-1 bg-green-600 py-2 rounded-md font-semibold">Place Order</button>
                <button type="button" onClick={() => setCheckoutOpen(false)} className="flex-1 bg-red-600 py-2 rounded-md font-semibold">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="mt-16 py-6 bg-gray-800 text-center text-gray-400">© {new Date().getFullYear()} MyShop. Built with React & Tailwind.</footer>
    </div>
  );
}
