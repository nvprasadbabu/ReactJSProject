import React from 'react';
import { CustomButton } from './CustomButton';
// Child component that accepts an event handler as a prop
function Button({ onClick, label }) {
    return <button onClick={onClick}>{label}</button>;
}

// Parent component that passes event handler to child
function EventHandlingAsProps() {
    const handleClick = () => {
        alert('Button clicked!');
    };

    const handleCustomClick = (message) => {
        alert(message);
    };

    return (
        <div>
            <h1>Event Handling as Props</h1>
            
            {/* Passing event handler as prop */}
            {/* <Button onClick={() => handleClick()} label="Click Me" /> */}
            <CustomButton onClick={() => handleClick()} label="Click Me" />
            
            {/* Passing event handler with parameters */}
           {/*  <Button 
                onClick={() => handleCustomClick('Custom event triggered')} 
                label="Custom Event" 
            /> */}
            <CustomButton onClick={() => handleCustomClick('Custom button clicked!')} label="Custom Event" />
        </div>
    );
}

export default EventHandlingAsProps;