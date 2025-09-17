import CustomImage from '../../../common/CustomImage'
import { FlexBox } from '../../../common/FlexBox'
import * as S from './index.styled'

const AboutUs = () => {
  return (
    <S.PageStyle>
      <CustomImage
        image="/images/cat_about_1.png"
        position='absolute'
        left="0px"
      />
      <CustomImage
        image="/images/cat_about_2.png"
        position='absolute'
        right="0px"
        smWidth='283px'
        smHeight='210px'
        bottom = "0px"
      />
      <FlexBox>
        <S.SectionFlex>
          <FlexBox boxShadow='4px 4px 0px 0px #000' border="4px solid var(--black, #000)" maxWidth='631px' bgColor="white" padding="36px" direction='column' gap="12px" smPadding = "36px 12px">
            <S.Title>
              About Us
            </S.Title>
            <S.Text>
              SHI began its journey in the Far East of Japan. Representing a path towards the future, this is more than your everyday house cat. It is change. It’s dominance. Your preparation starts now.
              <br /><br />
              SHI is calling. Deep rooted in Japan. It is the lifestyle. More than another coin, another movement. The success - defining choice.
              <br /><br />
              SHICAT needs you. Built on the legacy that has come before. Join the community and witness the exciting creativity. There is no comparison between choosing to conquer or staying on the sidelines.
            </S.Text>
          </FlexBox>
        </S.SectionFlex>
      </FlexBox>
    </S.PageStyle>
  )
}

export default AboutUs