import styled from "styled-components";

const Input = styled.input`
  padding:10px;
  width:250px;
  border:1px solid ${({ theme }) => theme.border};
  border-radius:5px;
  background:${({ theme }) => theme.background};
  color:${({ theme }) => theme.text};
`;

export default Input;