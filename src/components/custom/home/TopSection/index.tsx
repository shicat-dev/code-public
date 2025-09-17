
import { CustomButton } from '../../../common/CustomButton'
import CustomImage from '../../../common/CustomImage'
import CustomText from '../../../common/CustomText'
import { FlexBox } from '../../../common/FlexBox'
import * as S from './index.styled'
const TopSection = () => {
  return (
    <S.PageStyle>
      <FlexBox>
        <S.SectonFlex>
          <FlexBox direction='column' gap="86px" justifyContent='end' maxWidth='600px' smGap = "24px">
            <CustomImage
              image="/images/hello.svg"
              width='401px'
              smWidth='335px'
            />
            <FlexBox border="4px solid #000" bgColor='#FFD2D2' direction='column' maxWidth='600px' alignItems='center' padding="24px" smPadding="24px">
              <S.Title>
                SHICAT
              </S.Title>
              <CustomText
                text="Is this just normal CAT? The answer is YES for those without the imagination. But those that answer NO, expect the impossible."
                fontSize='24px'
                lineHeight='40px'
                letterSpacing='1.2px'
                maxWidth='552px'
                marginTop='10px'
                textAlign='center'
              />
              <CustomButton width='162px' height="56px" fontSize='32px' borderRadius='100px' fontWeight='500' marginTop='48px' smMarginTop='24px' smFontSize='24px' smWidth='133px' smHeight='48px'>
                Buy Now
              </CustomButton>
            </FlexBox>
          </FlexBox>
          <CustomImage
            image="/images/cat_top.svg"
            width='600px'
            smWidth='335px'
          />
        </S.SectonFlex>
      </FlexBox>
    </S.PageStyle>
  )
}

export default TopSection