import React, { useState } from 'react';

export const Counter = () => {
    // This component demonstrates a simple counter using the useState hook in React
    // It includes buttons to increment and decrement the counter value
    // The current count is displayed in the heading
    // You can run this component in a React application to see how useState works for managing state in a functional component
    // CurrentVallue, setCurrentValue = useState(initialValue) is a common pattern for using the useState hook, where currentValue holds the current state value and setCurrentValue is a function to update that state. In this example, we are using count and setCount for better readability in the context of a counter component.

    const [count, setCount] = useState(0);  

    return (
        <div>
            <h2>Counter: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>

            <div>
                <h3>Counter with Previous State: {count}</h3>
                <button onClick={() => setCount(prevCount => prevCount + 1)}>
                    Increment (using previous state)
                </button>
               
            </div> 

        </div>

        
    );
}