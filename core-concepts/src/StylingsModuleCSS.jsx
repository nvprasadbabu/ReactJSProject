
// This component demonstrates various styling techniques in React, 
// including inline styles, CSS classes, and CSS-in-JS using styled-components.
// Make sure to create a Stylings.css file with appropriate styles for the CSS class examples.
// Install styled-components using npm or yarn before using this code:
// npm install styled-components
// or
// yarn add styled-components

import React from 'react';
import styles from './Stylings.module.css';
import { StyledContainer, StyledButton, StyledText } from './StyledComponents';

export default function StylingsModuleCSS() {
    return (
        <div>
            {/* CSS Modules Example */}
            <div className={styles.container}>
                <h1 className={styles.title}>CSS Modules Example</h1>
                <p className={styles.text}>This uses local scoped CSS classes</p>
                <button className={styles.button}>CSS Module Button</button>
            </div>

            {/* CSS-in-JS styled-components Example */}
            <StyledContainer>
                <h1>Styled-Components Example</h1>
                <StyledText>This uses CSS-in-JS with styled-components</StyledText>
                <StyledButton>Styled-Components Button</StyledButton>
            </StyledContainer> 
        </div>
    );
}
