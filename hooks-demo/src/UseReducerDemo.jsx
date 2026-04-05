import React, { useReducer } from 'react';

// Initial state
const initialState = {
    count: 0,
    history: [],
    error: null,
};

// Reducer function
const reducer = (state, action) => {
    switch (action.type) {
        case 'INCREMENT':
            return {
                ...state,
                count: state.count + 1,
                history: [...state.history, { action: 'INCREMENT', count: state.count + 1 }],
                error: null,
            };
        case 'DECREMENT':
            return {
                ...state,
                count: state.count - 1,
                history: [...state.history, { action: 'DECREMENT', count: state.count - 1 }],
                error: null,
            };
        case 'ADD_VALUE':
            if (action.payload < 0) {
                return { ...state, error: 'Value must be positive' };
            }
            return {
                ...state,
                count: state.count + action.payload,
                history: [...state.history, { action: 'ADD_VALUE', count: state.count + action.payload }],
                error: null,
            };
        case 'RESET':
            return initialState;
        case 'UNDO':
            if (state.history.length === 0) return state;
            return {
                ...state,
                count: state.history.length > 1 ? state.history[state.history.length - 2].count : 0,
                history: state.history.slice(0, -1),
                error: null,
            };
        default:
            return state;
    }
};

export default function UseReducerDemo() {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1>useReducer Demo</h1>
            <h2>Count: {state.count}</h2>
            {state.error && <p style={{ color: 'red' }}>{state.error}</p>}

            <div style={{ marginBottom: '20px' }}>
                <button onClick={() => dispatch({ type: 'INCREMENT' })}>+1</button>
                <button onClick={() => dispatch({ type: 'DECREMENT' })}>-1</button>
                <button onClick={() => dispatch({ type: 'ADD_VALUE', payload: 5 })}>+5</button>
                <button onClick={() => dispatch({ type: 'UNDO' })}>Undo</button>
                <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
            </div>

            <h3>History:</h3>
            <ul>
                {state.history.map((item, index) => (
                    <li key={index}>
                        {item.action}: {item.count}
                    </li>
                ))}
            </ul>
        </div>
    );
}