import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  body{
    margin:0;
    padding:20px;
    font-family:Arial, sans-serif;
    background:${({ theme }) => theme.background};
    color:${({ theme }) => theme.text};
    transition:0.3s;
  }
`;

export default GlobalStyles;