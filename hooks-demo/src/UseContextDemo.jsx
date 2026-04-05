// Context:
// Context provides a way to pass data through the component tree without having to pass props down manually at every level.
// It is designed to share data that can be considered “global” for a tree of React components, such as the current authenticated user, theme, or preferred language.
// To create a context, you can use the React.createContext() function, which returns an object with a Provider and a Consumer component.
// The Provider component is used to wrap the part of the component tree that needs access to the context data, and it accepts a value prop that will be passed down to the consuming components.
// The Consumer component is used to access the context data in any component that is a descendant of the Provider.

import React, { useState, createContext, useContext } from 'react';

// Create a context for the theme
const ThemeContext = createContext();

export default function UseContextDemo() {
    const [theme, setTheme] = useState('light');
    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    }


    return (
        <ThemeContext.Provider value={theme}>
            <div>
                <h1>Current Theme: {theme}</h1>
                <button onClick={toggleTheme}>
                    Toggle Theme
                </button>
            </div>
        </ThemeContext.Provider>
    );
}