import React from 'react';
import './Stylings.css';

// 1. Inline Styles
const inlineStyle = {
    color: 'blue',
    fontSize: '18px',
    padding: '10px',
    backgroundColor: '#759628',
    borderRadius: '5px'
};

// 2. CSS Module (import Stylings.css)
// Create Stylings.css with: .moduleStyle { color: green; }

// 3. Styled with template literals
const styledDiv = `
    color: purple;
    font-weight: bold;
    margin: 10px;
`;

// 4. Multiple Classes (defined in Stylings.css)
// 5. Spread Operator for styles
// Note: For simplicity, the CSS classes and styles are defined in the same file,
// but in a real application, you would typically separate them into different files.
// 6. Conditional Styling (using ternary operator)
// 7. CSS-in-JS (using styled-components or emotion, not shown here for simplicity)
// 8. CSS Variables (defined in Stylings.css)
// 9. CSS Modules (imported as styles from './Stylings.module.css', not shown here for simplicity)
// React uses styles as JavaScript objects, so we can easily combine multiple styles using the spread operator.
export default function Stylings() {
    return (
        <div>
            <h1>React Styling Methods</h1>

            {/* 1. Inline Styles */}
            <div style={inlineStyle}>
                <p>1. Inline Styles - Using JavaScript objects</p>
            </div>

            {/* 2. CSS Class */}
            <div className="cssClass">
                <p>2. CSS Class - Using external CSS file</p>
            </div>

            {/* 3. Conditional Styling */}
            <div style={{ color: true ? 'red' : 'black' }}>
                <p>3. Conditional Styling - Dynamic styles</p>
            </div>

            {/* 4. Multiple Classes */}
            <div className="class1 class2">
                <p>4. Multiple Classes - Combining CSS classes</p>
            </div>

            {/* 5. Template Literals */}
            <div style={{ ...inlineStyle, color: 'orange' }}>
                <p>5. Spread Operator - Combining multiple styles</p>
            </div>
        </div>
    );
}