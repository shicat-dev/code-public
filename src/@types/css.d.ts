interface IGlobalStyle{
  
}
interface IGlobalStyle{
  page?: string;
}

/** Page Container */
interface IContainer {
  maxWidth?: string;
  marginTop?: string;
  bgColor?: string;
  smBgColor?: string;
  paddingLeft?: string;
  paddingRight?: string;
  paddingTop?: string;
  paddingBottom?: string;
  smPaddingTop?: string;
  smPaddingBottom?: string;
  smPaddingLeft?: string;
  smPaddingRight?: string;
  borderRadius?: string;
  marginBottom?: string;
  smTop?: string;
  smMarginTop?: string;
  smMarginBottom?: string;
}

interface IWrapper {
  colorMode?: string;
}



interface ICustomButton{
  children?: React.ReactNode;
  width?: string;
  height?: string;
  bgColor?: string;
  onClick?: () => void;
  onSubmit?: () => void;
  color?: string;
  type?: string;
  disabled?: boolean;
  borderRadius?: string;
  smWidth?: string;
  smHeight?: string;
  fontSize?: string;
  smFontSize?: string;
  smLineHeight?: string;
  lineHeight?: string;
  fontWeight?: string;
  smFontWeight?: string;
  hoverColor?: string;
  hoverBgColor?: string;
  border?: string;
  activeBgColor?: string;
  marginTop?: string;
  marginBottom?: string;
  fontFamily?: string;
  boxShadow?: string;
  smMarginTop?: string;
  link?: string;
  hoverBoxShadow?: string;
  activeBoxShadow?: string;
  gap?: string;
}
