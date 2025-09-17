import styled from 'styled-components';

export const CustomButton = styled.div<ICustomButton>`
  cursor: pointer;
  transition: 0.2s all;
  width: ${(props) => props.width || '171px'};
  /* width: 100%; */
  font-family: ${(props) => props.fontFamily || 'Asap Condensed'};
  height: ${(props) => props.height || '40px'};
  font-style: normal;
  font-weight: ${(props) => props.fontWeight || '700'};
  font-size: ${(props) => props.fontSize || '20px'};
  line-height: ${(props) => props.lineHeight || '89%'};
  color: ${(props) => props.color || 'black'};
  border: ${(props) => props.border || '1px solid #000'};
  background: ${(props) => (props.disabled ? '#767676' : props.bgColor || '#FCEC9B')};
  border-radius: ${(props) => props.borderRadius || '12px'};
  display: flex;
  gap: ${(props) => props.gap};
  align-items: center;
  justify-content: center;
  font-size: ${(props) => props.color || '#000'};
  margin-top: ${(props) => props.marginTop};
  box-shadow: ${(props) => props.boxShadow || '4px 4px 0px 0px #000'};
  margin-bottom: ${(props) => props.marginBottom};
  &:hover {
    /* color: ${(props) => props.hoverColor || 'white'};
    background: ${(props) => props.hoverBgColor || '#FCEC9B'}; */
    box-shadow: ${(props) => props.hoverBoxShadow || '2px 2px 0px 0px #000'};
  }
  &:disabled {
    cursor: not-allowed;
    background-color: #767676;
    /* opacity: 0.5;  */
  }
  &:active{
    box-shadow: ${(props) => props.activeBoxShadow || '0px 0px 0px 0px #000'};
  }
  @media screen and (max-width: 768px) {
    width: ${(props) => props.smWidth || '98px'};

    height: ${(props) => props.smHeight || '32px'};
    font-style: normal;
    font-weight: ${(props) => props.smFontWeight || '600'};
    font-size: ${(props) => props.smFontSize || '12px'};
    line-height: ${(props) => props.smLineHeight || '26px'};
    margin-top: ${(props) => props.smMarginTop};
  }
`;

