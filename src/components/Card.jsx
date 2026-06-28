import styled from "styled-components";

const Card = styled.div`
  background:${({ theme }) => theme.card};
  color:${({ theme }) => theme.text};
  padding:20px;
  border-radius:8px;
  border:1px solid ${({ theme }) => theme.border};
  margin:20px 0;
`;

export default Card;