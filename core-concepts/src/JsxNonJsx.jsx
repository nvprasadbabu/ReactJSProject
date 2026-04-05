// JSX is syntax extension for JavaScript that looks similar to HTML. It allows us to write HTML-like code in our JavaScript files, 
// which is then transformed into JavaScript objects that React can understand and render to the DOM.
// In this file, we will see how to define components using JSX and how to use them in our App component.   

// React took a different approact. Instead of using the React.createElement() method to create elements, 
// we can use JSX to write HTML-like code in our JavaScript files.
// JSX is not a string or HTML, but it is a syntax extension for JavaScript that allows us to write HTML-like code in our JavaScript files. 
// It is then transformed into JavaScript objects that React can understand and render to the DOM.

import React from 'react'

export const WithJSX = () => {
  return (
    <div id="container">
        <h1>React Course Training</h1>
    </div>
    
  ) 
}

// without JSX, we have to use the React.createElement() method to create elements. 
// This has 3 parameters - the type of element, the props, and the children.  

export const WithoutJSX = () => {
  return React.createElement(
    'div',
    { id: 'container' },
    React.createElement('h1', null, 'React Course Training without JSX')
  )
}
