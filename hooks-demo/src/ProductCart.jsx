import { useState } from 'react';

export default function ProductCart() {
    const [cart, setCart] = useState([]);

    const products = [
        { id: 1, name: 'Laptop', price: 999 },
        { id: 2, name: 'Mouse', price: 25 },
        { id: 3, name: 'Keyboard', price: 75 },
    ];

    const addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            setCart(cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            setCart(cart.map(item =>
                item.id === productId ? { ...item, quantity } : item
            ));
        }
    };

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

    const clearCart = () => setCart([]);

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial', border: '1px solid #b81414', borderRadius: '5px', maxWidth: '600px', margin: '20px auto' }}>
            <h1>Shopping Cart</h1>

            <div style={{ marginBottom: '30px' }}>
                <h2>Products</h2>
                {products.map(product => (
                    <div key={product.id} style={{ marginBottom: '10px' }}>
                        <span>{product.name} - ${product.price}</span>
                        <button onClick={() => addToCart(product)} style={{ marginLeft: '10px' }}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>

            <div>
                <h2>Cart Items</h2>
                {cart.length === 0 ? (
                    <p>Cart is empty</p>
                ) : (
                    <>
                        {cart.map(item => (
                            <div key={item.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ddd' }}>
                                <p><strong>{item.name}</strong> - ${item.price}</p>
                                <label>
                                    Quantity:
                                    <input
                                        type="number"
                                        min="1"
                                        value={item.quantity}
                                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                        style={{ marginLeft: '5px', width: '50px' }}
                                    />
                                </label>
                                <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#7c1bd6' }}>
                            <h3>Total Quantity: {totalQuantity}</h3>
                            <h3>Total Price: ${totalPrice.toFixed(2)}</h3>
                        </div>
                        <button onClick={clearCart} style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#ff4444', color: 'white' }}>
                            Clear Cart
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}