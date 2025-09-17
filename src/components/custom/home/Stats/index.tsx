import CustomImage from '../../../common/CustomImage';
import { FlexBox } from '../../../common/FlexBox';
import * as S from './index.styled'

interface Stat {
  image: string;
  number: string;
  subject: string;
}

const data: Stat[] = [
  {
    image: "/images/icons/wallets.svg",
    number: '5',
    subject: "Wallets"
  },
  {
    image: "/images/icons/users.svg",
    number: '259',
    subject: "Users"
  },
  {
    image: "/images/icons/sold.svg",
    number: '123',
    subject: "Sold"
  },
  {
    image: "/images/icons/marketCap.svg",
    number: '$2M',
    subject: "Market Cap"
  },
]

const Stats = () => {
  return (
    <S.PageStyle>
      <FlexBox>
        <FlexBox maxWidth='1440px' padding="24px" position='relative' justifyContent='center' alignItems='center' smDirection='row' smPadding = "12px 25px">
          {
            data.map((stat: Stat, index: number) => {
              return (
                <FlexBox key={index} direction='column' alignItems='center' gap = "12px">
                  <CustomImage
                    image={stat.image}
                    smWidth='20px'
                    smHeight='20px'
                  />
                  <S.Numer>
                    {
                      stat.number
                    }
                  </S.Numer>
                  <S.Subject>
                    {
                      stat.subject
                    }
                  </S.Subject>
                </FlexBox>
              )
            })
          }
        </FlexBox>
      </FlexBox>
    </S.PageStyle>
  )
}

export default Stats