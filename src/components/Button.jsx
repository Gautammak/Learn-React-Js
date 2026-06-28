import styled from "styled-components";

const Button = styled.button`
  background:${({ theme }) => theme.primary};
  color:white;
  border:none;
  padding:10px 18px;
  border-radius:5px;
  cursor:pointer;

  &:hover{
    opacity:0.9;
  }
`;

export default Button;