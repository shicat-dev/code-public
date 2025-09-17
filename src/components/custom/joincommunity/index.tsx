import { CustomButton } from '../../common/CustomButton';
import CustomImage from '../../common/CustomImage'
import { FlexBox } from '../../common/FlexBox'
import * as S from './index.styled'

interface ISocial {
  title: string;
  link: string;
  image: string;
}

const socials: ISocial[] = [
  {
    title: "Twitter",
    link: "https://x.com/SHICATSOLANA",
    image: "/images/socials/twitter.svg"
  },
  {
    title: "Telegram",
    link: "https://t.me/SHICATSOLANA",
    image: "/images/socials/telegram.svg"
  },
  // {
  //   title: "Github",
  //   link: "https://",
  //   image: "/images/socials/github.svg"
  // },
  // {
  //   title: "Discord",
  //   link: "https://",
  //   image: "/images/socials/discord.svg"
  // },
]

const JoinCommunity = () => {
  return (
    <S.PageStyle>
      <FlexBox>
        <S.SectonFlex>
          <FlexBox direction="column" gap="64px" alignItems='center' justifyContent='center' smGap='24px' smPadding='50px 0' maxWidth='620px'>
            <S.Title>
              Join Our Community
            </S.Title>
            <S.Text>
              History in the making. SHICAT arrives to you ready to embark on an unforgettable journey. Crypto has always been an innovative platform. View the bold emergence of SHICAT. Make the right choice. Make the winning choice.  Join the revolution.
            </S.Text>
            <FlexBox gap="24px" smGap='12px' smDirection='row'>
              {
                socials.map((social: ISocial, index: number) => {
                  return (
                    <S.SocialButton key={index} href={social.link} target="_blank">
                      <CustomButton border="none" width="48px" height="48px" smWidth='36px' smHeight='36px' >
                        <CustomImage
                          image={social.image}
                          width="24px"
                          height="24px"
                          smWidth='12px'
                          smHeight='12px'
                        />
                      </CustomButton>
                      <span> {social.title}</span>
                    </S.SocialButton>
                  )
                })
              }
            </FlexBox>
          </FlexBox>
          <CustomImage
            image="/images/cat_join.svg"
            width='720px'
            smWidth='100vw'
          />
        </S.SectonFlex>
      </FlexBox>
    </S.PageStyle>
  )
}

export default JoinCommunity