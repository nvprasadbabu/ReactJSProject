import { useReducer } from 'react';

// Initial state for the shopping cart
const initialState = {
    items: [],
    total: 0,
};

// Reducer function to manage cart state
function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM':
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                    total: state.total + action.payload.price,
                };
            }
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }],
                total: state.total + action.payload.price,
            };
        case 'REMOVE_ITEM':
            const itemToRemove = state.items.find(item => item.id === action.payload);
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload),
                total: state.total - itemToRemove.price * itemToRemove.quantity,
            };
        case 'UPDATE_QUANTITY':
            const item = state.items.find(item => item.id === action.payload.id);
            const priceDiff = (action.payload.quantity - item.quantity) * item.price;
            return {
                ...state,
                items: state.items.map(cartItem =>
                    cartItem.id === action.payload.id
                        ? { ...cartItem, quantity: action.payload.quantity }
                        : cartItem
                ),
                total: state.total + priceDiff,
            };
        case 'DECREASE_QUANTITY':
            const itemToDecrease = state.items.find(item => item.id === action.payload);
            if (itemToDecrease.quantity === 1) {
                return {
                    ...state,
                    items: state.items.filter(item => item.id !== action.payload),
                    total: state.total - itemToDecrease.price,
                };
            }
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                ),
                total: state.total - itemToDecrease.price,
            };
        case 'CLEAR_CART':
            return initialState;
        default:
            return state;
    }
}

export default function ShoppingCart() {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    const products = [
        { id: 1, name: 'Laptop', price: 999 },
        { id: 2, name: 'Mouse', price: 25 },
        { id: 3, name: 'Keyboard', price: 75 },
        { id: 4, name: 'Monitor', price: 299 },
    ];

    return (
        <div style={{ padding: '20px' }}>
            <h1>Shopping Cart with useReducer</h1>
            
            <div>
                <h2>Products</h2>
                {products.map(product => (
                    <div key={product.id} style={{ marginBottom: '10px' }}>
                        <span>{product.name} - ${product.price}</span>
                        <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '30px' }}>
                <h2>Cart Items</h2>
                {state.items.length === 0 ? (
                    <p>Your cart is empty</p>
                ) : (
                    <>
                        {state.items.map(item => (
                            <div key={item.id} style={{ marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                                <p>{item.name} - ${item.price} x {item.quantity}</p>
                                <button onClick={() => dispatch({ type: 'DECREASE_QUANTITY', payload: item.id })}>-</button>
                                <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: item })}>+</button>
                                <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}>Remove</button>
                            </div>
                        ))}
                        <h3>Total: ${state.total.toFixed(2)}</h3>
                        <button onClick={() => dispatch({ type: 'CLEAR_CART' })}>Clear Cart</button>
                    </>
                )}
            </div>
        </div>
    );
}