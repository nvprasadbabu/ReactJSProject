import { useReducer } from "react";

export const CounterwithReducer = () => {
    const initialState = { count: 0 }; 

    const reducer = (state, action) => {
        switch (action.type) {
            case 'increment': 
                return { count: state.count + 1 };
            case 'decrement': 
                return { count: state.count - 1 };
            case 'reset': 
                return initialState;
            default:
                throw new Error('Unknown action type');
        }
    };

    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div style={{ padding: '20px', fontFamily: 'Arial', border: '1px solid #b81414', borderRadius: '5px', maxWidth: '300px', margin: '20px auto' }}>
            <h2>Counter with useReducer</h2>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch({ type: 'increment' })} style={{ marginRight: '10px' }}>
                Increment
            </button>
            <button onClick={() => dispatch({ type: 'decrement' })} style={{ marginRight: '10px' }}>
                Decrement   
            </button>
            <button onClick={() => dispatch({ type: 'reset' })}>
                Reset
            </button>
        </div>
    );
}