import styled from "styled-components";

const CustomSlider = styled.input`
  /* -webkit-appearance: none;
  width: 100%;
  height: 29px;
  background: #6855FF;
  outline: none;
  opacity: 1;
  -webkit-transition: .2s;
  transition: opacity .2s;
  border-radius: 37px;
  padding: 5px;

  &:hover {
    opacity: 0.8;
  }

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 19px;
    height: 19px;
    background: white;
    border-radius: 37px;
    cursor: pointer;
  }

  &::-moz-range-thumb {
    width: 25px;
    height: 25px;
    background: #04AA6D;
    cursor: pointer;
  } */


  /* removing default appearance */
  -webkit-appearance: none;
  appearance: none; 
  /* creating a custom design */
  width: 100%;
  cursor: pointer;
  outline: none;
  /*  slider progress trick  */
  overflow: hidden;
  border-radius: 16px;
  height: 29px;
  
  /* Track: webkit browsers */
  &::-webkit-slider-runnable-track {
    height: 29px;
    background: white;
    border-radius: 16px;
  }

  /* Track: Mozilla Firefox */
  &::-moz-range-track {
    height: 29px;
    background: white;
    border-radius: 16px;
  }

  /* Thumb: webkit */
  &::-webkit-slider-thumb {
    /* removing default appearance */
    -webkit-appearance: none;
    appearance: none; 
    /* creating a custom design */
    height: 29px;
    width: 29px;
    background-color: #fff;
    border-radius: 50%;
    border: 2px solid #6855FF;
    /*  slider progress trick  */
    box-shadow: -407px 0 0 395px #6855FF;
  }

  /* Thumb: Firefox */
  &::-moz-range-thumb {
    height: 29px;
    width: 29px;
    background-color: #fff;
    border-radius: 50%;
    border: 1px solid #6855FF;
    /*  slider progress trick  */
    box-shadow: -407px 0 0 395px #6855FF;
  }
`

export default CustomSlider;