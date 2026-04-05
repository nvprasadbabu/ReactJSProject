import React, { useState } from 'react';


// This component demonstrates various event handling techniques in React, including click events, form submission, and mouse events. 
// It also shows how to pass parameters to event handlers and use inline event handlers for quick interactions.
// 1. Simple Click Handler: A button that increments a count when clicked.
// 2. Event Handler with Parameters: Buttons that display a message indicating which button was clicked.
// 3. Input Change Handler: An input field that updates its value in the state as the user types.
// 4. Form Submit Handler: A form that prevents the default submission behavior and displays a message with the submitted input value.
// 5. Mouse Events: A div that changes the message when the mouse enters or leaves it.
// 6. Inline Event Handler: A button that uses an inline function to set a message when clicked.

export default function EventHandling() {
    const [count, setCount] = useState(0);
    const [inputValue, setInputValue] = useState('');
    const [message, setMessage] = useState('');
    const [formMessage, setFormMessage] = useState('');
    const [inlineMessage, setInlineMessage] = useState('');
    const [mouseMessage, setMouseMessage] = useState('');

    // 1. Simple Click Handler
    const handleClick = () => {
        setCount(count + 1);
    };

    // 2. Event Handler with Parameters
    const handleButtonClick = (buttonName) => {
        setMessage(`${buttonName} button clicked!`);
    };

    // 3. Input Change Handler
    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    // 4. Form Submit Handler
    const handleSubmit = (event) => {
        event.preventDefault();
        setFormMessage(`Form submitted with: ${inputValue}`);
        setInputValue('');
    };

    // 5. Mouse Events
    const handleMouseEnter = () => {
        setMouseMessage('Mouse entered!');
    };

    const handleMouseLeave = () => {
        setMouseMessage('Mouse left!');
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1>React Event Handling Examples</h1>

            {/* Click Event */}
            <section>
                <h2>1. Click Event</h2>
                <button onClick={handleClick}>Click Count: {count}</button>
            </section>

            {/* Event with Parameters */}
            <section>
                <h2>2. Click with Parameters</h2>
                <button onClick={() => handleButtonClick('Button A')}>Button A</button>
                <button onClick={() => handleButtonClick('Button B')}>Button B</button>
                <p>{message}</p>
            </section>

            {/* Form Event */}
            <section>
                <h2>3. Form Submission</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        placeholder="Enter text..."
                    />
                    <button type="submit">Submit</button>
                </form>
                <p>{formMessage}</p>
            </section>

            {/* Mouse Events */}
            <section>
                <h2>4. Mouse Events</h2>
                <div
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        padding: '20px',
                        backgroundColor: '#d1147c',
                        border: '1px solid #110ece',
                    }}
                >
                    Hover over this box
                </div>
                <p>{mouseMessage}</p>
            </section>

            {/* Inline Event Handler */}
            <section>
                <h2>5. Inline Event Handler</h2>
                <button onClick={() => setInlineMessage('Inline handler works!')}>
                    Inline Handler
                </button>
                <p>{inlineMessage}</p>
            </section>
        </div>
    );
}