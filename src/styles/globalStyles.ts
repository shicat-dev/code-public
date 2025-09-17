import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle<IGlobalStyle>`
  body {
    margin: 0;
    padding: 0;
    position: relative;
    background-color: white;
  }

  @font-face {
    font-family: "Kallisto";
    src: url("/assets/fonts/kallisto-bold.otf") format("opentype");
  }

  @font-face {
    font-family: "DIN 2014";
    src: url("/assets/fonts/DIN2014-Regular.otf") format("opentype");
  }
  overflow-x: hidden;
`;

export default GlobalStyle;