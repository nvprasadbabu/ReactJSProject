// Install styled-components using npm or yarn before using this code:
// npm install styled-components
// or
// yarn add styled-components
import styled from 'styled-components';

export const StyledContainer = styled.div`
    padding: 20px;
    margin: 10px;
    border: 1px solid #ccc;
    border-radius: 8px;
    background-color: #a16813f6;
`;

export const StyledText = styled.p`
    font-size: 16px;
    color: #d8d510;
    margin-bottom: 15px;
`;

export const StyledButton = styled.button`
    padding: 10px 20px;
    font-size: 14px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
        background-color: #0056b3;
    }
`;
