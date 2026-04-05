
export const ConditionalRendering = ({name, isOnline}) => {
    const isLoggedIn = true;    
    return (
        <div>
            {isLoggedIn ? <h1>Welcome back!</h1> : <h1>Please log in</h1>}
        </div>
    );
}


/* 

import React, { useState } from 'react';

export default function ConditionalRendering() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userRole, setUserRole] = useState('user');

    // 1. If-Else statement
    const renderGreeting = () => {
        if (isLoggedIn) {
            return <h1>Welcome back!</h1>;
        } else {
            return <h1>Please log in</h1>;
        }
    };

    // 2. Ternary operator
    const renderButton = () => {
        return isLoggedIn ? (
            <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        ) : (
            <button onClick={() => setIsLoggedIn(true)}>Login</button>
        );
    };

    // 3. Logical AND (&&)
    const renderAdminPanel = () => {
        return userRole === 'admin' && <div>Admin Panel Content</div>;
    };

    // 4. Switch statement
    const renderContent = () => {
        switch (userRole) {
            case 'admin':
                return <p>Admin View</p>;
            case 'moderator':
                return <p>Moderator View</p>;
            default:
                return <p>User View</p>;
        }
    };

    return (
        <div>
            {renderGreeting()}
            {renderButton()}
            {renderAdminPanel()}
            {renderContent()}
        </div>
    );
} */