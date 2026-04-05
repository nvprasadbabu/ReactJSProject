import React from 'react';

// This component demonstrates rendering a list of products with filtering options and the use of keys for efficient rendering.
// We have a list of products, and we allow users to filter them based on price. Each product is rendered in a table row, and we use the product's unique ID as the key for each row to help React optimize rendering.
// The component maintains a state for the price filter, and it filters the products accordingly before rendering them in a table format. The table includes headers for product ID, name, and price, and the rows are generated dynamically based on the filtered product list.
// The use of keys in the map function is crucial for React to identify which items have changed, are added, or are removed, which helps in efficient updates and rendering of the list.
// The component also includes a dropdown to select the price filter, allowing users to view all products, only those under $100, or those $100 and above.
//
export default function ListsAndKeys() {
    const products = [
        { id: 1, name: 'Laptop', price: 999.99 },
        { id: 2, name: 'Mouse', price: 29.99 },
        { id: 3, name: 'Keyboard', price: 79.99 },
        { id: 4, name: 'Monitor', price: 299.99 },
        { id: 5, name: 'Headphones', price: 149.99 },
    ];

    const [priceFilter, setPriceFilter] = React.useState('all');

    const filteredProducts = products.filter((product) => {
        if (priceFilter === 'all') return true;
        if (priceFilter === 'under100') return product.price < 100;
        if (priceFilter === 'over100') return product.price >= 100;
        return true;
    });

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1>Products List</h1>
            <div style={{ marginBottom: '20px' }}>
                <label>Filter by Price: </label>
                <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                    <option value="all">All Products</option>
                    <option value="under100">Under $100</option>
                    <option value="over100">$100 and Above</option>
                </select>
            </div>
            <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%' }}>
                <thead>
                    <tr style={{ backgroundColor: 'rgb(26, 43, 141)' }}>
                        <th>Product ID</th>
                        <th>Product Name</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredProducts.map((product) => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>${product.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}