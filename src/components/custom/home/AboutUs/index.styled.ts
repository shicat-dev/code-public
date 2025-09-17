import styled from "styled-components";

export const PageStyle = styled.div`
  background-color: #A0D8F6;
  overflow: none;
  position: relative;
  /* padding: 162.5px 100px; */
`

export const Text = styled.div`
  color: var(--dark-blue-bg, #161B32);
  font-family: "Asap Condensed";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 32px; /* 160% */
  @media screen and (max-width: 768px) {
    font-size: 12px;
  }
`

export const Title = styled.div`
  color: var(--white, #FFF);
  font-family: "Asap Condensed";
  font-size: 48px;
  font-style: normal;
  font-weight: 600;
  line-height: 100%;
  border-radius: 8px;
  background: var(--dark-blue-bg, #161B32);
  padding: 12px 20px;
  @media screen and (max-width: 768px) {
    font-size: 24px;
  }
`

export const SectionFlex = styled.div`
  max-width: 1440px;
  width: 100%;
  padding: 162.5px 100px;
  display: flex;
  z-index: 10;
  @media screen and (max-width: 768px) {
    padding: 128px 27px;
  }
`