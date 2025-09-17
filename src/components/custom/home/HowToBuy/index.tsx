import * as S from './index.styeld'
import { FlexBox } from "../../../common/FlexBox"
import CustomImage from '../../../common/CustomImage'
import { useMedia } from "react-use"

const steps: string[] = [
  "Create a new Phantom wallet or use exisiting wallet.",
  "Buy SOLANA on CEX or OnChain and send SOL to your Solana wallet.",
  "Connect to your wallet above, Connect Wallet button.",
  "Swap SOLANA for SHICAT.",
  "On completion, SHICAT will be located in your wallet. Welcome to SHITCAT community.",
]

const HowToBuy = () => {
  const isMobile = useMedia('(max-width: 768px)');
  return (
    <S.PageStyle>
      {
        !isMobile &&
        <CustomImage
          image="/images/cat_buy_1.png"
          position='absolute'
          left="0px"
          bottom="0px"
        />
      }
      <FlexBox>
        <S.SectionFlex>
          {/** left part */}
          <FlexBox direction='column' maxWidth='618px'>
            <FlexBox gap="8px" justifyContent='start' alignItems='center' smDirection='row'>
              <S.Title>
                How to Buy
              </S.Title>
              <S.Symbol>
                SHICAT
                <CustomImage
                  image="/logo.svg"
                  smWidth='20px'
                  smHeight='20px'
                />
              </S.Symbol>
            </FlexBox>
            <FlexBox direction='column' gap="16px" marginTop='36px'>
              {
                steps.map((step: string, key: number) =>
                  <FlexBox alignItems='center' gap="10px" justifyContent='start' smWidth='240px' smDirection='row' smJustifyContent='start'>
                    <S.Number>
                      {
                        key + 1
                      }
                    </S.Number>
                    <S.Text>
                      {step}
                    </S.Text>
                  </FlexBox>
                )
              }
            </FlexBox>
          </FlexBox>
          {/** right part */}
          <CustomImage
            image="/images/cat_buy_2.png"
            smWidth='335px'
          />
        </S.SectionFlex>
      </FlexBox>
    </S.PageStyle >
  )
}

export default HowToBuy