import { useState } from 'react';

// This component demonstrates various use cases of the useState hook in React
// It includes examples of managing number, boolean, string, object, and array states
// Each example includes buttons to update the state and display the current state values
// You can run this component in a React application to see how useState works in different scenarios
// Note: Make sure to import React and useState from 'react' at the top of your file

export default function UseStateDemo() {
    // Example 1: Simple counter with number state
    const [count, setCount] = useState(0);

    // Example 2: Toggle boolean state
    const [isVisible, setIsVisible] = useState(true);

    // Example 3: String state for form input
    const [name, setName] = useState('');

    // Example 4: Object state
    const [objectName, setObjectName] = useState('');
    const [user, setUser] = useState({ name: 'Prasad', 
                                        age: 25, 
                                        address: { 
                                            city: 'New York', 
                                            country: 'USA' 
                                        }                                        
                                    });

   
   
   // Example 5: Array state
    const [todos, setTodos] = useState(['Learn React', 'Build Projects']);

    // Example 6: Initialize state with a function (lazy initialization)
    /* const [expensiveValue, setExpensiveValue] = useState(() => {
        console.log('Expensive computation running');
        return Math.random() * 100;
    }); */

    const addTodo = () => {
        setTodos([...todos, 'New Todo']);
    };

    const updateUser = () => {
        setUser({ ...user, age: user.age + 1 });
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>useState Hook Examples</h2>

            {/* Counter Example */}
            
            <div>
                <h3>Counter: {count}</h3>
                <button onClick={() => setCount(count + 1)}>Increment</button>
                <button onClick={() => setCount(count - 1)}>Decrement</button>
            </div>

            {/* Toggle Example */}
            <div>
                <h3>Toggle Visibility</h3>
                <button onClick={() => setIsVisible(!isVisible)}>
                    {isVisible ? 'Hide' : 'Show'}
                </button>
                {isVisible && <p>This content is visible</p>}
            </div>

            {/* Input Example */}
            <div>
                <h3>Name: {name}</h3>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                />
            </div>

            {/* Object State Example */}
            <div style={{ marginTop: '20px', border: '1px solid black', padding: '10px' }}>
                <h3>Name: {user.name} ,
                    User: Age {user.age}, 
                    City: {user.address.city}, 
                    Country: {user.address.country}
                </h3>
                <button onClick={updateUser}>Increase Age</button>
                <p>
                <input
                    type="text"
                    value={objectName}
                    onChange={(e) => setObjectName(e.target.value)}
                    placeholder="Enter text"
                />
                </p>
                <button onClick={() => setUser({ ...user, name: objectName })}>Update Name</button>
                <button onClick={() => setUser({ ...user, address: { ...user.address, city: objectName } })}>
                    Update City
                </button>
                <button onClick={() => setUser({ ...user, address: { ...user.address, country: objectName } })}>
                    Update Country
                </button>
            </div>

            {/* Array State Example */}
            <div>
                <h3>Todos</h3>
                <ul>
                    {todos.map((todo, index) => (
                        <li key={index}>{todo}</li>
                    ))}
                </ul>
                <button onClick={addTodo}>Add Todo</button>
            </div>

            {/* Lazy Initialization Example */}
            {/* 
            <div>
                <h3>Expensive Value: {expensiveValue.toFixed(2)}</h3>
                <button onClick={() => setExpensiveValue(Math.random() * 100)}>
                    Recompute Expensive Value
                </button>   
            </div> */}

            {/* Previous State Example */}

            <div>
                <h3>Counter with Previous State: {count}</h3>
                <button onClick={() => setCount(prevCount => prevCount + 1)}>
                    Increment (using previous state)
                </button>
                {/* <p>Using callback form: {setCount(prevCount => prevCount + 1)}</p> */}
            </div>  

        </div>
    );
}