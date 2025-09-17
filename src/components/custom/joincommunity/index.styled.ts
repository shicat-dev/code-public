import styled from "styled-components";

export const PageStyle = styled.div`
  background: #FFFBD2;
  display: flex;
`

export const Title = styled.span`
  color: var(--dark-blue-bg, #161B32);
  font-family: "Asap Condensed";
  font-size: 48px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%; /* 48px */
  letter-spacing: 4.8px;
  text-transform: uppercase;
  text-align: center;
  @media screen and (max-width: 768px) {
    font-size: 24px;
  }
`

export const Text = styled.div`
  color: var(--dark-blue-bg, #161B32);
  text-align: center;
  font-family: "Asap Condensed";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 40px; /* 200% */
  max-width: 520px;
  width: 100%;
  @media screen and (max-width: 768px) {
    font-size: 12px;
    line-height: 18px; 
    max-width: 335px;
    width: 100%;
  }
`

export const SocialButton = styled.a`
  display: flex;
  gap: 8px;
  align-items: center;
  text-decoration: none;
  span{
    color: var(--dark-blue-bg, #161B32);
    text-align: center;
    font-family: Asap;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 14px; /* 100% */
    letter-spacing: -0.28px;
  }

`

export const SocialIcon = styled.div`
  cursor: pointer;
  width: 48px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;;

  background: var(--yellow, #FCEC9B);
  padding: 12px;
  box-shadow: 4px 4px 0px 0px #000;
  border-radius: 12px;
  @media screen and (max-width: 768px) {
    width: 24px;
    height: 24px;
  }
`

export const SectonFlex = styled.div`
  width: 100%;
  max-width: 1440px;
  padding: 0px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 40px;
  justify-content: center;
  @media screen and (max-width: 1380px) {
    gap: 50px;
    padding-top: 50px;
  }
  @media screen and (max-width: 768px) {
    gap: 0px;
    padding: 0 27px 0px 27px;
  }
`