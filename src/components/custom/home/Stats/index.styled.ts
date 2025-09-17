import styled from "styled-components";

export const PageStyle = styled.div`
  border: 4px solid #000;

  background: #FFF;

  /* shadow-2px */
  box-shadow: 2px 2px 0px 0px #000;
  /* padding: 24px 27px; */
`

export const Numer = styled.div`
  color: #000;

  font-family: "Asap Condensed";
  font-size: 64px;
  font-style: normal;
  font-weight: 900;
  line-height: normal;
  @media screen and (max-width: 768px) {
    font-size: 32px;
  }
`

export const Subject= styled.div`
  color: #000;

  font-family: "Asap Condensed";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  @media screen and (max-width: 768px) {
    font-size: 12px;
  }
`