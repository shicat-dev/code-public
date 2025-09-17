import styled from "styled-components";

export const PageStyle = styled.div`
  border-top: 4px solid #000;
  border-bottom: 4px solid #000;
  background: #FFD2D2;
  position: relative;
`

export const Title = styled.span`
  font-family: "Asap Condensed";
  font-size: 48px;
  font-style: normal;
  font-weight: 600;
  line-height: 100%;
  @media screen and (max-width: 768px) {
    font-size: 32px;
  }
`

export const Symbol = styled.span`
  border-radius: 8px;
  color: black;
  font-family: "Asap Condensed";
  font-size: 48px;
  font-style: normal;
  font-weight: 600;
  line-height: 100%;
  background-color: #FFFBD2;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  @media screen and (max-width: 768px) {
    padding: 6px 10px;
    font-size: 20px;
  }
`

export const Text = styled.div`
  color: #000;

  font-family: "Asap Condensed";
  font-size: 28px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  max-width: 552px;
  width: 100%;
  @media screen and (max-width: 768px) {
    font-size: 12px;
  }
`

export const Number = styled.div`
  border-radius: 100px;
  border: 3px solid #000;

  background: #FFF;
  color: #000;
  display: flex;

  text-align: center;
  align-items: center;
  justify-content: center;
  font-family: "Asap Condensed";
  font-size: 28px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  width: 56px;
  height: 56px;
  @media screen and (max-width: 768px) {
    font-size: 14px;
    width: 20px;
    height: 20px;
    border: 1.5px solid #000;
  }
`

export const SectionFlex = styled.div`
  max-width: 1440px;
  width: 100%;
  padding: 100px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 40px;
  justify-content: center;
  @media screen and (max-width: 768px) {
    padding: 50px 20px;
  }
`