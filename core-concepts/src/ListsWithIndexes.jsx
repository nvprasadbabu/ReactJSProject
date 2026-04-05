import React from 'react';

export default function ListsWithIndexes() {
    const fruits = ['Apple', 'Banana', 'Orange', 'Mango'];
    const users = [
        { id: 1, name: 'John', email: 'john@example.com' },
        { id: 2, name: 'Jane', email: 'jane@example.com' },
        { id: 3, name: 'Bob', email: 'bob@example.com' }
    ];

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1>Lists with Indexes in React</h1>

            <h2>Basic List with Index</h2>
            <ul>
                {fruits.map((fruit, index) => (
                    <li key={index}>
                        {index}: {fruit}
                    </li>
                ))}
            </ul>

            <h2>Objects List with Index</h2>
            <table border="1" style={{ borderCollapse: 'collapse', marginTop: '10px' }}>
                <thead>
                    <tr>
                        <th>Index</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => (
                        <tr key={user.id}>
                            <td>{index}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h2>Note:</h2>
            <p>Use unique IDs as keys (key={'{user.id}'}) instead of indexes for better performance when lists can be filtered or reordered.</p>
        </div>
    );
}