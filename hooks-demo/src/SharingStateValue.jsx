import { useState } from 'react';

// Parent component that manages shared state
export default function SharingStateValue() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Sharing State Between Components</h1>
            <p>Shared Count: {count}</p>
            
            {/* Pass state and setter to child components */}
            <ButtonComponent count={count} setCount={setCount} />
            <DisplayComponent count={count} />
        </div>
    );
}

// Child component that modifies shared state
function ButtonComponent({ count, setCount }) {
    return (
        <button onClick={() => setCount(count + 1)}>
            Increment Count
        </button>
    );
}

// Child component that reads shared state
function DisplayComponent({ count }) {
    return (
        <div>
            <p>Current Count Value: {count}</p>
        </div>
    );
}