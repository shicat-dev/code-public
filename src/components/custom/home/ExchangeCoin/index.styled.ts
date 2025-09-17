import styled from "styled-components";

export const PageStyle = styled.div`
  background-color: #fde7cd;
  position: relative;
`

export const Title = styled.h1`
  color: var(--black, #000);
  font-family: "Asap Condensed";
  font-size: 64px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%; /* 64px */
  letter-spacing: 3.2px;
  text-align: center;
  @media screen and (max-width: 768px) {
    font-size: 24px;
  }
`

export const TermPolicy = styled.div`
  color: #000;

  text-align: center;
  font-family: Asap;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; 
  max-width: 396px;
  width: 100%;
  @media screen and (max-width: 768px) {
    font-size: 12px;
  }
`

export const CoinSelectBox = styled.div`
  border-radius: 16px;
  border: 1px solid #000;
  width: 100%;

  background: var(--white, #FFF);
  /* shadow-4px */
  box-shadow: 4px 4px 0px 0px #000;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const AmountInput = styled.input`
  border: none;
  outline: none;
  max-width: 463px;
  width: 100%;
  color: #000;

  font-family: Asap;
  font-size: 32px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  @media screen and (max-width: 768px) {
    font-size: 24px;
  }
`

export const SwitchButton = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 100px;
  border: 1px solid #000;
  background: #FCEC9B;
  position: absolute;

  /* shadow-2px */
  box-shadow: 2px 2px 0px 0px #000;
  &:hover {
    box-shadow: 1px 1px 0px 0px #000;
  }
  &:active{
    box-shadow: 0px 0px 0px 0px #000;
  }
`