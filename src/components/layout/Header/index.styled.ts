import { Container, Form, Nav, Navbar, Offcanvas } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components"

export const CustomNavbar = styled(Navbar)`
  background: none;
  margin: 0px;
  padding: 24px 0px;
  background: #FFFBD2;
  
  @media screen and (max-width: 991px) {
    padding-left: 10px;
    padding-right: 10px;
  }
`

export const CustomContainer = styled(Container)`
  position: relative;
  border-radius: 37px;
  border: 1px solid #FFF;
  background: #FFFBD2;
  margin-bottom: 10px;
  height: 64px;
  margin: 25px 20px 0px 20px;
  @media (max-width: 991px) {
    height: 40px;
    margin-top: 11px;
    margin-left: 0px;
    margin-right: 0px;
    margin-bottom: 5px;
    padding: 0px 7px 0px 0px;
  }
`

export const NavLink = styled(Nav.Link)`
  color: var(--black, #000);
  font-family: "Asap Condensed";
  font-size: 24px;
  font-style: normal;
  font-weight: 300;
  line-height: 100%;
  &:active{
    font-weight: 700;
  }
`

export const ContainerFlex = styled.div`
  display: flex;
  gap: 11px;
  margin-top: -5px;
`

interface SearchInput {
  textAlign: string;
}
export const SearchInput = styled.div<SearchInput>`
  border-radius: 37px;
  background: white;
  z-index: 5;
  /* padding: 6px 8px; */
  height: 40px;
  max-width: 544px;
  width: 100%;
  position: absolute;
  left: 50%;
  left: 50%;
  transform: translate(-50%, 0%);
  input{
    border: none;
    outline: none;
    height: 100%;
    width: 100%;
    border-radius: 37px;
    
    padding: 0px;
    text-align: ${(props) => props.textAlign};
    color: #6855FF;
    font-family: "DIN 2014";
    font-size: 18px;
    font-style: normal;
    font-weight: 250;
    line-height: 89%; 
    padding: 5px;
    &::placeholder{
      color: #6855FF;
      font-family: "DIN 2014";
    }
  }
  @media screen and (max-width: 1420px) {
    max-width: 35vw;
  }
  @media screen and (max-width: 1256px) {
    max-width: 30vw;
  }
  @media screen and (max-width: 1160px) {
    max-width: 25vw;
  }
  @media screen and (max-width: 1080px) {
    max-width: 19vw;
  }
  @media screen and (max-width:991px) {
    max-width: 35vw;
    height: 30px;
  }
  @media screen and (max-width:668px) {
    max-width: 45vw;
  }
  @media screen and (max-width:630px) {
    max-width: 40vw;
  }
  @media screen and (max-width: 580px) {
    max-width: 100%;
    position: relative;
  }
`

export const SearchResult = styled.div`
  /* box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px; */
  /* box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.35); */
  position: absolute;
  z-index: -1;
  width: 100%;
  top: 20px;
  padding-top: 20px;
  border-radius: 0 0 23px 23px;
  overflow: hidden;
  background-color: white;
  h6{
    color: #000;
    font-family: "DIN 2014";
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 89%;
    margin-bottom: 8px;
    padding-left: 10px;
  }
`

export const SearchTokenRow = styled(Link)`
  padding: 3px 10px;
  cursor: pointer;
  background-color: white;
  width: 100%;
  display: flex;
  align-items: center;
  text-decoration: none;
  &:hover{
    background-color: #E8E6FF;
  }
  img{
    border-radius: 100%;
    border: #6855FF solid 1px;
    margin-right: 5px;
  }
  h1{
    color: #6855FF;
    font-family: Kallisto;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: 20%;
    text-align: left;
  }
  h4{
    color: #1E1E1E;
    font-family: "DIN 2014";
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 89%; 
    text-align: left;
  }
  h6{
    color: #000;

    font-family: "DIN 2014";
    font-size: 14px;
    font-style: normal;
    font-weight: 250;
    line-height: 89%;
  }
`

export const RightForm = styled(Form)`
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
  @media screen and (max-width: 1420px) {
  }
  
`

export const NavbarOffcanvas = styled(Navbar.Offcanvas)`
  form{
    flex-direction: row !important;
  }
  &.show{
    background: url('/assets/images/background/navbar-offcanvas.svg');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: top center;
    form{
      display: flex;
      flex-direction: column !important;
      justify-content: center;
      align-items: center;
      gap: 20px;
    }
    a{
      font-size: 40px;
    }
  }
`

export const NavbarOffcanvasHeader = styled(Offcanvas.Header)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media screen and (max-width: 991px) {

  }
`

export const ConnectButtonGroup = styled.div`
  display: flex;
  gap: 5px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  top: 20px;
  @media screen and (max-width: 991px) {
    gap: 10px;
  }
`

export const BackButton = styled.div`
  cursor: pointer;
  color: #FFF;
  font-family: Kallisto;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 89%;
`

export const NavbarToggleButton = styled(Navbar.Toggle)`
  width: 83px;
  height: 29px;
  border-radius: 37px !important;
  background: #000 !important;
  color: #FFF;

  font-family: Kallisto;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 89%; 
  display: flex;
  justify-content: center;
  align-items: center;
`

export const BrandImage = styled.img`
  width: 228px;
  height: 74px;
  @media screen and (max-width: 991px) {
    width: 151px;
    height: 43px;
  }
`

export const NavbarBrand = styled(Link)`
  padding: 0px;
`