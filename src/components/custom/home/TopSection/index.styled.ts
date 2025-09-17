import styled from "styled-components";

export const PageStyle = styled.div`
  background-color: #fffbd2;
`

export const Title = styled.div`
  color: var(--dark-blue-bg, #161B32);
  font-family: "Asap Condensed";
  font-size: 64px;
  font-style: normal;
  font-weight: 900;
  line-height: 100%; /* 64px */
  letter-spacing: 3.2px;
  @media screen and (max-width: 768px) {
    font-size: 32px;
  }
`

export const SectonFlex = styled.div`
  width: 100%;
  max-width: 1440px;
  padding: 0 27px 48px 27px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 40px;
  justify-content: center;
`